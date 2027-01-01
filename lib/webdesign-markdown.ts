import { SITE } from "@/lib/config/site";
import type { Lang } from "@/lib/state/business-copy";
import { WEBAPPS_COPY } from "@/lib/state/webapps-copy";
import { WEBDESIGN_COPY } from "@/lib/state/webdesign-copy";

/**
 * Agent-readable markdown mirror of /webdesign, from the copy the page renders.
 *
 * It matters more here than on the other pages: the HTML opens with invented
 * sample websites, and an assistant reading the bare text could take a made-up
 * restaurant's address for mine. This version leaves them out.
 */
export function renderWebdesignMarkdown(lang: Lang): string {
  const t = WEBDESIGN_COPY[lang];
  const isDe = lang === "de";
  const { design, build, care, edit } = t.services;
  const list = (items: string[]) => items.join("\n");

  return `# Johannes Mändle Webentwicklung

${t.meta.description}

- ${isDe ? "Seite" : "Page"}: https://www.jomaendle.com${t.path}
- ${isDe ? "Anfrageformular" : "Request form"}: https://www.jomaendle.com${t.path}#projekt
- ${isDe ? "E-Mail" : "Email"}: ${SITE.contact.email}
- ${isDe ? "Gespräch buchen" : "Book a call"}: ${SITE.contact.booking}

## ${t.services.heading}

${list([design, build, care, edit].map((item) => `- **${item.title}**: ${item.desc}`))}

## ${t.steps.heading}

${list(t.steps.items.map((step, i) => `${i + 1}. **${step.title}**: ${step.text}`))}

## ${t.prices.heading}

${t.prices.lede}

${list(t.prices.items.map((item) => `- **${item.title}**: ${[item.from, item.price, item.unit].filter(Boolean).join(" ")}. ${item.desc}`))}

${t.prices.appsText} [${t.prices.appsLink}](https://www.jomaendle.com${WEBAPPS_COPY[lang].path})

## ${t.work.heading}

${t.experience}

${list(t.work.items.map((item) => `- [${item.title}](${item.href}) (${item.kind}): ${item.text}`))}

## ${t.faq.heading}

${t.faq.items.map((item) => `### ${item.q}\n\n${item.a}`).join("\n\n")}
`;
}

/** The same for /web-apps. */
export function renderWebappsMarkdown(lang: Lang): string {
  const t = WEBAPPS_COPY[lang];
  const isDe = lang === "de";
  const list = (items: string[]) => items.join("\n");

  return `# Johannes Mändle Webentwicklung: ${t.meta.title}

${t.meta.description}

- ${isDe ? "Seite" : "Page"}: https://www.jomaendle.com${t.path}
- ${isDe ? "Anfrageformular" : "Request form"}: https://www.jomaendle.com${t.path}#projekt
- ${isDe ? "E-Mail" : "Email"}: ${SITE.contact.email}
- ${isDe ? "Gespräch buchen" : "Book a call"}: ${SITE.contact.booking}

## ${t.apps.heading}

${t.apps.text}

## ${t.takeover.heading}

${t.takeover.text}

## ${t.prices.heading}

${t.prices.lede}

${list(t.prices.items.map((item) => `- **${item.title}**: ${item.from} ${item.price}. ${item.desc}`))}

## ${t.more.heading}

${list(t.more.items.map((item) => `- [${item.title}](${item.href}): ${item.text}`))}

## ${t.faq.heading}

${t.faq.items.map((item) => `### ${item.q}\n\n${item.a}`).join("\n\n")}
`;
}
