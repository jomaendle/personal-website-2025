import Image from "next/image";
import { Link } from "next-view-transitions";
import type { ReactNode } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { ContactLink } from "@/components/webdesign/contact-link";
import { ProjectForm } from "@/components/webdesign/project-form";
import { SITE } from "@/lib/config/site";
import type { Lang } from "@/lib/state/business-copy";
import { OFFERS, type OfferId } from "@/lib/state/offers";
import {
  type ProjectType,
  type Shot,
  WEBDESIGN_COPY,
  type WebdesignProject,
} from "@/lib/state/webdesign-copy";
import { cn } from "@/lib/utils";
import styles from "./webdesign.module.css";

/**
 * What /webdesign and /web-apps have in common: the frame, the hero, prices,
 * questions and the request form. Two offers, one studio.
 */

export const focusRing =
  "focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background";
export const lede =
  "max-w-[42ch] text-pretty text-muted-foreground text-xl leading-snug sm:text-2xl";
export const primary = cn(
  "inline-flex min-h-14 items-center rounded-full bg-foreground px-8 font-medium text-background text-lg transition-opacity hover:opacity-85",
  focusRing,
);
export const textLink = cn(
  "inline-flex min-h-11 items-center rounded font-medium text-lg underline decoration-2 decoration-border-strong underline-offset-[6px] transition-colors hover:decoration-current",
  focusRing,
);
export const frame = "mx-auto w-full max-w-[92rem] px-5 sm:px-8 lg:px-12";
export const display =
  "text-balance font-medium text-[clamp(2.5rem,6.6vw,6.25rem)] leading-[0.96] tracking-[-0.045em]";

interface PageCopy {
  switchTo: string;
  switchHref: string;
  switchLabel: string;
  nav: { cta: string; ctaShort: string };
}

/** The whole page around its sections: header, main and footer. */
export function StudioPage({
  t,
  lang,
  current,
  children,
}: {
  t: PageCopy;
  lang: Lang;
  current: OfferId;
  children: ReactNode;
}) {
  const link = cn(
    "inline-flex min-h-11 items-center rounded transition-colors hover:text-brand",
    focusRing,
  );
  const footer = WEBDESIGN_COPY[lang].footer;
  const offers = OFFERS[lang];
  const offerLinks = offers.items.map((offer) => (
    <Link
      key={offer.id}
      href={offer.href}
      aria-current={offer.id === current ? "page" : undefined}
      className={cn(
        link,
        "whitespace-nowrap text-muted-foreground aria-[current]:font-medium aria-[current]:text-foreground",
      )}
    >
      {offer.name}
    </Link>
  ));
  return (
    <div className={styles.page}>
      <header lang={lang} className="sticky top-0 z-30 bg-background">
        <div
          className={cn(frame, "flex h-16 items-center gap-x-1.5 sm:gap-x-7")}
        >
          <a
            href="#main-content"
            className={cn(
              link,
              "mr-auto whitespace-nowrap font-medium text-lg tracking-[-0.02em]",
            )}
          >
            Johannes Mändle
          </a>
          <nav aria-label={offers.label} className="hidden gap-7 lg:flex">
            {offerLinks}
          </nav>
          <Link
            href={t.switchHref}
            hrefLang={lang === "de" ? "en" : "de"}
            aria-label={t.switchLabel}
            className={cn(link, "min-w-11 justify-center")}
          >
            {t.switchTo}
          </Link>
          <a
            href="#projekt"
            className={cn(
              styles.headerCta,
              "hidden min-h-11 items-center rounded-full bg-foreground px-4 font-medium text-background transition-opacity hover:opacity-85 sm:px-5 min-[23rem]:inline-flex",
              focusRing,
            )}
          >
            <span className="sm:hidden">{t.nav.ctaShort}</span>
            <span className="hidden sm:inline">{t.nav.cta}</span>
          </a>
        </div>
      </header>
      {/* The same three offers on a phone. They scroll away with the page, so
          the header stays one line high. */}
      <nav
        lang={lang}
        aria-label={offers.label}
        className={cn(
          frame,
          "flex gap-5 border-border border-b sm:gap-7 lg:hidden",
        )}
      >
        {offerLinks}
      </nav>
      <main
        id="main-content"
        tabIndex={-1}
        lang={lang}
        className="flex flex-col gap-28 focus:outline-hidden sm:gap-40"
      >
        {children}
      </main>
      <footer lang={lang} className={styles.ink}>
        <div
          className={cn(
            frame,
            "flex flex-wrap items-center gap-x-8 gap-y-2 border-border border-t py-8 text-muted-foreground",
          )}
        >
          <p className="mr-auto text-foreground">
            Johannes Mändle Webentwicklung
          </p>
          {offers.items.map((offer) => (
            <Link
              key={offer.id}
              href={offer.href}
              className="py-2 hover:text-foreground"
            >
              {offer.name}
            </Link>
          ))}
          <Link href="/" className="py-2 hover:text-foreground">
            {footer.home}
          </Link>
          <Link
            href="/impressum"
            hrefLang="de"
            className="py-2 hover:text-foreground"
          >
            {footer.legal}
          </Link>
          <Link
            href="/datenschutz"
            hrefLang="de"
            className="py-2 hover:text-foreground"
          >
            {footer.privacy}
          </Link>
          <ThemeToggle />
        </div>
      </footer>
    </div>
  );
}

