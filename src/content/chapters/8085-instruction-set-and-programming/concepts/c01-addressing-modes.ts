import type { Concept, Figure } from "../../../types.ts";
import { t } from "../../../rawText.ts";

/** The three instruction formats: opcode alone; opcode and 8-bit data; opcode, low byte and high byte. */
const formatFigure: Figure = {
  alt: "The 8085's three instruction formats as rows of byte boxes. A 1-byte instruction is the opcode alone, as MOV B, C is 41H. A 2-byte instruction is the opcode then 8-bit data, as MVI A, 32H is 3EH, 32H. A 3-byte instruction is the opcode, then the low byte, then the high byte of a 16-bit number, as LDA 2540H is 3AH, 40H, 25H.",
  axes: "none",
  view: { x: [0, 22.4], y: [-0.4, 10.2] },
  elements: [
    { kind: "label", at: [0.2, 9], label: "1 byte", labelAt: "e", tone: "muted", step: 1 },
    { kind: "box", at: [8.6, 9], w: 5.4, h: 1.6, label: "Opcode", step: 1 },
    { kind: "label", at: [8.6, 8], label: "MOV B, C: 41H", labelAt: "s", tone: "muted", step: 1 },
    { kind: "label", at: [0.2, 5.6], label: "2 bytes", labelAt: "e", tone: "muted", step: 2 },
    { kind: "box", at: [8.6, 5.6], w: 5.4, h: 1.6, label: "Opcode", step: 2 },
    { kind: "box", at: [14, 5.6], w: 5.4, h: 1.6, label: "8-bit data", tone: "good", step: 2 },
    { kind: "label", at: [11.3, 4.6], label: "MVI A, 32H: 3EH, 32H", labelAt: "s", tone: "muted", step: 2 },
    { kind: "label", at: [0.2, 2.2], label: "3 bytes", labelAt: "e", tone: "muted", step: 3 },
    { kind: "box", at: [8.6, 2.2], w: 5.4, h: 1.6, label: "Opcode", step: 3 },
    { kind: "box", at: [14, 2.2], w: 5.4, h: 1.6, label: "Low byte", step: 3 },
    { kind: "box", at: [19.4, 2.2], w: 5.4, h: 1.6, label: "High byte", step: 3 },
    { kind: "label", at: [14, 1.2], label: "LDA 2540H: 3AH, 40H, 25H", labelAt: "s", tone: "muted", step: 3 },
  ],
};

/** LDA 2540H stored from 2000H: 3AH, 40H, 25H at successive addresses, then the next instruction at 2003H. */
const memoryFigure: Figure = {
  alt: "A column of memory bytes holding LDA 2540H, stored from 2000H. Address 2000H holds 3AH, the opcode; 2001H holds 40H, the low byte; 2002H holds 25H, the high byte. The next instruction starts at 2003H.",
  axes: "none",
  view: { x: [0, 22], y: [2.2, 10.6] },
  elements: [
    { kind: "label", at: [10, 9.6], label: "LDA 2540H from 2000H", labelAt: "n", tone: "muted", step: 1 },
    { kind: "label", at: [7.2, 8.6], label: "2000H", labelAt: "w", tone: "muted", step: 1 },
    { kind: "box", at: [10, 8.6], w: 5, h: 1.6, label: "3AH", step: 1 },
    { kind: "label", at: [12.8, 8.6], label: "Opcode", labelAt: "e", step: 1 },
    { kind: "label", at: [7.2, 7], label: "2001H", labelAt: "w", tone: "muted", step: 2 },
    { kind: "box", at: [10, 7], w: 5, h: 1.6, label: "40H", tone: "good", step: 2 },
    { kind: "label", at: [12.8, 7], label: "Low byte", labelAt: "e", tone: "good", step: 2 },
    { kind: "label", at: [7.2, 5.4], label: "2002H", labelAt: "w", tone: "muted", step: 2 },
    { kind: "box", at: [10, 5.4], w: 5, h: 1.6, label: "25H", tone: "good", step: 2 },
    { kind: "label", at: [12.8, 5.4], label: "High byte", labelAt: "e", tone: "good", step: 2 },
    { kind: "label", at: [7.2, 3.8], label: "2003H", labelAt: "w", tone: "muted", step: 4 },
    { kind: "box", at: [10, 3.8], w: 5, h: 1.6, label: "Next", tone: "muted", step: 4 },
    { kind: "label", at: [12.8, 3.8], label: "Next instruction", labelAt: "e", tone: "muted", step: 4 },
  ],
};

