import { Link } from "next-view-transitions";
import { WebdesignStructuredData } from "@/components/structured-data";
import { BeforeAfter } from "@/components/webdesign/before-after";
import {
  Contact,
  display,
  Faq,
  frame,
  Hero,
  lede,
  Panel,
  Prices,
  StudioPage,
  textLink,
} from "@/components/webdesign/page-parts";
import { SampleSite } from "@/components/webdesign/sample-site";
import {
  BookingModel,
  CareModel,
  EditModel,
} from "@/components/webdesign/service-visuals";
import type { Lang } from "@/lib/state/business-copy";
import { WEBDESIGN_COPY, type WebdesignCopy } from "@/lib/state/webdesign-copy";
import { cn } from "@/lib/utils";
import styles from "./webdesign.module.css";

/**
 * WebdesignContent: /webdesign and /webdesign/en.
 *
 * Written for one reader: someone who runs a restaurant, a workshop or a shop,
 * searched for "Website erstellen lassen" and has a minute. The order follows
 * their questions. What is it and what does it cost, what changes for me, who
 * else has he done it for, how does it go, and how do I start.
 *
 * Deliberately not in the editorial frame of the other pages. The page is a
 * studio site of its own, with colour only from the work.
 */

/** What a small restaurant would get, on a computer and a phone. */
function Devices({ t }: { t: WebdesignCopy["samples"] }) {
  const sample = t.styles.restaurant;
  const site = {
    style: "restaurant",
    copy: sample,
    name: sample.name,
  } as const;
  return (
    <figure className="flex flex-col gap-5">
      <div
        role="img"
        aria-label={`${t.caption}: ${sample.name}`}
        className={styles.devices}
      >
        <div className={styles.browser}>
          <div className={styles.bar}>
            <span>da-nino.de</span>
          </div>
          <div className={styles.stage}>
            <SampleSite {...site} device="wide" eager />
          </div>
        </div>
        <div className={styles.phone}>
          <div className={styles.screen}>
            <SampleSite {...site} device="phone" eager />
          </div>
        </div>
      </div>
      <figcaption className="text-muted-foreground">{t.caption}</figcaption>
    </figure>
  );
}

function Compare({ t }: { t: WebdesignCopy }) {
  return (
    <section className={cn(frame, "flex flex-col gap-10 sm:gap-14")}>
      <div className="flex flex-col gap-5">
        <h2 className={display}>{t.compare.heading}</h2>
        <p className={lede}>{t.compare.lede}</p>
      </div>
      <div className="flex flex-col gap-5">
        <BeforeAfter t={t.compare} sample={t.samples.styles.joiner} />
        <p className="text-muted-foreground">{t.compare.hint}</p>
      </div>
    </section>
  );
}

function TileText({
  title,
  desc,
  example,
}: {
  title: string;
  desc: string;
  example: string;
}) {
  return (
    <div className="flex flex-col gap-4 p-7 sm:p-10">
      <h3 className="text-balance font-medium text-[clamp(1.9rem,3vw,2.75rem)] leading-none tracking-[-0.04em]">
        {title}
      </h3>
      <p className="max-w-[44ch] text-pretty text-lg text-muted-foreground leading-relaxed">
        {desc}
      </p>
      <p className="text-muted-foreground">{example}</p>
    </div>
  );
}

