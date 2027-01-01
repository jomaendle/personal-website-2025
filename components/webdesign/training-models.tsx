"use client";

import { type CSSProperties, type ReactNode, useState } from "react";
import type { TrainingCopy } from "@/lib/state/training-copy";
import styles from "./webdesign.module.css";

/** An exercise from a workshop, one for each kind of work. */
export function ExerciseModel({ t }: { t: TrainingCopy["exercise"] }) {
  const [index, setIndex] = useState(0);
  const item = t.items[index];
  return (
    <div className={styles.app}>
      <div className={styles.appTop}>
        {/* biome-ignore lint/a11y/useSemanticElements: a fieldset would be announced as part of a form */}
        <div role="group" aria-label={t.label} className={styles.appSteps}>
          {t.items.map((entry, i) => (
            <button
              key={entry.name}
              type="button"
              aria-current={i === index ? "true" : undefined}
              onClick={() => setIndex(i)}
            >
              {entry.name}
            </button>
          ))}
        </div>
      </div>
      <div key={index} aria-live="polite" className={styles.exercise}>
        <Part label={t.before}>
          <p>{item?.before}</p>
        </Part>
        <Part label={t.prompt}>
          <p className={styles.exercisePrompt}>{item?.prompt}</p>
        </Part>
        <Part label={t.after}>
          <ul className={styles.exerciseResult}>
            {item?.after.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </Part>
      </div>
    </div>
  );
}

function Part({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className={styles.exerciseLabel}>{label}</p>
      {children}
    </div>
  );
}

/** What each kind of team learns. */
export function TopicsModel({ t }: { t: TrainingCopy["topics"] }) {
  const [index, setIndex] = useState(0);
  return (
    <div className="flex flex-col gap-6 rounded-[1.75rem] bg-card p-5 sm:p-10">
      <fieldset className="flex flex-wrap gap-1 self-start rounded-[1.6rem] bg-background p-1">
        <legend className="sr-only">{t.label}</legend>
        {t.groups.map((group, i) => (
          <label
            key={group.name}
            className="flex min-h-11 cursor-pointer items-center rounded-full px-3 font-medium text-muted-foreground transition-colors hover:text-foreground has-checked:bg-foreground has-checked:text-background has-focus-visible:ring-2 has-focus-visible:ring-brand has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-background sm:px-5"
          >
            <input
              type="radio"
              name="training-team"
              checked={i === index}
              onChange={() => setIndex(i)}
              className="sr-only"
            />
            {group.name}
          </label>
        ))}
      </fieldset>
      <ul aria-live="polite">
        {t.groups[index]?.items.map((item, i) => (
          <li
            key={item}
            data-live="true"
            className={styles.check}
            style={{ "--i": i } as CSSProperties}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="12" />
              <path d="M7 12.5l3.4 3.4L17 9" />
            </svg>
            <span className={styles.checkText}>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const MIN = 3;
const MAX = 30;
const SEATS = Array.from({ length: MAX }, (_, i) => i + 1);

/** Pick a group size and see how the day is run for it. */
export function SizeModel({ t }: { t: TrainingCopy["size"] }) {
  const [n, setN] = useState(12);
  const format = t.formats.find((entry) => n <= entry.max);
  const people = t.people.replace("{n}", String(n));
  return (
    <div className={styles.size}>
      <div className="flex flex-col gap-6">
        <label htmlFor="group-size" className="text-lg text-white/80">
          {t.text}
        </label>
        <p
          aria-hidden="true"
          className="font-medium text-[clamp(3rem,7vw,6rem)] tabular-nums leading-none tracking-[-0.05em]"
        >
          {people}
        </p>
        <input
          id="group-size"
          type="range"
          min={MIN}
          max={MAX}
          value={n}
          onChange={(event) => setN(Number(event.target.value))}
          aria-label={t.slider}
          aria-valuetext={people}
          className={styles.sizeRange}
          style={{ "--at": (n - MIN) / (MAX - MIN) } as CSSProperties}
        />
      </div>
      <div className="flex flex-col justify-between gap-8">
        <div aria-hidden="true" className={styles.seats}>
          {SEATS.map((seat) => (
            <i key={seat} data-taken={seat <= n || undefined} />
          ))}
        </div>
        <div aria-live="polite" className="min-h-[9rem] sm:min-h-[7.5rem]">
          <p className="font-medium text-2xl leading-tight tracking-[-0.03em] sm:text-3xl">
            {format?.title}
          </p>
          <p className="mt-3 max-w-[40ch] text-lg text-white/80 leading-relaxed">
            {format?.text}
          </p>
        </div>
      </div>
    </div>
  );
}