/** Where the operand comes from: from the instruction (immediate), a register (register), a memory address given in the instruction (direct). */
const modesFigure: Figure = {
  alt: "Three small diagrams. Immediate: MVI A, 32H is the bytes 3EH and 32H, and an arrow takes 32H from the instruction into A. Register: MOV B, C, an arrow from register C to register B. Direct: LDA 3050H is the bytes 3AH, 50H, 30H, and an arrow runs from the instruction to the memory byte at 3050H, which holds the data.",
  axes: "none",
  view: { x: [0, 24], y: [-0.6, 10.4] },
  elements: [
    { kind: "label", at: [0.2, 9], label: "Immediate", labelAt: "e", tone: "muted", step: 1 },
    { kind: "box", at: [8, 9], w: 3, h: 1.5, label: "3EH", tone: "muted", step: 1 },
    { kind: "box", at: [11, 9], w: 3, h: 1.5, label: "32H", tone: "good", step: 1 },
    { kind: "label", at: [9.5, 8.1], label: "MVI A, 32H", labelAt: "s", tone: "muted", step: 1 },
    { kind: "vector", from: [12.7, 9], to: [16.6, 9], tone: "accent", step: 1 },
    { kind: "box", at: [18.5, 9], w: 3, h: 1.5, label: "A", step: 1 },
    { kind: "label", at: [0.2, 5.4], label: "Register", labelAt: "e", tone: "muted", step: 3 },
    { kind: "box", at: [9.5, 5.4], w: 3, h: 1.5, label: "C", tone: "good", step: 3 },
    { kind: "label", at: [9.5, 4.5], label: "MOV B, C", labelAt: "s", tone: "muted", step: 3 },
    { kind: "vector", from: [11.2, 5.4], to: [16.6, 5.4], tone: "accent", step: 3 },
    { kind: "box", at: [18.5, 5.4], w: 3, h: 1.5, label: "B", step: 3 },
    { kind: "label", at: [0.2, 1.8], label: "Direct", labelAt: "e", tone: "muted", step: 4 },
    { kind: "box", at: [6.5, 1.8], w: 3, h: 1.5, label: "3AH", tone: "muted", step: 4 },
    { kind: "box", at: [9.5, 1.8], w: 3, h: 1.5, label: "50H", step: 4 },
    { kind: "box", at: [12.5, 1.8], w: 3, h: 1.5, label: "30H", step: 4 },
    { kind: "label", at: [9.5, 0.9], label: "LDA 3050H", labelAt: "s", tone: "muted", step: 4 },
    { kind: "vector", from: [14.2, 1.8], to: [16.6, 1.8], tone: "accent", step: 4 },
    { kind: "box", at: [20.2, 1.8], w: 6.4, h: 1.5, label: "3050H: data", tone: "good", step: 4 },
  ],
};

