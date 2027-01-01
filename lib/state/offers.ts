import type { Lang } from "@/lib/state/business-copy";

/**
 * The three offers, as every offer page links to the other two: in the header,
 * in the section under the prices and in the footer.
 */
export type OfferId = "websites" | "apps" | "training";

interface Offer {
  id: OfferId;
  href: string;
  name: string;
  title: string;
  text: string;
}

export const OFFERS: Record<
  Lang,
  { label: string; heading: string; items: Offer[] }
> = {
  de: {
    label: "Angebote",
    heading: "Suchen Sie etwas anderes?",
    items: [
      {
        id: "websites",
        href: "/webdesign",
        name: "Websites",
        title: "Eine Website für Ihren Betrieb",
        text: "Gestaltung, Technik und Betrieb, ab 1.200\u00a0€ netto.",
      },
      {
        id: "apps",
        href: "/web-apps",
        name: "Web-Apps",
        title: "Eine App mit Anmeldung und Zahlungen",
        text: "Neu gebaut, oder aus Ihrem Prototyp von Lovable, v0 oder Claude.",
      },
      {
        id: "training",
        href: "/ki-schulung",
        name: "KI-Schulungen",
        title: "KI-Schulungen für Ihr Team",
        text: "AI Engineering Bootcamp, Claude Code, Copilot und Codex, für 3 bis 30 Personen.",
      },
    ],
  },
  en: {
    label: "Services",
    heading: "Looking for something else?",
    items: [
      {
        id: "websites",
        href: "/webdesign/en",
        name: "Websites",
        title: "A website for your business",
        text: "Design, development and hosting, from €1,200 plus VAT.",
      },
      {
        id: "apps",
        href: "/web-apps/en",
        name: "Web apps",
        title: "An app with login and payments",
        text: "Built new, or from your prototype in Lovable, v0 or Claude.",
      },
      {
        id: "training",
        href: "/ki-schulung/en",
        name: "AI training",
        title: "AI training for your team",
        text: "AI Engineering Bootcamp, Claude Code, Copilot and Codex, for 3 to 30 people.",
      },
    ],
  },
};
