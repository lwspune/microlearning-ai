import type { Concept, Figure } from "../../../types.ts";
import { t } from "../../../rawText.ts";

/** 9AH with 36H, bit by bit: AND, OR and exclusive-OR. */
const logicFigure: Figure = {
  alt: "Five rows of eight bit boxes. A = 9AH is 1001 1010 and the data 36H is 0011 0110. AND gives 0001 0010, 12H: a 1 only where both bits are 1. OR gives 1011 1110, BEH: a 1 where either bit is 1. Exclusive-OR gives 1010 1100, ACH: a 1 where the two bits differ.",
  axes: "none",
  view: { x: [0, 24], y: [1.4, 11.2] },
  elements: [
    { kind: "label", at: [0.2, 10.2], label: "A = 9AH", labelAt: "e", tone: "muted", step: 1 },
    { kind: "box", at: [8.6, 10.2], w: 1.7, h: 1.4, label: "1", step: 1 },
    { kind: "box", at: [10.5, 10.2], w: 1.7, h: 1.4, label: "0", step: 1 },
    { kind: "box", at: [12.4, 10.2], w: 1.7, h: 1.4, label: "0", step: 1 },
    { kind: "box", at: [14.3, 10.2], w: 1.7, h: 1.4, label: "1", step: 1 },
    { kind: "box", at: [16.8, 10.2], w: 1.7, h: 1.4, label: "1", step: 1 },
    { kind: "box", at: [18.7, 10.2], w: 1.7, h: 1.4, label: "0", step: 1 },
    { kind: "box", at: [20.6, 10.2], w: 1.7, h: 1.4, label: "1", step: 1 },
    { kind: "box", at: [22.5, 10.2], w: 1.7, h: 1.4, label: "0", step: 1 },
    { kind: "label", at: [0.2, 8.4], label: "Data = 36H", labelAt: "e", tone: "muted", step: 1 },
    { kind: "box", at: [8.6, 8.4], w: 1.7, h: 1.4, label: "0", step: 1 },
    { kind: "box", at: [10.5, 8.4], w: 1.7, h: 1.4, label: "0", step: 1 },
    { kind: "box", at: [12.4, 8.4], w: 1.7, h: 1.4, label: "1", step: 1 },
    { kind: "box", at: [14.3, 8.4], w: 1.7, h: 1.4, label: "1", step: 1 },
    { kind: "box", at: [16.8, 8.4], w: 1.7, h: 1.4, label: "0", step: 1 },
    { kind: "box", at: [18.7, 8.4], w: 1.7, h: 1.4, label: "1", step: 1 },
    { kind: "box", at: [20.6, 8.4], w: 1.7, h: 1.4, label: "1", step: 1 },
    { kind: "box", at: [22.5, 8.4], w: 1.7, h: 1.4, label: "0", step: 1 },
    { kind: "label", at: [0.2, 6.0], label: "AND: 12H", labelAt: "e", tone: "muted", step: 2 },
    { kind: "box", at: [8.6, 6.0], w: 1.7, h: 1.4, label: "0", step: 2 },
    { kind: "box", at: [10.5, 6.0], w: 1.7, h: 1.4, label: "0", step: 2 },
    { kind: "box", at: [12.4, 6.0], w: 1.7, h: 1.4, label: "0", step: 2 },
    { kind: "box", at: [14.3, 6.0], w: 1.7, h: 1.4, label: "1", tone: "good", step: 2 },
    { kind: "box", at: [16.8, 6.0], w: 1.7, h: 1.4, label: "0", step: 2 },
    { kind: "box", at: [18.7, 6.0], w: 1.7, h: 1.4, label: "0", step: 2 },
    { kind: "box", at: [20.6, 6.0], w: 1.7, h: 1.4, label: "1", tone: "good", step: 2 },
    { kind: "box", at: [22.5, 6.0], w: 1.7, h: 1.4, label: "0", step: 2 },
    { kind: "label", at: [0.2, 4.2], label: "OR: BEH", labelAt: "e", tone: "muted", step: 3 },
    { kind: "box", at: [8.6, 4.2], w: 1.7, h: 1.4, label: "1", tone: "good", step: 3 },
    { kind: "box", at: [10.5, 4.2], w: 1.7, h: 1.4, label: "0", step: 3 },
    { kind: "box", at: [12.4, 4.2], w: 1.7, h: 1.4, label: "1", tone: "good", step: 3 },
    { kind: "box", at: [14.3, 4.2], w: 1.7, h: 1.4, label: "1", tone: "good", step: 3 },
    { kind: "box", at: [16.8, 4.2], w: 1.7, h: 1.4, label: "1", tone: "good", step: 3 },
    { kind: "box", at: [18.7, 4.2], w: 1.7, h: 1.4, label: "1", tone: "good", step: 3 },
    { kind: "box", at: [20.6, 4.2], w: 1.7, h: 1.4, label: "1", tone: "good", step: 3 },
    { kind: "box", at: [22.5, 4.2], w: 1.7, h: 1.4, label: "0", step: 3 },
    { kind: "label", at: [0.2, 2.4], label: "XOR: ACH", labelAt: "e", tone: "muted", step: 4 },
    { kind: "box", at: [8.6, 2.4], w: 1.7, h: 1.4, label: "1", tone: "good", step: 4 },
    { kind: "box", at: [10.5, 2.4], w: 1.7, h: 1.4, label: "0", step: 4 },
    { kind: "box", at: [12.4, 2.4], w: 1.7, h: 1.4, label: "1", tone: "good", step: 4 },
    { kind: "box", at: [14.3, 2.4], w: 1.7, h: 1.4, label: "0", step: 4 },
    { kind: "box", at: [16.8, 2.4], w: 1.7, h: 1.4, label: "1", tone: "good", step: 4 },
    { kind: "box", at: [18.7, 2.4], w: 1.7, h: 1.4, label: "1", tone: "good", step: 4 },
    { kind: "box", at: [20.6, 2.4], w: 1.7, h: 1.4, label: "0", step: 4 },
    { kind: "box", at: [22.5, 2.4], w: 1.7, h: 1.4, label: "0", step: 4 },
  ],
};

