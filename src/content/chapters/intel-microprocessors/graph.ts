import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * Intel Microprocessors prerequisite graph (MSBSHSE Std XII Computer Science syllabus, taught from Intel's 80286, 80486 and Pentium programmer's reference manuals):
 * Intel's 80286, 80486 and Pentium processors compared.
 * `sources`: PYQ Vault's Maharashtra HSC Computer Science subtopics (PLAN.md "NDA General Ability and Computer Science").
 */
const S = (sub: string) => `mh-hsc-12/intel-microprocessors#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "intel-processors", title: "80286, 80486 and Pentium", group: "Processors", tier: "core",
    oneLiner: t`The 80286 added protected mode, the 80486 put the maths coprocessor and a cache on the chip, and the Pentium added a second pipeline and a 64-bit data bus`,
    prereqs: [], ext: [], sources: [S("80286 Programming Model"), S("80486 Processor"), S("Pentium Features"), S("Pentium Programming Model")],
  },
];
