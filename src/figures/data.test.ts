import { describe, expect, it } from "vitest";
import { cells, columns, ruler, span, stacks } from "./data";

describe("data figures", () => {
  it("draws columns to scale, side by side on one base", () => {
    const els = columns([5, 10], { at: [1, 2], w: 4, h: 3 });
    const boxes = els.filter((e) => e.kind === "box");
    expect(boxes).toMatchObject([{ at: [2, 2.75], w: 2, h: 1.5 }, { at: [4, 3.5], w: 2, h: 3 }]);
  });
  it("puts edge names under the joins and values above the columns", () => {
    const labels = columns([5, 10], { at: [1, 2], w: 4, h: 3, edges: ["0", "10", "20"], values: true }).filter((e) => e.kind === "label");
    expect(labels.map((l) => l.at[0])).toEqual([2, 4, 1, 3, 5]);
  });
  it("places a value on a ruler", () => {
    const r = ruler({ y: 3, x: [1, 9], range: [0, 40], ticks: [0, 20] });
    expect(r.at(20)).toBe(5);
    expect(r.els.filter((e) => e.kind === "label").map((l) => l.at[0])).toEqual([1, 5]);
  });
  it("marks part of a ruler, filled where an end is in, hollow where it is out, an arrow where there is none", () => {
    const r = ruler({ y: 3, x: [1, 9], range: [0, 40] });
    expect(span(r, [10, "in"], [20, "out"], { step: 2 })).toMatchObject([
      { kind: "segment", from: [3, 3], to: [5, 3], step: 2 },
      { kind: "point", at: [3, 3], step: 2 },
      { kind: "point", at: [5, 3], hollow: true, step: 2 },
    ]);
    expect(span(r, [20, "out"], undefined)).toMatchObject([{ kind: "vector", from: [5, 3], to: [9.35, 3] }, { kind: "point", hollow: true }]);
    expect(span(r, undefined, [20, "in"])).toMatchObject([{ kind: "vector", from: [5, 3], to: [0.65, 3] }, { kind: "point" }]);
  });
  it("stacks one dot per observation", () => {
    expect(stacks([[2, 1], [5, 3]], { x: (v) => v, y: 1 }).filter((e) => e.kind === "point").map((p) => p.at)).toEqual([[2, 1], [5, 1], [5, 1.45], [5, 1.9]]);
  });
  it("centres a row of cells", () => {
    expect(cells(4, ["a", "b", "c"], { w: 1 }).map((e) => "at" in e && e.at)).toEqual([[4, 4], [5, 4], [6, 4]]);
  });
});
