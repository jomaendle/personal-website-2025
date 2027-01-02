import type { IconName } from "@/components/webdesign/icon";
import type { Lang } from "@/lib/state/business-copy";

/**
 * Bilingual copy for /ki-schulung: AI workshops and coaching for teams.
 *
 * Its reader leads a team or a company and has colleagues who tried ChatGPT
 * once. My employer is not named on the offer pages: the figures say
 * "a large company", and the course material is my own.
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
      id: string;
      name: string;
      text: string;
      cta: string;
      days: { name: string; items: string[] }[];
      result: string;
    };
    items: {
      id: string;
      icon: IconName;
      name: string;
      length: string;
      text: string;
    }[];
    cta: string;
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
    /** `{n}` is the number of people, `{max}` the largest group. */
    people: string;
    upTo: string;
    cta: string;
    message: string;
    /** The first format whose `max` fits the group applies. */
    formats: { max: number; title: string; text: string }[];
  };
  steps: { heading: string; items: { title: string; text: string }[] };
  trainer: {
    heading: string;
    text: string;
    /** What he has done at scale. The employer stays unnamed on purpose. */
    facts: { figure: string; title: string; text: string }[];
    items: {
      title: string;
      text: string;
      link?: { href: string; label: string };
    }[];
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
      title: "KI-Schulung für Unternehmen: Claude Code, Copilot",
      description:
        "AI Engineering Bootcamp und Kurse zu Claude Code, GitHub Copilot und Codex. Für 3 bis 30 Personen, vor Ort bei Heidelberg oder per Video.",
    },
    nav: { cta: "Unverbindlich anfragen", ctaShort: "Anfragen" },
    hero: {
      heading: "Ihr Team lernt, mit KI zu arbeiten.",
      lede: "KI-Schulungen für Entwicklung und Büro, für 3 bis 30 Personen. Geübt wird an Ihren eigenen Aufgaben, vor Ort oder per Video.",
      cta: "Unverbindlich anfragen",
      second: "Kurse ansehen",
    },
    exercise: {
      caption:
        "Beispiel: drei Übungen mit ausgedachten Aufgaben. Wählen Sie einen Bereich.",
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
        id: "bootcamp",
        name: "AI Engineering Bootcamp",
        text: "Zwei Tage für Entwicklungsteams. Ihr Team lernt, KI-Agenten ganze Aufgaben zu geben und die Ergebnisse gründlich zu prüfen. Fast alles passiert am eigenen Rechner.",
        cta: "Bootcamp anfragen",
        days: [
          {
            name: "Tag 1",
            items: [
              "Dem Agenten das Projekt erklären",
              "Erst planen, dann bauen lassen",
              "Ergebnisse mit Tests absichern",
              "Wiederkehrende Abläufe als Skills festhalten",
            ],
          },
          {
            name: "Tag 2",
            items: [
              "Agenten mit Ihren Systemen verbinden (MCP)",
              "Mehrere Agenten parallel einsetzen",
              "Zugriffe, Sicherheit und Kosten regeln",
              "Eine eigene Aufgabe vom Ticket bis zum Merge",
            ],
          },
        ],
        result:
          "Am Ende hat jeder eine eigene Aufgabe gelöst, und das Team hat gemeinsame Regeln.",
      },
      items: [
        {
          id: "claude-code",
          icon: "terminal",
          name: "Claude Code für Unternehmen",
          length: "1 Tag",
          text: "Projektregeln in CLAUDE.md, Skills, Hooks und Freigaben, die für das ganze Team gelten.",
        },
        {
          id: "github-copilot",
          icon: "brackets",
          name: "GitHub Copilot für Unternehmen",
          length: "1 Tag",
          text: "Copilot im Editor, im Terminal und als Agent in der Cloud. Dazu Richtlinien und Kosten für Admins.",
        },
        {
          id: "codex",
          icon: "lanes",
          name: "Codex für Unternehmen",
          length: "1 Tag",
          text: "Codex in der App, im Terminal und in der Cloud. Aufgaben parallel abgeben und die Änderungen prüfen.",
        },
        {
          id: "buero",
          icon: "document",
          name: "KI im Büroalltag",
          length: "½ oder 1 Tag",
          text: "Für alle, die nicht programmieren. Mit ChatGPT, Claude oder Microsoft Copilot.",
        },
      ],
      cta: "Anfragen",
      note: "Claude Code, GitHub Copilot und Codex sind Produkte von Anthropic, GitHub und OpenAI. Ich schule unabhängig und nicht in deren Auftrag.",
    },
    topics: {
      heading: "Was Ihr Team lernt",
      text: "Wir suchen vorher gemeinsam aus, was zu Ihrer Arbeit passt. Am Ende hat jeder eine Vorlage für eine eigene Aufgabe.",
      label: "Team wählen",
      groups: [
        {
          name: "Büro",
          items: [
            "Anweisungen schreiben, die brauchbare Antworten bringen",
            "Protokolle, Angebote und Mails vorbereiten lassen",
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
      upTo: "Bis {max} Personen",
      cta: "Für {n} Personen anfragen",
      message: "Wir sind {n} Personen. ",
      formats: [
        {
          max: 8,
          title: "Coaching am eigenen Projekt",
          text: "Wir arbeiten zusammen an Ihren Aufgaben. Ich sehe jedem über die Schulter.",
        },
        {
          max: 15,
          title: "Üben am eigenen Rechner",
          text: "Kurze Erklärung, dann üben alle selbst. Ich gehe herum und helfe.",
        },
        {
          max: 30,
          title: "Üben in kleinen Gruppen",
          text: "Je drei bis fünf Personen lösen eine Aufgabe und zeigen sie den anderen.",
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
          title: "Ich bereite den Kurs vor",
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
      text: "Ich bin Johannes Mändle, Softwareentwickler seit 2019. Ich bringe Entwicklungsteams bei, mit KI zu arbeiten, und tue es selbst jeden Tag.",
      facts: [
        {
          figure: "2 × 30",
          title: "Leute in zwei Bootcamps",
          text: "AI Engineering mit Claude Code, für Entwickler in einem großen Unternehmen.",
        },
        {
          figure: "Hunderte",
          title: "Zuhörer bei Vorträgen",
          text: "Über AI Engineering und Vibe Coding, auch auf meinem Meetup WebDev meets AI in Heidelberg.",
        },
        {
          figure: "Tausende",
          title: "Installationen",
          text: "So oft wurde die interne KI-Bibliothek installiert, die ich für Entwicklungsteams in einem Konzern gebaut habe. Sie hat Hunderte Nutzer.",
        },
      ],
      items: [
        {
          title: "Zum Reinlesen",
          text: "Mein Einstieg in Claude Code, frei zugänglich und auf Englisch. So erkläre ich auch im Kurs.",
          link: {
            href: "/blog/claude-code-essentials-foundations",
            label: "Claude Code Essentials lesen",
          },
        },
        {
          title: "Eigene Unterlagen",
          text: "Kurse, Übungen und Beispiele habe ich selbst mit Claude entwickelt. Inhalte anderer Firmen kommen nicht darin vor.",
        },
        {
          title: "Hochschule Bremen",
          text: "Ich bin dort Dozent.",
        },
      ],
    },
    prices: {
      heading: "Was es kostet",
      lede: "Der Preis gilt für die ganze Gruppe und steht vorher fest. Mein Angebot richtet sich an Unternehmen und Selbstständige. Alle\u00a0Preise\u00a0zzgl.\u00a0MwSt.",
      items: [
        {
          title: "Kurs, halber Tag",
          from: "ab",
          price: "1.500\u00a0€",
          unit: "",
          desc: "Zum Beispiel KI im Büroalltag. Für ganze Tage, das Bootcamp und Coaching nenne ich Ihnen vorher einen eigenen Festpreis.",
        },
      ],
      cta: "Festpreis anfragen",
    },
    faq: {
      heading: "Häufige Fragen",
      items: [
        {
          q: "Brauchen wir Vorkenntnisse?",
          a: "Für KI im Büroalltag nicht. Für das Bootcamp und die Kurse zu Claude Code, Copilot und Codex sollten Sie programmieren können. Ich frage vorher, wer was schon nutzt.",
        },
        {
          q: "Was müssen wir vorbereiten?",
          a: "Jeder braucht einen Rechner und einen Zugang zum Werkzeug. Was sonst nötig ist, sage ich Ihnen rechtzeitig vorher.",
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
          q: "Kommen Sie für die Schulung zu uns?",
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
      lede: "Ein paar Sätze reichen. Ich melde mich werktags innerhalb von 24\u00a0Stunden.",
      placeholder: "Wie viele sind Sie, und was soll Ihr Team können?",
    },
  },
  en: {
    path: "/ki-schulung/en",
    locale: "en_US",
    switchTo: "DE",
    switchHref: "/ki-schulung",
    switchLabel: "DE, zur deutschen Version",
    meta: {
      title: "AI training for teams and companies",
      description:
        "AI Engineering Bootcamp and courses on Claude Code, GitHub Copilot and Codex. For 3 to 30 people, on site near Heidelberg or by video.",
    },
    nav: { cta: "Request a free quote", ctaShort: "Free quote" },
    hero: {
      heading: "Your team learns to work with AI.",
      lede: "AI training for engineering and office teams of 3 to 30. You practise on your own work, on site or by video.",
      cta: "Request a free quote",
      second: "See courses",
    },
    exercise: {
      caption: "Example: three exercises with invented tasks. Choose an area.",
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
        id: "bootcamp",
        name: "AI Engineering Bootcamp",
        text: "Two days for engineering teams. Your team learns to hand whole tasks to AI agents and to check the results thoroughly. Nearly everything happens on their own laptops.",
        cta: "Ask about the bootcamp",
        days: [
          {
            name: "Day 1",
            items: [
              "Explaining the project to the agent",
              "Planning first, then building",
              "Covering results with tests",
              "Turning recurring work into skills",
            ],
          },
          {
            name: "Day 2",
            items: [
              "Connecting agents to your systems (MCP)",
              "Running several agents in parallel",
              "Setting rules for access, security and cost",
              "One task of your own, from ticket to merge",
            ],
          },
        ],
        result:
          "By the end everyone has solved a task of their own, and the team has shared rules.",
      },
      items: [
        {
          id: "claude-code",
          icon: "terminal",
          name: "Claude Code for organizations",
          length: "1 day",
          text: "Project rules in CLAUDE.md, skills, hooks and approvals that apply to the whole team.",
        },
        {
          id: "github-copilot",
          icon: "brackets",
          name: "GitHub Copilot for organizations",
          length: "1 day",
          text: "Copilot in the editor, in the terminal and as an agent in the cloud. Plus policies and cost for admins.",
        },
        {
          id: "codex",
          icon: "lanes",
          name: "Codex for organizations",
          length: "1 day",
          text: "Codex in the app, in the terminal and in the cloud. Handing over tasks in parallel and reviewing the changes.",
        },
        {
          id: "buero",
          icon: "document",
          name: "AI for office work",
          length: "½ or 1 day",
          text: "For everyone who doesn't code. With ChatGPT, Claude or Microsoft Copilot.",
        },
      ],
      cta: "Ask about this",
      note: "Claude Code, GitHub Copilot and Codex are products of Anthropic, GitHub and OpenAI. I teach independently and not on their behalf.",
    },
    topics: {
      heading: "What your team learns",
      text: "Beforehand we choose together what fits your work. By the end everyone has a template for a task of their own.",
      label: "Choose a team",
      groups: [
        {
          name: "Office",
          items: [
            "Writing instructions that get usable answers",
            "Drafting minutes, quotes and emails with AI",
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
      text: "How many of you are there?",
      slider: "Number of people",
      people: "{n} people",
      upTo: "Up to {max} people",
      cta: "Ask for {n} people",
      message: "We are {n} people. ",
      formats: [
        {
          max: 8,
          title: "Coaching on your own project",
          text: "We work on your tasks together. I look over everyone's shoulder.",
        },
        {
          max: 15,
          title: "Practice on your own laptop",
          text: "A short explanation, then everyone practises. I walk around and help.",
        },
        {
          max: 30,
          title: "Practice in small groups",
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
          title: "I prepare the course",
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
      text: "I'm Johannes Mändle, a software developer since 2019. I teach development teams to work with AI, and do it myself every day.",
      facts: [
        {
          figure: "2 × 30",
          title: "people in two bootcamps",
          text: "AI engineering with Claude Code, for developers at a large company.",
        },
        {
          figure: "Hundreds",
          title: "of people at my talks",
          text: "On AI engineering and vibe coding, also at my meetup WebDev meets AI in Heidelberg.",
        },
        {
          figure: "Thousands",
          title: "of installs",
          text: "That's how often the internal AI library I built for development teams at a large corporation has been installed. It has hundreds of users.",
        },
      ],
      items: [
        {
          title: "Read a sample",
          text: "My introduction to Claude Code, free to read. I explain things the same way in the course.",
          link: {
            href: "/blog/claude-code-essentials-foundations",
            label: "Read Claude Code Essentials",
          },
        },
        {
          title: "My own material",
          text: "I developed the courses, exercises and examples myself with Claude. They contain nothing from other companies.",
        },
        {
          title: "Hochschule Bremen",
          text: "I'm a lecturer at this university in Bremen.",
        },
      ],
    },
    prices: {
      heading: "What it costs",
      lede: "The price covers the whole group and is fixed beforehand. I work for businesses and the self-employed. All prices plus VAT.",
      items: [
        {
          title: "Course, half a day",
          from: "from",
          price: "€1,500",
          unit: "",
          desc: "For example AI for office work. For full days, the bootcamp and coaching I give you a separate fixed price beforehand.",
        },
      ],
      cta: "Ask for a fixed price",
    },
    faq: {
      heading: "Common questions",
      items: [
        {
          q: "Do we need any experience?",
          a: "Not for the office course. For the bootcamp and the courses on Claude Code, Copilot and Codex you should be able to code. I ask beforehand who already uses what.",
        },
        {
          q: "What do we need to prepare?",
          a: "Everyone needs a laptop and access to the tool. I tell you in good time what else is needed.",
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
          q: "Do you come to us for the training?",
          a: "Yes, in the Rhine-Neckar region. Further away by arrangement, or we do it by video.",
        },
        {
          q: "There are more than 30 of us. Does that work?",
          a: "Yes, in several groups. That way everyone gets to practise.",
        },
      ],
    },
    contact: {
      heading: "Tell me about your team.",
      lede: "A few sentences are enough. I reply within 24\u00a0hours on working days.",
      placeholder:
        "How many of you are there, and what should your team be able to do?",
    },
  },
};
