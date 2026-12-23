import { readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ancestorsOf, validateChapter } from "../../validate";
import { indianConstitution } from "./index";

describe("Std XI The Indian Constitution chapter", () => {
  it("passes structural validation", () => {
    expect(validateChapter(indianConstitution)).toEqual([]);
  });

  it("is Std XI polity", () => {
    expect([indianConstitution.subject, indianConstitution.standard]).toEqual(["polity", 11]);
  });

  it("keeps the graph: 8 concepts, 7 edges", () => {
    const edges = indianConstitution.graph.reduce((n, node) => n + node.prereqs.length, 0);
    expect(indianConstitution.graph).toHaveLength(8);
    expect(edges).toBe(7);
  });

  it("keeps edges transitively reduced", () => {
    const redundant: string[] = [];
    for (const node of indianConstitution.graph) {
      for (const p of node.prereqs) {
        const viaOthers = node.prereqs.filter((q) => q !== p).some((q) => ancestorsOf(indianConstitution.graph, q).has(p));
        if (viaOthers) redundant.push(`${node.id} <- ${p}`);
      }
    }
    expect(redundant).toEqual([]);
  });

  it("registers every concept file", () => {
    const files = readdirSync(join(__dirname, "concepts")).filter((f) => /^c\d\d-.+\.ts$/.test(f));
    const ids = files.map((f) => f.slice(0, 3).toUpperCase()).sort();
    expect(indianConstitution.concepts.map((c) => c.id).sort()).toEqual(ids);
  });
});
