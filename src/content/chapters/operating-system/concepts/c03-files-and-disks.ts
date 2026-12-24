import type { Concept, Figure, FigureElement, Pt } from "../../../types.ts";

const t = String.raw;

const node = (at: Pt, w: number, label: string, step?: number): FigureElement => ({ kind: "box", at, w, h: 0.9, label, ...(step && { step }) });
const edge = (from: Pt, to: Pt, step?: number, tone?: FigureElement["tone"]): FigureElement => ({
  kind: "segment", from: [from[0], from[1] - 0.45], to: [to[0], to[1] + 0.45], ...(step && { step }), ...(tone && { tone }),
});

/** A tree-structured directory: the root, home and bin, the users asha and ravi, each with a marks.txt, and the path /home/asha/cs/notes.txt picked out. */
const treeFigure: Figure = {
  alt: "A tree-structured directory. The root directory, /, holds two directories, home and bin. home holds the directories asha and ravi; bin holds the file ls. asha holds the file marks.txt and the directory cs, which holds the file notes.txt; ravi holds a file also named marks.txt. The path from the root through home, asha and cs to notes.txt is picked out and labelled /home/asha/cs/notes.txt.",
  axes: "none",
  view: { x: [-8.5, 8.5], y: [-4.6, 5.3] },
  elements: [
    node([0, 4.5], 1.4, "/"),
    { kind: "label", at: [0.9, 4.5], label: "Root", labelAt: "e", step: 2 },
    node([-3.5, 2.5], 2.2, "home", 1),
    node([4, 2.5], 2, "bin", 1),
    edge([0, 4.5], [-3.5, 2.5], 1),
    edge([0, 4.5], [4, 2.5], 1),
    node([-6, 0.5], 2.2, "asha", 1),
    node([-0.6, 0.5], 2.2, "ravi", 1),
    node([4, 0.5], 1.4, "ls", 1),
    edge([-3.5, 2.5], [-6, 0.5], 1),
    edge([-3.5, 2.5], [-0.6, 0.5], 1),
    edge([4, 2.5], [4, 0.5], 1),
    node([-3.4, -1.5], 1.4, "cs", 1),
    edge([-6, 0.5], [-3.4, -1.5], 1),
    node([-3.4, -3.5], 3.6, "notes.txt", 3),
    edge([0, 4.5], [-3.5, 2.5], 3, "good"),
    edge([-3.5, 2.5], [-6, 0.5], 3, "good"),
    edge([-6, 0.5], [-3.4, -1.5], 3, "good"),
    edge([-3.4, -1.5], [-3.4, -3.5], 3, "good"),
    { kind: "label", at: [-1.4, -3.5], label: "/home/asha/cs/notes.txt", labelAt: "e", tone: "good", step: 3 },
    node([-6.6, -1.5], 3.6, "marks.txt", 4),
    edge([-6, 0.5], [-6.6, -1.5], 4),
    node([0.2, -1.5], 3.6, "marks.txt", 4),
    edge([-0.6, 0.5], [0.2, -1.5], 4),
  ],
};

const TRACKS = [1.4, 2.15, 2.9, 3.65, 4.4];
const rad = (r: number, deg: number): Pt => [Math.round(r * Math.cos((deg * Math.PI) / 180) * 1000) / 1000, Math.round(r * Math.sin((deg * Math.PI) / 180) * 1000) / 1000];

