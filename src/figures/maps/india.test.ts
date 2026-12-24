import { describe, expect, it } from "vitest";
import { validateFigure } from "@/content/validate";
import type { Pt } from "@/content/types";
import { geo, INDIA_OUTLINE, indiaFigure } from "./india";

/** Ray casting: is the point inside any of the outline's pieces? */
function inIndia(p: Pt): boolean {
  return INDIA_OUTLINE.some((ring) => {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [x1, y1] = ring[i];
      const [x2, y2] = ring[j];
      if (y1 > p[1] !== y2 > p[1] && p[0] < ((x2 - x1) * (p[1] - y1)) / (y2 - y1) + x1) inside = !inside;
    }
    return inside;
  });
}

describe("India outline", () => {
  it("follows India's official boundary: all of Jammu and Kashmir, Ladakh and Arunachal Pradesh inside", () => {
    for (const [name, lon, lat] of [
      ["New Delhi", 77.21, 28.61],
      ["Gilgit", 74.31, 35.92],
      ["Muzaffarabad", 73.47, 34.37],
      ["Aksai Chin", 79.5, 35.2],
      ["Tawang", 91.86, 27.59],
      ["Nagercoil, near the southern tip", 77.41, 8.18],
      ["Port Blair", 92.73, 11.62],
    ] as const) {
      expect(inIndia(geo(lon, lat)), name).toBe(true);
    }
  });

  it("leaves out the neighbours", () => {
    for (const [name, lon, lat] of [
      ["Lahore", 74.35, 31.55],
      ["Kathmandu", 85.32, 27.72],
      ["Dhaka", 90.41, 23.81],
      ["Lhasa", 91.11, 29.65],
      ["Colombo", 79.86, 6.93],
    ] as const) {
      expect(inIndia(geo(lon, lat)), name).toBe(false);
    }
  });
});

describe("indiaFigure", () => {
  const delhi = { kind: "point" as const, at: geo(77.21, 28.61), label: "Delhi" };

  it("puts the outline under the author's elements, in a view around India", () => {
    const f = indiaFigure("Delhi on a map of India", [delhi]);
    expect(f.axes).toBe("none");
    expect(f.elements.at(-1)).toEqual(delhi);
    expect(f.elements.filter((e) => e.kind === "area").length).toBe(INDIA_OUTLINE.length);
    expect(validateFigure(f, "map")).toEqual([]);
  });

  it("can zoom to a part of India, by longitude and latitude", () => {
    const f = indiaFigure("North India", [delhi], { lon: [68, 90], lat: [20, 37.5] });
    expect(f.view.x[0]).toBeCloseTo(geo(68, 0)[0]);
    expect(f.view.y).toEqual([20, 37.5]);
  });
});
