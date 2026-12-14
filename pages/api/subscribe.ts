import type { NextApiRequest, NextApiResponse } from "next";
import { composeMiddleware, withCsrfProtection } from "@/lib/csrf-protection";
import { isValidEmail, sanitizeEmail } from "@/lib/email-validation";
import { escapeHtml, escapeHtmlAttribute } from "@/lib/html-utils";
import { withRateLimit } from "@/lib/rate-limit";
import resend from "@/lib/resend";
import { generateUnsubscribeUrl } from "@/lib/unsubscribe-token";

const isNotFoundError = (
  error: { message: string; statusCode?: number | null } | null,
) =>
  error?.statusCode === 404 ||
  Boolean(error?.message.toLowerCase().includes("not found"));

async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "POST") {
    const { email } = req.body;

    // Enhanced validation
    if (!email || typeof email !== "string") {
      return res.status(400).json({
        error: "Email is required",
        details: "Please enter your email address",
      });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({
        error: "Invalid email format",
        details: "Please enter a valid email address",
      });
    }

    const sanitizedEmail = sanitizeEmail(email);

    try {
      const audienceId = process.env.RESEND_AUDIENCE_ID;
      if (!audienceId) {
        return res
          .status(500)
          .json({ error: "Newsletter configuration error" });
      }

      // Built before the contact exists: it throws when the token secret is
      // missing, and that must not leave a subscriber behind with an error shown.
      const unsubscribeUrl = generateUnsubscribeUrl(sanitizedEmail);

      // create() is an upsert, so look first: only a contact made by this
      // request may be removed again if the welcome email fails.
      const existing = await resend.contacts.get({
        email: sanitizedEmail,
        audienceId,
      });
      const isNewContact =
        Boolean(existing.error) && isNotFoundError(existing.error);

      const contactRes = await resend.contacts.create({
        email: sanitizedEmail,
        audienceId,
      });

      if (contactRes.error) {
        // Log the full provider error server-side; never leak it to the client.
        console.error("Newsletter contact creation failed:", contactRes.error);
        return res
          .status(400)
          .json({ error: "Subscription failed. Please try again later." });
      }

      // send a welcome email
      const sendMailRes = await resend.emails.send({
        from: "Jo <jo@contact.jomaendle.com>",
        to: sanitizedEmail,
        subject: "Welcome to Jo's Newsletter!",
        html: `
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
`,
      });

      if (sendMailRes.error) {
        // Log the full provider error server-side; never leak it to the client.
        console.error("Welcome email failed:", sendMailRes.error);
        if (isNewContact) {
          const removed = await resend.contacts.remove({
            email: sanitizedEmail,
            audienceId,
          });
          if (removed.error) {
            console.error("Rollback of new contact failed:", removed.error);
          }
        }
        return res
          .status(500)
          .json({ error: "Subscription failed. Please try again later." });
      }

      // notify owner, only for a subscription that completed
      const notificationEmail = process.env.NOTIFICATION_EMAIL;
      if (notificationEmail) {
        resend.emails
          .send({
            from: "Jo <jo@contact.jomaendle.com>",
            to: notificationEmail,
            subject: "New Newsletter Subscriber",
            html: `
<p>New subscriber: ${escapeHtml(sanitizedEmail)}</p>
`,
          })
          .catch((err) => {
            console.error("Failed to send notification email:", err);
          });
      }

      res.status(200).json({ message: "Subscription successful" });
    } catch {
      res.status(500).json({ error: "Subscription failed" });
    }
  } else {
    res.setHeader("Allow", ["POST"]);
    res.status(405).end(`Method ${req.method} Not Allowed`);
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
