import type { FigureElement, Pt } from "@/content/types";
import type { Look } from "./draw.ts";
import { text } from "./molecule.ts";

/** Physics's own pieces for `fig` drawings (a view 10 wide): circuit parts between two points, charges, magnets, field arrows. */

type Part = Look & { side?: 1 | -1 };
const r3 = (v: number) => Math.round(v * 1000) / 1000;
const look = ({ step, tone }: Look = {}) => ({ ...(step !== undefined && { step }), ...(tone && { tone }) });

/** Joined straight wires through `points`. */
export const wire = (points: Pt[], o?: Look): FigureElement => ({ kind: "curve", points, ...look(o) });

/** A part `size` long in the middle of `from`–`to`, wires on both sides. `body` draws it in its own frame: u along, v to the left. */
function between(name: string, from: Pt, to: Pt, size: number, half: number, label: string | undefined, o: Part, body: (p: (u: number, v: number) => Pt) => FigureElement[]): FigureElement[] {
  const [dx, dy] = [to[0] - from[0], to[1] - from[1]];
  const long = Math.hypot(dx, dy);
  if (long < size) throw new Error(`${name}: the gap is too short (${long.toFixed(2)}, needs ${size})`);
  const [ux, uy] = [dx / long, dy / long];
  const p = (u: number, v: number): Pt => [r3(from[0] + ux * u - uy * v), r3(from[1] + uy * u + ux * v)];
  const start = (long - size) / 2;
  // The left of a rightward part is up; an upright part's label goes right unless told otherwise.
  const side = (o.side ?? (Math.abs(ux) > Math.abs(uy) ? 1 : -1)) * (ux < -0.01 ? -1 : 1);
  const away = half + (Math.abs(ux) > Math.abs(uy) ? 0.38 : 0.2 + (label?.length ?? 0) * 0.106);
  return [
    { kind: "segment", from, to: p(start, 0), ...look(o) },
    ...body((u, v) => p(start + u, v)),
    { kind: "segment", from: p(start + size, 0), to, ...look(o) },
    ...(label ? [text(p(long / 2, side * away), label, { step: o.step, tone: o.tone })] : []),
  ];
}

export const resistor = (from: Pt, to: Pt, label?: string, o: Part = {}): FigureElement[] =>
  between("resistor", from, to, 1.2, 0.18, label, o, (p) => [wire([p(0, 0), ...Array.from({ length: 6 }, (_, i) => p(0.1 + i * 0.2, i % 2 ? -0.18 : 0.18)), p(1.2, 0)], o)]);

export const coil = (from: Pt, to: Pt, label?: string, o: Part = {}): FigureElement[] =>
  between("coil", from, to, 1.6, 0.22, label, o, (p) => [wire(Array.from({ length: 41 }, (_, i) => { const t = i / 10; const k = Math.min(3, Math.floor(t)); const a = Math.PI * (1 - (t - k)); return p(r3(k * 0.4 + 0.2 + 0.2 * Math.cos(a)), r3(0.24 * Math.sin(a))); }), o)]);

export const capacitor = (from: Pt, to: Pt, label?: string, o: Part = {}): FigureElement[] =>
  between("capacitor", from, to, 0.24, 0.42, label, o, (p) => [0, 0.24].map((u) => ({ kind: "segment", from: p(u, 0.42), to: p(u, -0.42), ...look(o) })));

/** A cell; its long positive plate is nearest `to`. */
export const cell = (from: Pt, to: Pt, label?: string, o: Part = {}): FigureElement[] =>
  between("cell", from, to, 0.2, 0.42, label, o, (p) => ([[0, 0.2], [0.2, 0.42]] as Pt[]).map(([u, v]) => ({ kind: "segment", from: p(u, v), to: p(u, -v), ...look(o) })));

/** An AC supply: a circle with one wave in it. */
export const source = (from: Pt, to: Pt, label?: string, o: Part = {}): FigureElement[] =>
  between("source", from, to, 0.8, 0.4, label, o, (p) => {
    const c = p(0.4, 0);
    return [{ kind: "circle", centre: c, r: 0.4, ...look(o) }, wire(Array.from({ length: 21 }, (_, i) => [r3(c[0] - 0.22 + i * 0.022), r3(c[1] + 0.13 * Math.sin((i / 10) * Math.PI))] as Pt), o)];
  });

/** A meter's circle with its letter, hiding the wire behind it: list the wire first. */
export const meter = (at: Pt, letter: string, o?: Look): FigureElement => ({ kind: "atom", at, r: 0.38, label: letter, ...look({ tone: "good", ...o }) });

/** A charge: red when its label starts with "+", blue when it is negative. */
export const charge = (at: Pt, label: string, o: Look & { r?: number } = {}): FigureElement => ({ kind: "atom", at, r: o.r ?? Math.max(0.24, 0.12 + label.length * 0.115), label, ...look({ tone: label.startsWith("+") ? "bad" : "accent", ...o }) });

/** A bar magnet, N on the right (red); `flip` puts it on the left. */
export function magnet(at: Pt, w: number, h: number, o: Look & { flip?: boolean } = {}): FigureElement[] {
  const half = (side: 1 | -1, label: string, tone: Look["tone"]): FigureElement => ({ kind: "box", at: [r3(at[0] + (side * w) / 4), at[1]], w: r3(w / 2), h, label, ...look({ step: o.step, tone }) });
  const north = o.flip ? -1 : 1;
  return [half(north, "N", "bad"), half(north === 1 ? -1 : 1, "S", "accent")];
}

/** `n` arrows straight out from `centre`, from radius `r1` to `r2` (or in, with `inward`). */
export const radial = (centre: Pt, r1: number, r2: number, n: number, o: Look & { inward?: boolean; from?: number } = {}): FigureElement[] =>
  Array.from({ length: n }, (_, i) => {
    const a = ((o.from ?? 0) * Math.PI) / 180 + (i * 2 * Math.PI) / n;
    const at = (r: number): Pt => [r3(centre[0] + r * Math.cos(a)), r3(centre[1] + r * Math.sin(a))];
    return { kind: "vector", from: at(o.inward ? r2 : r1), to: at(o.inward ? r1 : r2), ...look({ tone: "muted", ...o }) };
  });

/** A cylinder lying on its side (or standing, with `up`), `w` long and `2r` across. */
export function cylinder(at: Pt, w: number, r: number, o: Look & { up?: boolean; dashed?: boolean } = {}): FigureElement[] {
  const thin = r3(r * 0.35);
  const p = (u: number, v: number): Pt => (o.up ? [r3(at[0] + v), r3(at[1] + u)] : [r3(at[0] + u), r3(at[1] + v)]);
  const dash = o.dashed ? { dashed: true } : {};
  return [
    ...[-w / 2, w / 2].map((u): FigureElement => ({ kind: "ellipse", centre: p(u, 0), rx: o.up ? r : thin, ry: o.up ? thin : r, ...dash, ...look(o) })),
    ...[-r, r].map((v): FigureElement => ({ kind: "segment", from: p(-w / 2, v), to: p(w / 2, v), ...dash, ...look(o) })),
  ];
}
