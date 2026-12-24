import { readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ancestorsOf, validateChapter } from "../../validate";
import { ancientIndia } from "./index";

describe("Std XII Ancient India chapter", () => {
  it("passes structural validation", () => {
    expect(validateChapter(ancientIndia)).toEqual([]);
  });

  it("is Std XII history", () => {
    expect([ancientIndia.subject, ancientIndia.standard]).toEqual(["history", 12]);
  });

  it("keeps the graph: 9 concepts, 7 edges", () => {
    const edges = ancientIndia.graph.reduce((n, node) => n + node.prereqs.length, 0);
    expect(ancientIndia.graph).toHaveLength(9);
    expect(edges).toBe(7);
  });

  it("keeps edges transitively reduced", () => {
    const redundant: string[] = [];
    for (const node of ancientIndia.graph) {
      for (const p of node.prereqs) {
        const viaOthers = node.prereqs.filter((q) => q !== p).some((q) => ancestorsOf(ancientIndia.graph, q).has(p));
        if (viaOthers) redundant.push(`${node.id} <- ${p}`);
      }
    }
    expect(redundant).toEqual([]);
  });

  it("registers every concept file", () => {
    const files = readdirSync(join(__dirname, "concepts")).filter((f) => /^c\d\d-.+\.ts$/.test(f));
    const ids = files.map((f) => f.slice(0, 3).toUpperCase()).sort();
    expect(ancientIndia.concepts.map((c) => c.id).sort()).toEqual(ids);
  });
});