/** RLC sends D7 to D0 and to CY; RAL sends D7 to CY and the old CY to D0. */
const rotateFigure: Figure = {
  alt: "Two rows, each a CY box followed by the bits D7 to D0 of A. RLC: an arrow takes D7 into CY, and a loop over the top takes D7 round to D0. RAL: an arrow takes D7 into CY, and a loop over the top takes the old CY round to D0.",
  axes: "none",
  view: { x: [0, 24], y: [0.4, 11.4] },
  elements: [
    { kind: "label", at: [12, 10.4], label: "RLC: D7 goes to D0 and to CY", labelAt: "n", tone: "muted", step: 1 },
    { kind: "box", at: [2.2, 7.5], w: 2.4, h: 1.5, label: "CY", tone: "muted", step: 1 },
    { kind: "box", at: [6.6, 7.5], w: 2, h: 1.5, label: "D7", step: 1 },
    { kind: "box", at: [8.8, 7.5], w: 2, h: 1.5, label: "D6", step: 1 },
    { kind: "box", at: [11, 7.5], w: 2, h: 1.5, label: "D5", step: 1 },
    { kind: "box", at: [13.2, 7.5], w: 2, h: 1.5, label: "D4", step: 1 },
    { kind: "box", at: [15.4, 7.5], w: 2, h: 1.5, label: "D3", step: 1 },
    { kind: "box", at: [17.6, 7.5], w: 2, h: 1.5, label: "D2", step: 1 },
    { kind: "box", at: [19.8, 7.5], w: 2, h: 1.5, label: "D1", step: 1 },
    { kind: "box", at: [22, 7.5], w: 2, h: 1.5, label: "D0", step: 1 },
    { kind: "vector", from: [5.6, 7.5], to: [3.4, 7.5], tone: "accent", step: 2 },
    { kind: "segment", from: [6.6, 8.25], to: [6.6, 9.3], tone: "accent", step: 2 },
    { kind: "segment", from: [6.6, 9.3], to: [22, 9.3], tone: "accent", step: 2 },
    { kind: "vector", from: [22, 9.3], to: [22, 8.25], tone: "accent", step: 2 },
    { kind: "label", at: [12, 4.4], label: "RAL: D7 goes to CY, old CY to D0", labelAt: "n", tone: "muted", step: 4 },
    { kind: "box", at: [2.2, 1.5], w: 2.4, h: 1.5, label: "CY", tone: "muted", step: 4 },
    { kind: "box", at: [6.6, 1.5], w: 2, h: 1.5, label: "D7", step: 4 },
    { kind: "box", at: [8.8, 1.5], w: 2, h: 1.5, label: "D6", step: 4 },
    { kind: "box", at: [11, 1.5], w: 2, h: 1.5, label: "D5", step: 4 },
    { kind: "box", at: [13.2, 1.5], w: 2, h: 1.5, label: "D4", step: 4 },
    { kind: "box", at: [15.4, 1.5], w: 2, h: 1.5, label: "D3", step: 4 },
    { kind: "box", at: [17.6, 1.5], w: 2, h: 1.5, label: "D2", step: 4 },
    { kind: "box", at: [19.8, 1.5], w: 2, h: 1.5, label: "D1", step: 4 },
    { kind: "box", at: [22, 1.5], w: 2, h: 1.5, label: "D0", step: 4 },
    { kind: "vector", from: [5.6, 1.5], to: [3.4, 1.5], tone: "accent", step: 4 },
    { kind: "segment", from: [2.2, 2.25], to: [2.2, 3.3], tone: "accent", step: 4 },
    { kind: "segment", from: [2.2, 3.3], to: [22, 3.3], tone: "accent", step: 4 },
    { kind: "vector", from: [22, 3.3], to: [22, 2.25], tone: "accent", step: 4 },
  ],
};

