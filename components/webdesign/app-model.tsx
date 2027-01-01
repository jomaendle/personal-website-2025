"use client";

import { useState } from "react";
import type { WebdesignCopy } from "@/lib/state/webdesign-copy";
import { cn } from "@/lib/utils";
import styles from "./webdesign.module.css";

/**
 * A small web app that works: log in, pick a class, pay. Its buttons are real
 * buttons, so the visitor does what their own customers would do.
 */
export function AppModel({ t }: { t: WebdesignCopy["apps"]["model"] }) {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState(0);
  const [paid, setPaid] = useState(false);
  const course = t.courses[picked];
  const goTo = (next: number) => {
    setStep(next);
    setPaid(false);
  };

  return (
    <div className={styles.app}>
      <div className={styles.appTop}>
        <span className="font-semibold text-lg tracking-[-0.02em]">
          {t.brand}
        </span>
        {/* biome-ignore lint/a11y/useSemanticElements: a fieldset would be announced as part of a form */}
        <div role="group" aria-label={t.stepsLabel} className={styles.appSteps}>
          {t.steps.map((label, i) => (
            <button
              key={label}
              type="button"
              aria-current={i === step ? "step" : undefined}
              onClick={() => goTo(i)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div
        key={`${step}-${paid}`}
        aria-live="polite"
        className={styles.appBody}
      >
        {step === 0 && (
          <>
            <p className={styles.appTitle}>{t.welcome}</p>
            <p className={styles.appField}>{t.email}</p>
            <p aria-hidden="true" className={styles.appField}>
              ••••••••••
            </p>
            <button
              type="button"
              className={styles.appButton}
              onClick={() => goTo(1)}
            >
              {t.login}
            </button>
          </>
        )}
        {step === 1 && (
          <>
            <p className={styles.appTitle}>{t.choose}</p>
            {t.courses.map((item, i) => (
              <button
                key={item.title}
                type="button"
                className={styles.appRow}
                onClick={() => {
                  setPicked(i);
                  goTo(2);
                }}
              >
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{item.title}</span>
                  <span className="block opacity-70">{item.when}</span>
                </span>
                <span className="font-semibold tabular-nums">{item.price}</span>
              </button>
            ))}
          </>
        )}
        {step === 2 && course && !paid && (
          <>
            <p className={styles.appTitle}>{t.summary}</p>
            <p className={cn(styles.appRow, styles.appStatic)}>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{course.title}</span>
                <span className="block opacity-70">{course.when}</span>
              </span>
              <span className="font-semibold tabular-nums">{course.price}</span>
            </p>
            <p className={cn(styles.appField, "tabular-nums")}>
              •••• •••• •••• 4242
            </p>
            <button
              type="button"
              className={styles.appButton}
              onClick={() => setPaid(true)}
            >
              {t.pay.replace("{price}", course.price)}
            </button>
          </>
        )}
        {step === 2 && course && paid && (
          <div className={styles.appDone}>
            <svg viewBox="0 0 48 48" aria-hidden="true">
              <circle cx="24" cy="24" r="24" fill="#1f9d63" />
              <path
                d="M14 25l7 7 14-15"
                fill="none"
                stroke="#fff"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <p className={styles.appTitle}>{t.paid}</p>
            <p>
              {course.title}, {course.price}
            </p>
            <p className="opacity-70">{t.paidText}</p>
            <button
              type="button"
              className={styles.appAgain}
              onClick={() => goTo(0)}
            >
              {t.again}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
