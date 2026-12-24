import type { Concept, Figure } from "../../../types.ts";

const t = String.raw;

/** One student's data items: roll number, name and marks; the name, a group item, splits into first, middle and last names; the roll number is an elementary item. */
const itemsFigure: Figure = {
  alt: "One student's data drawn as three boxes in a row: Roll No 101, Name Asha Ravi Patil, and Marks 78. The name box splits into three smaller boxes below it, Asha, Ravi and Patil, labelled First, Middle and Last, so the name is a group item. The roll number, which cannot be split, is labelled an elementary item. Above them all, the student is labelled the entity.",
  axes: "none",
  view: { x: [-1.5, 20.5], y: [-1.6, 10.2] },
  elements: [
    { kind: "box", at: [2.5, 6.3], w: 3, h: 1.6, label: "101", step: 1 },
    { kind: "box", at: [10, 6.3], w: 8, h: 1.6, label: "Asha Ravi Patil", step: 1 },
    { kind: "box", at: [17.5, 6.3], w: 3, h: 1.6, label: "78", step: 1 },
    { kind: "label", at: [2.5, 7.1], label: "Roll No", labelAt: "n", step: 2 },
    { kind: "label", at: [10, 7.1], label: "Name", labelAt: "n", step: 2 },
    { kind: "label", at: [17.5, 7.1], label: "Marks", labelAt: "n", step: 2 },
    { kind: "segment", from: [6.6, 5.5], to: [6.6, 3.7], tone: "muted", step: 3 },
    { kind: "segment", from: [10, 5.5], to: [10, 3.7], tone: "muted", step: 3 },
    { kind: "segment", from: [13.4, 5.5], to: [13.4, 3.7], tone: "muted", step: 3 },
    { kind: "box", at: [6.6, 3], w: 2.8, h: 1.4, label: "Asha", step: 3 },
    { kind: "box", at: [10, 3], w: 2.8, h: 1.4, label: "Ravi", step: 3 },
    { kind: "box", at: [13.4, 3], w: 2.8, h: 1.4, label: "Patil", step: 3 },
    { kind: "label", at: [6.6, 2.3], label: "First", labelAt: "s", step: 3 },
    { kind: "label", at: [10, 2.3], label: "Middle", labelAt: "s", step: 3 },
    { kind: "label", at: [13.4, 2.3], label: "Last", labelAt: "s", step: 3 },
    { kind: "label", at: [10, -1], label: "Name is a group item", labelAt: "n", tone: "good", step: 3 },
    { kind: "label", at: [2.5, 5.5], label: "Elementary item", labelAt: "s", tone: "good", step: 4 },
    { kind: "label", at: [10, 8.6], label: "Entity: a student", labelAt: "n", tone: "accent", step: 5 },
  ],
};

