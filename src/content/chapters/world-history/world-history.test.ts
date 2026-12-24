import { readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ancestorsOf, validateChapter } from "../../validate";
import { worldHistory } from "./index";

describe("Std XI World History chapter", () => {
  it("passes structural validation", () => {
    expect(validateChapter(worldHistory)).toEqual([]);
  });

  it("is Std XI history", () => {
    expect([worldHistory.subject, worldHistory.standard]).toEqual(["history", 11]);
  });

  it("keeps the graph: 4 concepts, 0 edges", () => {
    const edges = worldHistory.graph.reduce((n, node) => n + node.prereqs.length, 0);
    expect(worldHistory.graph).toHaveLength(4);
    expect(edges).toBe(0);
  });

  it("keeps edges transitively reduced", () => {
    const redundant: string[] = [];
    for (const node of worldHistory.graph) {
      for (const p of node.prereqs) {
        const viaOthers = node.prereqs.filter((q) => q !== p).some((q) => ancestorsOf(worldHistory.graph, q).has(p));
        if (viaOthers) redundant.push(`${node.id} <- ${p}`);
      }
    }
    expect(redundant).toEqual([]);
  });

  it("registers every concept file", () => {
    const files = readdirSync(join(__dirname, "concepts")).filter((f) => /^c\d\d-.+\.ts$/.test(f));
    const ids = files.map((f) => f.slice(0, 3).toUpperCase()).sort();
    expect(worldHistory.concepts.map((c) => c.id).sort()).toEqual(ids);
  });
});
