import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ancestorsOf, validateChapter } from "../../validate";
import { spottingErrors } from "./index";

describe("NDA English Spotting Errors chapter", () => {
  it("passes structural validation", () => {
    expect(validateChapter(spottingErrors)).toEqual([]);
  });

  it("is Std XII English", () => {
    expect([spottingErrors.subject, spottingErrors.standard]).toEqual(["english", 12]);
  });

  it("keeps the graph: 6 concepts, 5 edges", () => {
    const edges = spottingErrors.graph.reduce((n, node) => n + node.prereqs.length, 0);
    expect(spottingErrors.graph).toHaveLength(6);
    expect(edges).toBe(5);
  });

  it("keeps edges transitively reduced", () => {
    const redundant: string[] = [];
    for (const node of spottingErrors.graph) {
      for (const p of node.prereqs) {
        const viaOthers = node.prereqs.filter((q) => q !== p).some((q) => ancestorsOf(spottingErrors.graph, q).has(p));
        if (viaOthers) redundant.push(`${node.id} <- ${p}`);
      }
    }
    expect(redundant).toEqual([]);
  });

  it("registers every concept file", () => {
    const dir = join(__dirname, "concepts");
    const files = existsSync(dir) ? readdirSync(dir).filter((f) => /^c\d\d-.+\.ts$/.test(f)) : [];
    expect(spottingErrors.concepts.map((c) => c.id).sort()).toEqual(files.map((f) => f.slice(0, 3).toUpperCase()).sort());
  });
});
