"use client";

import { LazyMotion, MotionConfig } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** Pages without a single `m` component. They would load the runtime in vain. */
const STILL_PAGES = /^\/(webdesign|web-apps|ki-schulung)(\/en)?$/;

/** Loads the runtime once, when `open` is called for the first time. */
function gatedFeatures() {
  let open = () => {};
  const needed = new Promise<void>((resolve) => {
    open = resolve;
  });
  return {
    open: () => open(),
    load: () =>
      needed.then(() => import("./motion-features")).then((mod) => mod.default),
  };
}

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const still = STILL_PAGES.test(usePathname() ?? "");
  const [features] = useState(gatedFeatures);
  useEffect(() => {
    if (!still) features.open();
  }, [still, features]);
  return (
    // LazyMotion + `m` components (instead of `motion`) keep the full
    // framer-motion runtime out of the shared chunk; the domMax feature set
    // (loaded async, off the critical path) covers everything this site uses,
    // including the blog list's `layout` animations. `strict` throws in dev
    // if a full `motion` component sneaks back in and silently reinflates
    // every page's bundle.
    //
    // reducedMotion="user" makes every Framer Motion animation respect the
    // OS "reduce motion" setting (transforms/layout are skipped, opacity is
    // kept). CSS-based animations are handled globally in globals.css.
    <LazyMotion features={features.load} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
