import { TrainingStructuredData } from "@/components/structured-data";
import {
  Contact,
  display,
  Faq,
  frame,
  Hero,
  Offers,
  Prices,
  Steps,
  StudioPage,
} from "@/components/webdesign/page-parts";
import {
  ExerciseModel,
  SizeModel,
  TopicsModel,
} from "@/components/webdesign/training-models";
import type { Lang } from "@/lib/state/business-copy";
import { TRAINING_COPY } from "@/lib/state/training-copy";
import { cn } from "@/lib/utils";
import styles from "./webdesign.module.css";

const heading =
  "text-balance font-medium text-[clamp(2.1rem,4.4vw,4rem)] leading-none tracking-[-0.045em]";

/** TrainingContent: /ki-schulung and /ki-schulung/en, for whoever leads a team. */
export function TrainingContent({ lang }: { lang: Lang }) {
  const t = TRAINING_COPY[lang];
  return (
    <StudioPage t={t} lang={lang} current="training">
      <TrainingStructuredData lang={lang} />
      <Hero t={t.hero}>
        <figure className="flex flex-col gap-5">
          <div
            className={cn(styles.apps, styles.training, "p-5 sm:p-12 lg:p-14")}
          >
            <ExerciseModel t={t.exercise} />
          </div>
          <figcaption className="text-muted-foreground">
            {t.exercise.caption}
          </figcaption>
        </figure>
      </Hero>
      <section
        className={cn(
          frame,
          "grid items-center gap-x-16 gap-y-10 lg:grid-cols-2",
        )}
      >
        <div className="flex flex-col gap-7">
          <h2 className={heading}>{t.topics.heading}</h2>
          <p className="max-w-[46ch] text-pretty text-lg text-muted-foreground leading-relaxed">
            {t.topics.text}
          </p>
        </div>
        <TopicsModel t={t.topics} />
      </section>
      <section className={cn(frame, "flex flex-col gap-10 sm:gap-14")}>
        <h2 className={display}>{t.size.heading}</h2>
        <SizeModel t={t.size} />
      </section>
      <Steps t={t.steps} />
      <section className={cn(frame, "grid gap-x-12 gap-y-10 lg:grid-cols-12")}>
        <div className="flex flex-col gap-7 lg:col-span-5">
          <h2 className={heading}>{t.trainer.heading}</h2>
          <p className="max-w-[40ch] text-pretty text-lg text-muted-foreground leading-relaxed">
            {t.trainer.text}
          </p>
        </div>
        <dl className="border-border border-b lg:col-span-7">
          {t.trainer.items.map((item) => (
            <div
              key={item.title}
              className="grid gap-x-10 gap-y-1 border-border border-t py-6 sm:grid-cols-[14rem_1fr]"
            >
              <dt className="font-medium text-xl tracking-[-0.02em]">
                {item.title}
              </dt>
              <dd className="text-lg text-muted-foreground">{item.text}</dd>
            </div>
          ))}
        </dl>
      </section>
      <Prices t={t.prices} />
      <Faq t={t.faq} />
      <Offers lang={lang} current="training" />
      <Contact
        heading={t.contact.heading}
        text={t.contact.lede}
        lang={lang}
        types={["training"]}
        placeholder={t.contact.placeholder}
      />
    </StudioPage>
  );
}
