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
  /** Tools people look for by name, as links under the first lines. */
  tools: { label: string; items: { name: string; href: `#${string}` }[] };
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
      /** What holds for every bootcamp, beside its name. */
      facts: string[];
      /** Each chapter says what the team can do after it. */
      days: { name: string; items: { title: string; text: string }[] }[];
      result: string;
      takeaways: string[];
      /** Who should book something else. */
      fit: string;
      /** The small exercises, one per chapter and in their order. */
      demo: {
        label: string;
        next: string;
        last: string;
        rules: {
          result: string;
          items: { rule: string; with: string; without: string }[];
        };
        plan: {
          title: string;
          steps: string[];
          hint: string;
          done: string;
          /** Said when the wrong step was approved. */
          missed: string;
          approve: string;
          again: string;
        };
        tests: {
          of: string;
          run: string;
          hint: string;
          done: string;
          fix: string;
          again: string;
        };
        skill: {
          lines: string[];
          command: string;
          saved: string;
          hint: string;
          done: string;
          save: string;
          open: string;
        };
        connect: {
          agent: string;
          can: string;
          none: string;
          systems: { name: string; can: string }[];
        };
        parallel: {
          label: string;
          row: string;
          side: string;
          rowText: string;
          sideText: string;
          tasks: string[];
        };
        access: {
          actions: string[];
          levels: string[];
          budget: string;
          spent: string;
        };
        merge: {
          stations: { name: string; text: string }[];
          next: string;
          again: string;
        };
      };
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
      lede: "Für Entwicklung und Büro, mit 3 bis 30 Personen. Ihr Team übt an eigenen Aufgaben, vor Ort oder per Video.",
      cta: "Unverbindlich anfragen",
      second: "Kurse ansehen",
    },
    tools: {
      label: "Kurse zu den Werkzeugen, die Ihr Team nutzt",
      items: [
        { name: "Claude Code", href: "#claude-code" },
        { name: "GitHub Copilot", href: "#github-copilot" },
        { name: "Codex", href: "#codex" },
        { name: "ChatGPT", href: "#buero" },
      ],
    },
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
        text: "Ihr Entwicklungsteam lernt, ganze Aufgaben an KI-Agenten abzugeben und die Ergebnisse zu prüfen. Die meiste Zeit üben alle am eigenen Rechner.",
        cta: "Bootcamp anfragen",
        facts: ["2 Tage", "3 bis 30 Personen", "Vor Ort oder per Video"],
        days: [
          {
            name: "Tag 1",
            items: [
              {
                title: "Dem Agenten das Projekt erklären",
                text: "Ihr Team schreibt die Regeln des Projekts auf, und der Agent hält sich daran. Schalten Sie eine Regel aus.",
              },
              {
                title: "Erst planen, dann bauen lassen",
                text: "Sie lesen den Plan, bevor Code entsteht. Ein Schritt gehört hier nicht hinein. Finden Sie ihn?",
              },
              {
                title: "Ergebnisse mit Tests absichern",
                text: "Tests zeigen dem Agenten, was noch falsch ist. Er arbeitet weiter, bis alles grün ist.",
              },
              {
                title: "Wiederkehrende Abläufe als Skills festhalten",
                text: "Aus einer langen Anleitung wird ein Befehl, den das ganze Team nutzt.",
              },
            ],
          },
          {
            name: "Tag 2",
            items: [
              {
                title: "Agenten mit Ihren Systemen verbinden (MCP)",
                text: "Der Agent liest Tickets und Entwürfe direkt. Verbinden Sie ihn mit einem System.",
              },
              {
                title: "Mehrere Agenten parallel einsetzen",
                text: "Jeder Agent arbeitet in seinem eigenen Branch, und Ihr Team behält den Überblick.",
              },
              {
                title: "Zugriffe, Sicherheit und Kosten regeln",
                text: "Sie legen fest, was ein Agent darf, wonach er fragen muss und was er kosten darf.",
              },
              {
                title: "Eine eigene Aufgabe vom Ticket bis zum Merge",
                text: "Zum Schluss löst jeder eine Aufgabe aus dem eigenen Projekt.",
              },
            ],
          },
        ],
        result: "Das nimmt Ihr Team mit",
        takeaways: [
          "Regeln für Ihr Projekt",
          "Eigene Skills",
          "Grenzen für Zugriffe und Kosten",
          "Eine gelöste Aufgabe pro Person",
        ],
        fit: "Für alle, die programmieren. Ohne Programmierkenntnisse passt der Kurs KI im Büroalltag besser.",
        demo: {
          label: "Kapitel des Bootcamps",
          next: "Weiter:",
          last: "Dieses Bootcamp anfragen",
          rules: {
            result: "Das schreibt der Agent",
            items: [
              {
                rule: "Beträge in Cent rechnen",
                with: "const preis = 1999",
                without: "const preis = 19.99",
              },
              {
                rule: "Zu jeder Funktion ein Test",
                with: "rechnung.test.ts",
                without: "// Test fehlt",
              },
              {
                rule: "Meldungen auf Deutsch",
                with: '"Rechnung bezahlt"',
                without: '"Invoice paid"',
              },
            ],
          },
          plan: {
            title: "Plan: Rechnungen als CSV exportieren",
            steps: [
              "Felder für den Export festlegen",
              "Export mit Test schreiben",
              "Kundendatenbank neu anlegen",
              "Button in die Übersicht einbauen",
            ],
            hint: "Streichen Sie den falschen Schritt, dann geben Sie den Plan frei.",
            done: "Gut aufgepasst. Der Agent baut nur, was übrig ist.",
            missed:
              "Schritt 3 hätte alle Kundendaten gelöscht. Deshalb liest immer ein Mensch den Plan.",
            approve: "Plan freigeben",
            again: "Noch einmal",
          },
          tests: {
            of: "von {n} Tests grün",
            run: "Durchlauf {n}",
            hint: "Der Agent liest die roten Tests und verbessert den Code.",
            done: "Alles grün. Jetzt schaut ein Mensch darüber.",
            fix: "Fehler beheben",
            again: "Von vorn",
          },
          skill: {
            lines: [
              "Änderungen seit dem letzten Release sammeln",
              "Nach Neuem und Behobenem sortieren",
              "Versionsnummer erhöhen",
              "Release-Notizen für Kunden schreiben",
              "Zur Freigabe vorlegen",
            ],
            command: "release",
            saved: "Ein Befehl für das ganze Team",
            hint: "Das tippt jemand bei jedem Release von Neuem.",
            done: "Ab jetzt genügt ein Wort, und jeder macht es gleich.",
            save: "Als Skill speichern",
            open: "Wieder aufklappen",
          },
          connect: {
            agent: "Agent",
            can: "Der Agent kann jetzt",
            none: "Ohne Verbindung kennt der Agent nur, was Sie ihm hineinkopieren.",
            systems: [
              { name: "Tickets", can: "Aufgaben lesen" },
              { name: "Code", can: "Änderungen vorschlagen" },
              { name: "Design", can: "Entwürfe nachschlagen" },
              { name: "Logs", can: "Fehler nachverfolgen" },
            ],
          },
          parallel: {
            label: "Ablauf wählen",
            row: "Nacheinander",
            side: "Parallel",
            rowText: "Ein Agent, eine Aufgabe nach der anderen.",
            sideText:
              "Drei Agenten gleichzeitig. Fertig ist alles, wenn die längste Aufgabe fertig ist. Das Prüfen bleibt bei Ihrem Team.",
            tasks: ["Export bauen", "Fehler beheben", "Doku ergänzen"],
          },
          access: {
            actions: [
              "Dateien im Projekt lesen",
              "Neue Pakete installieren",
              "Echte Kundendaten löschen",
            ],
            levels: ["Erlaubt", "Fragen", "Gesperrt"],
            budget: "Tagesbudget 20\u00a0€",
            spent: "8\u00a0€ verbraucht",
          },
          merge: {
            stations: [
              {
                name: "Ticket",
                text: "Jeder bringt eine Aufgabe aus dem eigenen Projekt mit.",
              },
              {
                name: "Plan",
                text: "Der Agent schlägt Schritte vor, Sie geben sie frei.",
              },
              { name: "Code", text: "Der Agent baut in einem eigenen Branch." },
              {
                name: "Tests",
                text: "Die Tests laufen, Fehler gehen zurück an den Agenten.",
              },
              {
                name: "Review",
                text: "Ein Mensch liest die Änderung, ich schaue mit.",
              },
              {
                name: "Merge",
                text: "Fertig. Die Aufgabe ist im Projekt angekommen.",
              },
            ],
            next: "Nächster Schritt",
            again: "Von vorn",
          },
        },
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
      heading: "AI training for your team",
      lede: "For engineering and office teams of 3 to 30. You practise on your own work, on site or by video.",
      cta: "Request a free quote",
      second: "See courses",
    },
    tools: {
      label: "Courses on the tools your team uses",
      items: [
        { name: "Claude Code", href: "#claude-code" },
        { name: "GitHub Copilot", href: "#github-copilot" },
        { name: "Codex", href: "#codex" },
        { name: "ChatGPT", href: "#buero" },
      ],
    },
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
        text: "Your engineers learn to hand whole tasks to AI agents and to check the results. Most of the time everyone practises on their own laptop.",
        cta: "Ask about the bootcamp",
        facts: ["2 days", "3 to 30 people", "On site or by video"],
        days: [
          {
            name: "Day 1",
            items: [
              {
                title: "Explaining the project to the agent",
                text: "Your team writes down the rules of the project, and the agent follows them. Switch one off.",
              },
              {
                title: "Planning first, then building",
                text: "You read the plan before any code is written. One step doesn't belong here. Can you find it?",
              },
              {
                title: "Covering results with tests",
                text: "Tests show the agent what is still wrong. It keeps working until everything is green.",
              },
              {
                title: "Turning recurring work into skills",
                text: "A long set of instructions becomes one command the whole team uses.",
              },
            ],
          },
          {
            name: "Day 2",
            items: [
              {
                title: "Connecting agents to your systems (MCP)",
                text: "The agent reads tickets and designs directly. Connect it to a system.",
              },
              {
                title: "Running several agents in parallel",
                text: "Every agent works in a branch of its own, and your team keeps the overview.",
              },
              {
                title: "Setting rules for access, security and cost",
                text: "You decide what an agent may do, what it has to ask for and what it may cost.",
              },
              {
                title: "One task of your own, from ticket to merge",
                text: "At the end everyone solves a task from their own project.",
              },
            ],
          },
        ],
        result: "What your team takes home",
        takeaways: [
          "Rules for your project",
          "Skills of your own",
          "Limits for access and cost",
          "One solved task per person",
        ],
        fit: "For everyone who codes. If you don't, AI for office work is the better course.",
        demo: {
          label: "Chapters of the bootcamp",
          next: "Next:",
          last: "Ask about this bootcamp",
          rules: {
            result: "What the agent writes",
            items: [
              {
                rule: "Calculate amounts in cents",
                with: "const price = 1999",
                without: "const price = 19.99",
              },
              {
                rule: "A test for every function",
                with: "invoice.test.ts",
                without: "// test missing",
              },
              {
                rule: "Messages in plain English",
                with: '"Invoice paid"',
                without: '"ERR_INV_STATE_2"',
              },
            ],
          },
          plan: {
            title: "Plan: export invoices as CSV",
            steps: [
              "Decide which fields to export",
              "Write the export with a test",
              "Recreate the customer database",
              "Add a button to the overview",
            ],
            hint: "Strike the wrong step, then approve the plan.",
            done: "Well spotted. The agent only builds what is left.",
            missed:
              "Step 3 would have deleted all customer data. That's why a person always reads the plan.",
            approve: "Approve plan",
            again: "Try again",
          },
          tests: {
            of: "of {n} tests green",
            run: "Run {n}",
            hint: "The agent reads the red tests and improves the code.",
            done: "All green. Now a person takes a look.",
            fix: "Fix the errors",
            again: "Start again",
          },
          skill: {
            lines: [
              "Collect the changes since the last release",
              "Sort them into new and fixed",
              "Raise the version number",
              "Write release notes for customers",
              "Submit for approval",
            ],
            command: "release",
            saved: "One command for the whole team",
            hint: "Somebody types this again for every release.",
            done: "From now on one word is enough, and everyone does it the same way.",
            save: "Save as a skill",
            open: "Unfold again",
          },
          connect: {
            agent: "Agent",
            can: "The agent can now",
            none: "Without a connection the agent only knows what you paste in.",
            systems: [
              { name: "Tickets", can: "read tasks" },
              { name: "Code", can: "propose changes" },
              { name: "Design", can: "look up designs" },
              { name: "Logs", can: "trace errors" },
            ],
          },
          parallel: {
            label: "Choose an order",
            row: "In a row",
            side: "In parallel",
            rowText: "One agent, one task after another.",
            sideText:
              "Three agents at once. Everything is done when the longest task is done. Your team still does the reviewing.",
            tasks: ["Build the export", "Fix a bug", "Update the docs"],
          },
          access: {
            actions: [
              "Read files in the project",
              "Install new packages",
              "Delete real customer data",
            ],
            levels: ["Allowed", "Ask", "Blocked"],
            budget: "Daily budget €20",
            spent: "€8 used",
          },
          merge: {
            stations: [
              {
                name: "Ticket",
                text: "Everyone brings a task from their own project.",
              },
              {
                name: "Plan",
                text: "The agent suggests steps, you approve them.",
              },
              {
                name: "Code",
                text: "The agent builds in a branch of its own.",
              },
              {
                name: "Tests",
                text: "The tests run, errors go back to the agent.",
              },
              {
                name: "Review",
                text: "A person reads the change, and I look along.",
              },
              { name: "Merge", text: "Done. The task is part of the project." },
            ],
            next: "Next step",
            again: "Start again",
          },
        },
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
