"use client";

import { track } from "@vercel/analytics";
import { usePlausible } from "next-plausible";
import { Link } from "next-view-transitions";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { ContactLink } from "@/components/webdesign/contact-link";
import { SITE } from "@/lib/config/site";
import { isValidEmail } from "@/lib/email-validation";
import type { Lang } from "@/lib/state/business-copy";
import type { ProjectType, WebdesignCopy } from "@/lib/state/webdesign-copy";
import { cn } from "@/lib/utils";

/**
 * The request form on the three offer pages, posting to `/api/inquiry`.
 *
 * Uncontrolled on purpose: nothing on the page depends on a value while it is
 * being typed, so the form reads its fields once, on submit. A failed send
 * leaves every field as the visitor left it.
 */

type Field = "name" | "email" | "message";
type Errors = Partial<Record<Field, string>>;

// 16px text keeps iOS Safari from zooming in on focus.
const inputClass =
  "w-full min-h-12 rounded-xl border border-border-strong bg-transparent px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus-visible:border-brand focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand aria-invalid:border-destructive";

/** Which page a request came from, as `/api/inquiry` names it. */
const SOURCES: Record<ProjectType, string> = {
  website: "webdesign",
  app: "webapps",
  takeover: "webapps",
  training: "training",
};

function validate(
  values: Record<string, string>,
  messages: Record<Field, string>,
): Errors {
  const errors: Errors = {};
  if ((values.name ?? "").trim().length < 2) errors.name = messages.name;
  if (!isValidEmail((values.email ?? "").trim())) errors.email = messages.email;
  if ((values.message ?? "").trim().length < 10)
    errors.message = messages.message;
  return errors;
}

