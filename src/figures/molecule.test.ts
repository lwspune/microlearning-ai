import { describe, expect, it } from "vitest";
import type { FigureElement, Pt } from "@/content/types";
import { atom, bond, dipole, hash, lobe, lonePair, nucleus, sphere, text, wedge } from "./molecule.ts";

type Of<K extends FigureElement["kind"]> = Extract<FigureElement, { kind: K }>;
const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);

describe("molecule drawing helpers", () => {
  it("draws one line per shared pair, side by side and equally spaced about the axis", () => {
    for (const order of [1, 2, 3] as const) {
      const lines = bond([0, 0], [4, 0], { order }) as Of<"segment">[];
      expect(lines).toHaveLength(order);
      expect(lines.reduce((s, l) => s + l.from[1], 0)).toBeCloseTo(0);
      expect(lines.every((l) => l.from[1] === l.to[1])).toBe(true);
    }
  });

  it("sets a lone pair's two dots across the direction it points in, equally far from the atom", () => {
    const [a, b] = lonePair([1, 1], 90, { dist: 0.6 }) as Of<"point">[];
    expect(a.small && b.small).toBe(true);
    expect(a.at[1]).toBeCloseTo(1.6);
    expect(b.at[1]).toBeCloseTo(1.6);
    expect((a.at[0] + b.at[0]) / 2).toBeCloseTo(1);
  });

  it("widens a wedge from the central atom to the near atom", () => {
    const [w] = wedge([0, 0], [2, 0]) as Of<"area">[];
    expect(w.solid).toBe(true);
    expect(w.points[0]).toEqual([0, 0]);
    expect(dist(w.points[1], w.points[2])).toBeGreaterThan(0.2);
  });

  it("draws a bond going behind the page as strokes that widen away from the central atom", () => {
    const strokes = hash([0, 0], [2, 0]) as Of<"segment">[];
    const widths = strokes.map((s) => dist(s.from, s.to));
    expect(strokes.length).toBeGreaterThanOrEqual(4);
    expect(widths).toEqual([...widths].sort((a, b) => a - b));
  });

  it("starts an orbital lobe at the nucleus and ends it at its length, in its direction", () => {
    const l = lobe([1, 1], 90, 2, 0.8) as Of<"area">;
    expect(dist(l.points[0], [1, 1])).toBeCloseTo(0);
    expect(Math.max(...l.points.map((p) => p[1]))).toBeCloseTo(3, 1);
    const xs = l.points.map((p) => p[0]);
    expect(Math.max(...xs) - Math.min(...xs)).toBeCloseTo(0.8, 1);
  });

  it("keeps an s orbital round", () => {
    const s = sphere([2, 2], 1) as Of<"area">;
    expect(s.points.every((p) => Math.abs(dist(p, [2, 2]) - 1) < 0.01)).toBe(true);
  });

  it("crosses a dipole arrow near its positive tail", () => {
    const [arrow, cross] = dipole([0, 0], [2, 0]) as [Of<"vector">, Of<"segment">];
    expect(arrow.to).toEqual([2, 0]);
    expect(cross.from[0]).toBeLessThan(0.5);
    expect(cross.from[0]).toBeCloseTo(cross.to[0]);
  });

  it("passes step and tone on, and leaves them out when not given", () => {
    expect(atom([0, 0], "N", 0.4, { step: 2, tone: "good" })).toMatchObject({ kind: "atom", label: "N", step: 2, tone: "good" });
    expect("step" in atom([0, 0], "N", 0.4)).toBe(false);
    expect(text([0, 0], "polar", { step: 3 })).toMatchObject({ kind: "label", step: 3 });
  });

  it("packs a nucleus with the right protons and neutrons, near its centre and never on the same spot", () => {
    const ps = nucleus([3, 3], 6, 8) as Of<"atom">[];
    expect(ps.filter((p) => p.tone === "bad")).toHaveLength(6);
    expect(ps.filter((p) => p.tone === "muted")).toHaveLength(8);
    expect(ps.every((p) => dist(p.at, [3, 3]) < 0.17 * 5)).toBe(true);
    ps.forEach((p, i) => ps.slice(i + 1).forEach((q) => expect(dist(p.at, q.at)).toBeGreaterThan(0.17)));
  });
});
