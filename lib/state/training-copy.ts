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
  /** Tools people look for by name. They stand out in the first lines. */
  tools: string[];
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
      /** Who it is for and how it takes place, in one line. */
      facts: string;
      days: {
        name: string;
        title: string;
        items: string[];
        /** What the picture shows, and the names in it. */
        art: { label: string; names: string[] };
      }[];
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
      heading: "KI\u2011Schulungen für Ihr Team",
      lede: "Kurse zu Claude Code, GitHub Copilot, Codex und ChatGPT. Ihr Team übt an eigenen Aufgaben, vor Ort oder live per Video.",
      cta: "Unverbindlich anfragen",
      second: "Kurse ansehen",
    },
    tools: ["Claude Code", "GitHub Copilot", "Codex", "ChatGPT"],
    exercise: {
      caption: "So sieht eine Übung aus. Die Beispiele sind erfunden.",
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
      lede: "Ich passe jeden Kurs an Ihr Team an, auf Deutsch oder Englisch.",
      flagship: {
        id: "bootcamp",
        name: "AI Engineering Bootcamp",
        text: "In zwei Tagen lernt Ihr Entwicklungsteam, ganze Aufgaben an KI-Agenten abzugeben und die Ergebnisse zu prüfen.",
        cta: "Bootcamp anfragen",
        facts:
          "3 bis 30 Personen, vor Ort oder live per Video. Für alle, die programmieren.",
        days: [
          {
            name: "Tag 1",
            title: "Ein Agent, der sauber arbeitet",
            items: [
              "Regeln für Ihr Projekt festlegen",
              "Erst planen, dann bauen lassen",
              "Ergebnisse mit Tests prüfen",
              "Gute Abläufe als Skills speichern",
            ],
            art: {
              label:
                "Ein Agent im Kreislauf aus Planen, Bauen, Testen und Prüfen",
              names: ["Planen", "Bauen", "Testen", "Prüfen"],
            },
          },
          {
            name: "Tag 2",
            title: "Mehrere Agenten im Team",
            items: [
              "Agenten mit Ihren Systemen verbinden (MCP)",
              "Aufgaben gleichzeitig erledigen",
              "Zugriffe und Kosten begrenzen",
              "Eine eigene Aufgabe bis zum Merge bringen",
            ],
            art: {
              label:
                "Vier Agenten arbeiten gleichzeitig, am Ende läuft alles zusammen",
              names: ["Export", "Suche", "Fehler", "Doku"],
            },
          },
        ],
        result:
          "Am Ende hat jeder eine eigene Aufgabe gelöst, und Ihr Team arbeitet nach gemeinsamen Regeln.",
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
      text: "Die Themen wählen wir vorher gemeinsam aus. Am Ende hat jeder eine Vorlage für eine eigene Aufgabe.",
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
          title: "Kostenloses Gespräch",
          text: "15 Minuten am Telefon oder per Video. Sie erzählen mir, was Ihr Team braucht.",
        },
        {
          title: "Ich bereite den Kurs vor",
          text: "Sie schicken mir typische Aufgaben aus Ihrem Alltag. Daraus baue ich die Übungen.",
        },
        {
          title: "Ihr Team übt",
          text: "Die Unterlagen und Vorlagen behalten Sie.",
        },
      ],
    },
    trainer: {
      heading: "Ihr Trainer programmiert selbst",
      text: "Ich bin Johannes Mändle und entwickle seit 2019 Software, heute jeden Tag mit KI. In meinen Kursen zeige ich, was im Alltag funktioniert und was nicht.",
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
          text: "Meine kostenlose Einführung in Claude Code, auf Englisch. So erkläre ich auch im Kurs.",
          link: {
            href: "/blog/claude-code-essentials-foundations",
            label: "Claude Code Essentials lesen",
          },
        },
        {
          title: "Eigene Unterlagen",
          text: "Alle Kurse und Übungen habe ich selbst entwickelt, mit Hilfe von Claude. Material anderer Firmen verwende ich nicht.",
        },
        {
          title: "Hochschule Bremen",
          text: "2022 habe ich dort Webentwicklung mit Angular unterrichtet.",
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
          desc: "Zum Beispiel KI im Büroalltag. Für ganze Tage, das Bootcamp oder Coaching mache ich Ihnen ein eigenes Angebot.",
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
          a: "Ja, in der Region Rhein-Neckar. Weiter weg nach Absprache, die Reisekosten stehen dann im Angebot. Oder wir machen es live per Video, ohne Aufzeichnung.",
        },
        {
          q: "Ist eine KI-Schulung Pflicht?",
          a: "Die KI-Verordnung der EU verlangt von Betrieben, die KI einsetzen, dass sie die KI-Kompetenz ihrer Leute fördern (Artikel 4). Ein Kurs ist ein Weg dafür. Ein bestimmtes Niveau oder ein Zertifikat ist nicht vorgeschrieben.",
        },
        {
          q: "Wir sind mehr als 30. Geht das?",
          a: "Ja, in mehreren Gruppen. So kommen alle zum Üben.",
        },
      ],
    },
    contact: {
      heading: "Erzählen Sie mir von Ihrem Team.",
      lede: "Ein paar Sätze reichen. Ich melde mich montags bis freitags innerhalb von 24\u00a0Stunden.",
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
      heading: "AI training for your team",
      lede: "Courses on Claude Code, GitHub Copilot, Codex and ChatGPT. You practise on your own work, on site or live by video.",
      cta: "Request a free quote",
      second: "See courses",
    },
    tools: ["Claude Code", "GitHub Copilot", "Codex", "ChatGPT"],
    exercise: {
      caption: "This is what an exercise looks like. The examples are made up.",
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
      lede: "I adapt every course to your team, in German or English.",
      flagship: {
        id: "bootcamp",
        name: "AI Engineering Bootcamp",
        text: "In two days your engineers learn to hand whole tasks to AI agents and to check the results.",
        cta: "Ask about the bootcamp",
        facts:
          "3 to 30 people, on site or live by video. For everyone who codes.",
        days: [
          {
            name: "Day 1",
            title: "One agent that works cleanly",
            items: [
              "Setting rules for your project",
              "Planning first, then building",
              "Checking results with tests",
              "Saving good routines as skills",
            ],
            art: {
              label: "One agent going round a loop: plan, build, test, review",
              names: ["Plan", "Build", "Test", "Review"],
            },
          },
          {
            name: "Day 2",
            title: "Several agents as a team",
            items: [
              "Connecting agents to your systems (MCP)",
              "Working on tasks at the same time",
              "Limiting access and cost",
              "Taking a task of your own to the merge",
            ],
            art: {
              label: "Four agents work at once, and everything comes together",
              names: ["Export", "Search", "Bugs", "Docs"],
            },
          },
        ],
        result:
          "By the end everyone has solved a task of their own, and your team works by shared rules.",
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
      text: "We choose the topics together beforehand. By the end everyone has a template for a task of their own.",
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
          title: "A free call",
          text: "15 minutes by phone or video. You tell me what your team needs.",
        },
        {
          title: "I prepare the course",
          text: "You send me typical tasks from your work, and I turn them into exercises.",
        },
        {
          title: "Your team practises",
          text: "You keep the material and the templates.",
        },
      ],
    },
    trainer: {
      heading: "Your trainer writes code himself",
      text: "I'm Johannes Mändle. I've been building software since 2019, and today I do it with AI every day. In my courses I show what works in practice and what doesn't.",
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
          text: "I developed all courses and exercises myself, with the help of Claude. I don't use material from other companies.",
        },
        {
          title: "Hochschule Bremen",
          text: "In 2022 I taught web development with Angular at this university.",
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
          desc: "For example AI for office work. For full days, the bootcamp or coaching I send you a separate quote.",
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
          a: "Yes, in the Rhine-Neckar region. Further away by arrangement, with the travel costs in the quote. Or we do it live by video, without a recording.",
        },
        {
          q: "Is AI training mandatory?",
          a: "The EU AI Act requires businesses that use AI to support the AI literacy of their people (Article 4). A course is one way to do that. It doesn't ask for a certain level or a certificate.",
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
