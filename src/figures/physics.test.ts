import { describe, expect, it } from "vitest";
import type { FigureElement, Pt } from "@/content/types";
import { capacitor, cell, charge, coil, cylinder, magnet, meter, radial, resistor, source, wire } from "./physics.ts";

/** Every point an element passes through, in order. */
const points = (e: FigureElement): Pt[] => (e.kind === "segment" ? [e.from, e.to] : e.kind === "curve" ? e.points : []);
const ends = (els: FigureElement[]) => { const p = els.flatMap(points); return [p[0], p.at(-1)]; };

describe("two-ended circuit parts", () => {
  for (const [name, part] of Object.entries({ resistor, capacitor, coil, cell, source })) {
    it(`${name} runs from one end to the other, flat or upright`, () => {
      for (const [from, to] of [[[1, 2], [4, 2]], [[3, 1], [3, 5]]] as [Pt, Pt][]) {
        const [a, b] = ends(part(from, to).filter((e) => e.kind === "segment" || e.kind === "curve"));
        expect(a).toEqual(from);
        expect(b).toEqual(to);
      }
    });
    it(`${name} refuses a gap shorter than itself`, () => expect(() => part([0, 0], [0.1, 0])).toThrow(/too short/));
  }
  it("puts the label beside the part, on the side asked for", () => {
    const label = (side: 1 | -1) => resistor([1, 2], [4, 2], "R", { side }).find((e) => e.kind === "label");
    expect(label(1)).toMatchObject({ label: "R" });
    expect((label(1) as { at: Pt }).at[1]).toBeGreaterThan(2);
    expect((label(-1) as { at: Pt }).at[1]).toBeLessThan(2);
  });
  it("draws a cell's long positive plate nearest its second end", () => {
    const plates = cell([0, 0], [2, 0]).filter((e) => e.kind === "segment" && e.from[0] === e.to[0]) as { from: Pt; to: Pt }[];
    const long = plates.toSorted((a, b) => Math.abs(b.to[1] - b.from[1]) - Math.abs(a.to[1] - a.from[1]))[0];
    expect(long.from[0]).toBeGreaterThan(1);
  });
  it("gives every piece its step", () => {
    for (const e of [...resistor([0, 0], [3, 0], "R", { step: 2 }), ...source([0, 0], [3, 0], "V", { step: 2 }), ...magnet([2, 2], 2, 0.6, { step: 2 })]) expect(e.step).toBe(2);
  });
});

describe("charges, magnets, fields", () => {
  it("colours a positive charge red and a negative one blue", () => {
    expect(charge([1, 1], "+")).toMatchObject({ kind: "atom", label: "+", tone: "bad" });
    expect(charge([1, 1], "−2 μC")).toMatchObject({ tone: "accent" });
  });
  it("puts the north pole on the right, or the left when flipped", () => {
    const north = (flip: boolean) => magnet([5, 1], 2, 0.6, { flip }).find((e) => e.label === "N") as { at: Pt };
    expect(north(false).at[0]).toBeGreaterThan(5);
    expect(north(true).at[0]).toBeLessThan(5);
  });
  it("points radial arrows out, or in", () => {
    const [out] = radial([0, 0], 1, 2, 4) as { from: Pt; to: Pt }[];
    const [inn] = radial([0, 0], 1, 2, 4, { inward: true }) as { from: Pt; to: Pt }[];
    expect(Math.hypot(...out.to)).toBeCloseTo(2);
    expect(Math.hypot(...inn.to)).toBeCloseTo(1);
  });
  it("draws a cylinder's two ends and two sides, a meter's letter, a wire's corners", () => {
    expect(cylinder([5, 2], 4, 1).map((e) => e.kind).sort()).toEqual(["ellipse", "ellipse", "segment", "segment"]);
    expect(meter([1, 1], "G")).toMatchObject({ kind: "atom", label: "G" });
    expect(wire([[0, 0], [1, 0], [1, 1]])).toMatchObject({ kind: "curve", points: [[0, 0], [1, 0], [1, 1]] });
  });
});
