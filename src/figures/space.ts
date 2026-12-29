import type { FigureElement, Pt } from "@/content/types";
import { arrow, line, type Look } from "./draw.ts";
import { text } from "./molecule.ts";

export type P3 = [number, number, number];

const r3 = (v: number) => Math.round(v * 1000) / 1000;

/**
 * Space on a page, the textbook way: y to the right, z up, x towards the reader (down and left, shortened).
 * `o` is where the origin goes and `unit` the length of one unit along y and z.
 */
export function space(o: Pt, unit = 1) {
  const p = (x: number, y: number, z: number): Pt => [r3(o[0] + (y - 0.5 * x) * unit), r3(o[1] + (z - 0.4 * x) * unit)];
  /** The three axes, `length` units each way out from O; `back` units on the negative side. */
  const axes = (length: number, a: { steps?: P3; back?: number; tone?: Look["tone"] } = {}): FigureElement[] => {
    const back = a.back ?? 0;
    const tone = a.tone ?? "muted";
    const [sx, sy, sz] = a.steps ?? [undefined, undefined, undefined];
    const at = (d: P3, n: number) => p(d[0] * n, d[1] * n, d[2] * n);
    const one = (d: P3, name: string, step: number | undefined, nudge: Pt): FigureElement[] => {
      const tip = at(d, length);
      const s = step === undefined ? {} : { step };
      return [arrow(at(d, -back), tip, { tone, ...s }), text([r3(tip[0] + nudge[0]), r3(tip[1] + nudge[1])], name, s)];
    };
    return [...one([1, 0, 0], "x", sx, [-0.2, -0.25]), ...one([0, 1, 0], "y", sy, [0.3, 0]), ...one([0, 0, 1], "z", sz, [0, 0.35])];
  };
  /** The twelve edges of the box with opposite corners at `from` (the origin unless given) and `to`. */
  const cuboid = (to: P3, look: Look & { dashed?: boolean } = {}, from: P3 = [0, 0, 0]): FigureElement[] => {
    const c = (i: number, j: number, k: number) => p(i ? to[0] : from[0], j ? to[1] : from[1], k ? to[2] : from[2]);
    return [0, 1].flatMap((a) => [0, 1].flatMap((b) => [line(c(0, a, b), c(1, a, b), look), line(c(a, 0, b), c(a, 1, b), look), line(c(a, b, 0), c(a, b, 1), look)]));
  };
  return { p, axes, cuboid };
}
