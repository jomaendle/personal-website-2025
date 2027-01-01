import Image from "next/image";
import { Link } from "next-view-transitions";
import { ThemeToggle } from "@/components/theme-toggle";
import { AppModel } from "@/components/webdesign/app-model";
import { BeforeAfter } from "@/components/webdesign/before-after";
import { PreviewStage } from "@/components/webdesign/preview-stage";
import { ProjectForm } from "@/components/webdesign/project-form";
import { RequestLink } from "@/components/webdesign/request-link";
import { SampleSite } from "@/components/webdesign/sample-site";
import {
  BookingModel,
  CareModel,
} from "@/components/webdesign/service-visuals";
import { TakeoverModel } from "@/components/webdesign/takeover-model";
import { SITE } from "@/lib/config/site";
import type { Lang } from "@/lib/state/business-copy";
import {
  WEBDESIGN_COPY,
  type WebdesignCopy,
  type WebdesignProject,
} from "@/lib/state/webdesign-copy";
import { cn } from "@/lib/utils";
import styles from "./webdesign.module.css";

/**
 * WebdesignContent: /webdesign and /webdesign/en.
 *
 * Deliberately not in the editorial frame of the other pages. Visitors here
 * are judging whether I can make something look good, so the page is a studio
 * site of its own: plain ground, large type, and colour only from the work.
 * It keeps the shared tokens, both themes, and the same inquiry endpoint.
 */

const focusRing =
  "focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const primary = cn(
  "inline-flex min-h-14 items-center rounded-full bg-foreground px-8 font-medium text-background text-lg transition-opacity hover:opacity-85",
  focusRing,
);
const frame = "mx-auto w-full max-w-[92rem] px-5 sm:px-8 lg:px-12";
const display =
  "text-balance font-medium text-[clamp(2.5rem,6.6vw,6.25rem)] leading-[0.96] tracking-[-0.045em]";

function Header({ t, lang }: { t: WebdesignCopy; lang: Lang }) {
  const link = cn(
    "inline-flex min-h-11 items-center rounded transition-colors hover:text-brand",
    focusRing,
  );
  return (
    <header lang={lang} className="sticky top-0 z-30 bg-background">
      <div className={cn(frame, "flex h-16 items-center gap-x-1.5 sm:gap-x-7")}>
        <a
          href="#main-content"
          className={cn(
            link,
            "mr-auto whitespace-nowrap font-medium text-lg tracking-[-0.02em]",
          )}
        >
          Johannes Mändle
        </a>
        <nav aria-label={t.nav.work} className="hidden gap-7 lg:flex">
          <a href="#arbeiten" className={link}>
            {t.nav.work}
          </a>
          <a href="#leistungen" className={link}>
            {t.nav.services}
          </a>
          <a href="#preise" className={link}>
            {t.nav.prices}
          </a>
        </nav>
        <div className="flex items-center sm:gap-1">
          <Link
            href={t.switchHref}
            hrefLang={lang === "de" ? "en" : "de"}
            aria-label={t.switchLabel}
            className={cn(link, "min-w-11 justify-center")}
          >
            {t.switchTo}
          </Link>
          <ThemeToggle />
        </div>
        <a
          href="#projekt"
          className={cn(
            "hidden min-h-11 items-center rounded-full bg-foreground px-4 font-medium text-background transition-opacity hover:opacity-85 sm:px-5 min-[23rem]:inline-flex",
            focusRing,
          )}
        >
          <span className="sm:hidden">{t.nav.ctaShort}</span>
          <span className="hidden sm:inline">{t.nav.cta}</span>
        </a>
      </div>
    </header>
  );
}

