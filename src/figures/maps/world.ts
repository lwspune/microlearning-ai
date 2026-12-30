import type { Figure, FigureElement, Pt } from "@/content/types";
import { WORLD_LAND } from "./worldLand.ts";

export { WORLD_LAND };

const K = 0.85;
const r = (v: number) => Math.round(v * 100) / 100;

/** A place on a world map figure, from its longitude and latitude in degrees (east and north positive). */
export function world(lon: number, lat: number): Pt {
  return [r(lon * K), r(lat)];
}

/** The inhabited world: Antarctica is left out unless `around` reaches down to it. */
const ALL = { lon: [-170, 180] as [number, number], lat: [-56, 78] as [number, number] };

/**
 * A map figure: the world's land (muted, under everything, no borders) and then the author's elements, placed with
 * world(). `around` zooms to a box of longitudes and latitudes; land wholly outside it is left out.
 */
export function worldFigure(alt: string, elements: FigureElement[], around = ALL): Figure {
  const x: [number, number] = [world(around.lon[0], 0)[0], world(around.lon[1], 0)[0]];
  const y = around.lat;
  const shown = WORLD_LAND.filter((ring) => {
    const xs = ring.map((p) => p[0]), ys = ring.map((p) => p[1]);
    return Math.max(...xs) > x[0] && Math.min(...xs) < x[1] && Math.max(...ys) > y[0] && Math.min(...ys) < y[1];
  });
  const land: FigureElement[] = shown.map((points) => ({ kind: "area", points, tone: "muted" }));
  return { alt, axes: "none", view: { x, y }, elements: [...land, ...elements] };
}

/** A small rectangle, drawn as an area: a map symbol or the extent of a zone, from its corners in degrees. */
export function zone(lon: [number, number], lat: [number, number], o: { step?: number; tone?: FigureElement["tone"] } = {}): FigureElement {
  return { kind: "area", points: [world(lon[0], lat[0]), world(lon[1], lat[0]), world(lon[1], lat[1]), world(lon[0], lat[1])], ...o };
}
