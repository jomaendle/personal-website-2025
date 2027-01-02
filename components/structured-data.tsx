import { SITE } from "@/lib/config/site";
import {
  AI_IMPACT_COPY,
  type Lang,
  PRICE_EUR,
} from "@/lib/state/ai-impact-copy";
import { TRAINING_COPY } from "@/lib/state/training-copy";
import { WEBAPPS_COPY } from "@/lib/state/webapps-copy";
import { WEBDESIGN_COPY, type WebdesignCopy } from "@/lib/state/webdesign-copy";

const WHITESPACE = /\s+/;
const LESS_THAN = /</g;
const NOT_DIGITS = /\D/g;
const FROM = new Set(["ab", "from"]);

// JSON.stringify doesn't escape `<`, so a string containing `</script>` would
// close the tag early. `\u003c` is the same character to a JSON parser.
function toJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(LESS_THAN, "\\u003c");
}

interface PersonStructuredData {
  "@context": "https://schema.org";
  "@type": "Person";
  name: string;
  alternateName?: string[];
  jobTitle: string;
  url: string;
  sameAs: string[];
  description: string;
  worksFor?: {
    "@type": "Organization";
    name: string;
  };
}

interface BlogPostStructuredData {
  "@context": "https://schema.org";
  "@type": "BlogPosting";
  headline: string;
  description?: string | undefined;
  author: {
    "@type": "Person";
    name: string;
    url: string;
  };
  datePublished: string;
  dateModified?: string;
  url: string;
  image?: string | undefined;
  articleBody?: string | undefined;
  wordCount?: number | undefined;
  timeRequired?: string | undefined;
  publisher: {
    "@type": "Person";
    name: string;
    url: string;
  };
}

interface WebsiteStructuredData {
  "@context": "https://schema.org";
  "@type": "WebSite";
  name: string;
  url: string;
  description: string;
  author: {
    "@type": "Person";
    name: string;
    url: string;
  };
}

export function PersonStructuredData() {
  const structuredData: PersonStructuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Johannes Mändle",
    alternateName: [
      "Jo Mändle",
      "jo maendle",
      "johannes maendle",
      "Jo Maendle",
      "Johannes Maendle",
    ],
    jobTitle: "Principal Solution Architect",
    url: "https://www.jomaendle.com",
    sameAs: [
      "https://www.linkedin.com/in/johannes-maendle/",
      "https://github.com/jomaendle",
    ],
    description: "I build things for the web and write about it here.",
  };

  return (
    <script
      id="person-structured-data"
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD scripts can only be injected this way; the payload is escaped JSON of locally-defined data, never user input
      dangerouslySetInnerHTML={{
        __html: toJsonLd(structuredData),
      }}
    />
  );
}

/**
 * `BlogPosting` JSON-LD for a single article.
 *
 * `content` is optional because the article layout never has the MDX body to
 * hand as a string.
 * Omitting `articleBody` is deliberate rather than a gap: duplicating a whole
 * post into the head would add kilobytes to every article for a property search
 * engines already read from the rendered page.
 */
export function BlogPostStructuredData({
  title,
  description,
  url,
  datePublished,
  dateModified,
  image,
  readTime,
  content,
}: {
  title: string;
  description?: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
  readTime?: string;
  content?: string;
}) {
  const structuredData: BlogPostStructuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    author: {
      "@type": "Person",
      name: "Johannes Mändle",
      url: "https://www.jomaendle.com",
    },
    datePublished,
    dateModified: dateModified || datePublished,
    url,
    image,
    articleBody: content,
    wordCount: content ? content.split(WHITESPACE).length : undefined,
    timeRequired: readTime ? `PT${readTime}` : undefined,
    publisher: {
      "@type": "Person",
      name: "Johannes Mändle",
      url: "https://www.jomaendle.com",
    },
  };

  return (
    <script
      id="blog-post-structured-data"
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD scripts can only be injected this way; the payload is escaped JSON of locally-defined data, never user input
      dangerouslySetInnerHTML={{
        __html: toJsonLd(structuredData),
      }}
    />
  );
}

