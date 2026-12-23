import { readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ancestorsOf, validateChapter } from "../../validate";
import { humanHealthDiseases } from "./index";

describe("Std XII Human Health and Diseases chapter", () => {
  it("passes structural validation", () => {
    expect(validateChapter(humanHealthDiseases)).toEqual([]);
  });

  it("is Std XII biology", () => {
    expect([humanHealthDiseases.subject, humanHealthDiseases.standard]).toEqual(["biology", 12]);
  });

  it("keeps the graph: 10 concepts, 9 edges", () => {
    const edges = humanHealthDiseases.graph.reduce((n, node) => n + node.prereqs.length, 0);
    expect(humanHealthDiseases.graph).toHaveLength(10);
    expect(edges).toBe(9);
  });

  it("keeps edges transitively reduced", () => {
    const redundant: string[] = [];
    for (const node of humanHealthDiseases.graph) {
      for (const p of node.prereqs) {
        const viaOthers = node.prereqs.filter((q) => q !== p).some((q) => ancestorsOf(humanHealthDiseases.graph, q).has(p));
        if (viaOthers) redundant.push(`${node.id} <- ${p}`);
      }
    }
    expect(redundant).toEqual([]);
  });

  it("registers every concept file", () => {
    const files = readdirSync(join(__dirname, "concepts")).filter((f) => /^c\d\d-.+\.ts$/.test(f));
    const ids = files.map((f) => f.slice(0, 3).toUpperCase()).sort();
    expect(humanHealthDiseases.concepts.map((c) => c.id).sort()).toEqual(ids);
  });
});
