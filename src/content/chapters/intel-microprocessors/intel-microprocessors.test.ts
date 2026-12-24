import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ancestorsOf, validateChapter } from "../../validate";
import { intelMicroprocessors } from "./index";

describe("MH HSC Computer Science Intel Microprocessors chapter", () => {
  it("passes structural validation", () => {
    expect(validateChapter(intelMicroprocessors)).toEqual([]);
  });

  it("is Std XII Computer Science", () => {
    expect([intelMicroprocessors.subject, intelMicroprocessors.standard]).toEqual(["computer-science", 12]);
  });

  it("keeps the graph: 1 concepts, 0 edges", () => {
    const edges = intelMicroprocessors.graph.reduce((n, node) => n + node.prereqs.length, 0);
    expect(intelMicroprocessors.graph).toHaveLength(1);
    expect(edges).toBe(0);
  });

  it("keeps edges transitively reduced", () => {
    const redundant: string[] = [];
    for (const node of intelMicroprocessors.graph) {
      for (const p of node.prereqs) {
        const viaOthers = node.prereqs.filter((q) => q !== p).some((q) => ancestorsOf(intelMicroprocessors.graph, q).has(p));
        if (viaOthers) redundant.push(`${node.id} <- ${p}`);
      }
    }
    expect(redundant).toEqual([]);
  });

  it("registers every concept file", () => {
    const dir = join(__dirname, "concepts");
    const files = existsSync(dir) ? readdirSync(dir).filter((f) => /^c\d\d-.+\.ts$/.test(f)) : [];
    expect(intelMicroprocessors.concepts.map((c) => c.id).sort()).toEqual(files.map((f) => f.slice(0, 3).toUpperCase()).sort());
  });
});
