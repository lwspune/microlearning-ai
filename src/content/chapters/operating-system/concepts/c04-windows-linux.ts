import type { Concept, Figure, FigureElement, Pt } from "../../../types.ts";

const t = String.raw;

const box = (at: Pt, w: number, h: number, label: string, step?: number, tone?: FigureElement["tone"]): FigureElement => ({
  kind: "box", at, w, h, label, ...(step && { step }), ...(tone && { tone }),
});
const seg = (from: Pt, to: Pt, step?: number, tone?: FigureElement["tone"]): FigureElement => ({
  kind: "segment", from, to, ...(step && { step }), ...(tone && { tone }),
});
const rect = (x0: number, x1: number, y0: number, y1: number, step?: number, tone?: FigureElement["tone"]): FigureElement => ({
  kind: "area", points: [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], ...(step && { step }), ...(tone && { tone }),
});
const lab = (at: Pt, label: string, labelAt: FigureElement["labelAt"], step?: number, tone?: FigureElement["tone"]): FigureElement => ({
  kind: "label", at, label, labelAt, ...(step && { step }), ...(tone && { tone }),
});

/** A window on the desktop, its parts labelled: title bar with the three buttons, menu bar, toolbar, the two scroll bars, and the taskbar with the Start button and the window's own button. */
const windowFigure: Figure = {
  alt: "A window drawn on the desktop. Across its top is the title bar, showing marks – Notepad, with three buttons at its right end: Minimize, Maximize and Close. Below it is the menu bar, with File, Edit, View and Help, and below that the toolbar, a row of buttons such as Save and Print. A vertical scroll bar runs down the right edge of the work area and a horizontal one along its bottom, each with a scroll box; a label outside the window points to the horizontal one. Under the window, along the bottom of the screen, is the taskbar, with the Start button at its left and a button for Notepad, the open program.",
  axes: "none",
  view: { x: [-7.6, 9.6], y: [-5.5, 5] },
  elements: [
    seg([-7, -3.6], [-7, 4.2]),
    seg([2.2, -3.6], [2.2, 4.2]),
    seg([-7, -3.6], [2.2, -3.6]),
    seg([-7, 4.2], [2.2, 4.2]),
    lab([-3.8, -0.6], "Work area", "e", undefined, "muted"),
    box([-3.55, 3.75], 6.9, 0.9, "marks – Notepad", 1, "good"),
    lab([-3.55, 4.2], "Title bar", "n", 1),
    box([-2.4, 2.85], 9.2, 0.9, "File  Edit  View  Help", 2),
    lab([2.5, 2.85], "Menu bar", "e", 2),
    box([-2.4, 1.95], 9.2, 0.9, "Save  Print  Copy  Paste", 3),
    lab([2.5, 1.95], "Toolbar", "e", 3),
    rect(1.7, 2.2, -3.1, 1.5, 4, "muted"),
    rect(1.7, 2.2, 0, 1.2, 4, "good"),
    lab([2.5, -0.8], "Scroll bar", "e", 4),
    rect(-7, 1.7, -3.6, -3.1, 4, "muted"),
    rect(-6.3, -4.7, -3.6, -3.1, 4, "good"),
    { kind: "vector", from: [3.0, -3.95], to: [0.2, -3.35], step: 4 },
    lab([3.1, -3.95], "Scroll bar", "e", 4),
    box([0.28, 3.75], 0.76, 0.9, "−", 5),
    box([1.04, 3.75], 0.76, 0.9, "□", 5),
    box([1.8, 3.75], 0.76, 0.9, "×", 5, "bad"),
    lab([2.5, 3.75], "Min, Max, Close", "e", 5),
    box([-5.9, -4.9], 2.2, 0.8, "Start", 6),
    box([-2.8, -4.9], 3.8, 0.8, "Notepad", 6, "good"),
    box([4.3, -4.9], 10.2, 0.8, "Taskbar", 6),
    lab([5.6, -2.0], "Desktop", "e", 6, "muted"),
  ],
};

