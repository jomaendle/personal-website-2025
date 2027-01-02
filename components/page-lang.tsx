"use client";

import { useEffect } from "react";
import type { Lang } from "@/lib/state/business-copy";

/**
 * Names the page's language on `<html>` while it is open. The root layout is
 * shared by both languages and says `en`, which a screen reader would use for
 * the title of a German page.
 */
export function PageLang({ lang }: { lang: Lang }) {
  useEffect(() => {
    const root = document.documentElement;
    const before = root.lang;
    root.lang = lang;
    return () => {
      root.lang = before;
    };
  }, [lang]);
  return null;
}
