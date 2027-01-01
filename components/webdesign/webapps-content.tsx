import { Link } from "next-view-transitions";
import { WebappsStructuredData } from "@/components/structured-data";
import { AppModel } from "@/components/webdesign/app-model";
import {
  Contact,
  display,
  Faq,
  frame,
  Gallery,
  Hero,
  Panel,
  Prices,
  primary,
  StudioPage,
  textLink,
} from "@/components/webdesign/page-parts";
import { RequestLink } from "@/components/webdesign/request-link";
import { TakeoverModel } from "@/components/webdesign/takeover-model";
import type { Lang } from "@/lib/state/business-copy";
import { WEBAPPS_COPY } from "@/lib/state/webapps-copy";
import { WEBDESIGN_COPY } from "@/lib/state/webdesign-copy";
import { cn } from "@/lib/utils";
import styles from "./webdesign.module.css";

const heading =
  "text-balance font-medium text-[clamp(2.1rem,4.4vw,4rem)] leading-none tracking-[-0.045em]";

/** WebappsContent: /web-apps and /web-apps/en, for founders and product owners. */
export function WebappsContent({ lang }: { lang: Lang }) {
  const t = WEBAPPS_COPY[lang];
  const sites = WEBDESIGN_COPY[lang];
  const hironimo = sites.work.items.find((item) => item.id === "hironimo");
  const takeoverId = lang === "de" ? "ki-projekte" : "ai-projects";
  return (
    <StudioPage
      t={t}
      lang={lang}
      links={[
        { href: `#${takeoverId}`, label: t.nav.takeover },
        { href: "#arbeiten", label: t.nav.work },
        { href: "#preise", label: t.nav.prices },
      ]}
    >
      <WebappsStructuredData lang={lang} />
      <Hero t={t.hero}>
        <figure className="flex flex-col gap-5">
          <div className={cn(styles.apps, "p-5 sm:p-12 lg:p-14")}>
            <AppModel t={t.apps.model} />
          </div>
          <figcaption className="text-muted-foreground">
            {t.apps.example}
          </figcaption>
        </figure>
      </Hero>
      <section
        id={takeoverId}
        className={cn(
          frame,
          "grid scroll-mt-28 items-center gap-x-16 gap-y-10 lg:grid-cols-2",
        )}
      >
        <div className="flex flex-col gap-7">
          <h2 className={heading}>{t.takeover.heading}</h2>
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
        <h2 className={display}>{t.more.heading}</h2>
        {hironimo ? (
          <Panel
            project={hironimo}
            visit={sites.work.visit}
            newWindow={sites.newWindow}
          />
        ) : null}
        <Gallery items={t.more.items} newWindow={sites.newWindow} />
      </section>
      <Prices t={t.prices}>
        {t.prices.sitesText}{" "}
        <Link href={sites.path} className={cn(textLink, "text-foreground")}>
          {t.prices.sitesLink}
        </Link>
      </Prices>
      <Faq t={t.faq} />
      <Contact
        heading={t.contact.heading}
        text={t.contact.lede}
        lang={lang}
        types={["app", "takeover"]}
        placeholder={t.contact.placeholder}
      />
    </StudioPage>
  );
}