const KIDS: [number, string, number][] = [[-7.1, "bin", 2], [-4.25, "etc", 2], [-1.4, "home", 4], [1.4, "dev", 3], [4.25, "tmp", 3], [7.1, "usr", 3]];

/** The Linux directory tree: the root, /, with bin (holding ls), etc, home, dev, tmp and usr under it; home holds asha and ravi, and the path /home/asha is picked out. */
const treeFigure: Figure = {
  alt: "The Linux directory tree. At the top is the root directory, written /. Under it are six directories: bin, etc, home, dev, tmp and usr. Under bin is the command file ls. Under home are two users' home directories, asha and ravi. The line from the root down through home to asha is picked out and labelled /home/asha.",
  axes: "none",
  view: { x: [-8.6, 8.6], y: [-2, 4.4] },
  elements: [
    box([0, 3.6], 1.4, 0.9, "/"),
    lab([0.9, 3.6], "Root", "e", 1),
    ...KIDS.flatMap(([x, name, step]): FigureElement[] => [box([x, 1.4], 2.4, 0.9, name, step), seg([0, 3.15], [x, 1.85], step)]),
    box([-7.1, -0.8], 1.6, 0.9, "ls", 2),
    seg([-7.1, 0.95], [-7.1, -0.35], 2),
    box([-3.2, -0.8], 2.4, 0.9, "asha", 4),
    box([0.4, -0.8], 2.4, 0.9, "ravi", 4),
    seg([-1.4, 0.95], [-3.2, -0.35], 4),
    seg([-1.4, 0.95], [0.4, -0.35], 4),
    seg([0, 3.15], [-1.4, 1.85], 5, "good"),
    seg([-1.4, 0.95], [-3.2, -0.35], 5, "good"),
    lab([-3.2, -1.25], "/home/asha", "s", 5, "good"),
  ],
};

const PERM_FIG = "-rwxr-x---";
const px = (i: number) => Math.round((-5.4 + 1.2 * i) * 100) / 100;

/** The permission string -rwxr-x--- as ten boxes: the type character, then the owner's, the group's and others' three rights each, with r = 4, w = 2, x = 1 adding to 7, 5 and 0. */
const permFigure: Figure = {
  alt: "The string -rwxr-x--- written as ten boxes. The first box, the dash, is labelled Type. Under the next three, r w x, a bracket is labelled Owner, with the digit 7. Under the next three, r - x, a bracket is labelled Group, with 5. Under the last three, all dashes, a bracket is labelled Others, with 0. Above the boxes a key reads r = read, w = write, x = execute.",
  axes: "none",
  view: { x: [-6.6, 6.6], y: [-2.2, 2.4] },
  elements: [
    ...[...PERM_FIG].map((ch, i): FigureElement => box([px(i), 0.6], 1.15, 1.1, ch, 1, i === 0 ? "muted" : i <= 3 ? "good" : i <= 6 ? "accent" : "bad")),
    lab([px(0), 1.15], "Type", "n", 2),
    seg([-4.7, -0.15], [-1.3, -0.15], 3, "good"),
    seg([-1.1, -0.15], [2.3, -0.15], 3),
    seg([2.5, -0.15], [5.9, -0.15], 3, "bad"),
    lab([-3, -0.15], "Owner", "s", 3, "good"),
    lab([0.6, -0.15], "Group", "s", 3),
    lab([4.2, -0.15], "Others", "s", 3, "bad"),
    lab([1.2, 1.15], "r = read, w = write, x = execute", "n", 4),
    lab([-3, -1.2], "4 + 2 + 1 = 7", "s", 6, "good"),
    lab([0.6, -1.2], "4 + 1 = 5", "s", 6),
    lab([4.2, -1.2], "0", "s", 6, "bad"),
  ],
};

const BYTES: [number, string, string][] = [[-5.45, "48H", "Data"], [-1.95, "07H", "Attribute"], [1.95, "69H", "Data"], [5.45, "07H", "Attribute"]];

