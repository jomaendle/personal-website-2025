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

export interface Shot {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface WebdesignProject {
  id: "hironimo";
  title: string;
  href: string;
  /** The homepage, and a detail laid over its corner. */
  image: Shot;
  detail: Shot;
  kind: string;
  text: string;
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
  /** The client website that carries the page, and what it does for them. */
  showcase: {
    name: string;
    address: string;
    href: string;
    caption: string;
    visit: string;
    home: Shot;
    calculator: Shot;
    search: Shot;
    heading: string;
    lede: string;
    points: { title: string; text: string }[];
  };
  work: {
    heading: string;
    visit: string;
    items: WebdesignProject[];
  };
  services: {
    heading: string;
    lede: string;
    items: { title: string; text: string }[];
  };
  /** How fast this page was there, measured in the visitor's own browser. */
  speed: { heading: string; text: string; unit: string; label: string };
  /** Half price for small businesses nearby, and who counts as one. */
  local: {
    heading: string;
    text: string;
    from: string;
    price: string;
    instead: string;
    conditionsLabel: string;
    conditions: string[];
    cta: string;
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
  calculator: {
    src: "/webdesign/immokaepsele-rechner.webp",
    width: 644,
    height: 352,
  },
  search: {
    src: "/webdesign/immokaepsele-suche.webp",
    width: 1456,
    height: 839,
  },
  hironimo: { src: "/webdesign/hironimo.webp", width: 1456, height: 839 },
  app: { src: "/webdesign/hironimo-app.webp", width: 1062, height: 408 },
  earth: { src: "/webdesign/beauty-of-earth.webp", width: 1000, height: 724 },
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
        "Website erstellen lassen zum Festpreis, für Betriebe im Raum Heidelberg und Mannheim. Kleine Betriebe zahlen die Hälfte, ab 1.200 € zzgl. MwSt.",
    },
    nav: {
      cta: "Unverbindlich anfragen",
      ctaShort: "Anfragen",
    },
    hero: {
      heading: "Websites für Betriebe aus der Region.",
      lede: "Ich gestalte und programmiere Ihre Website von Grund auf, zum Festpreis. Kleine Betriebe zahlen die Hälfte.",
      cta: "Unverbindlich anfragen",
      second: "Preise ansehen",
    },
    showcase: {
      name: "ImmoKäpsele",
      address: "immokaepsele.de",
      href: "https://immokaepsele.de",
      caption:
        "Echte Kundenwebsite: ImmoKäpsele, Immobilienmakler in Nürtingen.",
      visit: "Website besuchen",
      home: {
        ...SHOTS.immokaepsele,
        alt: "Startseite von ImmoKäpsele mit Immobiliensuche vor der Altstadt von Nürtingen",
      },
      calculator: {
        ...SHOTS.calculator,
        alt: "Der Wertrechner von ImmoKäpsele, Schritt 1 von 5",
      },
      search: {
        ...SHOTS.search,
        alt: "Die Immobiliensuche von ImmoKäpsele mit Filtern und drei Angeboten",
      },
      heading: "Eine Website, die Arbeit abnimmt",
      lede: "ImmoKäpsele ist ein Maklerbüro mit fünf Leuten. Ich habe die Website 2024 neu entwickelt und betreue sie bis heute.",
      points: [
        {
          title: "Angebote aktualisieren sich selbst",
          text: "Die Website holt sich die Immobilien jeden Tag aus der Maklersoftware. Niemand trägt etwas doppelt ein.",
        },
        {
          title: "Anfragen kommen mit allen Angaben",
          text: "Eigentümer schätzen in fünf Schritten, was ihr Haus wert ist. Das Büro bekommt die Angaben gleich dazu.",
        },
      ],
    },
    work: {
      heading: "Auch von mir",
      visit: "Website besuchen",
      items: [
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
      heading: "Was Ihre Website übernehmen kann",
      lede: "Sie wählen aus, was Ihrem Betrieb hilft. Alles andere lasse ich weg.",
      items: [
        {
          title: "Termine vergeben",
          text: "Kunden buchen freie Zeiten online, auch abends und am Wochenende.",
        },
        {
          title: "Preise berechnen",
          text: "Ein Rechner nennt eine erste Zahl, und Sie bekommen die Anfrage mit allen Angaben.",
        },
        {
          title: "Daten übernehmen",
          text: "Produkte, Objekte oder Termine kommen automatisch aus Ihrer Software.",
        },
        {
          title: "Mitarbeiter finden",
          text: "Offene Stellen mit einer kurzen Bewerbung, die am Handy schnell ausgefüllt ist.",
        },
        {
          title: "Selbst ändern",
          text: "In einem eigenen Verwaltungsbereich pflegen Sie Texte, Bilder und Preise.",
        },
        {
          title: "Gefunden werden",
          text: "Aufgebaut für Google und für Assistenten wie ChatGPT, mit kurzen Ladezeiten.",
        },
      ],
    },
    speed: {
      heading: "Schnell, auch bei Ihnen",
      text: "Gerade gemessen: So lange hat Ihr Browser gebraucht, bis diese Seite zu sehen war. So schnell soll auch Ihre Website sein. Die Messung bleibt auf Ihrem Gerät.",
      unit: "s",
      label: "Ladezeit dieser Seite",
    },
    local: {
      heading: "Kleine Betriebe aus der Region zahlen die Hälfte.",
      text: "Ich komme aus der Gegend um Nürtingen und lebe bei Heidelberg. Gute Websites sollen sich hier auch kleine Betriebe leisten können.",
      from: "ab",
      price: "1.200\u00a0€",
      instead: "statt ab 2.400\u00a0€, zzgl.\u00a0MwSt.",
      conditionsLabel: "Das gilt für Sie, wenn",
      conditions: [
        "Sie höchstens 10 Mitarbeitende haben",
        "Ihr Betrieb im Raum Heidelberg, Mannheim oder Nürtingen sitzt",
        "ich die fertige Website als Referenz zeigen darf",
      ],
      cta: "Zum halben Preis anfragen",
    },
    experience:
      "Ich bin Johannes Mändle und entwickle seit 2019 Websites und Software, für junge Firmen und für große Unternehmen.",
    prices: {
      heading: "Was es kostet",
      cta: "Festpreis anfragen",
      lede: "Vor dem Start bekommen Sie einen Festpreis. Wenn Sie möchten, betreue ich die Website danach, die ersten drei Monate kostenlos. Mein Angebot richtet sich an Unternehmen und Selbstständige. Alle\u00a0Preise\u00a0zzgl.\u00a0MwSt.",
      items: [
        {
          title: "Website",
          from: "ab",
          price: "2.400\u00a0€",
          unit: "",
          desc: "Eine Seite mit Angebot, Öffnungszeiten, Anfahrt und Kontakt. Mehrere Seiten, Buchung oder ein Verwaltungsbereich kommen nach Bedarf dazu. Kleine Betriebe aus der Region: ab 1.200\u00a0€.",
        },
        {
          title: "Betreuung",
          from: "ab",
          price: "49\u00a0€",
          unit: "im Monat",
          desc: "Hosting, Updates und bis zu 30 Minuten Änderungen im Monat. Startet nur, wenn Sie es wollen, und ist monatlich kündbar.",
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
          a: "Fotos und Angaben, die Sie schon haben, zum Beispiel Preisliste oder Prospekt. Bei den Texten helfe ich.",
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
        "Websites at a fixed price for businesses around Heidelberg and Mannheim, Germany. Small local businesses pay half, from €1,200 plus VAT.",
    },
    nav: {
      cta: "Request a free quote",
      ctaShort: "Free quote",
    },
    hero: {
      heading: "Websites for local businesses.",
      lede: "I design and build your website from scratch, at a fixed price. Small local businesses pay half.",
      cta: "Request a free quote",
      second: "See prices",
    },
    showcase: {
      name: "ImmoKäpsele",
      address: "immokaepsele.de",
      href: "https://immokaepsele.de",
      caption:
        "A real client website: ImmoKäpsele, estate agents in Nürtingen.",
      visit: "Visit website",
      home: {
        ...SHOTS.immokaepsele,
        alt: "ImmoKäpsele homepage with a property search in front of the old town of Nürtingen",
      },
      calculator: {
        ...SHOTS.calculator,
        alt: "The ImmoKäpsele valuation calculator, step 1 of 5, in German",
      },
      search: {
        ...SHOTS.search,
        alt: "The ImmoKäpsele property search with filters and three listings, in German",
      },
      heading: "A website that takes work off your hands",
      lede: "ImmoKäpsele is an estate agency with five people. I rebuilt their website in 2024 and have looked after it since.",
      points: [
        {
          title: "Listings update themselves",
          text: "The website fetches the properties from the agency's software every day. Nobody types anything in twice.",
        },
        {
          title: "Requests arrive with the details",
          text: "Owners estimate what their house is worth in five steps. The office gets the details straight away.",
        },
      ],
    },
    work: {
      heading: "Also by me",
      visit: "Visit website",
      items: [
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
      heading: "What your website can take over",
      lede: "You choose what helps your business. I leave out the rest.",
      items: [
        {
          title: "Take bookings",
          text: "Customers book free slots online, in the evening and at weekends too.",
        },
        {
          title: "Calculate prices",
          text: "A calculator gives a first figure, and you get the request with all the details.",
        },
        {
          title: "Use the data you have",
          text: "Products, listings or dates come from your software automatically.",
        },
        {
          title: "Find staff",
          text: "Open positions with a short application that is quick to fill in on a phone.",
        },
        {
          title: "Change it yourself",
          text: "You update text, pictures and prices in an admin area of your own.",
        },
        {
          title: "Be found",
          text: "Built for Google and for assistants like ChatGPT, with short loading times.",
        },
      ],
    },
    speed: {
      heading: "Fast, on your device too",
      text: "Measured just now: this is how long your browser took to show this page. Your website should be this fast as well. The measurement stays on your device.",
      unit: "s",
      label: "Loading time of this page",
    },
    local: {
      heading: "Small local businesses pay half.",
      text: "I grew up near Nürtingen and live near Heidelberg. Small businesses here should be able to afford a good website too.",
      from: "from",
      price: "€1,200",
      instead: "instead of from €2,400, plus VAT",
      conditionsLabel: "This is for you if",
      conditions: [
        "you have no more than 10 employees",
        "your business is in the Heidelberg, Mannheim or Nürtingen area",
        "I may show the finished website as a reference",
      ],
      cta: "Ask for the half price",
    },
    experience:
      "I'm Johannes Mändle. I've been building websites and software since 2019, for young companies and large ones.",
    prices: {
      heading: "What it costs",
      cta: "Ask for a fixed price",
      lede: "You get a fixed price before we start. If you like, I look after the website afterwards, free for the first three months. I work for businesses and the self-employed. All prices plus VAT.",
      items: [
        {
          title: "Website",
          from: "from",
          price: "€2,400",
          unit: "",
          desc: "One page with what you offer, opening hours, directions and contact. Several pages, booking or an admin area are added as you need them. Small local businesses: from €1,200.",
        },
        {
          title: "Hosting and support",
          from: "from",
          price: "€49",
          unit: "a month",
          desc: "Updates and up to 30 minutes of changes a month included. It only starts if you want it, and you can cancel any month.",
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
          a: "Photos and details you already have, such as a price list or brochure. I help with the wording.",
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
