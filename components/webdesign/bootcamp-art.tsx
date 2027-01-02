"use client";

import { type ReactNode, useRef } from "react";
import {
  bezier,
  decay,
  glow,
  HEIGHT,
  lightNames,
  type Point,
  type Rgb,
  ripple,
  type Scene,
  strokeLine,
  useLight,
  WIDTH,
} from "@/components/webdesign/bootcamp-light";
import styles from "./bootcamp.module.css";

/**
 * The two pictures of the bootcamp, each with a small story.
 *
 * Day one: an agent works through four steps. The light travels to a step,
 * stays there while the agent works on it, and moves on.
 * Day two: four agents set off together and arrive one after another. Once the
 * last one is in, the finished work leaves along the main line.
 */

/** Emil Kowalski's strong curve for things that move across the screen. */
const travel = bezier(0.77, 0, 0.175, 1);
/** Gentler, for long ways where the strong one would look like a jump. */
const glide = bezier(0.42, 0, 0.58, 1);

const WHITE: Rgb = [255, 255, 255];
const ICE: Rgb = [176, 202, 255];
const BLUE: Rgb = [96, 140, 255];
const GOLD: Rgb = [255, 205, 120];

function Picture({
  label,
  build,
  children,
}: {
  label: string;
  build: (svg: SVGSVGElement) => Scene;
  children: ReactNode;
}) {
  const frame = useRef<HTMLDivElement>(null);
  useLight(frame, build);
  return (
    <div ref={frame} role="img" aria-label={label} className={styles.picture}>
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden="true">
        {children}
      </svg>
      <canvas />
    </div>
  );
}

/** A field of fine dots that fades out towards the edges. */
function Dots({ id, x, y }: { id: string; x: number; y: number }) {
  return (
    <>
      <defs>
        <pattern
          id={`${id}-dots`}
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="10" cy="10" r="0.9" fill="#a9c1ff" />
        </pattern>
        <radialGradient
          id={`${id}-fade`}
          gradientUnits="userSpaceOnUse"
          cx={x}
          cy={y}
          r="290"
        >
          <stop offset="0.2" stopColor="#fff" stopOpacity="0.42" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id={`${id}-mask`}>
          <rect width={WIDTH} height={HEIGHT} fill={`url(#${id}-fade)`} />
        </mask>
      </defs>
      <rect
        width={WIDTH}
        height={HEIGHT}
        fill={`url(#${id}-dots)`}
        mask={`url(#${id}-mask)`}
      />
    </>
  );
}

/**
 * A ball of glass, lit from the upper left: body, light coming back from
 * below, a bright rim on the lit side and a small window in the highlight.
 */
function Orb({
  id,
  x,
  y,
  r,
  tones,
}: {
  id: string;
  x: number;
  y: number;
  r: number;
  /** Lit side, middle, shaded side, and the light from below. */
  tones: readonly [string, string, string, string];
}) {
  const [lit, middle, shade, bounce] = tones;
  return (
    <>
      <defs>
        <radialGradient id={`${id}-halo`}>
          <stop offset="0.3" stopColor={middle} stopOpacity="0.5" />
          <stop offset="0.5" stopColor={middle} stopOpacity="0.19" />
          <stop offset="0.74" stopColor={middle} stopOpacity="0.05" />
          <stop offset="1" stopColor={middle} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-body`} cx="0.36" cy="0.28" r="0.82">
          <stop offset="0" stopColor={lit} />
          <stop offset="0.38" stopColor={middle} />
          <stop offset="1" stopColor={shade} />
        </radialGradient>
        <radialGradient id={`${id}-bounce`} cx="0.62" cy="0.98" r="0.55">
          <stop offset="0" stopColor={bounce} stopOpacity="0.85" />
          <stop offset="1" stopColor={bounce} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-shine`}>
          <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="0.35" stopColor="#fff" stopOpacity="0.45" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-rim`} x1="0.2" y1="0" x2="0.75" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0.12" />
          <stop offset="0.7" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor={bounce} stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <circle cx={x} cy={y} r={r * 3} fill={`url(#${id}-halo)`} />
      <circle cx={x} cy={y} r={r} fill={`url(#${id}-body)`} />
      <circle cx={x} cy={y} r={r} fill={`url(#${id}-bounce)`} />
      <ellipse
        cx={x - r * 0.3}
        cy={y - r * 0.48}
        rx={r * 0.46}
        ry={r * 0.3}
        transform={`rotate(-32 ${x - r * 0.3} ${y - r * 0.48})`}
        fill={`url(#${id}-shine)`}
      />
      <circle
        cx={x}
        cy={y}
        r={r - 0.6}
        stroke={`url(#${id}-rim)`}
        strokeWidth="1.2"
      />
    </>
  );
}

