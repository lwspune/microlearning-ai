import { describe, expect, it } from "vitest";
import { validateFigure } from "@/content/validate";
import type { Pt } from "@/content/types";
import { WORLD_LAND, world, worldFigure } from "./world";

/** Ray casting: is the point on land? */
function onLand(p: Pt): boolean {
  return WORLD_LAND.some((ring) => {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [x1, y1] = ring[i];
      const [x2, y2] = ring[j];
      if (y1 > p[1] !== y2 > p[1] && p[0] < ((x2 - x1) * (p[1] - y1)) / (y2 - y1) + x1) inside = !inside;
    }
    return inside;
  });
}

describe("world land outline", () => {
  it("has every continent and large island", () => {
    for (const [name, lon, lat] of [
      ["Nagpur", 79.09, 21.15],
      ["Beijing", 116.4, 39.9],
      ["Berlin", 13.4, 52.52],
      ["Nairobi", 36.82, -1.29],
      ["Denver", -104.99, 39.74],
      ["Brasilia", -47.93, -15.78],
      ["Alice Springs", 133.88, -23.7],
      ["central Greenland", -40, 72],
      ["central Japan", 138.2, 36.3],
      ["Antarctica", 80, -75],
    ] as const) {
      expect(onLand(world(lon, lat)), name).toBe(true);
    }
  });

  it("leaves the seas open", () => {
    for (const [name, lon, lat] of [
      ["Arabian Sea", 65, 15],
      ["Bay of Bengal", 88, 14],
      ["mid Atlantic", -35, 25],
      ["mid Pacific", -140, 10],
      ["Mediterranean", 18, 35],
      ["Dogger Bank", 2.5, 54.8],
    ] as const) {
      expect(onLand(world(lon, lat)), name).toBe(false);
    }
  });

  it("stays small enough to repeat in many figures", () => {
    expect(WORLD_LAND.reduce((n, ring) => n + ring.length, 0)).toBeLessThan(900);
  });
});

describe("worldFigure", () => {
  const mumbai = { kind: "point" as const, at: world(72.88, 19.08), label: "Mumbai" };

  it("draws the land under the author's elements and passes the figure rules", () => {
    const figure = worldFigure("A world map marking Mumbai", [mumbai]);
    expect(figure.elements.length).toBeGreaterThan(40);
    expect(figure.elements.at(-1)).toEqual(mumbai);
    expect(validateFigure(figure, "world")).toEqual([]);
  });

  it("zooms to a box and leaves out the land that box cannot show", () => {
    const figure = worldFigure("South Asia, marking Mumbai", [mumbai], { lon: [60, 100], lat: [0, 40] });
    expect(figure.view.x[0]).toBeCloseTo(world(60, 0)[0]);
    expect(figure.view.y).toEqual([0, 40]);
    expect(figure.elements.length).toBeLessThan(WORLD_LAND.length);
  });
});