function Services({ t }: { t: WebdesignCopy }) {
  const { design, build, care, edit } = t.services;
  const cafe = t.samples.styles.cafe;
  return (
    <section
      className={cn(frame, "flex scroll-mt-24 flex-col gap-10 sm:gap-14")}
    >
      <h2 className={display}>{t.services.heading}</h2>
      <div className="grid gap-5 lg:grid-cols-2">
        <div className={cn(styles.tile, "lg:col-span-2 lg:min-h-[34rem]")}>
          <div className="grid flex-1 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <TileText {...design} />
            </div>
            <div
              aria-hidden="true"
              className={cn(styles.board, "lg:col-span-7")}
            >
              <div className={cn(styles.sheet, styles.sheetWide)}>
                <SampleSite
                  style="cafe"
                  copy={cafe}
                  name={cafe.name}
                  device="wide"
                  sizes="(min-width: 1024px) 62vw, 105vw"
                />
                <div className={styles.plan}>
                  <i className="h-[5cqw] w-full" />
                  <i className="mt-[3cqw] h-[20cqw] w-[56cqw]" />
                  <i className="h-[4cqw] w-[34cqw]" />
                  <i className="h-[6cqw] w-[19cqw]" />
                </div>
              </div>
              <div
                className={cn(styles.sheet, styles.screen, styles.sheetPhone)}
              >
                <SampleSite
                  style="cafe"
                  copy={cafe}
                  name={cafe.name}
                  device="phone"
                  sizes="(min-width: 1024px) 400px, 220px"
                />
                <div className={styles.plan}>
                  <i className="mt-[10cqw] h-[10cqw] w-full" />
                  <i className="mt-[6cqw] h-[48cqw] w-full" />
                  <i className="h-[14cqw] w-[60cqw]" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.tile}>
          <TileText {...build} />
          <BookingModel t={build} />
        </div>
        <div className={styles.tile}>
          <TileText {...care} />
          <CareModel t={care} sample={t.samples.styles.florist} />
        </div>
        <div className={cn(styles.tile, styles.edit, "lg:col-span-2")}>
          <TileText {...edit} />
          <EditModel t={edit} sample={cafe} />
        </div>
      </div>
    </section>
  );
}

function Work({ t }: { t: WebdesignCopy }) {
  return (
    <section
      id="arbeiten"
      className={cn(frame, "flex scroll-mt-24 flex-col gap-10 sm:gap-14")}
    >
      <div className="flex flex-col gap-5">
        <h2 className={display}>{t.work.heading}</h2>
        <p className={lede}>{t.experience}</p>
      </div>
      <div className="flex flex-col gap-8">
        {t.work.items.map((project) => (
          <Panel
            key={project.id}
            project={project}
            visit={t.work.visit}
            newWindow={t.newWindow}
          />
        ))}
      </div>
    </section>
  );
}

function Steps({ t }: { t: WebdesignCopy["steps"] }) {
  return (
    <section
      id="ablauf"
      className={cn(frame, "flex scroll-mt-24 flex-col gap-10 sm:gap-14")}
    >
      <h2 className={display}>{t.heading}</h2>
      <ol className="grid gap-x-10 gap-y-10 md:grid-cols-3">
        {t.items.map((step, i) => (
          <li
            key={step.title}
            className="flex flex-col gap-3 border-foreground border-t-2 pt-5"
          >
            <span
              aria-hidden="true"
              className="text-lg text-muted-foreground tabular-nums"
            >
              {i + 1}
            </span>
            <h3 className="text-balance font-medium text-[clamp(1.5rem,2.3vw,2.1rem)] leading-tight tracking-[-0.03em]">
              {step.title}
            </h3>
            <p className="max-w-[34ch] text-pretty text-lg text-muted-foreground leading-relaxed">
              {step.text}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function WebdesignContent({ lang }: { lang: Lang }) {
  const t = WEBDESIGN_COPY[lang];
  return (
    <StudioPage
      t={t}
      lang={lang}
      links={[
        { href: "#arbeiten", label: t.nav.work },
        { href: "#ablauf", label: t.nav.steps },
        { href: "#preise", label: t.nav.prices },
      ]}
    >
      <WebdesignStructuredData lang={lang} />
      <Hero t={t.hero}>
        <Devices t={t.samples} />
      </Hero>
      <Compare t={t} />
      <Services t={t} />
      <Work t={t} />
      <Steps t={t.steps} />
      <Prices t={t.prices}>
        {t.prices.appsText}{" "}
        <Link
          href={lang === "de" ? "/web-apps" : "/web-apps/en"}
          className={cn(textLink, "text-foreground")}
        >
          {t.prices.appsLink}
        </Link>
      </Prices>
      <Faq t={t.faq} />
      <Contact
        heading={t.contact.heading}
        text={t.contact.lede}
        lang={lang}
        types={["website"]}
      />
    </StudioPage>
  );
}
