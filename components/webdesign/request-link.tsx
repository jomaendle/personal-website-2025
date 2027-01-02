"use client";

import type { ReactNode } from "react";
import { JumpLink } from "@/components/webdesign/jump-link";
import type { ProjectType } from "@/lib/state/webdesign-copy";

/** React only notices a value set from outside if it goes past its own setter. */
function setValue(
  field: HTMLTextAreaElement | HTMLSelectElement | null,
  value: string,
) {
  if (!field) return;
  Object.getOwnPropertyDescriptor(
    Object.getPrototypeOf(field),
    "value",
  )?.set?.call(field, value);
  field.dispatchEvent(new Event("input", { bubbles: true }));
}

/**
 * Jumps to the request form with the matching choice already made: the project
 * type, the course, or the first words of the message. Of a message it only
 * ever replaces the words it put there itself, never what someone typed.
 */
export function RequestLink({
  type,
  course,
  message,
  className,
  children,
}: {
  type: ProjectType;
  course?: string;
  message?: string;
  className?: string;
  children: ReactNode;
}) {
  const prepare = () => {
    const option = document.querySelector<HTMLInputElement>(
      `input[type="radio"][name="projectType"][value="${type}"]`,
    );
    if (option) option.checked = true;
    if (course) setValue(document.querySelector("#project-course"), course);

    const field =
      document.querySelector<HTMLTextAreaElement>("#project-message");
    if (!(message && field)) return;
    // Emptied by hand, the field is free for a new choice again.
    const opening = field.value ? (field.dataset.opening ?? "") : "";
    if (!field.value.startsWith(opening)) return;
    if (!opening && field.value) return;
    setValue(field, message + field.value.slice(opening.length));
    field.dataset.opening = message;
  };
  return (
    <JumpLink href="#projekt" className={className} onClick={prepare}>
      {children}
    </JumpLink>
  );
}
