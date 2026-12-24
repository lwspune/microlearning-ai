import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ancestorsOf, validateChapter } from "../../validate";
import { microcontroller8051 } from "./index";

describe("MH HSC Computer Science 8051 Microcontroller chapter", () => {
  it("passes structural validation", () => {
    expect(validateChapter(microcontroller8051)).toEqual([]);
  });

  it("is Std XII Computer Science", () => {
    expect([microcontroller8051.subject, microcontroller8051.standard]).toEqual(["computer-science", 12]);
  });

  it("keeps the graph: 2 concepts, 1 edges", () => {
    const edges = microcontroller8051.graph.reduce((n, node) => n + node.prereqs.length, 0);
    expect(microcontroller8051.graph).toHaveLength(2);
    expect(edges).toBe(1);
  });

  it("keeps edges transitively reduced", () => {
    const redundant: string[] = [];
    for (const node of microcontroller8051.graph) {
      for (const p of node.prereqs) {
        const viaOthers = node.prereqs.filter((q) => q !== p).some((q) => ancestorsOf(microcontroller8051.graph, q).has(p));
        if (viaOthers) redundant.push(`${node.id} <- ${p}`);
      }
    }
    expect(redundant).toEqual([]);
  });

  it("registers every concept file", () => {
    const dir = join(__dirname, "concepts");
    const files = existsSync(dir) ? readdirSync(dir).filter((f) => /^c\d\d-.+\.ts$/.test(f)) : [];
    expect(microcontroller8051.concepts.map((c) => c.id).sort()).toEqual(files.map((f) => f.slice(0, 3).toUpperCase()).sort());
  });
});
