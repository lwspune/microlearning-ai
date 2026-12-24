import type { Concept, Figure } from "../../../types.ts";
import { t } from "../../../rawText.ts";

/** LHLD 3000H: L from 3000H, H from 3001H. */
const lhldFigure: Figure = {
  alt: "LHLD 3000H. Memory 3000H holds 8CH and 3001H holds 41H. An arrow takes 8CH from 3000H into L, and another takes 41H from 3001H into H, so HL holds 418CH.",
  axes: "none",
  view: { x: [0, 24], y: [1.4, 10.4] },
  elements: [
    { kind: "label", at: [12, 9.2], label: "LHLD 3000H", labelAt: "n", tone: "muted", step: 3 },
    { kind: "label", at: [5.2, 7.4], label: "3000H", labelAt: "w", tone: "muted", step: 3 },
    { kind: "box", at: [8, 7.4], w: 5, h: 1.6, label: "8CH", step: 3 },
    { kind: "label", at: [5.2, 4.6], label: "3001H", labelAt: "w", tone: "muted", step: 3 },
    { kind: "box", at: [8, 4.6], w: 5, h: 1.6, label: "41H", step: 3 },
    { kind: "vector", from: [10.7, 7.4], to: [15.8, 7.4], tone: "accent", step: 3 },
    { kind: "box", at: [19.2, 7.4], w: 6, h: 1.6, label: "L: 8CH", tone: "good", step: 3 },
    { kind: "vector", from: [10.7, 4.6], to: [15.8, 4.6], tone: "accent", step: 3 },
    { kind: "box", at: [19.2, 4.6], w: 6, h: 1.6, label: "H: 41H", tone: "good", step: 3 },
    { kind: "label", at: [19.2, 3.4], label: "HL = 418CH", labelAt: "s", tone: "good", step: 3 },
  ],
};

/** The flag register: S, Z, AC, P and CY in bits D7, D6, D4, D2 and D0; the other three bits unused. */
const flagFigure: Figure = {
  alt: "The 8085 flag register, a row of eight bit boxes from D7 to D0: S in D7, Z in D6, AC in D4, P in D2 and CY in D0. The bits D5, D3 and D1 are not used. Under each flag a word says what it shows: sign, zero, carry from bit 3 to 4, even parity, carry or borrow.",
  axes: "none",
  view: { x: [0, 22.8], y: [1, 8] },
  elements: [
    { kind: "label", at: [1.6, 5.8], label: "D7", labelAt: "n", tone: "muted", step: 1 },
    { kind: "label", at: [4.4, 5.8], label: "D6", labelAt: "n", tone: "muted", step: 1 },
    { kind: "label", at: [7.2, 5.8], label: "D5", labelAt: "n", tone: "muted", step: 1 },
    { kind: "label", at: [10, 5.8], label: "D4", labelAt: "n", tone: "muted", step: 1 },
    { kind: "label", at: [12.8, 5.8], label: "D3", labelAt: "n", tone: "muted", step: 1 },
    { kind: "label", at: [15.6, 5.8], label: "D2", labelAt: "n", tone: "muted", step: 1 },
    { kind: "label", at: [18.4, 5.8], label: "D1", labelAt: "n", tone: "muted", step: 1 },
    { kind: "label", at: [21.2, 5.8], label: "D0", labelAt: "n", tone: "muted", step: 1 },
    { kind: "box", at: [1.6, 4.6], w: 2.8, h: 2, label: "S", tone: "accent", step: 1 },
    { kind: "box", at: [4.4, 4.6], w: 2.8, h: 2, label: "Z", tone: "accent", step: 1 },
    { kind: "box", at: [7.2, 4.6], w: 2.8, h: 2, label: "–", tone: "muted", step: 1 },
    { kind: "box", at: [10, 4.6], w: 2.8, h: 2, label: "AC", tone: "accent", step: 1 },
    { kind: "box", at: [12.8, 4.6], w: 2.8, h: 2, label: "–", tone: "muted", step: 1 },
    { kind: "box", at: [15.6, 4.6], w: 2.8, h: 2, label: "P", tone: "accent", step: 1 },
    { kind: "box", at: [18.4, 4.6], w: 2.8, h: 2, label: "–", tone: "muted", step: 1 },
    { kind: "box", at: [21.2, 4.6], w: 2.8, h: 2, label: "CY", tone: "accent", step: 1 },
    { kind: "label", at: [1.6, 3.4], label: "sign", labelAt: "s", step: 2 },
    { kind: "label", at: [4.4, 3.4], label: "zero", labelAt: "s", step: 3 },
    { kind: "label", at: [10, 3.4], label: "bit 3→4", labelAt: "s", step: 4 },
    { kind: "label", at: [15.6, 3.4], label: "even", labelAt: "s", step: 5 },
    { kind: "label", at: [21.2, 3.4], label: "carry/borrow", labelAt: "s", step: 6 },
  ],
};