/** A linear structure (four elements in a chain, each pointing to the next) above a non-linear one (a small tree branching from its root). */
const kindsFigure: Figure = {
  alt: "Two data structures. At the top, a linear one: four boxes A, B, C and D in a row, each with an arrow to the next, forming a sequence. Below, a non-linear one: a tree whose root P branches to Q and R, and Q branches again to S and T, so the elements do not form a single sequence.",
  axes: "none",
  view: { x: [0, 20], y: [-1.8, 10] },
  elements: [
    { kind: "box", at: [4, 7.6], w: 2.4, h: 1.4, label: "A", step: 3 },
    { kind: "box", at: [8, 7.6], w: 2.4, h: 1.4, label: "B", step: 3 },
    { kind: "box", at: [12, 7.6], w: 2.4, h: 1.4, label: "C", step: 3 },
    { kind: "box", at: [16, 7.6], w: 2.4, h: 1.4, label: "D", step: 3 },
    { kind: "vector", from: [5.2, 7.6], to: [6.8, 7.6], step: 3 },
    { kind: "vector", from: [9.2, 7.6], to: [10.8, 7.6], step: 3 },
    { kind: "vector", from: [13.2, 7.6], to: [14.8, 7.6], step: 3 },
    { kind: "label", at: [10, 8.5], label: "Linear: a sequence", labelAt: "n", tone: "good", step: 3 },
    { kind: "box", at: [10, 4.6], w: 2.4, h: 1.4, label: "P", step: 5 },
    { kind: "box", at: [5.5, 2], w: 2.4, h: 1.4, label: "Q", step: 5 },
    { kind: "box", at: [14.5, 2], w: 2.4, h: 1.4, label: "R", step: 5 },
    { kind: "box", at: [3.5, -0.6], w: 2.4, h: 1.4, label: "S", step: 5 },
    { kind: "box", at: [7.5, -0.6], w: 2.4, h: 1.4, label: "T", step: 5 },
    { kind: "segment", from: [10, 3.9], to: [5.5, 2.7], step: 5 },
    { kind: "segment", from: [10, 3.9], to: [14.5, 2.7], step: 5 },
    { kind: "segment", from: [5.5, 1.3], to: [3.5, 0.1], step: 5 },
    { kind: "segment", from: [5.5, 1.3], to: [7.5, 0.1], step: 5 },
    { kind: "label", at: [11.5, 4.6], label: "Non-linear: a tree", labelAt: "e", tone: "bad", step: 5 },
  ],
};

/** A linear array's five elements in successive memory locations, 4 words each from address 300, with LA[4] at 300 + 4(4 − 1) = 312. */
const memoryFigure: Figure = {
  alt: "A linear array LA drawn as five boxes side by side in memory, LA[1] to LA[5], with their addresses underneath: 300, 304, 308, 312 and 316. The first address, 300, is labelled Base(LA). Each element takes w = 4 words. LA[4] is highlighted, with its address worked out above: 300 + 4(4 − 1) = 312.",
  axes: "none",
  view: { x: [0, 20], y: [0.4, 7.6] },
  elements: [
    { kind: "box", at: [2.4, 4], w: 3.6, h: 1.6, label: "LA[1]", step: 1 },
    { kind: "box", at: [6, 4], w: 3.6, h: 1.6, label: "LA[2]", step: 1 },
    { kind: "box", at: [9.6, 4], w: 3.6, h: 1.6, label: "LA[3]", step: 1 },
    { kind: "box", at: [13.2, 4], w: 3.6, h: 1.6, label: "LA[4]", step: 1 },
    { kind: "box", at: [16.8, 4], w: 3.6, h: 1.6, label: "LA[5]", step: 1 },
    { kind: "label", at: [2.4, 3.2], label: "300", labelAt: "s", step: 1 },
    { kind: "label", at: [6, 3.2], label: "304", labelAt: "s", step: 1 },
    { kind: "label", at: [9.6, 3.2], label: "308", labelAt: "s", step: 1 },
    { kind: "label", at: [13.2, 3.2], label: "312", labelAt: "s", step: 1 },
    { kind: "label", at: [16.8, 3.2], label: "316", labelAt: "s", step: 1 },
    { kind: "label", at: [0.6, 4.8], label: "Base(LA) = 300", labelAt: "ne", tone: "good", step: 4 },
    { kind: "label", at: [10, 1.8], label: "w = 4 words for each element", labelAt: "s", step: 4 },
    { kind: "box", at: [13.2, 4], w: 3.6, h: 1.6, tone: "good", step: 5 },
    { kind: "label", at: [10, 6.2], label: "LOC(LA[4]) = 300 + 4(4 − 1) = 312", labelAt: "n", tone: "good", step: 5 },
  ],
};

