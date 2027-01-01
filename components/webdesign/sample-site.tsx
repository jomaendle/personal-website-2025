import Image from "next/image";
import type { CSSProperties } from "react";
import type { PreviewCopy, PreviewStyle } from "@/lib/state/webdesign-copy";
import { cn } from "@/lib/utils";
import styles from "./webdesign.module.css";

/* The browser window is hidden on phones, so it asks for next to nothing
   there instead of downloading a picture nobody sees. */
const WIDE_SIZES = "(min-width: 1472px) 1250px, (min-width: 768px) 84vw, 2px";
const PHONE_SIZES = "(min-width: 768px) 32vw, 400px";

/**
 * One sample website, as a picture: nothing inside is a control. It sizes
 * itself from its container, so the same component fills the browser window,
 * the phone in front of it and the small artboard further down the page.
 */
export function SampleSite({
  style,
  copy,
  name,
  device,
  active = true,
  eager = false,
  sizes,
  notice,
}: {
  style: PreviewStyle;
  copy: PreviewCopy;
  name: string;
  device: "wide" | "phone";
  active?: boolean;
  eager?: boolean;
  /** For places where the sample is smaller than in the hero. */
  sizes?: string;
  /** A message pinned across the top, when the business has news. */
  notice?: string;
}) {
  // A longest word that still fits on one line decides the type size.
  const longest = Math.max(...name.split(" ").map((word) => word.length), 4);
  const length = Math.max(name.length, 4);
  return (
    <div
      data-active={active}
      data-nosnippet=""
      className={cn(
        styles.site,
        styles[style],
        device === "wide" && styles.wide,
      )}
      style={{ "--len": length, "--word": longest } as CSSProperties}
    >
      <Image
        src={`/webdesign/sample-${style}.webp`}
        width={1600}
        height={1000}
        alt=""
        sizes={sizes ?? (device === "wide" ? WIDE_SIZES : PHONE_SIZES)}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        className={styles.art}
      />
      {notice ? (
        <p key={notice} className={styles.notice}>
          {notice}
        </p>
      ) : null}
      <div className={styles.siteNav}>
        <span className={styles.siteLogo}>{name}</span>
        {device === "wide" ? (
          <span className={styles.siteLinks}>
            {copy.nav.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </span>
        ) : (
          <span className={styles.burger} />
        )}
      </div>
      <div className={styles.siteMain}>
        <div className={styles.name}>{name}</div>
        <p className={styles.siteLine}>{copy.line}</p>
        <span className={styles.siteButton}>{copy.cta}</span>
      </div>
      {device === "wide" ? (
        <div className={styles.siteInfo}>
          {copy.info.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      ) : (
        <div className={styles.siteActions}>
          {copy.actions.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      )}
    </div>
  );
}
