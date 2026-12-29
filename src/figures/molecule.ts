import type { FigureElement, Pt } from "@/content/types";

/**
 * Pieces of chemistry drawings: atoms, bonds, lone pairs, orbitals and dipoles, for figures with `axes: "none"`
 * and a view about 10 wide (40 px a unit). Angles are in degrees, anticlockwise from the right.
 * List bonds and orbitals before the atoms, which hide what is behind them.
 */
type Look = { step?: number; tone?: FigureElement["tone"] };

const r3 = (v: number) => Math.round(v * 1000) / 1000;
const look = ({ step, tone }: Look = {}) => ({ ...(step !== undefined && { step }), ...(tone && { tone }) });
const unit = (a: Pt, b: Pt): Pt => {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  return [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
};
/** The point `along` the direction `u` from `p`, moved `across` it (to its left). */
const off = (p: Pt, u: Pt, along: number, across: number): Pt => [r3(p[0] + along * u[0] - across * u[1]), r3(p[1] + along * u[1] + across * u[0])];

/** The point `dist` from `p` in the direction `deg`. */
export const polarPt = (p: Pt, dist: number, deg: number): Pt => off(p, [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)], dist, 0);

export const atom = (at: Pt, symbol: string, r = 0.42, o?: Look): FigureElement => ({ kind: "atom", at, r, label: symbol, ...look(o) });

/** Words centred on `at`; with `left`, starting there. */
export const text = (at: Pt, label: string, o?: Look & { left?: boolean }): FigureElement =>
  o?.left
    ? { kind: "label", at, label, labelAt: "e", ...look(o) }
    : { kind: "label", at: [at[0], r3(at[1] + 0.32)], label, labelAt: "s", ...look(o) };

/** A single, double or triple bond: one line per shared pair. */
export function bond(a: Pt, b: Pt, o: Look & { order?: 1 | 2 | 3 } = {}): FigureElement[] {
  const n = o.order ?? 1;
  const u = unit(a, b);
  return Array.from({ length: n }, (_, i): FigureElement => {
    const across = (i - (n - 1) / 2) * 0.2;
    return { kind: "segment", from: off(a, u, 0, across), to: off(b, u, 0, across), ...look(o) };
  });
}

/** One electron's dot. */
export const electron = (at: Pt, o?: Look): FigureElement => ({ kind: "point", at, small: true, ...look(o) });

/** Two dots beside an atom, in the direction `deg` from its centre. */
export function lonePair(at: Pt, deg: number, o: Look & { dist?: number } = {}): FigureElement[] {
  const u: Pt = [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)];
  return [0.13, -0.13].map((across) => electron(off(at, u, o.dist ?? 0.58, across), o));
}

/** A bond coming out of the page: a solid wedge, wide at the near atom. */
export function wedge(a: Pt, b: Pt, o?: Look): FigureElement[] {
  const u = unit(a, b);
  return [{ kind: "area", points: [a, off(b, u, 0, 0.15), off(b, u, 0, -0.15)], solid: true, ...look(o) }];
}

/** A bond going behind the page: strokes across it, wider towards the far atom. */
export function hash(a: Pt, b: Pt, o?: Look): FigureElement[] {
  const u = unit(a, b);
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const n = Math.max(4, Math.round(len / 0.16));
  return Array.from({ length: n }, (_, i): FigureElement => {
    const t = (i + 1) / n;
    return { kind: "segment", from: off(a, u, t * len, 0.03 + 0.12 * t), to: off(a, u, t * len, -0.03 - 0.12 * t), ...look(o) };
  });
}

/** An orbital's lobe (or a lone pair's cloud): a teardrop from the nucleus, `len` long and `width` wide. */
export function lobe(at: Pt, deg: number, len: number, width: number, o?: Look): FigureElement {
  const u: Pt = [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)];
  // Teardrop: x = (1 - cos t) / 2, y = sin t sin²(t / 2), whose widest y is 3√3/8.
  const points = Array.from({ length: 36 }, (_, i): Pt => {
    const t = (i / 36) * 2 * Math.PI;
    return off(at, u, (len * (1 - Math.cos(t))) / 2, (width / 2) * ((Math.sin(t) * Math.sin(t / 2) ** 2) / ((3 * Math.sqrt(3)) / 8)));
  });
  return { kind: "area", points, ...look(o) };
}

/** A p orbital: two equal lobes, `len` each, on both sides of the nucleus. */
export const pOrbital = (at: Pt, deg: number, len: number, width: number, o?: Look): FigureElement[] => [
  lobe(at, deg, len, width, o),
  lobe(at, deg + 180, len, width, { ...o, tone: "good" }),
];

/** An s orbital: a filled circle. */
export const sphere = (at: Pt, r: number, o?: Look): FigureElement => ({
  kind: "area",
  points: Array.from({ length: 40 }, (_, i): Pt => [r3(at[0] + r * Math.cos((i * Math.PI) / 20)), r3(at[1] + r * Math.sin((i * Math.PI) / 20))]),
  ...look(o),
});

/** A dipole arrow, from the positive end (crossed) to the negative end. */
export function dipole(a: Pt, b: Pt, o: Look = { tone: "bad" }): FigureElement[] {
  const u = unit(a, b);
  return [
    { kind: "vector", from: a, to: b, ...look(o) },
    { kind: "segment", from: off(a, u, 0.2, 0.15), to: off(a, u, 0.2, -0.15), ...look(o) },
  ];
}

/** Protons (red) and neutrons (grey) packed round `c`; `r` is one particle's radius. */
export const nucleus = (c: Pt, protons: number, neutrons: number, { r = 0.17, step }: { r?: number; step?: number } = {}): FigureElement[] => {
  const n = protons + neutrons;
  return Array.from({ length: n }, (_, i): FigureElement => {
    const isProton = Math.floor(((i + 1) * protons) / n) > Math.floor((i * protons) / n);
    return { kind: "atom", at: polarPt(c, 1.18 * r * Math.sqrt(i), i * 137.5), r, tone: isProton ? "bad" : "muted", ...(step && { step }) };
  });
};
