import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import styles from "./webdesign.module.css";

/**
 * The icons of the three offer pages, drawn for them.
 *
 * One recipe: a 48 grid, a 2.25 line with round ends, corners of 6, and one
 * solid part in the colour of the offer. The solid part is always the thing
 * that changes for the customer: the slot that is taken, the sum that comes
 * out, the record that arrives.
 */
const SHAPES = {
  calendar: (
    <>
      <rect x="6" y="9" width="36" height="33" rx="7" />
      <path d="M6 19h36M16 5v8M32 5v8M14.5 27h.01M22 27h.01M14.5 34.5h.01M22 34.5h.01" />
      <rect data-solid="" x="27.5" y="23.5" width="10" height="14" rx="3" />
    </>
  ),
  calculator: (
    <>
      <rect x="9" y="5" width="30" height="38" rx="7" />
      <rect data-solid="" x="15" y="11" width="18" height="8.5" rx="2.5" />
      <path d="M16.5 27h.01M24 27h.01M31.5 27h.01M16.5 35h.01M24 35h.01M31.5 35h.01" />
    </>
  ),
  sync: (
    <>
      <path d="M5 12c0-2.8 4-5 9-5s9 2.2 9 5-4 5-9 5-9-2.2-9-5Zm0 0v22c0 2.8 4 5 9 5 1.8 0 3.5-.3 4.9-.8M5 23c0 2.8 4 5 9 5 1.8 0 3.5-.3 4.9-.8M23 12v6" />
      <rect data-solid="" x="27" y="22" width="16" height="19" rx="4" />
      <path d="M30 10h4.500A4.5 4.5 0 0 1 39 14.500V16m-3-2.5 3 3 3-3" />
    </>
  ),
  hire: (
    <>
      <circle cx="19" cy="16" r="8" />
      <path d="M5 42c0-8 6-13 14-13 4.5 0 8.4 1.6 11 4.3" />
      <circle data-solid="" cx="37" cy="33" r="8" />
      <path data-cut="" d="M37 29.500v7M33.5 33h7" />
    </>
  ),
  edit: (
    <>
      <path d="M42 20v-5a7 7 0 0 0-7-7H13a7 7 0 0 0-7 7v18a7 7 0 0 0 7 7h7M6 18h36M14 26h11M14 32h6" />
      <path
        data-solid=""
        d="m26.5 41.5 1.6-6.400L38 25.200a3.4 3.4 0 0 1 4.8 4.800l-9.9 9.9-6.4 1.600Z"
      />
    </>
  ),
  search: (
    <>
      <circle cx="21" cy="21" r="15" />
      <path d="m32 32 10 10" />
      <path
        data-solid=""
        d="M21 12.500c1 5.3 3.2 7.5 8.5 8.5-5.3 1-7.5 3.2-8.5 8.5-1-5.3-3.2-7.5-8.5-8.5 5.3-1 7.5-3.2 8.5-8.500Z"
      />
    </>
  ),
  lock: (
    <>
      <path d="M14 21v-5.500a10 10 0 0 1 20 0V21" />
      <rect x="7" y="21" width="34" height="22" rx="7" />
      <circle data-solid="" cx="24" cy="32" r="4.5" />
    </>
  ),
  users: (
    <>
      <circle cx="18" cy="17" r="7.5" />
      <path d="M5 41c0-7.5 5.5-12 13-12s13 4.5 13 12" />
      <circle data-solid="" cx="36" cy="14" r="6" />
      <path d="M36 26c4.5.6 7.5 4 7.5 9" />
    </>
  ),
  card: (
    <>
      <rect x="4" y="10" width="40" height="29" rx="7" />
      <path d="M4 20h40M29 31h7" />
      <rect data-solid="" x="11" y="27" width="11" height="7" rx="2.5" />
    </>
  ),
  panel: (
    <>
      <path d="M6 13h16M36 13h6M6 35h4M24 35h18M6 24h26" />
      <circle data-solid="" cx="29" cy="13" r="6" />
      <circle cx="17" cy="35" r="5.5" />
      <path d="M39 24h3" />
    </>
  ),
  database: (
    <>
      <path d="M8 12c0-3.6 7.2-6.5 16-6.500S40 8.4 40 12s-7.2 6.5-16 6.500S8 15.6 8 12Zm0 0v24c0 3.6 7.2 6.5 16 6.500S40 39.6 40 36V12" />
      <path
        data-solid=""
        d="M8 23.500c3 2.6 9 4 16 4s13-1.4 16-4v5.500c0 3.6-7.2 6.5-16 6.500S8 32.6 8 29Z"
      />
    </>
  ),
  spark: (
    <>
      <path d="M13 7h22a7 7 0 0 1 7 7v15a7 7 0 0 1-7 7H24l-10 7v-7h-1a7 7 0 0 1-7-7V14a7 7 0 0 1 7-7Z" />
      <path
        data-solid=""
        d="M24 11.500c1.2 6.3 3.7 8.8 10 10-6.3 1.2-8.8 3.7-10 10-1.2-6.3-3.7-8.8-10-10 6.3-1.2 8.8-3.7 10-10Z"
      />
    </>
  ),
  shield: (
    <>
      <path d="M24 4.5 40 10v12c0 10.5-6.5 17.5-16 21.500C14.5 39.5 8 32.5 8 22V10Z" />
      <circle data-solid="" cx="24" cy="23" r="8.5" />
      <path data-cut="" d="m20 23.2 2.9 2.9 5.2-5.6" />
    </>
  ),
  backup: (
    <>
      <path d="M8.5 17A17.5 17.5 0 1 1 6.5 27M7 7.500V17h9.5" />
      <circle data-solid="" cx="24" cy="24" r="8.5" />
      <path data-cut="" d="M24 19.500V24l3 2" />
    </>
  ),
  care: (
    <>
      <path d="M41.5 13.500a10.5 10.5 0 0 1-14 13.800L15 40a5 5 0 0 1-7-7l12.7-12.500a10.5 10.5 0 0 1 13.8-14L28 13l1.3 5.700L35 20Z" />
      <circle data-solid="" cx="36" cy="37" r="6" />
    </>
  ),
  terminal: (
    <>
      <rect x="5" y="8" width="38" height="32" rx="7" />
      <path d="m13 18 6 6-6 6" />
      <rect data-solid="" x="23.5" y="26.5" width="12" height="5.5" rx="2" />
    </>
  ),
  brackets: (
    <>
      <path d="M16 8C9 8 13 22 5 24c8 2 4 16 11 16M32 8c7 0 3 14 11 16-8 2-4 16-11 16" />
      <path
        data-solid=""
        d="M24 15.500c1 5.3 3.2 7.5 8.5 8.5-5.3 1-7.5 3.2-8.5 8.5-1-5.3-3.2-7.5-8.5-8.5 5.3-1 7.5-3.2 8.5-8.500Z"
      />
    </>
  ),
  lanes: (
    <>
      <path d="M8 24h7c6 0 5-14 12-14h5M15 24h14M15 24c6 0 5 14 12 14h5" />
      <circle cx="37.5" cy="10" r="5" />
      <circle cx="37.5" cy="38" r="5" />
      <circle data-solid="" cx="35.5" cy="24" r="6" />
    </>
  ),
  document: (
    <>
      <path d="M38 21V12a7 7 0 0 0-7-7H15a7 7 0 0 0-7 7v24a7 7 0 0 0 7 7h7M16 15h14M16 23h9M16 31h5" />
      <circle data-solid="" cx="35" cy="35" r="8.5" />
      <path data-cut="" d="m31 35.2 2.9 2.9 5.2-5.6" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof SHAPES;

export function Icon({
  name,
  className,
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      className={cn(styles.icon, className)}
    >
      {SHAPES[name]}
    </svg>
  );
}
