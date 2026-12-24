import type { Concept, Figure } from "../../../types.ts";

const t = String.raw;

/** The 8051's block diagram: nine blocks on one chip, joined by the internal bus, with the oscillator clocking the CPU. */
const blockFigure: Figure = {
  alt: "The 8051's block diagram, drawn inside one chip outline. The CPU sits in the middle, with the oscillator (OSC) to its left feeding it the clock. Above are interrupt control, the 4 KB ROM and the 128-byte RAM; to the right are Timers 0 and 1; below are bus control, the I/O ports P0 to P3 and the serial port. Two lines of the internal bus join every block to the CPU.",
  axes: "none",
  view: { x: [0, 40], y: [1.5, 30.5] },
  elements: [
    { kind: "box", at: [20, 15.5], w: 39, h: 26, tone: "muted", step: 1 },
    { kind: "label", at: [20, 28.5], label: "The 8051 chip", labelAt: "n", step: 1 },
    { kind: "segment", from: [7, 19.5], to: [33, 19.5], tone: "muted", step: 1 },
    { kind: "segment", from: [7, 10.5], to: [33, 10.5], tone: "muted", step: 1 },
    { kind: "box", at: [20, 15], w: 12, h: 4.5, label: "CPU", step: 1 },
    { kind: "segment", from: [20, 17.25], to: [20, 19.5], tone: "muted", step: 1 },
    { kind: "segment", from: [20, 12.75], to: [20, 10.5], tone: "muted", step: 1 },
    { kind: "box", at: [5.5, 15], w: 7, h: 4.5, label: "OSC", tone: "good", step: 2 },
    { kind: "vector", from: [9, 15], to: [14, 15], step: 2 },
    { kind: "box", at: [20, 24], w: 12, h: 4.5, label: "ROM 4 KB", step: 3 },
    { kind: "segment", from: [20, 21.75], to: [20, 19.5], tone: "muted", step: 3 },
    { kind: "box", at: [33, 24], w: 12, h: 4.5, label: "RAM 128 B", step: 3 },
    { kind: "segment", from: [33, 21.75], to: [33, 19.5], tone: "muted", step: 3 },
    { kind: "box", at: [33, 15], w: 12, h: 4.5, label: "Timers 0, 1", step: 4 },
    { kind: "segment", from: [33, 17.25], to: [33, 19.5], tone: "muted", step: 4 },
    { kind: "segment", from: [33, 12.75], to: [33, 10.5], tone: "muted", step: 4 },
    { kind: "box", at: [7, 24], w: 12, h: 4.5, label: "Interrupts", step: 4 },
    { kind: "segment", from: [7, 21.75], to: [7, 19.5], tone: "muted", step: 4 },
    { kind: "box", at: [33, 6], w: 12, h: 4.5, label: "Serial port", step: 5 },
    { kind: "segment", from: [33, 8.25], to: [33, 10.5], tone: "muted", step: 5 },
    { kind: "box", at: [20, 6], w: 12, h: 4.5, label: "Ports P0–P3", step: 6 },
    { kind: "segment", from: [20, 8.25], to: [20, 10.5], tone: "muted", step: 6 },
    { kind: "box", at: [7, 6], w: 12, h: 4.5, label: "Bus control", step: 6 },
    { kind: "segment", from: [7, 8.25], to: [7, 10.5], tone: "muted", step: 6 },
  ],
};

