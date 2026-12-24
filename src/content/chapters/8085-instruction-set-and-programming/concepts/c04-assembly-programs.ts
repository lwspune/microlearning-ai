import type { Concept, Figure } from "../../../types.ts";
import { t } from "../../../rawText.ts";

/** The flowchart of a counting loop: set the pointer and counter, work on M, move on, count down, test, repeat or store. */
const loopFigure: Figure = {
  alt: "A flowchart from top to bottom. Start; set HL to the first address; set C to the count; work on M, the box labelled LOOP; HL = HL + 1; C = C − 1; then the question Is C = 0? An arrow marked No goes back up to Work on M. An arrow marked Yes goes down to Store result, HLT.",
  axes: "none",
  view: { x: [0, 22], y: [1.6, 25.2] },
  elements: [
    { kind: "box", at: [9, 24], w: 7, h: 1.8, label: "Start", tone: "muted", step: 1 },
    { kind: "vector", from: [9, 23.1], to: [9, 21.9], tone: "muted", step: 2 },
    { kind: "box", at: [9, 21], w: 12, h: 1.8, label: "HL = first address", step: 2 },
    { kind: "vector", from: [9, 20.1], to: [9, 18.9], tone: "muted", step: 3 },
    { kind: "box", at: [9, 18], w: 12, h: 1.8, label: "C = count", step: 3 },
    { kind: "vector", from: [9, 17.1], to: [9, 15.9], tone: "muted", step: 4 },
    { kind: "box", at: [9, 15], w: 12, h: 1.8, label: "Work on M", tone: "good", step: 4 },
    { kind: "label", at: [2.8, 15], label: "LOOP", labelAt: "w", tone: "good", step: 4 },
    { kind: "vector", from: [9, 14.1], to: [9, 12.9], tone: "muted", step: 4 },
    { kind: "box", at: [9, 12], w: 12, h: 1.8, label: "HL = HL + 1", step: 4 },
    { kind: "vector", from: [9, 11.1], to: [9, 9.9], tone: "muted", step: 5 },
    { kind: "box", at: [9, 9], w: 12, h: 1.8, label: "C = C − 1", step: 5 },
    { kind: "vector", from: [9, 8.1], to: [9, 6.9], tone: "muted", step: 5 },
    { kind: "box", at: [9, 6], w: 12, h: 1.8, label: "Is C = 0?", tone: "accent", step: 5 },
    { kind: "segment", from: [15, 6], to: [18.6, 6], tone: "bad", step: 5 },
    { kind: "segment", from: [18.6, 6], to: [18.6, 15], tone: "bad", step: 5 },
    { kind: "vector", from: [18.6, 15], to: [15.1, 15], tone: "bad", step: 5 },
    { kind: "label", at: [18.6, 10.5], label: "No", labelAt: "e", tone: "bad", step: 5 },
    { kind: "vector", from: [9, 5.1], to: [9, 3.9], tone: "good", step: 6 },
    { kind: "label", at: [9.4, 4.5], label: "Yes", labelAt: "e", tone: "good", step: 6 },
    { kind: "box", at: [9, 3], w: 12, h: 1.8, label: "Store result, HLT", tone: "good", step: 6 },
  ],
};

