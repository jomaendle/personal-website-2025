import type { Lang } from "@/lib/state/business-copy";
import { SHOTS, type Shot } from "@/lib/state/webdesign-copy";

/**
 * Bilingual copy for /web-apps: applications with accounts and payments, and
 * projects people started with an AI builder.
 *
 * Its own page because its reader is a founder or a product owner, while
 * /webdesign speaks to someone running a restaurant or a workshop.
 */
export interface WebappsCopy {
  path: string;
  locale: string;
  switchTo: string;
  switchHref: string;
  switchLabel: string;
  meta: { title: string; description: string };
  nav: {
    work: string;
    takeover: string;
    prices: string;
    cta: string;
    ctaShort: string;
  };
  hero: { heading: string; lede: string; cta: string; second: string };
  /** Apps with accounts and payments, shown as one you can click through. */
  apps: {
    heading: string;
    text: string;
    example: string;
    model: {
      brand: string;
      steps: [string, string, string];
      stepsLabel: string;
      welcome: string;
      email: string;
      login: string;
      choose: string;
      courses: { title: string; when: string; price: string }[];
      summary: string;
      /** `{price}` is the price of the chosen course. */
      pay: string;
      paid: string;
      paidText: string;
      again: string;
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
    items: { title: string; text: string; href: string; image: Shot }[];
  };
  prices: {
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
    sitesText: string;
    sitesLink: string;
  };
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
      title: "Web-Apps und Lovable-Projekte fertigstellen",
      description:
        "Web-Apps mit Anmeldung und Bezahlung zum Festpreis. Ich übernehme auch Projekte aus Lovable, v0 oder Claude und bringe sie sicher online.",
    },
    nav: {
      work: "Arbeiten",
      takeover: "KI-Projekte",
      prices: "Preise",
      cta: "Unverbindlich anfragen",
      ctaShort: "Anfragen",
    },
    hero: {
      heading: "Ihre Web\u2011App, fertig gebaut.",
      lede: "Mit Anmeldung, Zahlungen und Datenbank. Auch wenn Sie mit Lovable, v0 oder Claude schon angefangen haben.",
      cta: "Unverbindlich anfragen",
      second: "Preise ansehen",
    },
    apps: {
      heading: "Web-Apps mit Anmeldung und Bezahlung",
      text: "Kundenbereich, Verwaltungsbereich, Buchung, Abo oder ein eigenes Produkt.",
      example: "Beispiel: ein ausgedachtes Studio. Klicken Sie sich durch.",
      model: {
        brand: "Werkraum",
        steps: ["Anmelden", "Buchen", "Bezahlen"],
        stepsLabel: "Schritte im Beispiel",
        welcome: "Willkommen zurück",
        email: "anna@beispiel.de",
        login: "Anmelden",
        choose: "Kurs wählen",
        courses: [
          {
            title: "Töpfern für Anfänger",
            when: "Samstag, 14 Uhr",
            price: "89\u00a0€",
          },
          {
            title: "Schalen drehen",
            when: "Dienstag, 18 Uhr",
            price: "65\u00a0€",
          },
          { title: "Glasieren", when: "Freitag, 17 Uhr", price: "48\u00a0€" },
        ],
        summary: "Ihre Buchung",
        pay: "{price} bezahlen",
        paid: "Bezahlt",
        paidText: "Die Bestätigung ist unterwegs.",
        again: "Noch einmal",
      },
    },
    takeover: {
      heading: "Mit Lovable, v0 oder Claude angefangen?",
      text: "Ich mache von dort weiter. Zuerst prüfe ich den Code, dann bekommen Sie einen Festpreis.",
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
        { before: "Kein Backup", after: "Tägliches Backup" },
      ],
    },
    more: {
      heading: "Eigene Projekte",
      items: [
        {
          title: "The Beauty of Earth",
          text: "Landschaftsfotografie auf einem Globus.",
          href: "https://thebeautyof.earth",
          image: {
            ...SHOTS.earth,
            alt: "Startseite von The Beauty of Earth mit der Erde bei Nacht",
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
    prices: {
      heading: "Was es kostet",
      lede: "Vor dem Start bekommen Sie einen Festpreis. Alle Preise zzgl. MwSt.",
      items: [
        {
          title: "Web-App",
          from: "ab",
          price: "7.500\u00a0€",
          unit: "",
          desc: "Mit Anmeldung, Zahlungen und Verwaltungsbereich, zum Beispiel als Kundenportal oder Shop.",
        },
        {
          title: "KI-Projekt übernehmen",
          from: "ab",
          price: "1.500\u00a0€",
          unit: "",
          desc: "Ihr Prototyp wird geprüft, fertig gebaut und online gestellt.",
        },
      ],
      cta: "Festpreis anfragen",
      sitesText: "Sie brauchen eine Website für Ihren Betrieb?",
      sitesLink: "Websites ansehen",
    },
    faq: {
      heading: "Häufige Fragen",
      items: [
        {
          q: "Können wir klein anfangen?",
          a: "Ja. Wir bauen zuerst das, was Ihre Nutzer am dringendsten brauchen, und erweitern die App danach.",
        },
        {
          q: "Wie bekommen Sie mein Lovable-Projekt?",
          a: "Über GitHub oder als Export. Sie behalten den Zugriff.",
        },
        {
          q: "Wem gehört der Code?",
          a: "Ihnen. Sie können jederzeit mit jemand anderem weitermachen.",
        },
      ],
    },
    contact: {
      heading: "Erzählen Sie mir von Ihrem Projekt.",
      lede: "Ein paar Sätze reichen. Ich melde mich innerhalb von 24\u00a0Stunden.",
      placeholder: "Was haben Sie vor? Gern mit Link zum Prototyp.",
    },
  },
  en: {
    path: "/web-apps/en",
    locale: "en_US",
    switchTo: "DE",
    switchHref: "/web-apps",
    switchLabel: "DE, zu Deutsch wechseln",
    meta: {
      title: "Web apps, and finishing Lovable projects",
      description:
        "Web apps with login and payments at a fixed price. I also take over projects from Lovable, v0 or Claude and put them online safely.",
    },
    nav: {
      work: "Work",
      takeover: "AI projects",
      prices: "Prices",
      cta: "Request a free quote",
      ctaShort: "Free quote",
    },
    hero: {
      heading: "Your web app, finished.",
      lede: "With login, payments and a database. Also if you already started with Lovable, v0 or Claude.",
      cta: "Request a free quote",
      second: "See prices",
    },
    apps: {
      heading: "Web apps with login and payments",
      text: "A customer area, an admin area, booking, subscriptions or a product of your own.",
      example: "Example: an invented studio. Click through it.",
      model: {
        brand: "Clayroom",
        steps: ["Log in", "Book", "Pay"],
        stepsLabel: "Steps in the example",
        welcome: "Welcome back",
        email: "anna@example.com",
        login: "Log in",
        choose: "Choose a class",
        courses: [
          {
            title: "Pottery for beginners",
            when: "Saturday, 2 pm",
            price: "€89",
          },
          { title: "Throwing bowls", when: "Tuesday, 6 pm", price: "€65" },
          { title: "Glazing", when: "Friday, 5 pm", price: "€48" },
        ],
        summary: "Your booking",
        pay: "Pay {price}",
        paid: "Paid",
        paidText: "Your confirmation is on its way.",
        again: "Start again",
      },
    },
    takeover: {
      heading: "Started with Lovable, v0 or Claude?",
      text: "I take it from there. First I check the code, then you get a fixed price.",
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
        { before: "No backup", after: "Daily backup" },
      ],
    },
    more: {
      heading: "My own projects",
      items: [
        {
          title: "The Beauty of Earth",
          text: "Landscape photography on a globe.",
          href: "https://thebeautyof.earth",
          image: {
            ...SHOTS.earth,
            alt: "The Beauty of Earth homepage with the earth at night",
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
    prices: {
      heading: "What it costs",
      lede: "You get a fixed price before we start. All prices plus VAT.",
      items: [
        {
          title: "Web app",
          from: "from",
          price: "€7,500",
          unit: "",
          desc: "With login, payments and an admin area, for example a customer portal or a shop.",
        },
        {
          title: "Taking over an AI project",
          from: "from",
          price: "€1,500",
          unit: "",
          desc: "Your prototype gets checked, finished and put online.",
        },
      ],
      cta: "Ask for a fixed price",
      sitesText: "Need a website for your business?",
      sitesLink: "See websites",
    },
    faq: {
      heading: "Common questions",
      items: [
        {
          q: "Can we start small?",
          a: "Yes. We first build what your users need most, and extend the app later.",
        },
        {
          q: "How do you get my Lovable project?",
          a: "Through GitHub or as an export. You keep your access.",
        },
        {
          q: "Who owns the code?",
          a: "You do. You can carry on with someone else at any time.",
        },
      ],
    },
    contact: {
      heading: "Tell me about your project.",
      lede: "A few sentences are enough. I reply within 24\u00a0hours.",
      placeholder: "What are you planning? A link to your prototype helps.",
    },
  },
};
