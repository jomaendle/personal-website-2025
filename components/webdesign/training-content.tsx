import { TrainingStructuredData } from "@/components/structured-data";
import bootcamp from "@/components/webdesign/bootcamp.module.css";
import { LoopArt, MergeArt } from "@/components/webdesign/bootcamp-art";
import { Icon } from "@/components/webdesign/icon";
import {
  Contact,
  display,
  Faq,
  frame,
  Hero,
  lede,
  Offers,
  Person,
  Prices,
  Steps,
  StudioPage,
  textLink,
} from "@/components/webdesign/page-parts";
import { RequestLink } from "@/components/webdesign/request-link";
import {
  ExerciseModel,
  SizeModel,
  TopicsModel,
} from "@/components/webdesign/training-models";
import type { Lang } from "@/lib/state/business-copy";
import { TRAINING_COPY, type TrainingCopy } from "@/lib/state/training-copy";
import { cn } from "@/lib/utils";
import styles from "./webdesign.module.css";

function Courses({ t }: { t: TrainingCopy["courses"] }) {
  const { flagship } = t;
  return (
    <section
      id="kurse"
      className={cn(frame, "flex scroll-mt-24 flex-col gap-10 sm:gap-14")}
    >
      <div className="flex flex-col gap-5">
        <h2 className={display}>{t.heading}</h2>
        <p className={lede}>{t.lede}</p>
      </div>
      <div className="flex flex-col gap-6">
        <article id={flagship.id} className={cn(bootcamp.room, "scroll-mt-24")}>
          <div className="flex flex-col items-start gap-6 lg:items-center lg:text-center">
            <h3 className="text-balance font-medium text-[clamp(2.6rem,6vw,6rem)] leading-[0.94] tracking-[-0.055em]">
              {flagship.name}
            </h3>
            <p className="max-w-[44ch] text-balance text-xl leading-snug sm:text-2xl">
              {flagship.text}
            </p>
            <RequestLink
              type="training"
              course={flagship.name}
              className="mt-2 inline-flex min-h-14 items-center whitespace-nowrap rounded-full bg-white px-8 font-medium text-black text-lg transition-[opacity,scale] duration-150 ease-out hover:opacity-85 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4 active:scale-[0.97]"
            >
              {flagship.cta}
            </RequestLink>
          </div>
          <div className={bootcamp.days}>
            {flagship.days.map((day, i) => (
              <section key={day.name} className={bootcamp.day}>
                {i === 0 ? (
                  <LoopArt label={day.art.label} stops={day.art.names} />
                ) : (
                  <MergeArt label={day.art.label} tasks={day.art.names} />
                )}
                <div className={bootcamp.words}>
                  <h4 className="text-balance font-medium text-[clamp(1.6rem,2.5vw,2.4rem)] leading-[1.08] tracking-[-0.04em]">
                    <span className={cn(bootcamp.muted, "block")}>
                      {day.name}
                    </span>
                    {day.title}
                  </h4>
                  <ul
                    className={cn(
                      bootcamp.muted,
                      "flex flex-col gap-2 text-lg leading-snug",
                    )}
                  >
                    {day.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </section>
            ))}
          </div>
          <div className="flex flex-col gap-2 text-lg lg:items-center lg:text-center">
            <p className="max-w-[62ch] text-balance leading-snug">
              {flagship.result}
            </p>
            <p className={bootcamp.muted}>{flagship.facts}</p>
          </div>
        </article>
        <ul className="border-border border-b">
          {t.items.map((course) => (
            <li
              key={course.name}
              id={course.id}
              className="grid scroll-mt-24 items-center gap-x-10 gap-y-2 border-border border-t py-6 first:border-t-0 sm:grid-cols-[auto_1fr_auto] sm:py-7"
            >
              <Icon name={course.icon} className="mb-2 sm:mb-0" />
              <div className="flex flex-col gap-1.5">
                <h3 className="font-medium text-[clamp(1.4rem,2.2vw,2rem)] leading-tight tracking-[-0.03em]">
                  {course.name}
                </h3>
                <p className="text-lg text-muted-foreground">
                  {course.length}. {course.text}
                </p>
              </div>
              <RequestLink
                type="training"
                course={course.name}
                className={cn(textLink, "justify-self-start")}
              >
                {t.cta}
                <span className="sr-only">: {course.name}</span>
              </RequestLink>
            </li>
          ))}
        </ul>
        <p className="text-muted-foreground">{t.note}</p>
      </div>
    </section>
  );
}

/** TrainingContent: /ki-schulung and /ki-schulung/en, for whoever leads a team. */
export function TrainingContent({ lang }: { lang: Lang }) {
  const t = TRAINING_COPY[lang];
  return (
    <StudioPage t={t} lang={lang} current="training">
      <TrainingStructuredData lang={lang} />
      <Hero t={t.hero} tools={t.tools} lang={lang} secondHref="#kurse">
        <figure className="flex flex-col gap-5">
          <figcaption className="order-last text-muted-foreground">
            {t.exercise.caption}
          </figcaption>
          <div
            data-nosnippet=""
            className={cn(styles.apps, styles.training, "p-5 sm:p-12 lg:p-14")}
          >
            <ExerciseModel t={t.exercise} />
          </div>
        </figure>
      </Hero>
      <Courses t={t.courses} />
      <section className={cn(frame, "flex flex-col gap-10 sm:gap-14")}>
        <Person heading={t.trainer.heading} text={t.trainer.text} lang={lang} />
        <ul className="grid gap-x-10 gap-y-12 lg:grid-cols-3">
          {t.trainer.facts.map((fact) => (
            <li
              key={fact.title}
              className="flex flex-col gap-4 border-foreground border-t-2 pt-6"
            >
              <h3 className="flex flex-col gap-3 font-medium text-2xl tracking-[-0.03em]">
                <span className="whitespace-nowrap text-[clamp(3.25rem,5.4vw,5.5rem)] leading-none tracking-[-0.055em]">
                  {fact.figure}
                </span>
                {fact.title}
              </h3>
              <p className="max-w-[40ch] text-pretty text-lg text-muted-foreground leading-relaxed">
                {fact.text}
              </p>
            </li>
          ))}
        </ul>
        <dl className="grid gap-x-10 lg:grid-cols-3">
          {t.trainer.items.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-2 border-border border-t py-6"
            >
              <dt className="font-medium text-xl tracking-[-0.02em]">
                {item.title}
              </dt>
              <dd className="flex flex-col items-start gap-1 text-lg text-muted-foreground">
                {item.text}
                {item.link ? (
                  <a href={item.link.href} className={textLink}>
                    {item.link.label}
                  </a>
                ) : null}
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <section
        className={cn(
          frame,
          "grid items-center gap-x-14 gap-y-10 lg:grid-cols-[5fr_7fr]",
        )}
      >
        <div className="flex flex-col gap-7">
          <h2 className={display}>{t.topics.heading}</h2>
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
      <Prices t={t.prices} />
      <Faq t={t.faq} />
      <Contact
        heading={t.contact.heading}
        text={t.contact.lede}
        lang={lang}
        types={["training"]}
        courses={[
          t.courses.flagship.name,
          ...t.courses.items.map((course) => course.name),
        ]}
        placeholder={t.contact.placeholder}
      />
      <Offers lang={lang} current="training" />
    </StudioPage>
  );
}
