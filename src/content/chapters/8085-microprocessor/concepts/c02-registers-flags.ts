import type { Concept, Figure } from "../../../types.ts";

const t = String.raw;

/** The 8085's programming model: A beside the flag register, B-C, D-E and H-L as pairs, then SP and PC as wide 16-bit boxes. */
const modelFigure: Figure = {
  alt: "The 8085's programming model. Two columns of 8-bit boxes: the accumulator A beside the flag register, which together form the PSW; then B beside C, D beside E and H beside L, marked as the pairs BC, DE and HL. Below them, two wide boxes: the stack pointer SP and the program counter PC, each 16 bits.",
  axes: "none",
  view: { x: [1, 23], y: [2.2, 16.4] },
  elements: [
    { kind: "label", at: [7, 14.9], label: "8 bits", labelAt: "n", tone: "muted", step: 1 },
    { kind: "label", at: [15, 14.9], label: "8 bits", labelAt: "n", tone: "muted", step: 1 },
    { kind: "box", at: [7, 14], w: 8, h: 1.8, label: "Accumulator A", tone: "good", step: 1 },
    { kind: "box", at: [7, 12], w: 8, h: 1.8, label: "B", step: 2 },
    { kind: "box", at: [15, 12], w: 8, h: 1.8, label: "C", step: 2 },
    { kind: "box", at: [7, 10], w: 8, h: 1.8, label: "D", step: 2 },
    { kind: "box", at: [15, 10], w: 8, h: 1.8, label: "E", step: 2 },
    { kind: "box", at: [7, 8], w: 8, h: 1.8, label: "H", step: 2 },
    { kind: "box", at: [15, 8], w: 8, h: 1.8, label: "L", step: 2 },
    { kind: "label", at: [19.2, 12], label: "BC", labelAt: "e", step: 3 },
    { kind: "label", at: [19.2, 10], label: "DE", labelAt: "e", step: 3 },
    { kind: "label", at: [19.2, 8], label: "HL", labelAt: "e", step: 3 },
    { kind: "box", at: [15, 14], w: 8, h: 1.8, label: "Flag register", tone: "good", step: 4 },
    { kind: "label", at: [19.2, 14], label: "PSW", labelAt: "e", step: 4 },
    { kind: "box", at: [11, 5.6], w: 16, h: 1.8, label: "Stack pointer (SP), 16 bits", tone: "muted", step: 5 },
    { kind: "box", at: [11, 3.4], w: 16, h: 1.8, label: "Program counter (PC), 16 bits", tone: "muted", step: 6 },
  ],
};

/** HL as the memory pointer: H = 25H and L = 00H make 2500H, which picks out the memory byte M. */
const pointerFigure: Figure = {
  alt: "The pair HL as the memory pointer. H holds 25H, the high byte, and L holds 00H, the low byte, so HL holds 2500H. An arrow runs from HL to a column of memory bytes at 24FFH, 2500H and 2501H; the byte at 2500H is marked M.",
  axes: "none",
  view: { x: [0, 22], y: [2.4, 9.6] },
  elements: [
    { kind: "box", at: [3.5, 6], w: 5, h: 1.8, label: "H = 25H", step: 1 },
    { kind: "box", at: [8.5, 6], w: 5, h: 1.8, label: "L = 00H", step: 1 },
    { kind: "label", at: [3.5, 5.1], label: "High byte", labelAt: "s", tone: "muted", step: 1 },
    { kind: "label", at: [8.5, 5.1], label: "Low byte", labelAt: "s", tone: "muted", step: 1 },
    { kind: "label", at: [6, 3.7], label: "HL = 2500H", labelAt: "s", step: 2 },
    { kind: "label", at: [17, 8.4], label: "Memory", labelAt: "n", tone: "muted", step: 3 },
    { kind: "box", at: [17, 7.6], w: 6, h: 1.6, label: "24FFH", tone: "muted", step: 3 },
    { kind: "box", at: [17, 6], w: 6, h: 1.6, label: "2500H", tone: "muted", step: 3 },
    { kind: "box", at: [17, 4.4], w: 6, h: 1.6, label: "2501H", tone: "muted", step: 3 },
    { kind: "vector", from: [11.2, 6], to: [13.9, 6], tone: "accent", step: 3 },
    { kind: "box", at: [17, 6], w: 6, h: 1.6, tone: "good", step: 4 },
    { kind: "label", at: [20.2, 6], label: "M", labelAt: "e", tone: "good", step: 4 },
  ],
};

