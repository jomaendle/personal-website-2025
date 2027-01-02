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
    text: string;
    items: { title: string; text: string; href: string; image: Shot }[];
  };
  steps: { heading: string; items: { title: string; text: string }[] };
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
      title: "Web-App entwickeln lassen, Lovable fertigstellen",
      description:
        "Web-Apps mit Login und Bezahlung zum Festpreis. Ich übernehme auch Projekte aus Lovable, v0 oder Claude und bringe sie sicher online.",
    },
    nav: {
      cta: "Unverbindlich anfragen",
      ctaShort: "Anfragen",
    },
    hero: {
      heading: "Ihre Web\u2011App, fertig gebaut.",
      lede: "Ich entwickle Web-Apps mit Login, Bezahlung und Datenbank. Auch wenn Sie mit Lovable, v0 oder Claude schon angefangen haben.",
      cta: "Unverbindlich anfragen",
      second: "Preise ansehen",
    },
    apps: {
      heading: "Was ich für Sie baue",
      text: "Zum Beispiel einen Kundenbereich, eine Buchung, ein Abo oder Ihr eigenes Produkt. Einen Verwaltungsbereich für Sie und Ihr Team baue ich dazu.",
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
      text: "Ich stelle Ihren Prototyp fertig. Zuerst prüfe ich den Code: Wer sieht welche Daten, wo liegen die Schlüssel, laufen die Zahlungen, gibt es ein Backup? Was behoben wird, steht im Angebot, zum Festpreis.",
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
      text: "Ich bin Johannes Mändle und entwickle seit 2019 Websites und Software. Ich sitze in Leimen bei Heidelberg und arbeite mit Kunden in ganz Deutschland per Video.",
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
    steps: {
      heading: "So läuft es ab",
      items: [
        {
          title: "Wir sprechen",
          text: "15 Minuten, am Telefon oder per Video. Das\u00a0kostet\u00a0nichts.",
        },
        {
          title: "Sie bekommen einen Festpreis",
          text: "Schriftlich und mit Termin. Einen Prototyp sehe ich mir vorher an.",
        },
        {
          title: "Ihre App geht online",
          text: "Zwischenstände sehen Sie vorher und sagen mir, was anders soll.",
        },
      ],
    },
    prices: {
      heading: "Was es kostet",
      lede: "Vor dem Start bekommen Sie einen Festpreis. Mein Angebot richtet sich an Unternehmen und Selbstständige. Alle\u00a0Preise\u00a0zzgl.\u00a0MwSt.",
      items: [
        {
          title: "Web-App",
          from: "ab",
          price: "7.500\u00a0€",
          unit: "",
          desc: "Neu gebaut, mit Login, Bezahlung und Verwaltungsbereich. Bei einem Prototyp hängt der Preis davon ab, was schon funktioniert.",
        },
      ],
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
          a: "Der Code gehört Ihnen, Sie dürfen ihn dauerhaft nutzen und ändern. Sie können jederzeit mit jemand anderem weitermachen.",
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
      heading: "Your web app, finished.",
      lede: "I build web apps with login, payments and a database. Also if you already started with Lovable, v0 or Claude.",
      cta: "Request a free quote",
      second: "See prices",
    },
    apps: {
      heading: "What I build for you",
      text: "For example a customer area, a booking system, a subscription or a product of your own. An admin area for you and your team comes with it.",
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
      text: "I finish your prototype. First I check the code: who can see which data, where the keys are, whether payments work, and whether there is a backup. The quote says what gets fixed, at a fixed price.",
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
      text: "I'm Johannes Mändle. I've been building websites and software since 2019. I'm based in Leimen near Heidelberg and work with clients across Germany by video.",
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
    steps: {
      heading: "How it works",
      items: [
        {
          title: "We talk",
          text: "15 minutes, by phone or video. It costs nothing.",
        },
        {
          title: "You get a fixed price",
          text: "In writing, with a date. If there is a prototype, I look at it first.",
        },
        {
          title: "Your app goes live",
          text: "You see it along the way and tell me what to change.",
        },
      ],
    },
    prices: {
      heading: "What it costs",
      lede: "You get a fixed price before we start. I work for businesses and the self-employed. All prices plus VAT.",
      items: [
        {
          title: "Web app",
          from: "from",
          price: "€7,500",
          unit: "",
          desc: "Built new, with login, payments and an admin area. For a prototype the price depends on what already works.",
        },
      ],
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
          a: "The code is yours to use and change for good. You can carry on with someone else at any time.",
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
