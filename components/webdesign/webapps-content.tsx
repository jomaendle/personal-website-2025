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
  Named,
  Offers,
  PartList,
  Person,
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
  const takeoverId = lang === "de" ? "ki-projekte" : "ai-projects";
  return (
    <StudioPage t={t} lang={lang} current="apps">
      <WebappsStructuredData lang={lang} />
      <Hero t={t.hero} tools={t.tools} lang={lang}>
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
      <section className={cn(frame, "flex flex-col gap-12 sm:gap-16")}>
        <div className="flex flex-col gap-5">
          <h2 className={display}>{t.apps.heading}</h2>
          <p className={lede}>{t.apps.text}</p>
        </div>
        <div className="flex flex-col gap-14 sm:gap-20">
          {t.apps.groups.map((group) => (
            <div
              key={group.title}
              className="grid gap-x-10 gap-y-10 border-foreground border-t-2 pt-7 xl:grid-cols-[1fr_3fr]"
            >
              <h3 className="font-medium text-[clamp(1.6rem,2.4vw,2.25rem)] leading-tight tracking-[-0.035em]">
                {group.title}
              </h3>
              <PartList items={group.items} heading="h4" />
            </div>
          ))}
        </div>
      </section>
      <Prices t={t.prices} request={{ type: "app", ...sites.size }} />
      <section
        id={takeoverId}
        className={cn(
          frame,
          "grid scroll-mt-28 items-center gap-x-14 gap-y-10 lg:grid-cols-[5fr_7fr]",
        )}
      >
        <div className="flex flex-col gap-7">
          <h2 className={cn(display, "leading-[1.12]")}>
            <Named
              text={t.takeover.heading}
              names={t.tools.items.map((tool) => tool.name)}
            />
          </h2>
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
        <Person heading={t.more.heading} text={t.more.text} lang={lang} />
        <div className={styles.phonePanel}>
          <div className="flex flex-col items-start gap-6 p-7 sm:p-10 lg:self-center lg:p-14">
            <h3 className="text-balance font-medium text-[clamp(2.1rem,4.2vw,4rem)] leading-none tracking-[-0.045em]">
              {t.phone.title}
            </h3>
            <p className="max-w-[40ch] text-pretty text-lg text-white/80 leading-relaxed sm:text-xl">
              {t.phone.text}
            </p>
            <a
              href="/ios"
              className="inline-flex min-h-14 items-center rounded-full bg-white px-8 font-medium text-black text-lg transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4"
            >
              {t.phone.cta}
            </a>
          </div>
          <div className={styles.phones}>
            <Image
              src="/webdesign/handy-sperrbildschirm.webp"
              width={780}
              height={1630}
              alt={t.phone.lock}
              sizes="(min-width: 1024px) 23rem, 60vw"
            />
            <Image
              src="/webdesign/handy-fotos.webp"
              width={780}
              height={1630}
              alt={t.phone.photos}
              sizes="(min-width: 1024px) 23rem, 60vw"
            />
          </div>
        </div>
        <Gallery items={t.more.items} newWindow={sites.newWindow} />
      </section>
      <Steps t={t.steps} />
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
