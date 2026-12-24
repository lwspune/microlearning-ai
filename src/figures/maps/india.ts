import type { Figure, FigureElement, Pt } from "@/content/types";
import { INDIA_OUTLINE } from "./indiaOutline.ts";
import { INDIA_RIVERS } from "./indiaRivers.ts";

export { INDIA_OUTLINE };

/** The rivers river() can draw, under NCERT's names. */
export const RIVERS = Object.keys(INDIA_RIVERS) as (keyof typeof INDIA_RIVERS)[];

/**
 * A river's course for a map figure (Natural Earth's centreline, public domain): one curve per stretch, appearing at
 * `step`. Label it with a `label` element at a real place on its bank, placed with geo().
 */
export function river(name: keyof typeof INDIA_RIVERS, step?: number): FigureElement[] {
  return INDIA_RIVERS[name].map((points): FigureElement => ({ kind: "curve", points, tone: "accent", ...(step && { step }) }));
}

/** Longitude is shortened by cos 23° (India's middle latitude), so the map keeps its shape. */
const K = Math.cos((23 * Math.PI) / 180);
const r = (v: number) => Math.round(v * 1000) / 1000;

/** A place on a map figure, from its longitude and latitude in degrees (east and north positive). */
export function geo(lon: number, lat: number): Pt {
  return [r(lon * K), r(lat)];
}

/** All of India, with a little sea around it. */
const ALL_INDIA = { lon: [67, 98.5] as [number, number], lat: [6, 38] as [number, number] };

/**
 * A map figure: India's outline (muted, under everything) and then the author's elements, placed with geo().
 * `around` zooms to a box of longitudes and latitudes (default: all of India).
 */
export function indiaFigure(alt: string, elements: FigureElement[], around = ALL_INDIA): Figure {
  const outline: FigureElement[] = INDIA_OUTLINE.map((points) => ({ kind: "area", points, tone: "muted" }));
  return {
    alt,
    axes: "none",
    view: { x: [geo(around.lon[0], 0)[0], geo(around.lon[1], 0)[0]], y: around.lat },
    elements: [...outline, ...elements],
  };
}
