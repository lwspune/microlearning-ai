import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ancestorsOf, validateChapter } from "../../validate";
import { populationPart1 } from "./index";

describe("Std XII Population: Part 1 chapter", () => {
  it("passes structural validation", () => {
    expect(validateChapter(populationPart1)).toEqual([]);
  });

  it("is Std XII geography", () => {
    expect([populationPart1.subject, populationPart1.standard]).toEqual(["geography", 12]);
  });

  it("keeps the graph: 5 concepts, 3 edges", () => {
    const edges = populationPart1.graph.reduce((n, node) => n + node.prereqs.length, 0);
    expect(populationPart1.graph).toHaveLength(5);
    expect(edges).toBe(3);
  });

  it("keeps edges transitively reduced", () => {
    const redundant: string[] = [];
    for (const node of populationPart1.graph) {
      for (const p of node.prereqs) {
        const viaOthers = node.prereqs.filter((q) => q !== p).some((q) => ancestorsOf(populationPart1.graph, q).has(p));
        if (viaOthers) redundant.push(`${node.id} <- ${p}`);
      }
    }
    expect(redundant).toEqual([]);
  });

  it("registers every concept file", () => {
    const dir = join(__dirname, "concepts");
    const files = existsSync(dir) ? readdirSync(dir).filter((f) => /^c\d\d-.+\.ts$/.test(f)) : [];
    expect(populationPart1.concepts.map((c) => c.id).sort()).toEqual(files.map((f) => f.slice(0, 3).toUpperCase()).sort());
  });
});
