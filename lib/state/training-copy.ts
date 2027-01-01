import type { Lang } from "@/lib/state/business-copy";

/**
 * Bilingual copy for /ki-schulung: AI workshops and coaching for teams.
 *
 * Its reader leads a team or a company and has colleagues who tried ChatGPT
 * once. My employer is not named on the offer pages, so the bootcamps are
 * mentioned without saying who they were for.
 */
export interface TrainingCopy {
  path: string;
  locale: string;
  switchTo: string;
  switchHref: string;
  switchLabel: string;
  meta: { title: string; description: string };
  nav: { cta: string; ctaShort: string };
  hero: { heading: string; lede: string; cta: string; second: string };
  /** One exercise per kind of work, to flip through. */
  exercise: {
    caption: string;
    label: string;
    before: string;
    prompt: string;
    after: string;
    items: {
      name: string;
      before: string;
      prompt: string;
      after: string[];
    }[];
  };
  courses: {
    heading: string;
    lede: string;
    flagship: {
      name: string;
      text: string;
      cta: string;
      days: { name: string; items: string[] }[];
      result: string;
    };
    items: { name: string; length: string; text: string }[];
    cta: string;
    /** `{course}` is the course someone asks for; it starts their message. */
    message: string;
    note: string;
  };
  topics: {
    heading: string;
    text: string;
    label: string;
    groups: { name: string; items: string[] }[];
  };
  size: {
    heading: string;
    text: string;
    slider: string;
    /** `{n}` is the number of people. */
    people: string;
    /** The first format whose `max` fits the group applies. */
    formats: { max: number; title: string; text: string }[];
  };
  steps: { heading: string; items: { title: string; text: string }[] };
  trainer: {
    heading: string;
    text: string;
    items: { title: string; text: string }[];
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
  contact: { heading: string; lede: string; placeholder: string };
}

export const TRAINING_COPY: Record<Lang, TrainingCopy> = {
  de: {
    path: "/ki-schulung",
    locale: "de_DE",
    switchTo: "EN",
    switchHref: "/ki-schulung/en",
    switchLabel: "EN, switch to English",
    meta: {
      title: "KI-Schulung für Teams und Unternehmen",
      description:
        "AI Engineering Bootcamp und Kurse zu Claude Code, GitHub Copilot und Codex. Für 3 bis 30 Personen, vor Ort bei Heidelberg oder per Video.",
    },
    nav: { cta: "Unverbindlich anfragen", ctaShort: "Anfragen" },
    hero: {
      heading: "Ihr Team lernt, mit KI zu arbeiten.",
      lede: "Workshops und Coaching für 3 bis 30 Personen. Geübt wird an Ihren eigenen Aufgaben, vor Ort oder per Video.",
      cta: "Unverbindlich anfragen",
      second: "Kurse ansehen",
    },
    exercise: {
      caption: "Beispiel: drei Übungen mit ausgedachten Aufgaben",
      label: "Übung wählen",
      before: "Die Aufgabe",
      prompt: "Die Anweisung",
      after: "Das Ergebnis",
      items: [
        {
          name: "Büro",
          before: "Notizen aus einer Stunde Besprechung, ungeordnet.",
          prompt:
            "Schreibe ein Protokoll. Nenne zuerst die Beschlüsse, dann wer was bis wann erledigt. Markiere, was unklar geblieben ist.",
          after: [
            "3 Beschlüsse",
            "5 Aufgaben mit Name und Datum",
            "1 offene Frage zum Budget",
          ],
        },
        {
          name: "Vertrieb",
          before: "Eine lange Kundenmail mit sechs Fragen.",
          prompt:
            "Beantworte jede Frage aus unserer Preisliste. Was dort nicht steht, lässt du offen und sagst es mir.",
          after: [
            "4 Fragen beantwortet, mit Fundstelle",
            "2 Fragen offen, für Sie markiert",
            "Antwort in Ihrem Ton",
          ],
        },
        {
          name: "Entwicklung",
          before: "Ein Fehler, der nur manchmal auftritt.",
          prompt:
            "Schreibe zuerst einen Test, der den Fehler zeigt. Behebe ihn danach und erkläre die Ursache in drei Sätzen.",
          after: [
            "Test schlägt fehl, dann läuft er durch",
            "Ursache: doppelte Anfrage",
            "Änderung in 2 Dateien",
          ],
        },
      ],
    },
    courses: {
      heading: "Die Kurse",
      lede: "Jeder Kurs wird auf Ihr Team zugeschnitten, auf Deutsch oder Englisch.",
      flagship: {
        name: "AI Engineering Bootcamp",
        text: "Zwei Tage für Entwicklungsteams. Sie lernen, KI-Agenten ganze Aufgaben zu geben und die Ergebnisse sicher zu prüfen. Fast alles passiert am eigenen Rechner.",
        cta: "Bootcamp anfragen",
        days: [
          {
            name: "Tag 1",
            items: [
              "Dem Agenten das Projekt erklären",
              "Erst planen, dann bauen lassen",
              "Ergebnisse mit Tests absichern",
              "Eigene Befehle und Skills schreiben",
            ],
          },
          {
            name: "Tag 2",
            items: [
              "Mehrere Agenten gleichzeitig einsetzen",
              "Code-Reviews mit KI vorbereiten",
              "Zugriffe, Freigaben und Kosten regeln",
              "Ein eigenes Projekt von Anfang bis Ende",
            ],
          },
        ],
        result:
          "Danach hat jeder ein fertiges Setup und das Team gemeinsame Regeln.",
      },
      items: [
        {
          name: "Claude Code für Unternehmen",
          length: "1 Tag",
          text: "Einrichtung, Projektregeln, Skills und Freigaben für das ganze Team.",
        },
        {
          name: "GitHub Copilot für Unternehmen",
          length: "1 Tag",
          text: "Vom Vorschlag im Editor bis zum Agenten, der eine Aufgabe übernimmt.",
        },
        {
          name: "Codex für Unternehmen",
          length: "1 Tag",
          text: "Aufgaben abgeben, Ergebnisse prüfen und in den eigenen Ablauf einbauen.",
        },
        {
          name: "KI im Büroalltag",
          length: "½ oder 1 Tag",
          text: "Für alle, die nicht programmieren. Mit ChatGPT, Claude oder Microsoft Copilot.",
        },
      ],
      cta: "Anfragen",
      message: "Ich interessiere mich für: {course}. ",
      note: "Die Produktnamen gehören den jeweiligen Anbietern. Ich schule unabhängig von ihnen.",
    },
    topics: {
      heading: "Was Ihr Team lernt",
      text: "Wir suchen vorher gemeinsam aus, was zu Ihrer Arbeit passt. Am Ende hat jeder etwas, das am nächsten Tag weiterläuft.",
      label: "Team wählen",
      groups: [
        {
          name: "Büro",
          items: [
            "Anweisungen schreiben, die brauchbare Antworten bringen",
            "Protokolle, Angebote und E\u2011Mails vorbereiten lassen",
            "Ergebnisse prüfen und Fehler erkennen",
            "Vorlagen bauen, die das ganze Team nutzt",
          ],
        },
        {
          name: "Entwicklung",
          items: [
            "Mit Claude Code, Copilot oder ähnlichen Werkzeugen arbeiten",
            "Regeln für das eigene Projekt festlegen",
            "Tests und Prüfung in den Ablauf einbauen",
            "Entscheiden, was die KI allein machen darf",
          ],
        },
        {
          name: "Leitung",
          items: [
            "Aufgaben finden, bei denen sich KI lohnt",
            "Regeln für Daten und Werkzeuge aufstellen",
            "Kosten und Nutzen einschätzen",
            "Den nächsten Schritt für das Team planen",
          ],
        },
      ],
    },
    size: {
      heading: "Von 3 bis 30 Personen",
      text: "Wie viele sind Sie?",
      slider: "Anzahl der Personen",
      people: "{n} Personen",
      formats: [
        {
          max: 8,
          title: "Coaching am eigenen Projekt",
          text: "Wir arbeiten zusammen an Ihren Aufgaben. Ich sehe jedem über die Schulter.",
        },
        {
          max: 15,
          title: "Workshop am eigenen Rechner",
          text: "Kurze Erklärung, dann üben alle selbst. Ich gehe herum und helfe.",
        },
        {
          max: 30,
          title: "Workshop in kleinen Gruppen",
          text: "Je drei bis fünf Personen lösen eine Aufgabe und zeigen sie den anderen.",
        },
      ],
    },
    steps: {
      heading: "So läuft es ab",
      items: [
        {
          title: "Wir sprechen",
          text: "15 Minuten, am Telefon oder per Video. Das kostet nichts.",
        },
        {
          title: "Ich bereite vor",
          text: "Sie schicken mir typische Aufgaben, daraus mache ich die Übungen.",
        },
        {
          title: "Ihr Team übt",
          text: "Danach bleiben die Unterlagen und Vorlagen bei Ihnen.",
        },
      ],
    },
    trainer: {
      heading: "Wer die Schulung hält",
      text: "Ich bin Johannes Mändle, Softwareentwickler seit 2019. Mit KI baue ich jeden Tag, auch diese Website.",
      items: [
        {
          title: "Bootcamps",
          text: "2026 zwei Claude-Code-Bootcamps über je zwei Tage, mit jeweils rund 30 Entwicklern.",
        },
        {
          title: "Hochschule Bremen",
          text: "Ich unterrichte dort als Dozent.",
        },
        {
          title: "Vorträge",
          text: "Zu Claude Code und KI in der Entwicklung, auch auf meinem Meetup WebDev meets AI in Heidelberg.",
        },
      ],
    },
    prices: {
      heading: "Was es kostet",
      lede: "Der Preis gilt für die ganze Gruppe und steht vorher fest. Alle Preise zzgl. MwSt.",
      items: [
        {
          title: "Halber Tag",
          from: "ab",
          price: "1.500\u00a0€",
          unit: "",
          desc: "Ein Thema, mit Übungen aus Ihrem Alltag.",
        },
        {
          title: "Ganzer Tag",
          from: "ab",
          price: "2.900\u00a0€",
          unit: "",
          desc: "Von den Grundlagen bis zu eigenen Vorlagen.",
        },
        {
          title: "AI Engineering Bootcamp",
          from: "ab",
          price: "5.400\u00a0€",
          unit: "",
          desc: "Zwei Tage, mit Vorbereitung und allen Unterlagen.",
        },
        {
          title: "Begleitung",
          from: "ab",
          price: "4.900\u00a0€",
          unit: "",
          desc: "Ein Workshop und vier Coaching-Termine in den Wochen danach.",
        },
      ],
      cta: "Festpreis anfragen",
    },
    faq: {
      heading: "Häufige Fragen",
      items: [
        {
          q: "Brauchen wir Vorkenntnisse?",
          a: "Nein. Ich frage vorher, wer was schon nutzt, und baue die Übungen danach auf.",
        },
        {
          q: "Mit welchen Werkzeugen arbeiten wir?",
          a: "Mit denen, die Sie haben, zum Beispiel ChatGPT, Claude oder Microsoft Copilot. Wenn Sie noch keines haben, helfe ich bei der Auswahl.",
        },
        {
          q: "Was ist mit unseren Daten?",
          a: "Wir üben ohne echte Kundendaten. Was Ihr Team in welches Werkzeug eingeben darf, klären wir am Anfang.",
        },
        {
          q: "Kommen Sie zu uns?",
          a: "Ja, in der Region Rhein-Neckar. Weiter weg nach Absprache, oder wir machen es per Video.",
        },
        {
          q: "Wir sind mehr als 30. Geht das?",
          a: "Ja, in mehreren Gruppen. So kommen alle zum Üben.",
        },
      ],
    },
    contact: {
      heading: "Erzählen Sie mir von Ihrem Team.",
      lede: "Ein paar Sätze reichen. Ich melde mich innerhalb von 24\u00a0Stunden.",
      placeholder: "Wie viele sind Sie, und was soll Ihr Team können?",
    },
  },
  en: {
    path: "/ki-schulung/en",
    locale: "en_US",
    switchTo: "DE",
    switchHref: "/ki-schulung",
    switchLabel: "DE, zu Deutsch wechseln",
    meta: {
      title: "AI training for teams and companies",
      description:
        "AI Engineering Bootcamp and courses on Claude Code, GitHub Copilot and Codex. For 3 to 30 people, on site near Heidelberg or by video.",
    },
    nav: { cta: "Request a free quote", ctaShort: "Free quote" },
    hero: {
      heading: "Your team learns to work with AI.",
      lede: "Workshops and coaching for 3 to 30 people. You practise on your own work, on site or by video.",
      cta: "Request a free quote",
      second: "See courses",
    },
    exercise: {
      caption: "Example: three exercises with invented tasks",
      label: "Choose an exercise",
      before: "The task",
      prompt: "The instruction",
      after: "The result",
      items: [
        {
          name: "Office",
          before: "Notes from an hour-long meeting, in no order.",
          prompt:
            "Write the minutes. Start with the decisions, then who does what by when. Mark whatever stayed unclear.",
          after: [
            "3 decisions",
            "5 tasks with a name and a date",
            "1 open question about the budget",
          ],
        },
        {
          name: "Sales",
          before: "A long customer email with six questions.",
          prompt:
            "Answer each question from our price list. If something isn't in there, leave it open and tell me.",
          after: [
            "4 questions answered, with the source",
            "2 questions open, marked for you",
            "A reply in your tone",
          ],
        },
        {
          name: "Engineering",
          before: "A bug that only shows up sometimes.",
          prompt:
            "First write a test that shows the bug. Then fix it and explain the cause in three sentences.",
          after: [
            "The test fails, then passes",
            "Cause: a duplicate request",
            "Change in 2 files",
          ],
        },
      ],
    },
    courses: {
      heading: "The courses",
      lede: "Every course is tailored to your team, in German or English.",
      flagship: {
        name: "AI Engineering Bootcamp",
        text: "Two days for engineering teams. You learn to hand whole tasks to AI agents and to check the results safely. Nearly everything happens on your own laptop.",
        cta: "Ask about the bootcamp",
        days: [
          {
            name: "Day 1",
            items: [
              "Explaining the project to the agent",
              "Planning first, then building",
              "Securing results with tests",
              "Writing your own commands and skills",
            ],
          },
          {
            name: "Day 2",
            items: [
              "Running several agents at once",
              "Preparing code reviews with AI",
              "Settling access, approvals and cost",
              "One project of your own, start to finish",
            ],
          },
        ],
        result:
          "Afterwards everyone has a working setup, and the team has shared rules.",
      },
      items: [
        {
          name: "Claude Code for organizations",
          length: "1 day",
          text: "Setup, project rules, skills and approvals for the whole team.",
        },
        {
          name: "GitHub Copilot for organizations",
          length: "1 day",
          text: "From suggestions in the editor to an agent that takes on a task.",
        },
        {
          name: "Codex for organizations",
          length: "1 day",
          text: "Handing over tasks, checking results and fitting them into your workflow.",
        },
        {
          name: "AI for office work",
          length: "½ or 1 day",
          text: "For everyone who doesn't code. With ChatGPT, Claude or Microsoft Copilot.",
        },
      ],
      cta: "Ask",
      message: "I'm interested in: {course}. ",
      note: "The product names belong to their vendors. I teach independently of them.",
    },
    topics: {
      heading: "What your team learns",
      text: "We choose together beforehand what fits your work. In the end everyone has something that keeps running the next day.",
      label: "Choose a team",
      groups: [
        {
          name: "Office",
          items: [
            "Writing instructions that bring usable answers",
            "Having minutes, quotes and emails prepared",
            "Checking results and spotting mistakes",
            "Building templates the whole team uses",
          ],
        },
        {
          name: "Engineering",
          items: [
            "Working with Claude Code, Copilot or similar tools",
            "Setting rules for your own project",
            "Building tests and review into the workflow",
            "Deciding what the AI may do on its own",
          ],
        },
        {
          name: "Management",
          items: [
            "Finding the tasks where AI pays off",
            "Setting rules for data and tools",
            "Judging cost and benefit",
            "Planning the team's next step",
          ],
        },
      ],
    },
    size: {
      heading: "From 3 to 30 people",
      text: "How many are you?",
      slider: "Number of people",
      people: "{n} people",
      formats: [
        {
          max: 8,
          title: "Coaching on your own project",
          text: "We work on your tasks together. I look over everyone's shoulder.",
        },
        {
          max: 15,
          title: "Workshop on your own laptop",
          text: "A short explanation, then everyone practises. I walk around and help.",
        },
        {
          max: 30,
          title: "Workshop in small groups",
          text: "Three to five people solve a task and show it to the others.",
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
          title: "I prepare",
          text: "You send me typical tasks, and I turn them into the exercises.",
        },
        {
          title: "Your team practises",
          text: "You keep the material and the templates afterwards.",
        },
      ],
    },
    trainer: {
      heading: "Who runs the training",
      text: "I'm Johannes Mändle, a software developer since 2019. I build with AI every day, this website included.",
      items: [
        {
          title: "Bootcamps",
          text: "Two Claude Code bootcamps in 2026, two days each, with around 30 developers at a time.",
        },
        {
          title: "Hochschule Bremen",
          text: "I teach at this university as a lecturer.",
        },
        {
          title: "Talks",
          text: "On Claude Code and AI in software development, also at WebDev meets AI, the meetup I organise in Heidelberg.",
        },
      ],
    },
    prices: {
      heading: "What it costs",
      lede: "The price covers the whole group and is fixed beforehand. All prices plus VAT.",
      items: [
        {
          title: "Half a day",
          from: "from",
          price: "€1,500",
          unit: "",
          desc: "One topic, with exercises from your daily work.",
        },
        {
          title: "A full day",
          from: "from",
          price: "€2,900",
          unit: "",
          desc: "From the basics to templates of your own.",
        },
        {
          title: "AI Engineering Bootcamp",
          from: "from",
          price: "€5,400",
          unit: "",
          desc: "Two days, with preparation and all the material.",
        },
        {
          title: "Ongoing coaching",
          from: "from",
          price: "€4,900",
          unit: "",
          desc: "A workshop and four coaching sessions in the weeks after.",
        },
      ],
      cta: "Ask for a fixed price",
    },
    faq: {
      heading: "Common questions",
      items: [
        {
          q: "Do we need any experience?",
          a: "No. I ask beforehand who already uses what, and build the exercises on that.",
        },
        {
          q: "Which tools do we work with?",
          a: "The ones you have, such as ChatGPT, Claude or Microsoft Copilot. If you have none yet, I help you choose.",
        },
        {
          q: "What about our data?",
          a: "We practise without real customer data. At the start we settle what your team may enter into which tool.",
        },
        {
          q: "Do you come to us?",
          a: "Yes, in the Rhine-Neckar region. Further away by arrangement, or we do it by video.",
        },
        {
          q: "We are more than 30. Does that work?",
          a: "Yes, in several groups. That way everyone gets to practise.",
        },
      ],
    },
    contact: {
      heading: "Tell me about your team.",
      lede: "A few sentences are enough. I reply within 24\u00a0hours.",
      placeholder: "How many are you, and what should your team be able to do?",
    },
  },
};
