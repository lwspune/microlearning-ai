import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ancestorsOf, validateChapter } from "../../validate";
import { indiaEconomic } from "./index";

describe("Std XII India's Resources and Economy chapter", () => {
  it("passes structural validation", () => {
    expect(validateChapter(indiaEconomic)).toEqual([]);
  });

  it("is Std XII geography", () => {
    expect([indiaEconomic.subject, indiaEconomic.standard]).toEqual(["geography", 12]);
  });

  it("keeps the graph: 6 concepts, 1 edges", () => {
    const edges = indiaEconomic.graph.reduce((n, node) => n + node.prereqs.length, 0);
    expect(indiaEconomic.graph).toHaveLength(6);
    expect(edges).toBe(1);
  });

  it("keeps edges transitively reduced", () => {
    const redundant: string[] = [];
    for (const node of indiaEconomic.graph) {
      for (const p of node.prereqs) {
        const viaOthers = node.prereqs.filter((q) => q !== p).some((q) => ancestorsOf(indiaEconomic.graph, q).has(p));
        if (viaOthers) redundant.push(`${node.id} <- ${p}`);
      }
    }
    expect(redundant).toEqual([]);
  });

  it("registers every concept file", () => {
    const dir = join(__dirname, "concepts");
    const files = existsSync(dir) ? readdirSync(dir).filter((f) => /^c\d\d-.+\.ts$/.test(f)) : [];
    expect(indiaEconomic.concepts.map((c) => c.id).sort()).toEqual(files.map((f) => f.slice(0, 3).toUpperCase()).sort());
  });
});
