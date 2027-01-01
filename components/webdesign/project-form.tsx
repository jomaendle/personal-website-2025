"use client";

import { track } from "@vercel/analytics";
import { usePlausible } from "next-plausible";
import { Link } from "next-view-transitions";
import { type FormEvent, useRef, useState } from "react";
import { isValidEmail } from "@/lib/email-validation";
import type { Lang } from "@/lib/state/business-copy";
import { type ProjectType, WEBDESIGN_COPY } from "@/lib/state/webdesign-copy";
import { cn } from "@/lib/utils";

/**
 * The request form on /webdesign, posting to `/api/inquiry`.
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
  lang,
  types,
  placeholder,
}: {
  lang: Lang;
  /** What can be asked for here. A choice appears only when there is one. */
  types: ProjectType[];
  placeholder?: string;
}) {
  const t = WEBDESIGN_COPY[lang].form;
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">(
    "idle",
  );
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
    const campaign = new URLSearchParams(location.search).get("utm_campaign");

    inFlight.current = true;
    setStatus("sending");
    const ok = await fetch("/api/inquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...values,
        lang,
        source: SOURCES[types[0] ?? "website"],
        campaign,
      }),
    })
      .then((res) => res.ok)
      .catch(() => false);
    inFlight.current = false;
    setStatus(ok ? "sent" : "failed");
    if (ok) {
      const props = {
        type: values.projectType ?? "website",
        lang,
        campaign: campaign ?? "none",
      };
      plausible("Project request", { props });
      track("Project request", props);
      form.reset();
    }
  };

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

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-6">
      {types.length > 1 ? (
        <fieldset>
          <legend className="mb-3 font-medium">{t.type}</legend>
          <div className="flex flex-wrap gap-2">
            {types.map((type) => (
              <label
                key={type}
                className="flex min-h-11 cursor-pointer items-center rounded-full border border-border-strong px-5 transition-colors hover:border-foreground has-checked:border-foreground has-checked:bg-foreground has-checked:text-background has-focus-visible:ring-2 has-focus-visible:ring-brand has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-background"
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
        disabled={status === "sending"}
        className="inline-flex min-h-14 items-center justify-center rounded-full bg-foreground px-9 font-medium text-background text-lg transition-opacity hover:opacity-90 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-60 sm:self-start"
      >
        {status === "sending" ? t.submitting : t.submit}
      </button>

      {/* Mounted from the first render, so the message is announced. */}
      <p
        role="status"
        className={cn(
          "empty:hidden",
          (status === "sent" || status === "failed") &&
            "rounded-lg border px-4 py-3",
          status === "sent" && "border-brand",
          status === "failed" && "border-destructive",
        )}
      >
        {status === "sent" && t.success}
        {status === "failed" && t.error}
      </p>

      <p className="text-muted-foreground text-sm">
        {t.privacy}{" "}
        <Link href="/datenschutz" className="underline hover:text-brand">
          {t.privacyLink}
        </Link>
        .
      </p>
    </form>
  );
}