/** Register indirect (the address in HL picks the memory byte) and implied (the opcode alone names A). */
const indirectFigure: Figure = {
  alt: "Two small diagrams. Register indirect: the pair HL holds 2500H; an arrow runs from HL to the memory byte at 2500H, which holds the data, and a second arrow takes the data into A, for MOV A, M. Implied: CMA is the single opcode byte 2FH, and an arrow runs from it to A, the operand the opcode itself names.",
  axes: "none",
  view: { x: [0, 24], y: [0.2, 10] },
  elements: [
    { kind: "label", at: [0.2, 9], label: "Register indirect", labelAt: "e", tone: "muted", step: 1 },
    { kind: "box", at: [3.6, 6.8], w: 6.6, h: 1.5, label: "HL = 2500H", step: 1 },
    { kind: "vector", from: [7.1, 6.8], to: [9.4, 6.8], tone: "accent", step: 1 },
    { kind: "box", at: [12.8, 6.8], w: 6.4, h: 1.5, label: "2500H: data", tone: "good", step: 1 },
    { kind: "label", at: [12.8, 7.7], label: "Memory", labelAt: "n", tone: "muted", step: 1 },
    { kind: "vector", from: [16.2, 6.8], to: [19.4, 6.8], tone: "accent", step: 2 },
    { kind: "box", at: [21, 6.8], w: 2.6, h: 1.5, label: "A", step: 2 },
    { kind: "label", at: [12.8, 5.9], label: "MOV A, M", labelAt: "s", tone: "muted", step: 2 },
    { kind: "label", at: [0.2, 3.6], label: "Implied", labelAt: "e", tone: "muted", step: 4 },
    { kind: "box", at: [8, 2.2], w: 3, h: 1.5, label: "2FH", tone: "good", step: 4 },
    { kind: "label", at: [8, 1.3], label: "CMA", labelAt: "s", tone: "muted", step: 4 },
    { kind: "vector", from: [9.7, 2.2], to: [16.6, 2.2], tone: "accent", step: 4 },
    { kind: "box", at: [18.5, 2.2], w: 3, h: 1.5, label: "A", step: 4 },
  ],
};

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`\`MOV B, C\` and \`MVI B, 0CH\` both put a value into register B. In memory, one of them takes 1 byte and the other takes 2. Which takes 2 bytes, and why?`,
    reveal: t`\`MVI B, 0CH\`. Its data, 0CH, is written in the instruction, so it needs a byte of its own after the opcode: 06H, then 0CH. In \`MOV B, C\` the value is already in C, and both registers are coded inside the one opcode byte, 41H.`,
  },
  explanation: {
    intuition: [
      t`An **instruction** is one command to the microprocessor, such as \`MOV B, C\`; a program is a list of them.`,
      t`Its **opcode** (operation code) is the part that names the task, such as copy or add.`,
      t`Its **operand** is the data the task works on, or the place where that data is found.`,
      t`In memory, an 8085 instruction takes 1, 2 or 3 bytes: the opcode byte, then any data or address bytes.`,
      t`An **addressing mode** is the way an instruction tells the 8085 where to find its operand.`,
      t`The operand may be in the instruction, in a register, at a given address, at the address in a pair, or fixed by the opcode.`,
    ],
    formal: [
      {
        title: "Opcode and operand",
        points: [
          t`An instruction is written as a **mnemonic**, a short name for the operation, followed by its operands.`,
          t`In \`MVI A, 32H\`, MVI ("move immediate") is the mnemonic, A is where the data goes and 32H is the data.`,
          t`Each mnemonic with its registers has a fixed opcode byte, listed in the 8085's instruction table: \`MVI A\` is 3EH.`,
          t`A register named in an instruction is coded inside the opcode byte: \`MOV B, C\` is the single byte 41H.`,
          t`Data or an address written in the instruction takes bytes of its own, after the opcode.`,
        ],
      },
      {
        title: "One, two and three bytes",
        points: [
          t`A **one-byte** instruction is the opcode alone: \`MOV B, C\` (41H), \`ADD B\` (80H) and \`CMA\` (2FH).`,
          t`A **two-byte** instruction is the opcode, then 8-bit data or an 8-bit port address: \`MVI A, 32H\` is 3EH, 32H.`,
          t`A **three-byte** instruction is the opcode, then a 16-bit number: \`LDA 2540H\` is 3AH, 40H, 25H.`,
          t`So the size depends on the operand written, not on how many registers are named: \`MOV B, C\` names two and is one byte.`,
          t`A byte holds 8 bits, two hex digits, so a 16-bit number such as 2540H needs two bytes.`,
        ],
        figure: formatFigure,
      },
      {
        title: "Bytes in memory",
        points: [
          t`An instruction's bytes sit at successive memory addresses, with the opcode first.`,
          t`A 16-bit operand is stored **low byte first**: its low-order byte (the right two hex digits), then its high-order byte.`,
          t`So \`LDA 2540H\` stored from 2000H puts 3AH at 2000H, 40H at 2001H and 25H at 2002H.`,
          t`The next instruction starts at the next free address, here 2003H.`,
          t`Each instruction starts at the previous one's address plus its size, counted in hex: after 2009H comes 200AH.`,
        ],
        figure: memoryFigure,
      },
      {
        title: "Immediate, register and direct",
        points: [
          t`**Immediate addressing**: the data itself is part of the instruction, as 32H is in \`MVI A, 32H\`.`,
          t`\`LXI B, 2500H\` is immediate too: it puts the 16-bit number 2500H into the pair BC.`,
          t`**Register addressing**: the operand is the data in a register the instruction names, as in \`MOV B, C\` and \`ADD B\`.`,
          t`**Direct addressing**: the instruction gives the operand's address: a 16-bit memory address, as in \`LDA 3050H\` and \`STA 3051H\`, or an 8-bit port address.`,
          t`\`IN 01H\` is direct too: 01H is an input port's address, not data. Port addresses are 8 bits, so IN is 2 bytes: DBH, 01H.`,
        ],
        figure: modesFigure,
      },
      {
        title: "Register indirect and implied",
        points: [
          t`**Register indirect addressing**: a register pair holds the operand's address; the instruction names the pair (\`LDAX B\`) or writes M for HL (\`MOV A, M\`).`,
          t`\`MOV A, M\` reads the byte at the address in HL; \`LDAX B\` reads the byte at the address in BC.`,
          t`\`STAX D\` stores A at the address in DE; all three are one byte, as no address is written in them.`,
          t`**Implied** (implicit) **addressing**: the opcode itself fixes the operand, so no operand is written.`,
          t`\`CMA\` complements A, \`RLC\` rotates A, and \`STC\` sets the carry flag.`,
          t`A not being written does not make a mode implied: \`LDA 3050H\` also loads A, but it gives an address, so it is direct.`,
        ],
        figure: indirectFigure,
      },
      {
        title: "Naming the mode and size",
        points: [
          t`Look at what is written after the mnemonic.`,
          t`A number that is the data itself (MVI, LXI, ADI, CPI): immediate, 2 or 3 bytes.`,
          t`Only registers, holding the data: register, 1 byte.`,
          t`A memory or port address (LDA, STA, IN, OUT): direct, 3 bytes, or 2 for a port.`,
          t`M with no data after it, or a pair after LDAX or STAX: register indirect, 1 byte; \`MVI M, 32H\` is 2.`,
          t`Nothing at all (CMA, RLC, STC): implied, 1 byte.`,
        ],
      },
    ],
    worked: {
      prompt: t`This program is stored from 2100H:

\`\`\`asm
LDA 2405H
MOV B, A
CMA
STA 2406H
HLT
\`\`\`

The opcodes are \`LDA\` 3AH, \`MOV B, A\` 47H, \`CMA\` 2FH, \`STA\` 32H and \`HLT\` 76H. Name each mode and size, and give the bytes from 2100H on.`,
      steps: [
        t`\`LDA 2405H\`: direct, 3 bytes, at 2100H to 2102H: 3AH, then 05H, then 24H (low byte first).`,
        t`\`MOV B, A\`: register, 1 byte: 47H at 2103H.`,
        t`\`CMA\`: implied, 1 byte: 2FH at 2104H.`,
        t`\`STA 2406H\`: direct, 3 bytes, at 2105H to 2107H: 32H, 06H, 24H.`,
        t`\`HLT\`: no operand, so implied by the rule above, 1 byte: 76H at 2108H, so the program fills 9 bytes.`,
      ],
      answer: t`2100H to 2108H hold 3AH, 05H, 24H, 47H, 2FH, 32H, 06H, 24H, 76H.`,
    },
    visualSpec: t`Type an instruction: its bytes drop into memory boxes one address at a time, the opcode first and a 16-bit operand low byte first, and an arrow shows where its operand comes from.`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Thinks each register named in an instruction takes a byte of its own, so MOV B, C is 3 bytes.",
      remediation: t`Registers are coded inside the opcode byte: \`MOV B, C\` is the one byte 41H. Only data or an address written in the instruction adds bytes: one for 8 bits, two for 16 bits.`,
      fallback: { kind: "none" },
    },
    {
      id: "C01-M2",
      mistake: "Thinks a 16-bit number fits in one byte, so LDA 2050H is 2 bytes and 2050H sits in one memory location.",
      remediation: t`A byte holds 8 bits, two hex digits. A 16-bit number such as 2050H needs two bytes, so an instruction that carries one is 3 bytes long.`,
      fallback: { kind: "ext", topic: "bits, bytes and hexadecimal numbers" },
    },
    {
      id: "C01-M3",
      mistake: "Thinks a 16-bit operand is stored high byte first, in the order it is written.",
      remediation: t`The 8085 stores a 16-bit operand low byte first: for 2050H, 50H comes straight after the opcode and 20H after that.`,
      fallback: { kind: "none" },
    },
    {
      id: "C01-M4",
      mistake: "Thinks a 16-bit number in an instruction is always a memory address, so LXI H, 2050H uses direct addressing.",
      remediation: t`\`LXI\` puts the 16-bit number itself into a register pair: 2050H is data, so the mode is immediate. Direct instructions such as \`LDA\` and \`STA\` use the number as an address to read or write.`,
      fallback: { kind: "none" },
    },
    {
      id: "C01-M5",
      mistake: "Thinks every instruction that reads or writes memory uses direct addressing.",
      remediation: t`Direct addressing gives the address in the instruction itself, as \`LDA 3050H\` does. When the address is in a register pair, as for \`MOV A, M\` or \`LDAX B\`, the mode is register indirect.`,
      fallback: { kind: "none" },
    },
    {
      id: "C01-M6",
      mistake: "Thinks any instruction that names a register uses register addressing, even when the register holds an address or is being loaded with data.",
      remediation: t`Register addressing means the operand is the data in the register named, as in \`MOV B, C\`. \`LDAX B\` uses the address in BC (register indirect); \`LXI H, 2050H\` takes its data from the instruction (immediate).`,
      fallback: { kind: "none" },
    },
    {
      id: "C01-M7",
      mistake: "Thinks an instruction that loads HL, the memory pointer, uses register indirect addressing.",
      remediation: t`Register indirect addressing reads or writes the memory byte at the address in a pair, as \`MOV A, M\` does. \`LXI H, 2050H\` only puts the number 2050H into HL, from the instruction: immediate.`,
      fallback: { kind: "none" },
    },
    {
      id: "C01-M8",
      mistake: "Thinks any number written in an instruction is the data itself, so STA 2400H uses immediate addressing.",
      remediation: t`In \`STA 2400H\` the number is the address where A is stored, so the mode is direct. Immediate addressing gives the data itself, as 32H in \`MVI A, 32H\`.`,
      fallback: { kind: "none" },
    },
    {
      id: "C01-M9",
      mistake: "Thinks every instruction takes one byte, one memory address.",
      remediation: t`An instruction takes 1, 2 or 3 bytes: the opcode, then any 8-bit or 16-bit operand. The next instruction starts after all of them.`,
      fallback: { kind: "none" },
    },
    {
      id: "C01-M10",
      mistake: "Thinks the whole instruction is stored back to front, low byte first, so the opcode goes last.",
      remediation: t`Only the 16-bit operand is stored low byte first. The opcode always comes first, at the instruction's own address: the 8085 reads it first to learn how many bytes follow.`,
      fallback: { kind: "none" },
    },
    {
      id: "C01-M11",
      mistake: "Swaps the names: takes direct to mean the address is in a register pair, and indirect to mean it is in the instruction.",
      remediation: t`Direct: the instruction itself gives the address, as \`STA 2400H\` does. Register indirect: the address is in a register pair, as for \`STAX D\`.`,
      fallback: { kind: "none" },
    },
    {
      id: "C01-M12",
      mistake: "Thinks an instruction that uses A without writing it out uses implied addressing.",
      remediation: t`A is understood in \`LDA\`, \`STA\`, \`LDAX\` and \`IN\` too, but each still names where its operand is. Implied addressing is for instructions with no operand written at all, such as \`CMA\`, \`RLC\` and \`STC\`.`,
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/8085-instruction-set-and-programming/2024 March eff0f32d" },
      stem: t`You need not know what each of these instructions does:

\`\`\`asm
LDA 0C040H
ADC M
CPI 0D4H
ORI 9DH
XTHL
LHLD 2060H
\`\`\`

Together, how many bytes of memory do these six instructions take?`,
      verify: { kind: "value", inputs: {}, params: { q: "total" } },
      options: [
        { key: "A", text: t`10`, correct: false, misconceptionId: "C01-M2", value: "10" },
        { key: "B", text: t`6`, correct: false, misconceptionId: "C01-M9", value: "6" },
        { key: "C", text: t`12`, correct: true, value: "12" },
        { key: "D", text: t`13`, correct: false, misconceptionId: "C01-M1", value: "13" },
      ],
      solution: {
        steps: [
          t`\`LDA 0C040H\` and \`LHLD 2060H\` carry a 16-bit address: 3 bytes each.`,
          t`\`CPI 0D4H\` and \`ORI 9DH\` carry 8-bit data: 2 bytes each.`,
          t`\`ADC M\` and \`XTHL\` are the opcode alone (M is coded in the opcode): 1 byte each.`,
          t`Together: 3 + 3 + 2 + 2 + 1 + 1 = 12 bytes.`,
        ],
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/8085-instruction-set-and-programming/2023 March 33a510e4" },
      stem: t`What is the addressing mode of the instruction \`LDAX B\`?`,
      verify: { kind: "value", inputs: {}, params: { q: "ldax" } },
      options: [
        { key: "A", text: t`Register indirect addressing`, correct: true, value: "register_indirect" },
        { key: "B", text: t`Direct addressing`, correct: false, misconceptionId: "C01-M5", value: "direct" },
        { key: "C", text: t`Implied addressing`, correct: false, misconceptionId: "C01-M12", value: "implied" },
        { key: "D", text: t`Register addressing`, correct: false, misconceptionId: "C01-M6", value: "register" },
      ],
      solution: {
        steps: [
          t`\`LDAX B\` loads A from the memory byte whose address is in the pair BC.`,
          t`The operand's address is in a register pair, not in the instruction, so the mode is register indirect.`,
          t`It is a 1-byte instruction, 0AH: no data or address follows the opcode.`,
        ],
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "authored" },
      stem: t`What is the addressing mode of the instruction \`LXI H, 2050H\`?`,
      verify: { kind: "value", inputs: {}, params: { q: "lxi" } },
      options: [
        { key: "A", text: t`Direct addressing`, correct: false, misconceptionId: "C01-M4", value: "direct" },
        { key: "B", text: t`Register indirect addressing`, correct: false, misconceptionId: "C01-M7", value: "register_indirect" },
        { key: "C", text: t`Register addressing`, correct: false, misconceptionId: "C01-M6", value: "register" },
        { key: "D", text: t`Immediate addressing`, correct: true, value: "immediate" },
      ],
      solution: {
        steps: [
          t`\`LXI H, 2050H\` puts the 16-bit number 2050H into the pair HL.`,
          t`That number is the data, written in the instruction itself, so the mode is immediate.`,
          t`No memory byte at 2050H is read: HL just holds the number, ready to point at memory later.`,
        ],
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "authored" },
      stem: t`The instruction \`LXI H, 2050H\` is stored from address 2000H, and its opcode is 21H. Which bytes fill memory from 2000H onwards, in order?`,
      verify: { kind: "value", inputs: {}, params: { q: "bytes" } },
      options: [
        { key: "A", text: t`21H, 20H, 50H`, correct: false, misconceptionId: "C01-M3", value: "b21_20_50" },
        { key: "B", text: t`21H, 50H, 20H`, correct: true, value: "b21_50_20" },
        { key: "C", text: t`50H, 20H, 21H`, correct: false, misconceptionId: "C01-M10", value: "b50_20_21" },
        { key: "D", text: t`21H, then 2050H in one location`, correct: false, misconceptionId: "C01-M2", value: "b21_2050" },
      ],
      solution: {
        steps: [
          t`The opcode comes first: 21H at 2000H.`,
          t`The 16-bit operand 2050H takes two bytes, low byte first: 50H at 2001H, then 20H at 2002H.`,
          t`So memory holds 21H, 50H, 20H.`,
        ],
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "authored" },
      stem: t`This program is stored from address 2000H:

\`\`\`asm
MVI C, 05H
LXI H, 2600H
MOV M, C
HLT
\`\`\`

At what address does \`HLT\`, the 4th instruction, start?`,
      verify: { kind: "value", inputs: {}, params: { q: "fourth" } },
      options: [
        { key: "A", text: t`2003H`, correct: false, misconceptionId: "C01-M9", value: "x2003h" },
        { key: "B", text: t`2005H`, correct: false, misconceptionId: "C01-M2", value: "x2005h" },
        { key: "C", text: t`200AH`, correct: false, misconceptionId: "C01-M1", value: "x200ah" },
        { key: "D", text: t`2006H`, correct: true, value: "x2006h" },
      ],
      solution: {
        steps: [
          t`\`MVI C, 05H\` is 2 bytes: 2000H and 2001H.`,
          t`\`LXI H, 2600H\` is 3 bytes: 2002H to 2004H.`,
          t`\`MOV M, C\` is 1 byte: 2005H.`,
          t`So \`HLT\` starts at 2006H.`,
        ],
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/8085-instruction-set-and-programming/2024 March c1549839" },
      stem: t`What is the addressing mode of the instruction \`STA 2400H\`?`,
      verify: { kind: "value", inputs: {}, params: { q: "sta" } },
      options: [
        { key: "A", text: t`Direct addressing`, correct: true, value: "direct" },
        { key: "B", text: t`Immediate addressing`, correct: false, misconceptionId: "C01-M8", value: "immediate" },
        { key: "C", text: t`Implied addressing`, correct: false, misconceptionId: "C01-M12", value: "implied" },
        { key: "D", text: t`Register indirect addressing`, correct: false, misconceptionId: "C01-M11", value: "register_indirect" },
      ],
      solution: {
        steps: [
          t`\`STA 2400H\` stores A in the memory byte at 2400H.`,
          t`The address 2400H is written in the instruction itself, so the mode is direct.`,
          t`A is understood, but that does not make it implied: the instruction still gives where its operand goes.`,
        ],
      },
    },
  ],
};
