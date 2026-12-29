import { describe, expect, it } from "vitest";
import { space } from "./space.ts";

describe("space", () => {
  const s = space([5, 4], 1);

  it("draws y to the right, z up and x towards the reader, down and left", () => {
    expect(s.p(0, 0, 0)).toEqual([5, 4]);
    expect(s.p(0, 2, 0)).toEqual([7, 4]);
    expect(s.p(0, 0, 2)).toEqual([5, 6]);
    expect(s.p(2, 0, 0)).toEqual([4, 3.2]);
  });

  it("names the three axes and gives them their own steps", () => {
    const labels = s.axes(3, { steps: [1, 1, 2] }).filter((e) => e.label);
    expect(labels.map((e) => [e.label, e.step])).toEqual([["x", 1], ["y", 1], ["z", 2]]);
  });

  it("draws a cuboid from the origin to a point: twelve edges", () => {
    expect(s.cuboid([1, 2, 3], { step: 2 })).toHaveLength(12);
  });

  it("draws a cuboid between any two corners", () => {
    const ends = s.cuboid([3, 3, 3], {}, [1, 1, 1]).flatMap((e) => (e.kind === "segment" ? [e.from, e.to] : []));
    expect(ends).toContainEqual(s.p(1, 1, 1));
    expect(ends).not.toContainEqual(s.p(0, 0, 0));
  });
});
