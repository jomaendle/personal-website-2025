/**
 * Email validation utility.
 *
 * Uses a robust regex that covers most valid email formats while
 * being strict enough to catch common mistakes. This is a pragmatic
 * balance between RFC 5322 compliance and real-world usage.
 */

// More comprehensive email regex that:
// - Requires a TLD of at least 2 characters
// - Allows common special characters in local part (. + _ -)
// - Limits total length to 254 characters (per RFC 5321)
// - Limits local part to 64 characters (per RFC 5321)
// - Limits domain part to 255 characters (per RFC 5321)
const EMAIL_REGEX =
  /^(?=[a-zA-Z0-9@._%+-]{6,254}$)[a-zA-Z0-9._%+-]{1,64}@(?:[a-zA-Z0-9-]{1,63}\.)+[a-zA-Z]{2,63}$/;

/** Letters of any alphabet, digits, dots and hyphens: a domain, no path. */
const PLAIN_DOMAIN = /^[\p{L}\p{M}\p{N}.-]+$/u;

/**
 * The address with its domain in the form mail servers use, so that
 * info@bäckerei.de is accepted too. Chrome converts it while typing, other
 * browsers hand it over as it is. Anything that is no plain domain comes back
 * untouched: parsed as a URL, `a@b.de/c` would silently turn into `a@b.de`.
 */
export function toAsciiEmail(email: string): string {
  const at = email.lastIndexOf("@");
  const domain = email.slice(at + 1);
  if (at < 1 || !PLAIN_DOMAIN.test(domain)) return email;
  try {
    const { hostname } = new URL(`http://${domain}`);
    return `${email.slice(0, at)}@${hostname}`;
  } catch {
    return email;
  }
}

/**
 * Validates an email address format.
 *
 * @param email - The email address to validate
 * @returns true if the email appears valid, false otherwise
 *
 * @example
 * isValidEmail('user@example.com') // true
 * isValidEmail('user.name+tag@example.co.uk') // true
 * isValidEmail('invalid') // false
 * isValidEmail('no@tld') // false
 */
export function isValidEmail(email: string): boolean {
  if (!email || typeof email !== "string") {
    return false;
  }

  const trimmed = toAsciiEmail(email.trim());

  // Check length constraints
  if (trimmed.length < 6 || trimmed.length > 254) {
    return false;
  }

  // Check against regex
  return EMAIL_REGEX.test(trimmed);
}

/**
 * Sanitizes an email address by trimming and lowercasing, with the domain in
 * the form mail servers use.
 *
 * @param email - The email address to sanitize
 * @returns The sanitized email address
 */
export function sanitizeEmail(email: string): string {
  return toAsciiEmail(email.trim()).toLowerCase();
}
