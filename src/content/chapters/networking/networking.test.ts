import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ancestorsOf, validateChapter } from "../../validate";
import { networking } from "./index";

describe("MH HSC Computer Science Networking chapter", () => {
  it("passes structural validation", () => {
    expect(validateChapter(networking)).toEqual([]);
  });

  it("is Std XII Computer Science", () => {
    expect([networking.subject, networking.standard]).toEqual(["computer-science", 12]);
  });

  it("keeps the graph: 3 concepts, 2 edges", () => {
    const edges = networking.graph.reduce((n, node) => n + node.prereqs.length, 0);
    expect(networking.graph).toHaveLength(3);
    expect(edges).toBe(2);
  });

  it("keeps edges transitively reduced", () => {
    const redundant: string[] = [];
    for (const node of networking.graph) {
      for (const p of node.prereqs) {
        const viaOthers = node.prereqs.filter((q) => q !== p).some((q) => ancestorsOf(networking.graph, q).has(p));
        if (viaOthers) redundant.push(`${node.id} <- ${p}`);
      }
    }
    expect(redundant).toEqual([]);
  });

  it("registers every concept file", () => {
    const dir = join(__dirname, "concepts");
    const files = existsSync(dir) ? readdirSync(dir).filter((f) => /^c\d\d-.+\.ts$/.test(f)) : [];
    expect(networking.concepts.map((c) => c.id).sort()).toEqual(files.map((f) => f.slice(0, 3).toUpperCase()).sort());
  });
});
