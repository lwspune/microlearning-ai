import type { FigureElement, Pt } from "@/content/types";
import { arrow, line, type Look } from "./draw.ts";
import { LABEL_CHAR_PX } from "./geometry.ts";
import { bond, hash, polarPt, text, wedge } from "./molecule.ts";

/**
 * Organic molecules for figures with `axes: "none"` on a view 10 wide. A molecule is written as chemists type it:
 * "-", "=" and "≡" are bonds, "⌬" is a benzene ring, anything else is a group. Charges use "⁻" and "−", never "-".
 */
type Tone = FigureElement["tone"];
type MolLook = Look & {
  /** Groups hanging above or below the atom with that place in the row. */
  up?: Record<number, string>;
  down?: Record<number, string>;
  /** Colours for single groups, by place; hanging groups take `hang`. */
  tones?: Record<number, Tone>;
  hang?: Tone;
};

const r3 = (v: number) => Math.round(v * 1000) / 1000;
const width = (s: string) => (s === "⌬" ? 0.92 : (s.length * LABEL_CHAR_PX) / 40);
const BOND = 0.42;
const HANG = 0.85;
const ORDER = { "-": 1, "=": 2, "≡": 3 } as const;
const parse = (written: string) => written.split(/([-=≡])/);
const molWidth = (written: string) => parse(written).reduce((w, t, i) => w + (i % 2 ? BOND : width(t)), 0);

/** Six sides and the three inner lines of the double bonds; the first corner is at `turn` degrees. */
function hexagon(c: Pt, r: number, turn: number, o: Look): FigureElement[] {
  const ring = (k: number) => Array.from({ length: 6 }, (_, i) => polarPt(c, k, turn - i * 60));
  const [out, inn] = [ring(r), ring(r * 0.76)];
  return out.flatMap((p, i) => {
    const j = (i + 1) % 6;
    const trim = (a: Pt, b: Pt): Pt => [r3(a[0] + (b[0] - a[0]) * 0.1), r3(a[1] + (b[1] - a[1]) * 0.1)];
    return [line(p, out[j], o), ...(i % 2 ? [] : [line(trim(inn[i], inn[j]), trim(inn[j], inn[i]), o)])];
  });
}

/** A molecule in one row, centred on `c`. `at` gives each group's place, for arrows and lone pairs. */
export function mol(c: Pt, written: string, o: MolLook = {}): { els: FigureElement[]; at: Pt[]; left: number; right: number } {
  const look = { step: o.step, tone: o.tone };
  const tokens = parse(written);
  const total = molWidth(written);
  let x = c[0] - total / 2;
  const els: FigureElement[] = [];
  const at: Pt[] = [];
  tokens.forEach((t, i) => {
    if (i % 2) {
      els.push(...bond([r3(x + 0.03), c[1]], [r3(x + BOND - 0.03), c[1]], { step: o.step, order: ORDER[t as keyof typeof ORDER] }));
      x += BOND;
      return;
    }
    const n = i / 2;
    const p: Pt = [r3(x + width(t) / 2), c[1]];
    const l = { step: o.step, tone: o.tones?.[n] ?? o.tone };
    at.push(p);
    els.push(...(t === "⌬" ? hexagon(p, 0.46, 0, { ...l, step: o.step }) : t ? [text(p, t, l)] : []));
    for (const [group, dir] of [[o.up?.[n], 1], [o.down?.[n], -1]] as const) {
      if (!group) continue;
      els.push(...bond([p[0], r3(p[1] + dir * 0.2)], [p[0], r3(p[1] + dir * (HANG - 0.22))], { step: o.step }), text([p[0], r3(p[1] + dir * HANG)], group, { ...look, tone: o.hang ?? o.tone }));
    }
    x += width(t);
  });
  return { els, at, left: r3(c[0] - total / 2), right: r3(c[0] + total / 2) };
}

/**
 * A reaction in one row: "R-OH + HX" → "R-X + H₂O", the reagent over the arrow and conditions under it.
 * With `then`, the arrow and products appear at that step.
 */