/** A bracket over or under one cell's pair of bytes, from x0 to x1 at height y, its ends turned towards the bytes by dy. */
const bracket = (x0: number, x1: number, y: number, dy: number, step: number): FigureElement[] => [
  seg([x0, y], [x1, y], step), seg([x0, y], [x0, y + dy], step), seg([x1, y], [x1, y + dy], step),
];

/** Two screen cells, H and i, and the four bytes of video RAM behind them: each cell's data byte (its ASCII code) and then its attribute byte. */
const vramFigure: Figure = {
  alt: "Two character cells at the start of the top row of the screen show H and i. Below is video RAM, drawn as four bytes in a row: 48H, the ASCII code of H, labelled Data; 07H, labelled Attribute; 69H, the code of i, labelled Data; and 07H, labelled Attribute. An arrow from each screen cell ends on a bracket over that cell's two bytes. Under the bytes, brackets label the first pair cell 0 (offsets 0–1) and the second cell 1 (offsets 2–3).",
  axes: "none",
  view: { x: [-7.6, 7.6], y: [-2.9, 3] },
  elements: [
    box([-0.6, 2.2], 1.2, 1.1, "H"),
    box([0.6, 2.2], 1.2, 1.1, "i"),
    lab([1.3, 2.2], "Screen cells", "e", undefined, "muted"),
    lab([-7.3, 1.2], "Video RAM", "e", 4, "muted"),
    ...bracket(-7, -0.4, 0.45, -0.25, 4),
    ...bracket(0.4, 7, 0.45, -0.25, 4),
    { kind: "vector", from: [-0.6, 1.65], to: [-3.7, 0.45], step: 4 },
    { kind: "vector", from: [0.6, 1.65], to: [3.7, 0.45], step: 4 },
    ...BYTES.flatMap(([x, v, role]): FigureElement[] => [
      box([x, -0.4], 3.3, 1.1, v, 4, role === "Data" ? "good" : "accent"),
      lab([x, -0.95], role, "s", 4),
    ]),
    ...bracket(-7, -0.4, -1.95, 0.25, 6),
    ...bracket(0.4, 7, -1.95, 0.25, 6),
    lab([-3.7, -1.95], "cell 0 (offsets 0–1)", "s", 6, "muted"),
    lab([3.7, -1.95], "cell 1 (offsets 2–3)", "s", 6, "muted"),
  ],
};

const BITS = [7, 6, 5, 4, 3, 2, 1, 0];
const bx = (b: number) => Math.round((-5.25 + 1.5 * (7 - b)) * 100) / 100;
const RGB: Record<number, string> = { 6: "R", 5: "G", 4: "B", 2: "R", 1: "G", 0: "B" };

/** The attribute byte's eight bits, 7 at the left: blink, the background's R G B, intensity, the foreground's R G B; then 1EH filled in as 0001 1110. */
const attrFigure: Figure = {
  alt: "The attribute byte as eight boxes, numbered 7 at the left down to 0 at the right. Bit 7 is labelled Blink; bits 6, 5 and 4 are R, G and B of the Background; bit 3 is labelled Bright, for intensity; bits 2, 1 and 0 are R, G and B of the Foreground. Last, a second row of eight boxes under them holds 0 0 0 1 1 1 1 0, labelled 1EH, bright yellow on blue.",
  axes: "none",
  view: { x: [-6.4, 6.4], y: [-3.8, 1.1] },
  elements: [
    ...BITS.map((b): FigureElement => box([bx(b), 0.3], 1.5, 1.1, String(b), 1, "muted")),
    ...[2, 1, 0].map((b) => lab([bx(b), -0.25], RGB[b], "s", 2, "good")),
    lab([bx(1), -0.85], "Foreground", "s", 2, "good"),
    lab([bx(3), -0.85], "Bright", "s", 3),
    ...[6, 5, 4].map((b) => lab([bx(b), -0.25], RGB[b], "s", 4, "accent")),
    lab([bx(5), -0.85], "Background", "s", 4, "accent"),
    lab([bx(7), -0.85], "Blink", "s", 5, "bad"),
    ...BITS.map((b) => box([bx(b), -2.5], 1.5, 1.1, "00011110"[7 - b], 6)),
    lab([0, -3.05], "1EH: bright yellow on blue", "s", 6),
  ],
};

