import type { NextApiHandler, NextApiRequest, NextApiResponse } from "next";
import { SITE } from "@/lib/config/site";
import { composeMiddleware, withCsrfProtection } from "@/lib/csrf-protection";
import {
  type ContactFields,
  validateContactFields,
} from "@/lib/form-validation";
import { escapeHtml } from "@/lib/html-utils";
import { sanitizeInput, sanitizeSubjectInput } from "@/lib/input-sanitization";
import { withRateLimit } from "@/lib/rate-limit";
import resend from "@/lib/resend";
import {
  BUSINESS_COPY,
  ENGAGEMENT_TYPES,
  TIMELINES,
} from "@/lib/state/business-copy";
import { OFFERS } from "@/lib/state/offers";
import { PROJECT_TYPES, WEBDESIGN_COPY } from "@/lib/state/webdesign-copy";

/**
 * Business inquiry endpoint backing the /business form and the three offer pages.
 *
 * Deliberately separate from `/api/contact`: that route is hardwired to a
 * personal inbox and a "New contact form message from …" subject, and it still
 * serves the freelance-tool blog post. Business leads need to land in the
 * business inbox with a subject that is findable months later, so the two
 * routes stay independent while sharing the same middleware and validators.
 */

const RECIPIENT = "business@jomaendle.com";

/**
 * Resolves an optional select value to a human label.
 *
 * The value must be a member of the allowlist — anything unrecognized returns
 * null and is silently dropped, so an attacker cannot inject arbitrary text
 * into the email through these fields. Labels are read from the English copy
 * so the email is legible regardless of which language the form was in.
 */
function resolveOption(
  value: unknown,
  allowed: readonly string[],
  options: { value: string; label: string }[],
): string | null {
  if (typeof value !== "string") return null;
  if (!allowed.includes(value)) return null;
  return options.find((o) => o.value === value)?.label ?? null;
}

/** One labelled row of the email table. */
function row(label: string, value: string): string {
  return `
<tr>
  <td style="padding:6px 16px 6px 0;vertical-align:top;color:#666;white-space:nowrap;">${escapeHtml(label)}</td>
  <td style="padding:6px 0;vertical-align:top;">${escapeHtml(value)}</td>
</tr>`;
}

interface InquiryEmailInput extends ContactFields {
  company: string;
  engagementType: unknown;
  timeline: unknown;
  lang: unknown;
  /** Set by the forms on the offer pages, which ask for these instead. */
  source: unknown;
  projectType: unknown;
  /** The course picked on the training pages. */
  course: string;
  phone: string;
  /** The ad campaign the visitor came from, if any. */
  campaign: string;
}

/** The page a request came from, as shown in the email. */
function submittedFrom(source: unknown, lang: unknown): string {
  const isDe = lang === "de";
  if (source === "webdesign") {
    return isDe ? "/webdesign (DE)" : "/webdesign/en (EN)";
  }
  if (source === "webapps") {
    return isDe ? "/web-apps (DE)" : "/web-apps/en (EN)";
  }
  if (source === "training") {
    return isDe ? "/ki-schulung (DE)" : "/ki-schulung/en (EN)";
  }
  return isDe ? "/business (DE)" : "/business/en (EN)";
}

/** The email body, and the name its subject line leads with. */
function buildInquiryEmail(input: InquiryEmailInput) {
  // English labels keep the email readable no matter which locale submitted it.
  const enForm = BUSINESS_COPY.en.form;
  const engagementLabel = resolveOption(
    input.engagementType,
    ENGAGEMENT_TYPES,
    enForm.engagementTypeOptions,
  );
  const timelineLabel = resolveOption(
    input.timeline,
    TIMELINES,
    enForm.timelineOptions,
  );
  const projectType = PROJECT_TYPES.find((type) => type === input.projectType);

  const rows = [
    row("Name", input.name),
    row("Email", input.email),
    input.company ? row("Company", input.company) : "",
    engagementLabel ? row("Engagement", engagementLabel) : "",
    timelineLabel ? row("Timeline", timelineLabel) : "",
    projectType
      ? row("Project", WEBDESIGN_COPY.en.form.types[projectType])
      : "",
    input.phone ? row("Phone", input.phone) : "",
    input.course ? row("Course", input.course) : "",
    input.campaign ? row("Campaign", input.campaign) : "",
    row("Page", submittedFrom(input.source, input.lang)),
  ].join("");

  return {
    requestedAs: input.company || input.name,
    html: `
<h1 style="font-size:18px;margin:0 0 16px;">New business inquiry</h1>
<table style="border-collapse:collapse;font-size:14px;line-height:1.5;">${rows}</table>
<h2 style="font-size:15px;margin:24px 0 8px;">Message</h2>
<p style="font-size:14px;line-height:1.6;white-space:pre-wrap;margin:0;">${escapeHtml(input.message)}</p>
`,
  };
}

