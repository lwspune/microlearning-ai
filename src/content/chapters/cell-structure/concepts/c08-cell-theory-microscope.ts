import type { Concept } from "../../../types.ts";
import { BALBHARATI_XI_BIO, bookFigure, mark } from "../../../../figures/book.ts";
import { cellFromCell, cellTimeline, compoundLenses, microscopeParts, microscopeTable, schleidenSchwann } from "../figures.ts";

const t = String.raw;

export const c08: Concept = {
  id: "C08",
  status: "approved",
  hook: {
    prompt: t`The first cells ever seen were empty boxes, with nothing alive inside. Why?`,
    reveal: t`Robert Hooke (1665) was looking at a thin slice of cork. Cork cells are dead, so only their walls were left.`,
  },
  explanation: {
    intuition: [
      t`All living things are built of **cells**, the basic units of structure and function.`,
      t`Most cells are too small to see with the eye, so they were found only after the microscope.`,
      t`A **microscope** uses lenses to make a tiny object look much larger.`,
      t`The **cell theory** sums up two findings: what living things are made of, and where cells come from.`,
    ],
    figure: cellTimeline,
    formal: [
      {
        title: "Discovering the cell",
        points: [
          t`**Robert Hooke** (1665) looked at a thin slice of cork and saw tiny box-like compartments.`,
          t`He named them **cells**; they were dead, so he saw only their walls.`,
          t`**Anton van Leeuwenhoek** made his own simple, single-lens microscopes.`,
          t`He was the first to see and describe **live cells**, and he saw bacteria in scrapings from his teeth.`,
          t`**Robert Brown** discovered the **nucleus**: in 1831 by NCERT (NEET, CBSE, NDA); the MH Board book (MH Board, CET) gives 1881.`,
        ],
        figure: bookFigure({ src: "/figures/cell-structure/leeuwenhoek-microscope.webp", ratio: 1.932, book: BALBHARATI_XI_BIO, fig: "Fig. 5.1", alt: "The textbook's Leeuwenhoek microscope of the late 1600s: a small flat metal plate holding a single lens, with a screw to bring the specimen into place", marks: [mark([8.14, 4.01], 3.26, 1.96, 3)] }),
      },
      {
        title: "Schleiden and Schwann",
        points: [
          t`**Matthias Schleiden**, a botanist (1838), found that plants are made of different kinds of cells.`,
          t`**Theodor Schwann**, a zoologist (1839), found that cells have a thin outer layer, today's **plasma membrane**.`,
          t`Schwann also concluded that a **cell wall** is a unique character of plant cells.`,
          t`He proposed that the bodies of plants and animals are made of cells and products of cells.`,
          t`Together, Schleiden and Schwann formulated the **cell theory**.`,
          t`Their theory did not explain how new cells are formed.`,
        ],
        figure: schleidenSchwann,
      },
      {
        title: "Virchow and the modern theory",
        points: [
          t`**Rudolf Virchow** (1855) explained that cells divide, and new cells form from pre-existing cells.`,
          t`In Latin: **omnis cellula e cellula**, every cell from a cell.`,
          t`This gave the cell theory its final form, with two statements.`,
          t`First: all living organisms are made of cells and products of cells.`,
          t`Second: all cells arise from pre-existing cells.`,
          t`So no cell forms from non-living matter, and no old cell turns into a new one.`,
        ],
        figure: cellFromCell,
      },
      {
        title: "Lenses and magnification",
        points: [
          t`A **compound microscope** has two sets of lenses.`,
          t`The **objective** sits near the specimen and makes an enlarged image.`,
          t`The **eyepiece** sits near the eye and enlarges that image again.`,
          t`So the powers multiply: total magnification is eyepiece power times objective power.`,
          t`A $10\times$ eyepiece with a $10\times$ objective gives $100\times$.`,
        ],
        figure: compoundLenses("A compound microscope as a light path from the bottom up: specimen, objective 10×, which enlarges first and forms an enlarged image, eyepiece 10×, which enlarges again, then the eye; beside it, 10 × 10 = 100×", 10, 10, { lenses: 1, objective: 2, eyepiece: 3, total: 5 }),
      },
      {
        title: "Other parts",
        points: [
          t`The **stage** holds the slide, and **clips** keep it in place.`,
          t`A **mirror** (or a lamp) sends light up through the specimen.`,
          t`The **condenser** focuses that light, and the **diaphragm** controls how much passes.`,
          t`The **coarse adjustment** knob focuses roughly; the **fine adjustment** knob gives the sharp focus.`,
          t`The retina belongs to the eye, not the microscope: a common trick option.`,
        ],
        figure: microscopeParts,
      },
      {
        title: "Light and electron microscopes",
        points: [
          t`A **light microscope** uses light and glass lenses, magnifying 1000 times or more.`,
          t`It can show living cells.`,
          t`An **electron microscope** uses a beam of electrons, focused by magnets.`,
          t`It shows far finer detail, such as ribosomes and the layers of membranes.`,
          t`Its specimens are dead, because they must sit in a vacuum.`,
        ],
        figure: microscopeTable,
      },
    ],
    worked: {
      prompt: t`A slide is viewed with a $10\times$ eyepiece and a $100\times$ objective. What is the total magnification, and which lens enlarges the specimen first?`,
      steps: [
        t`Light from the specimen reaches the objective first, which forms an enlarged image.`,
        t`The eyepiece then enlarges that image again.`,
        t`So the powers multiply: $10 \times 100 = 1000$.`,
      ],
      answer: t`$1000\times$; the objective enlarges the specimen first.`,
      figure: compoundLenses("A compound microscope as a light path from the bottom up: specimen, objective 100×, which enlarges first and forms an enlarged image, eyepiece 10×, which enlarges again, then the eye; beside it, 10 × 100 = 1000×", 10, 100, { lenses: 0, objective: 1, eyepiece: 2, total: 3 }),
    },
    visualSpec: t`A timeline from Hooke (1665) to Virchow (1855); tapping each name shows what he saw or said.`,
  },
  misconceptions: [
    {
      id: "C08-M1",
      mistake: "Thinks Leeuwenhoek discovered the cell, mixing up first seeing live cells with first seeing and naming cells.",
      remediation: "Robert Hooke (1665) first saw and named cells, in cork. Leeuwenhoek was the first to see live cells.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M2",
      mistake: "Thinks Robert Brown discovered the cell.",
      remediation: "Robert Brown discovered the nucleus (1831 by NCERT; 1881 in the MH Board book). Robert Hooke first saw and named the cell (1665).",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M3",
      mistake: "Thinks Virchow discovered the cell.",
      remediation: "Virchow (1855) explained that new cells come from pre-existing cells. Hooke first saw and named the cell.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M4",
      mistake: "Thinks Hooke saw bacteria, since he named the cell.",
      remediation: "Hooke saw only the walls of dead cork cells. Leeuwenhoek, with his own microscopes, first saw live cells and bacteria.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M5",
      mistake: "Credits Pasteur, the germ scientist, with first seeing bacteria.",
      remediation: "Pasteur worked about two centuries later, on germs and fermentation. Leeuwenhoek first saw bacteria.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M6",
      mistake: "Thinks Robert Brown first saw bacteria.",
      remediation: "Robert Brown discovered the nucleus. Leeuwenhoek first saw bacteria, through microscopes he made himself.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M7",
      mistake: "Thinks the discoverer of the nucleus proposed the cell theory.",
      remediation: "Robert Brown discovered the nucleus. Schleiden and Schwann formulated the cell theory.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M8",
      mistake: "Confuses the cell theory with the fluid mosaic model of the membrane.",
      remediation: "Singer and Nicolson proposed the fluid mosaic model of the membrane. Schleiden and Schwann formulated the cell theory.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M9",
      mistake: "Thinks Virchow proposed the cell theory, rather than adding to it.",
      remediation: "Schleiden and Schwann formulated the cell theory. Virchow later added that cells arise from pre-existing cells.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M10",
      mistake: "Believes cells can form from non-living matter (spontaneous generation).",
      remediation: "No cell forms from non-living matter: every cell arises from a pre-existing cell.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M11",
      mistake: "Thinks old, worn-out cells renew themselves into new cells.",
      remediation: "New cells form when a pre-existing cell divides, not when an old cell renews itself.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M12",
      mistake: "Thinks fermentation makes new cells.",
      remediation: "Fermentation breaks down sugars for energy; it builds no cells. New cells come from pre-existing cells dividing.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M13",
      mistake: "Gives the cell-wall finding to Schleiden, as he was the botanist.",
      remediation: "Schwann, from his study of plant tissues, concluded that a cell wall is unique to plant cells. All three are his.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M14",
      mistake: "Thinks Schwann only proposed the plants-and-animals hypothesis.",
      remediation: "Schwann also reported the thin outer layer (plasma membrane) and that a cell wall is unique to plant cells.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M15",
      mistake: "Thinks Schwann only reported the outer layer, giving the rest to Schleiden.",
      remediation: "Schwann also concluded that a cell wall is unique to plant cells, and proposed that plants and animals are made of cells.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M16",
      mistake: "Adds the powers of the two lenses.",
      remediation: "The eyepiece enlarges the objective's image, so the powers multiply: eyepiece power times objective power.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M17",
      mistake: "Counts only the objective, the lens near the specimen.",
      remediation: "The eyepiece enlarges the objective's image again, so multiply the two powers.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M18",
      mistake: "Counts only the eyepiece, the lens you look through.",
      remediation: "The objective has already enlarged the specimen; multiply the eyepiece power by the objective power.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C08-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/cell-biology/2018 Apr f5e55b95" },
      stem: t`Who among the following first discovered the cell?`,
      verify: { kind: "value", inputs: {  }, params: { q: "first_cell" } },
      options: [
        { key: "A", text: t`Robert Hooke`, correct: true, value: "hooke" },
        { key: "B", text: t`Anton van Leeuwenhoek`, correct: false, misconceptionId: "C08-M1", value: "leeuwenhoek" },
        { key: "C", text: t`Robert Brown`, correct: false, misconceptionId: "C08-M2", value: "robert_brown" },
        { key: "D", text: t`Rudolf Virchow`, correct: false, misconceptionId: "C08-M3", value: "virchow" },
      ],
      solution: {
        steps: [
          t`Robert Hooke (1665) saw box-like compartments in a thin slice of cork and named them cells.`,
          t`Leeuwenhoek later first saw live cells, Brown found the nucleus, and Virchow explained where cells come from.`,
          t`So Robert Hooke first discovered the cell.`,
        ],
      },
    },
    {
      id: "C08-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/cell-biology/practice 5d5a6f46" },
      stem: t`Who was the first to see bacteria, through a microscope he made himself?`,
      verify: { kind: "value", inputs: {  }, params: { q: "bacteria" } },
      options: [
        { key: "A", text: t`Robert Hooke`, correct: false, misconceptionId: "C08-M4", value: "hooke" },
        { key: "B", text: t`Louis Pasteur`, correct: false, misconceptionId: "C08-M5", value: "pasteur" },
        { key: "C", text: t`Robert Brown`, correct: false, misconceptionId: "C08-M6", value: "robert_brown" },
        { key: "D", text: t`Anton van Leeuwenhoek`, correct: true, value: "leeuwenhoek" },
      ],
      solution: {
        steps: [
          t`Leeuwenhoek made his own single-lens microscopes.`,
          t`With them he first saw live cells, and bacteria in scrapings from his teeth.`,
          t`Hooke saw only dead cork cells, and Pasteur worked about two centuries later.`,
          t`So the answer is Anton van Leeuwenhoek.`,
        ],
      },
    },
    {
      id: "C08-Q3",
      source: { kind: "pyqvault-practice", ref: "neet/cell-the-unit-of-life/2026 215317a6" },
      stem: t`The cell theory was formulated by`,
      verify: { kind: "value", inputs: {  }, params: { q: "theory" } },
      options: [
        { key: "A", text: t`Robert Brown`, correct: false, misconceptionId: "C08-M7", value: "robert_brown" },
        { key: "B", text: t`Singer and Nicolson`, correct: false, misconceptionId: "C08-M8", value: "singer_nicolson" },
        { key: "C", text: t`Rudolf Virchow`, correct: false, misconceptionId: "C08-M9", value: "virchow" },
        { key: "D", text: t`Schleiden and Schwann`, correct: true, value: "schleiden_schwann" },
      ],
      solution: {
        steps: [
          t`Schleiden (1838) studied plants and Schwann (1839) studied animals.`,
          t`Together they formulated the cell theory.`,
          t`Brown found the nucleus, Singer and Nicolson gave the fluid mosaic model, and Virchow added to the theory later.`,
        ],
      },
    },
    {
      id: "C08-Q4",
      source: { kind: "pyqvault-practice", ref: "cbse-11/cell-the-unit-of-life/3bafc6c2" },
      stem: t`According to the modern cell theory, new cells arise from`,
      verify: { kind: "value", inputs: {  }, params: { q: "new_cells" } },
      options: [
        { key: "A", text: t`old cells that renew themselves`, correct: false, misconceptionId: "C08-M11", value: "old_cells_renewed" },
        { key: "B", text: t`bacterial fermentation`, correct: false, misconceptionId: "C08-M12", value: "fermentation" },
        { key: "C", text: t`pre-existing cells`, correct: true, value: "pre_existing_cells" },
        { key: "D", text: t`non-living (abiotic) matter`, correct: false, misconceptionId: "C08-M10", value: "abiotic_matter" },
      ],
      solution: {
        steps: [
          t`Virchow (1855) explained that cells divide, and new cells form from pre-existing cells.`,
          t`This is the second statement of the modern cell theory.`,
          t`So new cells arise from pre-existing cells.`,
        ],
      },
    },
    {
      id: "C08-Q5",
      source: { kind: "pyqvault-practice", ref: "neet/cell-the-unit-of-life/practice 7071dc5b" },
      stem: t`Which of these statements are Schwann's? (i) Cells have a thin outer layer, today called the plasma membrane. (ii) A cell wall is a unique character of plant cells. (iii) The bodies of plants and animals are made of cells and products of cells.`,
      verify: { kind: "value", inputs: {  }, params: { q: "schwann" } },
      options: [
        { key: "A", text: t`(i) only`, correct: false, misconceptionId: "C08-M15", value: "only_i" },
        { key: "B", text: t`All three`, correct: true, value: "all_three" },
        { key: "C", text: t`(i) and (iii) only`, correct: false, misconceptionId: "C08-M13", value: "i_and_iii" },
        { key: "D", text: t`(iii) only`, correct: false, misconceptionId: "C08-M14", value: "only_iii" },
      ],
      solution: {
        steps: [
          t`Schwann reported the thin outer layer of cells, now called the plasma membrane.`,
          t`From plant tissues, he concluded that a cell wall is unique to plant cells.`,
          t`On this basis he proposed that plants and animals are made of cells and products of cells.`,
          t`So all three statements are Schwann's.`,
        ],
      },
    },
    {
      id: "C08-Q6",
      source: { kind: "authored" },
      stem: t`A compound microscope has a $15\times$ eyepiece and a $40\times$ objective. What is the total magnification?`,
      verify: { kind: "value", inputs: { e: "15", o: "40" }, params: { q: "magnification" } },
      options: [
        { key: "A", text: t`$40\times$`, correct: false, misconceptionId: "C08-M17", value: "40" },
        { key: "B", text: t`$15\times$`, correct: false, misconceptionId: "C08-M18", value: "15" },
        { key: "C", text: t`$600\times$`, correct: true, value: "600" },
        { key: "D", text: t`$55\times$`, correct: false, misconceptionId: "C08-M16", value: "55" },
      ],
      solution: {
        steps: [
          t`The objective enlarges the specimen $40$ times; the eyepiece enlarges that image $15$ times.`,
          t`So the powers multiply: $15 \times 40 = 600$.`,
          t`The total magnification is $600\times$.`,
        ],
      },
    },
  ],
};
