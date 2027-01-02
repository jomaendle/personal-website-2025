import Image from "next/image";
import { Link } from "next-view-transitions";
import type { ReactNode } from "react";
import { PageLang } from "@/components/page-lang";
import { ThemeToggle } from "@/components/theme-toggle";
import { ContactLink } from "@/components/webdesign/contact-link";
import { Icon, type IconName } from "@/components/webdesign/icon";
import { JumpLink } from "@/components/webdesign/jump-link";
import { ProjectForm } from "@/components/webdesign/project-form";
import { RequestLink } from "@/components/webdesign/request-link";
import { PHONE_HREF, SITE } from "@/lib/config/site";
import type { Lang } from "@/lib/state/business-copy";
import { OFFERS, type OfferId } from "@/lib/state/offers";
import {
  type OwnProject,
  type Prices as PricesCopy,
  type ProjectType,
  WEBDESIGN_COPY,
} from "@/lib/state/webdesign-copy";
import { cn } from "@/lib/utils";
import styles from "./webdesign.module.css";

/**
 * What the three offer pages have in common: the frame, the hero, prices,
 * questions and the request form.
 */

const focusRing =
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
/** Every main section of a page opens at this size, below the hero's. */
export const display =
  "text-balance font-medium text-[clamp(2.25rem,4.6vw,4.25rem)] leading-[0.98] tracking-[-0.045em]";
/** The two sections that only help: questions, and the other offers. */
const displaySmall =
  "text-balance font-medium text-[clamp(1.9rem,3.6vw,3.25rem)] leading-none tracking-[-0.04em]";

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
      prefetch={offer.id === current ? false : undefined}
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
    <div className={styles.page} data-offer={current}>
      <PageLang lang={lang} />
      <header
        lang={lang}
        className="sticky top-0 z-30 transform-gpu bg-background"
      >
        <div
          className={cn(frame, "flex h-16 items-center gap-x-1.5 sm:gap-x-7")}
        >
          <JumpLink
            href="#main-content"
            className={cn(
              link,
              "mr-auto whitespace-nowrap font-medium tracking-[-0.02em] min-[23rem]:text-lg",
            )}
          >
            Johannes Mändle
          </JumpLink>
          <nav aria-label={offers.label} className="hidden gap-7 lg:flex">
            {offerLinks}
          </nav>
          <Link
            href={t.switchHref}
            hrefLang={lang === "de" ? "en" : "de"}
            lang={lang === "de" ? "en" : "de"}
            prefetch={false}
            aria-label={t.switchLabel}
            className={cn(link, "min-w-11 justify-center")}
          >
            {t.switchTo}
          </Link>
          <JumpLink
            href="#projekt"
            className={cn(
              "inline-flex min-h-11 items-center rounded-full bg-foreground px-3.5 font-medium text-background transition-opacity hover:opacity-85 sm:px-5",
              focusRing,
            )}
          >
            <span className="sm:hidden">{t.nav.ctaShort}</span>
            <span className="hidden sm:inline">{t.nav.cta}</span>
          </JumpLink>
        </div>
      </header>
      {/* The same three offers on a phone. They scroll away with the page, so
          the header stays one line high. */}
      <nav
        lang={lang}
        aria-label={offers.label}
        className={cn(
          frame,
          "flex flex-wrap gap-x-5 border-border border-b sm:gap-x-7 lg:hidden",
        )}
      >
        {offerLinks}
      </nav>
      <main
        id="main-content"
        tabIndex={-1}
        lang={lang}
        className="flex flex-col gap-28 focus:outline-hidden *:data-flush:-mt-28 sm:gap-40 sm:*:data-flush:-mt-40"
      >
        {children}
      </main>
      <footer lang={lang} className={styles.ink}>
        <div
          className={cn(
            frame,
            "grid grid-cols-2 gap-x-10 gap-y-10 border-border border-t pt-16 pb-14 sm:grid-cols-3 sm:pt-20 lg:grid-cols-12",
          )}
        >
          <div className="col-span-full flex flex-col gap-5 pb-4 lg:col-span-5 lg:pb-0">
            <p className="text-balance font-medium text-[clamp(2rem,3.4vw,3.25rem)] leading-none tracking-[-0.045em]">
              Johannes Mändle{" "}
              <span className="block text-muted-foreground">
                Webentwicklung
              </span>
            </p>
            <p className="max-w-[38ch] text-pretty text-lg text-muted-foreground leading-relaxed">
              {footer.tagline}
            </p>
          </div>
          <FooterList title={offers.label}>
            {offers.items.map((offer) => (
              <Link
                key={offer.id}
                href={offer.href}
                prefetch={false}
                className={footerLink}
              >
                {offer.name}
              </Link>
            ))}
          </FooterList>
          <FooterList
            title={footer.contact}
            className="order-last col-span-full sm:order-none sm:col-span-1 lg:col-span-3"
          >
            <ContactLink
              via="phone"
              href={PHONE_HREF}
              className={cn(footerLink, "tabular-nums")}
            >
              {SITE.contact.phone}
            </ContactLink>
            <ContactLink
              via="email"
              href={`mailto:${SITE.contact.email}`}
              className={footerLink}
            >
              {SITE.contact.email}
            </ContactLink>
            <ContactLink
              via="booking"
              newTab
              href={SITE.contact.booking}
              className={footerLink}
            >
              {footer.booking}
              <span className="sr-only"> {WEBDESIGN_COPY[lang].newWindow}</span>
            </ContactLink>
          </FooterList>
          <FooterList title={footer.more}>
            <Link href="/" prefetch={false} className={footerLink}>
              {footer.home}
            </Link>
            {[
              ["LinkedIn", SITE.social.linkedin],
              ["GitHub", "https://github.com/jomaendle"],
            ].map(([name, href]) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={footerLink}
              >
                {name}
                <span className="sr-only">
                  {" "}
                  {WEBDESIGN_COPY[lang].newWindow}
                </span>
              </a>
            ))}
          </FooterList>
        </div>
        <div
          className={cn(
            frame,
            "flex flex-col gap-x-10 gap-y-4 pb-10 text-muted-foreground lg:flex-row lg:items-end lg:justify-between",
          )}
        >
          <div className="flex flex-col gap-1">
            <p>© {new Date().getFullYear()} Johannes Mändle Webentwicklung</p>
            <p>{footer.form}</p>
            <p>{footer.vat}</p>
            <p>{footer.audience}</p>
          </div>
          <div className="flex items-center gap-x-7">
            <Link
              href="/impressum"
              prefetch={false}
              hrefLang="de"
              className={footerLink}
            >
              {footer.legal}
            </Link>
            <Link
              href="/datenschutz"
              prefetch={false}
              hrefLang="de"
              className={footerLink}
            >
              {footer.privacy}
            </Link>
            <ThemeToggle labels={footer.theme} />
          </div>
        </div>
      </footer>
    </div>
  );
}