export function BusinessStructuredData({ lang }: { lang: "de" | "en" }) {
  const isDe = lang === "de";
  const url = isDe
    ? "https://www.jomaendle.com/business"
    : "https://www.jomaendle.com/business/en";

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${url}#service`,
    name: isDe
      ? "Freelance Frontend- & AI-Engineering · Jo Mändle"
      : "Freelance Frontend & AI Engineering · Jo Mändle",
    // The enterprise track record is Vue/NestJS at E.ON and Micro Focus; the
    // React and Next.js work is client-side (ImmoKäpsele, Memberspot). So the
    // claim is frontend engineering at enterprise scale, not React and Next.js
    // *as* the enterprise stack. The page body says the same thing.
    description: isDe
      ? "Senior Contract Engineering für Produktteams: Frontend-Engineering auf Enterprise-Niveau, plus LLM-Integrationen, die es in die Produktion schaffen."
      : "Senior contract engineering for product teams: frontend engineering at enterprise scale, plus LLM integrations that reach production.",
    url,
    inLanguage: isDe ? "de-DE" : "en-US",
    image: "https://www.jomaendle.com/avatar.jpeg",
    // No `priceRange`: the site publishes no rate, and the "€€" convention is a
    // restaurant-tier signal that would say something untrue about the seat.
    areaServed: [
      { "@type": "Country", name: "Germany" },
      { "@type": "Country", name: "Austria" },
      { "@type": "Country", name: "Switzerland" },
      { "@type": "Place", name: "Remote / EU" },
    ],
    provider: {
      "@type": "Person",
      "@id": "https://www.jomaendle.com#person",
      name: "Johannes Mändle",
      alternateName: ["Jo Mändle", "Jo Maendle", "Johannes Maendle"],
      jobTitle: isDe
        ? "Freelance Frontend- & AI-Engineer"
        : "Freelance Frontend & AI Engineer",
      url: "https://www.jomaendle.com",
      email: "mailto:business@jomaendle.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Im Hirschmorgen 12",
        postalCode: "69181",
        addressLocality: "Leimen",
        addressCountry: "DE",
      },
      sameAs: [
        "https://www.linkedin.com/in/johannes-maendle/",
        "https://github.com/jomaendle",
      ],
      // Kept in step with the stack table in `lib/state/business-copy.ts`: if a
      // technology is claimed there, it belongs here too.
      knowsAbout: [
        "Next.js",
        "React",
        "Angular",
        "Vue.js",
        "Astro",
        "TypeScript",
        "Node.js",
        "NestJS",
        "Frontend Architecture",
        "Large Language Models",
        "LLM Integration",
        "Model Context Protocol",
        "AI-native Software Development",
        "Web Performance",
        "Web Accessibility",
        "WCAG",
        "Automated Testing",
        "Legacy Frontend Migration",
        "GDPR",
        "DSGVO",
      ],
      knowsLanguage: ["de", "en"],
    },
    serviceType: isDe
      ? [
          "Embedded Contract Engineering",
          "Frontend-Entwicklung (React, Next.js, Angular, Vue, Astro)",
          "KI-native Entwicklung und Team-Enablement",
          "KI- und LLM-Produktintegration",
          "Frontend-Architektur, Performance und Barrierefreiheit",
          "Frontend-Modernisierung und Migration",
        ]
      : [
          "Embedded contract engineering",
          "Frontend engineering (React, Next.js, Angular, Vue, Astro)",
          "AI-native development and team enablement",
          "AI and LLM product integration",
          "Frontend architecture, performance and accessibility",
          "Frontend modernization and migration",
        ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: isDe ? "Projektanfrage" : "Business inquiries",
      email: "business@jomaendle.com",
      url: `${url}#engage`,
      availableLanguage: ["de", "en"],
    },
  };

  const scriptProps = {
    id: `business-structured-data-${lang}`,
    type: "application/ld+json",
    dangerouslySetInnerHTML: { __html: toJsonLd(structuredData) },
  };
  return <script {...scriptProps} />;
}

/** One business on all offer pages, so nobody takes it for six. */
const BUSINESS_ID = "https://www.jomaendle.com/#webentwicklung";