/** A block move: HL walks the source, DE the destination, one byte copied each pass. */
const moveFigure: Figure = {
  alt: "Two columns of memory bytes. On the left, the source at 2050H, 2051H and 2052H holds 3CH, 91H and 07H; HL points to it. On the right, the destination at 2150H, 2151H and 2152H; DE points to it. Arrows copy 3CH to 2150H on the first pass, then 91H to 2151H and 07H to 2152H as both pointers move on.",
  axes: "none",
  view: { x: [0, 24.6], y: [2.4, 10] },
  elements: [
    { kind: "label", at: [7, 9], label: "Source: HL", labelAt: "n", tone: "muted", step: 1 },
    { kind: "label", at: [4.6, 7.4], label: "2050H", labelAt: "w", tone: "muted", step: 1 },
    { kind: "box", at: [7, 7.4], w: 4.4, h: 1.5, label: "3CH", step: 1 },
    { kind: "label", at: [4.6, 5.6], label: "2051H", labelAt: "w", tone: "muted", step: 1 },
    { kind: "box", at: [7, 5.6], w: 4.4, h: 1.5, label: "91H", step: 1 },
    { kind: "label", at: [4.6, 3.8], label: "2052H", labelAt: "w", tone: "muted", step: 1 },
    { kind: "box", at: [7, 3.8], w: 4.4, h: 1.5, label: "07H", step: 1 },
    { kind: "label", at: [17, 9], label: "Destination: DE", labelAt: "n", tone: "muted", step: 1 },
    { kind: "label", at: [19.4, 7.4], label: "2150H", labelAt: "e", tone: "muted", step: 1 },
    { kind: "label", at: [19.4, 5.6], label: "2151H", labelAt: "e", tone: "muted", step: 1 },
    { kind: "label", at: [19.4, 3.8], label: "2152H", labelAt: "e", tone: "muted", step: 1 },
    { kind: "vector", from: [9.4, 7.4], to: [14.6, 7.4], tone: "accent", step: 2 },
    { kind: "box", at: [17, 7.4], w: 4.4, h: 1.5, label: "3CH", tone: "good", step: 2 },
    { kind: "vector", from: [9.4, 5.6], to: [14.6, 5.6], tone: "accent", step: 3 },
    { kind: "box", at: [17, 5.6], w: 4.4, h: 1.5, label: "91H", tone: "good", step: 3 },
    { kind: "vector", from: [9.4, 3.8], to: [14.6, 3.8], tone: "accent", step: 3 },
    { kind: "box", at: [17, 3.8], w: 4.4, h: 1.5, label: "07H", tone: "good", step: 3 },
  ],
};

/** The worked example's memory: the count at 41FFH, seven numbers, the four 7EH bytes counted, the count stored at 4207H. */
const countFigure: Figure = {
  alt: "A column of memory bytes from 41FFH to 4207H. 41FFH holds the count 07H, which goes into C. 4200H to 4206H hold 3CH, 7EH, 7EH, 29H, 7EH, 61H and 7EH; the four 7EH bytes are marked and each adds 1 to B; a bracket marks the 7 passes over 4200H to 4206H. 4207H, just after the block, receives the count 04H.",
  axes: "none",
  view: { x: [0, 23.4], y: [-1, 12] },
  elements: [
    { kind: "label", at: [7.3, 11], label: "41FFH", labelAt: "w", tone: "muted", step: 1 },
    { kind: "box", at: [10, 11], w: 5, h: 1.4, label: "07H", step: 1 },
    { kind: "label", at: [12.8, 11], label: "count → C", labelAt: "e", step: 1 },
    { kind: "label", at: [7.3, 9.6], label: "4200H", labelAt: "w", tone: "muted", step: 2 },
    { kind: "box", at: [10, 9.6], w: 5, h: 1.4, label: "3CH", step: 2 },
    { kind: "label", at: [7.3, 8.2], label: "4201H", labelAt: "w", tone: "muted", step: 2 },
    { kind: "box", at: [10, 8.2], w: 5, h: 1.4, label: "7EH", tone: "good", step: 2 },
    { kind: "label", at: [7.3, 6.8], label: "4202H", labelAt: "w", tone: "muted", step: 2 },
    { kind: "box", at: [10, 6.8], w: 5, h: 1.4, label: "7EH", tone: "good", step: 2 },
    { kind: "label", at: [7.3, 5.4], label: "4203H", labelAt: "w", tone: "muted", step: 2 },
    { kind: "box", at: [10, 5.4], w: 5, h: 1.4, label: "29H", step: 2 },
    { kind: "label", at: [7.3, 4], label: "4204H", labelAt: "w", tone: "muted", step: 2 },
    { kind: "box", at: [10, 4], w: 5, h: 1.4, label: "7EH", tone: "good", step: 2 },
    { kind: "label", at: [7.3, 2.6], label: "4205H", labelAt: "w", tone: "muted", step: 2 },
    { kind: "box", at: [10, 2.6], w: 5, h: 1.4, label: "61H", step: 2 },
    { kind: "label", at: [7.3, 1.2], label: "4206H", labelAt: "w", tone: "muted", step: 2 },
    { kind: "box", at: [10, 1.2], w: 5, h: 1.4, label: "7EH", tone: "good", step: 2 },
    { kind: "label", at: [12.8, 8.2], label: "B = 1", labelAt: "e", tone: "good", step: 3 },
    { kind: "label", at: [12.8, 6.8], label: "B = 2", labelAt: "e", tone: "good", step: 3 },
    { kind: "label", at: [12.8, 4], label: "B = 3", labelAt: "e", tone: "good", step: 3 },
    { kind: "label", at: [12.8, 1.2], label: "B = 4", labelAt: "e", tone: "good", step: 3 },
    { kind: "segment", from: [17.6, 10.1], to: [17.6, 0.8], tone: "muted", step: 4 },
    { kind: "label", at: [17.8, 5.4], label: "7 passes", labelAt: "e", tone: "muted", step: 4 },
    { kind: "label", at: [7.3, -0.2], label: "4207H", labelAt: "w", tone: "muted", step: 5 },
    { kind: "box", at: [10, -0.2], w: 5, h: 1.4, label: "04H", tone: "accent", step: 5 },
    { kind: "label", at: [12.8, -0.2], label: "count stored", labelAt: "e", step: 5 },
  ],
};