export function ProjectForm({
  t,
  booking,
  lang,
  types,
  courses = [],
  placeholder,
}: {
  /** Passed in, so the browser does not load the copy of whole pages. */
  t: WebdesignCopy["form"];
  /** Label of the link to the calendar, offered once the request is sent. */
  booking: string;
  lang: Lang;
  /** What can be asked for here. A choice appears only when there is one. */
  types: ProjectType[];
  /** Names of the courses to choose from, on the training pages. */
  courses?: string[];
  placeholder?: string;
}) {
  const [status, setStatus] = useState<
    "idle" | "sending" | "sent" | "failed" | "tooMany"
  >("idle");
  const thanks = useRef<HTMLHeadingElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  // State lands a render late; the ref stops a double click from sending twice.
  const inFlight = useRef(false);
  const plausible = usePlausible();

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (inFlight.current) return;
    const form = event.currentTarget;
    const values = Object.fromEntries(
      [...new FormData(form)].map(([key, value]) => [key, String(value)]),
    );

    const found = validate(values, t.errors);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      setStatus("idle");
      document.getElementById(`project-${first}`)?.focus();
      return;
    }

    // Which ad led here. Read from the address, so nothing is stored in the
    // visitor's browser.
    const campaign = new URLSearchParams(location.search)
      .get("utm_campaign")
      ?.slice(0, 80);

    inFlight.current = true;
    setStatus("sending");
    const code = await fetch("/api/inquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...values,
        campaign,
      }),
    })
      .then((res) => res.status)
      .catch(() => 0);
    inFlight.current = false;
    if (code === 200) {
      setStatus("sent");
      const props = {
        type: values.projectType ?? "website",
        lang,
        campaign: campaign ?? "none",
      };
      plausible("Project request", { props });
      track("Project request", props);
    } else setStatus(code === 429 ? "tooMany" : "failed");
  };

  useEffect(() => {
    if (status !== "sent") return;
    thanks.current?.focus({ preventScroll: true });
    thanks.current?.scrollIntoView({ block: "center" });
  }, [status]);

  const field = (name: Field) => ({
    id: `project-${name}`,
    name,
    required: true,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `project-${name}-error` : undefined,
    onChange: () =>
      errors[name] && setErrors((prev) => ({ ...prev, [name]: undefined })),
  });
  const errorText = (name: Field) =>
    errors[name] && (
      <p id={`project-${name}-error`} className="text-destructive text-sm">
        {errors[name]}
      </p>
    );

  if (status === "sent") {
    return (
      <div className="flex flex-col gap-5 rounded-[1.75rem] border border-border-strong p-7 sm:p-10">
        <h3
          ref={thanks}
          tabIndex={-1}
          className="text-balance font-medium text-3xl leading-tight tracking-[-0.03em] focus:outline-hidden sm:text-4xl"
        >
          {t.success}
        </h3>
        <p className="max-w-[40ch] text-lg text-muted-foreground leading-relaxed">
          {t.successText}
        </p>
        <ContactLink
          via="booking"
          href={SITE.contact.booking}
          newTab
          className="inline-flex min-h-14 items-center self-start rounded-full bg-foreground px-8 font-medium text-background text-lg transition-opacity hover:opacity-85 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          {booking}
        </ContactLink>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      // For a visitor without JavaScript, or one who is faster than it.
      method="post"
      action="/api/inquiry"
      // The browser's own checks stay on until this script can replace them.
      ref={(form) => {
        if (form) form.noValidate = true;
      }}
      className="flex flex-col gap-6"
    >
      {types.length > 1 ? (
        <fieldset>
          <legend className="mb-3 font-medium">{t.type}</legend>
          <div className="flex flex-wrap gap-2">
            {types.map((type) => (
              <label
                key={type}
                className="flex min-h-11 cursor-pointer items-center rounded-full border border-border-strong px-5 transition-colors hover:border-foreground has-checked:border-foreground has-checked:bg-foreground has-checked:text-background has-focus-visible:ring-2 has-focus-visible:ring-brand has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-background forced-colors:has-checked:outline-2 forced-colors:has-checked:outline-[Highlight]"
              >
                <input
                  type="radio"
                  name="projectType"
                  value={type}
                  defaultChecked={type === types[0]}
                  className="sr-only"
                />
                {t.types[type]}
              </label>
            ))}
          </div>
        </fieldset>
      ) : (
        <input type="hidden" name="projectType" value={types[0]} />
      )}

      {courses.length > 0 && (
        <div className="flex flex-col gap-2">
          <label htmlFor="project-course" className="font-medium">
            {t.course}
          </label>
          <select
            id="project-course"
            name="course"
            defaultValue=""
            className={cn(inputClass, "cursor-pointer bg-background")}
          >
            <option value="">{t.courseOpen}</option>
            {courses.map((course) => (
              <option key={course}>{course}</option>
            ))}
          </select>
        </div>
      )}

      <input type="hidden" name="lang" value={lang} />
      <input
        type="hidden"
        name="source"
        value={SOURCES[types[0] ?? "website"]}
      />
      {/* For scripts that fill every field. People never reach it. The name
          means nothing on purpose: a browser or password manager that filled
          it in would make a real request disappear. */}
      <input
        type="text"
        name="hp_check"
        data-1p-ignore=""
        data-bwignore=""
        data-lpignore="true"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[999rem] size-px"
      />

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="project-name" className="font-medium">
            {t.name}
          </label>
          <input
            {...field("name")}
            autoComplete="name"
            maxLength={100}
            className={inputClass}
          />
          {errorText("name")}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="project-email" className="font-medium">
            {t.email}
          </label>
          <input
            {...field("email")}
            type="email"
            autoComplete="email"
            maxLength={254}
            className={inputClass}
          />
          {errorText("email")}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="project-phone" className="font-medium">
          {t.phone}{" "}
          <span className="font-normal text-muted-foreground">
            ({t.optional})
          </span>
        </label>
        <input
          id="project-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          maxLength={40}
          aria-describedby="project-phone-hint"
          className={inputClass}
        />
        <p id="project-phone-hint" className="text-muted-foreground">
          {t.phoneHint}
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="project-message" className="font-medium">
          {t.message}
        </label>
        <textarea
          {...field("message")}
          rows={5}
          maxLength={2000}
          placeholder={placeholder ?? t.messagePlaceholder}
          className={cn(inputClass, "resize-y")}
        />
        {errorText("message")}
      </div>

      <button
        type="submit"
        aria-disabled={status === "sending"}
        className="inline-flex min-h-14 items-center justify-center rounded-full bg-foreground px-9 font-medium text-background text-lg transition-opacity hover:opacity-90 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background aria-disabled:opacity-60 sm:self-start"
      >
        {status === "sending" ? t.submitting : t.submit}
      </button>

      <noscript>
        <p>{t.noScript}</p>
      </noscript>

      {/* Always in the page and never hidden, or screen readers would miss the
          message when it arrives. */}
      <div role="status" className="empty:-mt-6">
        {(status === "failed" || status === "tooMany") && (
          <p className="rounded-lg border border-destructive px-4 py-3">
            {status === "failed" ? t.error : t.tooMany}{" "}
            <a
              href={`mailto:${SITE.contact.email}`}
              className="underline underline-offset-4"
            >
              {SITE.contact.email}
            </a>
            .
          </p>
        )}
      </div>

      <p className="text-muted-foreground text-sm">
        {t.privacy}{" "}
        <Link
          href="/datenschutz"
          prefetch={false}
          className="underline hover:text-brand"
        >
          {t.privacyLink}
        </Link>
        .
      </p>
    </form>
  );
}
