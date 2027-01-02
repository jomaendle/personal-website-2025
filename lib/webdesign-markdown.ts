import { SITE } from "@/lib/config/site";
import type { Lang } from "@/lib/state/business-copy";
import { OFFERS, type OfferId } from "@/lib/state/offers";
import { TRAINING_COPY } from "@/lib/state/training-copy";
import { WEBAPPS_COPY } from "@/lib/state/webapps-copy";
import { type Prices, WEBDESIGN_COPY } from "@/lib/state/webdesign-copy";

/** Every price on its line, with what is in it. */
function priceList({ items, note }: Prices): string {
  const lines = items.map((item) =>
    [
      `- **${item.title}**: ${[item.from, item.price, item.unit].filter(Boolean).join(" ")}. ${item.desc}`,
      item.points ? ` ${item.points.join(", ")}.` : "",
    ].join(""),
  );
  return [lines.join("\n"), note].filter(Boolean).join("\n\n");
}

/** Links to the offers that have pages of their own. */
function otherOffers(lang: Lang, current: OfferId): string {
  const t = OFFERS[lang];
  const links = t.items
    .filter((offer) => offer.id !== current)
    .map(
      (offer) =>
        `- [${offer.title}](https://www.jomaendle.com${offer.href}): ${offer.text}`,
    );
  return `## ${t.label}\n\n${links.join("\n")}`;
}

/**
 * Agent-readable markdown mirror of /webdesign, from the copy the page renders.
 */