/** DAA after adding the BCD numbers 38 and 45: 7DH, lower digit D over 9, add 06H, 83H. */
const daaFigure: Figure = {
  alt: "DAA after ADD. The binary sum of 38H and 45H is 7DH. Its lower digit D is over 9, so DAA adds 06H, and an arrow leads to 83H. The upper digit 8 is not over 9, so no 60H is added: 83H is the BCD form of 83.",
  axes: "none",
  view: { x: [0, 24], y: [1.6, 8.4] },
  elements: [
    { kind: "label", at: [4, 6.2], label: "38H + 45H", labelAt: "n", tone: "muted", step: 2 },
    { kind: "box", at: [4, 5], w: 5, h: 1.8, label: "7DH", step: 2 },
    { kind: "vector", from: [6.7, 5], to: [16.8, 5], tone: "accent", step: 5 },
    { kind: "label", at: [11.75, 5.5], label: "+ 06H", labelAt: "n", tone: "accent", step: 5 },
    { kind: "label", at: [11.75, 4.5], label: "D > 9", labelAt: "s", tone: "muted", step: 5 },
    { kind: "box", at: [19.5, 5], w: 5, h: 1.8, label: "83H", tone: "good", step: 5 },
    { kind: "label", at: [19.5, 3.8], label: "8 ≤ 9: no 60H", labelAt: "s", tone: "muted", step: 5 },
  ],
};

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`You want the decimal sum 27 + 35, so you store the numbers as the bytes 27H and 35H and run:

\`\`\`asm
MVI A, 27H
MVI B, 35H
ADD B
\`\`\`

A now holds 5CH, but 27 + 35 = 62. What went wrong, and which one instruction turns 5CH into 62H?`,
    reveal: t`\`ADD\` adds in binary, where a hex digit runs from 0 to F, so 27H + 35H = 5CH, and C is not a decimal digit. Bytes that hold one decimal digit in each hex digit are **BCD** numbers, and their sum needs a decimal adjust. \`DAA\` sees that the lower digit C is over 9 and adds 06H: 5CH + 06H = 62H, the BCD form of 62.`,
  },
  explanation: {
    intuition: [
      t`**Data transfer** instructions copy a byte, or a 16-bit pair, from a source to a destination; the source keeps its value.`,
      t`**Arithmetic** instructions add, subtract, increment or decrement; 8-bit adds and subtracts leave their result in A, the accumulator.`,
      t`The **flags** are five one-bit signals, S, Z, AC, P and CY, that the 8085 sets from a result.`,
      t`A later instruction, such as a conditional jump, reads a flag to decide what to do next.`,
      t`Data transfer changes no flag; 8-bit arithmetic sets them (\`INR\` and \`DCR\` all but CY); 16-bit counting with \`INX\` and \`DCX\` changes none.`,
      t`\`DAA\` corrects the sum of two decimal (BCD) numbers, so the 8085 can add in decimal.`,
    ],
    formal: [
      {
        title: "Copying bytes",
        points: [
          t`\`MOV Rd, Rs\` copies register Rs into Rd: after \`MOV B, A\`, B holds A's value and A keeps it.`,
          t`\`MVI R, data\` puts 8-bit data into a register, or into the memory byte at HL as \`MVI M, data\`.`,
          t`\`LDA address\` copies the byte at that address into A; \`STA address\` copies A into that address.`,
          t`\`LDAX B\` and \`LDAX D\` load A from the address in BC or DE; \`STAX B\` and \`STAX D\` store A there.`,
          t`None of these changes a flag, not even when the byte copied is 00H.`,
        ],
      },
      {
        title: "Copying 16-bit pairs",
        points: [
          t`\`LXI Rp, data16\` loads a 16-bit number into a register pair: \`LXI H, 3000H\` makes HL = 3000H.`,
          t`\`LHLD address\` loads L from that address and H from the next one, low byte first.`,
          t`If 3000H holds 8CH and 3001H holds 41H, \`LHLD 3000H\` gives L = 8CH and H = 41H: HL = 418CH.`,
          t`\`SHLD address\` does the reverse: L goes to that address and H to the next one.`,
          t`\`XCHG\` swaps HL and DE: each pair takes the other's contents at once.`,
          t`Like the 8-bit transfers, these change no flag.`,
        ],
        figure: lhldFigure,
      },
      {
        title: "The five flags",
        points: [
          t`The flag register is a byte: five of its bits are flags, and the other three are not used.`,
          t`**S** (sign) copies bit 7 of the result; in signed numbers, 1 means negative.`,
          t`**Z** (zero) is 1 when the result is 00H, and 0 otherwise.`,
          t`**AC** (auxiliary carry) is 1 when a carry passes from bit 3 to bit 4; \`DAA\` uses it.`,
          t`**P** (parity) is 1 when the result has an even number of 1 bits, and 0 for an odd number.`,
          t`**CY** (carry) is 1 when an addition carries out of bit 7, or when a subtraction needs a borrow.`,
        ],
        figure: flagFigure,
      },
      {
        title: "Add and subtract",
        points: [
          t`\`ADD R\` adds a register, or M, to A; \`ADI data\` adds 8-bit data; the sum stays in A.`,
          t`\`ADC R\` and \`ACI data\` add CY as well, to carry from one byte of a long number to the next.`,
          t`With A = 6EH, B = 2BH and CY = 1, \`ADD B\` gives 99H but \`ADC B\` gives 9AH.`,
          t`\`SUB R\` and \`SUI data\` subtract from A; \`SBB R\` and \`SBI data\` subtract CY too.`,
          t`A borrow sets CY: with A = 20H and B = 50H, \`SUB B\` gives D0H and CY = 1.`,
          t`Each of these sets all five flags, S, Z, AC, P and CY, from the result.`,
        ],
      },
      {
        title: "Increment, decrement and DAD",
        points: [
          t`\`INR R\` adds 1 to a register or to M; \`DCR R\` subtracts 1.`,
          t`They set S, Z, AC and P, but never CY: \`INR C\` on FFH gives 00H and Z = 1, with CY unchanged.`,
          t`\`INX Rp\` and \`DCX Rp\` add or subtract 1 on a 16-bit pair, and change no flag at all.`,
          t`So a pair that \`DCX\` brings down to 0000H does not set Z.`,
          t`\`DAD Rp\` adds a pair to HL and leaves the sum in HL: \`DAD D\` with HL = 1234H, DE = 10F0H gives 2324H.`,
          t`\`DAD\` changes only CY, which is 1 when the 16-bit sum carries out.`,
        ],
      },
      {
        title: "Decimal adjust: DAA",
        points: [
          t`A **BCD** (binary coded decimal) byte holds two decimal digits, one in each hex digit: 45 is stored as 45H.`,
          t`\`ADD\` adds in binary, so 38H + 45H gives 7DH, and D is not a decimal digit.`,
          t`\`DAA\`, first: if the lower digit is over 9, or AC = 1, it adds 06H.`,
          t`Then: if the upper digit is over 9, or CY = 1, it adds 60H, which leaves CY = 1.`,
          t`Here D is over 9, so 7DH + 06H = 83H; the upper digit 8 needs nothing, so A = 83H, BCD for 83.`,
          t`\`DAA\` sets all five flags. It gives the right BCD only for a sum of two BCD numbers: 1AH alone becomes 20H, not 26H.`,
        ],
        figure: daaFigure,
      },
    ],
    worked: {
      prompt: t`Memory 2400H holds A7H and 2401H holds 6CH. Find A, HL, the five flags and the byte at 2402H after:

\`\`\`asm
LXI H, 2400H
MOV A, M
INX H
ADD M
STA 2402H
\`\`\``,
      steps: [
        t`\`LXI H, 2400H\` points HL at 2400H, and \`MOV A, M\` copies A7H into A; no flag changes.`,
        t`\`INX H\` makes HL = 2401H; \`INX\` changes no flag.`,
        t`\`ADD M\` adds 6CH: A7H + 6CH = 113H, so A = 13H and CY = 1.`,
        t`13H is 0001 0011: S = 0, Z = 0, P = 0 (three 1 bits), and AC = 1, as 7H + CH carries out of bit 3.`,
        t`\`STA 2402H\` stores 13H at 2402H; a transfer leaves the flags as \`ADD\` set them.`,
      ],
      answer: t`A = 13H, HL = 2401H and 2402H holds 13H; S = 0, Z = 0, AC = 1, P = 0, CY = 1.`,
    },
    visualSpec: t`Step through a short program: each instruction lights the registers and memory bytes it copies or changes, and the five flag boxes flip only when that instruction sets them.`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Thinks a data transfer that loads 00H sets the zero flag, as an arithmetic result of 00H does.",
      remediation: t`Data transfer instructions (\`MOV\`, \`MVI\`, \`LDA\`, \`LXI\` and the rest) change no flag, whatever they copy. An arithmetic or logic result sets Z; a copy never does.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M2",
      mistake: "Thinks INR and DCR change CY, as ADD and SUB do.",
      remediation: t`\`INR\` and \`DCR\` set S, Z, AC and P but leave CY as it was, so a count going past FFH does not touch the carry.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M3",
      mistake: "Thinks DCX and INX set Z when a pair reaches 0000H, as DCR and INR do for a register.",
      remediation: t`\`INX\` and \`DCX\` change no flag at all, even when the pair reaches 0000H. Of the counting instructions, only the 8-bit \`INR\` and \`DCR\` set Z.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M4",
      mistake: "Thinks LHLD loads H from the address given and L from the next one.",
      remediation: t`\`LHLD\` follows the low-byte-first rule: L comes from the address given and H from the next address. \`SHLD\` stores them the same way.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M5",
      mistake: "Thinks CY is only a carry out of an addition, so a subtraction always leaves it 0.",
      remediation: t`In \`SUB\`, \`SUI\`, \`SBB\` and \`SBI\`, CY is the borrow flag: it is 1 when the number subtracted (plus the borrow, for \`SBB\` and \`SBI\`) is larger than A.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M6",
      mistake: "Thinks DAA adds 06H only when the lower digit is over 9, ignoring AC.",
      remediation: t`\`DAA\` adds 06H when the lower digit is over 9 or when AC = 1. AC = 1 means the lower digits added up to more than 15, so the digit left is wrong even if it looks like 0 to 9.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M7",
      mistake: "Thinks DAA adjusts only the lower digit.",
      remediation: t`\`DAA\` checks both digits: after the 06H step, an upper digit over 9 (or CY = 1) gets 60H added, which sets CY.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M8",
      mistake: "Thinks DAA converts the binary value in A into its decimal value.",
      remediation: t`\`DAA\` only corrects the sum of two BCD numbers, digit by digit, by adding 06H and 60H. It is not a general converter: 1AH is 26 in decimal, but \`DAA\` gives 20H, not 26H.`,
      fallback: { kind: "ext", topic: "binary coded decimal (BCD) numbers" },
    },
    {
      id: "C02-M9",
      mistake: "Thinks DAD sets every flag, as ADD does.",
      remediation: t`\`DAD\` changes only CY, which is 1 when the 16-bit sum carries out. S, Z, AC and P keep their old values.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M10",
      mistake: "Thinks LHLD puts the address itself into HL, as LXI does.",
      remediation: t`\`LXI H, 2050H\` loads the number 2050H. \`LHLD 2050H\` loads HL with the two bytes stored at 2050H and 2051H.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M11",
      mistake: "Thinks XCHG copies DE into HL, one way, like a MOV.",
      remediation: t`\`XCHG\` swaps: HL takes DE's contents and DE takes HL's, both at once.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M12",
      mistake: "Thinks the 8085 subtracts the smaller number from the larger, so A never wraps round, and CY only records the swap.",
      remediation: t`\`SUB B\` always computes A − B. When B is larger, the result wraps round past 00H (35H − 4AH gives EBH, not 15H), and CY = 1 shows the borrow.`,
      fallback: { kind: "ext", topic: "two's complement numbers" },
    },
    {
      id: "C02-M13",
      mistake: "Thinks SUB B subtracts A from B.",
      remediation: t`The accumulator is always the number subtracted from: \`SUB B\` means A ← A − B, and the result goes to A.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M14",
      mistake: "Thinks INR and DCR, like INX and DCX, change no flag.",
      remediation: t`The 8-bit \`INR\` and \`DCR\` set S, Z, AC and P from the new value, so a loop can end on Z. Of the counting instructions, only the 16-bit \`INX\` and \`DCX\` change no flag.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M15",
      mistake: "Thinks INR and DCR change only Z, the flag a counting loop tests.",
      remediation: t`\`INR\` and \`DCR\` set S, Z, AC and P from the result; a loop just happens to test Z. Only CY is left alone.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M16",
      mistake: "Thinks DAD adds the high bytes and the low bytes separately, losing the carry between them.",
      remediation: t`\`DAD\` adds the two pairs as 16-bit numbers: a carry out of the low bytes goes into the high bytes, as in ordinary addition.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M17",
      mistake: "Thinks DAD B leaves the sum in BC, the pair it names.",
      remediation: t`\`DAD\` always leaves the sum in HL: \`DAD B\` means HL ← HL + BC, and BC is unchanged.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M18",
      mistake: "Thinks DAD (double add) doubles HL.",
      remediation: t`"Double" means a double-byte, 16-bit add: \`DAD B\` adds BC to HL. Only \`DAD H\` adds HL to itself.`,
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/8085-instruction-set-and-programming/2026 March 7979a8e6" },
      stem: t`The accumulator holds 89H and register D holds 58H. These two instructions run one after the other:

\`\`\`asm
ADD D
DAA
\`\`\`

What does A hold at the end?`,
      verify: { kind: "value", inputs: {}, params: { q: "daa" } },
      options: [
        { key: "A", text: t`41H`, correct: false, misconceptionId: "C02-M6", value: "x41h" },
        { key: "B", text: t`47H`, correct: true, value: "x47h" },
        { key: "C", text: t`25H`, correct: false, misconceptionId: "C02-M8", value: "x25h" },
        { key: "D", text: t`E7H`, correct: false, misconceptionId: "C02-M7", value: "xe7h" },
      ],
      solution: {
        steps: [
          t`\`ADD D\`: 89H + 58H = E1H, with AC = 1 (9H + 8H carries out of bit 3) and CY = 0.`,
          t`\`DAA\`, first: AC = 1, so it adds 06H: E1H + 06H = E7H.`,
          t`Then: the upper digit E is over 9, so it adds 60H: E7H + 60H = 147H, so A = 47H and CY = 1.`,
          t`So A = 47H; with CY = 1 this is 147, the BCD sum of 89 + 58.`,
        ],
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/8085-instruction-set-and-programming/2023 March 80122f93" },
      stem: t`A holds 01H, BC holds 0001H, HL holds FFFFH, and every flag is 0. Each instruction below is run alone, from this state. After which one is the zero flag Z equal to 1?`,
      verify: { kind: "value", inputs: {}, params: { q: "zero" } },
      options: [
        { key: "A", text: t`\`MVI A, 00H\``, correct: false, misconceptionId: "C02-M1", value: "mvi_a_00h" },
        { key: "B", text: t`\`DCX B\``, correct: false, misconceptionId: "C02-M3", value: "dcx_b" },
        { key: "C", text: t`\`DAD B\``, correct: false, misconceptionId: "C02-M9", value: "dad_b" },
        { key: "D", text: t`\`DCR A\``, correct: true, value: "dcr_a" },
      ],
      solution: {
        steps: [
          t`\`DCR A\` makes A = 00H, and \`DCR\` sets Z from its result: Z = 1.`,
          t`\`MVI A, 00H\` also makes A = 00H, but a data transfer changes no flag, so Z stays 0.`,
          t`\`DCX B\` makes BC = 0000H, but \`DCX\` changes no flag.`,
          t`\`DAD B\` makes HL = 0000H, but \`DAD\` changes only CY (here CY = 1), so Z stays 0.`,
        ],
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "authored" },
      stem: t`Memory 2050H holds 3AH, 2051H holds 7CH, and DE holds 4000H. These instructions run one after the other:

\`\`\`asm
LHLD 2050H
XCHG
\`\`\`

What does DE hold at the end?`,
      verify: { kind: "value", inputs: {}, params: { q: "lhld" } },
      options: [
        { key: "A", text: t`7C3AH`, correct: true, value: "x7c3ah" },
        { key: "B", text: t`3A7CH`, correct: false, misconceptionId: "C02-M4", value: "x3a7ch" },
        { key: "C", text: t`2050H`, correct: false, misconceptionId: "C02-M10", value: "x2050h" },
        { key: "D", text: t`4000H`, correct: false, misconceptionId: "C02-M11", value: "x4000h" },
      ],
      solution: {
        steps: [
          t`\`LHLD 2050H\` loads L from 2050H and H from 2051H: L = 3AH and H = 7CH, so HL = 7C3AH.`,
          t`\`XCHG\` swaps HL and DE: DE = 7C3AH and HL = 4000H.`,
        ],
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "authored" },
      stem: t`A holds 35H and B holds 4AH. After \`SUB B\`, what do A and the carry flag CY hold?`,
      verify: { kind: "value", inputs: {}, params: { q: "sub" } },
      options: [
        { key: "A", text: t`A = 15H, CY = 1`, correct: false, misconceptionId: "C02-M12", value: "x15h_cy1" },
        { key: "B", text: t`A = EBH, CY = 0`, correct: false, misconceptionId: "C02-M5", value: "xebh_cy0" },
        { key: "C", text: t`A = EBH, CY = 1`, correct: true, value: "xebh_cy1" },
        { key: "D", text: t`A = 15H, CY = 0`, correct: false, misconceptionId: "C02-M13", value: "x15h_cy0" },
      ],
      solution: {
        steps: [
          t`\`SUB B\` computes A − B = 35H − 4AH, and 4AH is larger, so a borrow is needed.`,
          t`With the borrow, 135H − 4AH = EBH, so A = EBH.`,
          t`A borrow sets the carry flag, so CY = 1.`,
        ],
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/8085-instruction-set-and-programming/2026 March f6b57fd5" },
      stem: t`\`INR M\` adds 1 to the memory byte whose address is in HL. Which flags can it change?`,
      verify: { kind: "value", inputs: {}, params: { q: "inr" } },
      options: [
        { key: "A", text: t`S, Z, AC and P`, correct: true, value: "s_z_ac_p" },
        { key: "B", text: t`S, Z, AC, P and CY`, correct: false, misconceptionId: "C02-M2", value: "all_five" },
        { key: "C", text: t`Only Z`, correct: false, misconceptionId: "C02-M15", value: "only_z" },
        { key: "D", text: t`None of the five flags`, correct: false, misconceptionId: "C02-M14", value: "no_flag" },
      ],
      solution: {
        steps: [
          t`\`INR M\` is an 8-bit increment, so it sets S, Z, AC and P from the new value of the byte.`,
          t`It never changes CY: FFH + 1 gives 00H with Z = 1, but CY keeps its old value.`,
          t`That is the difference from \`ADI 01H\`, which sets CY too, and from \`INX\`, which changes no flag.`,
        ],
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "authored" },
      stem: t`HL holds 9A40H and BC holds 7BC5H. After \`DAD B\`, what does HL hold?`,
      verify: { kind: "value", inputs: {}, params: { q: "dad" } },
      options: [
        { key: "A", text: t`1505H`, correct: false, misconceptionId: "C02-M16", value: "x1505h" },
        { key: "B", text: t`9A40H`, correct: false, misconceptionId: "C02-M17", value: "x9a40h" },
        { key: "C", text: t`3480H`, correct: false, misconceptionId: "C02-M18", value: "x3480h" },
        { key: "D", text: t`1605H`, correct: true, value: "x1605h" },
      ],
      solution: {
        steps: [
          t`\`DAD B\` adds BC to HL as one 16-bit number and leaves the sum in HL.`,
          t`The low bytes: 40H + C5H = 105H, so L gets 05H and 1 carries into the high bytes.`,
          t`The high bytes: 9AH + 7BH + 1 = 116H, so H gets 16H and the carry out sets CY = 1.`,
          t`So HL = 1605H.`,
        ],
      },
    },
  ],
};
