import { isValidEmail, toAsciiEmail } from "@/lib/email-validation";
import { sanitizeInput } from "@/lib/input-sanitization";

export interface ContactFields {
  name: string;
  email: string;
  message: string;
}

interface Limits {
  name?: number;
  email?: number;
  message?: number;
}

type Validated =
  | { ok: true; fields: ContactFields }
  | { ok: false; body: { error: string; details?: string } };

const fail = (error: string, details?: string): Validated => ({
  ok: false,
  body: details ? { error, details } : { error },
});

/**
 * The checks the contact form and the business inquiry share: all three
 * present, all strings, a valid address, then sanitised and long enough.
 * Returns the 400 body to send, or the cleaned fields.
 */
export function validateContactFields(
  input: { name?: unknown; email?: unknown; message?: unknown },
  options: { missingError: string; limits?: Limits },
): Validated {
  const { name, email, message } = input;

  if (!(name && email && message)) {
    return fail(
      options.missingError,
      "Please fill in your name, email, and message",
    );
  }
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof message !== "string"
  ) {
    return fail("Invalid field types");
  }
  if (!isValidEmail(email)) {
    return fail("Invalid email format", "Please enter a valid email address");
  }

  const limits = options.limits ?? {};
  const fields: ContactFields = {
    name: sanitizeInput(name, limits.name),
    email: sanitizeInput(toAsciiEmail(email.trim()), limits.email),
    message: sanitizeInput(message, limits.message),
  };

  if (fields.name.length < 2) {
    return fail(
      "Name too short",
      "Please enter at least 2 characters for your name",
    );
  }
  if (fields.message.length < 10) {
    return fail(
      "Message too short",
      "Please enter at least 10 characters for your message",
    );
  }
  return { ok: true, fields };
}
