import { describe, expect, it } from "vitest";
import type { FigureElement } from "@/content/types";
import { benzene, marks, mol, rxn, tetra, zigzag } from "./organic.ts";

type Of<K extends FigureElement["kind"]> = Extract<FigureElement, { kind: K }>;
const only = <K extends FigureElement["kind"]>(els: FigureElement[], kind: K) => els.filter((e) => e.kind === kind) as Of<K>[];

describe("organic drawing helpers", () => {
  it("draws a molecule from its written form: groups in order, one line for each shared pair", () => {
    const m = mol([5, 2], "CH₃-CH=CH-C≡N");
    expect(only(m.els, "label").map((l) => l.label)).toEqual(["CH₃", "CH", "CH", "C", "N"]);
    expect(only(m.els, "segment")).toHaveLength(1 + 2 + 1 + 3);
    expect([...m.at].sort((a, b) => a[0] - b[0])).toEqual(m.at);
    expect((m.left + m.right) / 2).toBeCloseTo(5);
  });

  it("leaves charges and minus signs alone: only a plain hyphen is a bond", () => {
    expect(only(mol([5, 2], "OH⁻").els, "segment")).toHaveLength(0);
  });

  it("hangs groups above and below a chosen atom", () => {
    const m = mol([5, 2], "CH₃-CH-CH₃", { up: { 1: "Br" }, down: { 1: "H" } });
    const [up, down] = ["Br", "H"].map((t) => only(m.els, "label").find((l) => l.label === t)!);
    expect(up.at[0]).toBeCloseTo(m.at[1][0]);
    expect(up.at[1]).toBeGreaterThan(m.at[1][1]);
    expect(down.at[1]).toBeLessThan(m.at[1][1]);
  });

  it("lays a reaction out centred, with the reagent over the arrow, and refuses one that is too wide", () => {
    const els = rxn(3, "R-OH + HX", "ZnCl₂", "R-X + H₂O", { step: 2 });
    expect(only(els, "vector")).toHaveLength(1);
    expect(only(els, "label").map((l) => l.label)).toEqual(["R", "OH", "+", "HX", "ZnCl₂", "R", "X", "+", "H₂O"]);
    expect(els.every((e) => e.step === 2)).toBe(true);
    expect(() => rxn(3, "CH₃-CH₂-CH₂-CH₂-CH₂-CH₂-OH", "conc. H₂SO₄", "CH₃-CH₂-CH₂-CH₂-CH=CH₂")).toThrow(/too wide/);
  });

  it("can show the arrow, reagent and products a step later", () => {
    const els = rxn(3, "R-X", "KOH", "R-OH", { step: 1, then: 2 });
    expect(els.filter((e) => e.step === 2 && e.kind === "label").map((e) => e.label)).toEqual(["KOH", "R", "OH"]);
  });

  it("draws benzene with six sides, three double bonds and its groups outside the ring", () => {
    const els = benzene([5, 3], { 0: "OH", 3: "NO₂" });
    expect(only(els, "segment")).toHaveLength(6 + 3 + 2);
    for (const l of only(els, "label")) expect(Math.hypot(l.at[0] - 5, l.at[1] - 3)).toBeGreaterThan(0.75);
  });

  it("draws a bond-line chain that zigzags, with double bonds where asked", () => {
    const z = zigzag([1, 1], 4, { double: [1] });
    expect(z.at).toHaveLength(4);
    expect(z.at[0][1]).not.toBe(z.at[1][1]);
    expect(only(z.els, "segment")).toHaveLength(4);
  });
});

describe("marks and tetrahedral carbons", () => {
  it("writes a word under each group that has one", () => {
    const m = mol([5, 2], "CH₃-CH₂-Br");
    const els = marks(m.at, ["1°", "", "X"], { step: 2 }) as Of<"label">[];
    expect(els.map((e) => e.label)).toEqual(["1°", "X"]);
    expect(els[1].at[0]).toBeCloseTo(m.at[2][0]);
  });

  it("draws a carbon with two plain bonds, one wedge and one dashed, and all four groups", () => {
    const els = tetra([3, 3], ["Cl", "CH₃", "H", "C₂H₅"]);
    expect(only(els, "label").map((l) => l.label)).toEqual(["Cl", "CH₃", "H", "C₂H₅", "C"]);
    expect(only(els, "area")).toHaveLength(1);
  });

  it("mirrors left and right for the other hand, keeping the same groups", () => {
    const [a, b] = [false, true].map((mirror) => only(tetra([3, 3], ["Cl", "CH₃", "H", "C₂H₅"], { mirror }), "label"));
    b.forEach((l, i) => expect(l.at[0] - 3).toBeCloseTo(3 - a[i].at[0]));
  });
});
