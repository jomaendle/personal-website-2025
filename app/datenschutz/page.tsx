import type { Metadata } from "next";
import { PageLang } from "@/components/page-lang";
import { Footer } from "@/components/ui/footer";
import { BlogH1, H2 } from "@/components/ui/heading";
import { PageTopBar } from "@/components/ui/page-top-bar";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description: "Datenschutzerklärung nach DSGVO.",
  alternates: { canonical: "/datenschutz" },
};

export default function DatenschutzPage() {
  return (
    <div className="page-container">
      <div
        className="glass-container mx-auto flex max-w-3xl flex-col gap-10 sm:gap-16"
        style={{ viewTransitionName: "main-content" }}
      >
        <PageLang lang="de" />
        <PageTopBar lang="de" />

        {/* The page is German under `<html lang="en">`, so the content root
            carries lang="de". The bar and footer above and below it stay
            English, which is why the attribute sits here and not on the
            container. */}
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
            <BlogH1>Datenschutzerklärung</BlogH1>
            <p className="text-muted-foreground text-xs">
              Informationen nach Art. 13, 14 und 21 DSGVO
            </p>
          </section>

          <section>
            <H2>Verantwortlicher</H2>
            <div className="space-y-1 text-muted-foreground">
              <p>Johannes Mändle</p>
              <p>Im Hirschmorgen 12</p>
              <p>69181 Leimen</p>
              <p>
                E-Mail:{" "}
                <a
                  href="mailto:me@jomaendle.com"
                  className="underline transition-colors hover:text-brand"
                >
                  me@jomaendle.com
                </a>
              </p>
            </div>
          </section>

          <section>
            <H2>Allgemeines</H2>
            <p className="text-muted-foreground">
              Der Schutz Ihrer personenbezogenen Daten ist mir wichtig. Diese
              Datenschutzerklärung informiert Sie darüber, welche Daten beim
              Besuch dieser Website verarbeitet werden, zu welchen Zwecken und
              auf welcher Rechtsgrundlage.
            </p>
          </section>

          <section>
            <H2>Hosting</H2>
            <p className="text-muted-foreground">
              Diese Website wird bei Vercel Inc., 440 N Barranca Avenue #4133,
              Covina, CA 91723, USA gehostet. Beim Aufruf der Website werden
              technisch notwendige Daten (z.&nbsp;B. IP-Adresse, Datum/Uhrzeit,
              User-Agent) in Server-Logs verarbeitet (Art. 6 Abs. 1 lit. f
              DSGVO; berechtigtes Interesse an einem stabilen Betrieb). Mit
              Vercel besteht ein Auftragsverarbeitungsvertrag inklusive
              EU-Standardvertragsklauseln.
            </p>
          </section>

          <section>
            <H2>Analyse und Reichweitenmessung</H2>
            <p className="text-muted-foreground">
              Ich nutze{" "}
              <a
                href="https://plausible.io/data-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="underline transition-colors hover:text-brand"
              >
                Plausible Analytics
              </a>{" "}
              und Vercel Web Analytics, um Besuche zu zählen, und Vercel Speed
              Insights, um Ladezeiten zu messen. Alle drei arbeiten ohne
              Cookies. Verarbeitet werden zum Beispiel die aufgerufene Seite,
              die verweisende Seite, Browser, Gerätetyp und ungefährer Standort.
              Plausible und Vercel bilden aus Angaben der Anfrage eine Kennung,
              die höchstens 24 Stunden gilt. Gezählt wird auch, ob eine Anfrage
              abgeschickt oder der Link zu Telefon, E-Mail oder Terminbuchung
              angeklickt wurde, bei Anfragen mit Art, Sprache und Name der
              Anzeigenkampagne. Der Inhalt Ihrer Anfrage gehört nicht dazu.
              Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO.
            </p>
            <p className="mt-4 text-muted-foreground">
              Wenn Sie zwischen heller und dunkler Ansicht wechseln, speichert
              Ihr Browser diese Wahl lokal (§ 25 Abs. 2 Nr. 2 TDDDG).
            </p>
          </section>

          <section>
            <H2>Kommentare</H2>
            <p className="text-muted-foreground">
              Kommentare unter Blog-Artikeln werden über{" "}
              <a
                href="https://giscus.app"
                target="_blank"
                rel="noopener noreferrer"
                className="underline transition-colors hover:text-brand"
              >
                Giscus
              </a>{" "}
              (basierend auf GitHub Discussions) bereitgestellt. Beim Laden des
              Kommentar-Widgets stellt Ihr Browser eine Verbindung zu GitHub
              (GitHub Inc., 88 Colin P Kelly Jr St, San Francisco, CA 94107,
              USA) her. Es gelten die Datenschutzbestimmungen von GitHub.
            </p>
          </section>

          <section>
            <H2>Eingebettete Inhalte in Artikeln</H2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Einzelne Blog-Artikel enthalten interaktive Code-Beispiele, die
                über CodeSandbox (Sandpack) bereitgestellt werden. Beim Aufruf
                eines solchen Artikels stellt Ihr Browser eine Verbindung zu
                Servern von CodeSandbox her; dabei wird Ihre IP-Adresse
                übermittelt. Es gelten die Datenschutzbestimmungen von
                CodeSandbox. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO
                (Interesse an der Darstellung lauffähiger Code-Beispiele).
              </p>
              <p>
                Einige Artikel zeigen den Browser-Support einer Webtechnologie
                über das Baseline-Status-Widget an. Dafür ruft Ihr Browser Daten
                von api.webstatus.dev ab, einem Dienst von Google; dabei wird
                Ihre IP-Adresse übermittelt. Es gelten die
                Datenschutzbestimmungen von Google. Rechtsgrundlage ist Art. 6
                Abs. 1 lit. f DSGVO.
              </p>
            </div>
          </section>

          <section>
            <H2>Newsletter</H2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Wenn Sie sich für den Newsletter anmelden, verarbeite ich Ihre
                E-Mail-Adresse, um Sie über neue Artikel zu informieren.
                Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a
                DSGVO). Sie können sie jederzeit widerrufen, über den
                Abmeldelink in jeder E-Mail oder formlos per E-Mail an mich.
                Nach der Abmeldung wird Ihre Adresse aus dem Verteiler gelöscht.
              </p>
              <p>
                Der Verteiler wird bei Resend geführt (Anbieterangaben und
                Übermittlungsgrundlage wie im Abschnitt zu den Formularen
                beschrieben).
              </p>
            </div>
          </section>

          <section>
            <H2>Aufrufzähler</H2>
            <p className="text-muted-foreground">
              Blog-Artikel zeigen einen Aufrufzähler. Gezählt wird je Artikel
              eine Gesamtzahl ohne Personenbezug; es werden weder IP-Adressen
              noch Profile gespeichert. Die Zählerstände liegen in einer
              Datenbank bei Supabase Inc. (USA), die Übertragung läuft über
              diese Website, nicht direkt von Ihrem Browser zu Supabase.
              Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO.
            </p>
          </section>

          <section>
            <H2>Kontakt per E-Mail oder Telefon</H2>
            <p className="text-muted-foreground">
              Wenn Sie mir schreiben oder mich anrufen, werden Ihre Angaben zur
              Bearbeitung der Anfrage und für den Fall von Anschlussfragen
              gespeichert (Art. 6 Abs. 1 lit. b und f DSGVO). Eine Weitergabe an
              Dritte erfolgt nur, soweit sie zur Bearbeitung erforderlich ist.
              Siehe dazu den folgenden Abschnitt zum eingesetzten
              E-Mail-Dienstleister.
            </p>
          </section>

          <section>
            <H2>Kontakt- und Anfrageformulare</H2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                {/* Named but not linked. Art. 13 DSGVO wants the reader to know
                    exactly which form is meant, so the path stays in the text;
                    an anchor to /business would be a navigation route into a
                    page that is deliberately unlisted. */}
                Über die Anfrageformulare auf <code>/webdesign</code>,{" "}
                <code>/web-apps</code>, <code>/ki-schulung</code> und{" "}
                <code>/business</code> sowie über das Kontaktformular verarbeite
                ich die von Ihnen angegebenen Daten: Name, E-Mail-Adresse und
                Ihre Nachricht (Pflichtangaben) sowie optional Telefonnummer,
                Unternehmen, Art des Projekts, Kurs oder der Zusammenarbeit und
                Zeitrahmen. Kommen Sie über eine Anzeige auf die Seite, wird
                auch der Name der Anzeigenkampagne mitgeschickt. Die
                Verarbeitung erfolgt ausschließlich zur Bearbeitung Ihrer
                Anfrage und für den Fall von Anschlussfragen. Rechtsgrundlage
                ist Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen), im
                Übrigen Art. 6 Abs. 1 lit. f DSGVO.
              </p>
              <p>
                Für den Versand dieser Nachrichten setze ich Resend (Plus Five
                Five, Inc., 2261 Market Street #5039, San Francisco, CA 94114,
                USA) als Auftragsverarbeiter ein. Dabei werden die Formulardaten
                in die USA übermittelt. Grundlage der Übermittlung ist der{" "}
                <a
                  href="https://resend.com/legal/dpa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline transition-colors hover:text-brand"
                >
                  Auftragsverarbeitungsvertrag von Resend
                </a>
                , der die EU-Standardvertragsklauseln (Modul 2) einbezieht.
                Resend veröffentlicht eine{" "}
                <a
                  href="https://resend.com/legal/subprocessors"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline transition-colors hover:text-brand"
                >
                  Liste der eingesetzten Unterauftragsverarbeiter
                </a>
                .
              </p>
              <p>
                Zum Schutz vor Missbrauch wird Ihre IP-Adresse beim Absenden
                kurzzeitig im Arbeitsspeicher gehalten, in der Regel etwa 15
                Minuten.
              </p>
              <p>
                Ihre Angaben werden gelöscht, sobald die Anfrage abschließend
                bearbeitet ist und keine gesetzlichen Aufbewahrungspflichten
                entgegenstehen.
              </p>
            </div>
          </section>

          <section>
            <H2>Terminbuchung</H2>
            <p className="text-muted-foreground">
              Für die Buchung eines Gesprächs verlinke ich auf eine Terminseite
              von Google Kalender (Google Ireland Limited, Gordon House, Barrow
              Street, Dublin 4, Irland). Erst wenn Sie den Link öffnen, stellt
              Ihr Browser eine Verbindung zu Google her. Die Angaben, die Sie
              dort machen, verarbeite ich zur Vorbereitung und Durchführung des
              Gesprächs (Art. 6 Abs. 1 lit. b DSGVO). Es gelten zusätzlich die
              Datenschutzbestimmungen von Google.
            </p>
          </section>

          <section>
            <H2>Anzeigen bei Google</H2>
            <p className="text-muted-foreground">
              Ich schalte Anzeigen in der Google-Suche. Auf dieser Website sind
              dafür weder Cookies noch Skripte von Google eingebunden. Ich sehe,
              wie viele Besuche und Anfragen über eine Anzeige gekommen sind,
              und zwar über einen Zusatz in der Adresse. Rechtsgrundlage ist
              Art. 6 Abs. 1 lit. f DSGVO (Interesse an der Erfolgsmessung).
            </p>
          </section>

          <section>
            <H2>Ihre Rechte</H2>
            <p className="text-muted-foreground">
              Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung
              (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung
              (Art. 18) und Datenübertragbarkeit (Art. 20). Beschweren können
              Sie sich bei einer Datenschutzaufsichtsbehörde. Für mich zuständig
              ist der Landesbeauftragte für den Datenschutz und die
              Informationsfreiheit Baden-Württemberg.
            </p>
          </section>

          <section>
            <H2>Widerspruchsrecht</H2>
            <p className="font-medium">
              Sie können der Verarbeitung, die auf Art. 6 Abs. 1 lit. f DSGVO
              beruht, jederzeit aus Gründen widersprechen, die sich aus Ihrer
              besonderen Situation ergeben (Art. 21 DSGVO). Eine E-Mail an
              me@jomaendle.com genügt.
            </p>
          </section>

          <section>
            <H2>Aktualität</H2>
            <p className="text-muted-foreground">
              Diese Datenschutzerklärung wird bei Änderungen der Rechtslage oder
              der eingesetzten Dienste angepasst.
            </p>
          </section>
        </main>

        <Footer />
      </div>
    </div>
  );
}