/** A point on a line: dark inside, a bright edge, a soft one around it. */
function Stop({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <>
      <circle cx={x} cy={y} r={r + 5} className={styles.stopEdge} />
      <circle cx={x} cy={y} r={r} className={styles.stop} />
    </>
  );
}

/* ---- Day one ----------------------------------------------------------- */

const CX = 300;
const CY = 220;
const R = 132;
const ORB = 44;
const QUARTER = Math.PI / 2;

/** Seconds on the way to a step, and seconds spent there. */
const MOVE = 1.15;
const WORK = 1.05;

/** The dial: fine marks all around, with room left for the four stops. */
const TICKS = Array.from({ length: 96 }, (_, i) => (i / 96) * Math.PI * 2)
  .filter((angle) => {
    const near = angle % QUARTER;
    return Math.min(near, QUARTER - near) > 0.14;
  })
  .map((angle) => ({
    angle,
    cos: Math.cos(angle - QUARTER),
    sin: Math.sin(angle - QUARTER),
  }));

const round = (n: number) => Math.round(n * 100) / 100;
const dial = TICKS.map(
  ({ cos, sin }) =>
    `M${round(CX + cos * (R - 5))} ${round(CY + sin * (R - 5))}L${round(CX + cos * (R + 5))} ${round(CY + sin * (R + 5))}`,
).join("");

const STOPS = [
  { x: CX, y: CY - R, tx: CX, ty: CY - R - 32, anchor: "middle" },
  { x: CX + R, y: CY, tx: CX + R + 32, ty: CY + 8, anchor: "start" },
  { x: CX, y: CY + R, tx: CX, ty: CY + R + 47, anchor: "middle" },
  { x: CX - R, y: CY, tx: CX - R - 32, ty: CY + 8, anchor: "end" },
] as const;