/** A file of three student records stored as parallel arrays ROLL, NAME and MARKS; the elements with subscript 2 form the second record. */
const parallelFigure: Figure = {
  alt: "Three linear arrays side by side, ROLL, NAME and MARKS, each with three elements for subscripts K = 1, 2 and 3: ROLL holds 101, 102 and 103; NAME holds Asha, Rahul and Neha; MARKS holds 78, 85 and 69. The elements with K = 2, ROLL[2] = 102, NAME[2] = Rahul and MARKS[2] = 85, are highlighted across all three arrays: together they are the second record.",
  axes: "none",
  view: { x: [0, 20], y: [0.6, 8.4] },
  elements: [
    { kind: "label", at: [2, 7.1], label: "K", labelAt: "n", step: 2 },
    { kind: "label", at: [6, 7.1], label: "ROLL", labelAt: "n", step: 2 },
    { kind: "label", at: [11.5, 7.1], label: "NAME", labelAt: "n", step: 2 },
    { kind: "label", at: [17, 7.1], label: "MARKS", labelAt: "n", step: 2 },
    { kind: "label", at: [2.5, 6.2], label: "1", step: 2, labelAt: "w" },
    { kind: "label", at: [2.5, 4.8], label: "2", step: 2, labelAt: "w" },
    { kind: "label", at: [2.5, 3.4], label: "3", step: 2, labelAt: "w" },
    { kind: "box", at: [6, 6.2], w: 3, h: 1.4, label: "101", step: 2 },
    { kind: "box", at: [6, 4.8], w: 3, h: 1.4, label: "102", step: 2 },
    { kind: "box", at: [6, 3.4], w: 3, h: 1.4, label: "103", step: 2 },
    { kind: "box", at: [11.5, 6.2], w: 4.6, h: 1.4, label: "Asha", step: 2 },
    { kind: "box", at: [11.5, 4.8], w: 4.6, h: 1.4, label: "Rahul", step: 2 },
    { kind: "box", at: [11.5, 3.4], w: 4.6, h: 1.4, label: "Neha", step: 2 },
    { kind: "box", at: [17, 6.2], w: 3, h: 1.4, label: "78", step: 2 },
    { kind: "box", at: [17, 4.8], w: 3, h: 1.4, label: "85", step: 2 },
    { kind: "box", at: [17, 3.4], w: 3, h: 1.4, label: "69", step: 2 },
    { kind: "box", at: [6, 4.8], w: 3, h: 1.4, tone: "good", step: 3 },
    { kind: "box", at: [11.5, 4.8], w: 4.6, h: 1.4, tone: "good", step: 3 },
    { kind: "box", at: [17, 4.8], w: 3, h: 1.4, tone: "good", step: 3 },
    { kind: "label", at: [10, 2.1], label: "ROLL[2], NAME[2], MARKS[2]: record 2", labelAt: "s", tone: "good", step: 3 },
  ],
};

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`A school keeps 500 students' marks in a linear array, MARKS[1] to MARKS[500]. The computer reaches MARKS[350] at once, without looking at the 349 marks before it. How does it know where MARKS[350] is?`,
    reveal: t`The elements sit in successive memory locations, each the same size, so the address is worked out, not searched for. If MARKS[1] is at address 2000 and each mark takes 2 words, MARKS[350] is at $2000 + 2(350 - 1)$ $= 2698$.`,
  },
  explanation: {
    intuition: [
      t`A program must keep its data organised, as a library keeps its books on labelled shelves.`,
      t`The way data are organised, so they can be stored, found and processed, is a **data structure**.`,
      t`In some structures the elements stand in a line, one after another; in others they branch, like a family tree.`,
      t`An **array** keeps elements of one type in a row of neighbouring memory cells.`,
      t`The cells are evenly spaced, so the computer can work out where any element is at once.`,
      t`A **record** keeps facts of different types about one thing, such as a student, together.`,
    ],
    formal: [
      {
        title: "Data and data items",
        points: [
          t`**Data** are values or sets of values, such as 78 or Asha.`,
          t`A **data item** is a single unit of values: one student's roll number, name or marks.`,
          t`A **group item** is a data item that can be divided into sub-items, as a name into first, middle and last names.`,
          t`An **elementary item** is a data item that cannot be divided into sub-items, such as a roll number or a student's age.`,
          t`An **entity** is something that has certain **attributes**, properties which may be assigned values.`,
          t`A student is an entity: roll number, name and marks are its attributes; 101, Asha Ravi Patil and 78 are their values.`,
        ],
        figure: itemsFigure,
      },
      {
        title: "Fields, records and files",
        points: [
          t`A **field** is a unit of information that stands for one attribute of an entity.`,
          t`Most fields are elementary items, but a field such as a name can be a group item.`,
          t`A **record** is the collection of field values of one entity: one student's roll number, name and marks.`,
          t`A record's fields may be of different types: a whole number, a string of letters, a number with a decimal point.`,
          t`A **file** is the collection of records of all the entities of one kind, such as all the students of a class.`,
          t`A **primary key** is a field whose value is different in every record, such as the roll number.`,
        ],
      },
      {
        title: "Linear and non-linear structures",
        points: [
          t`A **data structure** is the logical or mathematical model of a particular organisation of data.`,
          t`It decides how data are stored in memory, and how they are reached and processed.`,
          t`A structure is **linear** if its elements form a sequence, one after another, like a list.`,
          t`Arrays, linked lists, stacks and queues are linear, though a linked list's elements need not sit side by side in memory.`,
          t`A structure is **non-linear** if its elements do not form a sequence: one element may lead to several.`,
          t`Trees, which show a hierarchy, and graphs are non-linear.`,
        ],
        figure: kindsFigure,
      },
      {
        title: "Operations on data structures",
        points: [
          t`**Traversing**: accessing each record exactly once, so that it can be processed, such as printing every element.`,
          t`**Searching**: finding the location of the record with a given key value.`,
          t`**Inserting**: adding a new record to the structure.`,
          t`**Deleting**: removing a record from the structure.`,
          t`**Sorting**: arranging the records in some logical order, such as ascending order of marks.`,
          t`**Merging**: combining the records of two sorted files into a single sorted file.`,
        ],
      },
      {
        title: "Linear arrays in memory",
        points: [
          t`A **linear array** is a list of a finite number of **homogeneous** (same-type) elements in **successive** memory locations.`,
          t`An **index set** of consecutive integers numbers the elements, from the **lower bound** LB to the **upper bound** UB.`,
          t`LA[K] is the element with **subscript** K, and the array's **length** is $UB - LB + 1$.`,
          t`**Base(LA)** is the address of the first element, LA[LB], and each element takes **w** memory words.`,
          t`So LA[K] lies $K - LB$ elements past the first: $\text{LOC}(LA[K])$ $= \text{Base}(LA) + w(K - LB)$.`,
          t`Two-dimensional arrays are stored row by row (**row-major order**) or column by column (**column-major order**): C++ uses row-major for its built-in ones, FORTRAN column-major.`,
        ],
        figure: memoryFigure,
      },
      {
        title: "Inserting and deleting",
        points: [
          t`Adding an element at the end of an array is easy, if there is room after the last element.`,
          t`To insert ITEM at position K among N elements, each of LA[K] to LA[N] moves one place towards the end, to the next higher subscript.`,
          t`The algorithm starts with J := N and repeats LA[J + 1] := LA[J], then J := J − 1, while J ≥ K.`,
          t`Moving the last element first means no element is written over before it has moved.`,
          t`Then LA[K] := ITEM and N := N + 1: in all, $N - K + 1$ elements have moved.`,
          t`Deleting LA[K] moves each later element one place towards the start to fill the gap, then N := N − 1.`,
        ],
      },
      {
        title: "Records in memory",
        points: [
          t`A record's fields may be of different types (**non-homogeneous**), and are named by attribute, not numbered, so they have no natural order.`,
          t`A file of records can be stored as **parallel arrays**: one linear array for each field.`,
          t`Elements with the same subscript K belong to the same record: ROLL[2], NAME[2] and MARKS[2] make the second record.`,
          t`A **record structure** describes the items of a record by **level numbers**.`,
          t`Level 1 is the record's name and level 2 its items; a group item's sub-items take one level more (3, then 4, and so on).`,
          t`For example: 1 STUDENT; 2 ROLL; 2 NAME, with 3 FIRST, 3 MIDDLE and 3 LAST; 2 MARKS.`,
        ],
        figure: parallelFigure,
      },
    ],
    worked: {
      prompt: t`A linear array SALES holds a shop's sales for each year from 2001 to 2030. SALES[2001] is at address 500, and each element takes 2 words. Find the length of SALES and the address of SALES[2017].`,
      steps: [
        t`The index set runs from LB = 2001 to UB = 2030.`,
        t`Length = $UB - LB + 1$ $= 2030 - 2001 + 1 = 30$ elements.`,
        t`SALES[2017] lies $K - LB = 2017 - 2001 = 16$ elements past the first, each 2 words long.`,
        t`$\text{LOC}(\text{SALES}[2017])$ $= 500 + 2 \times 16 = 532$.`,
      ],
      answer: t`SALES has 30 elements, and SALES[2017] is at address 532.`,
    },
    visualSpec: t`Change the lower bound, the base address and w, and watch every cell's address update while LOC(LA[K]) is worked out for the cell you tap.`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Swaps group and elementary items: calls a data item that can be divided into sub-items elementary, and one that cannot be divided a group item.",
      remediation: "A group item can be divided into sub-items, as a name into first, middle and last names. An elementary item cannot be divided, as a roll number.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M2",
      mistake: "Mixes up the levels field, record and file: calls one entity's set of field values a file, or takes a whole record for a single field.",
      remediation: "A field is a unit of information standing for one attribute. A record is the field values of one entity. A file is the collection of records of all the entities of one kind.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M3",
      mistake: "Mixes up an entity with its data: takes the entity, the thing described, for a data item that is broken into parts.",
      remediation: "An entity is the thing itself, such as a student, which has attributes. Its data items hold the attributes' values; one that divides into sub-items is a group item.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M4",
      mistake: "Thinks linear means stored in neighbouring memory cells, so a linked list, whose nodes are scattered, is non-linear.",
      remediation: "Linear means the elements form a sequence, one after another. A linked list's nodes may lie anywhere in memory, but each points to the next, so it is linear.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M5",
      mistake: "Thinks a tree is linear because its nodes are joined by links, like a linked list.",
      remediation: "A tree's nodes are linked, but one node can lead to several, so its elements do not form a single sequence. Trees and graphs are non-linear.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M6",
      mistake: "Thinks a stack or a queue is non-linear, since elements can be added or removed only at an end.",
      remediation: "Stacks and queues are linear: their elements form a sequence. They only limit where an element may be added or removed.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M7",
      mistake: "Leaves out the lower bound in the address formula, working out Base + wK.",
      remediation: "LA[K] lies K − LB elements past the first element, so LOC(LA[K]) = Base(LA) + w(K − LB). Base is the address of LA[LB], not of a K = 0 element.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M8",
      mistake: "Leaves out w in the address formula, as if each element took one word.",
      remediation: "Each element takes w words, so each step from one element to the next adds w to the address: LOC(LA[K]) = Base(LA) + w(K − LB).",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M9",
      mistake: "Counts one element too many before LA[K], taking K − LB + 1 elements to come before it.",
      remediation: "The elements before LA[K] are LA[LB] to LA[K − 1]: that is K − LB of them, not K − LB + 1. The +1 belongs in the length, UB − LB + 1, which counts both ends.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M10",
      mistake: "Mixes up traversing and searching: thinks searching is the operation that accesses every record exactly once to process it.",
      remediation: "Traversing accesses each record exactly once so that it can be processed. Searching finds the location of the record with a given key value.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M11",
      mistake: "Mixes up sorting and merging: thinks merging arranges one file's records in order.",
      remediation: "Sorting arranges the records of a file in some logical order. Merging combines the records of two sorted files into a single sorted file.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M12",
      mistake: "Moves the elements down starting from position K instead of from the last, so each copy writes over the next element before it has moved.",
      remediation: "INSERT starts with J := N and works up to K: LA[N] moves first, then LA[N − 1], and so on. Each element then moves into a cell that is already free.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M13",
      mistake: "Thinks inserting or deleting in the middle of an array needs no moving: ITEM is just written into LA[K], or LA[K] is just wiped.",
      remediation: "An array's elements must stay in successive locations. Inserting at K first moves each of LA[K] to LA[N] one place towards the end, starting from LA[N]; deleting LA[K] moves each later element one place towards the start.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M14",
      mistake: "Thinks inserting always adds the new element at the end of the array, whatever position K is asked for.",
      remediation: "INSERT puts ITEM at position K: the elements from LA[K] onwards move one place towards the end to make room, and ITEM goes into LA[K].",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M15",
      mistake: "Thinks each of the parallel arrays holds one whole record, rather than one field of every record.",
      remediation: "Parallel arrays keep one linear array for each field. The Kth element of every array belongs to the Kth record.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M16",
      mistake: "Thinks a record's fields, like an array's elements, must all be of the same data type.",
      remediation: "An array's elements are homogeneous, all of one type. A record's fields may be of different types: a roll number, a name and marks.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/data-structures/2023 March 93af95d9" },
      stem: t`Data items that are divided into sub-items are called`,
      verify: { kind: "value", inputs: {  }, params: { q: "group" } },
      options: [
        { key: "A", text: t`elementary items`, correct: false, misconceptionId: "C01-M1", value: "elementary_item" },
        { key: "B", text: t`fields`, correct: false, misconceptionId: "C01-M2", value: "field_unit" },
        { key: "C", text: t`group items`, correct: true, value: "group_item" },
        { key: "D", text: t`entities`, correct: false, misconceptionId: "C01-M3", value: "entity" },
      ],
      solution: {
        steps: [
          t`A data item that can be divided into sub-items is a group item, as a name divides into first, middle and last names.`,
          t`One that cannot be divided, such as a roll number, is an elementary item; 'field' names an attribute's unit, not whether it divides.`,
          t`An entity is the thing described, such as a student, not one of its data items.`,
        ],
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/data-structures/2026 March cfdcce6d" },
      stem: t`Which one of the following pairs of a data structure and its type is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "type" } },
      options: [
        { key: "A", text: t`Linked list: non-linear`, correct: false, misconceptionId: "C01-M4", value: "linked_list_nonlinear" },
        { key: "B", text: t`Stack: non-linear`, correct: false, misconceptionId: "C01-M6", value: "stack_nonlinear" },
        { key: "C", text: t`Tree: linear`, correct: false, misconceptionId: "C01-M5", value: "tree_linear" },
        { key: "D", text: t`Queue: linear`, correct: true, value: "queue_linear" },
      ],
      solution: {
        steps: [
          t`A structure is linear if its elements form a sequence: arrays, linked lists, stacks and queues.`,
          t`A queue's elements form a sequence, so a queue is linear: correct. A stack is linear too; both only limit where elements go in and out.`,
          t`A linked list is linear even though its nodes are scattered in memory; a tree, where one node leads to several, is non-linear.`,
        ],
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "authored" },
      stem: t`A linear array TEMP has index set 10, 11, ..., 60. Base(TEMP) = 1200, and each element takes 4 words of memory. What is the address of TEMP[25]?`,
      verify: { kind: "value", inputs: { base: "1200", w: "4", lb: "10", k: "25" }, params: { q: "loc" } },
      options: [
        { key: "A", text: t`$1264$`, correct: false, misconceptionId: "C01-M9", value: "1264" },
        { key: "B", text: t`$1215$`, correct: false, misconceptionId: "C01-M8", value: "1215" },
        { key: "C", text: t`$1300$`, correct: false, misconceptionId: "C01-M7", value: "1300" },
        { key: "D", text: t`$1260$`, correct: true, value: "1260" },
      ],
      solution: {
        steps: [
          t`$\text{LOC}(\text{TEMP}[K])$ $= \text{Base} + w(K - LB)$, with LB = 10.`,
          t`TEMP[25] lies $25 - 10 = 15$ elements past TEMP[10].`,
          t`So its address is $1200 + 4 \times 15 = 1260$.`,
        ],
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/data-structures/2026 March cdc8607d" },
      stem: t`Which one of the following statements about the operations on a data structure is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "ops" } },
      options: [
        { key: "A", text: t`Searching accesses each record exactly once, so that it can be processed`, correct: false, misconceptionId: "C01-M10", value: "searching_each_once" },
        { key: "B", text: t`Traversing accesses each record exactly once, so that it can be processed`, correct: true, value: "traversing_each_once" },
        { key: "C", text: t`Deleting an element from the middle of a linear array moves no other element`, correct: false, misconceptionId: "C01-M13", value: "deleting_moves_none" },
        { key: "D", text: t`Merging arranges the records of a single file in some logical order`, correct: false, misconceptionId: "C01-M11", value: "merging_one_file_order" },
      ],
      solution: {
        steps: [
          t`Traversing accesses each record exactly once so that it can be processed: correct. Searching finds the location of the record with a given key.`,
          t`Arranging a file's records in order is sorting; merging combines two sorted files into one sorted file.`,
          t`Deleting from the middle of an array moves each later element one place towards the start to fill the gap.`,
        ],
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/data-structures/2026 March adb1f947" },
      stem: t`A linear array LA, with room for six elements, holds 12, 18, 27, 35, 41 in LA[1] to LA[5], so N = 5. The algorithm INSERT(LA, N, K, ITEM) inserts ITEM = 22 at position K = 3. What does LA hold afterwards?`,
      verify: { kind: "value", inputs: {  }, params: { q: "insert" } },
      options: [
        { key: "A", text: t`12, 18, 22, 27, 27, 27`, correct: false, misconceptionId: "C01-M12", value: "seq_12_18_22_27_27_27" },
        { key: "B", text: t`12, 18, 27, 35, 41, 22`, correct: false, misconceptionId: "C01-M14", value: "seq_12_18_27_35_41_22" },
        { key: "C", text: t`12, 18, 22, 27, 35, 41`, correct: true, value: "seq_12_18_22_27_35_41" },
        { key: "D", text: t`12, 18, 22, 35, 41`, correct: false, misconceptionId: "C01-M13", value: "seq_12_18_22_35_41" },
      ],
      solution: {
        steps: [
          t`J starts at N = 5: LA[6] := 41, then LA[5] := 35, then LA[4] := 27, moving the last element first.`,
          t`J is now 2, below K = 3, so the loop stops; then LA[3] := 22 and N becomes 6.`,
          t`LA now holds 12, 18, 22, 27, 35, 41: three elements moved, $N - K + 1 = 3$.`,
        ],
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/data-structures/2026 March 23f0ad57" },
      stem: t`Which one of the following statements about records is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "records" } },
      options: [
        { key: "A", text: t`In parallel arrays, the elements with the same subscript belong to one record`, correct: true, value: "same_subscript_same_record" },
        { key: "B", text: t`Like an array's elements, a record's fields must all be of one data type`, correct: false, misconceptionId: "C01-M16", value: "fields_one_type" },
        { key: "C", text: t`In parallel arrays, each of the arrays holds all the fields of one record`, correct: false, misconceptionId: "C01-M15", value: "one_array_per_record" },
        { key: "D", text: t`A file is the collection of the field values of one entity`, correct: false, misconceptionId: "C01-M2", value: "file_is_one_entity" },
      ],
      solution: {
        steps: [
          t`Parallel arrays keep one linear array for each field, and the Kth element of every array belongs to the Kth record: correct.`,
          t`A record's fields may be of different types; only an array's elements must all be of one type.`,
          t`The field values of one entity make a record; a file is the collection of records of all the entities of one kind.`,
        ],
      },
    },
  ],
};
