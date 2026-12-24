import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * 8085 Instruction Set and Programming prerequisite graph (MSBSHSE Std XII Computer Science syllabus, taught from Gaonkar's Microprocessor Architecture, Programming and Applications with the 8085):
 * the 8085's instructions and addressing modes, and writing assembly-language programs.
 * `sources`: PYQ Vault's Maharashtra HSC Computer Science subtopics (PLAN.md "NDA General Ability and Computer Science").
 */
const S = (sub: string) => `mh-hsc-12/8085-instruction-set-and-programming#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "addressing-modes", title: "Instruction Formats and Addressing Modes", group: "Instructions", tier: "core",
    oneLiner: t`An 8085 instruction is one, two or three bytes; it finds its operand by immediate, register, direct, register indirect or implied addressing`,
    prereqs: [], ext: [], sources: [S("Addressing Modes"), S("Instructions")],
  },
  {
    id: "C02", slug: "data-transfer-arithmetic", title: "Data Transfer and Arithmetic Instructions", group: "Instructions", tier: "core",
    oneLiner: t`MOV, MVI, LDA, STA, LXI, LHLD, SHLD and XCHG copy data; ADD, SUB, INR, DCR, INX, DAD and DAA do arithmetic and set the flags`,
    prereqs: ["C01"], ext: [], sources: [S("Instructions")],
  },
  {
    id: "C03", slug: "logic-branch", title: "Logical, Branch and Stack Instructions", group: "Instructions", tier: "core",
    oneLiner: t`ANA, ORA, XRA, CMP, CMA and the rotates work bit by bit; JMP, the conditional jumps, CALL and RET change the flow, and PUSH and POP use the stack`,
    prereqs: ["C02"], ext: [], sources: [S("Instructions")],
  },
  {
    id: "C04", slug: "assembly-programs", title: "Writing Assembly Programs", group: "Programs", tier: "core",
    oneLiner: t`A program sets up pointers and a counter, works through memory in a loop that ends on a flag, and stores its result: adding, moving, counting or finding the largest`,
    prereqs: ["C03"], ext: [], sources: [S("Assembly Language Programs")],
  },
];