export function rxn(y: number, from: string, reagent: string, to: string, o: Look & { under?: string; then?: number; tones?: [Tone, Tone]; up?: [MolLook["up"], MolLook["up"]]; down?: [MolLook["down"], MolLook["down"]] } = {}): FigureElement[] {
  const PLUS = 0.62;
  const side = (s: string) => s.split(" + ");
  const w = (s: string) => side(s).reduce((a, m) => a + molWidth(m), 0) + (side(s).length - 1) * PLUS;
  const shaft = Math.max(1, width(reagent) + 0.3, width(o.under ?? "") + 0.3);
  const total = w(from) + w(to) + shaft + 0.3;
  if (total > 9.95) throw new Error(`reaction "${from} → ${to}" is too wide: ${total.toFixed(1)} of 10`);
  let x = (10 - total) / 2;
  const late = o.then ?? o.step;
  const place = (s: string, k: 0 | 1, step?: number) =>
    side(s).flatMap((m, i) => {
      const plus = i ? [text([r3(x + PLUS / 2), y], "+", { step })] : [];
      if (i) x += PLUS;
      const d = mol([r3(x + molWidth(m) / 2), y], m, { step, tone: o.tones?.[k], ...(i === 0 && { up: o.up?.[k], down: o.down?.[k] }) });
      x += molWidth(m);
      return [...plus, ...d.els];
    });
  const first = place(from, 0, o.step);
  const a = r3(x + 0.15);
  x += shaft + 0.3;
  return [
    ...first,
    arrow([a, y], [r3(a + shaft), y], { step: late }),
    ...(reagent ? [text([r3(a + shaft / 2), r3(y + 0.36)], reagent, { step: late, tone: "muted" })] : []),
    ...(o.under ? [text([r3(a + shaft / 2), r3(y - 0.38)], o.under, { step: late, tone: "muted" })] : []),
    ...place(to, 1, late),
  ];
}

/** A benzene ring with groups at its corners: 0 at the top, then clockwise. */
export function benzene(c: Pt, groups: Record<number, string> = {}, o: Look & { r?: number; groupTone?: Tone; tones?: Record<number, Tone> } = {}): FigureElement[] {
  const r = o.r ?? 0.75;
  return [
    ...hexagon(c, r, 90, { step: o.step, tone: o.tone }),
    ...Object.entries(groups).flatMap(([k, g]) => {
      const deg = 90 - Number(k) * 60;
      const l = { step: o.step, tone: o.tones?.[Number(k)] ?? o.groupTone };
      const end = polarPt(c, r + 0.32, deg);
      const side = Math.cos((deg * Math.PI) / 180);
      const label: Pt = Math.abs(side) < 0.1 ? polarPt(c, r + 0.58, deg) : [r3(end[0] + Math.sign(side) * (width(g) / 2 + 0.06)), r3(end[1] + 0.06 * Math.sign(end[1] - c[1]))];
      return [line(polarPt(c, r, deg), end, { step: o.step, tone: o.tone }), text(label, g, l)];
    }),
  ];
}

/** A bond-line chain of `n` carbons starting at `at`, going right. `double` lists the bonds (0 first) that are double. */
export function zigzag(at: Pt, n: number, o: Look & { double?: number[]; dx?: number; dy?: number; down?: boolean } = {}): { els: FigureElement[]; at: Pt[] } {
  const [dx, dy] = [o.dx ?? 0.62, o.dy ?? 0.36];
  const pts = Array.from({ length: n }, (_, i): Pt => [r3(at[0] + i * dx), r3(at[1] + (i % 2 ? (o.down ? -dy : dy) : 0))]);
  const look = { step: o.step, tone: o.tone };
  return { at: pts, els: pts.slice(1).flatMap((p, i) => bond(pts[i], p, { ...look, order: o.double?.includes(i) ? 2 : 1 })) };
}

/** Small words under (or, with a positive `dy`, over) the groups of a molecule: "1°", "δ⁺", a locant. */
export const marks = (at: Pt[], words: string[], o: Look & { dy?: number } = {}): FigureElement[] =>
  at.flatMap((p, i) => (words[i] ? [text([p[0], r3(p[1] + (o.dy ?? -0.5))], words[i], { step: o.step, tone: o.tone ?? "bad" })] : []));

/** A tetrahedral carbon: groups on top, at the left, towards you (wedge) and away (dashes). `mirror` draws its mirror image. */
export function tetra(c: Pt, groups: [string, string, string, string], o: Look & { mirror?: boolean; tones?: Tone[]; centre?: Tone } = {}): FigureElement[] {
  const m = (deg: number) => (o.mirror ? 180 - deg : deg);
  const dirs = [90, 200, 290, 340].map(m);
  const s = { step: o.step };
  return [
    line(c, polarPt(c, 0.8, dirs[0]), s),
    line(c, polarPt(c, 0.8, dirs[1]), s),
    ...wedge(c, polarPt(c, 0.8, dirs[2]), s),
    ...hash(c, polarPt(c, 0.8, dirs[3]), s),
    ...groups.map((g, i) => {
      const e = polarPt(c, 1.05, dirs[i]);
      const side = Math.cos((dirs[i] * Math.PI) / 180);
      return text([r3(e[0] + (Math.abs(side) > 0.5 ? Math.sign(side) * (width(g) / 2 - 0.12) : 0)), e[1]], g, { ...s, tone: o.tones?.[i] });
    }),
    text(c, "C", { ...s, tone: o.centre }),
  ];
}