/** The PSW's eight bits, PSW.7 to PSW.0, with what each group of flags records. */
const pswFigure: Figure = {
  alt: "The PSW drawn as a row of eight boxes, bit 7 on the left to bit 0 on the right: CY, AC, F0, RS1, RS0, OV, a free bit and P. Below, CY and AC are marked as the carry flags, F0 and the free bit as the user's, RS1 and RS0 as the bank select, OV as overflow and P as parity.",
  axes: "none",
  view: { x: [0, 40], y: [0, 13] },
  elements: [
    { kind: "box", at: [4, 8], w: 4.5, h: 4, label: "CY", step: 1 },
    { kind: "box", at: [8.5, 8], w: 4.5, h: 4, label: "AC", step: 1 },
    { kind: "box", at: [13, 8], w: 4.5, h: 4, label: "F0", step: 1 },
    { kind: "box", at: [17.5, 8], w: 4.5, h: 4, label: "RS1", step: 1 },
    { kind: "box", at: [22, 8], w: 4.5, h: 4, label: "RS0", step: 1 },
    { kind: "box", at: [26.5, 8], w: 4.5, h: 4, label: "OV", step: 1 },
    { kind: "box", at: [31, 8], w: 4.5, h: 4, label: "–", tone: "muted", step: 1 },
    { kind: "box", at: [35.5, 8], w: 4.5, h: 4, label: "P", step: 1 },
    { kind: "label", at: [4, 10], label: "7", labelAt: "n", step: 1 },
    { kind: "label", at: [8.5, 10], label: "6", labelAt: "n", step: 1 },
    { kind: "label", at: [13, 10], label: "5", labelAt: "n", step: 1 },
    { kind: "label", at: [17.5, 10], label: "4", labelAt: "n", step: 1 },
    { kind: "label", at: [22, 10], label: "3", labelAt: "n", step: 1 },
    { kind: "label", at: [26.5, 10], label: "2", labelAt: "n", step: 1 },
    { kind: "label", at: [31, 10], label: "1", labelAt: "n", step: 1 },
    { kind: "label", at: [35.5, 10], label: "0", labelAt: "n", step: 1 },
    { kind: "segment", from: [2.25, 5.3], to: [10.25, 5.3], tone: "good", step: 2 },
    { kind: "label", at: [6.25, 5.3], label: "carries", labelAt: "s", tone: "good", step: 2 },
    { kind: "label", at: [13, 5.3], label: "user", labelAt: "s", tone: "muted", step: 3 },
    { kind: "label", at: [31, 5.3], label: "user", labelAt: "s", tone: "muted", step: 3 },
    { kind: "segment", from: [15.75, 5.3], to: [23.75, 5.3], tone: "accent", step: 4 },
    { kind: "label", at: [19.75, 5.3], label: "bank select", labelAt: "s", step: 4 },
    { kind: "segment", from: [26.5, 6], to: [26.5, 2.6], tone: "bad", step: 5 },
    { kind: "label", at: [26.5, 2.6], label: "overflow", labelAt: "s", tone: "bad", step: 5 },
    { kind: "label", at: [35.5, 5.3], label: "parity", labelAt: "s", tone: "good", step: 6 },
  ],
};

