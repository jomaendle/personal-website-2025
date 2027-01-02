import type { IconName } from "@/components/webdesign/icon";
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

/** A project of his own that the offer pages link to. */
export interface OwnProject {
  title: string;
  text: string;
  href: string;
  image: Shot;
}

/** One line of a price list; with `points` it is one of the example sizes. */
export interface PriceItem {
  title: string;
  from: string;
  price: string;
  unit: string;
  desc: string;
  points?: string[];
}

export interface Prices {
  heading: string;
  lede: string;
  items: PriceItem[];
  /** What holds for every size, under the list. */
  note?: string;
  cta: string;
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
  /** Three worries answered under every first button. */
  assurance: string[];
  /** On each price example: the link, and what it writes into the form. */
  size: { label: string; message: string };
  /** The client website that carries the page, and what it does for them. */
  showcase: {
    name: string;
    address: string;
    href: string;
    caption: string;
    visit: string;
    home: Shot;
    /** The link out of the rebuilt calculator, into the real one. */
    more: string;
    calculator: string;
    search: Shot;
    heading: string;
    lede: string;
    points: { title: string; text: string }[];
  };
  work: {
    heading: string;
    items: OwnProject[];
  };
  services: {
    heading: string;
    lede: string;
    items: { icon: IconName; title: string; text: string }[];
  };
  /** How fast this page was there, measured in the visitor's own browser. */
  speed: { heading: string; text: string; unit: string; label: string };
  /** The discount for small businesses. All conditions have to be met. */
  local: {
    heading: string;
    text: string;
    figure: string;
    figureLabel: string;
    conditions: { title: string; text: string }[];
    cta: string;
    /** What the button writes into the form, so the request names it. */
    message: string;
  };
  experience: string;
  prices: Prices;
  steps: { heading: string; items: { title: string; text: string }[] };
  faq: { heading: string; items: { q: string; a: string }[] };
  contact: {
    heading: string;
    lede: string;
    bookingText: string;
    booking: string;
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
    tagline: string;
    contact: string;
    booking: string;
    more: string;
    legal: string;
    privacy: string;
    home: string;
    form: string;
    vat: string;
    /** Prices are net, so every page says they are not for consumers. */
    audience: string;
    theme: { light: string; dark: string };
  };
  newWindow: string;
  /** What the photo shows. */
  portrait: string;
}