/** The promise on the left, what it looks like on the right. */
export function Hero({
  t,
  secondHref = "#preise",
  children,
}: {
  t: { heading: string; lede: string; cta: string; second: string };
  secondHref?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        frame,
        "grid items-center gap-x-14 gap-y-14 pt-12 sm:pt-16 lg:min-h-[min(46rem,calc(100svh-4rem))] lg:grid-cols-12 lg:pt-6",
      )}
    >
      <div className="flex flex-col items-start gap-7 sm:gap-9 lg:col-span-5">
        <h1 className="text-balance font-medium text-[clamp(2.9rem,8vw,5.5rem)] leading-[0.95] tracking-[-0.05em] lg:text-[clamp(3.4rem,5.3vw,5.9rem)]">
          {t.heading}
        </h1>
        <p className={lede}>{t.lede}</p>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <a href="#projekt" className={primary}>
            {t.cta}
          </a>
          <a href={secondHref} className={textLink}>
            {t.second}
          </a>
        </div>
      </div>
      <div className="min-w-0 lg:col-span-7">{children}</div>
    </div>
  );
}

export function Panel({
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

/** Smaller projects, three in a row; swiped sideways on a phone. */
export function Gallery({
  items,
  newWindow,
}: {
  items: { title: string; text: string; href: string; image: Shot }[];
  newWindow: string;
}) {
  return (
    <ul className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-x-8 sm:overflow-visible sm:px-0">
      {items.map((item) => (
        <li key={item.title} className="w-[78%] shrink-0 snap-start sm:w-auto">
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
              <span className="sr-only"> {newWindow}</span>
            </span>
            <span className="block text-muted-foreground">{item.text}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Prices({
  t,
}: {
  t: {
    heading: string;
    lede: string;
    items: {
      title: string;
      from: string;
      price: string;
      unit: string;
      desc: string;
    }[];
    cta: string;
  };
}) {
  return (
    <section
      id="preise"
      className={cn(frame, "flex scroll-mt-24 flex-col gap-10 sm:gap-14")}
    >
      <div className="flex flex-col gap-5">
        <h2 className={display}>{t.heading}</h2>
        <p className={lede}>{t.lede}</p>
      </div>
      <ul className="border-border border-b">
        {t.items.map((item) => (
          <li
            key={item.title}
            className="grid items-baseline gap-x-10 gap-y-1 border-border border-t py-6 sm:grid-cols-[1fr_auto] sm:py-8"
          >
            <h3 className="font-medium text-[clamp(1.4rem,2.2vw,2rem)] leading-tight tracking-[-0.03em]">
              {item.title}
            </h3>
            <p className="font-medium text-[clamp(1.4rem,2.2vw,2rem)] tabular-nums leading-tight tracking-[-0.03em] sm:row-span-2 sm:self-center sm:text-right">
              <span className="font-normal text-lg text-muted-foreground tracking-normal">
                {item.from}{" "}
              </span>
              {item.price}
              {item.unit ? (
                <span className="font-normal text-lg text-muted-foreground tracking-normal">
                  {" "}
                  {item.unit}
                </span>
              ) : null}
            </p>
            <p className="text-lg text-muted-foreground">{item.desc}</p>
          </li>
        ))}
      </ul>
      <a href="#projekt" className={cn(primary, "self-start")}>
        {t.cta}
      </a>
    </section>
  );
}

export function Steps({
  t,
}: {
  t: { heading: string; items: { title: string; text: string }[] };
}) {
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

/** The way over to the other two offers. */
export function Offers({ lang, current }: { lang: Lang; current: OfferId }) {
  const t = OFFERS[lang];
  return (
    <section className={cn(frame, "flex flex-col gap-8")}>
      <h2 className="font-medium text-[clamp(1.9rem,3.6vw,3.25rem)] leading-none tracking-[-0.04em]">
        {t.heading}
      </h2>
      <ul className="grid gap-5 md:grid-cols-2">
        {t.items
          .filter((offer) => offer.id !== current)
          .map((offer) => (
            <li key={offer.id}>
              <Link
                href={offer.href}
                className={cn(
                  "group flex h-full min-h-44 flex-col justify-between gap-8 rounded-[1.75rem] bg-card p-7 transition-colors hover:bg-foreground hover:text-background sm:p-9",
                  focusRing,
                )}
              >
                <span className="flex flex-col gap-2">
                  <span className="text-balance font-medium text-2xl leading-tight tracking-[-0.03em] sm:text-3xl">
                    {offer.title}
                  </span>
                  <span className="text-lg text-muted-foreground group-hover:text-background/75">
                    {offer.text}
                  </span>
                </span>
                <span className="font-medium text-lg underline decoration-2 decoration-border-strong underline-offset-[6px] group-hover:decoration-current">
                  {offer.name}
                </span>
              </Link>
            </li>
          ))}
      </ul>
    </section>
  );
}

export function Faq({
  t,
}: {
  t: { heading: string; items: { q: string; a: string }[] };
}) {
  return (
    <section className={cn(frame, "grid gap-x-12 gap-y-10 lg:grid-cols-12")}>
      <h2 className="font-medium text-[clamp(1.9rem,3.6vw,3.25rem)] leading-none tracking-[-0.04em] lg:col-span-5">
        {t.heading}
      </h2>
      <div className="border-border border-b lg:col-span-7">
        {t.items.map((item) => (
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

export function Contact({
  heading,
  text,
  lang,
  types,
  placeholder,
}: {
  heading: string;
  text: string;
  lang: Lang;
  types: ProjectType[];
  placeholder?: string;
}) {
  const t = WEBDESIGN_COPY[lang];
  const link = cn(
    "rounded underline decoration-border-strong underline-offset-4 hover:decoration-current",
    focusRing,
  );
  return (
    <section id="projekt" className={cn(styles.ink, "scroll-mt-10")}>
      <div
        className={cn(
          frame,
          "grid gap-x-16 gap-y-14 py-20 sm:py-28 lg:grid-cols-12",
        )}
      >
        <div className="flex flex-col gap-8 lg:col-span-6">
          <h2 className={display}>{heading}</h2>
          <p className="max-w-[40ch] text-lg leading-relaxed sm:text-xl">
            {text}
          </p>
          <p className="max-w-[40ch] text-lg text-muted-foreground leading-relaxed">
            {t.contact.bookingText}{" "}
            <ContactLink
              via="booking"
              href={SITE.contact.booking}
              newTab
              className={cn(link, "text-foreground")}
            >
              {t.contact.booking}
              <span className="sr-only"> {t.newWindow}</span>
            </ContactLink>
            . {t.contact.emailText}{" "}
            <ContactLink
              via="email"
              href={`mailto:${SITE.contact.email}`}
              className={cn(link, "text-foreground")}
            >
              {SITE.contact.email}
            </ContactLink>
            .
          </p>
        </div>
        <div className="lg:col-span-6">
          <ProjectForm lang={lang} types={types} placeholder={placeholder} />
        </div>
      </div>
    </section>
  );
}
