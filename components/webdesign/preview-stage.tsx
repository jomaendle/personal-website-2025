"use client";

import { useEffect, useState } from "react";
import { SampleSite } from "@/components/webdesign/sample-site";
import type { Lang } from "@/lib/state/business-copy";
import {
  PREVIEW_STYLES,
  type PreviewStyle,
  WEBDESIGN_COPY,
} from "@/lib/state/webdesign-copy";
import { cn } from "@/lib/utils";
import styles from "./webdesign.module.css";

/**
 * The preview at the top of /webdesign: type a name, pick a trade, see a site
 * on a computer and a phone at once.
 *
 * It replaces a paragraph about being able to design for different businesses.
 * The first sample is server-rendered, so without JavaScript it is simply a
 * picture of a website. The photographs are rendered in
 * 3D for this page, no stock material.
 */

const UMLAUTS: Record<string, string> = { ä: "ae", ö: "oe", ü: "ue", ß: "ss" };

/** "Café Müller" becomes "cafe-mueller", for the sample's address bar. */
function toAddress(name: string): string {
  return name
    .toLowerCase()
    .replace(/[äöüß]/g, (char) => UMLAUTS[char] ?? char)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function PreviewStage({ lang }: { lang: Lang }) {
  const t = WEBDESIGN_COPY[lang].preview;
  const [typed, setTyped] = useState("");
  const [active, setActive] = useState<PreviewStyle>("restaurant");
  // No wipe on the first paint, only once the visitor picks something.
  const [first, setFirst] = useState(true);

  // Only the first sample ships with the page. The other two, with their
  // pictures and fonts, follow once everything else has loaded, or the moment
  // someone uses the picker.
  const [all, setAll] = useState(false);
  useEffect(() => {
    let timer = 0;
    const later = () => {
      timer = window.setTimeout(() => setAll(true), 2500);
    };
    if (document.readyState === "complete") later();
    else window.addEventListener("load", later, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", later);
    };
  }, []);

  const own = typed.trim();
  const nameFor = (style: PreviewStyle) => own || t.styles[style].name;
  const name = nameFor(active);

  /** Carries the name into the request form further down. */
  const handOver = () => {
    const field = document.getElementById("project-company");
    if (own && field instanceof HTMLInputElement) field.value = own;
  };

  const samples = (device: "wide" | "phone") =>
    PREVIEW_STYLES.filter((style) => all || style === active).map((style) => (
      <SampleSite
        key={style}
        style={style}
        copy={t.styles[style]}
        name={nameFor(style)}
        device={device}
        active={style === active}
        eager={first && style === active}
      />
    ));

  return (
    <div className={cn(styles.preview, "flex flex-col")} data-style={active}>
      <div className="flex flex-col gap-x-10 gap-y-5 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-1 flex-col gap-1">
          <label htmlFor="preview-name" className="text-muted-foreground">
            {t.label}
          </label>
          <input
            id="preview-name"
            value={typed}
            onChange={(event) => setTyped(event.target.value)}
            placeholder={t.placeholder}
            maxLength={28}
            autoComplete="off"
            spellCheck={false}
            className="w-full max-w-[22ch] border-foreground border-b-2 bg-transparent pb-1.5 font-medium text-[clamp(1.75rem,2.9vw,2.5rem)] leading-tight tracking-[-0.03em] transition-colors placeholder:text-muted-foreground/70 focus-visible:border-brand focus-visible:outline-hidden"
          />
        </div>
        <fieldset className="flex w-full rounded-full bg-card p-1 md:w-auto">
          <legend className="sr-only">{t.group}</legend>
          {PREVIEW_STYLES.map((style) => (
            <label
              key={style}
              className="flex min-h-11 flex-1 cursor-pointer items-center justify-center whitespace-nowrap rounded-full px-2 font-medium text-[clamp(0.8rem,4vw,1rem)] text-muted-foreground transition-colors hover:text-foreground has-checked:bg-foreground has-checked:text-background has-focus-visible:ring-2 has-focus-visible:ring-brand has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-background sm:px-5 min-[23rem]:px-3"
            >
              <input
                type="radio"
                name="preview-style"
                value={style}
                checked={active === style}
                onFocus={() => setAll(true)}
                onChange={() => {
                  setAll(true);
                  setFirst(false);
                  setActive(style);
                }}
                className="sr-only"
              />
              {t.styles[style].tab}
            </label>
          ))}
        </fieldset>
      </div>

      {/* A picture of a website: nothing inside is a control, so it is
          announced as one image that names what it shows. */}
      <div
        role="img"
        aria-label={`${t.styles[active].tab}: ${name}. ${t.styles[active].line}`}
        data-first={first}
        className={styles.devices}
      >
        <div className={styles.browser}>
          <div className={styles.bar}>
            <span>{toAddress(name) || "\u2026"}.de</span>
          </div>
          <div className={styles.stage}>{samples("wide")}</div>
        </div>
        <div className={styles.phone}>
          <div className={styles.screen}>{samples("phone")}</div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-3">
        <p className="max-w-[60ch] text-muted-foreground">{t.hint}</p>
        {/* biome-ignore lint/a11y/useValidAnchor: it does navigate, to the form; the handler only fills in the name on the way */}
        <a
          href="#projekt"
          onClick={handOver}
          className="inline-flex min-h-11 items-center rounded font-medium text-lg underline decoration-2 underline-offset-[6px] hover:text-brand focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand"
        >
          {own ? t.request.replace("{name}", own) : t.requestBlank}
        </a>
      </div>
    </div>
  );
}
