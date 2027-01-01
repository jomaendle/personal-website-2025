"use client";

import { type CSSProperties, useState } from "react";
import type { WebdesignCopy } from "@/lib/state/webdesign-copy";
import { cn } from "@/lib/utils";
import styles from "./webdesign.module.css";

/** What an AI prototype usually lacks, and the same list once it is live. */
export function TakeoverModel({ t }: { t: WebdesignCopy["takeover"] }) {
  const [live, setLive] = useState(false);
  return (
    <div className={cn(styles.slip, "gap-6 sm:p-8")}>
      <fieldset className="flex self-start rounded-full bg-card p-1">
        <legend className="sr-only">{t.toggle}</legend>
        {[false, true].map((value) => (
          <label
            key={String(value)}
            className="flex min-h-11 cursor-pointer items-center rounded-full px-5 font-medium text-muted-foreground transition-colors hover:text-foreground has-checked:bg-foreground has-checked:text-background has-focus-visible:ring-2 has-focus-visible:ring-brand has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-background"
          >
            <input
              type="radio"
              name="takeover-state"
              checked={live === value}
              onChange={() => setLive(value)}
              className="sr-only"
            />
            {value ? t.after : t.before}
          </label>
        ))}
      </fieldset>
      <ul aria-live="polite">
        {t.checks.map((check, i) => (
          <li
            key={check.before}
            data-live={live}
            className={styles.check}
            style={{ "--i": i } as CSSProperties}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="12" />
              <path d={live ? "M7 12.5l3.4 3.4L17 9" : "M12 6.5v7M12 17v.1"} />
            </svg>
            <span key={String(live)} className={styles.checkText}>
              {live ? check.after : check.before}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