/** The business behind the offer pages, and the service each of them sells. */
export const WebdesignStructuredData = ({ lang }: { lang: Lang }) => (
  <OfferStructuredData t={WEBDESIGN_COPY[lang]} lang={lang} />
);

export const WebappsStructuredData = ({ lang }: { lang: Lang }) => (
  <OfferStructuredData t={WEBAPPS_COPY[lang]} lang={lang} />
);

export const TrainingStructuredData = ({ lang }: { lang: Lang }) => (
  <OfferStructuredData
    t={TRAINING_COPY[lang]}
    lang={lang}
    courses={[
      TRAINING_COPY[lang].courses.flagship,
      ...TRAINING_COPY[lang].courses.items,
    ]}
  />
);

function OfferStructuredData({
  t,
  lang,
  courses = [],
}: {
  courses?: { id: string; name: string; text: string }[];
  t: Pick<WebdesignCopy, "path" | "meta" | "faq"> & {
    prices: { items: WebdesignCopy["prices"]["items"] };
  };
  lang: Lang;
}) {
  const url = `https://www.jomaendle.com${t.path}`;
  const business = {
    "@type": "ProfessionalService",
    "@id": BUSINESS_ID,
    name: "Johannes Mändle Webentwicklung",
    description:
      lang === "de"
        ? "Websites, Web-Apps und KI-Schulungen für Unternehmen und Selbstständige."
        : "Websites, web apps and AI training for businesses and the self-employed.",
    url: "https://www.jomaendle.com",
    image: "https://www.jomaendle.com/webdesign/johannes-maendle.jpg",
    email: `mailto:${SITE.contact.email}`,
    telephone: SITE.contact.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Im Hirschmorgen 12",
      postalCode: "69181",
      addressLocality: "Leimen",
      addressCountry: "DE",
    },
    founder: {
      "@type": "Person",
      "@id": "https://www.jomaendle.com#person",
      name: "Johannes Mändle",
      url: "https://www.jomaendle.com",
      sameAs: [SITE.social.linkedin, "https://github.com/jomaendle"],
    },
    knowsLanguage: ["de", "en"],
  };
  const service = {
    "@type": "Service",
    "@id": `${url}#service`,
    name: t.meta.title,
    description: t.meta.description,
    url,
    provider: { "@id": BUSINESS_ID },
    areaServed: [
      { "@type": "City", name: "Heidelberg" },
      { "@type": "City", name: "Mannheim" },
      { "@type": "City", name: "Stuttgart" },
      { "@type": "City", name: "Tübingen" },
      { "@type": "City", name: "Reutlingen" },
      { "@type": "Country", name: "Germany" },
    ],
    // Prices come from the copy, so the markup cannot drift from the page.
    offers: t.prices.items.map((item) => ({
      "@type": "Offer",
      name: item.title,
      description: item.desc,
      priceSpecification: {
        "@type": item.unit ? "UnitPriceSpecification" : "PriceSpecification",
        // "ab" and "from" name the lowest price, "etwa" and "about" do not.
        [FROM.has(item.from) ? "minPrice" : "price"]: Number(
          item.price.replace(NOT_DIGITS, ""),
        ),
        priceCurrency: "EUR",
        valueAddedTaxIncluded: false,
        ...(item.unit && { unitCode: "MON", unitText: item.unit }),
      },
    })),
  };
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      business,
      service,
      ...(courses.length > 0
        ? [
            {
              "@type": "ItemList",
              itemListElement: courses.map((course, i) => ({
                "@type": "ListItem",
                position: i + 1,
                item: {
                  "@type": "Course",
                  url: `${url}#${course.id}`,
                  name: course.name,
                  description: course.text,
                  provider: { "@id": BUSINESS_ID },
                  availableLanguage: ["de", "en"],
                },
              })),
            },
          ]
        : []),
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        inLanguage: lang,
        mainEntity: t.faq.items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
  return (
    <script
      id="webdesign-structured-data"
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD scripts can only be injected this way; the payload is escaped JSON of locally-defined data, never user input
      dangerouslySetInnerHTML={{ __html: toJsonLd(structuredData) }}
    />
  );
}

