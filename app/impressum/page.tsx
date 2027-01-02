import type { Metadata } from "next";
import { PageLang } from "@/components/page-lang";
import { Footer } from "@/components/ui/footer";
import { BlogH1, H2 } from "@/components/ui/heading";
import { PageTopBar } from "@/components/ui/page-top-bar";
import { PHONE_HREF, SITE } from "@/lib/config/site";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Impressum",
  description: "Impressum gemäß § 5 DDG.",
  alternates: { canonical: "/impressum" },
};

export default function ImpressumPage() {
  return (
    <div className="page-container">
      <div
        className="glass-container mx-auto flex max-w-3xl flex-col gap-10 sm:gap-16"
        style={{ viewTransitionName: "main-content" }}
      >
        <PageLang lang="de" />
        <PageTopBar lang="de" />

        {/* The page is German under `<html lang="en">`, so the content root
            carries lang="de". The footer below stays English, which is why the
            attribute sits here and not on the container. */}
        <main
          id="main-content"
          tabIndex={-1}
          lang="de"
          className="flex flex-col gap-10"
        >
          <section>
            <p className="mb-6 font-mono text-brand text-xs uppercase tracking-[0.16em]">
              Rechtliches
            </p>
            <BlogH1>Impressum</BlogH1>
            <p className="text-muted-foreground text-xs">
              Angaben gemäß § 5 DDG
            </p>
          </section>

          <section>
            <H2>Anbieter</H2>
            <div className="space-y-1 text-muted-foreground">
              <p>Johannes Mändle Webentwicklung</p>
              <p>Inhaber: Johannes Mändle</p>
              <p>Im Hirschmorgen 12</p>
              <p>69181 Leimen</p>
              <p>Deutschland</p>
            </div>
          </section>

          <section>
            <H2>Kontakt</H2>
            <div className="space-y-1 text-muted-foreground">
              <p>
                E-Mail:{" "}
                <a
                  href="mailto:me@jomaendle.com"
                  className="underline transition-colors hover:text-brand"
                >
                  me@jomaendle.com
                </a>{" "}
                oder{" "}
                <a
                  href="mailto:business@jomaendle.com"
                  className="underline transition-colors hover:text-brand"
                >
                  business@jomaendle.com
                </a>
              </p>
              <p>
                Telefon:{" "}
                <a
                  href={PHONE_HREF}
                  className="underline transition-colors hover:text-brand"
                >
                  {SITE.contact.phone}
                </a>
              </p>
              <p>
                Anfrageformular:{" "}
                <a
                  href="/webdesign#projekt"
                  className="underline transition-colors hover:text-brand"
                >
                  jomaendle.com/webdesign
                </a>
              </p>
            </div>
          </section>

          <section>
            <H2>Umsatzsteuer-ID</H2>
            <p className="text-muted-foreground">
              Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: DE360224988
            </p>
          </section>

          <section>
            <H2>Verantwortlich für den Inhalt</H2>
            <p className="text-muted-foreground">
              Johannes Mändle (Anschrift wie oben), verantwortlich i.S.d. § 18
              Abs. 2 MStV.
            </p>
          </section>

          <section>
            <H2>Haftungshinweis</H2>
            <p className="text-muted-foreground">
              Trotz sorgfältiger inhaltlicher Kontrolle übernehme ich keine
              Haftung für die Inhalte externer Links. Für den Inhalt der
              verlinkten Seiten sind ausschließlich deren Betreiber
              verantwortlich.
            </p>
          </section>
        </main>

        <Footer />
      </div>
    </div>
  );
}