/** The flag register's eight bits, D7 to D0: S, Z, X, AC, X, P, X, CY, with the bits of 41H below. */
const flagFigure: Figure = {
  alt: "The flag register as eight boxes, bits D7 to D0 from left to right. D7 holds S, D6 holds Z, D4 holds AC, D2 holds P and D0 holds CY; D5, D3 and D1 are unused and marked X. Below the boxes, the byte 41H is written bit by bit as 0 1 0 0 0 0 0 1, so Z and CY are 1.",
  axes: "none",
  view: { x: [-3, 19], y: [0.4, 5.4] },
  elements: [
    { kind: "label", at: [-0.2, 3.9], label: "Bit", labelAt: "nw", tone: "muted", step: 1 },
    { kind: "box", at: [1.125, 3], w: 2.25, h: 1.8, tone: "muted", step: 1 },
    { kind: "box", at: [3.375, 3], w: 2.25, h: 1.8, tone: "muted", step: 1 },
    { kind: "box", at: [5.625, 3], w: 2.25, h: 1.8, tone: "muted", step: 1 },
    { kind: "box", at: [7.875, 3], w: 2.25, h: 1.8, tone: "muted", step: 1 },
    { kind: "box", at: [10.125, 3], w: 2.25, h: 1.8, tone: "muted", step: 1 },
    { kind: "box", at: [12.375, 3], w: 2.25, h: 1.8, tone: "muted", step: 1 },
    { kind: "box", at: [14.625, 3], w: 2.25, h: 1.8, tone: "muted", step: 1 },
    { kind: "box", at: [16.875, 3], w: 2.25, h: 1.8, tone: "muted", step: 1 },
    { kind: "label", at: [1.125, 3.9], label: "D7", labelAt: "n", tone: "muted", step: 1 },
    { kind: "label", at: [3.375, 3.9], label: "D6", labelAt: "n", tone: "muted", step: 1 },
    { kind: "label", at: [5.625, 3.9], label: "D5", labelAt: "n", tone: "muted", step: 1 },
    { kind: "label", at: [7.875, 3.9], label: "D4", labelAt: "n", tone: "muted", step: 1 },
    { kind: "label", at: [10.125, 3.9], label: "D3", labelAt: "n", tone: "muted", step: 1 },
    { kind: "label", at: [12.375, 3.9], label: "D2", labelAt: "n", tone: "muted", step: 1 },
    { kind: "label", at: [14.625, 3.9], label: "D1", labelAt: "n", tone: "muted", step: 1 },
    { kind: "label", at: [16.875, 3.9], label: "D0", labelAt: "n", tone: "muted", step: 1 },
    { kind: "box", at: [1.125, 3], w: 2.25, h: 1.8, label: "S", tone: "good", step: 2 },
    { kind: "box", at: [3.375, 3], w: 2.25, h: 1.8, label: "Z", tone: "good", step: 2 },
    { kind: "box", at: [7.875, 3], w: 2.25, h: 1.8, label: "AC", tone: "good", step: 2 },
    { kind: "box", at: [12.375, 3], w: 2.25, h: 1.8, label: "P", tone: "good", step: 2 },
    { kind: "box", at: [16.875, 3], w: 2.25, h: 1.8, label: "CY", tone: "good", step: 2 },
    { kind: "box", at: [5.625, 3], w: 2.25, h: 1.8, label: "X", tone: "muted", step: 3 },
    { kind: "box", at: [10.125, 3], w: 2.25, h: 1.8, label: "X", tone: "muted", step: 3 },
    { kind: "box", at: [14.625, 3], w: 2.25, h: 1.8, label: "X", tone: "muted", step: 3 },
    { kind: "label", at: [-0.2, 2.1], label: "41H", labelAt: "sw", step: 6 },
    { kind: "label", at: [1.125, 2.1], label: "0", labelAt: "s", step: 6 },
    { kind: "label", at: [3.375, 2.1], label: "1", labelAt: "s", tone: "good", step: 6 },
    { kind: "label", at: [5.625, 2.1], label: "0", labelAt: "s", step: 6 },
    { kind: "label", at: [7.875, 2.1], label: "0", labelAt: "s", step: 6 },
    { kind: "label", at: [10.125, 2.1], label: "0", labelAt: "s", step: 6 },
    { kind: "label", at: [12.375, 2.1], label: "0", labelAt: "s", step: 6 },
    { kind: "label", at: [14.625, 2.1], label: "0", labelAt: "s", step: 6 },
    { kind: "label", at: [16.875, 2.1], label: "1", labelAt: "s", tone: "good", step: 6 },
  ],
};

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`After an addition, the 8085's accumulator shows 00H. Was the true sum zero, or was it too big for 8 bits? The accumulator alone cannot say. What can?`,
    reveal: t`The flags. FFH + 01H leaves 00H with the carry flag CY = 1: a carry left the top bit, so the true sum was 100H. 00H + 00H also leaves 00H, but with CY = 0. In both, the zero flag Z = 1 says the byte in A is zero.`,
  },
  explanation: {
    intuition: [
      t`A **register** is a small store inside the microprocessor that holds one value the program is working on.`,
      t`The 8085 is an 8-bit microprocessor: most of its registers hold 8 bits, one byte.`,
      t`The **programming model** is the set of registers a programmer can use through instructions.`,
      t`Two registers, SP and PC, exist to hold memory addresses, which are 16 bits long, so they are 16 bits wide.`,
      t`A **flag** is a one-bit signal the 8085 sets or resets after an arithmetic or logic operation, to describe its result.`,
      t`A program tests the flags to decide what to do next, such as whether a sum was zero.`,
    ],
    formal: [
      {
        title: "The programming model",
        points: [
          t`The **accumulator**, A, is an 8-bit register: in arithmetic and logic operations it holds one operand and receives the result.`,
          t`Six 8-bit **general-purpose registers**, B, C, D, E, H and L, hold the program's data.`,
          t`They pair up as BC, DE and HL to hold 16-bit numbers; these are the 8085's three **register pairs**.`,
          t`The **flag register** sits beside A; A and the flags together form the **program status word** (PSW).`,
          t`The **stack pointer** (SP), 16 bits, holds the address of the top of the **stack**, an area of read/write memory for saving data.`,
          t`The **program counter** (PC), 16 bits, holds the address of the next byte to be fetched from memory.`,
        ],
        figure: modelFigure,
      },
      {
        title: "Pairs and the memory pointer",
        points: [
          t`In each pair, the first register named holds the **high-order byte** and the second the **low-order byte**.`,
          t`So with H = 25H and L = 00H, the pair HL holds 2500H.`,
          t`HL is the 8085's main **memory pointer**: the address it holds picks out one byte in memory.`,
          t`That byte is called **M**: an instruction that names M reads or writes the byte at the address in HL.`,
          t`SP and PC are not pairs: instructions such as LXI SP name SP where a pair would go, but SP is one 16-bit register.`,
          t`The 8085 also has temporary registers W and Z for its own use; programs cannot reach them, and this Z is not the zero flag.`,
        ],
        figure: pointerFigure,
      },
      {
        title: "The flag register",
        points: [
          t`The flag register has 8 bits, D7 to D0, but only five of them are flags.`,
          t`S sits at D7, Z at D6, AC at D4, P at D2 and CY at D0.`,
          t`D5, D3 and D1 are not used; diagrams mark them X.`,
          t`A flag is **set** when it holds 1 and **reset** when it holds 0.`,
          t`Most arithmetic and logic operations set the flags from their result; data transfers such as MVI and MOV leave every flag unchanged.`,
          t`The flag byte 41H is 0100 0001: Z and CY are set, and the other flags are reset.`,
        ],
        figure: flagFigure,
      },
      {
        title: "What sets each flag",
        points: [
          t`**S** (sign) copies D7 of the result: S = 1 means negative, when the byte is read as a signed number.`,
          t`**Z** (zero) is set when the result is 00H, and reset when it is anything else.`,
          t`**AC** (auxiliary carry) is set when a carry passes from D3 into D4; it serves BCD (binary-coded decimal) sums, and no jump tests it.`,
          t`**P** (parity) is set when the result has an even number of 1s, and reset for an odd number.`,
          t`**CY** (carry) is set when an addition carries out of D7, or when a subtraction needs a borrow.`,
          t`For example, the result C3H, 1100 0011, gives S = 1, Z = 0 and P = 1, as it has four 1s.`,
        ],
      },
    ],
    worked: {
      prompt: t`The 8085 runs MVI A, 9CH, which puts 9CH in A, and then ADI 64H, which adds 64H to A. What does A hold, and what are the five flags?`,
      steps: [
        t`In binary, 9CH is 1001 1100 and 64H is 0110 0100.`,
        t`The low halves give C + 4 = 10H, so a carry passes from D3 into D4: AC = 1.`,
        t`The full sum is 100H: a carry leaves D7, so CY = 1, and A keeps the low byte, 00H.`,
        t`A = 00H, so Z = 1; its D7 is 0, so S = 0; it has no 1s, an even count, so P = 1.`,
      ],
      answer: t`A holds 00H, with S = 0, Z = 1, AC = 1, P = 1 and CY = 1.`,
    },
    visualSpec: t`Type two bytes and press add: the bits ripple through the 8 columns, the carry from D3 lights AC, the carry out of D7 lights CY, and S, Z and P light from the result.`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Thinks SP is a register pair made of two 8-bit registers, like BC, DE and HL.",
      remediation: "SP is one 16-bit register. The register pairs are BC, DE and HL, each made of two 8-bit registers; SP and PC are not pairs.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M2",
      mistake: "Thinks P = 1 means the result has an odd number of 1s.",
      remediation: "P is set (1) when the result has an even number of 1s, and reset (0) when it has an odd number.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M3",
      mistake: "Mixes up AC and CY: takes CY for the carry from D3 into D4, and AC for the carry out of D7.",
      remediation: "CY is the carry out of D7, the top bit. AC is the carry from D3 into D4, between the two halves of the byte.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M4",
      mistake: "Thinks CY sits at D7, since it is the carry out of D7, and S at D0.",
      remediation: "S is at D7, Z at D6, AC at D4, P at D2 and CY at D0. CY reports the carry out of D7, but it is kept in D0.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M5",
      mistake: "Forgets the unused bits: thinks the five flags sit side by side, S, Z, AC, P and CY in D7 to D3.",
      remediation: "D5, D3 and D1 are not used. The flags sit at D7 (S), D6 (Z), D4 (AC), D2 (P) and D0 (CY).",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M6",
      mistake: "Thinks MVI sets the flags from the byte it loads, as if the byte were a result.",
      remediation: "Data transfer instructions such as MVI and MOV leave every flag as it was. The flags still describe the last arithmetic or logic result.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M7",
      mistake: "Swaps the jobs of SP and PC: thinks SP holds the address of the next instruction byte.",
      remediation: "PC holds the address of the next byte to be fetched. SP holds the address of the top of the stack.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M8",
      mistake: "Thinks every register is 8 bits wide, as the 8085 is an 8-bit microprocessor.",
      remediation: "The 8085 handles data 8 bits at a time, but its memory addresses are 16 bits. SP and PC hold addresses, so they are 16-bit registers.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C02-M9",
      mistake: "Thinks CY reports only a carry in an addition, so a subtraction never sets it.",
      remediation: "In a subtraction such as SUB, CY is the borrow flag: it is set when the number taken away is larger than the number in A.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M10",
      mistake: "Thinks the sign flag works the other way round: S = 1 for a positive or zero result, S = 0 for a negative one.",
      remediation: "S copies D7 of the result. S = 1 means D7 is 1, so the result is negative when read as a signed number; S = 0 means positive or zero.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M11",
      mistake: "Thinks the second register of a pair holds the high-order byte, so L is the high byte of HL.",
      remediation: "The first register of a pair holds the high-order byte: H is high and L is low, so HL reads as H, then L.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M12",
      mistake: "Reads a hex flag byte as a decimal number: takes 55H as fifty-five, which is 0011 0111.",
      remediation: "The H means hexadecimal: each hex digit stands for four bits, so 55H is 0101 0101.",
      fallback: { kind: "ext", topic: "hexadecimal and binary numbers" },
    },
    {
      id: "C02-M13",
      mistake: "Thinks M is the byte at the top of the stack, at the address in SP.",
      remediation: "M is the byte at the address in HL. SP points to the top of the stack, a different area of memory.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M14",
      mistake: "Thinks M is the byte the program counter points to.",
      remediation: "M is the byte at the address in HL. PC points to the next byte of the program to be fetched.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/8085-microprocessor/2024 March b48b29aa" },
      stem: t`Which one of the following describes the 8085's stack pointer (SP)?`,
      verify: { kind: "value", inputs: {  }, params: { q: "sp" } },
      options: [
        { key: "A", text: t`Two 8-bit registers used as a pair, like BC, that hold the address of the top of the stack`, correct: false, misconceptionId: "C02-M1", value: "sp_pair_of_8bit" },
        { key: "B", text: t`One 16-bit register that holds the address of the top of the stack`, correct: true, value: "sp_16bit_stack_top" },
        { key: "C", text: t`One 16-bit register that holds the address of the next byte to be fetched`, correct: false, misconceptionId: "C02-M7", value: "sp_next_instruction" },
        { key: "D", text: t`One 8-bit register that holds the address of the top of the stack`, correct: false, misconceptionId: "C02-M8", value: "sp_8bit_stack_top" },
      ],
      solution: {
        steps: [
          t`SP holds a memory address, and the 8085's addresses are 16 bits, so SP is a 16-bit register.`,
          t`It is a single register: the register pairs are BC, DE and HL, each made of two 8-bit registers.`,
          t`SP holds the address of the top of the stack; the address of the next byte to be fetched is in PC.`,
        ],
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/8085-microprocessor/2024 March 33ac4312" },
      stem: t`The flag register of the 8085 holds 55H. Which flags are set?`,
      verify: { kind: "value", inputs: {  }, params: { q: "flags55" } },
      options: [
        { key: "A", text: t`S, Z, AC and P`, correct: false, misconceptionId: "C02-M4", value: "set_s_z_ac_p" },
        { key: "B", text: t`Z and P`, correct: false, misconceptionId: "C02-M5", value: "set_z_p" },
        { key: "C", text: t`AC, P and CY`, correct: false, misconceptionId: "C02-M12", value: "set_ac_p_cy" },
        { key: "D", text: t`Z, AC, P and CY`, correct: true, value: "set_z_ac_p_cy" },
      ],
      solution: {
        steps: [
          t`Each hex digit is four bits: 55H is 0101 0101, D7 to D0.`,
          t`D7 (S) is 0, D6 (Z) is 1, D4 (AC) is 1, D2 (P) is 1 and D0 (CY) is 1; D5, D3 and D1 are unused.`,
          t`So Z, AC, P and CY are set: the last result was zero, with even parity, a carry from D3 and a carry (or borrow) out of D7.`,
        ],
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "authored" },
      stem: t`The 8085 runs MVI A, 3AH, which puts 3AH in A, and then ADI 46H, which adds 46H to A. Which flags are set?`,
      verify: { kind: "value", inputs: {  }, params: { q: "add" } },
      options: [
        { key: "A", text: t`S and AC`, correct: true, value: "set_s_ac" },
        { key: "B", text: t`S, AC and P`, correct: false, misconceptionId: "C02-M2", value: "set_s_ac_p" },
        { key: "C", text: t`S and CY`, correct: false, misconceptionId: "C02-M3", value: "set_s_cy" },
        { key: "D", text: t`AC only`, correct: false, misconceptionId: "C02-M10", value: "set_ac" },
      ],
      solution: {
        steps: [
          t`0011 1010 + 0100 0110 = 1000 0000, so A = 80H.`,
          t`The low halves give A + 6 = 10H: a carry passes from D3 into D4, so AC = 1. Nothing leaves D7, so CY = 0.`,
          t`80H has D7 = 1, so S = 1; it is not zero, so Z = 0; it has one 1, an odd count, so P = 0.`,
          t`So S and AC are set.`,
        ],
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "authored" },
      stem: t`The 8085 runs MVI A, 25H, then MVI B, 46H, then SUB B, which subtracts B from A. Of the flags S, Z, P and CY, which are set?`,
      verify: { kind: "value", inputs: {  }, params: { q: "sub" } },
      options: [
        { key: "A", text: t`S only`, correct: false, misconceptionId: "C02-M9", value: "set_s" },
        { key: "B", text: t`S, P and CY`, correct: false, misconceptionId: "C02-M2", value: "set_s_p_cy" },
        { key: "C", text: t`CY only`, correct: false, misconceptionId: "C02-M10", value: "set_cy" },
        { key: "D", text: t`S and CY`, correct: true, value: "set_s_cy" },
      ],
      solution: {
        steps: [
          t`46H is larger than 25H, so the subtraction needs a borrow: CY = 1.`,
          t`A = 25H − 46H = DFH, which is 1101 1111 in binary.`,
          t`D7 is 1, so S = 1; DFH is not zero, so Z = 0; it has seven 1s, an odd count, so P = 0.`,
          t`So S and CY are set.`,
        ],
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "authored" },
      stem: t`The 8085 runs MVI A, 80H, then ADI 80H, which adds 80H to A, then MVI A, 05H. What are S, Z and CY at the end?`,
      verify: { kind: "value", inputs: {  }, params: { q: "mvi" } },
      options: [
        { key: "A", text: t`S = 0, Z = 0, CY = 0`, correct: false, misconceptionId: "C02-M6", value: "s0_z0_cy0" },
        { key: "B", text: t`S = 0, Z = 1, CY = 1`, correct: true, value: "s0_z1_cy1" },
        { key: "C", text: t`S = 0, Z = 1, CY = 0`, correct: false, misconceptionId: "C02-M3", value: "s0_z1_cy0" },
        { key: "D", text: t`S = 1, Z = 1, CY = 1`, correct: false, misconceptionId: "C02-M10", value: "s1_z1_cy1" },
      ],
      solution: {
        steps: [
          t`80H + 80H = 100H: a carry leaves D7, so CY = 1, and A holds 00H, so Z = 1 and S = 0.`,
          t`MVI A, 05H is a data transfer: it puts 05H in A but leaves every flag as it was.`,
          t`So at the end S = 0, Z = 1 and CY = 1, though A now holds 05H.`,
        ],
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "authored" },
      stem: t`In an 8085, H holds 20H, L holds 50H, the stack pointer holds 2400H and the program counter holds 0008H. An instruction reads the memory byte M. From which address is M read?`,
      verify: { kind: "value", inputs: {  }, params: { q: "m_addr" } },
      options: [
        { key: "A", text: t`2400H`, correct: false, misconceptionId: "C02-M13", value: "x2400h" },
        { key: "B", text: t`0008H`, correct: false, misconceptionId: "C02-M14", value: "x0008h" },
        { key: "C", text: t`2050H`, correct: true, value: "x2050h" },
        { key: "D", text: t`5020H`, correct: false, misconceptionId: "C02-M11", value: "x5020h" },
      ],
      solution: {
        steps: [
          t`M is the memory byte whose address is in the pair HL.`,
          t`H holds the high-order byte and L the low-order byte, so HL = 2050H.`,
          t`So M is read from 2050H. SP points to the top of the stack and PC to the next program byte; neither picks out M.`,
        ],
      },
    },
  ],
};