/** One surface of a disk from above: four tracks as rings round the spindle hole, cut into eight sectors; one track and one sector picked out, and the read/write head on its arm over a track. */
const surfaceFigure: Figure = {
  alt: "One surface of a disk seen from above. Round the hole for the spindle, four rings share one centre: these are the tracks. Lines running out from the centre cut every track into eight equal sectors. One track is shaded and labelled Track, and one sector of it is shaded more darkly and labelled Sector. An arm, labelled Arm, reaches in from the right, and an arrow labelled Read/write head points to the head at its tip, over the outer track.",
  axes: "none",
  view: { x: [-5, 9], y: [-5, 5] },
  elements: [
    { kind: "circle", centre: [0, 0], r: 0.6, tone: "muted" },
    ...TRACKS.map((r): FigureElement => ({ kind: "circle", centre: [0, 0], r, step: 1 })),
    { kind: "region", within: [{ kind: "disc", centre: [0, 0], r: 3.65 }, { kind: "outsideDisc", centre: [0, 0], r: 2.9 }], tone: "good", step: 1 },
    { kind: "vector", from: [5.3, -0.9], to: [3.4, -0.6], step: 1 },
    { kind: "label", at: [5.4, -0.9], label: "Track", labelAt: "e", step: 1 },
    ...[0, 45, 90, 135, 180, 225, 270, 315].map((deg): FigureElement => ({ kind: "segment", from: rad(1.4, deg), to: rad(4.4, deg), step: 2 })),
    { kind: "region", within: [{ kind: "disc", centre: [0, 0], r: 3.65 }, { kind: "outsideDisc", centre: [0, 0], r: 2.9 }, { kind: "sector", centre: [0, 0], from: 45, to: 90 }], tone: "bad", step: 3 },
    { kind: "vector", from: [5.3, 3.6], to: rad(3.3, 70), step: 3 },
    { kind: "label", at: [5.4, 3.6], label: "Sector", labelAt: "e", step: 3 },
    { kind: "segment", from: [8.6, -2], to: [3.3, -2], step: 4 },
    { kind: "point", at: [3.3, -2], step: 4 },
    { kind: "label", at: [7.6, -2], label: "Arm", labelAt: "s", step: 4 },
    { kind: "vector", from: [5.1, -3.5], to: [3.5, -2.25], step: 4 },
    { kind: "label", at: [5.6, -3.6], label: "Read/write head", labelAt: "s", step: 4 },
  ],
};

const PLATTERS = [3, 0, -3];

/** A disk pack side-on: three platters on one spindle, a read/write head over each of the six surfaces on one arm assembly, and one cylinder, the same track on every surface, drawn dashed through the stack. */
const cylinderFigure: Figure = {
  alt: "A disk pack seen from the side: three platters, drawn as flat ellipses, are stacked on one upright spindle. On the right, one upright arm assembly carries six arms, one just above and one just below each platter, with a read/write head at each tip, so each surface has its own head. A dashed cylinder runs down through the stack, made of the track at the same distance from the centre on every platter, and the heads sit on it.",
  axes: "none",
  view: { x: [-6.5, 9.5], y: [-5, 5] },
  elements: [
    ...PLATTERS.map((y): FigureElement => ({ kind: "ellipse", centre: [0, y], rx: 4.2, ry: 0.9 })),
    { kind: "label", at: [-3.6, 3.6], label: "Platter", labelAt: "n", step: 1 },
    { kind: "segment", from: [0, -4.4], to: [0, 4.4], tone: "muted", step: 2 },
    { kind: "label", at: [0, 4.4], label: "Spindle", labelAt: "n", step: 2 },
    ...PLATTERS.flatMap((y): FigureElement[] => [
      { kind: "segment", from: [7, y + 0.35], to: [2.4, y + 0.35], step: 3 },
      { kind: "point", at: [2.4, y + 0.35], tone: "bad", step: 3 },
      { kind: "segment", from: [7, y - 0.35], to: [2.4, y - 0.35], step: 3 },
      { kind: "point", at: [2.4, y - 0.35], tone: "bad", step: 3 },
    ]),
    { kind: "vector", from: [4.55, 1.6], to: [2.6, 2.55], step: 3 },
    { kind: "label", at: [4.6, 1.5], label: "Heads", labelAt: "e", step: 3 },
    { kind: "segment", from: [7, -3.35], to: [7, 3.35], step: 4 },
    { kind: "label", at: [7, 3.35], label: "Arm assembly", labelAt: "n", step: 4 },
    ...PLATTERS.map((y): FigureElement => ({ kind: "ellipse", centre: [0, y], rx: 2.4, ry: 0.51, dashed: true, tone: "good", step: 5 })),
    { kind: "segment", from: [-2.4, -3], to: [-2.4, 3], dashed: true, tone: "good", step: 5 },
    { kind: "segment", from: [2.4, -3], to: [2.4, 3], dashed: true, tone: "good", step: 5 },
    { kind: "label", at: [-2.6, -1.5], label: "Cylinder", labelAt: "w", tone: "good", step: 5 },
  ],
};