export function renderWebdesignMarkdown(lang: Lang): string {
  const t = WEBDESIGN_COPY[lang];
  const isDe = lang === "de";
  const { showcase, local } = t;
  const list = (items: string[]) => items.join("\n");

  return `# Johannes Mändle Webentwicklung: ${t.meta.title}

${t.meta.description}

- ${isDe ? "Seite" : "Page"}: https://www.jomaendle.com${t.path}
- ${isDe ? "Anfrageformular" : "Request form"}: https://www.jomaendle.com${t.path}#projekt
- ${isDe ? "E-Mail" : "Email"}: ${SITE.contact.email}
- ${isDe ? "Telefon" : "Phone"}: ${SITE.contact.phone}
- ${isDe ? "Gespräch buchen" : "Book a call"}: ${SITE.contact.booking}
- ${isDe ? "Anbieter: Johannes Mändle, Leimen bei Heidelberg" : "Provider: Johannes Mändle, Leimen near Heidelberg, Germany"}
- ${isDe ? "Antwort: werktags innerhalb von 24 Stunden" : "Reply: within 24 hours on working days"}

## ${showcase.heading}: [${showcase.name}](${showcase.href})

${showcase.lede}

${list(showcase.points.map((item) => `- **${item.title}**: ${item.text}`))}

## ${t.services.heading}

${list(t.services.items.map((item) => `- **${item.title}**: ${item.text}`))}

## ${t.steps.heading}

${list(t.steps.items.map((step, i) => `${i + 1}. **${step.title}**: ${step.text}`))}

## ${t.prices.heading}

${t.prices.lede}

${priceList(t.prices)}

### ${local.heading}

${local.figure} ${local.figureLabel}

${list(local.conditions.map((item) => `- **${item.title}**: ${item.text}`))}

## ${t.work.heading}

${t.experience}

${list(t.work.items.map((item) => `- [${item.title}](${item.href}): ${item.text}`))}

## ${t.faq.heading}

${t.faq.items.map((item) => `### ${item.q}\n\n${item.a}`).join("\n\n")}

${otherOffers(lang, "websites")}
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
- ${isDe ? "Telefon" : "Phone"}: ${SITE.contact.phone}
- ${isDe ? "Gespräch buchen" : "Book a call"}: ${SITE.contact.booking}
- ${isDe ? "Anbieter: Johannes Mändle, Leimen bei Heidelberg" : "Provider: Johannes Mändle, Leimen near Heidelberg, Germany"}
- ${isDe ? "Antwort: werktags innerhalb von 24 Stunden" : "Reply: within 24 hours on working days"}

## ${t.apps.heading}

${t.apps.text}

${t.apps.groups.map((group) => `### ${group.title}\n\n${list(group.items.map((item) => `- **${item.title}**: ${item.text}`))}`).join("\n\n")}

## ${t.takeover.heading}

${t.takeover.text}

## ${t.steps.heading}

${list(t.steps.items.map((step, n) => `${n + 1}. **${step.title}**: ${step.text}`))}

## ${t.prices.heading}

${t.prices.lede}

${priceList(t.prices)}

## ${t.more.heading}

${t.more.text}

${list(t.more.items.map((item) => `- [${item.title}](${item.href}): ${item.text}`))}

## ${t.faq.heading}

${t.faq.items.map((item) => `### ${item.q}\n\n${item.a}`).join("\n\n")}

${otherOffers(lang, "apps")}
`;
}

/** The same for /ki-schulung. */
export function renderTrainingMarkdown(lang: Lang): string {
  const t = TRAINING_COPY[lang];
  const isDe = lang === "de";
  const list = (items: string[]) => items.join("\n");

  return `# Johannes Mändle Webentwicklung: ${t.meta.title}

${t.meta.description}

- ${isDe ? "Seite" : "Page"}: https://www.jomaendle.com${t.path}
- ${isDe ? "Anfrageformular" : "Request form"}: https://www.jomaendle.com${t.path}#projekt
- ${isDe ? "E-Mail" : "Email"}: ${SITE.contact.email}
- ${isDe ? "Telefon" : "Phone"}: ${SITE.contact.phone}
- ${isDe ? "Gespräch buchen" : "Book a call"}: ${SITE.contact.booking}
- ${isDe ? "Anbieter: Johannes Mändle, Leimen bei Heidelberg" : "Provider: Johannes Mändle, Leimen near Heidelberg, Germany"}
- ${isDe ? "Antwort: werktags innerhalb von 24 Stunden" : "Reply: within 24 hours on working days"}

## ${t.courses.heading}

${t.courses.lede}

### ${t.courses.flagship.name}

${t.courses.flagship.text} ${t.courses.flagship.facts.join(", ")}.

${list(t.courses.flagship.days.map((day) => `- **${day.name}**: ${day.items.map((item) => item.title).join("; ")}`))}

${t.courses.flagship.result}: ${t.courses.flagship.takeaways.join("; ")}.

${t.courses.flagship.fit}

${t.courses.items.map((course) => `### ${course.name}\n\n${course.length}. ${course.text}`).join("\n\n")}

${t.courses.note}

## ${t.topics.heading}

${t.topics.text}

${t.topics.groups.map((group) => `### ${group.name}\n\n${list(group.items.map((item) => `- ${item}`))}`).join("\n\n")}

## ${t.size.heading}

${list(t.size.formats.map((format) => `- **${format.title}** (${isDe ? "bis" : "up to"} ${t.size.people.replace("{n}", String(format.max))}): ${format.text}`))}

## ${t.steps.heading}

${list(t.steps.items.map((step, i) => `${i + 1}. **${step.title}**: ${step.text}`))}

## ${t.trainer.heading}

${t.trainer.text}

${list(t.trainer.facts.map((fact) => `- **${fact.figure} ${fact.title}**: ${fact.text}`))}
${list(t.trainer.items.map((item) => `- **${item.title}**: ${item.text}${item.link ? ` [${item.link.label}](https://www.jomaendle.com${item.link.href})` : ""}`))}

## ${t.prices.heading}

${t.prices.lede}

${priceList(t.prices)}

## ${t.faq.heading}

${t.faq.items.map((item) => `### ${item.q}\n\n${item.a}`).join("\n\n")}

${otherOffers(lang, "training")}
`;
}

/** One of the mirrors above, pointing search engines to the page it copies. */
export function markdownResponse(body: string, path: string): Response {
  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
      Link: `<https://www.jomaendle.com${path}>; rel="canonical"`,
    },
  });
}
