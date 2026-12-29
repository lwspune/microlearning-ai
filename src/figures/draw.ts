import type { Figure, FigureElement, Pt } from "@/content/types";
import { LABEL_CHAR_PX } from "./geometry.ts";
import { text } from "./molecule.ts";

/**
 * Everyday pieces for figures with `axes: "none"` on a view 10 wide (40 px a unit): flows, bars, tables and plots
 * without numbers. Chemistry's own pieces are in molecule.ts.
 */
export type Look = { step?: number; tone?: FigureElement["tone"] };
type Els = FigureElement | FigureElement[];

const r3 = (v: number) => Math.round(v * 1000) / 1000;
const look = ({ step, tone }: Look = {}) => ({ ...(step !== undefined && { step }), ...(tone && { tone }) });
/** The least width a box needs for its label (the validator's rule), with a little air. */
const wide = (label: string) => r3((label.length * LABEL_CHAR_PX + 12) / 40);

export const fig = (alt: string, height: number, ...elements: Els[]): Figure => ({ alt, axes: "none", view: { x: [0, 10], y: [0, height] }, elements: elements.flat() });
export const box = (at: Pt, w: number, h: number, label?: string, o?: Look): FigureElement => ({ kind: "box", at, w: r3(w), h, ...(label && { label }), ...look(o) });
/** A box just wide enough for its label. */
export const tag = (at: Pt, label: string, o?: Look): FigureElement => box(at, wide(label), 0.85, label, o);
export const arrow = (from: Pt, to: Pt, o?: Look): FigureElement => ({ kind: "vector", from, to, tone: "muted", ...look(o) });
export const line = (from: Pt, to: Pt, o: Look & { dashed?: boolean } = {}): FigureElement => ({ kind: "segment", from, to, ...(o.dashed && { dashed: true }), ...look(o) });
export const circle = (centre: Pt, r: number, o: Look & { dashed?: boolean } = {}): FigureElement => ({ kind: "circle", centre, r, ...(o.dashed && { dashed: true }), ...look(o) });
export const area = (points: Pt[], o: Look & { solid?: boolean } = {}): FigureElement => ({ kind: "area", points, ...(o.solid && { solid: true }), ...look(o) });

/** Boxes in one row joined by arrows, centred. With `steps`, box n (and the arrow into it) appears with point n. */
export function flow(y: number, labels: string[], o: Look & { steps?: boolean | number[]; tones?: FigureElement["tone"][] } = {}): FigureElement[] {
  const gap = 0.75;
  const ws = labels.map(wide);
  const total = ws.reduce((a, b) => a + b, 0) + gap * (labels.length - 1);
  if (total > 9.9) throw new Error(`flow "${labels.join(" → ")}" is too wide: ${total.toFixed(1)} of 10`);
  let x = (10 - total) / 2;
  return labels.flatMap((label, i) => {
    const at: Pt = [r3(x + ws[i] / 2), y];
    const step = Array.isArray(o.steps) ? o.steps[i] : o.steps ? i + 1 : o.step;
    const into: FigureElement[] = i ? [arrow([r3(x - gap + 0.06), y], [r3(x - 0.06), y], { step })] : [];
    x += ws[i] + gap;
    return [...into, box(at, ws[i], 0.9, label, { step, tone: o.tones?.[i] ?? o.tone })];
  });
}

/** Horizontal bars to scale: name, bar, value. `items`: name, value, and optionally its look and the words for its value. */
export function bars(items: [string, number, Look?, string?][], o: { top: number; row?: number; left?: number; length?: number } ): FigureElement[] {
  const left = o.left ?? 1.8;
  const max = Math.max(...items.map((i) => i[1]));
  return items.flatMap(([name, value, l, words], i) => {
    const y = r3(o.top - i * (o.row ?? 0.9));
    const w = r3(Math.max(0.05, ((o.length ?? 6) * value) / max));
    const s = l?.step === undefined ? {} : { step: l.step };
    return [
      { kind: "label", at: [r3(left - 0.05), y], label: name, labelAt: "w", ...s } as FigureElement,
      box([r3(left + w / 2), y], w, 0.55, undefined, l),
      ...(words === "" ? [] : [text([r3(left + w + 0.02), y], words ?? String(value), { left: true, ...s })]),
    ];
  });
}

/** A graph with named but unnumbered axes; its own coordinates run 0 to 1 each way. */
export function plot(o: { at: Pt; w: number; h: number; x?: string; y?: string; step?: number }) {
  const pt = (u: number, v: number): Pt => [r3(o.at[0] + u * o.w), r3(o.at[1] + v * o.h)];
  const s = { step: o.step };
  const axes: FigureElement[] = [
    arrow(pt(0, 0), [r3(o.at[0] + o.w + 0.25), o.at[1]], s),
    arrow(pt(0, 0), [o.at[0], r3(o.at[1] + o.h + 0.25)], s),
    ...(o.x ? [text([r3(o.at[0] + o.w / 2), r3(o.at[1] - 0.4)], o.x, { ...s, tone: "muted" })] : []),
    ...(o.y ? [text([r3(o.at[0] - 0.3), r3(o.at[1] + o.h + 0.55)], o.y, { ...s, tone: "muted", left: true })] : []),
  ];
  const curve = (f: (u: number) => number, l: Look & { from?: number; to?: number; dashed?: boolean } = {}): FigureElement => {
    const [a, b] = [l.from ?? 0, l.to ?? 1];
    const points = Array.from({ length: 61 }, (_, i) => a + ((b - a) * i) / 60).map((u) => [u, f(u)]).filter(([, v]) => v >= -0.001 && v <= 1.001).map(([u, v]) => pt(u, v));
    return { kind: "curve", points, ...(l.dashed && { dashed: true }), ...look(l) };
  };
  return { axes, pt, curve };
}

/** A comparison table: a row of heads, then rows whose first cell names them. With `steps`, row n appears with point n. */
export function table(heads: string[], rows: string[][], o: { top: number; widths: number[]; row?: number; steps?: boolean | (number | undefined)[]; tones?: FigureElement["tone"][] }): FigureElement[] {
  const total = o.widths.reduce((a, b) => a + b, 0);
  const x = o.widths.map((w, i) => (10 - total) / 2 + o.widths.slice(0, i).reduce((a, b) => a + b, 0) + w / 2);
  const h = o.row ?? 0.95;
  const cell = (label: string, i: number, y: number, l: Look): FigureElement[] => {
    if (!label) return [];
    if (label.length * LABEL_CHAR_PX + 8 > (o.widths[i] - 0.1) * 40) throw new Error(`table cell "${label}" needs ${wide(label)} wide, has ${o.widths[i]}`);
    return i === 0 && heads[0] === "" ? [text([x[0], y], label, { step: l.step })] : [box([r3(x[i]), y], o.widths[i] - 0.1, h - 0.1, label, l)];
  };
  return [
    ...heads.flatMap((t, i) => (t ? [text([r3(x[i]), o.top], t, { tone: "muted" })] : [])),
    ...rows.flatMap((row, n) => {
      const step = Array.isArray(o.steps) ? o.steps[n] : o.steps ? n + 1 : undefined;
      return row.flatMap((label, i) => cell(label, i, r3(o.top - (n + 1) * h), { step, tone: o.tones?.[i] }));
    }),
  ];
}
export { text };
