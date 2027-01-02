import Image from "next/image";
import { WebappsStructuredData } from "@/components/structured-data";
import { HironimoModel } from "@/components/webdesign/hironimo-model";
import {
  Contact,
  display,
  Faq,
  frame,
  Gallery,
  Hero,
  lede,
  Offers,
  Prices,
  primary,
  Steps,
  StudioPage,
} from "@/components/webdesign/page-parts";
import { RequestLink } from "@/components/webdesign/request-link";
import { TakeoverModel } from "@/components/webdesign/takeover-model";
import type { Lang } from "@/lib/state/business-copy";
import { WEBAPPS_COPY } from "@/lib/state/webapps-copy";
import { WEBDESIGN_COPY } from "@/lib/state/webdesign-copy";
import { cn } from "@/lib/utils";
import styles from "./webdesign.module.css";

/** WebappsContent: /web-apps and /web-apps/en, for founders and product owners. */
export function WebappsContent({ lang }: { lang: Lang }) {
  const t = WEBAPPS_COPY[lang];
  const sites = WEBDESIGN_COPY[lang];
  const [globe, ...smaller] = t.more.items;
  const takeoverId = lang === "de" ? "ki-projekte" : "ai-projects";
  return (
    <StudioPage t={t} lang={lang} current="apps">
      <WebappsStructuredData lang={lang} />
      <Hero t={t.hero}>
        <figure className="flex flex-col gap-5">
          <figcaption className="order-last text-muted-foreground">
            {t.apps.example}
          </figcaption>
          <div
            data-nosnippet=""
            className={cn(styles.apps, "p-4 sm:p-10 lg:p-12")}
          >
            <HironimoModel t={t.apps.model} />
          </div>
        </figure>
      </Hero>
      <section
        className={cn(frame, "grid gap-x-14 gap-y-7 lg:grid-cols-[5fr_7fr]")}
      >
        <h2 className={display}>{t.apps.heading}</h2>
        <p className={lede}>{t.apps.text}</p>
      </section>
      <section
        id={takeoverId}
        className={cn(
          frame,
          "grid scroll-mt-28 items-center gap-x-14 gap-y-10 lg:grid-cols-[5fr_7fr]",
        )}
      >
        <div className="flex flex-col gap-7">
          <h2 className={display}>{t.takeover.heading}</h2>
          <p className="max-w-[46ch] text-pretty text-lg text-muted-foreground leading-relaxed">
            {t.takeover.text}
          </p>
          <RequestLink type="takeover" className={cn(primary, "self-start")}>
            {t.takeover.cta}
          </RequestLink>
        </div>
        <TakeoverModel t={t.takeover} />
      </section>
      <section
        id="arbeiten"
        className={cn(frame, "flex scroll-mt-24 flex-col gap-10 sm:gap-14")}
      >
        <div className="flex flex-col gap-5">
          <h2 className={display}>{t.more.heading}</h2>
          <p className={lede}>{t.more.text}</p>
        </div>
        {globe ? (
          <a
            href={globe.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.globe}
          >
            <Image
              {...globe.image}
              alt={globe.image.alt}
              sizes="(min-width: 1024px) 92rem, 200vw"
            />
            <span className={styles.globeText}>
              <span className="block font-medium text-[clamp(2rem,3.8vw,3.5rem)] leading-none tracking-[-0.045em]">
                {globe.title}
                <span className="sr-only"> {sites.newWindow}</span>
              </span>
              <span className="mt-4 block max-w-[28ch] text-lg text-white/75 leading-snug sm:text-xl">
                {globe.text}
              </span>
            </span>
          </a>
        ) : null}
        <Gallery items={smaller} newWindow={sites.newWindow} />
      </section>
      <Steps t={t.steps} />
      <Prices t={t.prices} />
      <Faq t={t.faq} />
      <Contact
        heading={t.contact.heading}
        text={t.contact.lede}
        lang={lang}
        types={["app", "takeover"]}
        placeholder={t.contact.placeholder}
      />
      <Offers lang={lang} current="apps" />
    </StudioPage>
  );
}
