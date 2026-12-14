import type { NextApiRequest, NextApiResponse } from "next";
import { composeMiddleware, withCsrfProtection } from "@/lib/csrf-protection";
import { validateContactFields } from "@/lib/form-validation";
import { escapeHtml } from "@/lib/html-utils";
import { sanitizeSubjectInput } from "@/lib/input-sanitization";
import { withRateLimit } from "@/lib/rate-limit";
import resend from "@/lib/resend";

async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "POST") {
    const { name, email, topic } = req.body ?? {};
    const checked = validateContactFields(
      { name, email, message: topic },
      { missingError: "All fields are required" },
    );
    if (!checked.ok) return res.status(400).json(checked.body);
    const {
      name: sanitizedName,
      email: sanitizedEmail,
      message: sanitizedTopic,
    } = checked.fields;

    try {
      const sendMailRes = await resend.emails.send({
        from: "Contact Form <jo@contact.jomaendle.com>",
        to: "johannes.maendle@outlook.de",
        subject: `New contact form message from ${sanitizeSubjectInput(sanitizedName)}`,
        html: `
<h1>New Contact Form Submission</h1>
<p><strong>Name:</strong> ${escapeHtml(sanitizedName)}</p>
<p><strong>Email:</strong> ${escapeHtml(sanitizedEmail)}</p>
<p><strong>Message:</strong> ${escapeHtml(sanitizedTopic)}</p>
`,
        replyTo: sanitizedEmail,
      });

      if (sendMailRes.error) {
        // Log the full provider error server-side; never leak it to the client.
        console.error("Contact form email failed:", sendMailRes.error);
        return res.status(500).json({ error: "Failed to send message" });
      }

      res.status(200).json({ message: "Message sent successfully" });
    } catch {
      res.status(500).json({ error: "Failed to send message" });
    }
  } else {
    res.setHeader("Allow", ["POST"]);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}

const middleware = composeMiddleware(withCsrfProtection, (h) =>
  withRateLimit(h, {
    maxRequests: 5,
    windowMs: 15 * 60 * 1000, // 15 minutes
    message: "Too many contact form submissions, please try again later",
  }),
);

export default middleware(handler);
