import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * 8085 Microprocessor prerequisite graph (MSBSHSE Std XII Computer Science syllabus, taught from Gaonkar's Microprocessor Architecture, Programming and Applications with the 8085):
 * the 8085's pins, registers, flags, machine cycles and interrupts.
 * `sources`: PYQ Vault's Maharashtra HSC Computer Science subtopics (PLAN.md "NDA General Ability and Computer Science").
 */
const S = (sub: string) => `mh-hsc-12/8085-microprocessor#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "microcomputer-pins", title: "The Microcomputer and the 8085's Pins", group: "Hardware", tier: "core",
    oneLiner: t`A microcomputer joins a microprocessor, memory and I/O by address, data and control buses; the 8085's 40 pins multiplex the low address byte with data, split by ALE`,
    prereqs: [], ext: [], sources: [S("Microcomputer Basics"), S("Architecture and Pins")],
  },
  {
    id: "C02", slug: "registers-flags", title: "Registers and Flags", group: "Programming model", tier: "core",
    oneLiner: t`The 8085 has the accumulator, six general registers in pairs BC, DE and HL, the stack pointer, the program counter and five flags: S, Z, AC, P and CY`,
    prereqs: ["C01"], ext: [], sources: [S("Programming Model")],
  },
  {
    id: "C03", slug: "machine-cycles", title: "Machine Cycles and Timing", group: "Timing", tier: "core",
    oneLiner: t`Each instruction is fetched and run in machine cycles (opcode fetch, memory read and write, I/O read and write), each made of T-states of the clock`,
    prereqs: ["C01"], ext: [], sources: [S("Timing and Machine Cycles")],
  },
  {
    id: "C04", slug: "interrupts", title: "Interrupts", group: "Timing", tier: "core",
    oneLiner: t`TRAP, RST 7.5, RST 6.5, RST 5.5 and INTR interrupt the 8085 in that priority; all but INTR are vectored, all but TRAP can be masked`,
    prereqs: ["C01"], ext: [], sources: [S("Interrupts")],
  },
];
