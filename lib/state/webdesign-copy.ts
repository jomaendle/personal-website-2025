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
  "website",
  "app",
  "takeover",
  "training",
] as const;
export type ProjectType = (typeof PROJECT_TYPES)[number];

/** The invented sites that show what a small business would get. */
export type PreviewStyle = "restaurant" | "joiner" | "cafe" | "florist";

export interface Shot {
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
    cta: string;
    ctaShort: string;
  };
  hero: { heading: string; lede: string; cta: string; second: string };
  samples: {
    /** Under the picture, so nobody takes the restaurant for a client. */
    caption: string;
    /** What the picture shows, for people who cannot see it. */
    picture: string;
    styles: Record<PreviewStyle, PreviewCopy>;
  };
  compare: {
    heading: string;
    lede: string;
    hint: string;
    slider: string;
    before: string;
    after: string;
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
  };
  services: {
    heading: string;
    design: { title: string; desc: string; example: string };
    build: {
      title: string;
      desc: string;
      example: string;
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
      example: string;
      to: string;
      result: string;
      pick: string;
      requests: { mail: string; notice: string }[];
    };
    /** The owner's own admin area, as one that works. */
    edit: {
      title: string;
      desc: string;
      example: string;
      panel: string;
      heading: string;
      items: { name: string; price: string; off?: true }[];
      empty: string;
      site: string;
    };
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
  steps: { heading: string; items: { title: string; text: string }[] };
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
    phone: string;
    phoneHint: string;
    message: string;
    messagePlaceholder: string;
    optional: string;
    privacy: string;
    privacyLink: string;
    submit: string;
    submitting: string;
    success: string;
    successText: string;
    /** Both are followed by the email address. */
    error: string;
    tooMany: string;
    noScript: string;
    course: string;
    courseOpen: string;
    errors: { name: string; email: string; message: string };
  };
  footer: {
    legal: string;
    privacy: string;
    home: string;
    /** Prices are net, so every page says they are not for consumers. */
    audience: string;
    theme: { light: string; dark: string };
  };
  newWindow: string;
}

