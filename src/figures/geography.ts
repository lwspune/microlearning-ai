import type { Figure, FigureElement, Pt } from "@/content/types";
import { area, box, text, type Look } from "./draw.ts";
import { world } from "./maps/world.ts";

/** Pieces shared by the human geography lessons: map pins, smooth curves, houses, crowds and named cards. */
type At = FigureElement["labelAt"];
const r3 = (v: number) => Math.round(v * 1000) / 1000;

/** A marked place on a world map: longitude, latitude, name and the side its name stands on. */
export const pin = (lon: number, lat: number, label: string, labelAt: At = "n", o: Look = {}): FigureElement => ({ kind: "point", at: world(lon, lat), label, labelAt, ...o });
/** A name written on a world map, without a point. */
export const note = (lon: number, lat: number, label: string, o: Look = {}): FigureElement => ({ kind: "label", at: world(lon, lat), label, labelAt: "e", ...o });
/** An oval round part of a world map, in degrees. */
export const patch = (lon: number, lat: number, rx: number, ry: number, o: Look = {}): FigureElement => ({
  kind: "area",
  points: Array.from({ length: 20 }, (_, i) => world(lon + rx * Math.cos((i * Math.PI) / 10), lat + ry * Math.sin((i * Math.PI) / 10))),
  ...o,
});

/** A smooth line through points given left to right. */
export function smooth(points: Pt[], n = 10): Pt[] {
  return [
    ...points.slice(1).flatMap(([x1, y1], i) => {
      const [x0, y0] = points[i];
      return Array.from({ length: n }, (_, k): Pt => {
        const u = k / n;
        return [r3(x0 + (x1 - x0) * u), r3(y0 + ((y1 - y0) * (1 - Math.cos(Math.PI * u))) / 2)];
      });
    }),
    points[points.length - 1],
  ];
}

/** A small house: walls and a roof, standing on `at`. */
export const house = ([x, y]: Pt, o: Look & { size?: number } = {}): FigureElement => {
  const { size: s = 0.3, ...look } = o;
  const p = (dx: number, dy: number): Pt => [r3(x + dx * s), r3(y + dy * s)];
  return area([p(-0.5, 0), p(0.5, 0), p(0.5, 0.65), p(0, 1.15), p(-0.5, 0.65)], { tone: "accent", ...look, solid: true });
};
export const houses = (at: Pt[], o: Look & { size?: number } = {}): FigureElement[] => at.map((p) => house(p, o));

/** `n` dots spread evenly but not in rows inside a rectangle whose bottom left corner is `at`. */
export const crowd = (at: Pt, w: number, h: number, n: number, o: Look = {}): FigureElement[] =>
  Array.from({ length: n }, (_, i) => ({ kind: "point" as const, small: true, at: [r3(at[0] + w * (((i + 0.5) * 0.618034) % 1)), r3(at[1] + (h * (i + 0.5)) / n)] as Pt, ...o }));

/** A titled column of lines: the head in a box, each line under it. With `steps`, line n appears at steps[n]. */
export function card(x: number, top: number, w: number, head: string, lines: string[], o: Look & { steps?: number[]; row?: number } = {}): FigureElement[] {
  const { steps, row = 0.7, ...look } = o;
  return [
    box([x, top], w, 0.85, head, look),
    ...lines.map((t, i) => text([x, r3(top - 0.95 - i * row)], t, { step: steps?.[i] ?? look.step })),
  ];
}

/** A lesson's figure with nothing held back, for a solution whose steps don't match the slide's points. */
export const whole = (figure: Figure): Figure => ({ ...figure, elements: figure.elements.map((e) => ({ ...e, step: undefined })) });

/** A smooth line through the points, for a wire, a route or a river in a sketch (not on a map). */
export const curve = (points: Pt[], o: { step?: number; tone?: FigureElement["tone"] } = {}): FigureElement => ({ kind: "curve", points: smooth(points), ...o });
