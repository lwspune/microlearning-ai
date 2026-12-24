import type { Concept, Figure } from "../../../types.ts";

const t = String.raw;

/** A microcontroller: one chip outline holding the CPU, ROM, RAM, I/O ports, timers and serial port, joined by an internal bus. */
const chipFigure: Figure = {
  alt: "A microcontroller drawn as one large chip outline. Inside it are six blocks joined by an internal bus: the CPU, ROM and RAM in the top row, and the I/O ports, timers and serial port in the bottom row. No separate memory or port chips are needed outside it.",
  axes: "none",
  view: { x: [0, 40], y: [2.5, 25.5] },
  elements: [
    { kind: "box", at: [20, 13.25], w: 38, h: 17.5, tone: "muted", step: 1 },
    { kind: "label", at: [20, 22], label: "One chip: the microcontroller", labelAt: "n", step: 1 },
    { kind: "segment", from: [3, 13], to: [37, 13], tone: "muted", step: 1 },
    { kind: "box", at: [8, 17.5], w: 11, h: 5, label: "CPU", step: 2 },
    { kind: "segment", from: [8, 15], to: [8, 13], tone: "muted", step: 2 },
    { kind: "box", at: [20, 17.5], w: 11, h: 5, label: "ROM", step: 3 },
    { kind: "segment", from: [20, 15], to: [20, 13], tone: "muted", step: 3 },
    { kind: "box", at: [32, 17.5], w: 11, h: 5, label: "RAM", step: 4 },
    { kind: "segment", from: [32, 15], to: [32, 13], tone: "muted", step: 4 },
    { kind: "box", at: [8, 8.5], w: 11, h: 5, label: "I/O ports", step: 5 },
    { kind: "segment", from: [8, 11], to: [8, 13], tone: "muted", step: 5 },
    { kind: "box", at: [20, 8.5], w: 11, h: 5, label: "Timers", step: 6 },
    { kind: "segment", from: [20, 11], to: [20, 13], tone: "muted", step: 6 },
    { kind: "box", at: [32, 8.5], w: 11, h: 5, label: "Serial port", step: 6 },
    { kind: "segment", from: [32, 11], to: [32, 13], tone: "muted", step: 6 },
  ],
};

/** A microprocessor system: the CPU chip (8085) with separate ROM, RAM, I/O (8255) and timer (8253) chips, all joined by the buses. */
const systemFigure: Figure = {
  alt: "A microprocessor system drawn as five separate chips. The CPU chip, an 8085, sits in the middle of the top row between a ROM chip and a RAM chip. Below, an I/O chip (8255) and a timer chip (8253) sit side by side. A line for the buses runs across the middle, and every chip is wired to it.",
  axes: "none",
  view: { x: [0, 40], y: [5, 28] },
  elements: [
    { kind: "box", at: [20, 23], w: 12, h: 5, label: "CPU (8085)", step: 1 },
    { kind: "box", at: [6, 23], w: 9, h: 5, label: "ROM", step: 2 },
    { kind: "box", at: [34, 23], w: 9, h: 5, label: "RAM", step: 2 },
    { kind: "box", at: [12, 10], w: 12, h: 5, label: "I/O (8255)", step: 3 },
    { kind: "box", at: [28, 10], w: 12, h: 5, label: "Timer (8253)", step: 3 },
    { kind: "segment", from: [3, 16.5], to: [37, 16.5], step: 4 },
    { kind: "label", at: [20, 16.5], label: "Buses", labelAt: "s", step: 4 },
    { kind: "segment", from: [6, 20.5], to: [6, 16.5], step: 4 },
    { kind: "segment", from: [20, 20.5], to: [20, 16.5], step: 4 },
    { kind: "segment", from: [34, 20.5], to: [34, 16.5], step: 4 },
    { kind: "segment", from: [12, 12.5], to: [12, 16.5], step: 4 },
    { kind: "segment", from: [28, 12.5], to: [28, 16.5], step: 4 },
  ],
};