export const SHOTS = {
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
      title: "Webdesign Heidelberg: Website erstellen lassen",
      description:
        "Website erstellen lassen zum Festpreis, ab 1.200 € zzgl. MwSt. Für Restaurants, Handwerk und Läden in der Region Heidelberg und Mannheim.",
    },
    nav: {
      cta: "Unverbindlich anfragen",
      ctaShort: "Anfragen",
    },
    hero: {
      heading: "Ihre neue Website zum Festpreis.",
      lede: "Webdesign für Restaurants, Handwerk und Läden rund um Heidelberg. Gestaltung, Programmierung und Hosting aus einer Hand, ab\u00a01.200\u00a0€ zzgl.\u00a0MwSt.",
      cta: "Unverbindlich anfragen",
      second: "Preise ansehen",
    },
    samples: {
      caption: "Beispiel: ein ausgedachtes Restaurant",
      picture: "Die Website von Da Nino auf Computer und Handy",
      styles: {
        restaurant: {
          name: "Da Nino",
          line: "Heute Abend ist noch ein Tisch frei.",
          nav: ["Speisekarte", "Anfahrt"],
          cta: "Tisch reservieren",
          info: ["Heute bis 22 Uhr", "Hauptstraße 12", "Hunde willkommen"],
          actions: ["Anrufen", "Route"],
        },
        joiner: {
          name: "Holzwerk Kern",
          line: "Möbel und Türen nach Maß.",
          nav: ["Arbeiten", "Werkstatt"],
          cta: "Angebot anfragen",
          info: ["Meisterbetrieb", "Aufmaß vor Ort", "Termine ab März"],
          actions: ["Anrufen", "Route"],
        },
        cafe: {
          name: "Café Linde",
          line: "Heute gibt es Gugelhupf.",
          nav: ["Kuchen", "Frühstück"],
          cta: "Kuchen vorbestellen",
          info: ["Heute bis 18 Uhr", "Am Markt 5", "Sonntags Frühstück"],
          actions: ["Anrufen", "Route"],
        },
        florist: {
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
      lede: "Besucher sehen sofort, was Sie anbieten und wie sie anfragen können, auch am Handy.",
      hint: "Beispiel: eine ausgedachte Schreinerei. Ziehen Sie den Regler.",
      slider: "Alte und neue Website vergleichen",
      before: "Vorher",
      after: "Nachher",
      old: {
        welcome: "Herzlich Willkommen auf unserer Homepage!",
        nav: [
          "Startseite",
          "Über uns",
          "Leistungen (PDF)",
          "Referenzen",
          "Gästebuch",
          "Anfahrt",
          "Impressum",
        ],
        text: "Wir begrüßen Sie recht herzlich auf den Internetseiten unserer Schreinerei. Unsere Leistungen können Sie links als PDF-Datei herunterladen. Für ein Angebot rufen Sie uns bitte während der Geschäftszeiten an.",
        news: "Aktuelles",
        newsText: "Unser Betriebsurlaub: 08.08. bis 22.08.2014",
        foot: "Optimiert für 1024 x 768 Pixel. Letzte Änderung: 14.03.2014",
      },
    },
    work: {
      heading: "Echte Projekte",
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
          text: "Ein Immobilienmakler in Nürtingen, die Website ist komplett von mir entwickelt. Eigentümer rechnen online aus, was ihre Immobilie ungefähr wert ist. Die Anfrage landet direkt im Büro.",
        },
        {
          id: "hironimo",
          title: "Hironimo",
          href: "https://www.hironimo.work/de",
          image: {
            ...SHOTS.hironimo,
            alt: "Startseite von Hironimo mit der Überschrift „Finde die Jobs, die zu dir passen“",
          },
          detail: {
            ...SHOTS.app,
            alt: "Die Web-App von Hironimo mit einer passenden Stelle",
          },
          kind: "Eigenes Produkt",
          text: "Eine Jobsuche für Europa. Mit Anmeldung, Abos und Bezahlung. Idee, Design und Entwicklung sind von mir.",
        },
      ],
    },
    services: {
      heading: "Was Sie bekommen",
      design: {
        title: "Ein Entwurf, der zu Ihnen passt",
        desc: "Sie sehen ihn für Handy und Computer, mit Ihren echten Inhalten.",
        example: "Beispiel: ein ausgedachtes Café",
      },
      build: {
        title: "Anfragen kommen direkt an",
        desc: "Was jemand einträgt, landet in Ihrem Postfach. Eine Reservierung wie hier baue ich auf Wunsch ein.",
        example: "Beispiel: ein ausgedachtes Restaurant",
        booking: "Tisch reservieren",
        day: "Samstag",
        guests: "4 Personen",
        times: ["18:00", "19:30", "20:15"],
        inbox: "Ihr Posteingang",
        subject: "Neue Reservierung",
        detail: "Samstag, {time}\u00a0Uhr, 4\u00a0Personen",
        from: "Familie Weber",
        pick: "Uhrzeit wählen",
      },
      care: {
        title: "Änderungen per E\u2011Mail",
        desc: "Neue Öffnungszeiten? Schreiben Sie mir, ich trage sie ein.",
        example: "Beispiel: ein ausgedachter Blumenladen",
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
            mail: "Wir suchen jemanden für den Laden.",
            notice: "Wir suchen Verstärkung im Laden.",
          },
        ],
      },
      edit: {
        title: "Oder Sie ändern es selbst",
        desc: "Auf Wunsch baue ich Ihnen einen eigenen Verwaltungsbereich. Dort pflegen Sie Angebot, Preise und Fotos, ohne Vorkenntnisse.",
        example:
          "Beispiel: wieder das ausgedachte Café. Schalten Sie einen Kuchen ein oder aus.",
        panel: "Ihr Verwaltungsbereich",
        heading: "Heute in der Theke",
        items: [
          { name: "Gugelhupf", price: "3,80\u00a0€" },
          { name: "Käsekuchen", price: "4,20\u00a0€" },
          { name: "Apfelkuchen", price: "3,90\u00a0€" },
          { name: "Mohnschnecke", price: "2,90\u00a0€", off: true },
        ],
        empty: "Für heute ist alles ausverkauft.",
        site: "Auf Ihrer Website",
      },
    },
    experience:
      "Ich bin Johannes Mändle und entwickle seit 2019 Websites und Software, für junge Firmen und für große Unternehmen.",
    prices: {
      heading: "Was es kostet",
      cta: "Festpreis anfragen",
      lede: "Vor dem Start bekommen Sie einen Festpreis. Die ersten drei Monate Betreuung sind dabei. Mein Angebot richtet sich an Unternehmen und Selbstständige. Alle\u00a0Preise\u00a0zzgl.\u00a0MwSt.",
      items: [
        {
          title: "Website",
          from: "ab",
          price: "1.200\u00a0€",
          unit: "",
          desc: "Eine Seite mit Angebot, Öffnungszeiten, Anfahrt und Kontakt. Mehrere Seiten, Buchung oder ein Verwaltungsbereich kommen nach Bedarf dazu.",
        },
        {
          title: "Betreuung",
          from: "ab",
          price: "49\u00a0€",
          unit: "im Monat",
          desc: "Hosting, Updates und bis zu 30 Minuten Änderungen im Monat. Monatlich kündbar.",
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
          text: "Schriftlich und mit Termin. Erst wenn Sie zusagen, geht es los.",
        },
        {
          title: "Ihre Website geht online",
          text: "Den Entwurf sehen Sie vorher und sagen mir, was anders soll.",
        },
      ],
    },
    faq: {
      heading: "Häufige Fragen",
      items: [
        {
          q: "Was brauchen Sie von mir?",
          a: "Fotos und Angaben, die Sie schon haben, zum Beispiel Speisekarte oder Preisliste. Bei den Texten helfe ich.",
        },
        {
          q: "Ich habe schon eine Website. Lohnt sich eine neue?",
          a: "Schicken Sie mir die Adresse. Ich sehe sie mir an und sage Ihnen, ob eine Überarbeitung reicht.",
        },
        {
          q: "Wie lange dauert es, bis meine Website online ist?",
          a: "Das hängt vom Umfang ab. Der Termin steht zusammen mit dem Festpreis im Angebot.",
        },
        {
          q: "Kann ich Inhalte selbst ändern?",
          a: "Ja. Auf Wunsch bekommen Sie einen eigenen Verwaltungsbereich (CMS), in dem Sie Texte, Bilder und Preise selbst ändern. Sonst schicken Sie mir die Änderung.",
        },
        {
          q: "Wem gehört die Website?",
          a: "Die Website gehört Ihnen, Sie dürfen sie dauerhaft nutzen und ändern. Die Internetadresse läuft auf Ihren Namen, und den Code bekommen Sie auf Wunsch.",
        },
        {
          q: "Arbeiten Sie nur in der Region?",
          a: "Nein. Ich sitze bei Heidelberg, in der Region Rhein-Neckar können wir uns treffen. Mit allen anderen spreche ich per Video.",
        },
      ],
    },
    contact: {
      heading: "Erzählen Sie mir von Ihrem Betrieb.",
      lede: "Ein paar Sätze reichen. Ich melde mich innerhalb von 24\u00a0Stunden.",
      bookingText: "Sie möchten lieber sprechen?",
      booking: "15\u00a0Minuten buchen",
      emailText: "Oder schreiben Sie an",
    },
    form: {
      type: "Worum geht es?",
      types: {
        website: "Website",
        app: "Web-App",
        takeover: "Prototyp fertigstellen",
        training: "KI-Schulung",
      },
      name: "Ihr Name",
      email: "Ihre E-Mail-Adresse",
      phone: "Telefon",
      phoneHint: "Falls ich Sie zurückrufen soll.",
      message: "Ihre Nachricht",
      messagePlaceholder:
        "Was macht Ihr Betrieb? Gern mit Link zur jetzigen Website.",
      optional: "optional",
      privacy:
        "Mein Angebot richtet sich an Unternehmen und Selbstständige. Ich verwende Ihre Angaben, um Ihre Anfrage zu bearbeiten. Mehr dazu in der",
      privacyLink: "Datenschutzerklärung",
      submit: "Unverbindlich anfragen",
      submitting: "Wird gesendet …",
      success: "Danke, Ihre Anfrage ist da.",
      successText:
        "Ich melde mich innerhalb von 24\u00a0Stunden. Möchten Sie gleich einen Termin?",
      error:
        "Ihre Anfrage wurde nicht gesendet. Versuchen Sie es noch einmal, oder schreiben Sie mir an",
      noScript:
        "Ohne JavaScript bekommen Sie die Bestätigung auf einer eigenen Seite.",
      tooMany: "Das waren zu viele Versuche. Schreiben Sie mir bitte an",
      course: "Kurs",
      courseOpen: "Noch offen",
      errors: {
        name: "Geben Sie Ihren Namen an, mindestens zwei Zeichen.",
        email: "Geben Sie eine gültige E-Mail-Adresse an.",
        message: "Schreiben Sie ein paar Worte, mindestens zehn Zeichen.",
      },
    },
    footer: {
      audience: "Nur für Unternehmen und Selbstständige",
      theme: {
        light: "Zum hellen Design wechseln",
        dark: "Zum dunklen Design wechseln",
      },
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
    switchLabel: "DE, zur deutschen Version",
    meta: {
      title: "Web design for small businesses",
      description:
        "Websites at a fixed price, from €1,200 plus VAT. For restaurants, trades and shops near Heidelberg, Germany, and by video everywhere else.",
    },
    nav: {
      cta: "Request a free quote",
      ctaShort: "Free quote",
    },
    hero: {
      heading: "Your new website at a fixed price.",
      lede: "For restaurants, trades and shops around Heidelberg, Germany. Design, development and hosting from one person, from €1,200 plus VAT.",
      cta: "Request a free quote",
      second: "See prices",
    },
    samples: {
      caption: "Example: an invented restaurant",
      picture: "Da Nino's website on a computer and a phone",
      styles: {
        restaurant: {
          name: "Da Nino",
          line: "There's still a table free tonight.",
          nav: ["Menu", "Find us"],
          cta: "Book a table",
          info: ["Open until 10 pm", "12 Main Street", "Dogs welcome"],
          actions: ["Call", "Directions"],
        },
        joiner: {
          name: "Kern & Sons",
          line: "Furniture and doors, made to measure.",
          nav: ["Work", "Workshop"],
          cta: "Ask for a quote",
          info: ["Master joiners", "We measure on site", "Free from March"],
          actions: ["Call", "Directions"],
        },
        cafe: {
          name: "Café Linden",
          line: "Today we have bundt cake.",
          nav: ["Cakes", "Breakfast"],
          cta: "Order a cake",
          info: ["Open until 6 pm", "5 Market Square", "Sunday breakfast"],
          actions: ["Call", "Directions"],
        },
        florist: {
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
      lede: "Visitors see at once what you do and how to get a quote, on a phone too.",
      hint: "Example: an invented joinery. Drag the handle.",
      slider: "Compare the old and the new website",
      before: "Before",
      after: "After",
      old: {
        welcome: "Welcome to our homepage!",
        nav: [
          "Home",
          "About us",
          "Services (PDF)",
          "References",
          "Guestbook",
          "Directions",
          "Imprint",
        ],
        text: "A very warm welcome to the internet pages of our joinery. You can download our services as a PDF file on the left. For a quote please call us during business hours.",
        news: "News",
        newsText: "We are on holiday: 8 to 22 August 2014",
        foot: "Best viewed at 1024 x 768 pixels. Last updated: 14 March 2014",
      },
    },
    work: {
      heading: "Real projects",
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
    },
    services: {
      heading: "What you get",
      design: {
        title: "A design that fits you",
        desc: "You see it for phone and desktop, with your real content.",
        example: "Example: an invented café",
      },
      build: {
        title: "Requests reach you directly",
        desc: "Whatever someone enters lands in your inbox. I add a booking form like this one if you want it.",
        example: "Example: an invented restaurant",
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
        title: "Changes by email",
        desc: "New opening hours? Write to me and I put them in.",
        example: "Example: an invented flower shop",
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
            mail: "We're looking for someone for the shop.",
            notice: "We're hiring for the shop.",
          },
        ],
      },
      edit: {
        title: "Or you change it yourself",
        desc: "If you like, I build you an admin area of your own. You update your products, prices and photos there, with no technical knowledge.",
        example: "Example: the invented café again. Switch a cake on or off.",
        panel: "Your admin area",
        heading: "On the counter today",
        items: [
          { name: "Bundt cake", price: "€3.80" },
          { name: "Cheesecake", price: "€4.20" },
          { name: "Apple cake", price: "€3.90" },
          { name: "Poppy seed roll", price: "€2.90", off: true },
        ],
        empty: "Everything is sold out for today.",
        site: "On your website",
      },
    },
    experience:
      "I'm Johannes Mändle. I've been building websites and software since 2019, for young companies and large ones.",
    prices: {
      heading: "What it costs",
      cta: "Ask for a fixed price",
      lede: "You get a fixed price before we start. The first three months of hosting and support are included. I work for businesses and the self-employed. All prices plus VAT.",
      items: [
        {
          title: "Website",
          from: "from",
          price: "€1,200",
          unit: "",
          desc: "One page with what you offer, opening hours, directions and contact. Several pages, booking or an admin area are added as you need them.",
        },
        {
          title: "Hosting and support",
          from: "from",
          price: "€49",
          unit: "a month",
          desc: "Updates and up to 30 minutes of changes a month included. Cancel any month.",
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
          text: "In writing, with a date. I only start once you say yes.",
        },
        {
          title: "Your website goes live",
          text: "You see the draft first and tell me what to change.",
        },
      ],
    },
    faq: {
      heading: "Common questions",
      items: [
        {
          q: "What do you need from me?",
          a: "Photos and details you already have, such as your menu or price list. I help with the wording.",
        },
        {
          q: "I already have a website. Is a new one worth it?",
          a: "Send me the address. I'll look at it and tell you whether a refresh is enough.",
        },
        {
          q: "How long until my website is online?",
          a: "That depends on the scope. The date is in the quote, next to the fixed price.",
        },
        {
          q: "Can I change content myself?",
          a: "Yes. If you want one, you get an admin area (CMS) where you change text, pictures and prices yourself. Otherwise you send me the change.",
        },
        {
          q: "Who owns the website?",
          a: "The website is yours to use and change for good. The domain is registered in your name, and you get the code if you ask for it.",
        },
        {
          q: "Do you only work locally?",
          a: "No. I'm based near Heidelberg, and we can meet in the Rhine-Neckar region. With everyone else I talk by video.",
        },
      ],
    },
    contact: {
      heading: "Tell me about your business.",
      lede: "A few sentences are enough. I reply within 24\u00a0hours.",
      bookingText: "Would you rather talk?",
      booking: "Book 15 minutes",
      emailText: "Or write to",
    },
    form: {
      type: "What do you need?",
      types: {
        website: "Website",
        app: "Web app",
        takeover: "Finish a prototype",
        training: "AI training",
      },
      name: "Your name",
      email: "Your email address",
      phone: "Phone",
      phoneHint: "If you'd like me to call you back.",
      message: "Your message",
      messagePlaceholder:
        "What does your business do? A link to your current website helps.",
      optional: "optional",
      privacy:
        "I work for businesses and the self-employed. I use your details to handle your request. More in the",
      privacyLink: "privacy policy",
      submit: "Request a free quote",
      submitting: "Sending …",
      success: "Thank you, your request has arrived.",
      successText: "I'll reply within 24\u00a0hours. Want to pick a time now?",
      error: "Your request was not sent. Try again, or write to me at",
      noScript:
        "Without JavaScript the confirmation opens on a page of its own.",
      tooMany: "That was too many attempts. Please write to me at",
      course: "Course",
      courseOpen: "Not sure yet",
      errors: {
        name: "Enter your name, at least two characters.",
        email: "Enter a valid email address.",
        message: "Write a few words, at least ten characters.",
      },
    },
    footer: {
      audience: "For businesses and the self-employed only",
      theme: { light: "Switch to light mode", dark: "Switch to dark mode" },
      legal: "Legal notice",
      privacy: "Privacy",
      home: "Personal website",
    },
    newWindow: "(opens in new window)",
  },
};

/**
 * The services section on the (English) homepage. Each row leads to its offer
 * page.
 */
export const HOME_SERVICES = [
  {
    title: "Websites",
    text: "Designed, built and looked after, for small businesses.",
    href: "/webdesign/en",
  },
  {
    title: "Web apps",
    text: "With login, payments and an admin area.",
    href: "/web-apps/en",
  },
  {
    title: "AI-built projects",
    text: "Started with Lovable, v0 or Claude? I take it from there and put it online.",
    href: "/web-apps/en#ai-projects",
  },
  {
    title: "AI training",
    text: "An AI engineering bootcamp, and courses on Claude Code, Copilot and Codex.",
    href: "/ki-schulung/en",
  },
];
