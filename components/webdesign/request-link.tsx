"use client";

import type { ReactNode } from "react";
import type { ProjectType } from "@/lib/state/webdesign-copy";

/** Jumps to the request form with the matching project type already chosen. */
export function RequestLink({
  type,
  className,
  children,
}: {
  type: ProjectType;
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
      }}
    >
      {children}
    </a>
  );
}