function Panel({
  project,
  visit,
  newWindow,
}: {
  project: WebdesignProject;
  visit: string;
  newWindow: string;
}) {
  return (
    <article
      data-project={project.id}
      className={cn(styles.panel, "flex flex-col lg:grid lg:grid-cols-12")}
    >
      <div className="flex flex-col justify-between gap-8 p-6 sm:p-10 lg:col-span-5 lg:p-12">
        <div className="flex flex-col gap-3">
          <h3 className="font-medium text-[clamp(2.4rem,4.4vw,4.25rem)] leading-none tracking-[-0.045em]">
            {project.title}
          </h3>
          <p className="text-(--tint) text-lg">{project.kind}</p>
        </div>
        <div className="flex flex-col gap-6">
          <p className="max-w-[34ch] text-pretty text-xl leading-snug xl:text-2xl">
            {project.text}
          </p>
          <ul className="flex max-w-[44ch] flex-col text-white/80">
            {project.facts.map((fact) => (
              <li key={fact} className="border-white/15 border-t py-2.5">
                {fact}
              </li>
            ))}
          </ul>
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center self-start rounded-full bg-white px-6 font-medium text-black transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4"
          >
            {visit}
            <span className="sr-only">
              : {project.title} {newWindow}
            </span>
          </a>
        </div>
      </div>
      <div className="relative ml-6 aspect-[4/3] sm:ml-10 lg:col-span-7 lg:mt-12 lg:ml-6 lg:aspect-auto">
        <Image
          {...project.image}
          alt={project.image.alt}
          sizes="(min-width: 1024px) 1200px, 150vw"
          className="absolute inset-0 size-full rounded-tl-2xl object-cover object-[31%_0%]"
        />
        <Image
          {...project.detail}
          alt={project.detail.alt}
          sizes="(min-width: 1024px) 560px, 75vw"
          className={cn(
            styles.drift,
            "absolute bottom-[8%] -left-3 h-auto w-[78%] rounded-xl shadow-[0_30px_70px_-10px_rgb(0_0_0/.75)] lg:-left-10",
          )}
        />
      </div>
    </article>
  );
}

