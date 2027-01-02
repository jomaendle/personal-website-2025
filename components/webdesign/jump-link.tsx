"use client";

import type { ReactNode } from "react";

/**
 * A link to a place on the same page that works every time.
 *
 * Once the address already ends in `#projekt`, a second click on a link there
 * only reaches the router, which breaks off the smooth scroll it started. So
 * that case is scrolled by hand; the first click stays the browser's.
 */
export function JumpLink({
  href,
  onClick,
  className,
  children,
}: {
  href: `#${string}`;
  onClick?: () => void;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={className}
      onClick={(event) => {
        onClick?.();
        if (location.hash !== href) return;
        event.preventDefault();
        document.getElementById(href.slice(1))?.scrollIntoView();
      }}
    >
      {children}
    </a>
  );
}
