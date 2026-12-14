import type { NextApiRequest, NextApiResponse } from "next";
import { isValidEmail, sanitizeEmail } from "@/lib/email-validation";
import { escapeHtml, escapeHtmlAttribute } from "@/lib/html-utils";
import { withRateLimit } from "@/lib/rate-limit";
import resend from "@/lib/resend";
import {
  generateUnsubscribeUrl,
  verifyUnsubscribeToken,
} from "@/lib/unsubscribe-token";

/**
 * Renders a styled HTML page for unsubscribe responses.
 * Consolidates all HTML templates into one reusable function.
 */
function renderHtmlPage(
  title: string,
  headingColor: string,
  heading: string,
  content: string,
): string {
  return `<!DOCTYPE html>
<html>
  <head>
    <title>${title}</title>
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <style>
      body {
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        max-width: 600px;
        margin: 80px auto;
        padding: 0 20px;
        text-align: center;
      }
      h1 { color: ${headingColor}; margin-bottom: 16px; }
      p { color: #666; line-height: 1.6; margin-bottom: 24px; }
      a { color: #2997ff; text-decoration: none; }
      a:hover { text-decoration: underline; }
      .email {
        background: #f5f5f5;
        padding: 8px 12px;
        border-radius: 4px;
        color: #333;
        font-family: monospace;
      }
    </style>
  </head>
  <body>
    <h1>${heading}</h1>
    ${content}
    <p><a href="https://www.jomaendle.com">Return to homepage</a></p>
  </body>
</html>`;
}

const ERROR_COLOR = "#ff6b6b";
const SUCCESS_COLOR = "#57ab5a";

const isNotFound = (error: { message: string; statusCode?: number | null }) =>
  error.statusCode === 404 || error.message.toLowerCase().includes("not found");

const LINK_COOLDOWN_MS = 10 * 60 * 1000;
/** A cap, so a script feeding random addresses cannot grow the map without limit. */
const MAX_TRACKED = 5000;
/** When a fresh link last went to each address. Per instance, like the rate limiter. */
const recentLinks = new Map<string, number>();

function pruneRecentLinks() {
  const cutoff = Date.now() - LINK_COOLDOWN_MS;
  for (const [email, at] of recentLinks) {
    if (at < cutoff) recentLinks.delete(email);
  }
  // Map iterates in insertion order, so the oldest go first.
  for (const email of recentLinks.keys()) {
    if (recentLinks.size <= MAX_TRACKED) break;
    recentLinks.delete(email);
  }
}

/**
 * Old emails carry `?email=` with a bare address. An address proves nothing:
 * acting on it would let anyone unsubscribe anyone. So it never unsubscribes.
 * Instead a fresh signed link goes to that address, and only whoever can read
 * the inbox can use it. The reply is the same whether or not the address is
 * subscribed, so the page cannot be used to find out who is.
 */
async function sendFreshLink(email: string, audienceId: string) {
  // The rate limit is per caller, so without this a script with many addresses
  // could still send one address a stream of "confirm" emails. Every address is
  // recorded before the lookup, known or not: otherwise a repeat request would
  // answer faster for a subscribed address, and timing would give it away.
  const lastSent = recentLinks.get(email);
  if (lastSent && Date.now() - lastSent < LINK_COOLDOWN_MS) return;
  recentLinks.delete(email);
  recentLinks.set(email, Date.now());
  pruneRecentLinks();

  try {
    await lookUpAndSend(email, audienceId);
  } catch (error) {
    // A failed attempt must not lock the reader out for ten minutes.
    recentLinks.delete(email);
    throw error;
  }
}

async function lookUpAndSend(email: string, audienceId: string) {
  const contact = await resend.contacts.get({ email, audienceId });
  if (contact.error) {
    if (isNotFound(contact.error)) return;
    throw new Error(contact.error.message);
  }
  if (!contact.data || contact.data.unsubscribed) return;

  const url = generateUnsubscribeUrl(email);
  const sent = await resend.emails.send({
    from: "Jo <jo@contact.jomaendle.com>",
    to: email,
    subject: "Confirm your unsubscribe",
    html: `
<p>Someone asked to unsubscribe this address from Jo's newsletter.</p>
<p>To confirm, click <a href="${escapeHtmlAttribute(url)}">here</a>. The link works for 30 days.</p>
<small>If it wasn't you, ignore this email and nothing changes.</small>
`,
  });
  // Logged, not returned: a failure here must not look different from "not subscribed".
  if (sent.error) console.error("Fresh unsubscribe link failed:", sent.error);
}

