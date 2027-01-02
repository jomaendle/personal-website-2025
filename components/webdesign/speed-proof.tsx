"use client";

import { type ReactNode, useEffect, useState } from "react";
import type { WebdesignCopy } from "@/lib/state/webdesign-copy";
import { cn } from "@/lib/utils";

/**
 * The page's own loading time, as this visitor's browser measured it.
 *
 * Shown only when there is a true number for this very page. Someone who came
 * from another page of the site never loaded this one from scratch, and a slow
 * line says more about their reception than about the website.
 */
const SLOWEST_SHOWN = 2500;

export function SpeedProof({
  t,
  lang,
  className,
  children,
}: {
  t: Pick<WebdesignCopy["speed"], "unit" | "label">;
  lang: string;
  className: string;
  /** The words beside the number. Passed in, so they stay out of the script. */
  children: ReactNode;
}) {
  const [ms, setMs] = useState<number | null>(null);
  useEffect(() => {
    // Arriving at the form or another anchor: a section that appears above it
    // would push it away in browsers that do not hold the scroll position.
    if (location.hash) return;
    const [load] = performance.getEntriesByType("navigation");
    const paint = performance.getEntriesByName("first-contentful-paint")[0];
    if (!(load && paint) || paint.startTime > SLOWEST_SHOWN) return;
    if (new URL(load.name).pathname !== window.location.pathname) return;
    setMs(paint.startTime);
  }, []);
  if (ms === null) return null;
  return (
    <section
      className={cn(
        className,
        "grid items-end gap-x-14 gap-y-8 lg:grid-cols-[7fr_5fr]",
      )}
    >
      <p
        role="img"
        aria-label={`${t.label}: ${(ms / 1000).toLocaleString(lang, { maximumFractionDigits: 2 })} ${t.unit}`}
        className="font-medium text-[clamp(7rem,24vw,19rem)] tabular-nums leading-[0.78] tracking-[-0.07em]"
      >
        {(ms / 1000).toLocaleString(lang, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}
        <span className="ml-[0.12em] font-normal text-[0.3em] text-muted-foreground tracking-normal">
          {t.unit}
        </span>
      </p>
      {children}
    </section>
  );
}