/** Access time as one bar, not to scale: seek time, then latency, then transfer time, from the request to the data read. */
const accessFigure: Figure = {
  alt: "A bar, not to scale, for the time from a request to the data being read. Its first part is seek time, the head moving to the track; its second is latency, the sector coming round under the head; its third is transfer time, the sector passing under the head. A bracket under the whole bar is labelled access time.",
  axes: "none",
  view: { x: [-6.6, 6.6], y: [-2.6, 2.2] },
  elements: [
    { kind: "box", at: [-3.5, 0], w: 5, h: 1.3, label: "Seek time", step: 1 },
    { kind: "box", at: [1, 0], w: 4, h: 1.3, label: "Latency", tone: "good", step: 2 },
    { kind: "box", at: [4.5, 0], w: 3, h: 1.3, label: "Transfer", tone: "bad", step: 3 },
    { kind: "label", at: [-6, 0.65], label: "Request", labelAt: "ne", step: 1 },
    { kind: "label", at: [6, 0.65], label: "Data read", labelAt: "nw", step: 3 },
    { kind: "segment", from: [-6, -1.2], to: [6, -1.2], step: 4 },
    { kind: "segment", from: [-6, -0.95], to: [-6, -1.2], step: 4 },
    { kind: "segment", from: [6, -0.95], to: [6, -1.2], step: 4 },
    { kind: "label", at: [0, -1.2], label: "Access time", labelAt: "s", step: 4 },
    { kind: "label", at: [-6, 1.9], label: "Not to scale", labelAt: "e", tone: "muted" },
  ],
};

