import type { NextApiRequest, NextApiResponse } from "next";
import { composeMiddleware, withCsrfProtection } from "@/lib/csrf-protection";
import { isValidEmail, sanitizeEmail } from "@/lib/email-validation";
import { escapeHtml, escapeHtmlAttribute } from "@/lib/html-utils";
import { withRateLimit } from "@/lib/rate-limit";
import resend from "@/lib/resend";
import { generateUnsubscribeUrl } from "@/lib/unsubscribe-token";

/** True only when the provider says the contact is not there. */
const isNotFoundError = (error: ProviderError | undefined) =>
  Boolean(error) &&
  (error?.statusCode === 404 ||
    Boolean(error?.message.toLowerCase().includes("not found")));

const FROM = "Jo <jo@contact.jomaendle.com>";

type ProviderError = { message: string; statusCode?: number | null } | null;

function welcomeHtml(unsubscribeUrl: string): string {
  return `
<h1> Hi there! </h1>
<p>Thanks for subscribing to my newsletter.</p>

<p>
If you want to unsubscribe, you can do so by clicking <a href="${escapeHtmlAttribute(unsubscribeUrl)}">here</a>.
</p>

<small>
You are receiving this email because you subscribed to the newsletter. If you didn't subscribe, please ignore this email.
</small>

<p>
Jo Mändle
</p>
`;
}

/** Tells the owner about a subscription that completed. Never blocks the reply. */
function notifyOwner(subscriber: string) {
  const to = process.env.NOTIFICATION_EMAIL;
  if (!to) return;
  resend.emails
    .send({
      from: FROM,
      to,
      subject: "New Newsletter Subscriber",
      html: `
<p>New subscriber: ${escapeHtml(subscriber)}</p>
`,
    })
    .catch((err) => {
      console.error("Failed to send notification email:", err);
    });
}

type Outcome = { status: number; body: { message?: string; error?: string } };

const failed = (status: number): Outcome => ({
  status,
  body: { error: "Subscription failed. Please try again later." },
});

async function subscribe(email: string, audienceId: string): Promise<Outcome> {
  // Built before the contact exists: it throws when the token secret is
  // missing, and that must not leave a subscriber behind with an error shown.
  const unsubscribeUrl = generateUnsubscribeUrl(email);

  // create() is an upsert, so look first: only a contact made by this
  // request may be removed again if the welcome email fails.
  const existing = await resend.contacts.get({ email, audienceId });
  const isNewContact = isNotFoundError(existing.error);

  const contactRes = await resend.contacts.create({ email, audienceId });
  if (contactRes.error) {
    // Log the full provider error server-side; never leak it to the client.
    console.error("Newsletter contact creation failed:", contactRes.error);
    return failed(400);
  }

  const sendMailRes = await resend.emails.send({
    from: FROM,
    to: email,
    subject: "Welcome to Jo's Newsletter!",
    html: welcomeHtml(unsubscribeUrl),
  });
  if (sendMailRes.error) {
    console.error("Welcome email failed:", sendMailRes.error);
    if (isNewContact) {
      const removed = await resend.contacts.remove({ email, audienceId });
      if (removed.error) {
        console.error("Rollback of new contact failed:", removed.error);
      }
    }
    return failed(500);
  }

  notifyOwner(email);
  return { status: 200, body: { message: "Subscription successful" } };
}

async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    res.status(405).end(`Method ${req.method} Not Allowed`);
    return;
  }

  const { email } = req.body ?? {};
  if (!email || typeof email !== "string") {
    res.status(400).json({
      error: "Email is required",
      details: "Please enter your email address",
    });
    return;
  }
  if (!isValidEmail(email)) {
    res.status(400).json({
      error: "Invalid email format",
      details: "Please enter a valid email address",
    });
    return;
  }

  const audienceId = process.env.RESEND_AUDIENCE_ID;
  if (!audienceId) {
    res.status(500).json({ error: "Newsletter configuration error" });
    return;
  }

  try {
    const outcome = await subscribe(sanitizeEmail(email), audienceId);
    res.status(outcome.status).json(outcome.body);
  } catch {
    res.status(500).json({ error: "Subscription failed" });
  }
}

const middleware = composeMiddleware(withCsrfProtection, (h) =>
  withRateLimit(h, {
    maxRequests: 3,
    windowMs: 10 * 60 * 1000, // 10 minutes
    message: "Too many subscription attempts, please try again later",
  }),
);

export default middleware(handler);