export const SHOTS = {
  immokaepsele: {
    src: "/webdesign/immokaepsele.webp",
    width: 2912,
    height: 1508,
  },
  search: {
    src: "/webdesign/immokaepsele-suche.webp",
    width: 2860,
    height: 1677,
  },
  hironimo: { src: "/webdesign/hironimo.webp", width: 1456, height: 839 },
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
        "Website erstellen lassen zum Festpreis, ab 1.000 € zzgl. MwSt. Für Betriebe im Raum Heidelberg, Stuttgart und Tübingen. 30 % Rabatt für fünf kleine Betriebe.",
    },
    nav: {
      cta: "Unverbindlich anfragen",
      ctaShort: "Anfragen",
    },
    hero: {
      heading: "Websites für Betriebe aus der Region.",
      lede: "Ich gestalte und programmiere Ihre Website von Grund auf, zum Festpreis ab\u00a01.000\u00a0€ zzgl.\u00a0MwSt.",
      cta: "Unverbindlich anfragen",
      second: "Preise ansehen",
    },
    assurance: [
      "Werktags Antwort in 24\u00a0Stunden",
      "Das erste Gespräch kostet nichts",
      "Erst der Festpreis, dann Ihre Entscheidung",
    ],
    size: { label: "Anfragen", message: "Ich interessiere mich für: {size}. " },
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
      more: "Weiter auf immokaepsele.de",
      calculator: "Der Wertrechner von ImmoKäpsele, Schritt 1 von 5",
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
      heading: "Wer Ihre Website baut",
      items: [
        {
          title: "The Beauty of Earth",
          text: "Landschaftsfotos auf einem Globus, den man im Browser dreht.",
          href: "https://thebeautyof.earth",
          image: {
            ...SHOTS.earth,
            alt: "Der Globus von The Beauty of Earth mit Fotos an ihren Orten",
          },
        },
      ],
    },
    services: {
      heading: "Was Ihre Website übernehmen kann",
      lede: "Sie wählen aus, was Ihrem Betrieb hilft. Alles andere lasse ich weg.",
      items: [
        {
          icon: "calendar",
          title: "Termine vergeben",
          text: "Kunden buchen freie Zeiten online, auch abends und am Wochenende.",
        },
        {
          icon: "calculator",
          title: "Preise berechnen",
          text: "Ein Rechner nennt eine erste Zahl, und Sie bekommen die Anfrage mit allen Angaben.",
        },
        {
          icon: "sync",
          title: "Daten übernehmen",
          text: "Produkte, Objekte oder Termine kommen automatisch aus Ihrer Software.",
        },
        {
          icon: "hire",
          title: "Mitarbeiter finden",
          text: "Offene Stellen mit einer kurzen Bewerbung, die am Handy schnell ausgefüllt ist.",
        },
        {
          icon: "edit",
          title: "Selbst ändern",
          text: "In einem eigenen Verwaltungsbereich pflegen Sie Texte, Bilder und Preise.",
        },
        {
          icon: "search",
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
      heading: "Die ersten fünf kleinen Betriebe zahlen 30\u00a0% weniger.",
      text: "Ich möchte mehr Websites von kleinen Betrieben zeigen können. Deshalb bekommen die ersten fünf einen Rabatt.",
      figure: "−30\u00a0%",
      figureLabel:
        "auf den Festpreis Ihrer Website. Beide Preise stehen im Angebot.",
      conditions: [
        {
          title: "Sie haben höchstens 10 Mitarbeitende",
          text: "Egal, wo Ihr Betrieb sitzt.",
        },
        {
          title: "Und ich darf Ihre Website zeigen",
          text: "Als Referenz auf meiner Seite, sobald sie online ist.",
        },
        {
          title: "Und es ist noch ein Platz frei",
          text: "Das sage ich Ihnen gleich in meiner ersten Antwort. Danach gilt der normale Preis.",
        },
      ],
      cta: "Mit Rabatt anfragen",
      message:
        "Ich interessiere mich für eine Website mit dem Rabatt für kleine Betriebe. ",
    },
    experience:
      "Ich bin Johannes Mändle und entwickle seit 2019 Websites und Software, für junge Firmen und für große Unternehmen. Gestaltung, Technik und Betreuung kommen von mir. Sie haben immer denselben Ansprechpartner.",
    prices: {
      heading: "Was es kostet",
      lede: "Drei Beispiele zur Orientierung. Ihren Festpreis bekommen Sie schriftlich, bevor es losgeht. Preise zzgl.\u00a0MwSt., für Unternehmen und Selbstständige.",
      items: [
        {
          title: "Eine Seite",
          from: "ab",
          price: "1.000\u00a0€",
          unit: "",
          desc: "Alles Wichtige auf einen Blick, auch am Handy.",
          points: [
            "Angebot, Öffnungszeiten, Anfahrt",
            "Kontaktformular",
            "Gestaltung für Ihren Betrieb",
          ],
        },
        {
          title: "Mehrere Seiten",
          from: "etwa",
          price: "2.000\u00a0€",
          unit: "",
          desc: "Platz für Leistungen, Team und offene Stellen.",
          points: [
            "Alles aus dem ersten Beispiel",
            "Termine online buchen",
            "Inhalte selbst ändern",
          ],
        },
        {
          title: "Mit eigener Funktion",
          from: "ab",
          price: "3.000\u00a0€",
          unit: "",
          desc: "Die Website nimmt Ihnen Arbeit ab.",
          points: [
            "Alles aus dem zweiten Beispiel",
            "Zum Beispiel ein Rechner oder eine Suche",
            "Oder Daten aus Ihrer Software",
          ],
        },
        {
          title: "Betreuung",
          from: "ab",
          price: "49\u00a0€",
          unit: "im Monat",
          desc: "Hosting, Updates und bis zu 30 Minuten Änderungen im Monat. Nur wenn Sie möchten: drei Monate kostenlos, danach jeden Monat kündbar.",
        },
      ],
      cta: "Festpreis anfragen",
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
          text: "Den Entwurf sehen Sie vorher. Zwei Korrekturrunden sind im Festpreis dabei.",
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
          q: "Welche Kosten kommen noch dazu?",
          a: "Die Internetadresse und der Anbieter, bei dem die Website liegt. In der Betreuung ist beides dabei. Ohne Betreuung richte ich alles auf Ihren Namen ein, und Sie zahlen den Anbieter direkt. Die Beträge stehen vorher im Angebot.",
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
          a: "Nein. Im Raum Reutlingen, Tübingen, Stuttgart und Heidelberg komme ich gern vorbei. Mit allen anderen spreche ich per Video.",
        },
      ],
    },
    contact: {
      heading: "Erzählen Sie mir von Ihrem Betrieb.",
      lede: "Ein paar Sätze reichen. Ich melde mich werktags innerhalb von 24\u00a0Stunden.",
      bookingText: "Sie möchten lieber sprechen? Rufen Sie mich an.",
      booking: "15\u00a0Minuten buchen",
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
        "Ich melde mich werktags innerhalb von 24\u00a0Stunden. Möchten Sie gleich einen Termin?",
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
      tagline:
        "Websites, Web-Apps und KI-Schulungen. Sie arbeiten direkt mit mir, vom ersten Gespräch bis zur Wartung.",
      contact: "Kontakt",
      booking: "Gespräch buchen",
      more: "Über mich",
      legal: "Impressum",
      privacy: "Datenschutz",
      home: "jomaendle.com",
      form: "Einzelunternehmen, Inhaber Johannes Mändle",
      vat: "USt-IdNr. DE360224988",
      audience:
        "Angebote nur für Unternehmen und Selbstständige, Preise zzgl. MwSt.",
      theme: {
        light: "Zum hellen Design wechseln",
        dark: "Zum dunklen Design wechseln",
      },
    },
    newWindow: "(öffnet in neuem Fenster)",
    portrait: "Johannes Mändle im dunklen Hemd vor einer alten Steinwand",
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
        "Websites at a fixed price, from €1,000 plus VAT. For businesses around Heidelberg, Stuttgart and Tübingen, Germany. 30% off for the first five small businesses.",
    },
    nav: {
      cta: "Request a free quote",
      ctaShort: "Free quote",
    },
    hero: {
      heading: "Websites for local businesses.",
      lede: "I design and build your website from scratch, at a fixed price from €1,000 plus VAT.",
      cta: "Request a free quote",
      second: "See prices",
    },
    assurance: [
      "A reply within 24\u00a0hours on working days",
      "The first call is free",
      "You decide once you have the fixed price",
    ],
    size: { label: "Ask for a quote", message: "I'm interested in: {size}. " },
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
      more: "Weiter auf immokaepsele.de",
      calculator:
        "The ImmoKäpsele valuation calculator, step 1 of 5, in German",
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
      heading: "Who builds your website",
      items: [
        {
          title: "The Beauty of Earth",
          text: "Landscape photos on a globe you can spin in the browser.",
          href: "https://thebeautyof.earth",
          image: {
            ...SHOTS.earth,
            alt: "The globe of The Beauty of Earth with photos at their places",
          },
        },
      ],
    },
    services: {
      heading: "What your website can take over",
      lede: "You choose what helps your business. I leave out the rest.",
      items: [
        {
          icon: "calendar",
          title: "Take bookings",
          text: "Customers book free slots online, in the evening and at weekends too.",
        },
        {
          icon: "calculator",
          title: "Calculate prices",
          text: "A calculator gives a first figure, and you get the request with all the details.",
        },
        {
          icon: "sync",
          title: "Use the data you have",
          text: "Products, listings or dates come from your software automatically.",
        },
        {
          icon: "hire",
          title: "Find staff",
          text: "Open positions with a short application that is quick to fill in on a phone.",
        },
        {
          icon: "edit",
          title: "Change it yourself",
          text: "You update text, pictures and prices in an admin area of your own.",
        },
        {
          icon: "search",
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
      heading: "The first five small businesses pay 30% less.",
      text: "I'd like to show more websites of small businesses. That's why the first five get a discount.",
      figure: "−30%",
      figureLabel:
        "off the fixed price of your website. The quote shows both prices.",
      conditions: [
        {
          title: "You have no more than 10 employees",
          text: "Wherever your business is.",
        },
        {
          title: "And I may show your website",
          text: "As a reference on my own site, once it is live.",
        },
        {
          title: "And there is a place left",
          text: "I tell you in my first reply. After that the normal price applies.",
        },
      ],
      cta: "Ask with the discount",
      message: "I'm interested in a website with the small business discount. ",
    },
    experience:
      "I'm Johannes Mändle. I've been building websites and software since 2019, for young companies and large ones. Design, technology and support all come from me, so you always talk to the same person.",
    prices: {
      heading: "What it costs",
      lede: "Three examples to give you an idea. You get your fixed price in writing before we start. Prices plus VAT, for businesses and the self-employed.",
      items: [
        {
          title: "One page",
          from: "from",
          price: "€1,000",
          unit: "",
          desc: "Everything important at a glance, on a phone too.",
          points: [
            "What you offer, opening hours, directions",
            "Contact form",
            "Designed for your business",
          ],
        },
        {
          title: "Several pages",
          from: "about",
          price: "€2,000",
          unit: "",
          desc: "Room for services, your team and open positions.",
          points: [
            "Everything in the first example",
            "Online booking",
            "Content you can change yourself",
          ],
        },
        {
          title: "With a tool of its own",
          from: "from",
          price: "€3,000",
          unit: "",
          desc: "The website takes work off your hands.",
          points: [
            "Everything in the second example",
            "For example a calculator or a search",
            "Or data from your software",
          ],
        },
        {
          title: "Hosting and support",
          from: "from",
          price: "€49",
          unit: "a month",
          desc: "Hosting, updates and up to 30 minutes of changes a month. Only if you want it: free for three months, then cancel any month.",
        },
      ],
      cta: "Ask for a fixed price",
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
          text: "You see the draft first. Two rounds of changes are part of the fixed price.",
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
          q: "Are there any other costs?",
          a: "The domain and the provider that hosts the website. Hosting and support covers both. Without it I set everything up in your name, and you pay the provider directly. The quote states the amounts beforehand.",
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
          a: "No. Around Reutlingen, Tübingen, Stuttgart and Heidelberg I'm happy to come by. With everyone else I talk by video.",
        },
      ],
    },
    contact: {
      heading: "Tell me about your business.",
      lede: "A few sentences are enough. I reply within 24\u00a0hours on working days.",
      bookingText: "Would you rather talk? Give me a call.",
      booking: "Book 15 minutes",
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
      successText:
        "I'll reply within 24\u00a0hours on working days. Want to pick a time now?",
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
      tagline:
        "Websites, web apps and AI training. You work directly with me, from the first call to maintenance.",
      contact: "Contact",
      booking: "Book a call",
      more: "About me",
      legal: "Legal notice",
      privacy: "Privacy",
      home: "jomaendle.com",
      form: "Sole proprietorship, owner Johannes Mändle",
      vat: "VAT ID DE360224988",
      audience:
        "Offers for businesses and the self-employed only, prices plus VAT",
      theme: {
        light: "Switch to light mode",
        dark: "Switch to dark mode",
      },
    },
    newWindow: "(opens in new window)",
    portrait: "Johannes Mändle in a dark shirt in front of an old stone wall",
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
