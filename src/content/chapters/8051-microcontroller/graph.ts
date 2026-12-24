import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * 8051 Microcontroller prerequisite graph (MSBSHSE Std XII Computer Science syllabus, taught from Mazidi's The 8051 Microcontroller and Embedded Systems):
 * what a microcontroller is and the 8051's features and architecture.
 * `sources`: PYQ Vault's Maharashtra HSC Computer Science subtopics (PLAN.md "NDA General Ability and Computer Science").
 */
const S = (sub: string) => `mh-hsc-12/8051-microcontroller#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "microcontroller-basics", title: "Microcontrollers and Microprocessors", group: "Basics", tier: "core",
    oneLiner: t`A microcontroller puts a processor, memory, I/O ports and timers on one chip for a dedicated task; a microprocessor needs them outside`,
    prereqs: [], ext: [], sources: [S("Microcontroller Basics")],
  },
  {
    id: "C02", slug: "features-architecture", title: "The 8051's Features and Architecture", group: "8051", tier: "core",
    oneLiner: t`The 8051 has 4 KB of on-chip ROM, 128 bytes of RAM, four 8-bit ports, two 16-bit timers, a serial port and five interrupt sources`,
    prereqs: ["C01"], ext: [], sources: [S("8051 Features and Architecture")],
  },
];
