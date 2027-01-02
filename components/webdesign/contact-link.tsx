"use client";

import { track } from "@vercel/analytics";
import { usePlausible } from "next-plausible";
import type { ReactNode } from "react";

/** A way to reach me other than the form, counted when it is used. */
export function ContactLink({
  via,
  href,
  newTab = false,
  className,
  children,
}: {
  via: "email" | "booking" | "phone";
  href: string;
  newTab?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const plausible = usePlausible();
  return (
    <a
      href={href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      className={className}
      onClick={() => {
        plausible("Contact click", { props: { via } });
        track("Contact click", { via });
      }}
    >
      {children}
    </a>
  );
}