export const c03: Concept = {
  id: "C03",
  status: "approved",
  hook: {
    prompt: t`A hard disk spins 120 times a second. Its head is already over the right track, yet your file does not start to read at once. What is the disk waiting for, and for how long on average?`,
    reveal: t`It waits for the sector holding the data to spin round under the head: the **latency**, or rotational delay. One turn takes $\frac{1}{120}$ s, about 8.3 ms, and on average the sector is half a turn away, so the wait is about 4.2 ms.`,
  },
  explanation: {
    intuition: [
      t`A **file** is a named collection of related information, such as a program or a list of marks, kept on a disk.`,
      t`A **directory** is a list that records each file's name and where the file is kept.`,
      t`A **hard disk** stores files magnetically on circular plates that spin very fast.`,
      t`To read data, an arm moves a head over the right ring of the disk, then waits for the data to spin round.`,
      t`So the time to reach data has three parts: moving the head, waiting for the spin, and reading.`,
      t`The operating system's **file system** keeps the files, the directories and the disk space they use in order.`,
    ],
    formal: [
      {
        title: "A file and its attributes",
        points: [
          t`A **file** is a named collection of related information kept on secondary storage, such as a disk.`,
          t`Its **attributes** are the facts the system keeps about it: name, type, location, size, protection, owner and dates.`,
          t`The **type** is often shown by an **extension**, the part after the dot: in marks.txt, txt marks a text file.`,
          t`The **location** says where on the device the file's data lies; the **size** is its current length, usually counted in bytes.`,
          t`**Protection** says who may read the file, write to it or run it.`,
          t`Attributes are kept apart from the file's data: in its directory entry, or in a record it points to, such as a Linux inode.`,
        ],
      },
      {
        title: "Operations on a file",
        points: [
          t`**Create** finds space for a new file and makes an entry for it in the directory.`,
          t`**Open** finds the file's entry once, so later reads and writes need not search again; **close** ends that use.`,
          t`**Read** and **write** take data from the file, or put data into it, at the current position.`,
          t`**Reposition** moves the current position to another place in the file, without reading or writing.`,
          t`**Delete** removes the file's directory entry and frees its space.`,
          t`**Truncate** erases the file's contents but keeps the file and its other attributes; only its size becomes zero.`,
        ],
      },
      {
        title: "Single-level and two-level directories",
        points: [
          t`A **single-level directory** keeps every file of every user in one list.`,
          t`So no two files in it may have the same name, even when two different users make them.`,
          t`A **two-level directory** gives each user a **user file directory (UFD)** holding only that user's files.`,
          t`A **master file directory (MFD)** lists the users and points to each one's UFD.`,
          t`So two users may each keep a file named marks.txt, but no user can make further directories inside a UFD.`,
        ],
      },
      {
        title: "Tree-structured directories",
        points: [
          t`A **tree-structured directory** lets a directory hold files and other directories, called **subdirectories**, to any depth.`,
          t`The top directory is the **root**, written / in Linux; every file lies on one path down from it.`,
          t`A **path name** lists the directories from the root down to the file, as /home/asha/cs/notes.txt.`,
          t`A file's name must be unique only within its own directory, so asha and ravi may each have a marks.txt.`,
          t`The **current directory** is the one a user is working in; a **relative path**, such as cs/notes.txt from asha, starts there.`,
        ],
        figure: treeFigure,
      },
      {
        title: "File access methods",
        points: [
          t`A **record** is one entry of a file, such as one student's marks; an **access method** is how records are reached.`,
          t`**Sequential access** reads the records one after another from the start, as on a magnetic tape.`,
          t`So to reach record 500 on a tape, the 499 records before it must be passed over.`,
          t`**Direct**, or **random**, **access** goes straight to any record by its number, in any order, as a disk allows.`,
          t`**Indexed access** keeps an **index**: keys (each record's, or the first in each block), each with a pointer to a disk block.`,
          t`The system searches the small index for the key, then reads that block directly; a disk supports all three methods.`,
        ],
      },
      {
        title: "Tracks and sectors",
        points: [
          t`Each surface of a disk is divided into **tracks**: rings that share one centre, round the spindle.`,
          t`Each track is divided into **sectors**, equal parts of the track.`,
          t`A sector, commonly 512 bytes (4,096 on many newer disks), is the smallest unit the disk reads or writes.`,
          t`A **read/write head** on an arm moves in and out across the surface to reach any track.`,
          t`So data is found by its surface, track and sector number, which the head can reach directly.`,
          t`The operating system records which sectors belong to which file.`,
        ],
        figure: surfaceFigure,
      },
      {
        title: "Platters, heads and cylinders",
        points: [
          t`A hard disk has one or more **platters**: rigid circular plates coated with magnetic material.`,
          t`The platters sit on one **spindle**, which spins them together at a fixed speed in **rpm**, revolutions per minute.`,
          t`Each platter has two surfaces, top and bottom, and each surface has its own read/write head.`,
          t`All the heads are fixed to one **arm assembly**, so they move in and out together.`,
          t`A **cylinder** is the set of tracks at the same distance from the centre on every surface.`,
          t`With the arm still, the heads are over one whole cylinder, so its tracks are read with no head movement.`,
        ],
        figure: cylinderFigure,
      },
      {
        title: "Seek time and latency",
        points: [
          t`**Seek time** is the time the head takes to move from its present track to the track holding the data.`,
          t`**Latency time**, or **rotational delay**, is the time for the required sector to rotate round under the head.`,
          t`The sector may be just arriving or almost a whole turn away; on average it is half a turn away.`,
          t`So the average latency is half the time of one rotation.`,
          t`One rotation takes $\frac{60}{\text{rpm}}$ s; a **millisecond** (ms) is a thousandth of a second.`,
          t`At 3,000 rpm a rotation takes $\frac{60}{3000}$ s $= 20$ ms, so the average latency is 10 ms.`,
        ],
      },
      {
        title: "Transfer time and access time",
        points: [
          t`**Seek time** comes first: the head moves to the track.`,
          t`**Latency** comes next: the disk waits for the required sector to come round.`,
          t`**Transmission time**, or **transfer time**, is the time to read or write the data once its sector reaches the head.`,
          t`**Access time**, the whole time to reach and read the data, $=$ seek time $+$ latency $+$ transmission time.`,
          t`Some books, Galvin among them, give the name access time, or positioning time, to seek time plus latency alone.`,
          t`One sector's transfer time is the rotation time divided by the number of sectors on the track.`,
        ],
        figure: accessFigure,
      },
    ],
    worked: {
      prompt: t`A disk spins at 12,000 rpm and has 50 sectors on each track; its average seek time is 4 ms. Find the average access time to read one sector.`,
      steps: [
        t`One rotation takes $\frac{60}{12000}$ s $= 0.005$ s, that is 5 ms.`,
        t`The average latency is half a rotation: $5 \div 2 = 2.5$ ms.`,
        t`One sector passes under the head in $5 \div 50 = 0.1$ ms: the transfer time.`,
        t`Access time $= 4 + 2.5 + 0.1$ $= 6.6$ ms.`,
      ],
      answer: t`The average access time is 6.6 ms: 4 ms of seek, 2.5 ms of latency and 0.1 ms of transfer.`,
    },
    visualSpec: t`Spin a disk and pick a sector: a timer splits the wait into seek time while the arm moves, latency while the sector comes round, and transfer time while it passes under the head.`,
  },
  misconceptions: [
    {
      id: "C03-M1",
      mistake: "Swaps seek time and latency: takes seek time to be the wait for the sector to rotate under the head, or gives the seek time as the latency.",
      remediation: "Seek time is the head moving across to the right track. Latency, or rotational delay, is the wait after that for the right sector to spin round under the head.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M2",
      mistake: "Mixes up transmission time with the other delays: takes reading the data and passing it to memory to be the seek time.",
      remediation: "Transmission (transfer) time is the time to read or write the data once its sector is under the head. Moving the head to the track is seek time; waiting for the sector is latency.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M3",
      mistake: "Thinks seek time is the whole access time, from the request until the data has been read.",
      remediation: "Seek time is only the head's move to the right track. The whole access time adds latency and transmission time to it.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M4",
      mistake: "Takes a full rotation as the average latency.",
      remediation: "The required sector may be just arriving or almost a whole turn away, so on average it is half a turn away: the average latency is half the time of one rotation.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M5",
      mistake: "Leaves latency out of the access time: thinks reading starts as soon as the head reaches the track.",
      remediation: "When the head reaches the track, the required sector is usually elsewhere on it, so the disk waits, on average half a turn. The time to read data = seek time + latency + transmission time.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M6",
      mistake: "Takes one sector's transfer time to be a whole rotation, as if the whole track had to pass under the head.",
      remediation: "Only the required sector must pass under the head. One sector's transfer time is the rotation time divided by the number of sectors on the track.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M7",
      mistake: "Reads rpm as revolutions per second, so takes one rotation to last 1/rpm of a second.",
      remediation: "rpm means revolutions per minute: one rotation takes 60 ÷ rpm seconds, which is 60,000 ÷ rpm milliseconds.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M8",
      mistake: "Thinks a cylinder is all the tracks on one surface.",
      remediation: "A cylinder runs down through the stack: it is the tracks at the same distance from the centre on every surface, one track on each surface.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M9",
      mistake: "Counts one surface per platter, forgetting that both sides are recorded, each with its own head.",
      remediation: "Each platter has two surfaces, top and bottom, each with its own head. A pack of p platters recorded on both sides has 2p surfaces, so each cylinder has 2p tracks.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M10",
      mistake: "Thinks a cylinder is every track on the disk pack.",
      remediation: "A cylinder is only the tracks under the heads at one arm position: one track on each surface. The pack has as many cylinders as there are tracks on a surface.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M11",
      mistake: "Thinks a single-level directory keeps a separate list of file names for each user, so two users may use the same name in it.",
      remediation: "A single-level directory is one list for all users, so every file name in it must be different. A separate list for each user comes with the two-level directory.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M12",
      mistake: "Mixes up the two-level and the tree-structured directory: gives the two-level one subdirectories to any depth, or thinks a tree stops at two levels.",
      remediation: "A two-level directory has just two levels: the master file directory and one user file directory per user. Subdirectories to any depth come with the tree-structured directory.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M13",
      mistake: "Thinks every file name must be unique across the whole disk, even in a tree-structured directory.",
      remediation: "In a tree, a name must be unique only within its own directory: /home/asha/marks.txt and /home/ravi/marks.txt are different files, told apart by their path names.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M14",
      mistake: "Mixes up sequential and direct access: thinks a magnetic tape can go straight to any record, as a disk can.",
      remediation: "A tape gives sequential access: to reach a record, every record before it is passed over. Going straight to any record, direct access, needs a direct-access device such as a disk.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M15",
      mistake: "Thinks the index of an indexed file holds the records themselves.",
      remediation: "The index holds only keys and pointers to blocks, not the records. The system searches the small index, then reads that block directly.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M16",
      mistake: "Thinks a file on a disk can be read only by direct access.",
      remediation: "A disk supports all three access methods: a program may read a disk file's records in order, sequentially, as well as go straight to any one of them.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C03-Q1",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/operating-system/2026 March 2924a040" },
      stem: t`In a disk-based file system, seek time is the time taken`,
      verify: { kind: "value", inputs: {  }, params: { q: "seek_def" } },
      options: [
        { key: "A", text: t`for the required sector to rotate round under the read/write head`, correct: false, misconceptionId: "C03-M1", value: "sector_rotates" },
        { key: "B", text: t`to read the data from the sector and pass it to main memory`, correct: false, misconceptionId: "C03-M2", value: "read_data" },
        { key: "C", text: t`for the read/write head to move to the track that holds the data`, correct: true, value: "head_to_track" },
        { key: "D", text: t`from the request until the data has been read into memory`, correct: false, misconceptionId: "C03-M3", value: "request_to_data" },
      ],
      solution: {
        steps: [
          t`Seek time is the head's movement: the arm carries the read/write head across to the track that holds the data.`,
          t`Waiting for the sector to rotate under the head is latency; reading the data off it is transmission time.`,
          t`The whole time from the request to the data is the access time, the sum of all three.`,
        ],
      },
    },
    {
      id: "C03-Q2",
      source: { kind: "authored" },
      stem: t`A disk spins at 7,500 rpm, and its average seek time is 5 ms. What is its average rotational latency?`,
      verify: { kind: "value", inputs: { rpm: "7500", seek: "5" }, params: { q: "latency" } },
      options: [
        { key: "A", text: t`4 ms`, correct: true, value: "4" },
        { key: "B", text: t`8 ms`, correct: false, misconceptionId: "C03-M4", value: "8" },
        { key: "C", text: t`about 0.067 ms`, correct: false, misconceptionId: "C03-M7", value: "1/15" },
        { key: "D", text: t`5 ms`, correct: false, misconceptionId: "C03-M1", value: "5" },
      ],
      solution: {
        steps: [
          t`One rotation takes $\frac{60}{7500}$ s $= 0.008$ s, that is 8 ms.`,
          t`On average the required sector is half a turn away, so the average latency is $8 \div 2 = 4$ ms.`,
          t`The seek time, 5 ms, is a different delay: the head's move to the track.`,
        ],
      },
    },
    {
      id: "C03-Q3",
      source: { kind: "authored" },
      stem: t`A disk spins at 6,000 rpm and has 25 sectors on each track; its average seek time is 8 ms. What is the average time to read one sector, from the request until the sector has been read?`,
      verify: { kind: "value", inputs: { rpm: "6000", sectors: "25", seek: "8" }, params: { q: "access" } },
      options: [
        { key: "A", text: t`18.4 ms`, correct: false, misconceptionId: "C03-M4", value: "92/5" },
        { key: "B", text: t`8.4 ms`, correct: false, misconceptionId: "C03-M5", value: "42/5" },
        { key: "C", text: t`23 ms`, correct: false, misconceptionId: "C03-M6", value: "23" },
        { key: "D", text: t`13.4 ms`, correct: true, value: "67/5" },
      ],
      solution: {
        steps: [
          t`One rotation takes $\frac{60}{6000}$ s $= 10$ ms, so the average latency is half of it, 5 ms.`,
          t`One sector passes under the head in $10 \div 25 = 0.4$ ms: the transfer time.`,
          t`Seek, latency and transfer together: $8 + 5 + 0.4$ $= 13.4$ ms.`,
        ],
      },
    },
    {
      id: "C03-Q4",
      source: { kind: "authored" },
      stem: t`A disk pack has 4 platters, each recorded on both surfaces, with 300 tracks on each surface. How many tracks make up one cylinder?`,
      verify: { kind: "value", inputs: { platters: "4", tracks: "300" }, params: { q: "cylinder" } },
      options: [
        { key: "A", text: t`300`, correct: false, misconceptionId: "C03-M8", value: "300" },
        { key: "B", text: t`8`, correct: true, value: "8" },
        { key: "C", text: t`2,400`, correct: false, misconceptionId: "C03-M10", value: "2400" },
        { key: "D", text: t`4`, correct: false, misconceptionId: "C03-M9", value: "4" },
      ],
      solution: {
        steps: [
          t`A cylinder is the set of tracks under the heads at one arm position: one track on every surface.`,
          t`4 platters recorded on both sides have $4 \times 2 = 8$ surfaces.`,
          t`So each cylinder has 8 tracks; the 300 tracks on each surface give the pack 300 cylinders.`,
        ],
      },
    },
    {
      id: "C03-Q5",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about directory structures is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "dirs" } },
      options: [
        { key: "A", text: t`A single-level directory keeps a separate list of file names for each user`, correct: false, misconceptionId: "C03-M11", value: "single_level_separate" },
        { key: "B", text: t`A two-level directory has a master file directory that points to each user's file directory`, correct: true, value: "two_level_mfd" },
        { key: "C", text: t`A tree-structured directory stops at two levels: a master directory and one directory per user`, correct: false, misconceptionId: "C03-M12", value: "tree_two_levels" },
        { key: "D", text: t`A tree-structured directory needs every file name to be unique across the whole disk`, correct: false, misconceptionId: "C03-M13", value: "tree_unique_names" },
      ],
      solution: {
        steps: [
          t`A two-level directory has a master file directory that lists the users and points to each user's file directory: correct.`,
          t`A single-level directory is one list for all users; a separate list for each user comes with the two-level directory.`,
          t`A tree goes to any depth, and needs a name to be unique only within its own directory.`,
        ],
      },
    },
    {
      id: "C03-Q6",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/operating-system/2026 March abeb871e" },
      stem: t`Which one of the following statements about file access methods is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "methods" } },
      options: [
        { key: "A", text: t`Direct access lets a program read record 70 first and record 12 next`, correct: true, value: "direct_any_order" },
        { key: "B", text: t`A file kept on a disk can be read by direct access but not sequentially`, correct: false, misconceptionId: "C03-M16", value: "disk_only_direct" },
        { key: "C", text: t`A magnetic tape lets the head go straight to any record it needs`, correct: false, misconceptionId: "C03-M14", value: "tape_direct" },
        { key: "D", text: t`The index of an indexed file holds the records themselves, sorted by key`, correct: false, misconceptionId: "C03-M15", value: "index_holds_records" },
      ],
      solution: {
        steps: [
          t`Direct access reaches any record by its number, in any order: correct.`,
          t`A tape is sequential: to reach a record, all the records before it are passed over.`,
          t`A disk file may also be read sequentially, and an index holds only keys and pointers to blocks, not the records.`,
        ],
      },
    },
  ],
};
