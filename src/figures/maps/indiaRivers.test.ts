import { describe, expect, it } from "vitest";
import { validateFigure } from "@/content/validate";
import { geo, indiaFigure, river, RIVERS } from "./india";

/** Shortest distance, in degrees, from a place to a river's course (both in geo() coordinates). */
function distance(name: (typeof RIVERS)[number], lon: number, lat: number): number {
  const [px, py] = geo(lon, lat);
  let best = Infinity;
  for (const el of river(name)) {
    if (el.kind !== "curve") continue;
    for (let i = 1; i < el.points.length; i++) {
      const [[x1, y1], [x2, y2]] = [el.points[i - 1], el.points[i]];
      const [dx, dy] = [x2 - x1, y2 - y1];
      const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy || 1)));
      best = Math.min(best, Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy)));
    }
  }
  return best;
}

describe("India's rivers (Natural Earth river centrelines, public domain)", () => {
  // Cities on each river's bank (or at its source or mouth), from their real coordinates.
  const banks: [river: (typeof RIVERS)[number], city: string, lon: number, lat: number][] = [
    ["Indus", "Leh", 77.58, 34.16],
    ["Jhelum", "Srinagar", 74.8, 34.08],
    ["Sutlej", "Ludhiana", 75.85, 30.95],
    ["Ganga", "Varanasi", 83.0, 25.32],
    ["Ganga", "Patna", 85.14, 25.6],
    ["Yamuna", "Delhi", 77.25, 28.62],
    ["Yamuna", "Agra", 78.02, 27.18],
    ["Chambal", "Kota", 75.85, 25.18],
    ["Brahmaputra", "Guwahati", 91.75, 26.18],
    ["Mahanadi", "Cuttack", 85.88, 20.47],
    ["Godavari", "Rajahmundry", 81.78, 17.0],
    ["Godavari", "Nashik", 73.79, 20.0],
    ["Krishna", "Vijayawada", 80.62, 16.51],
    ["Kaveri", "Tiruchirappalli", 78.69, 10.83],
    ["Narmada", "Jabalpur", 79.95, 23.15],
    ["Narmada", "Bharuch", 72.98, 21.7],
    ["Tapi", "Surat", 72.83, 21.17],
  ];

  it.each(banks)("the %s passes %s", (name, _city, lon, lat) => {
    expect(distance(name, lon, lat)).toBeLessThan(0.25);
  });

  it("keeps the Narmada and the Tapi apart from the east-flowing Godavari", () => {
    expect(distance("Narmada", 81.78, 17.0)).toBeGreaterThan(3);
    expect(distance("Godavari", 72.98, 21.7)).toBeGreaterThan(1);
  });

  it("draws every river as curves that a map figure accepts", () => {
    for (const name of RIVERS) {
      const els = river(name, 2);
      expect(els.length, name).toBeGreaterThan(0);
      expect(els.every((e) => e.kind === "curve" && e.points.length >= 2 && e.step === 2), name).toBe(true);
    }
    expect(validateFigure(indiaFigure("India's rivers", RIVERS.flatMap((n) => river(n))), "rivers")).toEqual([]);
  });
});
