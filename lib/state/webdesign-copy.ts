import type { Lang } from "@/lib/state/business-copy";

/**
 * Bilingual copy for /webdesign: websites from first draft to hosting.
 *
 * Kept apart from `business-copy.ts` on purpose. /business sells contract
 * engineering to engineering leads; this page speaks to an owner who needs a
 * website and no technical vocabulary. Unlike /business it is listed: the
 * homepage and the navigation lead here.
 */

/** Values `/api/inquiry` accepts; anything else is dropped there. */
export const PROJECT_TYPES = [
  "new",
  "redesign",
  "app",
  "takeover",
  "unsure",
] as const;
export type ProjectType = (typeof PROJECT_TYPES)[number];

/** The three sample sites in the preview at the top of the page. */
export const PREVIEW_STYLES = ["restaurant", "joiner", "florist"] as const;
export type PreviewStyle = (typeof PREVIEW_STYLES)[number];

interface Shot {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface WebdesignProject {
  id: "immokaepsele" | "hironimo";
  title: string;
  href: string;
  /** The homepage, and a detail laid over its corner. */
  image: Shot;
  detail: Shot;
  kind: string;
  text: string;
}

export interface PreviewCopy {
  tab: string;
  name: string;
  line: string;
  nav: string[];
  cta: string;
  /** The facts a visitor comes for, along the bottom edge. */
  info: string[];
  /** The two buttons under a visitor's thumb on the phone. */
  actions: [string, string];
}

export interface WebdesignCopy {
  path: string;
  locale: string;
  switchTo: string;
  switchHref: string;
  switchLabel: string;
  meta: { title: string; description: string };
  nav: {
    work: string;
    services: string;
    prices: string;
    cta: string;
    ctaShort: string;
  };
  hero: { heading: string; lede: string; cta: string };
  preview: {
    label: string;
    placeholder: string;
    group: string;
    /** `{name}` is replaced with what the visitor typed. */
    request: string;
    requestBlank: string;
    hint: string;
    styles: Record<PreviewStyle, PreviewCopy>;
  };
  compare: {
    heading: string;
    lede: string;
    hint: string;
    slider: string;
    before: string;
    after: string;
    name: string;
    old: {
      welcome: string;
      nav: string[];
      text: string;
      news: string;
      newsText: string;
      foot: string;
    };
  };
  work: {
    heading: string;
    visit: string;
    items: WebdesignProject[];
    moreHeading: string;
    more: { title: string; text: string; href: string; image: Shot }[];
  };
  services: {
    heading: string;
    design: { title: string; desc: string };
    build: {
      title: string;
      desc: string;
      booking: string;
      day: string;
      guests: string;
      times: string[];
      inbox: string;
      subject: string;
      /** `{time}` is the slot the visitor picked. */
      detail: string;
      from: string;
      pick: string;
    };
    care: {
      title: string;
      desc: string;
      to: string;
      result: string;
      pick: string;
      requests: { mail: string; notice: string }[];
    };
  };
  /** Apps with accounts and payments, shown as one you can click through. */
  apps: {
    heading: string;
    text: string;
    cta: string;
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
  experience: string;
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
  contact: {
    heading: string;
    lede: string;
    bookingText: string;
    booking: string;
    emailText: string;
  };
  form: {
    type: string;
    types: Record<ProjectType, string>;
    name: string;
    email: string;
    company: string;
    message: string;
    messagePlaceholder: string;
    optional: string;
    privacy: string;
    privacyLink: string;
    submit: string;
    submitting: string;
    success: string;
    error: string;
    errors: { name: string; email: string; message: string };
  };
  footer: { legal: string; privacy: string; home: string };
  newWindow: string;
}

const SHOTS = {
  immokaepsele: {
    src: "/webdesign/immokaepsele.webp",
    width: 1456,
    height: 755,
  },
  valuation: {
    src: "/webdesign/immokaepsele-wert.webp",
    width: 974,
    height: 322,
  },
  hironimo: { src: "/webdesign/hironimo.webp", width: 1456, height: 839 },
  app: { src: "/webdesign/hironimo-app.webp", width: 1062, height: 408 },
  earth: { src: "/webdesign/beauty-of-earth.webp", width: 1384, height: 868 },
  radio: { src: "/webdesign/car-kids-radio.webp", width: 1384, height: 868 },
  packages: {
    src: "/webdesign/youmightnotneed.webp",
    width: 1384,
    height: 868,
  },
};

export const WEBDESIGN_COPY: Record<Lang, WebdesignCopy> = {
  de: {
    path: "/webdesign",
    locale: "de_DE",
    switchTo: "EN",
    switchHref: "/webdesign/en",
    switchLabel: "EN, switch to English",
    meta: {
      title: "Webdesign bei Heidelberg: Websites und Web-Apps",
      description:
        "Website erstellen lassen zum Festpreis, ab 1.200 €. Auch Web-Apps mit Anmeldung und Bezahlung und Projekte aus Lovable, v0 oder Claude.",
    },
    nav: {
      work: "Arbeiten",
      services: "Leistungen",
      prices: "Preise",
      cta: "Projekt anfragen",
      ctaShort: "Anfragen",
    },
    hero: {
      heading: "Schöne Websites für gute Betriebe.",
      lede: "Ich gestalte, programmiere und betreue Ihre Website oder Web-App.",
      cta: "Projekt anfragen",
    },
    preview: {
      label: "Name Ihres Betriebs",
      placeholder: "Name Ihres Betriebs",
      group: "Branche wählen",
      request: "So etwas für {name} anfragen",
      requestBlank: "So etwas anfragen",
      hint: "Ausgedachte Beispiele zum Ausprobieren.",
      styles: {
        restaurant: {
          tab: "Restaurant",
          name: "Da Nino",
          line: "Heute Abend ist noch ein Tisch frei.",
          nav: ["Speisekarte", "Anfahrt"],
          cta: "Tisch reservieren",
          info: ["Heute bis 22 Uhr", "Hauptstraße 12", "Hunde willkommen"],
          actions: ["Anrufen", "Route"],
        },
        joiner: {
          tab: "Schreinerei",
          name: "Holzwerk Kern",
          line: "Möbel und Türen nach Maß.",
          nav: ["Arbeiten", "Werkstatt"],
          cta: "Angebot anfragen",
          info: ["Meisterbetrieb", "Aufmaß vor Ort", "Termine ab März"],
          actions: ["Anrufen", "Route"],
        },
        florist: {
          tab: "Blumenladen",
          name: "Flora",
          line: "Sträuße, jeden Morgen frisch gebunden.",
          nav: ["Sträuße", "Hochzeiten"],
          cta: "Strauß bestellen",
          info: ["Heute bis 18 Uhr", "Marktplatz 3", "Lieferung im Ort"],
          actions: ["Anrufen", "Route"],
        },
      },
    },
    compare: {
      heading: "Vorher und nachher",
      lede: "Ich übernehme, was stimmt, und gestalte den Rest neu.",
      hint: "Ein ausgedachtes Beispiel. Ziehen Sie den Regler.",
      slider: "Alte und neue Website vergleichen",
      before: "Vorher",
      after: "Nachher",
      name: "Gasthaus Linde",
      old: {
        welcome: "Herzlich Willkommen auf unserer Homepage!",
        nav: [
          "Startseite",
          "Über uns",
          "Speisekarte (PDF)",
          "Bilder",
          "Gästebuch",
          "Anfahrt",
          "Impressum",
        ],
        text: "Liebe Gäste, wir begrüßen Sie recht herzlich auf den Internetseiten unseres Hauses. Unsere Speisekarte können Sie links als PDF-Datei herunterladen. Für Reservierungen rufen Sie uns bitte während der Öffnungszeiten an.",
        news: "Aktuelles",
        newsText: "Unser Betriebsurlaub: 08.08. bis 22.08.2014",
        foot: "Optimiert für 1024 x 768 Pixel. Letzte Änderung: 14.03.2014",
      },
    },
    work: {
      heading: "Arbeiten",
      visit: "Website besuchen",
      items: [
        {
          id: "immokaepsele",
          title: "ImmoKäpsele",
          href: "https://immokaepsele.de",
          image: {
            ...SHOTS.immokaepsele,
            alt: "Startseite von ImmoKäpsele mit Immobiliensuche vor der Altstadt von Nürtingen",
          },
          detail: {
            ...SHOTS.valuation,
            alt: "Der Wertrechner auf der Website von ImmoKäpsele",
          },
          kind: "Kundenprojekt seit 2024",
          text: "Ein Immobilienmakler in Nürtingen. Eigentümer schätzen den Wert ihrer Immobilie, die Anfrage landet direkt im Büro.",
        },
        {
          id: "hironimo",
          title: "Hironimo",
          href: "https://www.hironimo.work/de",
          image: {
            ...SHOTS.hironimo,
            alt: "Startseite von Hironimo mit der Überschrift Finde die Jobs, die zu dir passen",
          },
          detail: {
            ...SHOTS.app,
            alt: "Die Web-App von Hironimo mit einer passenden Stelle",
          },
          kind: "Eigenes Produkt",
          text: "Eine Jobsuche für Europa. Lebenslauf hochladen, passende Stellen sehen. Idee, Design und Entwicklung sind von mir.",
        },
      ],
      moreHeading: "Weitere eigene Projekte",
      more: [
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
    services: {
      heading: "Was ich übernehme",
      design: {
        title: "Gestaltung",
        desc: "Sie sehen Ihren Entwurf für Handy und Computer, mit Ihren echten Inhalten.",
      },
      build: {
        title: "Umsetzung",
        desc: "Was jemand auf Ihrer Seite einträgt, landet direkt bei Ihnen.",
        booking: "Tisch reservieren",
        day: "Samstag",
        guests: "4 Personen",
        times: ["18:00", "19:30", "20:15"],
        inbox: "Ihr Posteingang",
        subject: "Neue Reservierung",
        detail: "Samstag, {time} Uhr, 4 Personen",
        from: "Familie Weber",
        pick: "Uhrzeit wählen",
      },
      care: {
        title: "Betrieb",
        desc: "Ändert sich bei Ihnen etwas, reicht eine E-Mail.",
        to: "Ihre E-Mail an mich",
        result: "Auf Ihrer Website",
        pick: "E-Mail wählen",
        requests: [
          {
            mail: "Ab Montag haben wir zwei Wochen Ferien.",
            notice: "Wir machen Ferien und sind am 17. August zurück.",
          },
          {
            mail: "Sonntags öffnen wir jetzt schon um 11.",
            notice: "Neu: sonntags ab 11 Uhr geöffnet.",
          },
          {
            mail: "Wir suchen jemanden für den Service.",
            notice: "Wir suchen Verstärkung im Service.",
          },
        ],
      },
    },
    apps: {
      heading: "Web-Apps mit Anmeldung und Bezahlung",
      text: "Kundenbereich, Buchung, Abo oder ein eigenes Produkt. Klicken Sie sich durch das Beispiel.",
      cta: "Web-App anfragen",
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
    experience:
      "Seit 2019 entwickle ich Websites und Software, für junge Firmen und für große Unternehmen.",
    prices: {
      heading: "Was es kostet",
      cta: "Festpreis anfragen",
      lede: "Vor dem Start bekommen Sie einen Festpreis. Die ersten drei Monate Betreuung sind dabei.",
      items: [
        {
          title: "Kompakte Website",
          from: "ab",
          price: "1.200\u00a0€",
          unit: "",
          desc: "Eine Seite mit Angebot, Öffnungszeiten, Anfahrt und Kontakt.",
        },
        {
          title: "Größere Website",
          from: "ab",
          price: "2.900\u00a0€",
          unit: "",
          desc: "Mehrere Seiten, mit Buchung oder Neuigkeiten.",
        },
        {
          title: "Web-App",
          from: "ab",
          price: "7.500\u00a0€",
          unit: "",
          desc: "Mit Anmeldung, Zahlungen, Kundenbereich oder Shop.",
        },
        {
          title: "KI-Projekt übernehmen",
          from: "ab",
          price: "1.500\u00a0€",
          unit: "",
          desc: "Ihr Prototyp wird geprüft, fertig gebaut und online gestellt.",
        },
        {
          title: "Betreuung",
          from: "ab",
          price: "49\u00a0€",
          unit: "im Monat",
          desc: "Hosting, Updates und 30 Minuten Änderungen. Monatlich kündbar.",
        },
      ],
    },
    faq: {
      heading: "Häufige Fragen",
      items: [
        {
          q: "Wie läuft ein Projekt ab?",
          a: "Wir sprechen 15 Minuten über Ihren Betrieb, das kostet nichts. Danach bekommen Sie einen Festpreis und einen Termin. Erst wenn Sie zusagen, beginne ich mit dem Entwurf.",
        },
        {
          q: "Ich habe schon eine Website. Lohnt sich eine neue?",
          a: "Schicken Sie mir die Adresse. Ich sehe sie mir an und sage Ihnen, ob eine Überarbeitung reicht.",
        },
        {
          q: "Wie lange dauert es?",
          a: "Das hängt vom Umfang ab. Der Termin steht zusammen mit dem Festpreis im Angebot.",
        },
        {
          q: "Kann ich Inhalte selbst ändern?",
          a: "Ja. Wenn Sie das möchten, baue ich eine einfache Bearbeitung ein. Sonst schicken Sie mir die Änderung.",
        },
        {
          q: "Wem gehört die Website?",
          a: "Ihnen. Die Internetadresse läuft auf Ihren Namen, und den Code bekommen Sie auf Wunsch.",
        },
        {
          q: "Arbeiten Sie nur in der Region?",
          a: "Nein. Ich sitze bei Heidelberg, in der Region Rhein-Neckar können wir uns treffen. Mit allen anderen spreche ich per Video.",
        },
      ],
    },
    contact: {
      heading: "Erzählen Sie mir von Ihrem Projekt.",
      lede: "Ein paar Sätze reichen. Ich melde mich innerhalb von 24 Stunden mit Rückfragen oder einem Vorschlag.",
      bookingText: "Sie möchten lieber sprechen?",
      booking: "15 Minuten buchen",
      emailText: "Oder schreiben Sie an",
    },
    form: {
      type: "Worum geht es?",
      types: {
        new: "Neue Website",
        redesign: "Überarbeitung",
        app: "Web-App oder Shop",
        takeover: "KI-Projekt übernehmen",
        unsure: "Weiß ich noch nicht",
      },
      name: "Ihr Name",
      email: "Ihre E-Mail-Adresse",
      company: "Ihr Betrieb oder Ihre Website",
      message: "Ihr Projekt",
      messagePlaceholder: "Was haben Sie vor, und wer soll es benutzen?",
      optional: "optional",
      privacy:
        "Ich verwende Ihre Angaben nur, um diese Anfrage zu beantworten. Mehr dazu in der",
      privacyLink: "Datenschutzerklärung",
      submit: "Projekt anfragen",
      submitting: "Wird gesendet …",
      success:
        "Ihre Anfrage ist angekommen. Ich melde mich innerhalb von 24 Stunden.",
      error:
        "Die Anfrage wurde nicht gesendet. Versuchen Sie es noch einmal oder schreiben Sie mir eine E-Mail.",
      errors: {
        name: "Geben Sie Ihren Namen an, mindestens zwei Zeichen.",
        email: "Geben Sie eine gültige E-Mail-Adresse an.",
        message: "Beschreiben Sie Ihr Projekt in mindestens zehn Zeichen.",
      },
    },
    footer: {
      legal: "Impressum",
      privacy: "Datenschutz",
      home: "Persönliche Website",
    },
    newWindow: "(öffnet in neuem Fenster)",
  },
  en: {
    path: "/webdesign/en",
    locale: "en_US",
    switchTo: "DE",
    switchHref: "/webdesign",
    switchLabel: "DE, zu Deutsch wechseln",
    meta: {
      title: "Web design and web apps for businesses",
      description:
        "Websites at a fixed price, from €1,200. Also web apps with login and payments, and projects started in Lovable, v0 or Claude.",
    },
    nav: {
      work: "Work",
      services: "Services",
      prices: "Prices",
      cta: "Request a project",
      ctaShort: "Get in touch",
    },
    hero: {
      heading: "Beautiful websites for good businesses.",
      lede: "I design, build and look after your website or web app.",
      cta: "Request a project",
    },
    preview: {
      label: "Name of your business",
      placeholder: "Your business name",
      group: "Choose a trade",
      request: "Request one like this for {name}",
      requestBlank: "Request one like this",
      hint: "Invented samples to play with.",
      styles: {
        restaurant: {
          tab: "Restaurant",
          name: "Da Nino",
          line: "There's still a table free tonight.",
          nav: ["Menu", "Find us"],
          cta: "Book a table",
          info: ["Open until 10 pm", "12 Main Street", "Dogs welcome"],
          actions: ["Call", "Directions"],
        },
        joiner: {
          tab: "Joinery",
          name: "Kern & Sons",
          line: "Furniture and doors, made to measure.",
          nav: ["Work", "Workshop"],
          cta: "Ask for a quote",
          info: ["Master joiners", "We measure on site", "Dates from March"],
          actions: ["Call", "Directions"],
        },
        florist: {
          tab: "Florist",
          name: "Flora",
          line: "Bouquets, tied fresh every morning.",
          nav: ["Bouquets", "Weddings"],
          cta: "Order a bouquet",
          info: ["Open until 6 pm", "3 Market Square", "Local delivery"],
          actions: ["Call", "Directions"],
        },
      },
    },
    compare: {
      heading: "Before and after",
      lede: "I keep what works and redesign the rest.",
      hint: "An invented example. Drag the handle.",
      slider: "Compare the old and the new website",
      before: "Before",
      after: "After",
      name: "The Linden Inn",
      old: {
        welcome: "Welcome to our homepage!",
        nav: [
          "Home",
          "About us",
          "Menu (PDF)",
          "Pictures",
          "Guestbook",
          "Directions",
          "Imprint",
        ],
        text: "Dear guests, a very warm welcome to the internet pages of our house. You can download our menu as a PDF file on the left. For reservations please call us during opening hours.",
        news: "News",
        newsText: "We are on holiday: 8 to 22 August 2014",
        foot: "Best viewed at 1024 x 768 pixels. Last updated: 14 March 2014",
      },
    },
    work: {
      heading: "Work",
      visit: "Visit website",
      items: [
        {
          id: "immokaepsele",
          title: "ImmoKäpsele",
          href: "https://immokaepsele.de",
          image: {
            ...SHOTS.immokaepsele,
            alt: "ImmoKäpsele homepage with a property search in front of the old town of Nürtingen",
          },
          detail: {
            ...SHOTS.valuation,
            alt: "The valuation calculator on the ImmoKäpsele website",
          },
          kind: "Client work since 2024",
          text: "A real estate agent in Nürtingen. Owners estimate what their property is worth, and the request goes straight to the office.",
        },
        {
          id: "hironimo",
          title: "Hironimo",
          href: "https://www.hironimo.work/",
          image: {
            ...SHOTS.hironimo,
            alt: "Hironimo homepage in German, with a field to upload your CV",
          },
          detail: {
            ...SHOTS.app,
            alt: "The Hironimo web app showing a matching job",
          },
          kind: "My own product",
          text: "Job search for Europe. Upload your CV, see the jobs that fit. Idea, design and development are mine.",
        },
      ],
      moreHeading: "More of my own projects",
      more: [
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
    services: {
      heading: "What I take care of",
      design: {
        title: "Design",
        desc: "You see your draft for phone and desktop, with your real content.",
      },
      build: {
        title: "Development",
        desc: "Whatever someone enters on your site comes straight to you.",
        booking: "Book a table",
        day: "Saturday",
        guests: "4 guests",
        times: ["6:00", "7:30", "8:15"],
        inbox: "Your inbox",
        subject: "New booking",
        detail: "Saturday, {time} pm, 4 guests",
        from: "The Weber family",
        pick: "Choose a time",
      },
      care: {
        title: "Hosting and care",
        desc: "When something changes on your side, one email is enough.",
        to: "Your email to me",
        result: "On your website",
        pick: "Choose an email",
        requests: [
          {
            mail: "We're closed for two weeks from Monday.",
            notice: "We're on holiday and back on 17 August.",
          },
          {
            mail: "We now open at 11 on Sundays.",
            notice: "New: open from 11 am on Sundays.",
          },
          {
            mail: "We're looking for someone to wait tables.",
            notice: "We're hiring for our service team.",
          },
        ],
      },
    },
    apps: {
      heading: "Web apps with login and payments",
      text: "A customer area, booking, subscriptions or a product of your own. Click through the example.",
      cta: "Request a web app",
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
    experience:
      "I've been building websites and software since 2019, for young companies and large ones.",
    prices: {
      heading: "What it costs",
      cta: "Ask for a fixed price",
      lede: "You get a fixed price before we start. The first three months of care are included.",
      items: [
        {
          title: "Compact website",
          from: "from",
          price: "€1,200",
          unit: "",
          desc: "One page with your offer, opening hours, directions and contact.",
        },
        {
          title: "Larger website",
          from: "from",
          price: "€2,900",
          unit: "",
          desc: "Several pages, with booking or news.",
        },
        {
          title: "Web app",
          from: "from",
          price: "€7,500",
          unit: "",
          desc: "With login, payments, a customer area or a shop.",
        },
        {
          title: "Taking over an AI project",
          from: "from",
          price: "€1,500",
          unit: "",
          desc: "Your prototype gets checked, finished and put online.",
        },
        {
          title: "Care",
          from: "from",
          price: "€49",
          unit: "a month",
          desc: "Hosting, updates and 30 minutes of changes. Cancel any month.",
        },
      ],
    },
    faq: {
      heading: "Common questions",
      items: [
        {
          q: "How does a project work?",
          a: "We talk about your business for 15 minutes, at no cost. Then you get a fixed price and a date. I start on the draft once you say yes.",
        },
        {
          q: "I already have a website. Is a new one worth it?",
          a: "Send me the address. I'll look at it and tell you whether a refresh is enough.",
        },
        {
          q: "How long does it take?",
          a: "That depends on the scope. The date is in the offer, next to the fixed price.",
        },
        {
          q: "Can I change content myself?",
          a: "Yes. If you want to, I build in simple editing. Otherwise you send me the change.",
        },
        {
          q: "Who owns the website?",
          a: "You do. The domain is registered in your name, and you get the code if you ask for it.",
        },
        {
          q: "Do you only work locally?",
          a: "No. I'm based near Heidelberg, and we can meet in the Rhine-Neckar region. With everyone else I talk by video.",
        },
      ],
    },
    contact: {
      heading: "Tell me about your project.",
      lede: "A few sentences are enough. I'll get back to you within 24 hours with questions or a suggestion.",
      bookingText: "Would you rather talk?",
      booking: "Book 15 minutes",
      emailText: "Or write to",
    },
    form: {
      type: "What do you need?",
      types: {
        new: "New website",
        redesign: "Redesign",
        app: "Web app or shop",
        takeover: "Take over an AI project",
        unsure: "Not sure yet",
      },
      name: "Your name",
      email: "Your email address",
      company: "Your business or website",
      message: "Your project",
      messagePlaceholder: "What are you planning, and who is it for?",
      optional: "optional",
      privacy: "I only use your details to answer this request. More in the",
      privacyLink: "privacy policy",
      submit: "Request a project",
      submitting: "Sending …",
      success: "Your request has arrived. I'll reply within 24 hours.",
      error:
        "Your request was not sent. Try again, or send me an email instead.",
      errors: {
        name: "Enter your name, at least two characters.",
        email: "Enter a valid email address.",
        message: "Describe your project in at least ten characters.",
      },
    },
    footer: {
      legal: "Legal notice",
      privacy: "Privacy",
      home: "Personal website",
    },
    newWindow: "(opens in new window)",
  },
};

/**
 * The services section on the (English) homepage. Each row leads to the
 * matching part of the offer page.
 */
export const HOME_SERVICES = [
  {
    title: "Websites",
    text: "Designed, built and looked after, for businesses of any size.",
    href: "/webdesign/en",
  },
  {
    title: "Web apps",
    text: "With login, payments and everything behind them.",
    href: "/webdesign/en#web-apps",
  },
  {
    title: "AI-built projects",
    text: "Started with Lovable, v0 or Claude? I take it from there and put it online.",
    href: "/webdesign/en#ai-projects",
  },
];