export const c04: Concept = {
  id: "C04",
  status: "approved",
  hook: {
    prompt: t`On a Linux computer, typing ls lists your files. Typing LS, the same letters in capitals, gives "command not found". Why?`,
    reveal: t`Linux is **case-sensitive**: it treats capital and small letters as different. Its commands are named in small letters, so LS is a different name, and no command has it.`,
  },
  explanation: {
    intuition: [
      t`The way a user gives orders to the operating system, and sees its replies, is its **user interface**.`,
      t`In a **command-line interface (CLI)**, the user types each command, as in MS-DOS or a Linux shell.`,
      t`In a **graphical user interface (GUI)**, the user points at pictures on the screen and clicks instead.`,
      t`**Windows** is Microsoft's GUI operating system; Microsoft sells it and keeps its program code private.`,
      t`**Linux** is a free, open-source operating system that many users can share at once.`,
      t`Either way, what the screen shows is kept in **video RAM**, memory that the display hardware reads to draw it.`,
    ],
    formal: [
      {
        title: "GUI and command line",
        points: [
          t`A **GUI** shows programs and files as pictures: windows, icons, menus and a pointer, together called **WIMP**.`,
          t`A **window** is a framed area of the screen in which one program or document is shown.`,
          t`An **icon** is a small picture that stands for a program, a file, a folder or a device.`,
          t`A **menu** is a list of commands to choose from; the **pointer** is the arrow the mouse moves.`,
          t`In a **CLI** the user types commands at a **prompt**, and must remember each command's name and form.`,
          t`A GUI is easier to learn; a CLI needs less memory, and an expert can do some jobs faster with it.`,
        ],
      },
      {
        title: "Desktop, taskbar and dialog boxes",
        points: [
          t`The **desktop** is the screen Windows shows once it has started; windows and icons lie on it.`,
          t`Double-clicking a desktop icon, such as the Recycle Bin, opens its program, folder or file.`,
          t`The **taskbar** is a bar, usually along the bottom of the screen, with a button for each open program.`,
          t`Clicking a program's taskbar button brings its window to the front.`,
          t`The **Start button** on the taskbar opens the **Start menu**: the installed programs, the settings and the option to shut down.`,
          t`A **dialog box** is a small window that asks for a choice or for information, as Save As does, with OK and Cancel.`,
        ],
      },
      {
        title: "The parts of a window",
        points: [
          t`The **title bar**, across the top, shows the program's name and the open document's; dragging it moves the window.`,
          t`The **menu bar**, just below it, lists menus such as File, Edit and Help; clicking one opens its commands.`,
          t`The **toolbar** is a row of small buttons, each a shortcut for a common command such as Save or Print.`,
          t`**Scroll bars** appear when the contents do not fit; dragging the scroll box brings the hidden part into view.`,
          t`**Maximize** makes the window fill the screen; **Restore** then takes its place and returns the window to its old size.`,
          t`**Minimize** shrinks the window to a button on the taskbar, the program still running; **Close** shuts the window.`,
        ],
        figure: windowFigure,
      },
      {
        title: "Features of Windows",
        points: [
          t`**Multitasking**: several programs stay open and run at once, each in its own window.`,
          t`**Plug and play**: Windows detects a newly connected device and sets up its **driver**, the program that works the device, itself.`,
          t`A **folder** is Windows' name for a directory: it holds files and other folders.`,
          t`**File Explorer** (Windows Explorer in older versions) shows the drives, folders and files, and lets the user copy, move, rename and delete them.`,
          t`**Control Panel** (with the Settings app in Windows 10 and 11) is where the system's settings are changed: display, devices, user accounts and programs.`,
          t`Windows is **proprietary**: Microsoft keeps its source code, and users buy a licence to use it.`,
        ],
      },
      {
        title: "Linux: free and open source",
        points: [
          t`Linus Torvalds released the first version of Linux in 1991, as a free system that works like Unix.`,
          t`**Source code** is a program as its authors wrote it; **open source** means anyone may read, change and share it.`,
          t`**Free** here means free to copy, change and pass on, as well as free of a licence fee.`,
          t`**Multiuser**: many users, each with an account and a password, can use one Linux computer at the same time.`,
          t`**Multitasking**: each of those users can run several programs at once.`,
          t`**Portable**: Linux runs on many kinds of hardware, from phones to the largest computers.`,
        ],
      },
      {
        title: "The kernel and the shell",
        points: [
          t`The **kernel** is the core of Linux: it manages the processor, memory, files and devices.`,
          t`Programs reach the hardware only through the kernel, by system calls.`,
          t`The **shell** is the **command interpreter**: it reads each command the user types and has the kernel carry it out.`,
          t`bash is the commonest Linux shell; it shows a prompt when it is ready for the next command.`,
          t`So the user talks to the shell, the shell to the kernel, and the kernel to the hardware.`,
          t`Linux also has graphical desktops, such as GNOME and KDE, which run on the same kernel.`,
        ],
      },
      {
        title: "The directory tree",
        points: [
          t`Linux keeps every file in one tree of directories, which starts at the **root** directory, written /.`,
          t`Under the root, /bin holds commands such as ls, and /etc holds the system's settings files.`,
          t`/dev holds files that stand for devices, /tmp holds temporary files, and /usr holds installed programs.`,
          t`/home holds one directory for each user, such as /home/asha: that user's **home directory**.`,
          t`A path that starts with / is read from the root; one without it starts from the current directory.`,
        ],
        figure: treeFigure,
      },
      {
        title: "Commands for directories",
        points: [
          t`Commands are typed at the shell's prompt in small letters, since Linux names are case-sensitive.`,
          t`pwd, **print working directory**, shows the full path of the current directory.`,
          t`ls lists the files and directories in the current directory; ls -l adds each one's permissions, owner, size and date.`,
          t`cd name makes name the current directory; cd .. moves up one level, and cd alone goes to the home directory.`,
          t`mkdir name makes a new directory in the current one, without moving into it.`,
          t`cat file, short for concatenate, shows a file's contents on the screen; given two files, it joins them.`,
        ],
      },
      {
        title: "Commands for files",
        points: [
          t`cp a b copies file a to b: afterwards both files exist, with the same contents.`,
          t`mv a b moves, or renames, file a to b: afterwards only b exists.`,
          t`rm a removes file a; it does not go to a Recycle Bin, so rm cannot be undone.`,
          t`chmod changes a file's permissions; only its owner, or the superuser, called root, may do so.`,
        ],
      },
      {
        title: "File permissions",
        points: [
          t`In ls -l, each file's line starts with ten characters, such as -rwxr-x---.`,
          t`The first gives the file's type: - for an ordinary file, d for a directory.`,
          t`The other nine are three sets of three: for the file's **owner**, its **group** of users, and all **others**.`,
          t`In each set, r is read, w is write (change), x is execute (run), and - means that right is refused.`,
          t`So -rwxr-x--- lets the owner read, change and run the file, the group read and run it, and others nothing.`,
          t`chmod sets the rights by digits, adding r = 4, w = 2 and x = 1 for each set: chmod 750 gives rwxr-x---.`,
        ],
        figure: permFigure,
      },
      {
        title: "Video RAM",
        points: [
          t`**Video RAM** is the memory that holds what the screen shows; the **display adapter** reads it again and again to draw the screen.`,
          t`So a program changes the display simply by writing into video RAM.`,
          t`In the usual colour text mode the screen is 80 columns by 25 rows of character cells: 2,000 cells.`,
          t`Each cell takes two bytes: first the **data byte**, the character's ASCII code, then its **attribute byte**.`,
          t`So the screen takes 4,000 bytes; in colour text mode video RAM starts at address B800:0000 (monochrome text mode starts at B000:0000).`,
          t`With rows and columns counted from 0, the cell at row r, column c has its data byte at offset $2(80r + c)$.`,
        ],
        figure: vramFigure,
      },
      {
        title: "The attribute byte",
        points: [
          t`The **attribute byte** sets how its character looks: its colours, its brightness and whether it blinks.`,
          t`Bits 2, 1 and 0 give the **foreground** colour, the character's own, as red, green and blue.`,
          t`Bit 3 is **intensity**: 1 makes the foreground colour bright.`,
          t`Bits 6, 5 and 4 give the **background** colour, behind the character, again as red, green and blue.`,
          t`Bit 7, when it is 1, makes the character **blink** (by default; the adapter can instead use it for a bright background).`,
          t`So 1EH, 0001 1110, is bright red and green, that is yellow, on a blue background.`,
        ],
        figure: attrFigure,
      },
    ],
    worked: {
      prompt: t`In 80 × 25 colour text mode, a program wants a red character, not bright and not blinking, on a white background, at row 1, column 4 (counted from 0). Find the offsets of its two bytes and the attribute byte.`,
      steps: [
        t`Count the cells along the rows: $80 \times 1 + 4 = 84$ cells come before it.`,
        t`Each cell takes two bytes, so its data byte is at $2 \times 84 = 168$ and its attribute byte at 169.`,
        t`Foreground red is 100 in bits 2, 1, 0; not bright, so bit 3 is 0.`,
        t`Background white (light grey on screen) is 111 in bits 6, 5, 4; no blinking, so bit 7 is 0: 0111 0100, which is 74H.`,
      ],
      answer: t`The data byte is at offset 168 and the attribute byte, 74H, at offset 169.`,
    },
    visualSpec: t`Click the parts of a window to name them, type commands into a pretend shell to walk the directory tree, and tick r, w and x boxes to watch the chmod digits change.`,
  },
  misconceptions: [
    {
      id: "C04-M1",
      mistake: "Swaps the title bar and the menu bar: thinks the menu bar shows the program's name and moves the window.",
      remediation: "The title bar, across the top, shows the program's and document's names, and dragging it moves the window. The menu bar, just below it, lists menus such as File and Edit.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M2",
      mistake: "Thinks a scroll bar changes the window's size.",
      remediation: "A scroll bar keeps the window's size and moves its contents: dragging the scroll box or clicking the arrows brings the hidden part into view. A window is resized by dragging its border, or with Maximize and Restore.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M3",
      mistake: "Swaps Maximize and Restore: thinks Restore makes a window fill the screen.",
      remediation: "Maximize makes a window fill the screen. Restore appears in its place once the window is maximized, and returns the window to the size it had before.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M4",
      mistake: "Takes Windows to be a command-line system, as MS-DOS was, without windows, icons and a pointer.",
      remediation: "Windows is a graphical user interface: the user works with windows, icons, menus and a pointer. Typing every command is the command-line way, as in MS-DOS.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M5",
      mistake: "Thinks Windows runs only one program at a time.",
      remediation: "Windows multitasks: several programs stay open and run at once, each in its own window, and the taskbar has a button for each.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C04-M6",
      mistake: "Thinks every new device must be set up by hand, not knowing plug and play.",
      remediation: "With plug and play, Windows detects a newly connected device and sets up its driver itself, so the device works without the user setting it up by hand.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M7",
      mistake: "Swaps Windows and Linux: takes Linux to be sold under a licence with its source code kept secret.",
      remediation: "Linux is free and open source: anyone may read, change and share its source code. It is Windows that is proprietary, sold under licence with its code kept by Microsoft.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M8",
      mistake: "Thinks Linux can be used only by typing commands.",
      remediation: "Linux has a shell for typed commands, and graphical desktops such as GNOME and KDE as well, with windows, icons and menus.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M9",
      mistake: "Swaps the kernel and the shell.",
      remediation: "The shell is the command interpreter: it reads the commands the user types. The kernel is the core that manages the processor, memory, files and devices, and the shell has it carry the commands out.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M10",
      mistake: "Reads the three chmod digits in the wrong order, as others, group, owner.",
      remediation: "The digits go in the same order as the sets in ls -l: owner first, then group, then others.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M11",
      mistake: "Gives the rights the wrong weights: r = 1, w = 2, x = 4.",
      remediation: "Read is the largest: r = 4, w = 2, x = 1, the order they are written in. So rw- is 4 + 2 = 6, and r-- is 4.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M12",
      mistake: "Swaps the weights of write and execute: w = 1, x = 2.",
      remediation: "In rwx the weights fall from left to right: r = 4, w = 2, x = 1. So rw- is 6 and r-x is 5.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M13",
      mistake: "Takes a name without a leading / to start from the root, not from the current directory.",
      remediation: "Only a path that starts with / is read from the root. A plain name, as in mkdir cs or cd cs, means a directory inside the current one.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M14",
      mistake: "Thinks mkdir also moves the user into the directory it makes.",
      remediation: "mkdir only makes the directory; the current directory stays the same. It takes cd to move into the new directory.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M15",
      mistake: "Thinks pwd prints only the current directory's own name.",
      remediation: "pwd prints the full path of the current directory, from the root down, such as /home/asha.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M16",
      mistake: "Swaps the foreground and background fields of the attribute byte.",
      remediation: "The foreground, the character's own colour, is in bits 2, 1, 0; the background is in bits 6, 5, 4.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M17",
      mistake: "Reads the colour bits in the order blue, green, red.",
      remediation: "In each colour field the highest bit is red, then green, then blue: red alone is 100, blue alone is 001.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M18",
      mistake: "Swaps the blink and intensity bits: puts intensity in bit 7 and blink in bit 3.",
      remediation: "Bit 7 is blink and bit 3 is intensity, the bit just above the foreground colour that it brightens.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C04-Q1",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/operating-system/2023 March 4ea93300" },
      stem: t`Which one of the following statements about the parts of a window is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "window" } },
      options: [
        { key: "A", text: t`The menu bar shows the program's name, and dragging it moves the window`, correct: false, misconceptionId: "C04-M1", value: "menu_bar_name" },
        { key: "B", text: t`Minimize shrinks the window to a taskbar button; the program runs on`, correct: true, value: "minimize_taskbar" },
        { key: "C", text: t`Clicking a scroll bar's arrows makes the window larger or smaller`, correct: false, misconceptionId: "C04-M2", value: "scroll_resizes" },
        { key: "D", text: t`Restore makes a window fill the whole screen, hiding the desktop`, correct: false, misconceptionId: "C04-M3", value: "restore_fills" },
      ],
      solution: {
        steps: [
          t`Minimize shrinks the window to a button on the taskbar; the program goes on running: correct.`,
          t`The title bar, not the menu bar, shows the name and moves the window; scroll bars move the contents, not the window's edges.`,
          t`Maximize fills the screen; Restore returns a maximized window to its old size.`,
        ],
      },
    },
    {
      id: "C04-Q2",
      source: { kind: "authored" },
      stem: t`Which one of the following is NOT a feature of Windows?`,
      verify: { kind: "value", inputs: {  }, params: { q: "windows_not" } },
      options: [
        { key: "A", text: t`A graphical user interface of windows, icons, menus and a pointer`, correct: false, misconceptionId: "C04-M4", value: "gui_wimp" },
        { key: "B", text: t`Several programs open and running at once, each in its own window`, correct: false, misconceptionId: "C04-M5", value: "multitasking_windows" },
        { key: "C", text: t`A newly connected device detected and its driver set up by plug and play`, correct: false, misconceptionId: "C04-M6", value: "plug_and_play" },
        { key: "D", text: t`Source code published free, for any user to change and share`, correct: true, value: "open_source" },
      ],
      solution: {
        steps: [
          t`Windows is a GUI system, it multitasks, and plug and play sets up new devices: all three are its features.`,
          t`Windows is proprietary: Microsoft keeps its source code, and users buy a licence.`,
          t`Code that anyone may change and share is open source, a feature of Linux, not of Windows.`,
        ],
      },
    },
    {
      id: "C04-Q3",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/operating-system/2026 March 46ba2d6d" },
      stem: t`Which one of the following statements about Linux is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "linux" } },
      options: [
        { key: "A", text: t`Its maker sells it under a licence and keeps its source code secret`, correct: false, misconceptionId: "C04-M7", value: "licence_secret" },
        { key: "B", text: t`It can be worked only by typed commands, as it has no graphical desktop`, correct: false, misconceptionId: "C04-M8", value: "commands_only" },
        { key: "C", text: t`Its kernel reads the typed commands, and its shell manages memory and devices`, correct: false, misconceptionId: "C04-M9", value: "kernel_reads_commands" },
        { key: "D", text: t`Many users, each with an account, can use one computer at once`, correct: true, value: "multiuser" },
      ],
      solution: {
        steps: [
          t`Linux is multiuser: many users, each with an account, can use one computer at once: correct.`,
          t`It is free and open source, and it has graphical desktops such as GNOME and KDE as well as the shell.`,
          t`The shell reads the typed commands; the kernel manages the processor, memory, files and devices.`,
        ],
      },
    },
    {
      id: "C04-Q4",
      source: { kind: "authored" },
      stem: t`In ls -l, a shared file shows the permissions -rw-rw-r--. Which number gives it exactly these permissions with chmod?`,
      verify: { kind: "value", inputs: {  }, params: { q: "octal" } },
      options: [
        { key: "A", text: t`466`, correct: false, misconceptionId: "C04-M10", value: "466" },
        { key: "B", text: t`331`, correct: false, misconceptionId: "C04-M11", value: "331" },
        { key: "C", text: t`664`, correct: true, value: "664" },
        { key: "D", text: t`554`, correct: false, misconceptionId: "C04-M12", value: "554" },
      ],
      solution: {
        steps: [
          t`After the type character, the sets are rw- for the owner, rw- for the group and r-- for others.`,
          t`With r = 4, w = 2, x = 1: rw- is $4 + 2 = 6$, and r-- is 4.`,
          t`In the order owner, group, others, the number is 664.`,
        ],
      },
    },
    {
      id: "C04-Q5",
      source: { kind: "authored" },
      stem: t`Asha's current directory is /home/asha. She types mkdir cs, then cd cs, then pwd. What does pwd print?`,
      verify: { kind: "value", inputs: {  }, params: { q: "pwd" } },
      options: [
        { key: "A", text: t`/cs`, correct: false, misconceptionId: "C04-M13", value: "path_cs" },
        { key: "B", text: t`/home/asha/cs/cs`, correct: false, misconceptionId: "C04-M14", value: "path_home_asha_cs_cs" },
        { key: "C", text: t`cs`, correct: false, misconceptionId: "C04-M15", value: "name_cs" },
        { key: "D", text: t`/home/asha/cs`, correct: true, value: "path_home_asha_cs" },
      ],
      solution: {
        steps: [
          t`mkdir cs makes the directory cs inside /home/asha; Asha stays in /home/asha.`,
          t`cd cs moves her into it, since a name without a leading / starts from the current directory.`,
          t`pwd prints the full path of where she now is: /home/asha/cs.`,
        ],
      },
    },
    {
      id: "C04-Q6",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/operating-system/2023 March 13c98351" },
      stem: t`In colour text mode, which attribute byte shows a bright white character on a red background, not blinking?`,
      verify: { kind: "value", inputs: { fg: "7", bg: "4", bright: "1", blink: "0" }, params: { q: "attr" } },
      options: [
        { key: "A", text: t`7CH`, correct: false, misconceptionId: "C04-M16", value: "x7ch" },
        { key: "B", text: t`4FH`, correct: true, value: "x4fh" },
        { key: "C", text: t`C7H`, correct: false, misconceptionId: "C04-M18", value: "xc7h" },
        { key: "D", text: t`1FH`, correct: false, misconceptionId: "C04-M17", value: "x1fh" },
      ],
      solution: {
        steps: [
          t`Foreground white is red, green and blue together, 111 in bits 2, 1, 0; bright sets bit 3 to 1.`,
          t`Background red is 100 in bits 6, 5, 4; no blinking, so bit 7 is 0.`,
          t`The byte is 0100 1111, which is 4FH.`,
        ],
      },
    },
  ],
};
