"use client";

import { type CSSProperties, type ReactNode, useRef, useState } from "react";
import { RequestLink } from "@/components/webdesign/request-link";
import type { TrainingCopy } from "@/lib/state/training-copy";
import styles from "./bootcamp.module.css";

/**
 * The bootcamp to click through: two days, eight chapters, and for each one a
 * small exercise that shows what the chapter is about. The button under the
 * stage leads from one to the next, and from the last one to the form.
 */

type Copy = TrainingCopy["courses"]["flagship"];
type Demo = Copy["demo"];

const at = (i: number) => ({ "--i": i }) as CSSProperties;

/** 1: the rules of a project, and the code an agent writes with them. */
function Rules({ t }: { t: Demo["rules"] }) {
  const [on, setOn] = useState([true, false, true]);
  return (
    <div className={styles.split}>
      <fieldset className={styles.file}>
        <legend className={styles.tab}>CLAUDE.md</legend>
        {t.items.map((item, i) => (
          <label key={item.rule} className={styles.rule} style={at(i)}>
            <input
              type="checkbox"
              checked={on[i] ?? false}
              onChange={() =>
                setOn((prev) => prev.map((v, n) => (n === i ? !v : v)))
              }
            />
            {item.rule}
          </label>
        ))}
      </fieldset>
      <div className={styles.code}>
        <p className={styles.tab}>{t.result}</p>
        <div aria-live="polite">
          {t.items.map((item, i) => (
            <p
              key={`${item.rule}-${on[i]}`}
              data-good={on[i]}
              className={styles.line}
            >
              <span aria-hidden="true">{on[i] ? "+" : "!"}</span>
              <code>{on[i] ? item.with : item.without}</code>
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

/** The step that would wipe the customers, if nobody reads the plan. */
const WRONG_STEP = 2;

/** 2: strike what is wrong with a plan, then let the agent start. */
function Plan({ t }: { t: Demo["plan"] }) {
  const [struck, setStruck] = useState<number[]>([]);
  const [go, setGo] = useState(false);
  return (
    <div className={styles.sheet}>
      <p className={styles.tab}>{t.title}</p>
      <ol
        className={styles.plan}
        data-go={go || undefined}
        data-missed={!struck.includes(WRONG_STEP) || undefined}
      >
        {t.steps.map((step, i) => {
          const out = struck.includes(i);
          return (
            <li key={step} data-out={out || undefined} style={at(i)}>
              <button
                type="button"
                disabled={go}
                aria-pressed={out}
                onClick={() =>
                  setStruck((prev) =>
                    out ? prev.filter((n) => n !== i) : [...prev, i],
                  )
                }
              >
                <i aria-hidden="true">{i + 1}</i>
                <span>{step}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <div className={styles.actions}>
        <p aria-live="polite">
          {go ? (struck.includes(WRONG_STEP) ? t.done : t.missed) : t.hint}
        </p>
        <button
          type="button"
          className={styles.act}
          onClick={() => {
            setGo(!go);
            if (go) setStruck([]);
          }}
        >
          {go ? t.again : t.approve}
        </button>
      </div>
    </div>
  );
}

const TESTS = Array.from({ length: 48 }, (_, i) => i);
/** Which tests still fail after each run. */
const FAILING = [[4, 11, 17, 22, 23, 30, 37, 41], [11, 30, 41], []];

/** 3: every run leaves fewer red tests. */
function Tests({ t }: { t: Demo["tests"] }) {
  const [run, setRun] = useState(0);
  const failing = FAILING[run] ?? [];
  const done = failing.length === 0;
  return (
    <div className={styles.sheet}>
      <p className={styles.count} aria-live="polite">
        <b>{TESTS.length - failing.length}</b>
        <span>
          {t.of.replace("{n}", String(TESTS.length))}
          <br />
          {t.run.replace("{n}", String(run + 1))}
        </span>
      </p>
      <div aria-hidden="true" className={styles.tests}>
        {TESTS.map((n) => (
          <i
            key={n}
            data-red={failing.includes(n) || undefined}
            style={at(n)}
          />
        ))}
      </div>
      <div className={styles.actions}>
        <p>{done ? t.done : t.hint}</p>
        <button
          type="button"
          className={styles.act}
          onClick={() => setRun((run + 1) % FAILING.length)}
        >
          {done ? t.again : t.fix}
        </button>
      </div>
    </div>
  );
}

/** 4: a page of instructions folds into one command. */
function Skill({ t }: { t: Demo["skill"] }) {
  const [saved, setSaved] = useState(false);
  return (
    <div className={styles.sheet}>
      <div className={styles.fold} data-saved={saved || undefined}>
        <ol>
          {t.lines.map((line, i) => (
            <li key={line} style={at(i)}>
              {line}
            </li>
          ))}
        </ol>
        <p className={styles.command} aria-hidden={!saved}>
          <code>/{t.command}</code>
          <span>{t.saved}</span>
        </p>
      </div>
      <div className={styles.actions}>
        <p aria-live="polite">{saved ? t.done : t.hint}</p>
        <button
          type="button"
          className={styles.act}
          onClick={() => setSaved(!saved)}
        >
          {saved ? t.open : t.save}
        </button>
      </div>
    </div>
  );
}

const SPOTS = [
  [16, 20],
  [84, 20],
  [16, 80],
  [84, 80],
] as const;

/** 5: plug systems into the agent and read what it can do with them. */
function Connect({ t }: { t: Demo["connect"] }) {
  const [on, setOn] = useState([true, false, false, false]);
  const can = t.systems.filter((_, i) => on[i]).map((system) => system.can);
  return (
    <div className={styles.sheet}>
      <div className={styles.hub}>
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {SPOTS.map(([x, y], i) => (
            <path
              key={`${x}-${y}`}
              d={`M${x} ${y}C50 ${y} ${x} 50 50 50`}
              data-on={on[i] || undefined}
            />
          ))}
        </svg>
        <span className={styles.agent}>{t.agent}</span>
        {t.systems.map((system, i) => (
          <button
            key={system.name}
            type="button"
            aria-pressed={on[i]}
            style={{ left: `${SPOTS[i]?.[0]}%`, top: `${SPOTS[i]?.[1]}%` }}
            onClick={() =>
              setOn((prev) => prev.map((v, n) => (n === i ? !v : v)))
            }
          >
            {system.name}
          </button>
        ))}
      </div>
      <p className={styles.can} aria-live="polite">
        {can.length > 0 ? `${t.can} ${can.join(", ")}.` : t.none}
      </p>
    </div>
  );
}

/** Start and length of each task in tenths of the day, one after another. */
const LANES = [
  [0, 4],
  [4, 3],
  [7, 3],
] as const;

/** 6: the same three tasks in a row and side by side. */
function Parallel({ t }: { t: Demo["parallel"] }) {
  const [side, setSide] = useState(false);
  return (
    <div className={styles.sheet}>
      <fieldset className={styles.switch}>
        <legend className="sr-only">{t.label}</legend>
        {[t.row, t.side].map((name, i) => (
          <label key={name}>
            <input
              type="radio"
              name="bootcamp-parallel"
              checked={side === (i === 1)}
              onChange={() => setSide(i === 1)}
              className="sr-only"
            />
            {name}
          </label>
        ))}
      </fieldset>
      <div className={styles.lanes} data-side={side || undefined}>
        {t.tasks.map((task, i) => (
          <div key={task}>
            <p>{task}</p>
            <span
              style={
                {
                  "--from": LANES[i]?.[0],
                  "--len": LANES[i]?.[1],
                } as CSSProperties
              }
            />
          </div>
        ))}
        <i aria-hidden="true" />
      </div>
      <p className={styles.can} aria-live="polite">
        {side ? t.sideText : t.rowText}
      </p>
    </div>
  );
}

/** 7: what the agent may do, must ask for, and must never do. */
function Access({ t }: { t: Demo["access"] }) {
  const [levels, setLevels] = useState([0, 1, 2]);
  return (
    <div className={styles.sheet}>
      <ul className={styles.access}>
        {t.actions.map((action, row) => (
          <li key={action} style={at(row)}>
            <fieldset>
              <legend>{action}</legend>
              <div>
                {t.levels.map((level, i) => (
                  <label key={level} data-level={i}>
                    <input
                      type="radio"
                      name={`bootcamp-access-${row}`}
                      checked={levels[row] === i}
                      onChange={() =>
                        setLevels((prev) =>
                          prev.map((v, n) => (n === row ? i : v)),
                        )
                      }
                      className="sr-only"
                    />
                    {level}
                  </label>
                ))}
              </div>
            </fieldset>
          </li>
        ))}
      </ul>
      <div className={styles.budget}>
        <p>
          <span>{t.budget}</span>
          <span>{t.spent}</span>
        </p>
        <i aria-hidden="true" />
      </div>
    </div>
  );
}

/** 8: a branch leaves the main line with the ticket and joins it again. */
function Merge({ t }: { t: Demo["merge"] }) {
  const [step, setStep] = useState(0);
  const last = t.stations.length - 1;
  return (
    <div className={styles.sheet}>
      <div
        className={styles.track}
        style={{ "--done": step / last } as CSSProperties}
      >
        <svg viewBox="0 0 600 130" aria-hidden="true">
          <path d="M10 112H590" />
          <path d="M50 112C90 112 80 34 130 34H470C520 34 510 112 550 112" />
          <path
            data-run=""
            pathLength={1}
            d="M50 112C90 112 80 34 130 34H470C520 34 510 112 550 112"
          />
          {[50, 150, 250, 350, 450, 550].map((x, i) => (
            <circle
              key={x}
              cx={x}
              cy={i === 0 || i === last ? 112 : 34}
              r="11"
              data-on={i <= step || undefined}
            />
          ))}
        </svg>
        <ol>
          {t.stations.map((station, i) => (
            <li
              key={station.name}
              aria-current={i === step ? "step" : undefined}
            >
              {station.name}
            </li>
          ))}
        </ol>
      </div>
      <div className={styles.actions}>
        <p aria-live="polite">{t.stations[step]?.text}</p>
        <button
          type="button"
          className={styles.act}
          onClick={() => setStep(step === last ? 0 : step + 1)}
        >
          {step === last ? t.again : t.next}
        </button>
      </div>
    </div>
  );
}

export function BootcampModel({ t }: { t: Copy }) {
  const [at, setAt] = useState(0);
  const { demo } = t;
  const stage = useRef<HTMLDivElement>(null);
  // On a phone the button sits a screen below the top of the next chapter.
  const forward = () => {
    setAt(at + 1);
    if ((stage.current?.getBoundingClientRect().top ?? 0) < 64) {
      stage.current?.scrollIntoView();
    }
  };
  const chapters = t.days.flatMap((day) => day.items);
  const chapter = chapters[at];
  const next = chapters[at + 1];
  const stages: ReactNode[] = [
    <Rules key="rules" t={demo.rules} />,
    <Plan key="plan" t={demo.plan} />,
    <Tests key="tests" t={demo.tests} />,
    <Skill key="skill" t={demo.skill} />,
    <Connect key="connect" t={demo.connect} />,
    <Parallel key="parallel" t={demo.parallel} />,
    <Access key="access" t={demo.access} />,
    <Merge key="merge" t={demo.merge} />,
  ];
  return (
    <div className={styles.model}>
      <nav aria-label={demo.label} className={styles.days}>
        {t.days.map((day, d) => {
          const first = d * (t.days[0]?.items.length ?? 0);
          return (
            <div key={day.name}>
              <h4>{day.name}</h4>
              <ol start={first + 1}>
                {day.items.map((item, i) => (
                  <li key={item.title}>
                    <button
                      type="button"
                      aria-current={first + i === at ? "step" : undefined}
                      data-past={first + i < at || undefined}
                      onClick={() => setAt(first + i)}
                    >
                      <i aria-hidden="true">{first + i + 1}</i>
                      <span>{item.title}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          );
        })}
      </nav>
      <div ref={stage} className={styles.stage}>
        <div key={at} className={styles.chapter}>
          <div aria-live="polite" className={styles.intro}>
            <h5>{chapter?.title}</h5>
            <p>{chapter?.text}</p>
          </div>
          {stages[at]}
        </div>
        <div className={styles.foot}>
          <span aria-hidden="true" className={styles.progress}>
            <i
              style={{ "--done": (at + 1) / chapters.length } as CSSProperties}
            />
          </span>
          {next ? (
            <button type="button" onClick={forward}>
              <span>{demo.next}</span> {next.title}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </button>
          ) : (
            <RequestLink type="training" course={t.name}>
              {demo.last}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </RequestLink>
          )}
        </div>
      </div>
    </div>
  );
}
