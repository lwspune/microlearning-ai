import { describe, expect, it } from "vitest";
import type { Figure, FigureElement } from "@/content/types";
import { validateFigure } from "../content/validate.ts";
import { bars, box, fig, flow, plot, table } from "./draw.ts";

type Of<K extends FigureElement["kind"]> = Extract<FigureElement, { kind: K }>;
const boxes = (els: FigureElement[]) => els.filter((e): e is Of<"box"> => e.kind === "box");
const valid = (f: Figure) => validateFigure(f, "f");

describe("drawing helpers", () => {
  it("makes a figure 10 wide with no axes, from elements and lists of them", () => {
    const f = fig("a box", 4, box([5, 2], 2, 1, "hi"), [box([5, 3], 2, 1)]);
    expect(f).toMatchObject({ alt: "a box", axes: "none", view: { x: [0, 10], y: [0, 4] } });
    expect(f.elements).toHaveLength(2);
  });

  it("lays a flow out in one row inside the frame, each box wide enough for its words, one step a box", () => {
    const f = flow(2, ["gas", "liquid", "solid"], { steps: true });
    const bs = boxes(f);
    expect(valid(fig("a flow", 4, f))).toEqual([]);
    expect(bs.map((b) => b.step)).toEqual([1, 2, 3]);
    expect(bs[0].at[0] - bs[0].w / 2).toBeGreaterThanOrEqual(0);
    expect(bs[2].at[0] + bs[2].w / 2).toBeLessThanOrEqual(10);
    expect(f.filter((e) => e.kind === "vector")).toHaveLength(2);
  });

  it("refuses a flow too long for the frame", () => {
    expect(() => flow(2, ["a very long first label here", "and a very long second one"])).toThrow(/too wide/);
  });

  it("draws bars to scale, longest first in length, with their values", () => {
    const bs = boxes(bars([["Li", 520], ["F", 1681]], { top: 3 }));
    expect(bs[1].w / bs[0].w).toBeCloseTo(1681 / 520, 1);
  });

  it("maps a plot's 0 to 1 coordinates into its frame", () => {
    const p = plot({ at: [1, 1], w: 4, h: 2, x: "distance", y: "energy" });
    expect(p.pt(0, 0)).toEqual([1, 1]);
    expect(p.pt(1, 1)).toEqual([5, 3]);
    const c = p.curve((u) => u * u, { step: 2 }) as Of<"curve">;
    expect(c.points[0]).toEqual([1, 1]);
    expect(c.points.at(-1)).toEqual([5, 3]);
    expect(c.step).toBe(2);
  });

  it("cuts a plotted curve where it leaves the frame", () => {
    const c = plot({ at: [0, 0], w: 4, h: 2 }).curve((u) => 3 * u) as Of<"curve">;
    expect(Math.max(...c.points.map((q) => q[1]))).toBeLessThanOrEqual(2.001);
  });

  it("sets a table's rows under its heads, one step a row when asked", () => {
    const t = table(["", "Metals", "Nonmetals"], [["ions", "cations", "anions"], ["oxides", "basic", "acidic"]], { top: 4, widths: [2, 3, 3], steps: true });
    expect(valid(fig("a table", 5, t))).toEqual([]);
    expect(boxes(t).filter((b) => b.step === 2)).toHaveLength(2);
  });

  it("refuses a table cell too narrow for its words", () => {
    expect(() => table(["a"], [["much too long for it"]], { top: 4, widths: [1] })).toThrow(/much too long/);
  });
});
