import type { IconName } from "@/components/webdesign/icon";
import type { Lang } from "@/lib/state/business-copy";
import {
  type OwnProject,
  type Prices,
  SHOTS,
} from "@/lib/state/webdesign-copy";

/**
 * Bilingual copy for /web-apps: applications with accounts and payments, and
 * projects people started with an AI builder.
 *
 * Its own page because its reader is a founder or a product owner, while
 * /webdesign speaks to someone running a local business.
 */
export interface WebappsCopy {
  path: string;
  locale: string;
  switchTo: string;
  switchHref: string;
  switchLabel: string;
  meta: { title: string; description: string };
  nav: {
    cta: string;
    ctaShort: string;
  };
  hero: { heading: string; lede: string; cta: string; second: string };
  /** Tools people look for by name, as links under the first lines. */
  tools: { label: string; items: { name: string; href: `#${string}` }[] };
  /** Apps with accounts and payments, shown as one you can click through. */
  apps: {
    heading: string;
    text: string;
    /** The parts of a web app, by whom they serve. */
    groups: {
      title: string;
      items: { icon: IconName; title: string; text: string }[];
    }[];
    example: string;
    model: {
      tabs: [string, string];
      tabsLabel: string;
      job: string;
      place: string;
      /** From a weak match to a strong one. */
      levels: [string, string, string];
      cv: string;
      points: string[];
      inCv: string;
      gap: string;
      stages: string[];
      /** `stage` is where the application starts, counted from 0. */
      applications: { job: string; company: string; stage: number }[];
      /** `{stage}` is the next stage. */
      advance: string;
      restart: string;
    };
  };
  /** Projects started with an AI builder, finished by hand. */
  takeover: {
    heading: string;
    text: string;
    cta: string;
    toggle: string;
    before: string;
    after: string;
    checks: { before: string; after: string }[];
  };
  more: {
    heading: string;
    text: string;
    items: OwnProject[];
  };
  /** The phone at /ios, as the proof that the details hold up. */
  phone: {
    title: string;
    text: string;
    cta: string;
    lock: string;
    photos: string;
  };
  steps: { heading: string; items: { title: string; text: string }[] };
  prices: Prices;
  faq: { heading: string; items: { q: string; a: string }[] };
  contact: { heading: string; lede: string; placeholder: string };
}

