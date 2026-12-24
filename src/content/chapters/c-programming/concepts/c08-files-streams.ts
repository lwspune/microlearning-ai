import type { Concept, Figure } from "../../../types.ts";
import { t } from "../../../rawText.ts";

/** The stream classes: ios at the top, istream and ostream under it, iostream under both, the file classes below. */
const hierarchyFigure: Figure = {
  alt: "A class tree. ios at the top. Under it, istream on the left and ostream on the right. Under both, iostream; these four come from <iostream>. At the bottom, ifstream under istream, fstream under iostream and ofstream under ostream, all from <fstream>. A separate box, filebuf, also from <fstream>, sits at the top right.",
  axes: "none",
  view: { x: [0, 30], y: [-0.6, 13.2] },
  elements: [
    { kind: "box", at: [15, 10.6], w: 6, h: 1.4, label: "ios", step: 1 },
    { kind: "box", at: [6, 7.9], w: 8, h: 1.4, label: "istream", step: 2 },
    { kind: "box", at: [24, 7.9], w: 8, h: 1.4, label: "ostream", step: 2 },
    { kind: "segment", from: [13.5, 9.9], to: [7, 8.6], step: 2 },
    { kind: "segment", from: [16.5, 9.9], to: [23, 8.6], step: 2 },
    { kind: "box", at: [15, 5.2], w: 9, h: 1.4, label: "iostream", step: 3 },
    { kind: "segment", from: [8.5, 7.2], to: [12.5, 5.9], step: 3 },
    { kind: "segment", from: [21.5, 7.2], to: [17.5, 5.9], step: 3 },
    { kind: "label", at: [15, 7.2], label: "<iostream>", tone: "muted", step: 3 },
    { kind: "box", at: [5, 2], w: 8, h: 1.4, label: "ifstream", tone: "good", step: 4 },
    { kind: "box", at: [15, 2], w: 8, h: 1.4, label: "fstream", tone: "good", step: 4 },
    { kind: "box", at: [25, 2], w: 8, h: 1.4, label: "ofstream", tone: "good", step: 4 },
    { kind: "segment", from: [4, 7.2], to: [4, 2.7], step: 4 },
    { kind: "segment", from: [15, 4.5], to: [15, 2.7], step: 4 },
    { kind: "segment", from: [26, 7.2], to: [26, 2.7], step: 4 },
    { kind: "label", at: [15, 0.9], label: "<fstream>", labelAt: "s", tone: "muted", step: 4 },
    { kind: "box", at: [25.5, 12.2], w: 7, h: 1.4, label: "filebuf", tone: "muted", step: 6 },
    { kind: "label", at: [25.5, 11.4], label: "<fstream>", labelAt: "s", tone: "muted", step: 6 },
  ],
};

/** What opening an existing file does to its old text: ios::out erases it, ios::app keeps it and adds at the end. */
const modesFigure: Figure = {
  alt: "A box holding the lines Mon and Tue, the file days.txt before. An arrow marked ios::out leads to a box holding only the line Wed, marked old text erased. An arrow marked ios::app leads to a box holding Mon, Tue and Wed, marked added at the end.",
  axes: "none",
  view: { x: [0, 30], y: [2, 10.8] },
  elements: [
    { kind: "label", at: [15, 9.5], label: "days.txt before", labelAt: "n", tone: "muted", step: 1 },
    { kind: "box", at: [15, 8.4], w: 12, h: 1.4, label: "Mon, Tue", step: 1 },
    { kind: "vector", from: [12, 7.7], to: [7, 5.2], tone: "bad", step: 2 },
    { kind: "label", at: [8.8, 6.6], label: "ios::out", labelAt: "w", tone: "bad", step: 2 },
    { kind: "box", at: [7, 4.4], w: 10, h: 1.4, label: "Wed", tone: "bad", step: 2 },
    { kind: "label", at: [7, 3.6], label: "old text erased", labelAt: "s", tone: "bad", step: 2 },
    { kind: "vector", from: [18, 7.7], to: [23, 5.2], tone: "good", step: 3 },
    { kind: "label", at: [21.2, 6.6], label: "ios::app", labelAt: "e", tone: "good", step: 3 },
    { kind: "box", at: [23, 4.4], w: 12, h: 1.4, label: "Mon, Tue, Wed", tone: "good", step: 3 },
    { kind: "label", at: [23, 3.6], label: "added at the end", labelAt: "s", tone: "good", step: 3 },
  ],
};

