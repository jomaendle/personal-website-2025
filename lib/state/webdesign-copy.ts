import type { Lang } from "@/lib/state/business-copy";

/**
 * Bilingual copy for /webdesign: websites from first draft to hosting.
 *
 * Kept apart from `business-copy.ts` on purpose. /business sells contract
 * engineering to engineering leads; this page speaks to an owner who needs a
 * website and no technical vocabulary. Like /business it is unlisted: search
 * engines and direct links reach it, the site navigation does not.
 */

/** Values `/api/inquiry` accepts; anything else is dropped there. */
export const PROJECT_TYPES = ["new", "redesign", "app", "unsure"] as const;
type ProjectType = (typeof PROJECT_TYPES)[number];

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
  facts: string[];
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
  hero: { heading: string; lede: string; cta: string; note: string };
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
  experience: {
    text: string;
    jobs: { company: string; role: string; period: string }[];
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
    website: string;
    websitePlaceholder: string;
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
    switchLabel: "Switch to English",
    meta: {
      title: "Webdesign aus Leimen bei Heidelberg",
      description:
        "Ich gestalte, programmiere und betreue Websites für Betriebe. Probieren Sie aus, wie Ihre aussehen könnte.",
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
      lede: "Ich heiße Johannes Mändle. Ich gestalte Ihre Website, programmiere sie und kümmere mich darum, wenn sie online ist.",
      cta: "Projekt anfragen",
      note: "Ich antworte innerhalb von 24 Stunden.",
    },
    preview: {
      label: "Wie heißt Ihr Betrieb?",
      placeholder: "Name eingeben",
      group: "Branche wählen",
      request: "So etwas für {name} anfragen",
      requestBlank: "So etwas anfragen",
      hint: "Drei Beispiele zum Ausprobieren. Ihr Entwurf entsteht nach einem Gespräch, mit Ihren Inhalten.",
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
      heading: "Wenn die alte Website nicht mehr zum Betrieb passt",
      lede: "Ich übernehme, was stimmt, und gestalte den Rest neu. Ihre Gäste und Kunden finden danach sofort, was sie suchen.",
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
          text: "Die Website eines Immobilienmaklers in Nürtingen, komplett neu entwickelt. Eigentümer schätzen dort den Wert ihrer Immobilie, Käufer finden aktuelle Angebote.",
          facts: [
            "Neue Objekte kommen jeden Tag automatisch aus dem Maklersystem.",
            "Der Wertrechner schickt Anfragen direkt ins Büro.",
            "Über 95 von 100 Punkten im Google-Test für Ladezeit und Technik.",
          ],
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
          text: "Eine Jobsuche für Europa. Wer seinen Lebenslauf hochlädt, sieht passende Stellen und den Grund, warum sie passen.",
          facts: [
            "Idee, Design und Entwicklung sind von mir.",
            "Die Seite gibt es auf Deutsch und Englisch.",
            "Website und Web-App teilen sich ein Design.",
          ],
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
        desc: "Wir klären, wer Ihre Seite besucht und was diese Leute dort tun sollen. Dann sehen Sie einen Entwurf für Handy und Computer, mit Ihren echten Inhalten.",
      },
      build: {
        title: "Umsetzung",
        desc: "Ich programmiere die Seite selbst, auch Formulare und Buchungen. Sie lädt schnell, und was jemand dort einträgt, landet direkt bei Ihnen.",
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
        desc: "Ich stelle die Seite online und halte sie aktuell. Ändert sich bei Ihnen etwas, reicht eine E-Mail.",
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
    experience: {
      text: "Hauptberuflich bin ich Principal Solution Architect bei E.ON. Davor habe ich bei drei Softwarefirmen Oberflächen entwickelt, die jeden Tag benutzt werden. So arbeite ich auch an einer kleinen Website.",
      jobs: [
        {
          company: "E.ON Digital Technology",
          role: "Principal Solution Architect",
          period: "2024 – heute",
        },
        {
          company: "Memberspot",
          role: "Frontend Engineer, später freiberuflich",
          period: "2023 – 2025",
        },
        {
          company: "StudySmarter",
          role: "Frontend Engineer",
          period: "2021 – 2023",
        },
        {
          company: "Micro Focus",
          role: "Frontend Engineer",
          period: "2019 – 2021",
        },
      ],
    },
    prices: {
      heading: "Was es kostet",
      cta: "Festpreis anfragen",
      lede: "Sie bekommen vor dem Start einen Festpreis, schriftlich.",
      items: [
        {
          title: "Kompakte Website",
          from: "ab",
          price: "500\u00a0€",
          unit: "einmalig",
          desc: "Eine Seite mit Angebot, Öffnungszeiten, Anfahrt und Kontakt. Hosting und Updates sind im ersten Jahr dabei.",
        },
        {
          title: "Größere Website",
          from: "nach einem Gespräch",
          price: "Festpreis",
          unit: "einmalig",
          desc: "Mehrere Seiten, Buchung, Shop oder Anbindung an Ihre Systeme.",
        },
        {
          title: "Betreuung",
          from: "ab",
          price: "15\u00a0€",
          unit: "im Monat",
          desc: "Hosting, Internetadresse und Updates. Für 50\u00a0€ im Monat übernehme ich auch Ihre Änderungen, bis zu einer Stunde im Monat.",
        },
      ],
    },
    faq: {
      heading: "Häufige Fragen",
      items: [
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
      ],
    },
    contact: {
      heading: "Erzählen Sie mir von Ihrem Betrieb.",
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
        app: "Shop oder Web-App",
        unsure: "Weiß ich noch nicht",
      },
      name: "Ihr Name",
      email: "Ihre E-Mail-Adresse",
      company: "Ihr Betrieb",
      website: "Jetzige Website",
      websitePlaceholder: "ihr-betrieb.de",
      message: "Ihr Projekt",
      messagePlaceholder:
        "Was macht Ihr Betrieb, und was soll die Website können?",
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
    switchLabel: "Zu Deutsch wechseln",
    meta: {
      title: "Web design for businesses",
      description:
        "I design, build and look after websites for businesses. Try out what yours could look like.",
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
      lede: "I'm Johannes Mändle. I design your website, write the code and look after it once it's online.",
      cta: "Request a project",
      note: "I reply within 24 hours.",
    },
    preview: {
      label: "What's your business called?",
      placeholder: "Enter a name",
      group: "Choose a trade",
      request: "Request one like this for {name}",
      requestBlank: "Request one like this",
      hint: "Three samples to play with. Your draft comes after we talk, with your content.",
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
      heading: "When the old website no longer fits the business",
      lede: "I keep what works and redesign the rest. Your guests and customers then find what they came for right away.",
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
          text: "A real estate agent's website in Nürtingen, rebuilt from scratch. Owners estimate what their property is worth, buyers find current listings.",
          facts: [
            "New listings arrive from the agency's system every day.",
            "The valuation calculator sends leads straight to the office.",
            "Above 95 out of 100 in Google's test for speed and quality.",
          ],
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
          text: "Job search for Europe. Upload your CV and see the jobs that fit, with the reason why.",
          facts: [
            "Idea, design and development are mine.",
            "The site runs in German and English.",
            "Website and web app share one design.",
          ],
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
        desc: "We work out who visits your site and what they should do there. Then you see a draft for phone and desktop, with your real content.",
      },
      build: {
        title: "Development",
        desc: "I write the code myself, including forms and booking. Whatever someone enters there comes straight to you.",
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
        desc: "I put the site online and keep it current. When something changes on your side, one email is enough.",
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
    experience: {
      text: "My day job is Principal Solution Architect at E.ON. Before that I built interfaces at three software companies, the kind people use every day. I work on a small website the same way.",
      jobs: [
        {
          company: "E.ON Digital Technology",
          role: "Principal Solution Architect",
          period: "2024 – present",
        },
        {
          company: "Memberspot",
          role: "Frontend engineer, later freelance",
          period: "2023 – 2025",
        },
        {
          company: "StudySmarter",
          role: "Frontend engineer",
          period: "2021 – 2023",
        },
        {
          company: "Micro Focus",
          role: "Frontend engineer",
          period: "2019 – 2021",
        },
      ],
    },
    prices: {
      heading: "What it costs",
      cta: "Ask for a fixed price",
      lede: "You get a fixed price in writing before we start.",
      items: [
        {
          title: "Compact website",
          from: "from",
          price: "€500",
          unit: "one-off",
          desc: "One page with your offer, opening hours, directions and contact. Hosting and updates are included for the first year.",
        },
        {
          title: "Larger website",
          from: "after a call",
          price: "Fixed price",
          unit: "one-off",
          desc: "Several pages, booking, a shop or a connection to your systems.",
        },
        {
          title: "Care",
          from: "from",
          price: "€15",
          unit: "a month",
          desc: "Hosting, domain and updates. For €50 a month I also make your changes, up to one hour a month.",
        },
      ],
    },
    faq: {
      heading: "Common questions",
      items: [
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
      ],
    },
    contact: {
      heading: "Tell me about your business.",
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
        app: "Shop or web app",
        unsure: "Not sure yet",
      },
      name: "Your name",
      email: "Your email address",
      company: "Your business",
      website: "Current website",
      websitePlaceholder: "your-business.com",
      message: "Your project",
      messagePlaceholder:
        "What does your business do, and what should the website do?",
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