/**
 * Answers a form that was sent without JavaScript with a small page instead of
 * JSON, since the visitor's browser will show whatever comes back.
 */
function answerAsPage(req: NextApiRequest, res: NextApiResponse) {
  const lang = req.body?.lang === "en" ? "en" : "de";
  const { form } = WEBDESIGN_COPY[lang];
  const source = req.body?.source;
  const offer =
    source === "webapps"
      ? "apps"
      : source === "training"
        ? "training"
        : "websites";
  const path = OFFERS[lang].items.find((item) => item.id === offer)?.href;
  res.json = (body: { error?: string }) => {
    const problem = res.statusCode === 429 ? form.tooMany : form.error;
    const text = body.error
      ? `${problem} ${SITE.contact.email}.`
      : form.success;
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.end(
      `<!doctype html><html lang="${lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>${escapeHtml(text)}</title><body style="font:20px/1.5 system-ui;max-width:32em;margin:15vh auto;padding:0 1.25rem"><p>${escapeHtml(text)}</p><p><a href="${path}">${escapeHtml(form.back)}</a></p></body></html>`,
    );
  };
}

async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    // `.end()` returns the response object; ApiHandler must resolve to void.
    res.status(405).end(`Method ${req.method} Not Allowed`);
    return;
  }

  const { name, email, message, company, ...rest } = req.body ?? {};

  // A field people never see. Whoever fills it is a script, and is told that
  // all went well so it does not try again.
  if (rest.hp_check) return res.status(200).json({ message: "Inquiry sent" });

  const checked = validateContactFields(
    { name, email, message },
    {
      missingError: "Missing required fields",
      limits: { name: 100, email: 254, message: 2000 },
    },
  );
  if (!checked.ok) return res.status(400).json(checked.body);
  const sanitizedCompany =
    typeof company === "string" ? sanitizeInput(company, 100) : "";

  const { html, requestedAs } = buildInquiryEmail({
    ...checked.fields,
    company: sanitizedCompany,
    engagementType: rest.engagementType,
    timeline: rest.timeline,
    lang: rest.lang,
    source: rest.source,
    projectType: rest.projectType,
    course:
      typeof rest.course === "string" ? sanitizeInput(rest.course, 80) : "",
    phone: typeof rest.phone === "string" ? sanitizeInput(rest.phone, 40) : "",
    campaign:
      typeof rest.campaign === "string" ? sanitizeInput(rest.campaign, 80) : "",
  });

  try {
    const sendMailRes = await resend.emails.send({
      from: "Business Inquiry <jo@contact.jomaendle.com>",
      to: RECIPIENT,
      subject: `Projektanfrage: ${sanitizeSubjectInput(requestedAs, 100)}`,
      html,
      replyTo: checked.fields.email,
    });

    if (sendMailRes.error) {
      // Log the full provider error server-side; never leak it to the client.
      console.error("Business inquiry email failed:", sendMailRes.error);
      return res.status(500).json({ error: "Failed to send inquiry" });
    }

    return res.status(200).json({ message: "Inquiry sent successfully" });
  } catch (error) {
    console.error("Business inquiry email threw:", error);
    return res.status(500).json({ error: "Failed to send inquiry" });
  }
}

const withPages = (next: NextApiHandler) =>
  (async (req, res) => {
    const type = req.headers["content-type"] ?? "";
    if (type.startsWith("application/x-www-form-urlencoded")) {
      answerAsPage(req, res);
    }
    return next(req, res);
  }) as NextApiHandler;

const middleware = composeMiddleware(withCsrfProtection, (h) =>
  withRateLimit(h, {
    maxRequests: 3,
    windowMs: 15 * 60 * 1000, // 15 minutes
    message: "Too many inquiries submitted, please try again later",
  }),
);

export default withPages(middleware(handler));