/** PUSH D with DE = 4C19H and SP = 2600H: 4CH at 25FFH, 19H at 25FEH, SP = 25FEH. */
const stackFigure: Figure = {
  alt: "A column of memory bytes from 2600H down to 25FDH. Before PUSH D, SP holds 2600H. PUSH D puts D, 4CH, at 25FFH and then E, 19H, at 25FEH, and SP ends at 25FEH, the new top of the stack.",
  axes: "none",
  view: { x: [0, 28], y: [3, 10.4] },
  elements: [
    { kind: "label", at: [8.4, 9], label: "2600H", labelAt: "w", tone: "muted", step: 1 },
    { kind: "box", at: [11.5, 9], w: 5, h: 1.5, label: "…", tone: "muted", step: 1 },
    { kind: "vector", from: [19, 9], to: [14.4, 9], tone: "accent", step: 1 },
    { kind: "label", at: [19.4, 9], label: "SP before", labelAt: "e", tone: "accent", step: 1 },
    { kind: "label", at: [8.4, 7.4], label: "25FFH", labelAt: "w", tone: "muted", step: 3 },
    { kind: "box", at: [11.5, 7.4], w: 5, h: 1.5, label: "D: 4CH", tone: "good", step: 3 },
    { kind: "label", at: [8.4, 5.8], label: "25FEH", labelAt: "w", tone: "muted", step: 4 },
    { kind: "box", at: [11.5, 5.8], w: 5, h: 1.5, label: "E: 19H", tone: "good", step: 4 },
    { kind: "vector", from: [19, 5.8], to: [14.4, 5.8], tone: "accent", step: 4 },
    { kind: "label", at: [19.4, 5.8], label: "SP after", labelAt: "e", tone: "accent", step: 4 },
    { kind: "label", at: [8.4, 4.2], label: "25FDH", labelAt: "w", tone: "muted", step: 4 },
    { kind: "box", at: [11.5, 4.2], w: 5, h: 1.5, label: "…", tone: "muted", step: 4 },
  ],
};

