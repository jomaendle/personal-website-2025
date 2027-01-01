import Image from "next/image";
import type { CSSProperties } from "react";
import type { PreviewCopy, PreviewStyle } from "@/lib/state/webdesign-copy";
import { cn } from "@/lib/utils";
import styles from "./webdesign.module.css";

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
  notice,
}: {
  style: PreviewStyle;
  copy: PreviewCopy;
  name: string;
  device: "wide" | "phone";
  active?: boolean;
  eager?: boolean;
  /** A message pinned across the top, when the business has news. */
  notice?: string;
}) {
  // A longest word that still fits on one line decides the type size.
  const longest = Math.max(...name.split(" ").map((word) => word.length), 4);
  const length = Math.max(name.length, 4);
  return (
    <div
      data-active={active}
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
        sizes={device === "wide" ? "(min-width: 700px) 92vw, 160vw" : "620px"}
        loading={eager ? "eager" : "lazy"}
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
