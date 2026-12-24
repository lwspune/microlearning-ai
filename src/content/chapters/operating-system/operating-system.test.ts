import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ancestorsOf, validateChapter } from "../../validate";
import { operatingSystem } from "./index";

describe("MH HSC Computer Science Operating System chapter", () => {
  it("passes structural validation", () => {
    expect(validateChapter(operatingSystem)).toEqual([]);
  });

  it("is Std XII Computer Science", () => {
    expect([operatingSystem.subject, operatingSystem.standard]).toEqual(["computer-science", 12]);
  });

  it("keeps the graph: 5 concepts, 4 edges", () => {
    const edges = operatingSystem.graph.reduce((n, node) => n + node.prereqs.length, 0);
    expect(operatingSystem.graph).toHaveLength(5);
    expect(edges).toBe(4);
  });

  it("keeps edges transitively reduced", () => {
    const redundant: string[] = [];
    for (const node of operatingSystem.graph) {
      for (const p of node.prereqs) {
        const viaOthers = node.prereqs.filter((q) => q !== p).some((q) => ancestorsOf(operatingSystem.graph, q).has(p));
        if (viaOthers) redundant.push(`${node.id} <- ${p}`);
      }
    }
    expect(redundant).toEqual([]);
  });

  it("registers every concept file", () => {
    const dir = join(__dirname, "concepts");
    const files = existsSync(dir) ? readdirSync(dir).filter((f) => /^c\d\d-.+\.ts$/.test(f)) : [];
    expect(operatingSystem.concepts.map((c) => c.id).sort()).toEqual(files.map((f) => f.slice(0, 3).toUpperCase()).sort());
  });
});
