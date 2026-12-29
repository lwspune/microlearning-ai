import type { FigureElement, Pt } from "@/content/types";
import { arrow, box, line, text, type Look } from "./draw.ts";

/** Pieces for statistics, counting and number lines: columns, scales, dot stacks and rows of cells. */
type Tone = Look["tone"];
const r3 = (v: number) => Math.round(v * 1000) / 1000;
/** One entry for every item, or a list with an entry each. */
type Each<T> = T | (T | undefined)[];
const pick = <T>(v: Each<T> | undefined, i: number): T | undefined => (Array.isArray(v) ? v[i] : v);

export const dot = (at: Pt, o: Look & { hollow?: boolean; small?: boolean } = {}): FigureElement => ({ kind: "point", at: [r3(at[0]), r3(at[1])], ...o });

/** Touching columns to scale on one base; `at` is the bottom left corner. `edges` name the joins, `names` the columns; an empty value is left out. */
export function columns(values: number[], o: { at: Pt; w: number; h: number; max?: number; gap?: number; edges?: string[]; names?: string[]; values?: boolean | string[]; step?: Each<number>; valueStep?: Each<number>; tone?: Each<Tone> }): FigureElement[] {
  const cw = o.w / values.length;
  const max = o.max ?? Math.max(...values);
  const base = Array.isArray(o.step) ? Math.min(...o.step.map((s) => s ?? 1)) : o.step;
  const mid = (i: number) => r3(o.at[0] + (i + 0.5) * cw);
  const top = (v: number) => (o.h * v) / max;
  return [
    line([r3(o.at[0] - 0.15), o.at[1]], [r3(o.at[0] + o.w + 0.15), o.at[1]], { step: base, tone: "muted" }),
    ...values.map((v, i) => box([mid(i), r3(o.at[1] + top(v) / 2)], cw - (o.gap ?? 0), r3(top(v)), undefined, { step: pick(o.step, i), tone: pick(o.tone, i) ?? "accent" })),
    ...(o.values ? values.flatMap((v, i) => {
      const words = Array.isArray(o.values) ? o.values[i] : String(v);
      return words ? [text([mid(i), r3(o.at[1] + top(v) + 0.35)], words, { step: pick(o.valueStep, i) ?? pick(o.step, i) })] : [];
    }) : []),
    ...(o.names ?? []).map((t, i) => text([mid(i), r3(o.at[1] - 0.4)], t, { step: base })),
    ...(o.edges ?? []).map((t, i) => text([r3(o.at[0] + i * cw), r3(o.at[1] - 0.4)], t, { step: base })),
  ];
}

/** A number line from x[0] to x[1] on the page showing `range`; `at(v)` gives the page x of a value. */
export function ruler(o: { y: number; x: [number, number]; range: [number, number]; ticks?: (number | [number, string])[]; step?: number; arrows?: boolean }) {
  const at = (v: number) => r3(o.x[0] + ((v - o.range[0]) / (o.range[1] - o.range[0])) * (o.x[1] - o.x[0]));
  const s = { step: o.step };
  const ends = (o.arrows ? [arrow([5, o.y], [o.x[0] - 0.35, o.y], s), arrow([5, o.y], [o.x[1] + 0.35, o.y], s)] : [line([o.x[0], o.y], [o.x[1], o.y], { ...s, tone: "muted" })]);
  const els: FigureElement[] = [...ends, ...(o.ticks ?? []).flatMap((t) => {
    const [v, name] = Array.isArray(t) ? t : [t, String(t).replace("-", "−")];
    return [line([at(v), r3(o.y - 0.12)], [at(v), r3(o.y + 0.12)], { ...s, tone: "muted" }), text([at(v), r3(o.y - 0.5)], name, s)];
  })];
  return { els, at, y: o.y, x: o.x };
}

type End = [number, "in" | "out"];
/** Part of a ruler: an end that is in is filled, one that is out is hollow, and a missing end runs on as an arrow. */
export function span(r: Omit<ReturnType<typeof ruler>, "els">, from: End | undefined, to: End | undefined, o: Look = {}): FigureElement[] {
  const l = { tone: "good" as Tone, ...o };
  const start: Pt = [from ? r.at(from[0]) : r3(r.x[0] - 0.35), r.y], stop: Pt = [to ? r.at(to[0]) : r3(r.x[1] + 0.35), r.y];
  return [
    from && to ? line(start, stop, l) : from ? arrow(start, stop, l) : arrow(stop, start, l),
    ...[from, to].flatMap((e) => (e ? [dot([r.at(e[0]), r.y], { ...l, ...(e[1] === "out" && { hollow: true }) })] : [])),
  ];
}

/** One dot per observation, piled above its value: [value, how many, look]. */
export const stacks = (items: [number, number, Look?][], o: { x: (v: number) => number; y: number; up?: number; step?: number }): FigureElement[] => items.flatMap(([v, n, l]) => Array.from({ length: n }, (_, i) => dot([o.x(v), o.y + i * (o.up ?? 0.45)], { step: o.step, ...l })));

/** A row of boxes, centred on `x`. */
export const cells = (y: number, labels: string[], o: { x?: number; w?: number; h?: number; gap?: number; step?: Each<number>; tone?: Each<Tone> } = {}): FigureElement[] => {
  const w = o.w ?? 0.9, pitch = w + (o.gap ?? 0);
  return labels.map((t, i) => box([r3((o.x ?? 5) + (i - (labels.length - 1) / 2) * pitch), y], w, o.h ?? 0.8, t, { step: pick(o.step, i), tone: pick(o.tone, i) }));
};
