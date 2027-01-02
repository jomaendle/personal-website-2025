import Image from "next/image";
import { WebdesignStructuredData } from "@/components/structured-data";
import { JumpLink } from "@/components/webdesign/jump-link";
import {
  Contact,
  display,
  Faq,
  frame,
  Hero,
  lede,
  Offers,
  Panel,
  Prices,
  Steps,
  StudioPage,
} from "@/components/webdesign/page-parts";
import { SpeedProof } from "@/components/webdesign/speed-proof";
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
              sizes="(min-width: 1024px) 60vw, 170vw"
            />
          </div>
        </div>
        <Image
          {...showcase.calculator}
          alt={showcase.calculator.alt}
          loading="eager"
          sizes="(min-width: 1024px) 30vw, 75vw"
          className={styles.overlay}
        />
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
function CaseStudy({ t }: { t: WebdesignCopy["showcase"] }) {
  const shots = [t.search, t.calculator];
  return (
    <section className={cn(frame, "flex flex-col gap-10 sm:gap-14")}>
      <div className="flex flex-col gap-5">
        <h2 className={display}>{t.heading}</h2>
        <p className={lede}>{t.lede}</p>
      </div>
      <div className="grid gap-5 lg:grid-cols-12">
        {t.points.map((point, i) => {
          const shot = shots[i];
          return (
            <div
              key={point.title}
              data-case={i === 0 ? "search" : "calculator"}
              className={cn(
                styles.case,
                i === 0 ? "lg:col-span-7" : "lg:col-span-5",
              )}
            >
              <div className="flex flex-col gap-3 p-7 sm:p-10">
                <h3 className={title}>{point.title}</h3>
                <p className="max-w-[44ch] text-pretty text-(--soft) text-lg leading-relaxed">
                  {point.text}
                </p>
              </div>
              {shot ? (
                <div className={styles.caseShot}>
                  <Image
                    {...shot}
                    alt={shot.alt}
                    sizes="(min-width: 1024px) 64vw, 170vw"
                  />
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Services({ t }: { t: WebdesignCopy["services"] }) {
  return (
    <section className={cn(frame, "flex flex-col gap-10 sm:gap-14")}>
      <div className="flex flex-col gap-5">
        <h2 className={display}>{t.heading}</h2>
        <p className={lede}>{t.lede}</p>
      </div>
      <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
        {t.items.map((item) => (
          <li
            key={item.title}
            className="flex flex-col gap-2 border-border border-t py-7 sm:py-9"
          >
            <h3 className="font-medium text-2xl tracking-[-0.03em]">
              {item.title}
            </h3>
            <p className="max-w-[38ch] text-pretty text-lg text-muted-foreground leading-relaxed">
              {item.text}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Half price for small businesses nearby: the price, and who gets it. */
function Local({ t }: { t: WebdesignCopy["local"] }) {
  return (
    <section id="region" className={cn(frame, "scroll-mt-24")}>
      <div className={styles.local}>
        <div className="flex flex-col gap-6 lg:col-span-7">
          <h2 className={display}>{t.heading}</h2>
          <p className="max-w-[46ch] text-pretty text-(--soft) text-xl leading-relaxed">
            {t.text}
          </p>
        </div>
        <div className="flex flex-col gap-2 lg:col-span-5 lg:text-right">
          <p className="font-medium text-[clamp(3.25rem,7vw,6.5rem)] tabular-nums leading-none tracking-[-0.05em]">
            <span className="font-normal text-2xl tracking-normal">
              {t.from}{" "}
            </span>
            {t.price}
          </p>
          <p className="text-(--soft) text-lg">{t.instead}</p>
        </div>
        <div className="flex flex-col gap-5 lg:col-span-12">
          <h3 className="text-(--soft) text-lg">{t.conditionsLabel}</h3>
          <ul className="grid gap-x-10 lg:grid-cols-3">
            {t.conditions.map((condition) => (
              <li
                key={condition}
                className="text-pretty border-white/25 border-t py-5 text-xl leading-snug"
              >
                {condition}
              </li>
            ))}
          </ul>
          <JumpLink
            href="#projekt"
            className="mt-2 inline-flex min-h-14 items-center self-start whitespace-nowrap rounded-full bg-white px-6 font-medium text-black transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4 sm:px-8 sm:text-lg"
          >
            {t.cta}
          </JumpLink>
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
      {t.work.items.map((project) => (
        <Panel
          key={project.id}
          project={project}
          visit={t.work.visit}
          newWindow={t.newWindow}
        />
      ))}
    </section>
  );
}

export function WebdesignContent({ lang }: { lang: Lang }) {
  const t = WEBDESIGN_COPY[lang];
  return (
    <StudioPage t={t} lang={lang} current="websites">
      <WebdesignStructuredData lang={lang} />
      <Hero t={t.hero}>
        <Showcase t={t} />
      </Hero>
      <CaseStudy t={t.showcase} />
      <Services t={t.services} />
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
      <Prices t={t.prices} />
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