export const c04: Concept = {
  id: "C04",
  status: "approved",
  hook: {
    prompt: t`This program clears 200 memory locations, from 3000H on, though it has only six lines before \`HLT\`:

\`\`\`asm
LXI H, 3000H
MVI C, 0C8H
LOOP: MVI M, 00H
INX H
DCR C
JNZ LOOP
HLT
\`\`\`

Which line sends the 8085 back for the next location, and what stops it after exactly 200?`,
    reveal: t`\`JNZ LOOP\` jumps back to the line labelled \`LOOP:\` as long as C is not zero. C starts at C8H, which is 200, and \`DCR C\` takes 1 off it on every pass. On the 200th pass C reaches 00H, the zero flag is set, and \`JNZ\` lets the 8085 go on to \`HLT\`. By then \`INX H\` has moved HL 200 places, to 30C8H.`,
  },
  explanation: {
    intuition: [
      t`An **assembly language program** is a list of 8085 instructions, written as mnemonics, that does one task.`,
      t`Most tasks repeat one step for many bytes: add each number, copy each byte, compare each value.`,
      t`So a program sets things up once, then runs a **loop**: the same few lines, once for each byte.`,
      t`A register pair points at the current byte, and a register counts how many passes are left.`,
      t`A flag ends the loop: when the count reaches zero, the jump back is not taken.`,
      t`A **flowchart** draws the steps as boxes, with an arrow going back up for the loop.`,
    ],
    formal: [
      {
        title: "The shape of a loop",
        points: [
          t`Most programs work through a block of memory with a loop that ends on a flag.`,
          t`First set a **pointer**: \`LXI H, 2050H\` puts the first byte's address in HL, so M is that byte.`,
          t`Then set a **counter**: \`MVI C, 05H\` for a fixed count, or \`MOV C, M\` to read the count from memory.`,
          t`The **loop body** works on M, then \`INX H\` moves the pointer to the next byte.`,
          t`\`DCR C\` counts one pass done, and \`JNZ LOOP\` jumps back while C is not yet zero.`,
          t`When C reaches zero, Z = 1, the jump is not taken, and the program stores its result and ends with \`HLT\`.`,
        ],
        figure: loopFigure,
      },
      {
        title: "Counting the passes",
        points: [
          t`A **label** such as \`LOOP:\` names a line, so a jump can go back to it.`,
          t`The count is written in hex: \`MVI C, 10H\` gives 16 passes, not 10.`,
          t`The body runs once for each count: the pass that brings C to 00H still runs it.`,
          t`So C = 03H gives exactly 3 passes, and the jump falls through after the third.`,
          t`After N passes the pointer has moved N bytes: 16 passes from 2050H leave HL = 2060H.`,
          t`A count of 00H gives 256 passes: \`DCR C\` takes 00H to FFH, which is not zero.`,
        ],
      },
      {
        title: "Adding a series",
        points: [
          t`Start the sum at zero with \`MVI A, 00H\`, and the carries at zero with \`MOV B, A\`.`,
          t`Each pass, \`ADD M\` adds the next byte to A.`,
          t`A sum past FFH keeps only its low byte in A and sets CY = 1, so the carry must be counted.`,
          t`\`JNC SKIP\` jumps over \`INR B\` when CY = 0; when CY = 1, \`INR B\` adds 1 to the high byte.`,
          t`After the loop, B holds the high byte of the sum and A the low byte.`,
          t`For BCD numbers, \`DAA\` straight after each \`ADD M\` keeps the sum in BCD.`,
        ],
      },
      {
        title: "Moving a block",
        points: [
          t`A block move needs two pointers: HL for the source and DE for the destination.`,
          t`Each pass copies one byte: \`MOV A, M\` reads the source, and \`STAX D\` writes it where DE points.`,
          t`Then \`INX H\` and \`INX D\` move both pointers on, and \`DCR C\`, \`JNZ LOOP\` repeat.`,
          t`To copy in reverse order, start HL at the source's last byte and use \`DCX H\` instead.`,
          t`To exchange two blocks, hold one byte in B: \`MOV B, M\`, \`LDAX D\`, \`MOV M, A\`, \`MOV A, B\`, \`STAX D\`.`,
        ],
        figure: moveFigure,
      },
      {
        title: "Largest and smallest",
        points: [
          t`Take the first number as the largest so far: \`MOV A, M\`.`,
          t`Only N − 1 numbers are left to compare, so \`DCR C\` once before the loop, and \`JZ\` past it for a one-number block.`,
          t`Each pass, \`INX H\` and \`CMP M\`: CY = 1 when A < M, and CY = 0 when A ≥ M.`,
          t`\`JNC SKIP\` keeps A when it is not smaller; otherwise \`MOV A, M\` takes the larger number.`,
          t`For the smallest, use \`JC SKIP\`: A stays when it is already the smaller.`,
          t`After the loop, \`INX H\` and \`MOV M, A\` store the answer just after the block.`,
        ],
      },
      {
        title: "16-bit addition",
        points: [
          t`\`DAD D\` adds DE to HL in one instruction, and sets CY if the sum passes FFFFH.`,
          t`So \`LHLD\`, \`XCHG\`, \`LHLD\`, \`DAD D\`, \`SHLD\` adds two 16-bit numbers stored in memory.`,
          t`Byte by byte, \`ADD\` the low bytes first, then \`ADC\` the high bytes, so the low bytes' carry is added in.`,
          t`A carry out of the 16-bit sum goes into a third byte: \`JNC SKIP\`, \`INR C\`, then store C.`,
          t`\`DAD D\` in a loop multiplies, adding the multiplicand to HL multiplier times; test for a multiplier of 00H first, or it loops 256 times.`,
        ],
      },
      {
        title: "Bits and complements",
        points: [
          t`To test each bit of A, rotate it through CY: each \`RAL\` moves the next bit, D7 first, into CY (\`RRC\`, from D0, works too).`,
          t`A counter of 08H runs the loop once for each of the 8 bits.`,
          t`\`JNC SKIP\` and \`INR B\` count the bits that are 1; \`JC SKIP\` instead counts the 0s.`,
          t`The **1's complement** of a byte flips every bit: \`CMA\` turns 5CH into A3H.`,
          t`The **2's complement** is the 1's complement plus 1: \`CMA\` then \`INR A\` turns 5CH into A4H.`,
        ],
      },
    ],
    worked: {
      prompt: t`The length of a block is stored at 41FFH, and the block starts at 4200H. Write a program that counts how many of its bytes are 7EH and stores the count just after the block. Then run it for 41FFH = 07H and 4200H to 4206H = 3CH, 7EH, 7EH, 29H, 7EH, 61H, 7EH.`,
      steps: [
        t`Set up: \`LXI H, 41FFH\` points at the length, \`MOV C, M\` makes C = 07H, and \`MVI B, 00H\` starts the count at zero.`,
        t`Loop body: \`LOOP: INX H\` moves to the next byte, \`MOV A, M\` loads it, and \`CPI 7EH\` sets Z = 1 if it is 7EH.`,
        t`\`JNZ SKIP\` jumps over \`INR B\` when the byte is not 7EH; when it is, \`INR B\` counts it.`,
        t`\`SKIP: DCR C\` and \`JNZ LOOP\` repeat the body 7 times, for 4200H to 4206H, so HL ends at 4206H.`,
        t`After the loop, \`INX H\` makes HL = 4207H, \`MOV M, B\` stores the count there, and \`HLT\` stops.`,
      ],
      answer: t`4207H holds 04H: the four 7EH bytes are at 4201H, 4202H, 4204H and 4206H.`,
      figure: countFigure,
    },
    visualSpec: t`Step through a loop one instruction at a time: the pointer's arrow walks down a column of memory, the counter ticks down to zero, the flowchart box now running lights up, and the result drops into its memory box.`,
  },
  misconceptions: [
    {
      id: "C04-M1",
      mistake: "Reads a hex count as a decimal number, so MVI C, 10H is taken to give 10 passes.",
      remediation: t`A count is written in hex: 10H is 1 × 16 + 0 = 16, so \`MVI C, 10H\` runs the loop 16 times. Turn the count into decimal before counting passes.`,
      fallback: { kind: "ext", topic: "hexadecimal numbers" },
    },
    {
      id: "C04-M2",
      mistake: "Reads JNZ and JZ the wrong way round: takes JNZ LOOP to jump back only when the result is zero.",
      remediation: t`\`JNZ\` is jump if not zero: it jumps while Z = 0. After \`DCR C\` that is every pass until C reaches 00H, so the loop repeats; \`JZ\` jumps only when Z = 1.`,
      fallback: { kind: "concept", id: "C03" },
    },
    {
      id: "C04-M3",
      mistake: "Thinks the pass that brings the counter to zero does not run the body, so a count of C gives C − 1 passes.",
      remediation: t`\`DCR C\` comes after the body, so the body has already run on the pass that brings C to 00H. A count of C gives exactly C passes.`,
      fallback: { kind: "none" },
    },
    {
      id: "C04-M4",
      mistake: "Reads JC and JNC the wrong way round: takes JNC to jump when CY = 1.",
      remediation: t`\`JNC\` is jump if no carry: it jumps when CY = 0. So \`JNC SKIP\` jumps over \`INR B\` when there is no carry, and lets it run when CY = 1.`,
      fallback: { kind: "concept", id: "C03" },
    },
    {
      id: "C04-M5",
      mistake: "After CMP M, thinks CY = 1 when A is the larger, so JNC SKIP keeps the smaller number.",
      remediation: t`\`CMP M\` sets CY = 1 only when A < M. So \`JNC SKIP\` keeps A when A ≥ M, and A ends as the largest; \`JC SKIP\` would keep the smallest.`,
      fallback: { kind: "concept", id: "C03" },
    },
    {
      id: "C04-M6",
      mistake: "Thinks the counter for finding the largest is the block's length, though the first number is already in A.",
      remediation: t`Once \`MOV A, M\` has taken the first number, only N − 1 are left to compare. Without a \`DCR C\` first, the loop runs once more and compares the byte after the block.`,
      fallback: { kind: "none" },
    },
    {
      id: "C04-M7",
      mistake: "Thinks CMP M leaves A − M in A, as SUB does, so later passes compare a changed A.",
      remediation: t`\`CMP M\` works out A − M only to set the flags; A keeps its value. So every pass of a search compares the same A2H with the next byte.`,
      fallback: { kind: "concept", id: "C03" },
    },
    {
      id: "C04-M8",
      mistake: "Thinks the loop also runs once C reaches 00H, so a count of C gives C + 1 passes.",
      remediation: t`\`JNZ LOOP\` falls through on the pass that makes C = 00H, so a count of C gives exactly C passes, not C + 1.`,
      fallback: { kind: "none" },
    },
    {
      id: "C04-M9",
      mistake: "Thinks SHLD stores H at the lower address.",
      remediation: t`\`SHLD 0C602H\` stores L at C602H and H at C603H, so the product reads (C603H)(C602H) = 02A0H.`,
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C04-Q1",
      source: { kind: "authored" },
      stem: t`The bytes at 2800H to 2803H are 9AH, F0H, E5H and D7H. This program adds them:

\`\`\`asm
LXI H, 2800H
MVI C, 04H
MVI A, 00H
MOV B, A
LOOP: ADD M
JNC SKIP
INR B
SKIP: INX H
DCR C
JNZ LOOP
HLT
\`\`\`

What does B hold at \`HLT\`?`,
      verify: { kind: "value", inputs: {}, params: { q: "series" } },
      options: [
        { key: "A", text: t`00H`, correct: false, misconceptionId: "C04-M2", value: "x00h" },
        { key: "B", text: t`03H`, correct: true, value: "x03h" },
        { key: "C", text: t`01H`, correct: false, misconceptionId: "C04-M4", value: "x01h" },
        { key: "D", text: t`02H`, correct: false, misconceptionId: "C04-M3", value: "x02h" },
      ],
      solution: {
        steps: [
          t`C = 04H, so \`ADD M\` runs 4 times; \`INR B\` runs only on a pass whose addition carries.`,
          t`9AH + F0H = 18AH: A = 8AH, B = 01H. Then 8AH + E5H = 16FH: A = 6FH, B = 02H.`,
          t`Then 6FH + D7H = 146H: A = 46H, B = 03H.`,
          t`B counts the 3 carries, so B = 03H, the high byte of the sum 0346H.`,
        ],
      },
    },
    {
      id: "C04-Q2",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/8085-instruction-set-and-programming/2023 March ecb540a9" },
      stem: t`A block of 16 bytes is stored at C200H to C20FH. This program copies it, in reverse order, to C300H onwards:

\`\`\`asm
LXI H, 0C20FH
LXI D, 0C300H
MVI C, 10H
LOOP: MOV A, M
STAX D
DCX H
INX D
DCR C
JNZ LOOP
HLT
\`\`\`

What does HL hold at \`HLT\`?`,
      verify: { kind: "value", inputs: {}, params: { q: "reverse" } },
      options: [
        { key: "A", text: t`C205H`, correct: false, misconceptionId: "C04-M1", value: "xc205h" },
        { key: "B", text: t`C200H`, correct: false, misconceptionId: "C04-M3", value: "xc200h" },
        { key: "C", text: t`C1FEH`, correct: false, misconceptionId: "C04-M8", value: "xc1feh" },
        { key: "D", text: t`C1FFH`, correct: true, value: "xc1ffh" },
      ],
      solution: {
        steps: [
          t`C = 10H, which is 16, so the loop runs 16 times.`,
          t`Each pass, \`DCX H\` takes 1 off HL, which starts at C20FH.`,
          t`After 16 passes, HL = C20FH − 10H = C1FFH, one below the block's first byte.`,
        ],
      },
    },
    {
      id: "C04-Q3",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/8085-instruction-set-and-programming/2023 March 855c4f85" },
      stem: t`A student wants the largest of the numbers at 2400H to 2404H: 3AH, 8CH, 17H, C5H and 64H. Their count, 05H, is at 23FFH, and the byte just after the block, at 2405H, is F2H. The student wrote:

\`\`\`asm
LXI H, 23FFH
MOV C, M
INX H
MOV A, M
LOOP: INX H
CMP M
JNC SKIP
MOV A, M
SKIP: DCR C
JNZ LOOP
HLT
\`\`\`

What does A hold at \`HLT\`?`,
      verify: { kind: "value", inputs: {}, params: { q: "largest" } },
      options: [
        { key: "A", text: t`C5H`, correct: false, misconceptionId: "C04-M6", value: "xc5h" },
        { key: "B", text: t`8CH`, correct: false, misconceptionId: "C04-M2", value: "x8ch" },
        { key: "C", text: t`F2H`, correct: true, value: "xf2h" },
        { key: "D", text: t`17H`, correct: false, misconceptionId: "C04-M5", value: "x17h" },
      ],
      solution: {
        steps: [
          t`\`MOV A, M\` takes 3AH, the first number, so only 4 are left to compare, but C is still 05H.`,
          t`The loop runs 5 times, so \`INX H\` reaches 2405H and \`CMP M\` compares F2H too.`,
          t`\`JNC SKIP\` keeps A only when A ≥ M, so A becomes 8CH, then C5H, then F2H.`,
          t`A = F2H, a byte outside the block: the program needs a \`DCR C\` after \`MOV A, M\`.`,
        ],
      },
    },
    {
      id: "C04-Q4",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/8085-instruction-set-and-programming/2023 March c8736773" },
      stem: t`2600H holds B7H. This program counts the bits of it that are 1:

\`\`\`asm
LDA 2600H
MVI C, 08H
MVI B, 00H
LOOP: RAL
JNC SKIP
INR B
SKIP: DCR C
JNZ LOOP
MOV A, B
STA 2601H
HLT
\`\`\`

What does it store at 2601H?`,
      verify: { kind: "value", inputs: {}, params: { q: "ones" } },
      options: [
        { key: "A", text: t`05H`, correct: false, misconceptionId: "C04-M3", value: "x05h" },
        { key: "B", text: t`02H`, correct: false, misconceptionId: "C04-M4", value: "x02h" },
        { key: "C", text: t`01H`, correct: false, misconceptionId: "C04-M2", value: "x01h" },
        { key: "D", text: t`06H`, correct: true, value: "x06h" },
      ],
      solution: {
        steps: [
          t`B7H is 1011 0111 in binary.`,
          t`C = 08H, so \`RAL\` runs 8 times; each moves the next bit, D7 first and D0 last, into CY.`,
          t`\`JNC SKIP\` skips \`INR B\` when the bit is 0, so B counts the 1s: there are 6.`,
          t`\`MOV A, B\` and \`STA 2601H\` store 06H.`,
        ],
      },
    },
    {
      id: "C04-Q5",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/8085-instruction-set-and-programming/2024 March 765781ed" },
      stem: t`The block D600H to D60FH holds 15H, 4BH and 42H at D600H to D602H, and A2H at D60CH and D60EH; no other byte in it is A2H. This program looks for A2H:

\`\`\`asm
LXI H, 0D600H
MVI C, 10H
MVI A, 0A2H
LOOP: CMP M
JZ FOUND
INX H
DCR C
JNZ LOOP
LXI H, 0000H
FOUND: HLT
\`\`\`

What does HL hold at \`HLT\`?`,
      verify: { kind: "value", inputs: {}, params: { q: "search" } },
      options: [
        { key: "A", text: t`D600H`, correct: false, misconceptionId: "C04-M2", value: "xd600h" },
        { key: "B", text: t`D60CH`, correct: true, value: "xd60ch" },
        { key: "C", text: t`D602H`, correct: false, misconceptionId: "C04-M7", value: "xd602h" },
        { key: "D", text: t`0000H`, correct: false, misconceptionId: "C04-M1", value: "x0000h" },
      ],
      solution: {
        steps: [
          t`\`CMP M\` compares A2H with each byte and leaves A = A2H; Z = 1 only when the byte is A2H.`,
          t`Until a match, \`INX H\` moves on and C counts down from 10H, which is 16.`,
          t`\`JZ FOUND\` leaves the loop at the first A2H, D60CH, the 13th byte, so HL = D60CH.`,
        ],
      },
    },
    {
      id: "C04-Q6",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/8085-instruction-set-and-programming/2024 March e132ffd6" },
      stem: t`C600H holds 2AH and C601H holds 10H. This program multiplies them by repeated addition:

\`\`\`asm
LXI H, 0C600H
MOV E, M
MVI D, 00H
INX H
MOV C, M
LXI H, 0000H
LOOP: DAD D
DCR C
JNZ LOOP
SHLD 0C602H
HLT
\`\`\`

What 16-bit product does it store at C602H and C603H?`,
      verify: { kind: "value", inputs: {}, params: { q: "multiply" } },
      options: [
        { key: "A", text: t`02A0H`, correct: true, value: "x02a0h" },
        { key: "B", text: t`0276H`, correct: false, misconceptionId: "C04-M3", value: "x0276h" },
        { key: "C", text: t`01A4H`, correct: false, misconceptionId: "C04-M1", value: "x01a4h" },
        { key: "D", text: t`A002H`, correct: false, misconceptionId: "C04-M9", value: "xa002h" },
      ],
      solution: {
        steps: [
          t`DE = 002AH, the multiplicand, and C = 10H, the multiplier, which is 16.`,
          t`Each pass, \`DAD D\` adds 002AH to HL, so 16 passes give 16 × 2AH = 2A0H.`,
          t`\`SHLD 0C602H\` stores L = A0H at C602H and H = 02H at C603H: the product is 02A0H.`,
        ],
      },
    },
  ],
};
