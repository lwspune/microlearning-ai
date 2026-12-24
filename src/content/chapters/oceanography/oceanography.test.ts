import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ancestorsOf, validateChapter } from "../../validate";
import { oceanography } from "./index";

describe("Std XI Oceanography chapter", () => {
  it("passes structural validation", () => {
    expect(validateChapter(oceanography)).toEqual([]);
  });

  it("is Std XI geography", () => {
    expect([oceanography.subject, oceanography.standard]).toEqual(["geography", 11]);
  });

  it("keeps the graph: 4 concepts, 0 edges", () => {
    const edges = oceanography.graph.reduce((n, node) => n + node.prereqs.length, 0);
    expect(oceanography.graph).toHaveLength(4);
    expect(edges).toBe(0);
  });

  it("keeps edges transitively reduced", () => {
    const redundant: string[] = [];
    for (const node of oceanography.graph) {
      for (const p of node.prereqs) {
        const viaOthers = node.prereqs.filter((q) => q !== p).some((q) => ancestorsOf(oceanography.graph, q).has(p));
        if (viaOthers) redundant.push(`${node.id} <- ${p}`);
      }
    }
    expect(redundant).toEqual([]);
  });

  it("registers every concept file", () => {
    const dir = join(__dirname, "concepts");
    const files = existsSync(dir) ? readdirSync(dir).filter((f) => /^c\d\d-.+\.ts$/.test(f)) : [];
    expect(oceanography.concepts.map((c) => c.id).sort()).toEqual(files.map((f) => f.slice(0, 3).toUpperCase()).sort());
  });
});
