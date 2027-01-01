import { SITE } from "@/lib/config/site";
import type { Lang } from "@/lib/state/business-copy";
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
  const { design, build, care } = t.services;
  const list = (items: string[]) => items.join("\n");

  return `# Johannes Mändle Webentwicklung

${t.meta.description}

- ${isDe ? "Seite" : "Page"}: https://www.jomaendle.com${t.path}
- ${isDe ? "Anfrageformular" : "Request form"}: https://www.jomaendle.com${t.path}#projekt
- ${isDe ? "E-Mail" : "Email"}: ${SITE.contact.email}
- ${isDe ? "Gespräch buchen" : "Book a call"}: ${SITE.contact.booking}

## ${t.services.heading}

${list([design, build, care].map((item) => `- **${item.title}**: ${item.desc}`))}
- **${t.apps.heading}**: ${isDe ? "Kundenbereich, Buchung, Abo oder ein eigenes Produkt." : "A customer area, booking, subscriptions or a product of your own."}
- **${t.takeover.heading}** ${t.takeover.text}

## ${t.prices.heading}

${t.prices.lede}

${list(t.prices.items.map((item) => `- **${item.title}**: ${[item.from, item.price, item.unit].filter(Boolean).join(" ")}. ${item.desc}`))}

## ${t.work.heading}

${t.experience}

${list(t.work.items.map((item) => `- [${item.title}](${item.href}) (${item.kind}): ${item.text}`))}
${list(t.work.more.map((item) => `- [${item.title}](${item.href}): ${item.text}`))}

## ${t.faq.heading}

${t.faq.items.map((item) => `### ${item.q}\n\n${item.a}`).join("\n\n")}
`;
}
