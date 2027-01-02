"use client";

import Image from "next/image";
import { useState } from "react";
import { SampleSite } from "@/components/webdesign/sample-site";
import type { PreviewCopy, WebdesignCopy } from "@/lib/state/webdesign-copy";
import { cn } from "@/lib/utils";
import styles from "./webdesign.module.css";

/** Small working models of what each service does, instead of icons. */

const chip =
  "flex min-h-11 cursor-pointer items-center rounded-full border border-border-strong px-4 font-medium tabular-nums transition-colors hover:border-foreground has-checked:border-foreground has-checked:bg-foreground has-checked:text-background forced-colors:has-checked:outline-2 forced-colors:has-checked:outline-[Highlight] has-focus-visible:ring-2 has-focus-visible:ring-brand has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-background";

/** Pick a time on the left, the message arrives on the right. */
export function BookingModel({ t }: { t: WebdesignCopy["services"]["build"] }) {
  const [time, setTime] = useState(t.times[1] ?? "");
  return (
    <div className={cn(styles.model, styles.booking)}>
      <Image
        src="/webdesign/sample-restaurant.webp"
        width={1600}
        height={1000}
        alt=""
        sizes="(min-width: 1024px) 1100px, 150vw"
        className={styles.bookingArt}
      />
      <div className={styles.slip}>
        <p className="font-medium text-xl tracking-[-0.02em]">{t.booking}</p>
        <p className="flex gap-8 text-muted-foreground">
          <span>{t.day}</span>
          <span>{t.guests}</span>
        </p>
        <fieldset className="flex flex-wrap gap-2">
          <legend className="sr-only">{t.pick}</legend>
          {t.times.map((slot) => (
            <label key={slot} className={chip}>
              <input
                type="radio"
                name="booking-time"
                value={slot}
                checked={slot === time}
                onChange={() => setTime(slot)}
                className="sr-only"
              />
              {slot}
            </label>
          ))}
        </fieldset>
      </div>
      <div className={cn(styles.slip, styles.slipFront)}>
        <p className="text-muted-foreground text-sm">{t.inbox}</p>
        <div aria-live="polite">
          <div key={time} className={styles.arrive}>
            <p className="font-medium">{t.subject}</p>
            <p className="tabular-nums">{t.detail.replace("{time}", time)}</p>
            <p className="text-muted-foreground">{t.from}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Pick an email, see the change on the website. */
export function CareModel({
  t,
  sample,
}: {
  t: WebdesignCopy["services"]["care"];
  sample: PreviewCopy;
}) {
  const [index, setIndex] = useState(0);
  return (
    <div className={styles.model}>
      <fieldset className={cn(styles.slip, styles.mails)}>
        <legend className="sr-only">{t.pick}</legend>
        <p aria-hidden="true" className="text-muted-foreground text-sm">
          {t.to}
        </p>
        {t.requests.map((request, i) => (
          <label key={request.mail} className={styles.mail}>
            <input
              type="radio"
              name="care-mail"
              checked={i === index}
              onChange={() => setIndex(i)}
              className="sr-only"
            />
            {request.mail}
          </label>
        ))}
      </fieldset>
      <div className={styles.mini}>
        <p aria-live="polite" className="sr-only">
          {t.result}: {t.requests[index]?.notice}
        </p>
        <div aria-hidden="true" className={styles.miniSite}>
          <SampleSite
            style="florist"
            copy={sample}
            name={sample.name}
            device="wide"
            sizes="(min-width: 1024px) 46vw, 90vw"
            notice={t.requests[index]?.notice}
          />
        </div>
      </div>
    </div>
  );
}

/** Switch a cake off in the admin area, and it leaves the website. */
export function EditModel({
  t,
  sample,
}: {
  t: WebdesignCopy["services"]["edit"];
  sample: PreviewCopy;
}) {
  const [off, setOff] = useState(() =>
    t.items.filter((item) => item.off).map((item) => item.name),
  );
  const onSale = t.items.filter((item) => !off.includes(item.name));
  const toggle = (name: string) =>
    setOff((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name],
    );
  return (
    <>
      <fieldset className={cn(styles.slip, styles.admin)}>
        <legend className="sr-only">{t.heading}</legend>
        <p aria-hidden="true" className="text-muted-foreground text-sm">
          {t.panel}
        </p>
        <p
          aria-hidden="true"
          className="font-medium text-xl tracking-[-0.02em]"
        >
          {t.heading}
        </p>
        <div>
          {t.items.map((item) => (
            <label key={item.name} className={styles.adminRow}>
              <span className="mr-auto">{item.name}</span>
              <span className="text-muted-foreground tabular-nums">
                {item.price}
              </span>
              <input
                type="checkbox"
                checked={!off.includes(item.name)}
                onChange={() => toggle(item.name)}
                className={styles.switch}
              />
            </label>
          ))}
        </div>
      </fieldset>
      <div className={styles.editSite}>
        <p aria-live="polite" className="sr-only">
          {t.site}: {onSale.map((item) => item.name).join(", ") || t.empty}
        </p>
        <div aria-hidden="true">
          <SampleSite
            style="cafe"
            copy={sample}
            name={sample.name}
            device="wide"
            sizes="(min-width: 1024px) 60vw, 100vw"
            main={
              <>
                <p className={styles.menuTitle}>{t.heading}</p>
                <div className={styles.menu}>
                  {t.items.map((item) => (
                    <div
                      key={item.name}
                      data-off={off.includes(item.name) || undefined}
                      className={styles.menuRow}
                    >
                      <p>
                        <span>{item.name}</span>
                        <span>{item.price}</span>
                      </p>
                    </div>
                  ))}
                  <div
                    data-off={onSale.length > 0 || undefined}
                    className={styles.menuRow}
                  >
                    <p>{t.empty}</p>
                  </div>
                </div>
              </>
            }
          />
        </div>
      </div>
    </>
  );
}