export const c03: Concept = {
  id: "C03",
  status: "approved",
  hook: {
    prompt: t`\`SUB B\` and \`CMP B\` both work out A − B. Register A holds 25H and register B holds 25H. After which of the two does A still hold 25H, and how can the program then tell that A and B were equal?`,
    reveal: t`After \`CMP B\`. It subtracts inside the processor only and leaves A as it was, while \`SUB B\` leaves A = 00H. Both set the zero flag, Z = 1, because A − B is zero, so a \`JZ\` straight after the compare can act on it.`,
  },
  explanation: {
    intuition: [
      t`**Logical instructions** work on the bits of A: AND, OR, exclusive-OR, complement, compare and rotate.`,
      t`Each puts its result in A, except a compare, which only sets the flags.`,
      t`**Branch instructions** change which instruction runs next: a jump, a call to a subroutine, or a return.`,
      t`A **conditional** branch looks at one flag first and branches only if that flag is as it asks.`,
      t`The **stack** is a part of memory where \`PUSH\` saves a register pair and \`POP\` brings it back.`,
      t`A compare sets the flags, a conditional jump reads them: that is how a program makes a decision.`,
    ],
    formal: [
      {
        title: "AND, OR and exclusive-OR",
        points: [
          t`Each bit of A is combined with the same bit of the operand, and the result goes into A.`,
          t`\`ANA r\` and \`ANI data\` do AND: a result bit is 1 only where both bits are 1.`,
          t`\`ORA r\` and \`ORI data\` do OR: a result bit is 1 where either bit is 1.`,
          t`\`XRA r\` and \`XRI data\` do **exclusive-OR**: a result bit is 1 only where the two bits differ.`,
          t`S, Z and P follow the result. All three reset CY to 0; AND sets AC to 1, while OR and exclusive-OR reset it.`,
          t`r is a register or M, the byte at the address in HL: 1 byte. \`ANI\`, \`ORI\` and \`XRI\` carry 8-bit data: 2 bytes.`,
        ],
        figure: logicFigure,
      },
      {
        title: "Masking bits",
        points: [
          t`A **mask** is a byte chosen to pick out some bits of A; a **nibble** is 4 bits, half a byte.`,
          t`AND with 0 clears a bit and AND with 1 keeps it: \`ANI 0FH\` keeps the lower nibble, so 9AH becomes 0AH.`,
          t`\`ANI 0F0H\` keeps the upper nibble instead: 9AH becomes 90H.`,
          t`OR with 1 sets a bit: \`ORI 01H\` sets bit 0, so 9AH becomes 9BH.`,
          t`Exclusive-OR with 1 flips a bit: \`XRI 80H\` flips bit 7, so 9AH becomes 1AH.`,
          t`\`XRA A\` clears A and CY in one byte, since every bit exclusive-ORed with itself gives 0.`,
        ],
      },
      {
        title: "Complement and the carry",
        points: [
          t`\`CMA\` complements A: every 1 becomes 0 and every 0 becomes 1. This is the **one's complement**.`,
          t`So 5DH, 0101 1101, becomes A2H, 1010 0010. \`CMA\` changes no flag.`,
          t`\`CMA\` is not the negative of A: the two's complement is \`CMA\` followed by adding 1.`,
          t`\`CMC\` complements the carry flag, and \`STC\` sets CY to 1. Neither touches A.`,
        ],
      },
      {
        title: "Compare: CMP and CPI",
        points: [
          t`\`CMP r\` (r may be M) and \`CPI data\` compare A with the operand by subtracting it inside the processor.`,
          t`A is not changed; only the flags show the result, set as \`SUB\` would set them.`,
          t`If A is less than the operand, CY = 1 and Z = 0.`,
          t`If A equals the operand, Z = 1 and CY = 0.`,
          t`If A is greater than the operand, CY = 0 and Z = 0.`,
          t`So a compare followed by \`JC\` or \`JZ\` lets a program act on which number is larger.`,
        ],
      },
      {
        title: "Rotating A",
        points: [
          t`A **rotate** moves every bit of A one place, and the bit that falls off one end comes round again.`,
          t`\`RLC\` rotates left: each bit moves one place up, and D7 goes into D0 and also into CY.`,
          t`\`RRC\` rotates right: each bit moves one place down, and D0 goes into D7 and also into CY.`,
          t`\`RAL\` rotates left through the carry: D7 goes into CY, and the old CY comes into D0.`,
          t`\`RAR\` rotates right through the carry: D0 goes into CY, and the old CY comes into D7.`,
          t`All four are 1 byte, and CY is the only flag they affect.`,
        ],
        figure: rotateFigure,
      },
      {
        title: "Jumps",
        points: [
          t`The program counter, PC, holds the address of the next instruction; a jump loads a new address into it.`,
          t`\`JMP 2050H\` always jumps to 2050H: an unconditional jump. It is 3 bytes, as every conditional jump is.`,
          t`A conditional jump jumps only when its flag condition is true; otherwise the next instruction runs.`,
          t`\`JZ\` jumps if Z = 1 and \`JNZ\` if Z = 0; \`JC\` jumps if CY = 1 and \`JNC\` if CY = 0.`,
          t`\`JP\` (jump on plus) jumps if S = 0, and \`JM\` (jump on minus) if S = 1: P here means plus.`,
          t`\`JPE\` (parity even) jumps if P = 1, and \`JPO\` (parity odd) if P = 0.`,
        ],
      },
      {
        title: "CALL and RET",
        points: [
          t`A **subroutine** is a group of instructions that a program can use from several places; it ends with \`RET\`.`,
          t`\`CALL 2050H\` saves the address of the instruction after it, the **return address**, on the stack, then jumps to 2050H.`,
          t`\`RET\` takes that address back off the stack into PC, so the program carries on after the \`CALL\`.`,
          t`A jump never comes back by itself; a call does, which is the difference between \`JMP\` and \`CALL\`.`,
          t`Conditional calls (\`CC\`, \`CNC\`, \`CZ\`, \`CNZ\`, \`CP\`, \`CM\`, \`CPE\`, \`CPO\`) use the same flags as the jumps.`,
          t`Conditional returns (\`RC\`, \`RNC\`, \`RZ\`, \`RNZ\`, \`RP\`, \`RM\`, \`RPE\`, \`RPO\`) do too. \`CALL\` is 3 bytes, \`RET\` 1.`,
        ],
      },
      {
        title: "The stack: PUSH and POP",
        points: [
          t`The **stack** is an area of read/write memory for saving data for a while; SP, the 16-bit **stack pointer**, holds the address of its top.`,
          t`\`LXI SP, 2600H\` sets it up. The stack grows down, towards lower addresses.`,
          t`\`PUSH D\` with DE = 4C19H: SP falls by 1 and D, the high byte 4CH, goes to 25FFH.`,
          t`SP falls by 1 again and E, the low byte 19H, goes to 25FEH, so SP = 25FEH.`,
          t`\`POP D\` does the reverse: E from the address in SP, D from the next, and SP rises by 2: last in, first out.`,
          t`\`PUSH PSW\` saves A as the high byte and the flags as the low byte. \`PUSH\` and \`POP\` are 1 byte each.`,
        ],
        figure: stackFigure,
      },
      {
        title: "XTHL, SPHL, PCHL, NOP and HLT",
        points: [
          t`\`XTHL\` exchanges L with the byte at the address in SP, and H with the byte at SP + 1; SP does not change.`,
          t`It differs from \`XCHG\`, which exchanges HL with DE and does not use the stack.`,
          t`\`SPHL\` copies HL into SP, moving the stack; \`PCHL\` copies HL into PC, a jump to the address in HL.`,
          t`\`NOP\` (no operation) does nothing for one instruction, and \`HLT\` stops the processor.`,
        ],
      },
    ],
    worked: {
      prompt: t`This program keeps the lower nibble of 7BH and copies it into C only if it is a decimal digit, less than 0AH; otherwise C gets 00H.

\`\`\`asm
MVI A, 7BH
ANI 0FH
CPI 0AH
JC DIGIT
MVI C, 00H
HLT
DIGIT: MOV C, A
HLT
\`\`\`

Trace it. What do A and C hold when it halts?`,
      steps: [
        t`\`MVI A, 7BH\`: A = 7BH, which is 0111 1011.`,
        t`\`ANI 0FH\` clears the upper nibble and keeps the lower: A = 0BH, with CY = 0 and AC = 1.`,
        t`\`CPI 0AH\` works out 0BH − 0AH inside and leaves A = 0BH. A is greater, so CY = 0 and Z = 0.`,
        t`\`JC DIGIT\` jumps only if CY = 1, so it does not jump: \`MVI C, 00H\` runs, then \`HLT\`.`,
      ],
      answer: t`A = 0BH and C = 00H: the lower nibble, 0BH, is not a decimal digit.`,
    },
    visualSpec: t`Step through a short program: the bits of A light up as AND, OR and the rotates act on them, the flags flip, a conditional jump's arrow follows the flag, and the stack's bytes drop in as SP moves down.`,
  },
  misconceptions: [
    {
      id: "C03-M1",
      mistake: "Thinks CMP and CPI store A − operand in A, as SUB does.",
      remediation: t`A compare subtracts inside the processor only: A keeps its value and just the flags change. \`SUB\` is the one that puts the difference in A.`,
      fallback: { kind: "concept", id: "C02" },
    },
    {
      id: "C03-M2",
      mistake: "Reads the compare's carry the wrong way round: CY = 1 when A is greater than or equal to the operand.",
      remediation: t`A compare sets CY = 1 when A is **less** than the operand, because A − operand needs a borrow. When A is equal or greater, CY = 0.`,
      fallback: { kind: "none" },
    },
    {
      id: "C03-M3",
      mistake: "Mixes up OR with exclusive-OR, so XRA A leaves A as it was and ORA gives 0 where both bits are 1.",
      remediation: t`OR gives 1 where either bit is 1; exclusive-OR gives 1 only where the bits differ. So \`XRA A\` always gives 00H, as each bit meets itself.`,
      fallback: { kind: "none" },
    },
    {
      id: "C03-M4",
      mistake: "Thinks CMA gives the negative of A, the two's complement.",
      remediation: t`\`CMA\` only flips every bit, the one's complement. The two's complement, the negative, is one more than that.`,
      fallback: { kind: "ext", topic: "one's and two's complement" },
    },
    {
      id: "C03-M5",
      mistake: "Mixes up CMA with CMC, so thinks CMA complements the carry flag and leaves A alone.",
      remediation: t`\`CMA\` complements the accumulator A, every bit of it. \`CMC\` is the one that complements the carry flag.`,
      fallback: { kind: "none" },
    },
    {
      id: "C03-M6",
      mistake: "Mixes up RAL with RLC: thinks RAL sends D7 straight round to D0.",
      remediation: t`\`RAL\` rotates through the carry: D7 goes into CY and the old CY comes into D0. Only \`RLC\` sends D7 straight round to D0.`,
      fallback: { kind: "none" },
    },
    {
      id: "C03-M7",
      mistake: "Mixes up the directions: takes RAL and RLC to rotate right.",
      remediation: t`The L in \`RAL\` and \`RLC\` means left: each bit moves up, towards D7. \`RAR\` and \`RRC\` rotate right.`,
      fallback: { kind: "none" },
    },
    {
      id: "C03-M8",
      mistake: "Thinks a rotate moves only the bits of A and leaves the carry flag as it was.",
      remediation: t`Every rotate loads CY with the bit that leaves A, so CY can change. CY is the only flag a rotate affects.`,
      fallback: { kind: "none" },
    },
    {
      id: "C03-M9",
      mistake: "Thinks PUSH stores the low byte first, at SP − 1, and the high byte at SP − 2.",
      remediation: t`\`PUSH\` stores the high byte first, at SP − 1, then the low byte at SP − 2. So the low byte sits at the lower address, as with any 16-bit number in memory.`,
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C03-M10",
      mistake: "Thinks the stack grows upwards, so PUSH adds 2 to SP and POP takes 2 away.",
      remediation: t`The 8085's stack grows down: \`PUSH\` takes 2 from SP and \`POP\` adds 2. So SP is usually loaded with one more than the highest address the stack may use (2600H when the first byte goes to 25FFH).`,
      fallback: { kind: "none" },
    },
    {
      id: "C03-M11",
      mistake: "Thinks a register pair takes one stack location, so PUSH and POP move SP by 1.",
      remediation: t`A memory location holds one byte, and a pair is two bytes, so \`PUSH\` uses two locations and SP moves by 2.`,
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C03-M12",
      mistake: "Thinks POP copies the top of the stack but leaves SP where it was.",
      remediation: t`\`POP\` takes the two bytes off the stack: SP rises by 2, so the next \`POP\` reads the pair pushed before it.`,
      fallback: { kind: "none" },
    },
    {
      id: "C03-M13",
      mistake: "Mixes up XTHL with XCHG: thinks XTHL exchanges HL with DE.",
      remediation: t`\`XCHG\` exchanges HL with DE. \`XTHL\` exchanges HL with the two bytes on top of the stack, at SP and SP + 1.`,
      fallback: { kind: "none" },
    },
    {
      id: "C03-M14",
      mistake: "Mixes up the byte order inside XTHL: thinks H is exchanged with the byte at SP and L with the byte at SP + 1.",
      remediation: t`\`XTHL\` pairs L with the byte at SP and H with the byte at SP + 1: the low byte at the lower address, the order \`PUSH\` leaves them in.`,
      fallback: { kind: "none" },
    },
    {
      id: "C03-M15",
      mistake: "Thinks JP means jump on parity even, so it jumps when P = 1.",
      remediation: t`\`JP\` means jump on plus: it jumps when S = 0. The parity jumps are \`JPE\` (P = 1) and \`JPO\` (P = 0).`,
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C03-Q1",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/8085-instruction-set-and-programming/2023 March 7304814d" },
      stem: t`Register A holds 3CH and register B holds 0FH. What does A hold after these two instructions, one after the other?

\`\`\`asm
ORA B
CMA
\`\`\``,
      verify: { kind: "value", inputs: {}, params: { q: "orcma" } },
      options: [
        { key: "A", text: t`CCH`, correct: false, misconceptionId: "C03-M3", value: "xcch" },
        { key: "B", text: t`C0H`, correct: true, value: "xc0h" },
        { key: "C", text: t`3FH`, correct: false, misconceptionId: "C03-M5", value: "x3fh" },
        { key: "D", text: t`C1H`, correct: false, misconceptionId: "C03-M4", value: "xc1h" },
      ],
      solution: {
        steps: [
          t`3CH is 0011 1100 and 0FH is 0000 1111.`,
          t`\`ORA B\` gives 1 where either bit is 1: 0011 1111, so A = 3FH.`,
          t`\`CMA\` flips every bit: 1100 0000, so A = C0H.`,
        ],
      },
    },
    {
      id: "C03-Q2",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/8085-instruction-set-and-programming/2024 March 0691e685" },
      stem: t`Register A holds FFH and register C holds 4DH. These instructions run one after the other:

\`\`\`asm
XRA A
ADD C
CPI 4DH
\`\`\`

What are A, the zero flag Z and the carry flag CY at the end?`,
      verify: { kind: "value", inputs: {}, params: { q: "cpi" } },
      options: [
        { key: "A", text: t`A = 00H, Z = 1, CY = 0`, correct: false, misconceptionId: "C03-M1", value: "a00h_z1_cy0" },
        { key: "B", text: t`A = 4CH, Z = 0, CY = 1`, correct: false, misconceptionId: "C03-M3", value: "a4ch_z0_cy1" },
        { key: "C", text: t`A = 4DH, Z = 1, CY = 1`, correct: false, misconceptionId: "C03-M2", value: "a4dh_z1_cy1" },
        { key: "D", text: t`A = 4DH, Z = 1, CY = 0`, correct: true, value: "a4dh_z1_cy0" },
      ],
      solution: {
        steps: [
          t`\`XRA A\`: each bit exclusive-ORed with itself gives 0, so A = 00H and CY = 0.`,
          t`\`ADD C\`: A = 00H + 4DH = 4DH.`,
          t`\`CPI 4DH\` works out 4DH − 4DH inside and leaves A = 4DH.`,
          t`The difference is zero, so Z = 1; A is not less than 4DH, so CY = 0.`,
        ],
      },
    },
    {
      id: "C03-Q3",
      source: { kind: "authored" },
      stem: t`Register A holds 14H. What are A and the carry flag CY after these three instructions?

\`\`\`asm
STC
RAL
RAL
\`\`\``,
      verify: { kind: "value", inputs: {}, params: { q: "ral" } },
      options: [
        { key: "A", text: t`A = 52H, CY = 0`, correct: true, value: "a52h_cy0" },
        { key: "B", text: t`A = 50H, CY = 0`, correct: false, misconceptionId: "C03-M6", value: "a50h_cy0" },
        { key: "C", text: t`A = 53H, CY = 1`, correct: false, misconceptionId: "C03-M8", value: "a53h_cy1" },
        { key: "D", text: t`A = 45H, CY = 0`, correct: false, misconceptionId: "C03-M7", value: "a45h_cy0" },
      ],
      solution: {
        steps: [
          t`\`STC\` sets CY = 1. A = 14H is 0001 0100.`,
          t`First \`RAL\`: D7 (0) goes into CY and the old CY (1) into D0: 0010 1001 = 29H, CY = 0.`,
          t`Second \`RAL\`: D7 (0) goes into CY and CY (0) into D0: 0101 0010 = 52H, CY = 0.`,
        ],
      },
    },
    {
      id: "C03-Q4",
      source: { kind: "authored" },
      stem: t`What does the stack pointer SP hold after these instructions?

\`\`\`asm
LXI SP, 2100H
PUSH B
PUSH PSW
POP H
\`\`\``,
      verify: { kind: "value", inputs: {}, params: { q: "sp" } },
      options: [
        { key: "A", text: t`20FCH`, correct: false, misconceptionId: "C03-M12", value: "x20fch" },
        { key: "B", text: t`20FFH`, correct: false, misconceptionId: "C03-M11", value: "x20ffh" },
        { key: "C", text: t`20FEH`, correct: true, value: "x20feh" },
        { key: "D", text: t`2102H`, correct: false, misconceptionId: "C03-M10", value: "x2102h" },
      ],
      solution: {
        steps: [
          t`Each \`PUSH\` stores a pair, two bytes, and takes 2 from SP: \`PUSH B\` gives 20FEH and \`PUSH PSW\` gives 20FCH.`,
          t`\`POP H\` takes two bytes back off and adds 2: SP = 20FEH.`,
        ],
      },
    },
    {
      id: "C03-Q5",
      source: { kind: "authored" },
      stem: t`These instructions run one after the other:

\`\`\`asm
LXI SP, 2400H
LXI H, 1234H
LXI B, 5678H
LXI D, 9ABCH
PUSH B
XTHL
\`\`\`

What do HL and the memory byte at 23FFH hold at the end?`,
      verify: { kind: "value", inputs: {}, params: { q: "xthl" } },
      options: [
        { key: "A", text: t`HL = 9ABCH; 23FFH holds 56H`, correct: false, misconceptionId: "C03-M13", value: "hl9abch_m56h" },
        { key: "B", text: t`HL = 5678H; 23FFH holds 34H`, correct: false, misconceptionId: "C03-M9", value: "hl5678h_m34h" },
        { key: "C", text: t`HL = 7856H; 23FFH holds 34H`, correct: false, misconceptionId: "C03-M14", value: "hl7856h_m34h" },
        { key: "D", text: t`HL = 5678H; 23FFH holds 12H`, correct: true, value: "hl5678h_m12h" },
      ],
      solution: {
        steps: [
          t`\`PUSH B\` puts B, 56H, at 23FFH and C, 78H, at 23FEH; SP = 23FEH.`,
          t`\`XTHL\` exchanges L with the byte at 23FEH and H with the byte at 23FFH.`,
          t`So L = 78H and H = 56H, giving HL = 5678H, while 23FEH gets 34H and 23FFH gets 12H.`,
        ],
      },
    },
    {
      id: "C03-Q6",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/8085-instruction-set-and-programming/2024 March 0af8b50d" },
      stem: t`What does register C hold when this program halts?

\`\`\`asm
MVI A, 52H
CPI 3FH
JC LESS
JP PLUS
MVI C, 01H
HLT
LESS: MVI C, 00H
HLT
PLUS: MOV C, A
HLT
\`\`\``,
      verify: { kind: "value", inputs: {}, params: { q: "jump" } },
      options: [
        { key: "A", text: t`01H`, correct: false, misconceptionId: "C03-M15", value: "x01h" },
        { key: "B", text: t`00H`, correct: false, misconceptionId: "C03-M2", value: "x00h" },
        { key: "C", text: t`52H`, correct: true, value: "x52h" },
        { key: "D", text: t`13H`, correct: false, misconceptionId: "C03-M1", value: "x13h" },
      ],
      solution: {
        steps: [
          t`\`CPI 3FH\` works out 52H − 3FH = 13H inside and leaves A = 52H.`,
          t`A is greater than 3FH, so CY = 0, and \`JC LESS\` does not jump.`,
          t`13H is 0001 0011: D7 is 0, so S = 0, and \`JP PLUS\` (jump on plus) jumps. S only copies D7 of the difference; after a compare, CY and Z, not S, tell which number is larger.`,
          t`At PLUS, \`MOV C, A\` copies A into C: C = 52H.`,
        ],
      },
    },
  ],
};
