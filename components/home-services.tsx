import { Link } from "next-view-transitions";
import { H3 } from "@/components/ui/heading";
import { OFFERS } from "@/lib/state/offers";
import { HOME_SERVICES } from "@/lib/state/webdesign-copy";

/** What people can hire me for, in the same ledger rows as the work below. */
export function HomeServices() {
  return (
    <div className="flex flex-col">
      <p className="mb-4 max-w-[60ch] text-[1.05rem] text-foreground/90 leading-relaxed">
        Looking for someone to build your website or app, or to teach your team
        to work with AI? I take on projects for businesses and founders.
      </p>
      <div className="-mx-3 flex flex-col">
        {HOME_SERVICES.map((service) => (
          <Link
            key={service.title}
            href={service.href}
            className="ledger-row group flex items-start justify-between gap-4 border-border border-b px-3 py-4 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand"
          >
            <div className="min-w-0 flex-1">
              <H3>{service.title}</H3>
              <p className="mt-1 text-muted-foreground">{service.text}</p>
            </div>
            <span
              aria-hidden="true"
              className="mt-1 shrink-0 font-mono text-muted-foreground transition-[transform,color] duration-200 ease-out group-hover:translate-x-0.5 group-hover:text-brand"
            >
              →
            </span>
          </Link>
        ))}
      </div>
      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
        <Link
          href="/webdesign/en"
          className="inline-flex min-h-12 items-center rounded-full bg-foreground px-6 font-medium text-background transition-opacity hover:opacity-85 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          See websites and prices
        </Link>
      </div>
      <p
        lang="de"
        className="mt-4 flex flex-wrap items-center gap-x-5 text-muted-foreground"
      >
        Auf Deutsch:
        {OFFERS.de.items.map((offer) => (
          <Link
            key={offer.id}
            href={offer.href}
            hrefLang="de"
            className="inline-flex min-h-11 items-center underline underline-offset-4 transition-colors hover:text-brand focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand"
          >
            {offer.name}
          </Link>
        ))}
      </p>
    </div>
  );
}