async function handleLegacyLink(email: string, res: NextApiResponse) {
  if (!isValidEmail(email)) {
    return res
      .status(400)
      .send(
        renderHtmlPage(
          "Invalid Email",
          ERROR_COLOR,
          "Invalid Email Address",
          "<p>The email address provided is not valid.</p>",
        ),
      );
  }
  const audienceId = process.env.RESEND_AUDIENCE_ID;
  if (!audienceId) {
    return res
      .status(500)
      .send(
        renderHtmlPage(
          "Configuration Error",
          ERROR_COLOR,
          "Configuration Error",
          "<p>Newsletter system is not properly configured. Please contact support.</p>",
        ),
      );
  }
  try {
    await sendFreshLink(sanitizeEmail(email), audienceId);
  } catch (error) {
    console.error("Unsubscribe link error:", error);
    return res
      .status(500)
      .send(
        renderHtmlPage(
          "Unsubscribe Failed",
          ERROR_COLOR,
          "Unsubscribe Failed",
          "<p>An error occurred while processing your request. Please try again later or contact support.</p>",
        ),
      );
  }
  return res.status(200).send(
    renderHtmlPage(
      "Check your email",
      SUCCESS_COLOR,
      "Check your email",
      `<p>This link is from an older email and can no longer unsubscribe by itself.</p>
       <p>If that address is subscribed, we have sent it a new link. Click it to confirm.</p>`,
    ),
  );
}

const CONFIG_ERROR_PAGE = renderHtmlPage(
  "Configuration Error",
  ERROR_COLOR,
  "Configuration Error",
  "<p>Newsletter system is not properly configured. Please contact support.</p>",
);

const FAILED_PAGE = renderHtmlPage(
  "Unsubscribe Failed",
  ERROR_COLOR,
  "Unsubscribe Failed",
  "<p>An error occurred while processing your request. Please try again later or contact support.</p>",
);

function invalidLinkPage(reason?: string) {
  return renderHtmlPage(
    "Invalid or Expired Link",
    ERROR_COLOR,
    "Invalid or Expired Link",
    `<p>${escapeHtml(reason || "This unsubscribe link is invalid or has expired.")}</p>
     <p>Please use a recent unsubscribe link from your email, or contact support.</p>`,
  );
}

/** Where the token comes from. A mail client's one-click POST (RFC 8058) keeps it in the URL; the confirm form sends it in the body. */
function tokenFrom(req: NextApiRequest): string | undefined {
  const fromQuery = req.query.token;
  if (typeof fromQuery === "string") return fromQuery;
  const fromBody = req.body?.token;
  return typeof fromBody === "string" ? fromBody : undefined;
}

/**
 * GET only shows a confirm button. Mail scanners and link previews open links
 * on their own, so a GET that unsubscribed would let them do it for the reader.
 */
function showConfirmPage(token: string, email: string, res: NextApiResponse) {
  return res.status(200).send(
    renderHtmlPage(
      "Confirm unsubscribe",
      "#333",
      "Unsubscribe?",
      `<p>Stop sending Jo's newsletter to</p>
       <p class="email">${escapeHtml(email)}</p>
       <form method="POST" action="/api/unsubscribe">
         <input type="hidden" name="token" value="${escapeHtmlAttribute(token)}">
         <button type="submit" style="font:inherit;padding:10px 20px;border-radius:6px;border:1px solid #333;background:#333;color:#fff;cursor:pointer">Unsubscribe</button>
       </form>`,
    ),
  );
}

async function unsubscribe(email: string, res: NextApiResponse) {
  const audienceId = process.env.RESEND_AUDIENCE_ID;
  if (!audienceId) return res.status(500).send(CONFIG_ERROR_PAGE);

  try {
    const updateRes = await resend.contacts.update({
      email,
      audienceId,
      unsubscribed: true,
    });
    // A contact that does not exist is unsubscribed either way.
    if (updateRes.error && !isNotFound(updateRes.error)) {
      throw new Error(updateRes.error.message);
    }
    return res.status(200).send(
      renderHtmlPage(
        "Successfully Unsubscribed",
        SUCCESS_COLOR,
        "Successfully Unsubscribed",
        `<p>You have been unsubscribed from Jo's newsletter.</p>
         <p class="email">${escapeHtml(email)}</p>
         <p>You will no longer receive email updates.</p>`,
      ),
    );
  } catch (error) {
    console.error("Unsubscribe error:", error);
    return res.status(500).send(FAILED_PAGE);
  }
}

async function route(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET" && req.method !== "POST") {
    res.setHeader("Allow", ["GET", "POST"]);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
  res.setHeader("Cache-Control", "no-store");

  const token = tokenFrom(req);
  if (token) {
    const result = verifyUnsubscribeToken(token);
    if (!(result.valid && result.email)) {
      return res.status(400).send(invalidLinkPage(result.error));
    }
    if (req.method === "POST") return unsubscribe(result.email, res);
    return showConfirmPage(token, result.email, res);
  }

  // Older links carry a bare address, which is never trusted (see above).
  const { email } = req.query;
  if (req.method === "GET" && email && typeof email === "string") {
    return handleLegacyLink(email, res);
  }

  return res
    .status(400)
    .send(
      renderHtmlPage(
        "Invalid Request",
        ERROR_COLOR,
        "Invalid Request",
        "<p>No valid unsubscribe link was provided. Please use the unsubscribe link from your email.</p>",
      ),
    );
}

async function handler(req: NextApiRequest, res: NextApiResponse) {
  await route(req, res);
}

export default withRateLimit(handler, {
  maxRequests: 5,
  windowMs: 10 * 60 * 1000, // 10 minutes
  message: "Too many unsubscribe attempts, please try again later",
});
