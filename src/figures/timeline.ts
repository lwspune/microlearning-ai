import type { Figure, FigureElement } from "@/content/types";
import { WIDTH } from "./geometry.ts";

export type Reign = { name: string; from: number; to: number; step?: number; tone?: FigureElement["tone"] };

/** Pixel sizes: a row, a bar's height, the gap between names and bars, the room under the axis for years. */
const ROW_PX = 30;
const BAR_PX = 18;
const GAP_PX = 14;
/** Labels render a little wider than LABEL_CHAR_PX on some fonts: the names' column allows for it. */
const NAME_CHAR_PX = 9.5;
const AXIS_PX = 34;

const r = (v: number) => Math.round(v * 1000) / 1000;

/**
 * Reigns or dynasties as bars along a line of years, one row per name (a name that comes back, like Humayun,
 * keeps its row), names to the left, `ticks` years under the line. Bars are to scale, so long reigns look long
 * and gaps show. A row's name appears with its first bar's step.
 */
export function timeline(alt: string, reigns: Reign[], opts: { ticks: number[] }): Figure {
  const rows = [...new Set(reigns.map((x) => x.name))];
  const start = Math.min(...reigns.map((x) => x.from), ...opts.ticks);
  const end = Math.max(...reigns.map((x) => x.to), ...opts.ticks);
  const namePx = Math.max(...rows.map((n) => n.length)) * NAME_CHAR_PX + GAP_PX + 12;
  const padPx = 16; // room right of the last year for its label
  // Years shown = the reigns' span plus the names' column and the right pad, all at one scale.
  const span = (end - start) / (1 - (namePx + padPx) / WIDTH);
  const unit = span / WIDTH; // years per pixel; the y axis uses the same unit
  const x0 = start - namePx * unit;
  const height = (rows.length * ROW_PX + AXIS_PX) * unit;
  const rowY = (i: number) => r(height - (i + 0.5) * ROW_PX * unit);
  const axisY = r(AXIS_PX * 0.7 * unit);

  const elements: FigureElement[] = [
    { kind: "segment", from: [start, axisY], to: [end, axisY], tone: "muted" },
    ...opts.ticks.map((y): FigureElement => ({ kind: "label", at: [y, axisY], label: String(y), labelAt: "s", tone: "muted" })),
  ];
  rows.forEach((name, i) => {
    const first = reigns.find((x) => x.name === name)!;
    elements.push({ kind: "label", at: [r(start - (GAP_PX / 2) * unit), rowY(i)], label: name, labelAt: "w", ...(first.step && { step: first.step }) });
  });
  for (const x of reigns) {
    elements.push({
      kind: "box",
      at: [r((x.from + x.to) / 2), rowY(rows.indexOf(x.name))],
      w: x.to - x.from,
      h: r(BAR_PX * unit),
      ...(x.tone && { tone: x.tone }),
      ...(x.step && { step: x.step }),
    });
  }
  return { alt, axes: "none", view: { x: [r(x0), r(x0 + span)], y: [0, r(height)] }, elements };
}