/** The get pointer on a 6-byte file: positions from 0, seekg(2), then tellg() after one get(), and ios::beg, ios::end. */
const pointerFigure: Figure = {
  alt: "Six boxes holding the bytes S, T, R, E, A, M of a file, numbered 0 to 5 below. An arrow marked seekg(2) points down at R, byte 2. A second arrow, marked after get(): tellg() is 3, points at E, byte 3, where the get pointer stands after reading R. Below the strip, ios::beg marks the left edge before byte 0 and ios::end the right edge after byte 5.",
  axes: "none",
  view: { x: [0, 30], y: [1.2, 11.6] },
  elements: [
    { kind: "box", at: [5, 6], w: 4, h: 2, label: "S", step: 1 },
    { kind: "box", at: [9, 6], w: 4, h: 2, label: "T", step: 1 },
    { kind: "box", at: [13, 6], w: 4, h: 2, label: "R", step: 1 },
    { kind: "box", at: [17, 6], w: 4, h: 2, label: "E", step: 1 },
    { kind: "box", at: [21, 6], w: 4, h: 2, label: "A", step: 1 },
    { kind: "box", at: [25, 6], w: 4, h: 2, label: "M", step: 1 },
    { kind: "label", at: [5, 4.8], label: "0", labelAt: "s", tone: "muted", step: 2 },
    { kind: "label", at: [9, 4.8], label: "1", labelAt: "s", tone: "muted", step: 2 },
    { kind: "label", at: [13, 4.8], label: "2", labelAt: "s", tone: "muted", step: 2 },
    { kind: "label", at: [17, 4.8], label: "3", labelAt: "s", tone: "muted", step: 2 },
    { kind: "label", at: [21, 4.8], label: "4", labelAt: "s", tone: "muted", step: 2 },
    { kind: "label", at: [25, 4.8], label: "5", labelAt: "s", tone: "muted", step: 2 },
    { kind: "vector", from: [13, 9.6], to: [13, 7.1], tone: "accent", step: 3 },
    { kind: "label", at: [12.6, 9.6], label: "seekg(2)", labelAt: "w", tone: "accent", step: 3 },
    { kind: "vector", from: [21.5, 9.4], to: [17.4, 7.1], tone: "good", step: 4 },
    { kind: "label", at: [21.5, 9.6], label: "after get(): tellg() is 3", labelAt: "n", tone: "good", step: 4 },
    { kind: "vector", from: [3, 2.6], to: [3, 4.8], tone: "muted", step: 5 },
    { kind: "label", at: [3, 2.6], label: "ios::beg", labelAt: "s", tone: "muted", step: 5 },
    { kind: "vector", from: [27, 2.6], to: [27, 4.8], tone: "muted", step: 5 },
    { kind: "label", at: [27, 2.6], label: "ios::end", labelAt: "s", tone: "muted", step: 5 },
  ],
};