function Work({ t }: { t: WebdesignCopy }) {
  return (
    <section
      id="arbeiten"
      className={cn(frame, "flex scroll-mt-24 flex-col gap-10 sm:gap-14")}
    >
      <h2 className={display}>{t.work.heading}</h2>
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
      <div className="flex flex-col gap-6 pt-6">
        <h3 className="font-medium text-2xl tracking-[-0.02em]">
          {t.work.moreHeading}
        </h3>
        <ul className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-x-8 sm:overflow-visible sm:px-0">
          {t.work.more.map((item) => (
            <li
              key={item.title}
              className="w-[78%] shrink-0 snap-start sm:w-auto"
            >
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn("group block rounded-2xl", focusRing)}
              >
                <span className="block overflow-hidden rounded-2xl border border-border">
                  <Image
                    {...item.image}
                    alt={item.image.alt}
                    sizes="(min-width: 640px) 30vw, 78vw"
                    className="h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                  />
                </span>
                <span className="mt-4 block font-medium text-lg group-hover:underline">
                  {item.title}
                  <span className="sr-only"> {t.newWindow}</span>
                </span>
                <span className="block text-muted-foreground">{item.text}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Compare({ t }: { t: WebdesignCopy }) {
  return (
    <section className={cn(frame, "flex flex-col gap-10 sm:gap-14")}>
      <div className="grid items-end gap-x-12 gap-y-6 lg:grid-cols-12">
        <h2 className={cn(display, "lg:col-span-8")}>{t.compare.heading}</h2>
        <p className="max-w-[42ch] text-pretty text-lg text-muted-foreground leading-relaxed lg:col-span-4">
          {t.compare.lede}
        </p>
      </div>
      <div className="flex flex-col gap-5">
        <BeforeAfter t={t.compare} sample={t.preview.styles.restaurant} />
        <p className="text-muted-foreground">{t.compare.hint}</p>
      </div>
    </section>
  );
}

function TileText({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="flex flex-col gap-4 p-7 sm:p-10">
      <h3 className="font-medium text-[clamp(1.9rem,3vw,2.75rem)] leading-none tracking-[-0.04em]">
        {title}
      </h3>
      <p className="max-w-[44ch] text-pretty text-lg text-muted-foreground leading-relaxed">
        {desc}
      </p>
    </div>
  );
}

function Services({ t }: { t: WebdesignCopy }) {
  const { design, build, care } = t.services;
  const joiner = t.preview.styles.joiner;
  return (
    <section
      id="leistungen"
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
                  style="joiner"
                  copy={joiner}
                  name={joiner.name}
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
                  style="joiner"
                  copy={joiner}
                  name={joiner.name}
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
          <TileText title={build.title} desc={build.desc} />
          <BookingModel t={build} />
        </div>
        <div className={styles.tile}>
          <TileText title={care.title} desc={care.desc} />
          <CareModel t={care} sample={t.preview.styles.florist} />
        </div>
      </div>
    </section>
  );
}

function Apps({ t }: { t: WebdesignCopy }) {
  return (
    <section id="web-apps" className={cn(frame, "scroll-mt-24")}>
      <div
        className={cn(
          styles.apps,
          "grid items-center gap-x-16 gap-y-10 p-6 sm:p-12 lg:grid-cols-2 lg:p-16",
        )}
      >
        <div className="flex flex-col gap-7">
          <h2 className="text-balance font-medium text-[clamp(2.1rem,4.4vw,4rem)] leading-none tracking-[-0.045em]">
            {t.apps.heading}
          </h2>
          <p className="max-w-[46ch] text-pretty text-lg text-white/85 leading-relaxed">
            {t.apps.text}
          </p>
          <ul className="max-w-[46ch] text-lg">
            {t.apps.features.map((feature) => (
              <li key={feature} className="border-white/20 border-t py-3">
                {feature}
              </li>
            ))}
          </ul>
          <RequestLink
            type="app"
            className="inline-flex min-h-14 items-center self-start rounded-full bg-white px-8 font-medium text-black text-lg transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4"
          >
            {t.apps.cta}
          </RequestLink>
        </div>
        <AppModel t={t.apps.model} />
      </div>
    </section>
  );
}

function Takeover({ t, lang }: { t: WebdesignCopy; lang: Lang }) {
  return (
    <section
      id={lang === "de" ? "ki-projekte" : "ai-projects"}
      className={cn(
        frame,
        "grid scroll-mt-28 items-center gap-x-16 gap-y-10 lg:grid-cols-2",
      )}
    >
      <div className="flex flex-col gap-7">
        <h2 className="text-balance font-medium text-[clamp(2.1rem,4.4vw,4rem)] leading-none tracking-[-0.045em]">
          {t.takeover.heading}
        </h2>
        <p className="max-w-[46ch] text-pretty text-lg text-muted-foreground leading-relaxed">
          {t.takeover.text}
        </p>
        <RequestLink type="takeover" className={cn(primary, "self-start")}>
          {t.takeover.cta}
        </RequestLink>
      </div>
      <div className="rounded-[1.75rem] bg-card p-4 sm:p-8">
        <TakeoverModel t={t.takeover} />
      </div>
    </section>
  );
}

function Experience({ t }: { t: WebdesignCopy }) {
  return (
    <section className={frame}>
      <p className="max-w-[38ch] text-pretty font-medium text-[clamp(1.5rem,2.7vw,2.5rem)] leading-[1.2] tracking-[-0.03em]">
        {t.experience}
      </p>
    </section>
  );
}

function Prices({ t }: { t: WebdesignCopy }) {
  return (
    <section
      id="preise"
      className={cn(frame, "flex scroll-mt-24 flex-col gap-10 sm:gap-14")}
    >
      <div className="flex flex-col gap-5">
        <h2 className={display}>{t.prices.heading}</h2>
        <p className="text-lg sm:text-xl">{t.prices.lede}</p>
      </div>
      <ul className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-20">
        {t.prices.items.map((item) => (
          <li
            key={item.title}
            className="flex flex-col border-foreground border-t-2 pt-5"
          >
            <h3 className="font-medium text-xl tracking-[-0.02em]">
              {item.title}
            </h3>
            <p className="mt-8 flex flex-col lg:mt-12">
              <span className="text-lg text-muted-foreground">{item.from}</span>
              <span className="font-medium text-[clamp(3rem,5.2vw,4.75rem)] leading-none tracking-[-0.055em]">
                {item.price}
              </span>
              <span className="mt-2 text-lg text-muted-foreground">
                {item.unit}
              </span>
            </p>
            <p className="mt-7 max-w-[38ch] text-pretty text-lg leading-relaxed">
              {item.desc}
            </p>
          </li>
        ))}
        <li className="flex items-end border-foreground border-t-2 pt-5">
          <a href="#projekt" className={primary}>
            {t.prices.cta}
          </a>
        </li>
      </ul>
    </section>
  );
}

function Faq({ t }: { t: WebdesignCopy }) {
  return (
    <section className={cn(frame, "grid gap-x-12 gap-y-10 lg:grid-cols-12")}>
      <h2 className="font-medium text-[clamp(1.9rem,3.6vw,3.25rem)] leading-none tracking-[-0.04em] lg:col-span-5">
        {t.faq.heading}
      </h2>
      <div className="border-border border-b lg:col-span-7">
        {t.faq.items.map((item) => (
          <details key={item.q} className="group border-border border-t">
            <summary
              className={cn(
                "flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 font-medium text-lg sm:text-xl [&::-webkit-details-marker]:hidden",
                focusRing,
              )}
            >
              {item.q}
              <span
                aria-hidden="true"
                className="relative size-4 shrink-0 before:absolute before:top-1/2 before:h-0.5 before:w-full before:bg-current after:absolute after:left-1/2 after:h-full after:w-0.5 after:bg-current after:transition-transform group-open:after:scale-y-0"
              />
            </summary>
            <p className="max-w-[56ch] pb-6 text-lg text-muted-foreground leading-relaxed">
              {item.a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Contact({ t, lang }: { t: WebdesignCopy; lang: Lang }) {
  const link = cn(
    "rounded underline decoration-border-strong underline-offset-4 hover:decoration-current",
    focusRing,
  );
  return (
    <section id="projekt" className={cn(styles.ink, "scroll-mt-10")}>
      <div
        className={cn(
          frame,
          "grid gap-x-16 gap-y-14 py-20 sm:py-32 lg:grid-cols-12",
        )}
      >
        <div className="flex flex-col gap-8 lg:col-span-6">
          <h2 className={display}>{t.contact.heading}</h2>
          <p className="max-w-[40ch] text-lg leading-relaxed sm:text-xl">
            {t.contact.lede}
          </p>
          <p className="max-w-[40ch] text-lg text-muted-foreground leading-relaxed">
            {t.contact.bookingText}{" "}
            <a
              href={SITE.contact.booking}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(link, "text-foreground")}
            >
              {t.contact.booking}
              <span className="sr-only"> {t.newWindow}</span>
            </a>
            . {t.contact.emailText}{" "}
            <a
              href={`mailto:${SITE.contact.email}`}
              className={cn(link, "text-foreground")}
            >
              {SITE.contact.email}
            </a>
            .
          </p>
        </div>
        <div className="lg:col-span-6">
          <ProjectForm lang={lang} />
        </div>
      </div>
    </section>
  );
}

export function WebdesignContent({ lang }: { lang: Lang }) {
  const t = WEBDESIGN_COPY[lang];

  return (
    <div className={styles.page}>
      <Header t={t} lang={lang} />
      <main
        id="main-content"
        tabIndex={-1}
        lang={lang}
        className="flex flex-col gap-28 focus:outline-hidden sm:gap-44"
      >
        <div
          className={cn(frame, "flex flex-col gap-10 pt-8 sm:gap-12 sm:pt-12")}
        >
          <h1 className="text-balance font-medium text-[clamp(2.75rem,6.15vw,6rem)] leading-[0.94] tracking-[-0.055em]">
            {t.hero.heading}
          </h1>
          <div className="-mt-3 flex flex-col gap-x-16 gap-y-7 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-[46ch] text-pretty text-muted-foreground text-xl leading-snug sm:text-2xl">
              {t.hero.lede}
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href="#projekt"
                className={cn(
                  "inline-flex min-h-14 items-center rounded-full bg-foreground px-8 font-medium text-background text-lg transition-opacity hover:opacity-85",
                  focusRing,
                )}
              >
                {t.hero.cta}
              </a>
              <p className="text-muted-foreground">{t.hero.note}</p>
            </div>
          </div>
          <PreviewStage lang={lang} />
        </div>
        <Work t={t} />
        <Compare t={t} />
        <Services t={t} />
        <Apps t={t} />
        <Takeover t={t} lang={lang} />
        <Experience t={t} />
        <Prices t={t} />
        <Faq t={t} />
        <Contact t={t} lang={lang} />
      </main>
      <footer lang={lang} className={styles.ink}>
        <div
          className={cn(
            frame,
            "flex flex-wrap items-center gap-x-8 gap-y-2 border-border border-t py-8 text-muted-foreground",
          )}
        >
          <p className="mr-auto text-foreground">
            Johannes Mändle Webentwicklung, Leimen
          </p>
          <Link href="/" className="py-2 hover:text-foreground">
            {t.footer.home}
          </Link>
          <Link
            href="/impressum"
            hrefLang="de"
            className="py-2 hover:text-foreground"
          >
            {t.footer.legal}
          </Link>
          <Link
            href="/datenschutz"
            hrefLang="de"
            className="py-2 hover:text-foreground"
          >
            {t.footer.privacy}
          </Link>
        </div>
      </footer>
    </div>
  );
}
