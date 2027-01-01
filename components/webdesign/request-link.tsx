"use client";

import type { ReactNode } from "react";
import type { ProjectType } from "@/lib/state/webdesign-copy";

/**
 * Jumps to the request form with the matching project type already chosen, and
 * the first words of the message if there are any. It never overwrites what
 * someone typed, only an opening it put there itself.
 */
export function RequestLink({
  type,
  message,
  className,
  children,
}: {
  type: ProjectType;
  message?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    // biome-ignore lint/a11y/useValidAnchor: it does navigate, to the form; the handler only picks the type on the way
    <a
      href="#projekt"
      className={className}
      onClick={() => {
        const option = document.querySelector<HTMLInputElement>(
          `input[name="projectType"][value="${type}"]`,
        );
        if (option) option.checked = true;
        const field = document.querySelector<HTMLTextAreaElement>(
          'textarea[name="message"]',
        );
        if (!(message && field)) return;
        if (field.value === "" || field.value === field.dataset.opening) {
          field.value = message;
          field.dataset.opening = message;
        }
      }}
    >
      {children}
    </a>
  );
}