const footerLink = cn(
  "inline-flex min-h-11 items-center rounded text-foreground text-lg transition-opacity hover:opacity-70",
  focusRing,
);

function FooterList({
  title,
  className = "lg:col-span-2",
  children,
}: {
  className?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("flex flex-col items-start", className)}>
      <h2 className="pb-2 text-muted-foreground">{title}</h2>
      {children}
    </div>
  );
}

export interface ToolLinks {
  label: string;
  items: { name: string; href: `#${string}` }[];
}

/**
 * The tools a visitor knows by name, large enough to spot while scrolling.
 *
 * Set in our own type on purpose. Anthropic, OpenAI and Vercel want to be asked
 * before their logos appear in someone else's marketing; the names may be used
 * to say what the offer is about.
 */
function Tools({ t }: { t: ToolLinks }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-lg">{t.label}</p>
      <ul className="flex flex-wrap gap-2">
        {t.items.map((tool) => (
          <li key={tool.name}>
            <JumpLink href={tool.href} className={cn(styles.tool, focusRing)}>
              {tool.name}
            </JumpLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A heading in which the names of the tools stand out. */
export function Named({ text, names }: { text: string; names: string[] }) {
  return text.split(new RegExp(`(${names.join("|")})`)).map((part) =>
    names.includes(part) ? (
      <span key={part} className={styles.named}>
        {part}
      </span>
    ) : (
      part
    ),
  );
}

/** The promise on the left, what it looks like on the right. */
export function Hero({
  t,
  tools,
  secondHref = "#preise",
  lang,
  children,
}: {
  tools?: ToolLinks;
  t: { heading: string; lede: string; cta: string; second: string };
  secondHref?: `#${string}`;
  lang: Lang;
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
        <h1 className="text-balance font-medium text-[clamp(min(2.9rem,13vw),8vw,5.5rem)] leading-[0.95] tracking-[-0.05em] [overflow-wrap:break-word] lg:text-[clamp(3.4rem,5.3vw,5.9rem)]">
          {t.heading}
        </h1>
        <p className={lede}>{t.lede}</p>
        {tools ? <Tools t={tools} /> : null}
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <JumpLink href="#projekt" className={primary}>
            {t.cta}
          </JumpLink>
          <JumpLink href={secondHref} className={textLink}>
            {t.second}
          </JumpLink>
        </div>
        <div className="flex items-center gap-4 sm:gap-5">
          <Image
            src="/webdesign/johannes-maendle-klein.webp"
            width={240}
            height={240}
            alt="Johannes Mändle"
            sizes="5rem"
            className="size-16 shrink-0 rounded-full sm:size-20"
          />
          <ul className="flex flex-col gap-1.5 text-muted-foreground">
            {WEBDESIGN_COPY[lang].assurance.map((line) => (
              <li key={line} className="flex items-center gap-2.5">
                <Check />
                {line}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="min-w-0 lg:col-span-7">{children}</div>
    </div>
  );
}

/** Who does the work: his photo beside a few words, and how to reach him. */
export function Person({
  heading,
  text,
  lang,
}: {
  heading: string;
  text: string;
  lang: Lang;
}) {
  return (
    <div className="grid items-center gap-x-14 gap-y-10 md:grid-cols-[1fr_minmax(0,24rem)]">
      <div className="flex flex-col items-start gap-5">
        <h2 className={display}>{heading}</h2>
        <p className={lede}>{text}</p>
        <ContactLink
          via="phone"
          href={PHONE_HREF}
          className={cn(textLink, "mt-2 tabular-nums")}
        >
          {SITE.contact.phone}
        </ContactLink>
      </div>
      <Image
        src="/webdesign/johannes-maendle.webp"
        width={672}
        height={840}
        alt={WEBDESIGN_COPY[lang].portrait}
        sizes="(min-width: 768px) 24rem, 90vw"
        className="h-auto w-full max-w-sm rounded-[1.75rem]"
      />
    </div>
  );
}

/** A tick in the colour of the offer. */
function Check() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.tick}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

/** What can go into a website or an app, each part with its icon. */
export function PartList({
  items,
  heading: Heading = "h3",
}: {
  /** One level below whatever heads the list. */
  heading?: "h3" | "h4";
  items: { icon: IconName; title: string; text: string }[];
}) {
  return (
    <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 sm:gap-y-14 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item.title} className="flex gap-5 sm:flex-col">
          <Icon name={item.icon} />
          <div className="flex flex-col gap-2">
            <Heading className="font-medium text-2xl tracking-[-0.03em]">
              {item.title}
            </Heading>
            <p className="max-w-[36ch] text-pretty text-lg text-muted-foreground leading-relaxed">
              {item.text}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** The Beauty of Earth, large: a picture that is mostly night. */
export function Globe({
  project,
  newWindow,
}: {
  project: OwnProject;
  newWindow: string;
}) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.globe}
    >
      <Image
        {...project.image}
        alt={project.image.alt}
        sizes="(min-width: 1024px) 72rem, 130vw"
      />
      <span className={styles.globeText}>
        <span className="block font-medium text-[clamp(2rem,3.8vw,3.5rem)] leading-none tracking-[-0.045em]">
          {project.title}
          <span className="sr-only"> {newWindow}</span>
        </span>
        <span className="mt-4 block max-w-[28ch] text-lg text-white/75 leading-snug sm:text-xl">
          {project.text}
        </span>
      </span>
    </a>
  );
}

/** Smaller projects, three in a row; swiped sideways on a phone. */
export function Gallery({
  items,
  newWindow,
}: {
  items: OwnProject[];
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

/**
 * Example sizes side by side, then whatever is paid by the month as a line of
 * its own. Each size leads to the form with its name already in the message.
 */
export function Prices({
  t,
  request,
}: {
  t: PricesCopy;
  /** What a click on one of the sizes puts into the form. */
  request?: { type: ProjectType; label: string; message: string };
}) {
  const sizes = t.items.filter((item) => item.points);
  const rows = t.items.filter((item) => !item.points);
  return (
    <section
      id="preise"
      className={cn(frame, "flex scroll-mt-24 flex-col gap-10 sm:gap-14")}
    >
      <div className="flex flex-col gap-5">
        <h2 className={display}>{t.heading}</h2>
        <p className={lede}>{t.lede}</p>
      </div>
      {sizes.length > 0 ? (
        <ul className={styles.sizes}>
          {sizes.map((item) => (
            <li key={item.title} className={styles.priceSize}>
              <h3 className="font-medium text-2xl tracking-[-0.03em]">
                {item.title}
              </h3>
              <p className="whitespace-nowrap font-medium text-[clamp(2.75rem,4.3vw,4.25rem)] tabular-nums leading-none tracking-[-0.055em]">
                <span className="font-normal text-lg text-muted-foreground tracking-normal">
                  {item.from}{" "}
                </span>
                {item.price}
              </p>
              <p className="max-w-[32ch] text-pretty text-lg text-muted-foreground leading-snug">
                {item.desc}
              </p>
              <ul className="flex flex-col gap-2.5 text-lg leading-snug">
                {item.points?.map((point) => (
                  <li key={point} className="flex gap-3">
                    <Check />
                    {point}
                  </li>
                ))}
              </ul>
              {request ? (
                <RequestLink
                  type={request.type}
                  message={request.message.replace("{size}", item.title)}
                  className={cn(textLink, "mt-auto self-start")}
                >
                  {request.label}
                  <span className="sr-only">: {item.title}</span>
                </RequestLink>
              ) : null}
            </li>
          ))}
        </ul>
      ) : null}
      <div className="flex flex-col gap-8">
        <ul className="border-border border-b">
          {rows.map((item) => (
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
              <p className="max-w-[70ch] text-pretty text-lg text-muted-foreground">
                {item.desc}
              </p>
            </li>
          ))}
        </ul>
        {t.note ? (
          <p className="max-w-[75ch] text-pretty text-lg text-muted-foreground leading-relaxed">
            {t.note}
          </p>
        ) : null}
        <JumpLink href="#projekt" className={cn(primary, "self-start")}>
          {t.cta}
        </JumpLink>
      </div>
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

/**
 * The way over to the other two offers. It comes after the form, so nobody who
 * is about to write is led away first.
 */
export function Offers({ lang, current }: { lang: Lang; current: OfferId }) {
  const t = OFFERS[lang];
  return (
    <section data-flush className={styles.ink}>
      <div
        className={cn(
          frame,
          "flex flex-col gap-8 border-border border-t py-16 sm:py-20",
        )}
      >
        <h2 className={displaySmall}>{t.heading}</h2>
        <ul className="grid gap-5 md:grid-cols-2">
          {t.items
            .filter((offer) => offer.id !== current)
            .map((offer) => (
              <li key={offer.id}>
                <Link
                  href={offer.href}
                  className={cn(
                    "flex h-full flex-col gap-2 rounded-[1.75rem] bg-white/8 p-7 transition-colors hover:bg-white/14 sm:p-9",
                    focusRing,
                  )}
                >
                  <span className="text-balance font-medium text-2xl leading-tight tracking-[-0.03em] underline decoration-2 decoration-border-strong underline-offset-[6px] sm:text-3xl">
                    {offer.title}
                  </span>
                  <span className="text-lg text-muted-foreground">
                    {offer.text}
                  </span>
                </Link>
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}

export function Faq({
  t,
}: {
  t: { heading: string; items: { q: string; a: string }[] };
}) {
  return (
    <section className={cn(frame, "grid gap-x-14 gap-y-10 lg:grid-cols-12")}>
      <h2 className={cn(displaySmall, "lg:col-span-5")}>{t.heading}</h2>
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
  courses,
  placeholder,
}: {
  heading: string;
  text: string;
  lang: Lang;
  types: ProjectType[];
  courses?: string[];
  placeholder?: string;
}) {
  const t = WEBDESIGN_COPY[lang];
  const link = cn(
    "rounded py-2.5 underline decoration-border-strong underline-offset-4 hover:decoration-current",
    focusRing,
  );
  return (
    <section id="projekt" className={cn(styles.ink, "scroll-mt-10")}>
      <div
        className={cn(
          frame,
          "grid gap-x-14 gap-y-14 py-20 sm:py-28 lg:grid-cols-12",
        )}
      >
        <div className="flex flex-col gap-8 lg:col-span-6">
          <h2 className={display}>{heading}</h2>
          <p className="max-w-[40ch] text-lg leading-relaxed sm:text-xl">
            {text}
          </p>
          <div className="flex flex-col items-start gap-1">
            <p className="max-w-[40ch] text-lg text-muted-foreground leading-relaxed">
              {t.contact.bookingText}
            </p>
            <ContactLink
              via="phone"
              href={PHONE_HREF}
              className={cn(
                link,
                "font-medium text-[clamp(1.6rem,2.4vw,2.25rem)] tabular-nums tracking-[-0.03em]",
              )}
            >
              {SITE.contact.phone}
            </ContactLink>
            <ContactLink
              via="booking"
              href={SITE.contact.booking}
              newTab
              className={cn(link, "text-lg")}
            >
              {t.contact.booking}
              <span className="sr-only"> {t.newWindow}</span>
            </ContactLink>
            <ContactLink
              via="email"
              href={`mailto:${SITE.contact.email}`}
              className={cn(link, "text-lg")}
            >
              {SITE.contact.email}
            </ContactLink>
          </div>
        </div>
        <div className="lg:col-span-6">
          <ProjectForm
            t={t.form}
            booking={t.contact.booking}
            lang={lang}
            types={types}
            courses={courses}
            placeholder={placeholder}
          />
        </div>
      </div>
    </section>
  );
}