/**
 * `Service` + `FAQPage` JSON-LD for the AI impact audit route.
 *
 * Two graph nodes in one script. The `Service` describes the mandate and its
 * provider; the `FAQPage` is generated from the same `AI_IMPACT_COPY.faq` the
 * page renders, so the markup can never answer a question the page does not
 * ask. Google retired FAQ rich results in 2026, but the type is still valid
 * and is read by the AI crawlers `app/robots.ts` admits by name, which is the
 * audience this page is written for.
 *
 * The `offers` node carries the price because the page publishes a flat fixed
 * price. It reads `PRICE_EUR` from the copy module, so the number cannot
 * drift from what the page and the markdown mirrors display. (An earlier
 * version priced the audit as an "ab" entry point, which is why `offers` was
 * initially omitted.)
 */
export function AiImpactStructuredData({ lang }: { lang: Lang }) {
  const isDe = lang === "de";
  const t = AI_IMPACT_COPY[lang];
  const url = `https://www.jomaendle.com${t.path}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: isDe
          ? "KI-Wirkung im Engineering messen · 4-Wochen-Audit"
          : "Measuring AI impact in engineering · 4-week audit",
        description: t.hero.lede,
        url,
        inLanguage: isDe ? "de-DE" : "en-US",
        serviceType: isDe
          ? "Audit der KI-Wirkung in der Softwareentwicklung"
          : "Audit of AI impact on software delivery",
        // Team- and repository-level only. Stating the category this way keeps
        // the markup in step with the page's central claim: no per-developer
        // analysis, which is what makes it survivable under § 87 BetrVG.
        category: isDe
          ? [
              "Engineering-Kennzahlen",
              "DORA-Metriken",
              "KI-Einsatz in der Softwareentwicklung",
              "Messung ohne personenbezogene Auswertung",
            ]
          : [
              "Engineering metrics",
              "DORA metrics",
              "AI adoption in software delivery",
              "Measurement without per-developer analysis",
            ],
        areaServed: [
          { "@type": "Country", name: "Germany" },
          { "@type": "Country", name: "Austria" },
          { "@type": "Country", name: "Switzerland" },
          { "@type": "Place", name: "Remote / EU" },
        ],
        audience: {
          "@type": "BusinessAudience",
          audienceType: isDe
            ? "VP Engineering, CTO, Budgetverantwortliche"
            : "VP Engineering, CTO, budget owners",
        },
        provider: {
          "@type": "Person",
          "@id": "https://www.jomaendle.com#person",
          name: "Johannes Mändle",
          alternateName: ["Jo Mändle", "Jo Maendle", "Johannes Maendle"],
          jobTitle: "Principal Solution Architect",
          url: "https://www.jomaendle.com",
          email: `mailto:${SITE.contact.email}`,
          sameAs: [
            "https://www.linkedin.com/in/johannes-maendle/",
            "https://github.com/jomaendle",
          ],
        },
        offers: {
          "@type": "Offer",
          price: PRICE_EUR,
          priceCurrency: "EUR",
          url,
        },
        potentialAction: {
          "@type": "ReserveAction",
          name: t.hero.cta,
          target: SITE.contact.booking,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        inLanguage: isDe ? "de-DE" : "en-US",
        mainEntity: t.faq.items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };

  const scriptProps = {
    id: `ai-impact-structured-data-${lang}`,
    type: "application/ld+json",
    dangerouslySetInnerHTML: { __html: toJsonLd(structuredData) },
  };
  return <script {...scriptProps} />;
}

export function WebsiteStructuredData() {
  const structuredData: WebsiteStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Jo Mändle | Building for the Web",
    url: "https://www.jomaendle.com",
    description: "I build things for the web and write about it here.",
    author: {
      "@type": "Person",
      name: "Johannes Mändle",
      url: "https://www.jomaendle.com",
    },
  };

  return (
    <script
      id="website-structured-data"
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD scripts can only be injected this way; the payload is escaped JSON of locally-defined data, never user input
      dangerouslySetInnerHTML={{
        __html: toJsonLd(structuredData),
      }}
    />
  );
}