export const WEBAPPS_COPY: Record<Lang, WebappsCopy> = {
  de: {
    path: "/web-apps",
    locale: "de_DE",
    switchTo: "EN",
    switchHref: "/web-apps/en",
    switchLabel: "EN, switch to English",
    meta: {
      title: "Web-App entwickeln lassen, Lovable fertigstellen",
      description:
        "Web-Apps mit Login und Bezahlung zum Festpreis. Ich übernehme auch Projekte aus Lovable, v0 oder Claude und bringe sie sicher online.",
    },
    nav: {
      cta: "Unverbindlich anfragen",
      ctaShort: "Anfragen",
    },
    hero: {
      heading: "Ich baue Ihre Web\u2011App.",
      lede: "Mit Login, Bezahlung und Datenbank, zum Festpreis.",
      cta: "Unverbindlich anfragen",
      second: "Preise ansehen",
    },
    tools: {
      label: "Sie haben schon einen Prototyp? Ich stelle ihn fertig.",
      items: [
        { name: "Lovable", href: "#ki-projekte" },
        { name: "v0", href: "#ki-projekte" },
        { name: "Claude", href: "#ki-projekte" },
      ],
    },
    apps: {
      heading: "Was eine Web-App braucht",
      text: "Die meisten Web-Apps bestehen aus diesen Teilen. Welche Sie brauchen, klären wir vor dem Angebot.",
      groups: [
        {
          title: "Für Ihre Nutzer",
          items: [
            {
              icon: "lock",
              title: "Anmeldung",
              text: "Mit E-Mail, Google oder Microsoft. Wer sein Passwort vergisst, setzt es selbst zurück.",
            },
            {
              icon: "users",
              title: "Konten und Rollen",
              text: "Sie legen fest, wer was sehen und ändern darf.",
            },
            {
              icon: "card",
              title: "Bezahlung und Abos",
              text: "Einmalig oder monatlich, mit automatischer Rechnung.",
            },
          ],
        },
        {
          title: "Für Ihr Team",
          items: [
            {
              icon: "panel",
              title: "Verwaltungsbereich",
              text: "Nutzer, Inhalte und Bestellungen verwalten Sie selbst.",
            },
            {
              icon: "database",
              title: "Datenbank und Schnittstellen",
              text: "Ihre Daten an einem Ort, verbunden mit der Software, die Sie schon nutzen.",
            },
            {
              icon: "spark",
              title: "KI-Funktionen",
              text: "Zum Beispiel Dokumente auswerten oder Fragen beantworten, wenn es Ihnen Arbeit spart.",
            },
          ],
        },
        {
          title: "Im Hintergrund",
          items: [
            {
              icon: "shield",
              title: "Sicherheit",
              text: "Jeder Zugriff wird geprüft, und Daten werden verschlüsselt übertragen.",
            },
            {
              icon: "backup",
              title: "Backups",
              text: "Ich richte tägliche Sicherungen ein und teste, ob sie sich wiederherstellen lassen.",
            },
            {
              icon: "care",
              title: "Wartung",
              text: "Updates, Überwachung und kleine Änderungen, auf Wunsch jeden Monat.",
            },
          ],
        },
      ],
      example:
        "Zum Ausprobieren: eine Jobsuche, die ich gebaut habe. Tippen Sie auf eine Fähigkeit, und die Bewertung ändert sich.",
      model: {
        tabs: ["Passung", "Bewerbungen"],
        tabsLabel: "Ansicht wählen",
        job: "Senior Frontend Engineer",
        place: "Lumen Health, Berlin",
        levels: ["Wenig Passung", "Gute Passung", "Starke Passung"],
        cv: "Was im Lebenslauf steht",
        points: [
          "Designsysteme im großen Stil",
          "React und TypeScript, 5+ Jahre",
          "Barrierefreiheit, WCAG 2.2",
          "Figma-Plugin-Entwicklung",
        ],
        inCv: "Im Lebenslauf",
        gap: "Lücke",
        stages: ["Gemerkt", "Beworben", "Erstgespräch", "Gespräch", "Angebot"],
        applications: [
          { job: "Frontend Lead", company: "Northwind Labs", stage: 4 },
          { job: "Design Engineer", company: "Tulip Data", stage: 3 },
          { job: "Staff Engineer", company: "Atlas Mobility", stage: 2 },
          { job: "Product Engineer", company: "Paperwing", stage: 0 },
        ],
        advance: "weiter zu {stage}",
        restart: "von vorn",
      },
    },
    takeover: {
      heading: "Mit Lovable, v0 oder Claude angefangen?",
      text: "Ich stelle Ihren Prototyp fertig. Zuerst prüfe ich, ob die Daten geschützt sind, Zahlungen funktionieren und es Backups gibt. Dann bekommen Sie einen Festpreis für alles, was noch fehlt.",
      cta: "Projekt übergeben",
      toggle: "Zustand wählen",
      before: "Prototyp",
      after: "Online",
      checks: [
        {
          before: "Jeder kann fremde Daten abrufen",
          after: "Jeder sieht nur seine eigenen Daten",
        },
        {
          before: "Geheime Schlüssel stehen im Browser",
          after: "Schlüssel liegen geschützt auf dem Server",
        },
        {
          before: "Zahlungen laufen nur im Testmodus",
          after: "Zahlungen funktionieren mit echtem Geld",
        },
        { before: "Kein Backup", after: "Tägliches Backup eingerichtet" },
      ],
    },
    more: {
      heading: "Wer Ihre App baut",
      text: "Ich bin Johannes Mändle und entwickle seit 2019 Websites und Software. Sie sprechen immer direkt mit mir, im Raum Heidelberg und Stuttgart auch vor Ort.",
      items: [
        {
          title: "Hironimo",
          text: "Eine Jobsuche für Europa, mit Konten und Abos.",
          href: "https://www.hironimo.work/de",
          image: {
            ...SHOTS.hironimo,
            alt: "Startseite der Jobsuche Hironimo",
          },
        },
        {
          title: "Car Kids Radio",
          text: "Ein Musikplayer für meine Band.",
          href: "https://radio.jomaendle.com",
          image: {
            ...SHOTS.radio,
            alt: "Musikplayer mit den Alben der Band Car Kids",
          },
        },
        {
          title: "youmightnotneed",
          text: "Ein Werkzeug für Entwickler, Open Source.",
          href: "https://youmightnotneed.dev",
          image: {
            ...SHOTS.packages,
            alt: "Startseite von youmightnotneed mit einer Liste ersetzbarer Pakete",
          },
        },
      ],
    },
    phone: {
      title: "Ein ganzes Handy im Browser",
      text: "Entsperren Sie es, öffnen Sie Apps und wischen Sie durch Fotos. Das ist eine ganz normale Webseite, die ich selbst gebaut habe.",
      cta: "Ausprobieren",
      lock: "Sperrbildschirm des Handys mit Kirschblüten und drei Mitteilungen",
      photos: "Die Foto-App auf dem Handy mit Landschaftsfotos",
    },
    steps: {
      heading: "So läuft es ab",
      items: [
        {
          title: "Kostenloses Gespräch",
          text: "15 Minuten am Telefon oder per Video. Sie erzählen mir, was Sie vorhaben.",
        },
        {
          title: "Angebot zum Festpreis",
          text: "Preis und Termin bekommen Sie schriftlich. Einen Prototyp sehe ich mir vorher an.",
        },
        {
          title: "Entwicklung und Start",
          text: "Sie sehen regelmäßig Zwischenstände und sagen, was anders soll. Dann geht die App online.",
        },
      ],
    },
    prices: {
      heading: "Was es kostet",
      lede: "Drei Beispiele zur Orientierung. Ihren Festpreis bekommen Sie schriftlich, bevor es losgeht. Preise zzgl.\u00a0MwSt., für Unternehmen und Selbstständige.",
      items: [
        {
          title: "Ein Werkzeug",
          from: "ab",
          price: "3.000\u00a0€",
          unit: "",
          desc: "Für eine klare Aufgabe, zum Beispiel Buchungen verwalten.",
          points: ["Anmeldung", "Datenbank", "Eine Hauptfunktion"],
        },
        {
          title: "Ein Kundenbereich",
          from: "etwa",
          price: "7.000\u00a0€",
          unit: "",
          desc: "Ihre Kunden melden sich an und erledigen alles selbst.",
          points: [
            "Alles aus „Ein Werkzeug“",
            "Konten und Rollen",
            "Bezahlung",
            "Verwaltungsbereich",
          ],
        },
        {
          title: "Ihr eigenes Produkt",
          from: "ab",
          price: "10.000\u00a0€",
          unit: "",
          desc: "Eine App, die Sie selbst verkaufen.",
          points: [
            "Alles aus „Ein Kundenbereich“",
            "Abos",
            "Je nach Umfang Schnittstellen und KI",
          ],
        },
        {
          title: "Wartung",
          from: "ab",
          price: "149\u00a0€",
          unit: "im Monat",
          desc: "Updates, Überwachung und bis zu einer Stunde Änderungen im Monat. Freiwillig und monatlich kündbar. Das Hosting kommt dazu, die Kosten stehen vorher im Angebot.",
        },
      ],
      note: "Zugriffsschutz und tägliche Backups richte ich immer mit ein. Wenn Ihr Prototyp schon gut funktioniert, kann es günstiger werden.",
      cta: "Festpreis anfragen",
    },
    faq: {
      heading: "Häufige Fragen",
      items: [
        {
          q: "Können wir klein anfangen?",
          a: "Ja. Wir bauen zuerst das, was Ihre Nutzer am dringendsten brauchen, und erweitern die App danach.",
        },
        {
          q: "Wie lange dauert es, bis meine App online ist?",
          a: "Das hängt vom Umfang ab. Der Termin steht zusammen mit dem Festpreis im Angebot.",
        },
        {
          q: "Wie übergebe ich mein Lovable-Projekt?",
          a: "Über GitHub oder als Export. Sie behalten den Zugriff.",
        },
        {
          q: "Wem gehört der Code meiner Web-App?",
          a: "Ihnen. Sie dürfen ihn dauerhaft nutzen und ändern, auch zusammen mit jemand anderem.",
        },
      ],
    },
    contact: {
      heading: "Erzählen Sie mir von Ihrem Projekt.",
      lede: "Ein paar Sätze reichen. Ich melde mich werktags innerhalb von 24\u00a0Stunden.",
      placeholder: "Was haben Sie vor? Gern mit Link zum Prototyp.",
    },
  },
  en: {
    path: "/web-apps/en",
    locale: "en_US",
    switchTo: "DE",
    switchHref: "/web-apps",
    switchLabel: "DE, zur deutschen Version",
    meta: {
      title: "Web apps, and finishing Lovable projects",
      description:
        "Web apps with login and payments at a fixed price. I also take over projects from Lovable, v0 or Claude and put them online safely.",
    },
    nav: {
      cta: "Request a free quote",
      ctaShort: "Free quote",
    },
    hero: {
      heading: "I build your web app.",
      lede: "With login, payments and a database, at a fixed price.",
      cta: "Request a free quote",
      second: "See prices",
    },
    tools: {
      label: "Already have a prototype? I'll finish it.",
      items: [
        { name: "Lovable", href: "#ai-projects" },
        { name: "v0", href: "#ai-projects" },
        { name: "Claude", href: "#ai-projects" },
      ],
    },
    apps: {
      heading: "What a web app needs",
      text: "Most web apps are made of these parts. We work out which ones you need before I write the quote.",
      groups: [
        {
          title: "For your users",
          items: [
            {
              icon: "lock",
              title: "Login",
              text: "By email, Google or Microsoft. Users reset a forgotten password themselves.",
            },
            {
              icon: "users",
              title: "Accounts and roles",
              text: "You decide who can see and change what.",
            },
            {
              icon: "card",
              title: "Payments and subscriptions",
              text: "One-off or monthly, with an automatic invoice.",
            },
          ],
        },
        {
          title: "For your team",
          items: [
            {
              icon: "panel",
              title: "Admin area",
              text: "You manage users, content and orders yourself.",
            },
            {
              icon: "database",
              title: "Database and interfaces",
              text: "Your data in one place, connected to the software you already use.",
            },
            {
              icon: "spark",
              title: "AI features",
              text: "For example reading documents or answering questions, where it saves you work.",
            },
          ],
        },
        {
          title: "Behind the scenes",
          items: [
            {
              icon: "shield",
              title: "Security",
              text: "Every access is checked, and data is encrypted in transit.",
            },
            {
              icon: "backup",
              title: "Backups",
              text: "I set up daily backups and test that they can be restored.",
            },
            {
              icon: "care",
              title: "Maintenance",
              text: "Updates, monitoring and small changes, every month if you want it.",
            },
          ],
        },
      ],
      example:
        "Try it: a job search I built. Tap a skill and the score changes.",
      model: {
        tabs: ["Match", "Applications"],
        tabsLabel: "Choose a view",
        job: "Senior Frontend Engineer",
        place: "Lumen Health, Berlin",
        levels: ["Weak match", "Good match", "Strong match"],
        cv: "What the CV says",
        points: [
          "Design systems at scale",
          "React and TypeScript, 5+ years",
          "Accessibility, WCAG 2.2",
          "Figma plugin development",
        ],
        inCv: "In the CV",
        gap: "Gap",
        stages: ["Saved", "Applied", "First call", "Interview", "Offer"],
        applications: [
          { job: "Frontend Lead", company: "Northwind Labs", stage: 4 },
          { job: "Design Engineer", company: "Tulip Data", stage: 3 },
          { job: "Staff Engineer", company: "Atlas Mobility", stage: 2 },
          { job: "Product Engineer", company: "Paperwing", stage: 0 },
        ],
        advance: "move on to {stage}",
        restart: "start again",
      },
    },
    takeover: {
      heading: "Started with Lovable, v0 or Claude?",
      text: "I finish your prototype. First I check whether the data is protected, payments work and there are backups. Then you get a fixed price for everything that is still missing.",
      cta: "Hand over your project",
      toggle: "Choose a state",
      before: "Prototype",
      after: "Live",
      checks: [
        {
          before: "Anyone can read other people's data",
          after: "Everyone sees only their own data",
        },
        {
          before: "Secret keys are in the browser",
          after: "Keys are kept safe on the server",
        },
        {
          before: "Payments only run in test mode",
          after: "Payments work with real money",
        },
        { before: "No backup", after: "Daily backup set up" },
      ],
    },
    more: {
      heading: "Who builds your app",
      text: "I'm Johannes Mändle. I've been building websites and software since 2019. You always talk directly to me, around Heidelberg and Stuttgart also in person.",
      items: [
        {
          title: "Hironimo",
          text: "A job search for Europe, with accounts and subscriptions.",
          href: "https://www.hironimo.work/",
          image: {
            ...SHOTS.hironimo,
            alt: "Homepage of the job search Hironimo, in German",
          },
        },
        {
          title: "Car Kids Radio",
          text: "A music player for my band.",
          href: "https://radio.jomaendle.com",
          image: {
            ...SHOTS.radio,
            alt: "Music player listing the releases of the band Car Kids",
          },
        },
        {
          title: "youmightnotneed",
          text: "A tool for developers, open source.",
          href: "https://youmightnotneed.dev",
          image: {
            ...SHOTS.packages,
            alt: "youmightnotneed homepage with a list of replaceable packages",
          },
        },
      ],
    },
    phone: {
      title: "A whole phone in the browser",
      text: "Unlock it, open apps and swipe through photos. It is an ordinary web page that I built myself.",
      cta: "Try it",
      lock: "The phone's lock screen with cherry blossoms and three notifications",
      photos: "The phone's photo app with landscape photos",
    },
    steps: {
      heading: "How it works",
      items: [
        {
          title: "A free call",
          text: "15 minutes by phone or video. You tell me what you're planning.",
        },
        {
          title: "A fixed-price quote",
          text: "You get the price and the date in writing. If there is a prototype, I look at it first.",
        },
        {
          title: "Build and launch",
          text: "You see regular previews and tell me what to change. Then the app goes live.",
        },
      ],
    },
    prices: {
      heading: "What it costs",
      lede: "Three examples to give you an idea. You get your fixed price in writing before we start. Prices plus VAT, for businesses and the self-employed.",
      items: [
        {
          title: "A tool",
          from: "from",
          price: "€3,000",
          unit: "",
          desc: "For one clear job, such as managing bookings.",
          points: ["Login", "Database", "One main feature"],
        },
        {
          title: "A customer area",
          from: "about",
          price: "€7,000",
          unit: "",
          desc: "Your customers log in and do everything themselves.",
          points: [
            "Everything in “A tool”",
            "Accounts and roles",
            "Payments",
            "Admin area",
          ],
        },
        {
          title: "A product of your own",
          from: "from",
          price: "€10,000",
          unit: "",
          desc: "An app that you sell yourself.",
          points: [
            "Everything in “A customer area”",
            "Subscriptions",
            "Interfaces and AI, depending on scope",
          ],
        },
        {
          title: "Maintenance",
          from: "from",
          price: "€149",
          unit: "a month",
          desc: "Updates, monitoring and up to an hour of changes a month. Optional, and you can cancel any month. Hosting is extra, the cost is in the quote.",
        },
      ],
      note: "I always set up access control and daily backups. If your prototype already works well, it can cost less.",
      cta: "Ask for a fixed price",
    },
    faq: {
      heading: "Common questions",
      items: [
        {
          q: "Can we start small?",
          a: "Yes. We first build what your users need most, and extend the app later.",
        },
        {
          q: "How long until my app is online?",
          a: "That depends on the scope. The date is in the quote, next to the fixed price.",
        },
        {
          q: "How do I hand over my Lovable project?",
          a: "Through GitHub or as an export. You keep your access.",
        },
        {
          q: "Who owns the code of my web app?",
          a: "You do. You can use and change it for good, also with someone else.",
        },
      ],
    },
    contact: {
      heading: "Tell me about your project.",
      lede: "A few sentences are enough. I reply within 24\u00a0hours on working days.",
      placeholder: "What are you planning? A link to your prototype helps.",
    },
  },
};