function loopScene(svg: SVGSVGElement): Scene {
  const names = svg.querySelectorAll<SVGElement>("text");
  const lit: number[] = [];
  const heat = TICKS.map(() => 0);
  // Opens with the agent at work on the first step.
  let time = MOVE;
  return {
    frame(ctx, dt) {
      time = (time + dt) % (4 * (MOVE + WORK));
      // Each leg is the way to a step and the work on it.
      const leg = Math.floor(time / (MOVE + WORK));
      const into = time - leg * (MOVE + WORK);
      const head = (leg - 1 + travel(into / MOVE)) * QUARTER;
      const work = Math.max(0, into - MOVE) / WORK;
      const working = Math.sin(Math.min(1, work) * Math.PI);
      const x = CX + Math.sin(head) * R;
      const y = CY - Math.cos(head) * R;

      // Marks light up as the light goes past, and cool down behind it.
      const cool = decay(dt, 0.55);
      TICKS.forEach((tick, i) => {
        let gap = Math.abs((tick.angle - head) % (4 * QUARTER));
        gap = Math.min(gap, 4 * QUARTER - gap);
        const now = Math.exp(-((gap / 0.07) ** 2));
        const warm = Math.max((heat[i] ?? 0) * cool, into < MOVE ? now : 0);
        heat[i] = warm;
        if (warm < 0.01) return;
        const reach = 5 + 4 * warm;
        strokeLine(
          ctx,
          warm > 0.75 ? WHITE : ICE,
          [
            { x: CX + tick.cos * (R - reach), y: CY + tick.sin * (R - reach) },
            { x: CX + tick.cos * (R + reach), y: CY + tick.sin * (R + reach) },
          ],
          { alpha: warm, width: 2.4 },
        );
      });

      // While the agent works, a beam joins it to the step.
      if (working > 0.01) {
        const beam = ctx.createLinearGradient(CX, CY, x, y);
        beam.addColorStop(ORB / R, `rgba(176,202,255,0)`);
        beam.addColorStop(0.62, `rgba(176,202,255,${0.5 * working})`);
        beam.addColorStop(0.9, `rgba(255,255,255,${0.85 * working})`);
        ctx.beginPath();
        ctx.moveTo(CX, CY);
        ctx.lineTo(
          CX + Math.sin(head) * (R - 14),
          CY - Math.cos(head) * (R - 14),
        );
        ctx.strokeStyle = beam;
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      glow(ctx, BLUE, { x: CX, y: CY, r: 150 }, 0.34 * working);
      glow(ctx, BLUE, { x: x, y: y, r: 62 }, 0.75);
      glow(ctx, WHITE, { x: x, y: y, r: 17 }, 1);
      ripple(
        ctx,
        ICE,
        { x: x, y: y, from: 13, to: 44 },
        (into - MOVE * 0.86) / 0.95,
      );

      const near = (i: number) => {
        const gap = Math.abs(Math.sin((head - i * QUARTER) / 2));
        return Math.max(0, 1 - gap * 4);
      };
      lightNames(names, lit, near, dt);
    },
  };
}

export function LoopArt({ label, stops }: { label: string; stops: string[] }) {
  return (
    <Picture label={label} build={loopScene}>
      <Dots id="loop" x={CX} y={CY} />
      <circle cx={CX} cy={CY} r={84} className={styles.ring} />
      <path d={dial} className={styles.dial} />
      <Orb
        id="agent"
        x={CX}
        y={CY}
        r={ORB}
        tones={["#d5e2ff", "#5b87fb", "#12297c", "#7fd0ff"]}
      />
      {STOPS.map((stop, i) => (
        <g key={stops[i]}>
          <Stop x={stop.x} y={stop.y} r={11} />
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
    </Picture>
  );
}

/* ---- Day two ----------------------------------------------------------- */

const START = 78;
const END = 496;
const GOAL = 31;

/** Height and colour of each branch, when it sets off and how long it takes. */
const LANES: {
  y: number;
  hex: string;
  color: Rgb;
  leaves: number;
  takes: number;
  commits: number[];
}[] = [
  {
    y: 64,
    hex: "#86a9ff",
    color: [134, 169, 255],
    leaves: 0.25,
    takes: 3.1,
    commits: [226, 372],
  },
  {
    y: 150,
    hex: "#b09cff",
    color: [176, 156, 255],
    leaves: 0.4,
    takes: 2.2,
    commits: [358],
  },
  {
    y: 290,
    hex: "#6fd6ea",
    color: [111, 214, 234],
    leaves: 0.52,
    takes: 2.55,
    commits: [222],
  },
  {
    y: 376,
    hex: "#ff9fc0",
    color: [255, 159, 192],
    leaves: 0.34,
    takes: 3.55,
    commits: [238, 364],
  },
];
/** The last one is in at 3.9 seconds; then the result leaves. */
const DONE = 4.15;
const CYCLE = 6.4;

const branch = (y: number) =>
  `M${START} ${CY}C${START + 64} ${CY} ${START + 46} ${y} ${START + 122} ${y}H${END - 122}C${END - 46} ${y} ${END - 64} ${CY} ${END} ${CY}`;

/** Points per branch, and how many of them glow behind the light. */
const POINTS = 220;
const TAIL = 62;

/** One light on its branch, with the tail it pulls behind it. */
function drawRunner(
  ctx: CanvasRenderingContext2D,
  color: Rgb,
  points: Point[],
  t: number,
) {
  const last = points.length - 1;
  // The tail goes on running in after the head has arrived.
  const reach = glide(t) * last + Math.max(0, t - 1) * 420;
  if (t <= 0 || reach > last + TAIL) return;
  // Four lights leave from one spot, so each starts faint and grows.
  const grown = Math.min(1, reach / 34);
  ctx.lineCap = "butt";
  const from = Math.max(1, Math.ceil(reach - TAIL));
  for (let n = from; n <= Math.min(reach, last); n++) {
    const a = points[n - 1];
    const b = points[n];
    if (!(a && b)) break;
    const share = 1 - (reach - n) / TAIL;
    strokeLine(ctx, color, [a, b], {
      alpha: share ** 1.6 * grown,
      width: 1.5 + 2.5 * share,
    });
  }
  ctx.lineCap = "round";
  const head = points[Math.round(reach)];
  if (!head || t >= 1) return;
  const inside = Math.min(1, (last - reach) / 10) * grown;
  glow(ctx, color, { x: head.x, y: head.y, r: 40 }, 0.9 * inside);
  glow(ctx, WHITE, { x: head.x, y: head.y, r: 13 }, inside);
}

function mergeScene(svg: SVGSVGElement): Scene {
  const names = svg.querySelectorAll<SVGElement>("text");
  const lit: number[] = [];
  const lanes = [...svg.querySelectorAll<SVGPathElement>("[data-lane]")].map(
    (path) => {
      const length = path.getTotalLength();
      // The way ends at the surface of the goal: the light goes in, not over it.
      return Array.from({ length: POINTS + 1 }, (_, i) => {
        const { x, y } = path.getPointAtLength((length * i) / POINTS);
        return { x, y };
      }).filter(({ x, y }) => Math.hypot(x - END, y - CY) >= GOAL - 1);
    },
  );
  let time = 0;
  let energy = 0;
  return {
    frame(ctx, dt) {
      const before = time;
      time = (time + dt) % CYCLE;
      const passed = (moment: number) => before < moment && time >= moment;
      energy *= decay(dt, 1.1);

      glow(
        ctx,
        ICE,
        { x: START, y: CY, r: 46 },
        Math.max(0, 1 - time / 0.9) ** 2,
      );
      ripple(ctx, ICE, { x: START, y: CY, from: 11, to: 36 }, time / 0.9);

      const along = LANES.map((lane) => (time - lane.leaves) / lane.takes);
      LANES.forEach((lane, i) => {
        const points = lanes[i];
        const t = along[i] ?? 0;
        if (passed(lane.leaves + lane.takes * 0.97)) energy += 0.3;
        ripple(
          ctx,
          lane.color,
          { x: END, y: CY, from: GOAL, to: GOAL + 30 },
          (time - lane.leaves - lane.takes * 0.95) / 0.8,
        );
        if (points) drawRunner(ctx, lane.color, points, t);
      });

      // Everything is in: the goal flares up and sends the result on.
      if (passed(DONE)) energy += 0.75;
      glow(ctx, GOLD, { x: END, y: CY, r: 118 }, Math.min(0.85, energy * 0.6));
      ripple(
        ctx,
        GOLD,
        { x: END, y: CY, from: GOAL, to: GOAL + 62 },
        (time - DONE) / 1.1,
      );
      const out = (time - DONE) / 0.85;
      if (out > 0 && out < 1.4) {
        const x = END + GOAL + glide(Math.min(1, out)) * (WIDTH - END);
        const fade = Math.max(0, 1 - out / 1.4);
        const trail = ctx.createLinearGradient(x - 70, 0, x, 0);
        trail.addColorStop(0, "rgba(255,205,120,0)");
        trail.addColorStop(1, `rgba(255,236,200,${fade})`);
        ctx.beginPath();
        ctx.moveTo(Math.max(END + GOAL, x - 70), CY);
        ctx.lineTo(Math.max(END + GOAL, x), CY);
        ctx.strokeStyle = trail;
        ctx.lineWidth = 4;
        ctx.stroke();
        glow(ctx, GOLD, { x: x, y: CY, r: 34 }, fade);
      }

      lightNames(
        names,
        lit,
        (i) => {
          const t = along[i] ?? 0;
          return t > 0.22 && t < 0.78 ? 1 : 0;
        },
        dt,
      );
    },
  };
}

export function MergeArt({ label, tasks }: { label: string; tasks: string[] }) {
  return (
    <Picture label={label} build={mergeScene}>
      <defs>
        {LANES.map((lane) => (
          <linearGradient
            key={lane.y}
            id={`lane-${lane.y}`}
            gradientUnits="userSpaceOnUse"
            x1={START}
            y1="0"
            x2={END}
            y2="0"
          >
            <stop offset="0" stopColor={lane.hex} stopOpacity="0.15" />
            <stop offset="0.3" stopColor={lane.hex} stopOpacity="0.8" />
            <stop offset="0.7" stopColor={lane.hex} stopOpacity="0.8" />
            <stop offset="1" stopColor="#f3c77c" stopOpacity="0.9" />
          </linearGradient>
        ))}
        <linearGradient
          id="main-line"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2={WIDTH}
          y2="0"
        >
          <stop offset="0" stopColor="#a9c1ff" stopOpacity="0" />
          <stop offset="0.13" stopColor="#a9c1ff" stopOpacity="0.6" />
          <stop offset="0.7" stopColor="#a9c1ff" stopOpacity="0.22" />
          <stop offset="0.88" stopColor="#f3c77c" stopOpacity="0.9" />
          <stop offset="1" stopColor="#f3c77c" stopOpacity="0" />
        </linearGradient>
      </defs>
      <Dots id="merge" x={(START + END) / 2} y={CY} />
      {/* A hair off the horizontal: a gradient needs a box with some height. */}
      <path
        d={`M0 ${CY}L${WIDTH} ${CY + 0.01}`}
        stroke="url(#main-line)"
        className={styles.line}
      />
      {LANES.map((lane, i) => (
        <g key={lane.y}>
          <path
            data-lane=""
            d={branch(lane.y)}
            stroke={`url(#lane-${lane.y})`}
            className={styles.line}
          />
          {lane.commits.map((x) => (
            <circle
              key={x}
              cx={x}
              cy={lane.y}
              r="5"
              stroke={lane.hex}
              className={styles.commit}
            />
          ))}
          <text
            x={(START + END) / 2}
            y={lane.y - 18}
            textAnchor="middle"
            className={styles.name}
          >
            {tasks[i]}
          </text>
        </g>
      ))}
      <Stop x={START} y={CY} r={9} />
      <Orb
        id="goal"
        x={END}
        y={CY}
        r={GOAL}
        tones={["#fff3d6", "#f0b455", "#7a3f08", "#ffd58c"]}
      />
    </Picture>
  );
}