export const c08: Concept = {
  id: "C08",
  status: "approved",
  hook: {
    prompt: t`A diary program runs once a day. Each run does only this, where \`entry\` holds that day's line:

\`\`\`cpp
ofstream f("diary.txt");
f << entry << "\n";
f.close();
\`\`\`

After seven days, how many lines does \`diary.txt\` hold?`,
    reveal: t`One: today's. An \`ofstream\` opens in \`ios::out\` mode, which erases an existing file before writing to it. To keep the old lines and add the new one at the end, open it with \`ios::app\`: \`ofstream f("diary.txt", ios::app);\`.`,
  },
  explanation: {
    intuition: [
      t`A **file** keeps data on a disk after the program ends, so a later run can read it back.`,
      t`C++ treats a file the way it treats the keyboard and the screen: as a **stream** of bytes.`,
      t`You make a stream object, tie it to a file name, then use \`>>\` and \`<<\` on it as on \`cin\` and \`cout\`.`,
      t`How you open a file decides what happens to its old data: erased, or kept and added to.`,
      t`A loop that reads a file must stop exactly when the data runs out, not one pass later.`,
    ],
    formal: [
      {
        title: "Streams",
        points: [
          t`A **stream** is a sequence of bytes flowing between a program and a device or a file.`,
          t`An **input stream** brings data into the program; an **output stream** carries data out of it.`,
          t`\`cin\` is an input stream from the keyboard; \`cout\` is an output stream to the screen.`,
          t`A **file** is data stored on a disk under a name, such as \`marks.txt\`.`,
          t`A program reads a file through an input stream and writes a file through an output stream.`,
        ],
      },
      {
        title: "The stream class hierarchy",
        points: [
          t`\`ios\` is the base class of the stream classes (in standard C++ it is built on \`ios_base\`); it holds format settings and state.`,
          t`\`istream\` adds input (\`>>\`, \`get()\`, \`getline()\`, \`read()\`); \`ostream\` adds output (\`<<\`, \`put()\`, \`write()\`).`,
          t`\`iostream\` inherits from both, so it can do input and output; these four come from \`<iostream>\`.`,
          t`\`ifstream\` (input), \`ofstream\` (output) and \`fstream\` (both) come from \`<fstream>\`, derived from \`istream\`, \`ostream\` and \`iostream\`.`,
          t`So \`fin >> x\` and \`fout << x\` work on files just as they work on \`cin\` and \`cout\`.`,
          t`\`filebuf\`, also from \`<fstream>\`, sets up the buffers that the file streams read and write through; it has \`open()\` and \`close()\` as members.`,
        ],
        figure: hierarchyFigure,
      },
      {
        title: "Opening and closing a file",
        points: [
          t`**Opening** a file links a stream object to a file name on the disk.`,
          t`With the **constructor**, \`ofstream fout("marks.txt");\` creates the object and opens the file at once.`,
          t`With **open()**, \`ofstream fout;\` then \`fout.open("marks.txt");\` opens it later; one object can open several files in turn, closing each before the next.`,
          t`\`fout.close();\` disconnects the file and writes out whatever is still waiting in the buffer.`,
          t`A file is also closed when its stream object is destroyed, as at the end of \`main\`.`,
          t`If a file cannot be opened, the stream tests false, so \`if (!fin)\` catches a missing input file.`,
        ],
      },
      {
        title: "File modes",
        points: [
          t`A **file mode** is a second argument to the constructor or to \`open()\` that says how the file is opened.`,
          t`\`ios::in\` opens a file for reading, \`ios::out\` for writing, and \`ios::app\` adds all output at the end.`,
          t`\`ios::ate\` puts the pointer at the end on opening, but it may then be moved anywhere in the file.`,
          t`\`ios::binary\` reads and writes the bytes unchanged; \`ios::trunc\` erases the old contents of the file.`,
          t`Modes are joined with the bitwise or, \`|\`, as in \`ofstream f("log.dat", ios::app | ios::binary);\`.`,
          t`\`ios::nocreate\` (fail if missing) and \`ios::noreplace\` (fail if it exists) come from Turbo C++; C++98 left both out, and C++23 restored \`ios::noreplace\`.`,
        ],
      },
      {
        title: "Writing over or adding on",
        points: [
          t`Suppose the file \`days.txt\` already holds two lines, \`Mon\` and \`Tue\`, and a program writes the line \`Wed\`.`,
          t`Opened with \`ios::out\`, the \`ofstream\` default, the old contents are erased first: the file holds only the line \`Wed\`.`,
          t`Opened with \`ios::app\`, the old contents stay and every write goes at the end: \`Mon\`, \`Tue\`, then \`Wed\`.`,
          t`An \`ifstream\` opens in \`ios::in\` by default; standard C++ opens an \`fstream\` in \`ios::in | ios::out\`, but Turbo C++ gave none, so state it.`,
          t`\`ios::out\` and \`ios::app\` both create the file if it is missing; \`ios::in\` fails instead.`,
          t`\`ios::in | ios::out\` keeps the contents, so an \`fstream\` can read a file and change it in place.`,
        ],
        figure: modesFigure,
      },
      {
        title: "Reading to the end",
        points: [
          t`\`fin.eof()\` turns true only when a read runs into the end; reading the last value does not set it while a newline still follows.`,
          t`If the file ends with a newline, the read after the last value is the one that hits the end, and it fails.`,
          t`So in \`while (!fin.eof()) { fin >> x; n++; }\` the failed read still runs \`n++\`: one count too many.`,
          t`The safe loop is \`while (fin >> x)\`: the read itself is the test, and a failed read ends the loop.`,
          t`\`getline(fin, s)\` reads a whole line, spaces included, into the string \`s\`; an empty line gives an empty \`s\`.`,
          t`\`while (getline(fin, s))\` makes one pass for each line, then stops.`,
        ],
      },
      {
        title: "Characters and blocks",
        points: [
          t`\`fin.get(ch)\` reads the next character, whatever it is, so spaces and newlines count too.`,
          t`\`fin >> ch\` is different: by default it skips spaces and newlines, then reads the next character.`,
          t`\`fout.put(ch)\` writes one character to the file.`,
          t`\`write()\` and \`read()\` copy a block of bytes as it lies in memory, such as a whole object, usually in \`ios::binary\` mode.`,
          t`They take the block's address as a \`char *\` and its size: \`fout.write((char *) &s, sizeof(s));\`.`,
        ],
      },
      {
        title: "File pointers",
        points: [
          t`A file has a **get pointer** (next byte to read) and a **put pointer** (next byte to write); a standard \`fstream\` moves them together.`,
          t`Positions count from 0: byte 0 is the first byte of the file.`,
          t`\`fin.seekg(2)\` moves the get pointer to byte 2, here R; \`seekp()\` moves the put pointer the same way.`,
          t`Reading a byte moves the get pointer one on; \`tellg()\` gives its position, and \`tellp()\` the put pointer's.`,
          t`\`seekg(off, dir)\` counts \`off\` bytes from \`ios::beg\` (the start), \`ios::cur\` (where it is now) or \`ios::end\`.`,
          t`\`ios::end\` is just past the last byte, so \`seekg(-1, ios::end)\` reaches the last byte, here M.`,
        ],
        figure: pointerFigure,
      },
    ],
    worked: {
      prompt: t`Write a C++ program that stores the marks 41, 56 and 73 in the file \`marks.txt\`, one to a line, then reads the file back and prints their total.

The program uses standard C++ (\`#include <iostream>\`, \`#include <fstream>\`, \`using namespace std;\`, \`int main()\`). Older Turbo C++ papers write \`#include <fstream.h>\` and \`void main()\` instead.`,
      steps: [
        t`Open the file for writing with the constructor: \`ofstream fout("marks.txt");\`, in \`ios::out\` mode by default.`,
        t`Write the marks, one to a line, and close: \`fout << 41 << "\n" << 56 << "\n" << 73 << "\n";\` then \`fout.close();\`.`,
        t`Open the same file for reading: \`ifstream fin("marks.txt");\`, and set \`int x, sum = 0;\`.`,
        t`Read with the safe loop, \`while (fin >> x) sum += x;\`, which stops when a read fails at the end.`,
        t`Print with \`cout << sum;\` and close with \`fin.close();\`: 41 + 56 + 73 = 170.`,
      ],
      answer: t`The program writes the three marks through an \`ofstream\`, closes it, reads them back through an \`ifstream\` with \`while (fin >> x)\`, and prints 170.`,
    },
    visualSpec: t`Open a file in a chosen mode and watch its bytes: ios::out wipes the strip before writing, ios::app adds boxes at the end, and a get pointer arrow steps along as each get(), seekg() or failed read happens.`,
  },
  misconceptions: [
    {
      id: "C08-M1",
      mistake: "Reverses the direction: thinks ofstream is the class that reads a file, as if output meant data coming out of the file.",
      remediation: t`The direction is the program's: **input** comes into the program from the file, so \`ifstream\` reads; **output** goes out of the program to the file, so \`ofstream\` writes.`,
      fallback: { kind: "none" },
    },
    {
      id: "C08-M2",
      mistake: "Thinks filebuf, the buffer class with open() and close(), is the class that reads a file.",
      remediation: t`\`filebuf\` only sets up the buffers the bytes pass through; it is not a stream and inherits nothing from \`istream\`. Reading is done by \`ifstream\` (or \`fstream\`).`,
      fallback: { kind: "none" },
    },
    {
      id: "C08-M3",
      mistake: "Mixes up get and put: thinks an input file stream gets put() and seekp() from ostream.",
      remediation: t`The **g** functions are for input and come from \`istream\`: \`get()\`, \`getline()\`, \`seekg()\`, \`tellg()\`. The **p** (put) functions, \`put()\`, \`seekp()\`, \`tellp()\`, come from \`ostream\` and belong to \`ofstream\` (and \`fstream\`).`,
      fallback: { kind: "none" },
    },
    {
      id: "C08-M4",
      mistake: "Thinks ios::out keeps an existing file's contents and writes after them.",
      remediation: t`\`ios::out\`, the \`ofstream\` default, **erases** an existing file before writing. Of these two modes, \`ios::app\` is the one that keeps the old contents and adds at the end.`,
      fallback: { kind: "none" },
    },
    {
      id: "C08-M5",
      mistake: "Thinks ios::out writes over the old text from the start but leaves the rest of it.",
      remediation: t`Opening with \`ios::out\` empties the whole file first, so nothing of the old text is left behind the new: writing \`E\` leaves just \`E\`.`,
      fallback: { kind: "none" },
    },
    {
      id: "C08-M6",
      mistake: "Thinks ios::app erases the old contents, like ios::out.",
      remediation: t`\`ios::app\` means **append**: the old contents stay, and every write goes at the end of the file.`,
      fallback: { kind: "none" },
    },
    {
      id: "C08-M7",
      mistake: "Joins two file modes with & because the file is opened for reading and writing.",
      remediation: t`Modes are bits, joined with the bitwise **or**: \`ios::in | ios::out\` turns both on. \`ios::in & ios::out\` keeps only the bits they share, which is none (0), and a stream given mode 0 fails to open.`,
      fallback: { kind: "none" },
    },
    {
      id: "C08-M8",
      mistake: "Thinks iostream, which does both input and output, can open a file.",
      remediation: t`\`iostream\` has no constructor that takes a file name and no \`open()\`: it works on a buffer that something else supplies, and it is the base that \`fstream\` builds on. The class for a file used both ways is \`fstream\`, from \`<fstream>\`.`,
      fallback: { kind: "none" },
    },
    {
      id: "C08-M9",
      mistake: "Thinks the mode alone decides what a stream can do, so an ofstream given ios::in can read.",
      remediation: t`The class decides which functions the object has. An \`ofstream\` has only output functions, so no mode gives it \`>>\` or \`get()\`. To read and write, declare an \`fstream\`.`,
      fallback: { kind: "none" },
    },
    {
      id: "C08-M10",
      mistake: "Thinks eof() turns true as soon as the last value has been read.",
      remediation: t`After the last value, the newline that ends the file is still unread, so \`eof()\` is false. The next read hits the end and fails, and the loop counts that pass too. Use \`while (fin >> x)\`.`,
      fallback: { kind: "none" },
    },
    {
      id: "C08-M11",
      mistake: "Thinks a read that fails at the end of the file leaves eof() false, so the loop never stops.",
      remediation: t`A read that runs into the end of the file sets the end-of-file flag, so \`eof()\` turns true and the \`while (!fin.eof())\` loop stops after that pass.`,
      fallback: { kind: "none" },
    },
    {
      id: "C08-M12",
      mistake: "Thinks the >> and << operators work only with cin and cout, not with file streams.",
      remediation: t`\`ifstream\` is derived from \`istream\` and \`ofstream\` from \`ostream\`, so they inherit \`>>\` and \`<<\`: \`fin >> x\` reads from a file exactly as \`cin >> x\` reads the keyboard.`,
      fallback: { kind: "none" },
    },
    {
      id: "C08-M13",
      mistake: "Thinks getline skips an empty line.",
      remediation: t`\`getline\` reads up to the next newline, whatever lies before it. An empty line is a newline alone, so it is read as an empty string and still counted.`,
      fallback: { kind: "none" },
    },
    {
      id: "C08-M14",
      mistake: "Thinks getline reads one word at a time, as >> does.",
      remediation: t`\`fin >> s\` stops at a space, but \`getline(fin, s)\` reads the whole line, spaces included. A loop on \`getline\` counts lines, not words.`,
      fallback: { kind: "none" },
    },
    {
      id: "C08-M15",
      mistake: "Thinks a while (getline(fin, s)) loop makes one extra pass at the end, like a while (!fin.eof()) loop.",
      remediation: t`Here the read is the loop's test: when \`getline\` fails at the end, the test is false before the body runs. A loop that tests \`eof()\` first and reads second is the one that counts one extra.`,
      fallback: { kind: "none" },
    },
    {
      id: "C08-M16",
      mistake: "Numbers the bytes of a file from 1.",
      remediation: t`File positions count from **0**: \`seekg(0)\` is the first byte, so \`seekg(2)\` is the third.`,
      fallback: { kind: "none" },
    },
    {
      id: "C08-M17",
      mistake: "Thinks get() leaves the get pointer on the byte it has just read.",
      remediation: t`Every read moves the get pointer past what it read. After \`get()\` reads byte 2, the pointer is at 3, and \`tellg()\` says so.`,
      fallback: { kind: "none" },
    },
    {
      id: "C08-M18",
      mistake: "Thinks seekg's offset always counts from the beginning of the file, ignoring ios::cur.",
      remediation: t`The second argument says where to count from: \`ios::beg\` the start, \`ios::cur\` the pointer's present place, \`ios::end\` the end. \`seekg(3, ios::cur)\` moves 3 bytes on from where the pointer is.`,
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C08-Q1",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/c-programming/2024 March f519066b" },
      stem: t`Which statement about the file stream classes is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "classes" } },
      options: [
        { key: "A", text: t`\`ofstream\` reads files; it inherits \`put()\` and \`seekp()\` from \`ostream\`.`, correct: false, misconceptionId: "C08-M1", value: "ofstream_reads_ostream" },
        { key: "B", text: t`\`ifstream\` reads files; it inherits \`put()\` and \`seekp()\` from \`ostream\`.`, correct: false, misconceptionId: "C08-M3", value: "ifstream_reads_ostream" },
        { key: "C", text: t`\`ifstream\` reads files; it inherits \`getline()\` and \`seekg()\` from \`istream\`.`, correct: true, value: "ifstream_reads_istream" },
        { key: "D", text: t`\`filebuf\` reads files; it inherits \`getline()\` and \`seekg()\` from \`istream\`.`, correct: false, misconceptionId: "C08-M2", value: "filebuf_reads_istream" },
      ],
      solution: {
        steps: [
          t`\`ifstream\` provides input operations on files: it is the class that reads.`,
          t`It is derived from \`istream\`, so it inherits \`get()\`, \`getline()\`, \`read()\`, \`seekg()\` and \`tellg()\`.`,
          t`\`ofstream\` writes, with \`put()\` and \`seekp()\` from \`ostream\`; \`filebuf\` only sets up the buffers.`,
        ],
      },
    },
    {
      id: "C08-Q2",
      source: { kind: "authored" },
      stem: t`These lines run in \`main\`, with \`<fstream>\` included and \`using namespace std;\`. What does \`log.txt\` hold at the end?

\`\`\`cpp
ofstream f("log.txt");
f << "AB";
f.close();
f.open("log.txt", ios::app);
f << "CD";
f.close();
f.open("log.txt");
f << "E";
f.close();
f.open("log.txt", ios::app);
f << "F";
f.close();
\`\`\``,
      verify: { kind: "value", inputs: {}, params: { q: "modes" } },
      options: [
        { key: "A", text: t`\`ABCDEF\``, correct: false, misconceptionId: "C08-M4", value: "file_abcdef" },
        { key: "B", text: t`\`EF\``, correct: true, value: "file_ef" },
        { key: "C", text: t`\`F\``, correct: false, misconceptionId: "C08-M6", value: "file_f" },
        { key: "D", text: t`\`EBCDF\``, correct: false, misconceptionId: "C08-M5", value: "file_ebcdf" },
      ],
      solution: {
        steps: [
          t`The first open uses \`ios::out\`, the default, so the file holds \`AB\`; \`ios::app\` then adds \`CD\`: \`ABCD\`.`,
          t`\`f.open("log.txt")\` is \`ios::out\` again: it erases \`ABCD\`, and the file holds \`E\`.`,
          t`The last open appends \`F\` at the end, so \`log.txt\` holds \`EF\`.`,
        ],
      },
    },
    {
      id: "C08-Q3",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/c-programming/2023 March 00ea723b" },
      stem: t`The file \`s.dat\` already exists. Which declaration opens it so that one object, \`f\`, can both read from it and write to it?`,
      verify: { kind: "value", inputs: {}, params: { q: "both_ways" } },
      options: [
        { key: "A", text: t`\`fstream f("s.dat", ios::in & ios::out);\``, correct: false, misconceptionId: "C08-M7", value: "decl_fstream_and" },
        { key: "B", text: t`\`ofstream f("s.dat", ios::in);\``, correct: false, misconceptionId: "C08-M9", value: "decl_ofstream_in" },
        { key: "C", text: t`\`iostream f("s.dat");\``, correct: false, misconceptionId: "C08-M8", value: "decl_iostream" },
        { key: "D", text: t`\`fstream f("s.dat", ios::in | ios::out);\``, correct: true, value: "decl_fstream_or" },
      ],
      solution: {
        steps: [
          t`\`fstream\` supports input and output on the same file; it inherits both sets of functions through \`iostream\`.`,
          t`Both modes are turned on with the bitwise or: \`ios::in | ios::out\`.`,
          t`So the declaration is \`fstream f("s.dat", ios::in | ios::out);\`, which keeps the file's contents.`,
        ],
      },
    },
    {
      id: "C08-Q4",
      source: { kind: "authored" },
      stem: t`The file \`n.txt\` holds one line, \`5 8 13\`, ending with a newline. With \`<iostream>\` and \`<fstream>\` included and \`using namespace std;\`, what does this program print?

\`\`\`cpp
int main() {
  ifstream fin("n.txt");
  int x, n = 0;
  while (!fin.eof()) {
    fin >> x;
    n++;
  }
  cout << n;
}
\`\`\``,
      verify: { kind: "value", inputs: {}, params: { q: "eof_loop" } },
      options: [
        { key: "A", text: t`4`, correct: true, value: "4" },
        { key: "B", text: t`3`, correct: false, misconceptionId: "C08-M10", value: "3" },
        { key: "C", text: t`Nothing: the loop never ends`, correct: false, misconceptionId: "C08-M11", value: "never_ends" },
        { key: "D", text: t`Nothing: it does not compile, as \`>>\` works only with \`cin\``, correct: false, misconceptionId: "C08-M12", value: "no_compile" },
      ],
      solution: {
        steps: [
          t`\`fin\` is an \`ifstream\`, derived from \`istream\`, so \`fin >> x\` compiles and reads 5, 8 and 13: \`n\` is 3.`,
          t`After 13 the newline is still unread, so \`eof()\` is false and the loop runs again.`,
          t`That read skips the newline, hits the end and fails, setting end-of-file, but \`n++\` still runs: \`n\` is 4.`,
          t`Now \`eof()\` is true, the loop stops, and the program prints 4.`,
        ],
      },
    },
    {
      id: "C08-Q5",
      source: { kind: "authored" },
      stem: t`The file \`c.txt\` holds three lines: \`red green blue\`, then an empty line, then \`sky blue\`; each ends with a newline. With \`<iostream>\`, \`<fstream>\` and \`<string>\` included and \`using namespace std;\`, what does this program print?

\`\`\`cpp
int main() {
  ifstream fin("c.txt");
  string s;
  int n = 0;
  while (getline(fin, s))
    n++;
  cout << n;
}
\`\`\``,
      verify: { kind: "value", inputs: {}, params: { q: "getline_loop" } },
      options: [
        { key: "A", text: t`2`, correct: false, misconceptionId: "C08-M13", value: "2" },
        { key: "B", text: t`5`, correct: false, misconceptionId: "C08-M14", value: "5" },
        { key: "C", text: t`3`, correct: true, value: "3" },
        { key: "D", text: t`4`, correct: false, misconceptionId: "C08-M15", value: "4" },
      ],
      solution: {
        steps: [
          t`Each \`getline\` reads one whole line, spaces included: \`red green blue\`, then an empty string, then \`sky blue\`.`,
          t`The empty line is still a line, so \`n\` reaches 3.`,
          t`The fourth \`getline\` finds nothing left and fails, so the test is false before \`n++\`: the program prints 3.`,
        ],
      },
    },
    {
      id: "C08-Q6",
      source: { kind: "authored" },
      stem: t`The file \`w.txt\` holds the 8 characters \`COMPUTER\` and nothing else. With \`<iostream>\` and \`<fstream>\` included and \`using namespace std;\`, what does this program print?

\`\`\`cpp
int main() {
  ifstream fin("w.txt",
               ios::binary);
  char a, b;
  fin.seekg(2);
  fin.get(a);
  fin.seekg(3, ios::cur);
  fin.get(b);
  cout << a << b << fin.tellg();
}
\`\`\``,
      verify: { kind: "value", inputs: {}, params: { q: "seek" } },
      options: [
        { key: "A", text: t`\`OT7\``, correct: false, misconceptionId: "C08-M16", value: "out_ot7" },
        { key: "B", text: t`\`ME7\``, correct: true, value: "out_me7" },
        { key: "C", text: t`\`MP4\``, correct: false, misconceptionId: "C08-M18", value: "out_mp4" },
        { key: "D", text: t`\`MT5\``, correct: false, misconceptionId: "C08-M17", value: "out_mt5" },
      ],
      solution: {
        steps: [
          t`Positions count from 0: C is 0, O is 1, M is 2, so \`seekg(2)\` and \`get(a)\` give M, and the pointer moves to 3.`,
          t`\`seekg(3, ios::cur)\` moves 3 on from 3, to 6, where \`get(b)\` reads E; the pointer moves to 7.`,
          t`\`tellg()\` returns 7, so the program prints \`ME7\`.`,
        ],
      },
    },
  ],
};
