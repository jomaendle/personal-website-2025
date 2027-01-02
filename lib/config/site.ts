/**
 * Site identity — single source of truth.
 *
 * Name, role, avatar, availability and social links live here so presentation
 * components never hardcode personal data. Mirrors the `lib/state` data pattern.
 */

interface SocialLinks {
  linkedin: string;
}

interface ContactChannels {
  /** Business inbox — where inquiry-form leads and direct mail land. */
  email: string;
  /** Public Google Calendar booking page for intro calls. */
  booking: string;
  /** Shown on the offer pages and in the imprint; digits only in the link. */
  phone: string;
}

export interface SiteConfig {
  /** Display name / wordmark used across the masthead, footer and article meta. */
  name: string;
  /** Role and employer, shown under the name on the homepage. */
  role: string;
  /** Role only, for the article author row. */
  shortRole: string;
  /** Avatar served from `public/`. Left out while the masthead and the
   * article author row stand without a portrait; both drop it when absent. */
  avatar?: string;
  social: SocialLinks;
  contact: ContactChannels;
}

export const SITE: SiteConfig = {
  name: "Jo Mändle",
  role: "Principal Solution Architect",
  shortRole: "Principal Solution Architect",
  social: {
    linkedin: "https://www.linkedin.com/in/johannes-maendle/",
  },
  contact: {
    email: "business@jomaendle.com",
    booking: "https://calendar.app.google/jpSRhy2ekZWZEv3W7",
    phone: "+49 1578 0778443",
  },
};

/** The number as a link. */
export const PHONE_HREF = `tel:${SITE.contact.phone.replaceAll(" ", "")}`;

/** The monogram shown where iOS would show a contact photo. */
export const SITE_INITIALS = SITE.name
  .split(" ")
  .map((part) => part.charAt(0))
  .join("");