/** A washing machine as an embedded system: its buttons and water sensor feed the microcontroller, which drives the motor, the water valve and the display. */
const embeddedFigure: Figure = {
  alt: "A washing machine as an embedded system. In the middle is its microcontroller. Arrows from the buttons and the water sensor, at the top, point into it; arrows from it point down to the motor, the water valve and the display.",
  axes: "none",
  view: { x: [0, 40], y: [3, 31] },
  elements: [
    { kind: "box", at: [20, 17], w: 16, h: 5, label: "Microcontroller", step: 1 },
    { kind: "box", at: [10, 28], w: 12, h: 4, label: "Buttons", tone: "good", step: 3 },
    { kind: "box", at: [30, 28], w: 13, h: 4, label: "Water sensor", tone: "good", step: 3 },
    { kind: "vector", from: [10, 26], to: [16, 19.5], step: 3 },
    { kind: "vector", from: [30, 26], to: [24, 19.5], step: 3 },
    { kind: "box", at: [7, 6], w: 10, h: 4, label: "Motor", tone: "bad", step: 4 },
    { kind: "box", at: [20, 6], w: 12, h: 4, label: "Water valve", tone: "bad", step: 4 },
    { kind: "box", at: [33, 6], w: 10, h: 4, label: "Display", tone: "bad", step: 4 },
    { kind: "vector", from: [16, 14.5], to: [8, 8], step: 4 },
    { kind: "vector", from: [20, 14.5], to: [20, 8], step: 4 },
    { kind: "vector", from: [24, 14.5], to: [32, 8], step: 4 },
  ],
};

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`You press 30 seconds and Start on a microwave oven. It counts down, switches off and beeps, yet it has no monitor, keyboard or mouse like a PC's. What inside the oven does the counting and the switching?`,
    reveal: t`A microcontroller: a tiny computer on one chip, with a processor, memory, a timer and ports that read the keypad and switch the oven on and off. It is programmed for this one job, which makes the oven an embedded system.`,
  },
  explanation: {
    intuition: [
      t`Every computer needs a processor, memory for its program and data, and ports to the outside world.`,
      t`A **microprocessor** is a processor alone on a chip: memory and ports must be added as other chips.`,
      t`A **microcontroller** puts a processor, memory, ports and timers together on one chip.`,
      t`A microcontroller is usually built to do one fixed job, such as running a washing machine.`,
      t`A device with such a computer hidden inside, doing one job, is an **embedded system**.`,
      t`The 8051 is the microcontroller the HSC syllabus studies.`,
    ],
    formal: [
      {
        title: "What a microcontroller holds",
        points: [
          t`A **microcontroller** is one chip holding a CPU, RAM, ROM, I/O ports, timers and usually a serial port; the 8031 lacks ROM.`,
          t`The **CPU** (central processing unit) fetches the program's instructions one by one and carries them out.`,
          t`**ROM** (read-only memory) holds the program, and keeps it when the power is switched off.`,
          t`**RAM** (random access memory) holds the data the program works on, and loses it at switch-off.`,
          t`**I/O ports** are pins that read switches and sensors, and drive lights, motors and displays.`,
          t`A **timer** counts pulses to measure time; a **serial port** sends and receives data one bit at a time.`,
        ],
        figure: chipFigure,
      },
      {
        title: "A microprocessor system",
        points: [
          t`A **microprocessor**, such as Intel's 8085, is a CPU on a chip, with no RAM, ROM or I/O ports of its own.`,
          t`So memory is added as separate chips: a ROM chip for the program and a RAM chip for data.`,
          t`Ports and a timer come as more chips, such as the 8255 for I/O ports and the 8253 timer.`,
          t`A **bus** is a set of shared wires; the address, data and control buses join every chip to the CPU.`,
          t`A microcontroller has all of these on its one chip, so its circuit board needs far fewer chips.`,
        ],
        figure: systemFigure,
      },
      {
        title: "Microprocessor versus microcontroller",
        points: [
          t`**Purpose:** a microprocessor is general purpose, running any program, as in a PC; a microcontroller is dedicated to one job.`,
          t`**Memory and peripherals** (ports, timers, serial port): outside chips for a microprocessor, on the same chip for a microcontroller.`,
          t`**Flexibility:** a microprocessor's designer fits as much RAM, ROM and ports as the task needs (within its address range); a microcontroller's on-chip amounts are fixed.`,
          t`**Cost and size:** one chip in place of several makes a microcontroller system cheaper and smaller.`,
          t`**Power:** a microcontroller system usually uses less power, so it suits battery-run devices.`,
          t`**Processing power:** a microprocessor is usually the faster and more powerful, for heavy work such as a PC's.`,
        ],
      },
      {
        title: "Embedded systems",
        points: [
          t`An **embedded system** is a device with a computer inside, usually a microcontroller, programmed to do one task.`,
          t`Its one program is stored in ROM and runs from switch-on; the user does not load other programs, as on a PC.`,
          t`A washing machine's microcontroller reads its buttons and its water sensor.`,
          t`It then runs the motor and the water valve, and shows the time left on a display.`,
          t`A microwave oven reads its keypad and times the cooking; a TV remote sends a coded signal for each key.`,
          t`A PC is not embedded, as it runs any program, but its keyboard and printer each hold a microcontroller.`,
        ],
        figure: embeddedFigure,
      },
      {
        title: "Choosing a microcontroller",
        points: [
          t`A designer picks the microcontroller that meets the task's needs at the lowest cost, not the biggest one.`,
          t`**Speed:** the highest clock speed the chip supports must be enough for the task.`,
          t`**Packaging:** the chip's case and pin count, such as a 40-pin **DIP** (dual in-line package), must suit the board.`,
          t`**Power consumption** matters most in products that run on batteries.`,
          t`**On-chip RAM and ROM**, the number of **I/O pins** and timers, and the **cost per unit** must suit the task.`,
          t`**Development tools** (assembler, compiler, debugger) must be at hand, and the chip easy to buy from reliable makers.`,
        ],
      },
      {
        title: "The 8051 family",
        points: [
          t`Intel brought out the 8051 in 1981 (some sources say 1980); it is the original member of the **8051 family**.`,
          t`All members share the 8051's instruction set, so an 8051 program runs on any of them that has the ports and memory it uses.`,
          t`The **8052** is a bigger 8051, with more on-chip ROM and RAM and a third timer.`,
          t`The **8031** has no on-chip ROM: its program sits in an external ROM chip.`,
          t`The **8751** keeps its program in on-chip **UV-EPROM**, which ultraviolet light erases so it can be programmed again.`,
          t`Other companies make members too, some with **flash** memory, which is erased electrically.`,
        ],
      },
    ],
    worked: {
      prompt: t`A digital thermometer reads a temperature sensor, shows the reading on a small display and must run for a year on a coin cell. Should its designer use a microprocessor system or a microcontroller, and what matters most in choosing the chip?`,
      steps: [
        t`The thermometer does one fixed job, so it is an embedded system: it needs a dedicated chip, not a general-purpose one.`,
        t`It needs a CPU, ROM for its program, RAM for the readings and I/O pins for the sensor and display.`,
        t`A microcontroller holds all of these on one chip, so the thermometer stays small and cheap.`,
        t`A coin cell must last a year, so low power consumption matters most; a slow clock speed is plenty for one reading at a time.`,
        t`It will be made in large numbers, so the cost per unit matters too: pick the cheapest chip with just enough pins and memory.`,
      ],
      answer: t`A microcontroller, chosen for low power and low cost, with just enough I/O pins and on-chip memory for the sensor and display; speed hardly matters.`,
    },
    visualSpec: t`Drag the RAM, ROM, I/O and timer blocks either onto the CPU's chip to make a microcontroller, or out onto the board as separate chips wired by buses, and watch the chip count, cost and power change.`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Swaps the two chips' make-up: thinks a microcontroller is a bare CPU whose RAM, ROM and ports are separate chips, and that a microprocessor holds them on its own chip.",
      remediation: "A microcontroller has its CPU, RAM, ROM, I/O ports and timers on one chip. A microprocessor such as the 8085 is a CPU alone; its memory and ports are separate chips on the buses.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M2",
      mistake: "Swaps the two chips' purpose: thinks a microcontroller is the general-purpose processor of a PC, and a microprocessor is the chip built for one dedicated job.",
      remediation: "A microprocessor is general purpose: it runs any program, as in a PC. A microcontroller is dedicated: it runs one fixed program in a device such as a washing machine.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M3",
      mistake: "Thinks that packing more onto one chip makes a microcontroller system costlier, bigger or more power-hungry than a microprocessor system.",
      remediation: "One chip in place of several makes a microcontroller system cheaper and smaller, and it usually uses less power. That is why it suits mass-made, battery-run devices.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M4",
      mistake: "Thinks any device with a processor inside, a desktop PC included, is an embedded system.",
      remediation: "An embedded system does one task with one fixed program, like a washing machine. A PC runs any program the user loads, so it is not embedded, though its keyboard and printer are.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M5",
      mistake: "Thinks the best microcontroller is always the fastest one with the most memory, whatever its price or power use.",
      remediation: "A designer picks the chip that just meets the task's needs: enough speed, pins and memory, at the lowest cost per unit and power use. Extra speed and memory only add cost.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M6",
      mistake: "Mixes up the 8051 family members: takes the 8751, whose UV-EPROM can be erased, for the member with no on-chip ROM.",
      remediation: "The 8031 is the member with no on-chip ROM; its program sits in an external ROM chip. The 8751 has its program memory on the chip, as UV-EPROM that can be erased and programmed again.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M7",
      mistake: "Thinks the 8085 is a microcontroller of the 8051 family, as both are Intel 8-bit chips with similar numbers.",
      remediation: "The 8085 is a microprocessor, with no on-chip memory or ports. The 8051 family (8051, 8052, 8031, 8751) are microcontrollers.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M8",
      mistake: "Swaps the roles of RAM and ROM: thinks the program is kept in RAM and the working data in ROM.",
      remediation: "ROM holds the program and keeps it when the power is off. RAM holds the changing data the program works on, and loses it at switch-off.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M9",
      mistake: "Thinks only big, costly machines such as cars and robots have a computer inside, not small things like a remote or a toy.",
      remediation: "Microcontrollers are cheap and tiny, so they sit in small everyday things too: TV remotes, toys, calculators, washing machines and microwave ovens.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/8051-microcontroller/2026 March d350ab67" },
      stem: t`Which one of the following statements about a microcontroller is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "define" } },
      options: [
        { key: "A", text: t`It is a CPU alone, so its RAM, ROM and ports are separate chips`, correct: false, misconceptionId: "C01-M1", value: "cpu_alone_external" },
        { key: "B", text: t`It holds a CPU, RAM, ROM, I/O ports and timers on one chip`, correct: true, value: "on_one_chip" },
        { key: "C", text: t`It is the general-purpose processor at the heart of a desktop PC`, correct: false, misconceptionId: "C01-M2", value: "pc_general_purpose" },
        { key: "D", text: t`It uses more power than a microprocessor system, as one chip does all`, correct: false, misconceptionId: "C01-M3", value: "more_power" },
      ],
      solution: {
        steps: [
          t`A microcontroller is one chip holding a CPU, RAM, ROM, I/O ports, timers and a serial port: correct.`,
          t`A bare CPU that needs separate memory and port chips is a microprocessor, the general-purpose kind found in a PC.`,
          t`With everything on one chip, a microcontroller system usually uses less power, not more.`,
        ],
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "authored" },
      stem: t`Which one of the following is an advantage of a microprocessor-based system over a microcontroller?`,
      verify: { kind: "value", inputs: {  }, params: { q: "mp_advantage" } },
      options: [
        { key: "A", text: t`It needs fewer chips, as its CPU holds the memory on board`, correct: false, misconceptionId: "C01-M1", value: "fewer_chips_onboard" },
        { key: "B", text: t`It is cheaper and smaller, as each job has a chip of its own`, correct: false, misconceptionId: "C01-M3", value: "cheaper_smaller" },
        { key: "C", text: t`It suits one fixed job better, such as running a washing machine`, correct: false, misconceptionId: "C01-M2", value: "suits_one_job" },
        { key: "D", text: t`Its designer can fit as much RAM, ROM and I/O as the task needs`, correct: true, value: "choose_any_amount" },
      ],
      solution: {
        steps: [
          t`A microprocessor's memory and ports are separate chips, so the designer can fit as much RAM, ROM and as many ports as the task needs: correct.`,
          t`Those extra chips make the system bigger and costlier, and its CPU holds no memory, so it needs more chips, not fewer.`,
          t`A fixed job such as a washing machine suits a microcontroller, which is built for dedicated tasks.`,
        ],
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about embedded systems is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "embedded" } },
      options: [
        { key: "A", text: t`A washing machine's microcontroller runs one fixed program, kept in ROM`, correct: true, value: "fixed_program_rom" },
        { key: "B", text: t`A desktop PC is an embedded system, as it has a processor inside`, correct: false, misconceptionId: "C01-M4", value: "pc_embedded" },
        { key: "C", text: t`A washing machine's microcontroller keeps its program in RAM, its data in ROM`, correct: false, misconceptionId: "C01-M8", value: "program_in_ram" },
        { key: "D", text: t`Only big machines, such as cars and factory robots, contain a microcontroller`, correct: false, misconceptionId: "C01-M9", value: "only_big_machines" },
      ],
      solution: {
        steps: [
          t`An embedded system does one task: its single program sits in ROM, which keeps it at switch-off, and RAM holds the changing data. So the washing machine statement is correct.`,
          t`A PC runs any program the user loads, so it is general purpose, not embedded.`,
          t`Microcontrollers are cheap and tiny, so small things such as remotes and toys hold them too.`,
        ],
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "authored" },
      stem: t`A company will make a million battery-powered toy cars, each needing a few I/O pins and a little memory. Which chip should it choose?`,
      verify: { kind: "value", inputs: {  }, params: { q: "choose" } },
      options: [
        { key: "A", text: t`The fastest microcontroller with the most RAM and ROM, whatever its price`, correct: false, misconceptionId: "C01-M5", value: "fastest_most_memory" },
        { key: "B", text: t`A microprocessor with separate memory chips, as that costs less`, correct: false, misconceptionId: "C01-M3", value: "separate_chips_cheaper" },
        { key: "C", text: t`The cheapest low-power microcontroller with just enough pins and memory`, correct: true, value: "cheapest_enough" },
        { key: "D", text: t`A general-purpose processor like a PC's, so it can run any program`, correct: false, misconceptionId: "C01-M2", value: "general_purpose" },
      ],
      solution: {
        steps: [
          t`A toy car does one fixed job, so it needs a dedicated microcontroller, not a general-purpose processor or a system of separate chips, which costs more.`,
          t`It runs on batteries, so power consumption matters, and with a million made, so does the cost per unit.`,
          t`Extra speed and memory only add cost, so the cheapest low-power chip with just enough pins and memory is the right choice.`,
        ],
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/8051-microcontroller/2023 March 2f2a781b" },
      stem: t`Which one of the following has no on-chip ROM, so its program must sit in an external ROM chip, though it runs the 8051's instructions?`,
      verify: { kind: "value", inputs: {  }, params: { q: "romless" } },
      options: [
        { key: "A", text: t`8751`, correct: false, misconceptionId: "C01-M6", value: "the_8751" },
        { key: "B", text: t`8031`, correct: true, value: "the_8031" },
        { key: "C", text: t`8085`, correct: false, misconceptionId: "C01-M7", value: "the_8085" },
        { key: "D", text: t`8051`, correct: false, misconceptionId: "C01-M1", value: "the_8051" },
      ],
      solution: {
        steps: [
          t`The 8031 is the 8051-family member with no on-chip ROM; its program sits in an external ROM chip.`,
          t`The 8051 has ROM on the chip, and the 8751 has on-chip UV-EPROM that can be erased and programmed again.`,
          t`The 8085 is a microprocessor, not a member of the 8051 family, and it does not run the 8051's instructions.`,
        ],
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following is true of a microprocessor such as the 8085?`,
      verify: { kind: "value", inputs: {  }, params: { q: "mp_8085" } },
      options: [
        { key: "A", text: t`It holds its RAM, ROM and I/O ports on the chip, like the 8051`, correct: false, misconceptionId: "C01-M1", value: "all_on_chip" },
        { key: "B", text: t`It is built for one dedicated task, such as a TV remote control`, correct: false, misconceptionId: "C01-M2", value: "one_dedicated_task" },
        { key: "C", text: t`It is a member of the 8051 family, as both are Intel 8-bit chips`, correct: false, misconceptionId: "C01-M7", value: "in_8051_family" },
        { key: "D", text: t`It has no on-chip RAM or ROM, so memory chips join it on the buses`, correct: true, value: "no_onchip_memory" },
      ],
      solution: {
        steps: [
          t`The 8085 is a CPU on a chip with no RAM or ROM of its own, so memory chips are wired to it by the buses: correct.`,
          t`It is general purpose, not built for one task, and it is a microprocessor, not an 8051-family microcontroller.`,
          t`The 8051, a microcontroller, is the chip that holds its RAM, ROM and ports on the chip.`,
        ],
      },
    },
  ],
};
