"use client";

import { type CSSProperties, type ReactNode, useRef } from "react";
import { useOnScreen } from "@/lib/motion";
import styles from "./bootcamp.module.css";

/**
 * The two pictures of the bootcamp. Day one is a single agent going round a
 * clean loop, day two is several agents whose work flows back into one line.
 * Light travels along the lines while the picture is on screen; at rest, and
 * with reduced motion, the picture is complete without it.
 */

function Art({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<SVGSVGElement>(null);
  useOnScreen(ref, (on) => ref.current?.toggleAttribute("data-run", on), {
    pauseWhenTabHidden: true,
  });
  return (
    <svg
      ref={ref}
      viewBox="0 0 600 440"
      role="img"
      aria-label={label}
      className={styles.art}
    >
      {children}
    </svg>
  );
}

/** A lit sphere, the one solid thing in each picture. */
function Orb({
  id,
  x,
  y,
  r,
  from,
  to,
}: {
  id: string;
  x: number;
  y: number;
  r: number;
  from: string;
  to: string;
}) {
  return (
    <>
      <defs>
        <radialGradient id={`${id}-body`} cx="34%" cy="26%" r="85%">
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.22" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </radialGradient>
        <radialGradient id={`${id}-halo`}>
          <stop offset="0.3" stopColor={from} stopOpacity="0.55" />
          <stop offset="1" stopColor={from} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r={r * 2.6} fill={`url(#${id}-halo)`} />
      <circle cx={x} cy={y} r={r} fill={`url(#${id}-body)`} />
    </>
  );
}

const CX = 300;
const CY = 220;
const R = 128;
/** Where each stop sits on the loop, and how its name hangs beside it. */
const STOPS = [
  { x: CX, y: CY - R, tx: CX, ty: CY - R - 30, anchor: "middle" },
  { x: CX + R, y: CY, tx: CX + R + 28, ty: CY + 8, anchor: "start" },
  { x: CX, y: CY + R, tx: CX, ty: CY + R + 46, anchor: "middle" },
  { x: CX - R, y: CY, tx: CX - R - 28, ty: CY + 8, anchor: "end" },
] as const;

export function LoopArt({ label, stops }: { label: string; stops: string[] }) {
  return (
    <Art label={label}>
      <defs>
        <linearGradient id="loop-tail" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#8fb2ff" stopOpacity="0" />
          <stop offset="1" stopColor="#dce7ff" />
        </linearGradient>
      </defs>
      <circle cx={CX} cy={CY} r={84} className={styles.ring} />
      <circle cx={CX} cy={CY} r={R} className={styles.rail} />
      <g className={styles.comet}>
        <path
          d={`M${CX - R} ${CY}A${R} ${R} 0 0 1 ${CX} ${CY - R}`}
          stroke="url(#loop-tail)"
          className={styles.tail}
        />
        <circle cx={CX} cy={CY - R} r="7" className={styles.head} />
      </g>
      <Orb id="agent" x={CX} y={CY} r={46} from="#8db0ff" to="#1b3fa6" />
      {STOPS.map((stop, i) => (
        <g key={stops[i]} style={{ "--i": i } as CSSProperties}>
          <circle cx={stop.x} cy={stop.y} r="13" className={styles.stop} />
          <text
            x={stop.tx}
            y={stop.ty}
            textAnchor={stop.anchor}
            className={styles.name}
          >
            {stops[i]}
          </text>
        </g>
      ))}
    </Art>
  );
}

/** One branch: its height, and the colour its light has. */
const LANES = [
  { y: 62, color: "#86a9ff", seconds: 5.2 },
  { y: 150, color: "#a996ff", seconds: 4.1 },
  { y: 290, color: "#6fd0e6", seconds: 4.7 },
  { y: 378, color: "#f3c77c", seconds: 5.9 },
] as const;
const START = 84;
const END = 500;

const branch = (y: number) =>
  `M${START} ${CY}C${START + 62} ${CY} ${START + 44} ${y} ${START + 116} ${y}H${END - 116}C${END - 44} ${y} ${END - 62} ${CY} ${END} ${CY}`;

export function MergeArt({ label, tasks }: { label: string; tasks: string[] }) {
  return (
    <Art label={label}>
      <path d={`M0 ${CY}H600`} className={styles.rail} />
      {LANES.map((lane, i) => (
        <g
          key={lane.y}
          style={
            {
              "--c": lane.color,
              "--s": `${lane.seconds}s`,
              "--d": `${i * -1.3}s`,
            } as CSSProperties
          }
        >
          <path d={branch(lane.y)} className={styles.branchGlow} />
          <path d={branch(lane.y)} className={styles.branch} />
          <path d={branch(lane.y)} pathLength={100} className={styles.pulse} />
          <text
            x={(START + END) / 2}
            y={lane.y - 17}
            textAnchor="middle"
            className={styles.name}
          >
            {tasks[i]}
          </text>
        </g>
      ))}
      <circle cx={START} cy={CY} r="11" className={styles.stop} />
      <Orb id="merge" x={END} y={CY} r={30} from="#ffe3ad" to="#b06a12" />
    </Art>
  );
}