/** The 8051's internal RAM map: the four register banks, the bit-addressable bytes and the scratch pad, with the SFRs above. */
const ramFigure: Figure = {
  alt: "The 8051's internal RAM drawn as a column of blocks, low addresses at the bottom. Banks 0 to 3 of R0 to R7 fill 00H to 1FH, 8 bytes each; the bit-addressable area fills 20H to 2FH; the scratch pad fills 30H to 7FH. Above it, apart, addresses 80H to FFH hold the special function registers, not RAM.",
  axes: "none",
  view: { x: [0, 40], y: [1, 37.5] },
  elements: [
    { kind: "box", at: [22, 15.5], w: 20, h: 27, tone: "muted", step: 1 },
    { kind: "label", at: [22, 29], label: "On-chip RAM: 128 bytes", labelAt: "n", step: 1 },
    { kind: "box", at: [22, 3.75], w: 20, h: 3.5, label: "Bank 0 (R0–R7)", step: 2 },
    { kind: "box", at: [22, 7.25], w: 20, h: 3.5, label: "Bank 1 (R0–R7)", step: 2 },
    { kind: "box", at: [22, 10.75], w: 20, h: 3.5, label: "Bank 2 (R0–R7)", step: 2 },
    { kind: "box", at: [22, 14.25], w: 20, h: 3.5, label: "Bank 3 (R0–R7)", step: 2 },
    { kind: "label", at: [11, 3.75], label: "00H–07H", labelAt: "w", step: 3 },
    { kind: "label", at: [11, 7.25], label: "08H–0FH", labelAt: "w", step: 3 },
    { kind: "label", at: [11, 10.75], label: "10H–17H", labelAt: "w", step: 3 },
    { kind: "label", at: [11, 14.25], label: "18H–1FH", labelAt: "w", step: 3 },
    { kind: "box", at: [22, 18.5], w: 20, h: 5, label: "Bit-addressable", tone: "good", step: 4 },
    { kind: "label", at: [11, 18.5], label: "20H–2FH", labelAt: "w", step: 4 },
    { kind: "box", at: [22, 25], w: 20, h: 8, label: "Scratch pad", tone: "good", step: 5 },
    { kind: "label", at: [11, 25], label: "30H–7FH", labelAt: "w", step: 5 },
    { kind: "box", at: [22, 34.5], w: 20, h: 4, label: "SFRs, not RAM", tone: "muted", step: 6 },
    { kind: "label", at: [11, 34.5], label: "80H–FFH", labelAt: "w", step: 6 },
  ],
};

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`The 8051 has four sets of eight registers, and every set is called R0 to R7. When a program uses R5, how does the chip know which of the four R5s is meant?`,
    reveal: t`Two bits of its program status word, RS1 and RS0, pick the register bank in use. With RS1 = 1 and RS0 = 1, bank 3 is in use, and R5 is the RAM byte at address 1DH.`,
  },
  explanation: {
    intuition: [
      t`The 8051 is an 8-bit microcontroller: it works on data 8 bits at a time.`,
      t`Its one chip holds a small memory for the program (ROM) and a smaller one for data (RAM).`,
      t`Four ports of 8 pins each let it read switches and drive lights and motors.`,
      t`Two timers measure time, and a serial port talks to other devices one bit at a time.`,
      t`A few registers, such as A, B and R0 to R7, hold the bytes being worked on.`,
      t`One register, the PSW, holds **flags**: single bits that record facts about the last result.`,
    ],
    formal: [
      {
        title: "The 8051's features",
        points: [
          t`The 8051 is an **8-bit** microcontroller: its CPU, its ALU (arithmetic logic unit) and its data bus handle 8 bits at once.`,
          t`On the chip are 4 KB of ROM for the program and 128 bytes of RAM for data.`,
          t`Its **32 I/O lines** form four 8-bit ports, P0 to P3; each line can be an input or an output.`,
          t`It has two 16-bit **timers/counters**, Timer 0 and Timer 1, and a **full-duplex** serial port, which sends and receives at once.`,
          t`An **interrupt** makes the CPU pause to serve an event; the 8051 has five sources (some books count six, adding reset).`,
          t`It can address 64 KB of external program memory and 64 KB of external data memory, and usually comes in a 40-pin DIP.`,
        ],
      },
      {
        title: "The block diagram",
        points: [
          t`The **CPU** is at the centre; the internal bus joins it to every other block on the chip.`,
          t`The **oscillator** (OSC), with a crystal on pins XTAL1 and XTAL2, makes the clock that paces the CPU.`,
          t`On-chip **ROM** (4 KB) holds the program code; on-chip **RAM** (128 bytes) holds data and the stack.`,
          t`**Timer 0** and **Timer 1** count pulses; **interrupt control** takes the five interrupt signals, two of them from outside pins.`,
          t`The **serial port** sends data out on its TXD pin and takes data in on its RXD pin.`,
          t`The **I/O ports** link the chip to the outside; **bus control** lets P0 and P2 carry external memory's address and data.`,
        ],
        figure: blockFigure,
      },
      {
        title: "The family's sizes compared",
        points: [
          t`**8051:** 4 KB of on-chip ROM, 128 bytes of RAM and two timers.`,
          t`**8052:** 8 KB of on-chip ROM, 256 bytes of RAM and three timers.`,
          t`**8031:** no on-chip ROM, so its program sits in an external ROM; 128 bytes of RAM and two timers.`,
          t`**8751:** 4 KB of on-chip UV-EPROM in place of ROM; 128 bytes of RAM and two timers.`,
          t`All four have 32 I/O lines (an external-ROM 8031 gives P0 and P2 to the memory bus), one serial port and the same instruction set.`,
        ],
      },
      {
        title: "The registers",
        points: [
          t`**A**, the accumulator, is an 8-bit register that holds an operand and the result of most arithmetic and logic.`,
          t`**B** is an 8-bit register that works with A to multiply and divide.`,
          t`**R0 to R7** are eight 8-bit registers; the RAM holds four sets of them, called **register banks**.`,
          t`**DPTR**, the data pointer, is 16 bits, made of DPH (high byte) and DPL (low byte); it holds a memory address.`,
          t`**PC**, the program counter, is 16 bits; it holds the next instruction's address and is 0000H after reset.`,
          t`**SP**, the stack pointer, is only 8 bits; it holds 07H after reset, so the stack starts at 08H.`,
        ],
      },
      {
        title: "The PSW's flags",
        points: [
          t`The **PSW** (program status word) is 8 bits: CY, AC, F0, RS1, RS0, OV, a free bit and P, from PSW.7 to PSW.0.`,
          t`**CY** (PSW.7), the carry flag, is set by a carry from bit 7 or a borrow; **AC** (PSW.6) by a carry from bit 3.`,
          t`**F0** (PSW.5) and the free bit PSW.1 are flags the programmer may use as needed.`,
          t`**RS1** (PSW.4) and **RS0** (PSW.3) pick the register bank as a 2-bit number, RS1 the high bit: 10 is bank 2.`,
          t`**OV** (PSW.2), the overflow flag, is set when a signed result falls outside −128 to +127, so it cannot fit in 8 bits.`,
          t`**P** (PSW.0), the parity flag, is 1 when A holds an odd number of 1s, and 0 when the number is even.`,
        ],
        figure: pswFigure,
      },
      {
        title: "The internal RAM map",
        points: [
          t`The 128 bytes of on-chip RAM have addresses 00H to 7FH, split into three areas.`,
          t`**00H to 1FH** (32 bytes) holds the four register banks, 8 bytes each, one byte for each of R0 to R7.`,
          t`Bank 0 is 00H to 07H, bank 1 is 08H to 0FH, bank 2 is 10H to 17H and bank 3 is 18H to 1FH.`,
          t`**20H to 2FH** (16 bytes) is **bit-addressable**: each of its 128 bits can be set or cleared on its own.`,
          t`**30H to 7FH** (80 bytes) is the **scratch pad**, general storage for the program's data.`,
          t`Addresses 80H to FFH are not RAM on the 8051: they hold the **special function registers**, such as A, B, PSW and SP.`,
        ],
        figure: ramFigure,
      },
    ],
    worked: {
      prompt: t`State six features of the 8051, and show how the 8052, 8031 and 8751 differ from it in on-chip memory.`,
      steps: [
        t`**CPU:** an 8-bit CPU with an 8-bit accumulator and ALU, so the 8051 is an 8-bit microcontroller.`,
        t`**Memory:** 4 KB of on-chip ROM and 128 bytes of on-chip RAM, with room for 64 KB each of external program and data memory.`,
        t`**I/O:** 32 I/O lines as four 8-bit ports, P0 to P3, and one full-duplex serial port.`,
        t`**Timing and events:** two 16-bit timers/counters and five interrupt sources (six if reset is counted).`,
        t`**The family:** $$\begin{array}{l|l|l} \text{Chip} & \text{ROM} & \text{RAM} \\ \hline 8051 & 4\text{ KB} & 128\text{ B} \\ 8052 & 8\text{ KB} & 256\text{ B} \\ 8031 & \text{none} & 128\text{ B} \\ 8751 & 4\text{ KB EPROM} & 128\text{ B} \end{array}$$`,
      ],
      answer: t`An 8-bit CPU, 4 KB of ROM, 128 bytes of RAM, four 8-bit ports, two 16-bit timers and a full-duplex serial port. The 8052 doubles the ROM and RAM, the 8031 has no ROM, and the 8751 has UV-EPROM.`,
    },
    visualSpec: t`Set RS1 and RS0 with two switches and watch the highlighted register bank slide through 00H to 1FH in the RAM map, with R0 to R7's addresses relabelled.`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Swaps the on-chip memory sizes: thinks the 8051 has 4 KB of RAM and 128 bytes of ROM.",
      remediation: "The 8051 has 4 KB of on-chip ROM for its program and only 128 bytes of on-chip RAM for data. The program memory is the bigger of the two.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M2",
      mistake: "Thinks the 8051 is a 16-bit chip, with a 16-bit A, because its PC, DPTR and timers are 16 bits wide.",
      remediation: "The 8051 is an 8-bit microcontroller: its CPU, A and B work on 8 bits. The PC and DPTR are 16 bits, to hold addresses, and each timer counts in 16 bits (two 8-bit halves).",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M3",
      mistake: "Gives the 8052's sizes to the 8051: 8 KB of ROM, 256 bytes of RAM and three timers.",
      remediation: "The 8051 has 4 KB of ROM, 128 bytes of RAM (00H to 7FH) and two timers. The 8052 is the bigger member, with 8 KB, 256 bytes and three timers.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M4",
      mistake: "Takes the 64 KB the 8051 can address outside the chip for the memory on the chip.",
      remediation: "64 KB is the external memory the 8051 can reach with its 16-bit addresses. On the chip itself it has 4 KB of ROM and 128 bytes of RAM.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M5",
      mistake: "Reads the bank-select bits the wrong way round, taking RS0 as the high bit of the bank number.",
      remediation: "RS1 (PSW.4) is the high bit and RS0 (PSW.3) the low bit. RS1 = 0 with RS0 = 1 is 01, bank 1; RS1 = 1 with RS0 = 0 is 10, bank 2.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M6",
      mistake: "Thinks R0 to R7 are always the bytes 00H to 07H, whatever RS1 and RS0 say.",
      remediation: "00H to 07H is bank 0 only. RS1 and RS0 pick one of four banks, so R0 can be 00H, 08H, 10H or 18H, and all of 00H to 1FH holds registers.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M7",
      mistake: "Swaps the RAM's upper areas: takes 20H to 2FH for the scratch pad and 30H to 7FH for the bit-addressable area.",
      remediation: "20H to 2FH (16 bytes) is the bit-addressable area; 30H to 7FH (80 bytes) is the scratch pad for general data.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M8",
      mistake: "Reverses the parity rule: thinks P is 1 when A holds an even number of 1s.",
      remediation: "P is 1 when A holds an odd number of 1s and 0 when it holds an even number. Count the 1s in A's binary form.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M9",
      mistake: "Mixes up the two carry flags: puts the auxiliary carry (from bit 3) in CY's place, PSW.7.",
      remediation: "CY (PSW.7) is the carry out of bit 7. AC (PSW.6) is the auxiliary carry, from bit 3 into bit 4.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M10",
      mistake: "Carries the 8085's registers over to the 8051: thinks the 8051's SP is 16 bits wide.",
      remediation: "The 8085's stack pointer is 16 bits, but the 8051's SP is 8 bits: its stack lives in the on-chip RAM, starting at 08H after reset.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M11",
      mistake: "Adds a bank's base address and the register number in decimal, then writes an H after the result (08H + 5 written as 13H).",
      remediation: "Addresses are in hexadecimal: 08H + 5 = 0DH, since 8 + 5 = 13 and 13 is D in hex. Convert before writing the H.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/8051-microcontroller/2026 March 3a7c1350" },
      stem: t`Which one of the following is NOT a feature of the 8051 microcontroller?`,
      verify: { kind: "value", inputs: {}, params: { q: "not_feature" } },
      options: [
        { key: "A", text: t`An 8-bit CPU, with an 8-bit accumulator`, correct: false, misconceptionId: "C02-M2", value: "cpu_8bit" },
        { key: "B", text: t`4 KB of on-chip RAM`, correct: true, value: "ram_4kb" },
        { key: "C", text: t`Two 16-bit timers/counters`, correct: false, misconceptionId: "C02-M3", value: "two_16bit_timers" },
        { key: "D", text: t`4 KB of on-chip ROM`, correct: false, misconceptionId: "C02-M1", value: "rom_4kb" },
      ],
      solution: {
        steps: [
          t`The 8051 has 4 KB of on-chip ROM but only 128 bytes of on-chip RAM, so 4 KB of RAM is not a feature.`,
          t`It is an 8-bit microcontroller: its CPU and accumulator work on 8 bits at a time.`,
          t`It has two 16-bit timers/counters; a third timer belongs to the 8052.`,
        ],
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/8051-microcontroller/2023 March 067a7e24" },
      stem: t`How much on-chip ROM does the 8051 have?`,
      verify: { kind: "value", inputs: {}, params: { q: "rom_size" } },
      options: [
        { key: "A", text: t`8 KB`, correct: false, misconceptionId: "C02-M3", value: "rom_is_8kb" },
        { key: "B", text: t`128 bytes`, correct: false, misconceptionId: "C02-M1", value: "rom_is_128b" },
        { key: "C", text: t`64 KB`, correct: false, misconceptionId: "C02-M4", value: "rom_is_64kb" },
        { key: "D", text: t`4 KB`, correct: true, value: "rom_is_4kb" },
      ],
      solution: {
        steps: [
          t`The 8051 has 4 KB of on-chip ROM for its program.`,
          t`128 bytes is the size of its on-chip RAM, and 8 KB is the 8052's ROM.`,
          t`64 KB is how much external program memory it can address, not what is on the chip.`,
        ],
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "authored" },
      stem: t`The PSW of an 8051 holds 08H. Which internal RAM address does register R5 refer to?`,
      verify: { kind: "value", inputs: {}, params: { q: "r5_address" } },
      options: [
        { key: "A", text: t`0DH`, correct: true, value: "x0dh" },
        { key: "B", text: t`15H`, correct: false, misconceptionId: "C02-M5", value: "x15h" },
        { key: "C", text: t`13H`, correct: false, misconceptionId: "C02-M11", value: "x13h" },
        { key: "D", text: t`05H`, correct: false, misconceptionId: "C02-M6", value: "x05h" },
      ],
      solution: {
        steps: [
          t`08H is 0000 1000 in binary, so PSW.3 (RS0) is 1 and PSW.4 (RS1) is 0.`,
          t`RS1 RS0 = 01 selects bank 1, the addresses 08H to 0FH, with R0 at 08H.`,
          t`R5 is 5 bytes further on: 08H + 5 = 0DH, since 8 + 5 = 13, which is D in hex.`,
        ],
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "authored" },
      stem: t`After an instruction, A holds 07H, AC = 1, CY = 0, OV = 0, F0 = 0 and PSW.1 = 0, and bank 1 is in use. What byte does the PSW hold?`,
      verify: { kind: "value", inputs: {}, params: { q: "psw_byte" } },
      options: [
        { key: "A", text: t`48H`, correct: false, misconceptionId: "C02-M8", value: "x48h" },
        { key: "B", text: t`51H`, correct: false, misconceptionId: "C02-M5", value: "x51h" },
        { key: "C", text: t`49H`, correct: true, value: "x49h" },
        { key: "D", text: t`89H`, correct: false, misconceptionId: "C02-M9", value: "x89h" },
      ],
      solution: {
        steps: [
          t`07H is 0000 0111: three 1s, an odd number, so P (PSW.0) = 1, worth 01H.`,
          t`AC is PSW.6, worth 40H; bank 1 means RS1 = 0 and RS0 (PSW.3) = 1, worth 08H.`,
          t`So the PSW holds 40H + 08H + 01H = 49H, which is 0100 1001 in binary.`,
        ],
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "authored" },
      stem: t`Which range of the 8051's internal RAM is the scratch pad, with no register bank and no bit-addressable byte in it?`,
      verify: { kind: "value", inputs: {}, params: { q: "scratch_pad" } },
      options: [
        { key: "A", text: t`20H to 2FH`, correct: false, misconceptionId: "C02-M7", value: "ram_20h_2fh" },
        { key: "B", text: t`30H to 7FH`, correct: true, value: "ram_30h_7fh" },
        { key: "C", text: t`08H to 1FH`, correct: false, misconceptionId: "C02-M6", value: "ram_08h_1fh" },
        { key: "D", text: t`30H to FFH`, correct: false, misconceptionId: "C02-M3", value: "ram_30h_ffh" },
      ],
      solution: {
        steps: [
          t`00H to 1FH holds all four register banks, not just bank 0's 00H to 07H.`,
          t`20H to 2FH is the bit-addressable area.`,
          t`The rest of the 128 bytes, 30H to 7FH, is the scratch pad; above 7FH the 8051 has the special function registers, not RAM.`,
        ],
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about the 8051's registers is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "registers" } },
      options: [
        { key: "A", text: t`SP is 16 bits wide, like the 8085's stack pointer`, correct: false, misconceptionId: "C02-M10", value: "sp_16bit" },
        { key: "B", text: t`A is 16 bits wide, like the PC and the DPTR`, correct: false, misconceptionId: "C02-M2", value: "a_16bit" },
        { key: "C", text: t`R0 to R7 are always the RAM bytes 00H to 07H`, correct: false, misconceptionId: "C02-M6", value: "r0_r7_fixed" },
        { key: "D", text: t`DPTR is 16 bits wide, made of DPH and DPL`, correct: true, value: "dptr_16bit" },
      ],
      solution: {
        steps: [
          t`DPTR, the data pointer, is 16 bits: DPH is its high byte and DPL its low byte. This statement is correct.`,
          t`A, B and SP are 8-bit registers; of the registers named here, only the PC and DPTR are 16 bits. The 8085's SP is 16 bits, the 8051's is not.`,
          t`R0 to R7 sit in whichever bank RS1 and RS0 select, anywhere from 00H to 1FH.`,
        ],
      },
    },
  ],
};
