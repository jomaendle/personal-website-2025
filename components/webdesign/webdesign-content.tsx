import Image from "next/image";
import { WebdesignStructuredData } from "@/components/structured-data";
import {
  Contact,
  display,
  Faq,
  frame,
  Globe,
  Hero,
  lede,
  Offers,
  PartList,
  Prices,
  Steps,
  StudioPage,
} from "@/components/webdesign/page-parts";
import { RequestLink } from "@/components/webdesign/request-link";
import { SpeedProof } from "@/components/webdesign/speed-proof";
import {
  ValuationCard,
  ValuationModel,
} from "@/components/webdesign/valuation-model";
import type { Lang } from "@/lib/state/business-copy";
import { WEBDESIGN_COPY, type WebdesignCopy } from "@/lib/state/webdesign-copy";
import { cn } from "@/lib/utils";
import styles from "./webdesign.module.css";

/**
 * WebdesignContent: /webdesign and /webdesign/en.
 *
 * Written for someone who runs a local business, searched for "Website
 * erstellen lassen" and has a minute. A real client website carries the page:
 * an estate agency, a local business itself, whose site does part of the
 * office's work. No invented businesses. They look nice and prove nothing.
 */

const title =
  "text-balance font-medium text-[clamp(1.6rem,2.4vw,2.25rem)] leading-tight tracking-[-0.035em]";

/** The client's homepage, with their calculator laid over its corner. */
function Showcase({ t }: { t: WebdesignCopy }) {
  const { showcase } = t;
  return (
    <figure className="flex flex-col gap-5">
      <div className={styles.showcase}>
        <div className={styles.window}>
          <div aria-hidden="true" className={styles.bar}>
            <span>{showcase.address}</span>
          </div>
          <div className={styles.view}>
            <Image
              {...showcase.home}
              alt={showcase.home.alt}
              preload
              sizes="(min-width: 1024px) 66vw, 130vw"
            />
          </div>
        </div>
        <div
          role="img"
          aria-label={showcase.calculator}
          data-nosnippet=""
          className={styles.overlay}
        >
          <ValuationCard />
        </div>
      </div>
      <figcaption className="text-muted-foreground">
        {showcase.caption}{" "}
        <a
          href={showcase.href}
          target="_blank"
          rel="noopener noreferrer"
          className="whitespace-nowrap text-foreground underline underline-offset-4"
        >
          {showcase.visit}
          <span className="sr-only"> {t.newWindow}</span>
        </a>
      </figcaption>
    </figure>
  );
}

/** What that website does for the office, in its own screens. */
function CaseStudy({ t }: { t: WebdesignCopy }) {
  const { showcase } = t;
  const [search, calculator] = showcase.points;
  return (
    <section className={cn(frame, "flex flex-col gap-10 sm:gap-14")}>
      <div className="flex flex-col gap-5">
        <h2 className={display}>{showcase.heading}</h2>
        <p className={lede}>{showcase.lede}</p>
      </div>
      <div className="grid gap-5 lg:grid-cols-12">
        <div data-case="search" className={cn(styles.case, "lg:col-span-7")}>
          <CaseText point={search} />
          <div className={styles.caseShot}>
            <Image
              {...showcase.search}
              alt={showcase.search.alt}
              sizes="(min-width: 1024px) 74vw, 150vw"
            />
          </div>
        </div>
        <div
          data-case="calculator"
          className={cn(styles.case, "lg:col-span-5")}
        >
          <CaseText point={calculator} />
          <div data-nosnippet="" className={styles.caseModel}>
            <ValuationModel
              href={`${showcase.href}/calculator`}
              more={showcase.more}
              newWindow={t.newWindow}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function CaseText({ point }: { point?: { title: string; text: string } }) {
  if (!point) return null;
  return (
    <div className="flex flex-col gap-3 p-7 sm:p-10">
      <h3 className={title}>{point.title}</h3>
      <p className="max-w-[44ch] text-pretty text-(--soft) text-lg leading-relaxed">
        {point.text}
      </p>
    </div>
  );
}

function Services({ t }: { t: WebdesignCopy["services"] }) {
  return (
    <section className={cn(frame, "flex flex-col gap-10 sm:gap-14")}>
      <div className="flex flex-col gap-5">
        <h2 className={display}>{t.heading}</h2>
        <p className={lede}>{t.lede}</p>
      </div>
      <PartList items={t.items} />
    </section>
  );
}

/** The discount, and who gets it. */
function Local({ t }: { t: WebdesignCopy["local"] }) {
  return (
    <section id="rabatt" className={cn(frame, "scroll-mt-24")}>
      <div className={styles.local}>
        <div className="flex flex-col gap-6 lg:col-span-7">
          <h2 className={display}>{t.heading}</h2>
          <p className="max-w-[46ch] text-pretty text-(--soft) text-xl leading-relaxed">
            {t.text}
          </p>
        </div>
        <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end lg:text-right">
          <p className="whitespace-nowrap font-medium text-[clamp(4.5rem,9vw,8.5rem)] tabular-nums leading-[0.85] tracking-[-0.06em]">
            {t.figure}
          </p>
          <p className="max-w-[28ch] text-(--soft) text-lg leading-snug">
            {t.figureLabel}
          </p>
        </div>
        <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:col-span-12">
          {t.conditions.map((condition) => (
            <li
              key={condition.title}
              className="flex flex-col gap-2 border-white/30 border-t pt-5"
            >
              <h3 className="font-medium text-2xl tracking-[-0.03em]">
                {condition.title}
              </h3>
              <p className="max-w-[38ch] text-pretty text-(--soft) text-lg leading-snug">
                {condition.text}
              </p>
            </li>
          ))}
        </ul>
        <RequestLink
          type="website"
          message={t.message}
          className="inline-flex min-h-14 items-center justify-self-start whitespace-nowrap rounded-full bg-white px-8 font-medium text-black text-lg transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4 lg:col-span-12"
        >
          {t.cta}
        </RequestLink>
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
      {t.work.items.map((project) => (
        <Globe key={project.title} project={project} newWindow={t.newWindow} />
      ))}
    </section>
  );
}

export function WebdesignContent({ lang }: { lang: Lang }) {
  const t = WEBDESIGN_COPY[lang];
  return (
    <StudioPage t={t} lang={lang} current="websites">
      <WebdesignStructuredData lang={lang} />
      <Hero t={t.hero} lang={lang}>
        <Showcase t={t} />
      </Hero>
      <CaseStudy t={t} />
      <Services t={t.services} />
      <Prices t={t.prices} request={{ type: "website", ...t.size }} />
      <Local t={t.local} />
      <SpeedProof
        t={{ unit: t.speed.unit, label: t.speed.label }}
        lang={lang}
        className={frame}
      >
        <div className="flex flex-col gap-5">
          <h2 className={display}>{t.speed.heading}</h2>
          <p className="max-w-[44ch] text-pretty text-lg text-muted-foreground leading-relaxed">
            {t.speed.text}
          </p>
        </div>
      </SpeedProof>
      <Work t={t} />
      <Steps t={t.steps} />
      <Faq t={t.faq} />
      <Contact
        heading={t.contact.heading}
        text={t.contact.lede}
        lang={lang}
        types={["website"]}
      />
      <Offers lang={lang} current="websites" />
    </StudioPage>
  );
}
