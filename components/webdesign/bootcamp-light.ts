"use client";

import { type RefObject, useEffect, useRef } from "react";
import { useAnimationLoop, useOnScreen, useReducedMotion } from "@/lib/motion";

/**
 * The moving light over the bootcamp pictures.
 *
 * The drawing itself is an SVG from the server. Only the light is painted
 * here, on a canvas above it: animating the SVG would redraw the whole picture
 * every frame, and each browser would do it a little differently. The loop
 * runs while the picture is on screen and the tab is open.
 */

/** Every picture is drawn in this space and scaled to fit. */
export const WIDTH = 600;
export const HEIGHT = 440;

/** Sharper than this costs four times the pixels and shows no difference. */
const MAX_DENSITY = 2;

export type Rgb = readonly [number, number, number];

export interface Point {
  x: number;
  y: number;
}

export interface Scene {
  /** Advance by `dt` seconds and draw one frame. */
  frame: (ctx: CanvasRenderingContext2D, dt: number) => void;
}

const rgba = ([r, g, b]: Rgb, alpha: number) => `rgba(${r},${g},${b},${alpha})`;

/** A CSS cubic-bezier as a function, so canvas and CSS can share curves. */
export function bezier(x1: number, y1: number, x2: number, y2: number) {
  const at = (a: number, b: number, t: number) =>
    3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let low = 0;
    let high = 1;
    // Bisection: twenty halvings are exact to a millionth, and cannot fail.
    for (let i = 0; i < 20; i++) {
      const mid = (low + high) / 2;
      if (at(x1, x2, mid) < x) low = mid;
      else high = mid;
    }
    return at(y1, y2, (low + high) / 2);
  };
}

/** What falls by the same share in the same time, at any frame rate. */
export const decay = (dt: number, seconds: number) => Math.exp(-dt / seconds);

const glows = new Map<string, HTMLCanvasElement>();

/** A soft point of light. Drawn once per colour, then only copied. */
export function glow(
  ctx: CanvasRenderingContext2D,
  color: Rgb,
  { x, y, r }: Point & { r: number },
  alpha: number,
) {
  if (alpha < 0.005) return;
  const key = color.join();
  let sprite = glows.get(key);
  if (!sprite) {
    sprite = document.createElement("canvas");
    sprite.width = 128;
    sprite.height = 128;
    const pen = sprite.getContext("2d");
    if (!pen) return;
    const fill = pen.createRadialGradient(64, 64, 0, 64, 64, 64);
    // Falls off like light does, steep first and then a long way out.
    for (const [stop, a] of [
      [0, 1],
      [0.12, 0.72],
      [0.28, 0.34],
      [0.5, 0.11],
      [0.75, 0.025],
      [1, 0],
    ] as const) {
      fill.addColorStop(stop, rgba(color, a));
    }
    pen.fillStyle = fill;
    pen.fillRect(0, 0, 128, 128);
    glows.set(key, sprite);
  }
  ctx.globalAlpha = Math.min(1, alpha);
  ctx.drawImage(sprite, x - r, y - r, r * 2, r * 2);
  ctx.globalAlpha = 1;
}

/** A ring that spreads and fades: something has arrived here. */
export function ripple(
  ctx: CanvasRenderingContext2D,
  color: Rgb,
  { x, y, from, to }: Point & { from: number; to: number },
  age: number,
) {
  if (age < 0 || age >= 1) return;
  const spread = 1 - (1 - age) ** 4;
  ctx.beginPath();
  ctx.arc(x, y, from + (to - from) * spread, 0, Math.PI * 2);
  ctx.strokeStyle = rgba(color, 0.7 * (1 - age) ** 2);
  ctx.lineWidth = 2.5 * (1 - age) + 0.5;
  ctx.stroke();
}

export function strokeLine(
  ctx: CanvasRenderingContext2D,
  color: Rgb,
  [a, b]: readonly [Point, Point],
  { alpha, width }: { alpha: number; width: number },
) {
  ctx.beginPath();
  ctx.moveTo(a.x, a.y);
  ctx.lineTo(b.x, b.y);
  ctx.strokeStyle = rgba(color, alpha);
  ctx.lineWidth = width;
  ctx.stroke();
}

/** How bright the names are while the light is somewhere else. */
const DIM = 0.6;

/** Brings each name closer to how lit it should be. */
export function lightNames(
  names: NodeListOf<SVGElement>,
  lit: number[],
  target: (i: number) => number,
  dt: number,
) {
  names.forEach((name, i) => {
    // The server sends every name fully lit, so the first change is a fade.
    const before = lit[i] ?? 1;
    const goal = target(i);
    const next = goal + (before - goal) * decay(dt, goal > before ? 0.1 : 0.4);
    if (Math.abs(next - before) < 0.002) return;
    lit[i] = next;
    name.style.opacity = String(DIM + (1 - DIM) * next);
  });
}

/** Keeps the canvas as sharp as the screen, up to a sensible limit. */
function fit(canvas: HTMLCanvasElement) {
  const resize = new ResizeObserver(() => {
    const density = Math.min(window.devicePixelRatio || 1, MAX_DENSITY);
    const width = Math.round(canvas.clientWidth * density);
    if (!width || width === canvas.width) return;
    canvas.width = width;
    canvas.height = Math.round((width * HEIGHT) / WIDTH);
  });
  resize.observe(canvas);
  return () => resize.disconnect();
}

/** Clears the canvas and sets it up to be drawn in the picture's own space. */
function prepare(ctx: CanvasRenderingContext2D) {
  const scale = ctx.canvas.width / WIDTH;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  // Light adds up where it overlaps.
  ctx.globalCompositeOperation = "lighter";
  ctx.lineCap = "round";
}

/** Runs a scene on the canvas inside `frame`. `build` gets the finished SVG. */
export function useLight(
  frame: RefObject<HTMLDivElement | null>,
  build: (svg: SVGSVGElement) => Scene,
) {
  const sim = useRef<{
    scene: Scene | null;
    ctx: CanvasRenderingContext2D | null;
    visible: boolean;
    reduced: boolean;
    dt: number;
  }>({ scene: null, ctx: null, visible: false, reduced: false, dt: 0 });

  const loop = useAnimationLoop({
    step: (dt) => {
      const s = sim.current;
      s.dt = dt;
      return s.visible && !s.reduced;
    },
    paint: () => {
      const { ctx, scene, dt, reduced } = sim.current;
      if (!(ctx && scene)) return;
      prepare(ctx);
      if (!reduced) scene.frame(ctx, dt);
    },
  });

  useEffect(() => {
    const canvas = frame.current?.querySelector("canvas");
    if (!canvas) return;
    const s = sim.current;
    s.ctx = canvas.getContext("2d");
    const release = fit(canvas);
    return () => {
      release();
      s.scene = null;
    };
  }, [frame]);

  useOnScreen(
    frame,
    (visible) => {
      const s = sim.current;
      s.visible = visible;
      if (!visible) return;
      // Measuring the paths takes a moment, so it waits until someone looks.
      const svg = frame.current?.querySelector("svg");
      if (!s.scene && svg) s.scene = build(svg);
      loop.wake();
    },
    { pauseWhenTabHidden: true, threshold: 0.15 },
  );

  useReducedMotion((reduced) => {
    sim.current.reduced = reduced;
    if (reduced) {
      for (const name of frame.current?.querySelectorAll<SVGElement>("text") ??
        []) {
        name.style.opacity = "";
      }
    }
    loop.wake();
  });
}
