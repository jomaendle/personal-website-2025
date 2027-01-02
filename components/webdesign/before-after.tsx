"use client";

import { type CSSProperties, useState } from "react";
import { SampleSite } from "@/components/webdesign/sample-site";
import type { PreviewCopy, WebdesignCopy } from "@/lib/state/webdesign-copy";
import styles from "./webdesign.module.css";

/**
 * An old website under a new one, with a handle between them.
 *
 * The handle is a native range input stretched over the picture, so dragging,
 * arrow keys and screen readers work without any pointer code of our own.
 */
export function BeforeAfter({
  t,
  sample,
}: {
  t: WebdesignCopy["compare"];
  sample: PreviewCopy;
}) {
  const [split, setSplit] = useState(38);
  return (
    <div
      className={styles.compare}
      style={{ "--split": `${split}%` } as CSSProperties}
    >
      <div aria-hidden="true" data-nosnippet="" className={styles.old}>
        <div className={styles.oldHead}>{sample.name}</div>
        <div className={styles.oldBody}>
          <div className={styles.oldNav}>
            {t.old.nav.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <div className={styles.oldMain}>
            <b>{t.old.welcome}</b>
            <p>{t.old.text}</p>
            <div className={styles.oldNews}>
              <b>{t.old.news}</b>
              <span>{t.old.newsText}</span>
            </div>
          </div>
        </div>
        <div className={styles.oldFoot}>{t.old.foot}</div>
      </div>
      <div aria-hidden="true" className={styles.fresh}>
        <SampleSite
          style="joiner"
          copy={sample}
          name={sample.name}
          device="wide"
          sizes="(min-width: 1472px) 1600px, (min-width: 700px) 110vw, (min-width: 430px) 640px, 400px"
        />
      </div>
      <span aria-hidden="true" className={styles.tagBefore}>
        {t.before}
      </span>
      <span aria-hidden="true" className={styles.tagAfter}>
        {t.after}
      </span>
      <input
        type="range"
        min={0}
        max={100}
        value={split}
        onChange={(event) => setSplit(Number(event.target.value))}
        aria-label={t.slider}
        aria-valuetext={`${t.before} ${split} %, ${t.after} ${100 - split} %`}
        className={styles.range}
      />
      <span aria-hidden="true" className={styles.handle} />
    </div>
  );
}
