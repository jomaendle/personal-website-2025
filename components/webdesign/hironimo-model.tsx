"use client";

import { useState } from "react";
import type { WebappsCopy } from "@/lib/state/webapps-copy";
import styles from "./hironimo.module.css";

/**
 * Two screens of Hironimo, my own web app, rebuilt small enough to play with:
 * the score that follows from the CV, and the applications moving forward.
 */

/** What each line of the CV adds to the score; the last one is the gap. */
const WEIGHTS = [30, 22, 18, 8];
const BASE = 22;

function Match({ t }: { t: WebappsCopy["apps"]["model"] }) {
  const [inCv, setInCv] = useState([true, true, true, false]);
  const score = inCv.reduce(
    (sum, on, i) => sum + (on ? (WEIGHTS[i] ?? 0) : 0),
    BASE,
  );
  const level = score >= 80 ? 2 : score >= 55 ? 1 : 0;
  const bars = Math.ceil(score / 25);
  return (
    <div className={styles.match}>
      <div className={styles.score}>
        <div>
          <p className={styles.job}>{t.job}</p>
          <p className={styles.place}>{t.place}</p>
        </div>
        <div className={styles.result}>
          <div aria-hidden="true" className={styles.bars}>
            {WEIGHTS.map((weight, i) => (
              <i key={weight} data-on={i < bars || undefined} />
            ))}
          </div>
          <output className={styles.number}>
            {score}
            <span>{t.levels[level]}</span>
          </output>
        </div>
      </div>
      <fieldset className={styles.list}>
        <legend className="sr-only">{t.cv}</legend>
        {t.points.map((point, i) => (
          <label key={point} className={styles.point}>
            <input
              type="checkbox"
              checked={inCv[i] ?? false}
              onChange={() =>
                setInCv((prev) => prev.map((on, n) => (n === i ? !on : on)))
              }
            />
            <span className="min-w-0 flex-1">{point}</span>
            <span aria-hidden="true" className={styles.badge}>
              {inCv[i] ? t.inCv : t.gap}
            </span>
          </label>
        ))}
      </fieldset>
    </div>
  );
}

function Pipeline({ t }: { t: WebappsCopy["apps"]["model"] }) {
  const last = t.stages.length - 1;
  const [at, setAt] = useState(() => t.applications.map((item) => item.stage));
  return (
    <ul className={styles.pipeline}>
      {t.applications.map((item, row) => {
        const stage = at[row] ?? 0;
        const next = t.stages[stage + 1];
        return (
          <li key={item.job} data-done={stage === last || undefined}>
            <p className={styles.who}>
              <b>{item.job}</b>
              <span>{item.company}</span>
            </p>
            <p className={styles.now} aria-live="polite">
              {t.stages[stage]}
            </p>
            <div aria-hidden="true" className={styles.line}>
              {t.stages.map((name, i) => (
                <i
                  key={name}
                  data-state={i < stage ? "past" : i === stage ? "now" : "next"}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label={
                next
                  ? `${item.job}: ${t.advance.replace("{stage}", next)}`
                  : `${item.job}: ${t.restart}`
              }
              onClick={() =>
                setAt((prev) =>
                  prev.map((s, n) => (n === row ? (s + 1) % (last + 1) : s)),
                )
              }
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d={
                    next
                      ? "M5 12h14m-6-6 6 6-6 6"
                      : "M5 12a7 7 0 1 0 2.2-5.1M5 4v4h4"
                  }
                />
              </svg>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export function HironimoModel({ t }: { t: WebappsCopy["apps"]["model"] }) {
  const [tab, setTab] = useState(0);
  return (
    <div className={styles.app}>
      <div className={styles.top}>
        <span className={styles.brand}>hironimo</span>
        {/* biome-ignore lint/a11y/useSemanticElements: a fieldset would be announced as part of a form */}
        <div role="group" aria-label={t.tabsLabel} className={styles.tabs}>
          {t.tabs.map((label, i) => (
            <button
              key={label}
              type="button"
              aria-pressed={i === tab}
              onClick={() => setTab(i)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className={styles.screens}>
        <div className={styles.screen} data-shown={tab === 0} inert={tab !== 0}>
          <Match t={t} />
        </div>
        <div className={styles.screen} data-shown={tab === 1} inert={tab !== 1}>
          <Pipeline t={t} />
        </div>
      </div>
    </div>
  );
}
