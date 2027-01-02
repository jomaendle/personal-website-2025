"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./valuation.module.css";

/**
 * The first steps of ImmoKäpsele's valuation calculator, rebuilt so they stay
 * sharp at every size. In German, like the client's website. The real one
 * takes over after the address, where it starts asking for personal data.
 */
const STEPS = ["Typ", "Adresse", "Details", "Kontakt", "Ergebnis"];
const ADDRESS = [
  ["Straße", "Ihre Straße"],
  ["Hausnummer", "Hausnummer"],
  ["Postleitzahl", "PLZ"],
  ["Ort", "Stadt/Ort"],
] as const;

function Progress({ step }: { step: number }) {
  return (
    <ol className={styles.steps}>
      {STEPS.map((name, i) => (
        <li
          key={name}
          data-done={i <= step || undefined}
          aria-current={i === step ? "step" : undefined}
        >
          <span>{i + 1}</span>
          <i />
          {name}
        </li>
      ))}
    </ol>
  );
}

/** As it opens, for the picture at the top of the page. */
export function ValuationCard({ className }: { className?: string }) {
  return (
    <div className={`${styles.card} ${className ?? ""}`}>
      <p className={styles.title}>Was ist Ihre Immobilie wert?</p>
      <Progress step={0} />
      <p className={styles.label}>Immobilienart*</p>
      <p className={styles.field}>
        Haus
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m7 10 5 5 5-5" />
        </svg>
      </p>
      <p className={styles.button}>Weiter</p>
    </div>
  );
}

export function ValuationModel({
  href,
  more,
  newWindow,
}: {
  href: string;
  more: string;
  newWindow: string;
}) {
  const [step, setStep] = useState(0);
  const body = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const goTo = (next: number) => {
    moved.current = true;
    setStep(next);
  };
  // The button just used is gone with its step, so the keyboard would be lost.
  // biome-ignore lint/correctness/useExhaustiveDependencies: runs when the step changes, and reads only refs
  useEffect(() => {
    if (moved.current) body.current?.focus({ preventScroll: true });
  }, [step]);
  return (
    <div lang="de" className={styles.card}>
      <p className={styles.title}>Was ist Ihre Immobilie wert?</p>
      <Progress step={step} />
      {/* biome-ignore lint/a11y/useSemanticElements: a fieldset would be announced as part of a form */}
      <div
        key={step}
        ref={body}
        role="group"
        aria-label={`Schritt ${step + 1} von 5: ${STEPS[step]}`}
        tabIndex={-1}
        className={styles.body}
      >
        {step === 0 ? (
          <>
            <label className={styles.label} htmlFor="immobilienart">
              Immobilienart*
            </label>
            <span className={styles.select}>
              <select id="immobilienart" defaultValue="Haus">
                <option>Wohnung</option>
                <option>Haus</option>
              </select>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m7 10 5 5 5-5" />
              </svg>
            </span>
            <p className={styles.hint}>* Pflichtfeld</p>
            <button
              type="button"
              className={styles.button}
              onClick={() => goTo(1)}
            >
              Weiter
            </button>
          </>
        ) : (
          <>
            <div className={styles.address}>
              {ADDRESS.map(([name, hint]) => (
                <div key={name}>
                  <p className={styles.label}>{name}*</p>
                  <p className={styles.field} data-empty="">
                    {hint}
                  </p>
                </div>
              ))}
            </div>
            <div className={styles.buttons}>
              <button
                type="button"
                className={styles.back}
                onClick={() => goTo(0)}
              >
                Zurück
              </button>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.button}
              >
                {more}
                <span className="sr-only"> {newWindow}</span>
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
