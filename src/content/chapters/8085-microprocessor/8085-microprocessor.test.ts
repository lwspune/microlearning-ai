import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ancestorsOf, validateChapter } from "../../validate";
import { microprocessor8085 } from "./index";

describe("MH HSC Computer Science 8085 Microprocessor chapter", () => {
  it("passes structural validation", () => {
    expect(validateChapter(microprocessor8085)).toEqual([]);
  });

  it("is Std XII Computer Science", () => {
    expect([microprocessor8085.subject, microprocessor8085.standard]).toEqual(["computer-science", 12]);
  });

  it("keeps the graph: 4 concepts, 3 edges", () => {
    const edges = microprocessor8085.graph.reduce((n, node) => n + node.prereqs.length, 0);
    expect(microprocessor8085.graph).toHaveLength(4);
    expect(edges).toBe(3);
  });

  it("keeps edges transitively reduced", () => {
    const redundant: string[] = [];
    for (const node of microprocessor8085.graph) {
      for (const p of node.prereqs) {
        const viaOthers = node.prereqs.filter((q) => q !== p).some((q) => ancestorsOf(microprocessor8085.graph, q).has(p));
        if (viaOthers) redundant.push(`${node.id} <- ${p}`);
      }
    }
    expect(redundant).toEqual([]);
  });

  it("registers every concept file", () => {
    const dir = join(__dirname, "concepts");
    const files = existsSync(dir) ? readdirSync(dir).filter((f) => /^c\d\d-.+\.ts$/.test(f)) : [];
    expect(microprocessor8085.concepts.map((c) => c.id).sort()).toEqual(files.map((f) => f.slice(0, 3).toUpperCase()).sort());
  });
});
