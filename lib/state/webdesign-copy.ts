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
    /** The way back from the answer page that visitors without JavaScript see. */
    back: string;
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
      "Antwort in 24\u00a0Stunden (Mo–Fr)",
      "Das Erstgespräch ist kostenlos",
      "Festpreis, bevor Sie zusagen",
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
      heading: "Ein Beispiel: ImmoKäpsele",
      lede: "Ein Maklerbüro in Nürtingen mit fünf Leuten. Ich habe die Website 2024 neu entwickelt und betreue sie bis heute.",
      points: [
        {
          title: "Immobilien kommen automatisch",
          text: "Die Website übernimmt sie jeden Tag aus der Maklersoftware. Das Büro muss nichts doppelt eintragen.",
        },
        {
          title: "Anfragen mit allen Angaben",
          text: "Eigentümer lassen in fünf Schritten den Wert ihres Hauses schätzen. Das Büro bekommt alle Angaben mit der Anfrage.",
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
      heading: "Was Ihre Website können soll",
      lede: "Sie sagen mir, was Sie brauchen. Den Rest lassen wir weg.",
      items: [
        {
          icon: "calendar",
          title: "Online-Termine",
          text: "Kunden buchen selbst einen freien Termin, auch abends und am Wochenende.",
        },
        {
          icon: "calculator",
          title: "Preisrechner",
          text: "Kunden sehen sofort einen ungefähren Preis, und Sie bekommen die Anfrage mit allen Angaben.",
        },
        {
          icon: "sync",
          title: "Anbindung an Ihre Software",
          text: "Produkte, Preise oder Termine erscheinen automatisch auf der Website.",
        },
        {
          icon: "hire",
          title: "Bewerbungen",
          text: "Offene Stellen mit einem kurzen Formular, das am Handy schnell ausgefüllt ist.",
        },
        {
          icon: "edit",
          title: "Inhalte selbst ändern",
          text: "Texte, Bilder und Preise ändern Sie ohne Programmierkenntnisse.",
        },
        {
          icon: "search",
          title: "Bei Google gefunden werden",
          text: "Schnell und sauber aufgebaut, damit Google und ChatGPT Ihre Seite gut lesen können.",
        },
      ],
    },
    speed: {
      heading: "So schnell war diese Seite bei Ihnen",
      text: "Gemessen in Ihrem Browser. Ihre Website soll genauso schnell laden. Die Messung bleibt auf Ihrem Gerät.",
      unit: "s",
      label: "Ladezeit dieser Seite",
    },
    local: {
      heading: "30\u00a0% Rabatt für die ersten fünf kleinen Betriebe",
      text: "Ich möchte kleine Betriebe dabei unterstützen, mit einer guten Website zu wachsen. Sie sparen Geld, und ich darf das Ergebnis als Referenz zeigen. So haben wir beide etwas davon.",
      figure: "−30\u00a0%",
      figureLabel:
        "auf den Festpreis. Eine Seite gibt es so ab 700\u00a0€ statt 1.000\u00a0€, zzgl. MwSt.",
      conditions: [
        {
          title: "Bis zu 10 Mitarbeitende",
          text: "Wo Ihr Betrieb sitzt, spielt keine Rolle.",
        },
        {
          title: "Ihre Website als Referenz",
          text: "Ich darf sie auf meiner Seite zeigen, sobald sie online ist.",
        },
        {
          title: "Fünf Plätze",
          text: "Ob noch einer frei ist, sage ich Ihnen in meiner ersten Antwort.",
        },
      ],
      cta: "Mit Rabatt anfragen",
      message:
        "Ich interessiere mich für eine Website mit dem Rabatt für kleine Betriebe. ",
    },
    experience:
      "Ich bin Johannes Mändle. Ich komme aus der Gegend um Nürtingen, lebe bei Heidelberg und entwickle seit 2019 Websites und Software. Sie sprechen immer direkt mit mir, vom ersten Entwurf bis zur Betreuung.",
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
            "Alles aus „Eine Seite“",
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
            "Alles aus „Mehrere Seiten“",
            "Zum Beispiel Rechner oder Suche",
            "Oder eine Anbindung an Ihre Software",
          ],
        },
        {
          title: "Betreuung",
          from: "ab",
          price: "49\u00a0€",
          unit: "im Monat",
          desc: "Hosting, Updates und bis zu 30 Minuten Änderungen im Monat. Freiwillig: Die ersten drei Monate sind kostenlos, danach können Sie monatlich kündigen.",
        },
      ],
      cta: "Festpreis anfragen",
    },
    steps: {
      heading: "So läuft es ab",
      items: [
        {
          title: "Kostenloses Gespräch",
          text: "15 Minuten am Telefon oder per Video. Sie erzählen mir, was Sie brauchen.",
        },
        {
          title: "Angebot zum Festpreis",
          text: "Preis und Termin bekommen Sie schriftlich. Ich fange erst an, wenn Sie zusagen.",
        },
        {
          title: "Entwurf und Start",
          text: "Sie sehen den Entwurf und sagen, was anders soll. Zwei Korrekturrunden sind enthalten, dann geht die Website online.",
        },
      ],
    },
    faq: {
      heading: "Häufige Fragen",
      items: [
        {
          q: "Was brauchen Sie von mir?",
          a: "Was Sie schon haben, zum Beispiel Fotos, Preisliste oder Prospekt. Bei den Texten helfe ich.",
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
          a: "Die Internetadresse (Domain) und der Speicherplatz (Hosting). In der Betreuung ist beides enthalten. Ohne Betreuung richte ich beides auf Ihren Namen ein, und Sie zahlen direkt an den Anbieter. Die Beträge stehen vorher im Angebot.",
        },
        {
          q: "Kann ich Inhalte selbst ändern?",
          a: "Ja. Auf Wunsch bekommen Sie einen eigenen Verwaltungsbereich (CMS), in dem Sie Texte, Bilder und Preise selbst ändern. Sonst schicken Sie mir die Änderung.",
        },
        {
          q: "Wem gehört die Website?",
          a: "Ihnen. Sie dürfen sie dauerhaft nutzen und ändern. Die Domain läuft auf Ihren Namen, und auf Wunsch bekommen Sie den Code.",
        },
        {
          q: "Arbeiten Sie nur in der Region?",
          a: "Nein. Im Raum Reutlingen, Tübingen, Stuttgart und Heidelberg komme ich gern vorbei. Mit allen anderen spreche ich per Video.",
        },
      ],
    },
    contact: {
      heading: "Erzählen Sie mir von Ihrem Betrieb.",
      lede: "Ein paar Sätze reichen. Ich melde mich montags bis freitags innerhalb von 24\u00a0Stunden.",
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
        "Ich melde mich montags bis freitags innerhalb von 24\u00a0Stunden. Möchten Sie gleich einen Termin?",
      error:
        "Ihre Anfrage wurde nicht gesendet. Versuchen Sie es noch einmal, oder schreiben Sie mir an",
      noScript:
        "Ohne JavaScript bekommen Sie die Bestätigung auf einer eigenen Seite.",
      tooMany: "Das waren zu viele Versuche. Schreiben Sie mir bitte an",
      course: "Kurs",
      courseOpen: "Noch offen",
      back: "Zurück zur Seite",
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
      "Reply within 24\u00a0hours (Mon–Fri)",
      "The first call is free",
      "A fixed price before you commit",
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
      heading: "An example: ImmoKäpsele",
      lede: "An estate agency in Nürtingen with five people. I rebuilt their website in 2024 and have looked after it since.",
      points: [
        {
          title: "Listings arrive automatically",
          text: "The website takes them from the agency's software every day. The office doesn't have to enter anything twice.",
        },
        {
          title: "Requests arrive with the details",
          text: "Owners get an estimate for their house in five steps. The office receives all the details with the request.",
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
      heading: "What should your website do?",
      lede: "You tell me what you need. We leave out the rest.",
      items: [
        {
          icon: "calendar",
          title: "Online booking",
          text: "Customers book a free slot themselves, in the evening and at weekends too.",
        },
        {
          icon: "calculator",
          title: "Price calculator",
          text: "Customers see a rough price right away, and you get the request with all the details.",
        },
        {
          icon: "sync",
          title: "Connected to your software",
          text: "Products, prices or dates appear on the website automatically.",
        },
        {
          icon: "hire",
          title: "Job applications",
          text: "Open positions with a short application that is quick to fill in on a phone.",
        },
        {
          icon: "edit",
          title: "Edit it yourself",
          text: "You change text, pictures and prices without any coding.",
        },
        {
          icon: "search",
          title: "Found on Google",
          text: "Fast and cleanly built, so Google and ChatGPT can read your site well.",
        },
      ],
    },
    speed: {
      heading: "How fast this page was for you",
      text: "Measured in your browser. Your website should load just as fast. The measurement stays on your device.",
      unit: "s",
      label: "Loading time of this page",
    },
    local: {
      heading: "30% off for the first five small businesses",
      text: "I want to help small businesses grow with a good website. You save money, and I can show the result as a reference. We both get something out of it.",
      figure: "−30%",
      figureLabel:
        "off the fixed price. One page then starts at €700 instead of €1,000, plus VAT.",
      conditions: [
        {
          title: "Up to 10 employees",
          text: "It doesn't matter where your business is.",
        },
        {
          title: "Your website as a reference",
          text: "I can show it on my own site once it is live.",
        },
        {
          title: "Five places",
          text: "I'll tell you in my first reply whether one is left.",
        },
      ],
      cta: "Ask with the discount",
      message: "I'm interested in a website with the small business discount. ",
    },
    experience:
      "I'm Johannes Mändle. I grew up near Nürtingen, live near Heidelberg and have been building websites and software since 2019. You always talk directly to me, from the first draft to support.",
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
            "Everything in “One page”",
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
            "Everything in “Several pages”",
            "For example a calculator or a search",
            "Or a connection to your software",
          ],
        },
        {
          title: "Hosting and support",
          from: "from",
          price: "€49",
          unit: "a month",
          desc: "Hosting, updates and up to 30 minutes of changes a month. Optional: the first three months are free, then you can cancel any month.",
        },
      ],
      cta: "Ask for a fixed price",
    },
    steps: {
      heading: "How it works",
      items: [
        {
          title: "A free call",
          text: "15 minutes by phone or video. You tell me what you need.",
        },
        {
          title: "A fixed-price quote",
          text: "You get the price and the date in writing. I only start once you say yes.",
        },
        {
          title: "Draft and launch",
          text: "You see the draft and tell me what to change. Two rounds of changes are included, then the website goes live.",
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
          a: "The web address (domain) and the web space (hosting). Hosting and support includes both. Without it I set both up in your name, and you pay the provider directly. The amounts are in the quote.",
        },
        {
          q: "Can I change content myself?",
          a: "Yes. If you want one, you get an admin area (CMS) where you change text, pictures and prices yourself. Otherwise you send me the change.",
        },
        {
          q: "Who owns the website?",
          a: "You do. You can use and change it for good. The domain is registered in your name, and you get the code if you ask for it.",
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
      back: "Back to the page",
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
