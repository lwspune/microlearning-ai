import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ancestorsOf, validateChapter } from "../../validate";
import { populationPart2 } from "./index";

describe("Std XII Population: Part 2 chapter", () => {
  it("passes structural validation", () => {
    expect(validateChapter(populationPart2)).toEqual([]);
  });

  it("is Std XII geography", () => {
    expect([populationPart2.subject, populationPart2.standard]).toEqual(["geography", 12]);
  });

  it("keeps the graph: 6 concepts, 3 edges", () => {
    const edges = populationPart2.graph.reduce((n, node) => n + node.prereqs.length, 0);
    expect(populationPart2.graph).toHaveLength(6);
    expect(edges).toBe(3);
  });

  it("keeps edges transitively reduced", () => {
    const redundant: string[] = [];
    for (const node of populationPart2.graph) {
      for (const p of node.prereqs) {
        const viaOthers = node.prereqs.filter((q) => q !== p).some((q) => ancestorsOf(populationPart2.graph, q).has(p));
        if (viaOthers) redundant.push(`${node.id} <- ${p}`);
      }
    }
    expect(redundant).toEqual([]);
  });

  it("registers every concept file", () => {
    const dir = join(__dirname, "concepts");
    const files = existsSync(dir) ? readdirSync(dir).filter((f) => /^c\d\d-.+\.ts$/.test(f)) : [];
    expect(populationPart2.concepts.map((c) => c.id).sort()).toEqual(files.map((f) => f.slice(0, 3).toUpperCase()).sort());
  });
});
