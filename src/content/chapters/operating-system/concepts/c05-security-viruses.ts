import type { Concept, Figure, FigureElement } from "../../../types.ts";

const t = String.raw;

const PX = 3.6;
const PROGS: [number, string][] = [[3, "calc.exe"], [1.4, "paint.exe"], [-0.2, "notes.exe"]];

/** A virus spreading inside one computer: an infected game is run, its virus code runs and copies itself into three other programs; each of those spreads it again when run, and the virus does harm. */
const virusFigure: Figure = {
  alt: "A virus spreading inside one computer. On the left, a box for an infected game program is shaded red. An arrow labelled User runs it leads down to a box, Virus code runs. On the right are three other programs, calc.exe, paint.exe and notes.exe, at first clean. Three arrows from the virus code reach them, labelled Copies itself in, and each is marked Infected in red. An arrow from notes.exe, labelled When run, leads to a red box, More programs. An arrow from the virus code leads down to a red box, Harms files.",
  axes: "none",
  view: { x: [-8.4, 9.5], y: [-3.4, 4.5] },
  elements: [
    { kind: "label", at: [PX, 3.75], label: "Other programs", labelAt: "n", tone: "muted" },
    ...PROGS.map(([y, label]): FigureElement => ({ kind: "box", at: [PX, y], w: 4, h: 0.9, label })),
    { kind: "box", at: [-5, 3], w: 5.6, h: 0.9, label: "Infected game", tone: "bad", step: 1 },
    { kind: "vector", from: [-5, 2.55], to: [-5, 1.05], step: 2 },
    { kind: "label", at: [-4.8, 1.8], label: "User runs it", labelAt: "e", step: 2 },
    { kind: "box", at: [-5, 0.6], w: 6.2, h: 0.9, label: "Virus code runs", tone: "bad", step: 2 },
    ...PROGS.map(([y]): FigureElement => ({ kind: "vector", from: [-1.9, 0.6], to: [PX - 2.05, y], step: 3 })),
    { kind: "label", at: [-0.4, -0.7], label: "Copies itself in", labelAt: "s", step: 3 },
    ...PROGS.map(([y]): FigureElement => ({ kind: "label", at: [PX + 2.2, y], label: "Infected", labelAt: "e", tone: "bad", step: 3 })),
    { kind: "vector", from: [PX, -0.65], to: [PX, -2.15], step: 4 },
    { kind: "label", at: [PX + 0.2, -1.4], label: "When run", labelAt: "e", step: 4 },
    { kind: "box", at: [PX, -2.6], w: 5.4, h: 0.9, label: "More programs", tone: "bad", step: 4 },
    { kind: "vector", from: [-5, 0.15], to: [-5, -2.15], step: 4 },
    { kind: "box", at: [-5, -2.6], w: 5, h: 0.9, label: "Harms files", tone: "bad", step: 4 },
  ],
};

const PCS = [-6, -2, 2, 6];
const hop = (x: number, step: number): FigureElement[] => [
  { kind: "segment", from: [x + 0.4, 0.65], to: [x + 2, 1.9], step },
  { kind: "vector", from: [x + 2, 1.9], to: [x + 3.6, 0.65], step },
  { kind: "label", at: [x + 2, 1.9], label: "Copy", labelAt: "n", step },
];
const worm = (x: number, step: number): FigureElement => ({ kind: "label", at: [x - 0.2, -1.2], label: "Worm", labelAt: "w", tone: "bad", step });

/** A worm hopping across a network: four computers on one network cable; the worm on PC 1 sends a copy to PC 2, whose grappling hook fetches the main worm, then copies hop on to PC 3 and PC 4, until the copies jam the machines and the network. */
const wormFigure: Figure = {
  alt: "Four computers, PC 1 to PC 4, in a row, each joined by a short line down to one network cable. PC 1 is marked Worm in red. An arched arrow labelled Copy goes from PC 1 to PC 2, which is then marked Worm; under the cable, PC 2 is labelled Hook fetches worm. Arched arrows then carry copies from PC 2 to PC 3 and from PC 3 to PC 4, which are marked Worm too. No user runs anything. At the bottom a red label reads Copies jam memory, CPU and network.",
  axes: "none",
  view: { x: [-8.9, 8.2], y: [-4, 2.9] },
  elements: [
    { kind: "segment", from: [-8.6, -1.8], to: [7.9, -1.8], tone: "muted" },
    ...PCS.map((x): FigureElement => ({ kind: "segment", from: [x, -0.6], to: [x, -1.8], tone: "muted" })),
    { kind: "label", at: [4, -1.8], label: "Network", labelAt: "s", tone: "muted" },
    ...PCS.map((x, i): FigureElement => ({ kind: "box", at: [x, 0], w: 2.8, h: 1.2, label: `PC ${i + 1}` })),
    worm(-6, 1),
    ...hop(-6, 2),
    worm(-2, 3),
    { kind: "label", at: [-2, -1.8], label: "Hook fetches worm", labelAt: "s", tone: "bad", step: 3 },
    ...hop(-2, 4),
    ...hop(2, 4),
    worm(2, 4),
    worm(6, 4),
    { kind: "label", at: [0, -3.1], label: "Copies jam memory, CPU and network", labelAt: "s", tone: "bad", step: 5 },
  ],
};

export const c05: Concept = {
  id: "C05",
  status: "approved",
  hook: {
    prompt: t`Meera downloads a free game from an unknown site. It never copies itself, into other programs or to other computers, yet after she plays it, her files are gone. Was it a virus?`,
    reveal: t`No. A virus copies itself into other programs. A program that looks useful but does harm, without copying itself, is a **Trojan horse**. Both are malware, and the same care keeps both out.`,
  },
  explanation: {
    intuition: [
      t`A computer holds data and programs that must be kept safe from harm and misuse.`,
      t`Some users should open a file and others should not, so the system must tell them apart.`,
      t`**Malware**, short for malicious software, is any program written to do harm.`,
      t`A **virus** hides inside another program and spreads when that program runs.`,
      t`A **worm** spreads by itself from computer to computer over a network.`,
      t`Passwords, access rights, antivirus software and backups help keep a system safe.`,
    ],
    formal: [
      {
        title: "Protection and security",
        points: [
          t`**Protection** is the set of controls inside a system that decides which users and programs may use which files, memory and devices.`,
          t`**Security** is wider: it keeps the system and its data safe from harm, including attacks from outside.`,
          t`So security needs good protection, and also guards against intruders, malware and misuse.`,
          t`A **threat** is anything that may harm the system; an **attack** is an attempt to break its security.`,
          t`Main threats: **unauthorised access**, use by someone without permission, and **data theft**, stealing or copying data without permission.`,
          t`Another is **denial of service**: stopping a system's real users from using it, for example by flooding it with work.`,
        ],
      },
      {
        title: "Ways security is attacked",
        points: [
          t`**Authentication attack**: an intruder guesses, steals or watches someone type a password, then works as that user.`,
          t`**Browsing**: a user already in the system looks through files that are not theirs, where access controls are weak.`,
          t`**Invalid parameters**: a program passes values the system fails to check, and so gets access it should refuse.`,
          t`**Line tapping**: an intruder taps a communication line to read or change data as it travels between computers.`,
          t`**Waste recovery**: an intruder reads data left on discarded disks or printouts that were never erased.`,
          t`**Rogue software**: viruses, worms and other malware get in and damage, steal or destroy data.`,
        ],
      },
      {
        title: "Authentication and passwords",
        points: [
          t`**Authentication** checks that a user is who they claim to be, before letting them in.`,
          t`The commonest check is a **password**: something only the user knows.`,
          t`A good password is long, commonly at least 8 characters, and mixes capital and small letters, digits and symbols.`,
          t`It is not a dictionary word, a name or a birth date, since a guesser tries those first.`,
          t`It is never shared or written where others can see it, and it is changed from time to time.`,
          t`Other checks use what the user has, such as a card or a one-time code, or what the user is, such as a fingerprint.`,
        ],
      },
      {
        title: "Access rights",
        points: [
          t`Once a user is in, **access rights**, or **permissions**, decide what that user may do with each file.`,
          t`The usual rights are **read** (look at it), **write** (change it) and **execute** (run it as a program).`,
          t`Linux gives every file these three rights for its owner, its group and all other users, written as nine characters such as rw-r--r--.`,
          t`In rw-r--r--, the owner may read and write; the group and others may only read; a dash means the right is not given.`,
          t`So a correct password lets a user in, but each file's permissions still limit what that user may do with it.`,
          t`Good practice gives each user only the rights their work needs.`,
        ],
      },
      {
        title: "How a virus spreads",
        points: [
          t`A **virus** is a piece of code hidden in a program or file, its **host**, that copies itself into other programs.`,
          t`It does nothing while its host lies unused; when the host is run or opened, the virus code runs too.`,
          t`It then copies itself into other programs or files on the computer, infecting them.`,
          t`Each infected program spreads it again when it runs, and the virus may do harm, called its **payload**.`,
          t`It reaches another computer only when an infected file is copied there: on a pen drive, by e-mail, by download or over a network.`,
        ],
        figure: virusFigure,
      },
      {
        title: "Kinds of virus",
        points: [
          t`A **file virus** attaches itself to a program file and runs each time that program runs.`,
          t`A **boot sector virus** infects a disk's **boot sector**, the part read first when the computer starts.`,
          t`So it runs at every start, before the operating system has loaded.`,
          t`A **macro** is a small program kept inside a document, such as a spreadsheet, to automate a task.`,
          t`A **macro virus** is written as a macro: it hides in a document and runs when the document is opened.`,
          t`A **memory-resident virus** stays in main memory after its host ends, and infects other programs as they run.`,
        ],
      },
      {
        title: "Worms",
        points: [
          t`A **worm** is a complete program that copies itself and spreads from computer to computer over a network on its own.`,
          t`It needs no host program, and usually no user to run it; it commonly gets in through a weakness in a network program.`,
          t`Typically, a first part, the **grappling hook** (or bootstrap), runs on the new computer and fetches the main worm, as in the Morris worm (1988).`,
          t`The main worm finds the other computers this one can reach, and sends each of them a copy.`,
          t`The copies multiply and use up memory, processor time and **bandwidth**, the data the network can carry each second.`,
          t`So computers and the network slow down or stop, even if no file is damaged.`,
        ],
        figure: wormFigure,
      },
      {
        title: "Trojan horses and other malware",
        points: [
          t`A **Trojan horse** is a program that looks useful, such as a free game, but does harm when it runs.`,
          t`It does not copy itself into other programs; it spreads only when people copy or download it.`,
          t`A **trap door**, or back door, is a secret way in that a programmer leaves in a program, which skips the normal checks.`,
          t`A **logic bomb** is code hidden in a program that does harm only when a set condition occurs, such as a date.`,
          t`**Spyware** secretly collects information about the user, such as what they type, and sends it to someone else.`,
        ],
      },
      {
        title: "Signs of an infection",
        points: [
          t`The computer becomes slower, and programs take longer to load.`,
          t`Programs, or the whole system, crash or hang more often than before.`,
          t`Files change size, become damaged or go missing, and free disk space falls for no clear reason.`,
          t`Strange messages, pictures or pop-up windows appear on the screen.`,
          t`The disk or the network stays busy while the user is doing nothing.`,
          t`These signs can have other causes too, so a scan by antivirus software confirms an infection.`,
        ],
      },
      {
        title: "Keeping viruses out",
        points: [
          t`**Antivirus software** scans files and memory for viruses, and removes those it finds.`,
          t`It finds a known virus by its **signature**, a pattern of code known to belong to that virus; many also watch for suspicious behaviour.`,
          t`New viruses appear all the time, so its signature list must be updated often; an old list misses newer viruses.`,
          t`A **firewall** stands between a computer and the network and blocks traffic its rules do not allow; it does not clean infected files.`,
          t`Do not open unknown e-mail attachments or run programs from untrusted sites; scan pen drives and other removable media before use.`,
          t`Keep the operating system updated, since updates close the weaknesses that worms and intruders use.`,
        ],
      },
      {
        title: "Cleaning up and backups",
        points: [
          t`If a computer is infected, disconnect it from the network, so the infection cannot spread further.`,
          t`Update the antivirus signatures, using an offline update file if the computer is off the network, then scan the whole system.`,
          t`The antivirus cleans each infected file, or **quarantines** it (locks it away) or deletes it when it cannot be cleaned.`,
          t`A **backup** is a copy of files kept on another disk or medium, away from the computer.`,
          t`A backup does not stop an infection; it lets clean copies of the files be restored after one.`,
          t`Keep a backup disconnected from the computer, so an infection cannot reach it, and scan it before restoring.`,
        ],
      },
    ],
    worked: {
      prompt: t`For a week, Kabir's computer has run slowly, several program files have grown larger, and odd messages pop up. What has probably happened, and what should he do, in order?`,
      steps: [
        t`Slowness, program files growing and odd messages are signs of a virus that has copied itself into his programs.`,
        t`First he disconnects the computer from the network, so the virus cannot spread to other computers.`,
        t`Next he updates the antivirus signatures from an offline file (he is off the network), so newer viruses are recognised, and scans the whole disk.`,
        t`The antivirus cleans or quarantines each infected file; files it cannot save he restores from a clean backup.`,
        t`Then he keeps the signatures updated and scans pen drives before use, so it does not happen again.`,
      ],
      answer: t`A virus has probably infected his programs. He should disconnect from the network, update the antivirus and scan everything, clean or quarantine the infected files, restore lost files from a clean backup, and keep the antivirus updated.`,
    },
    visualSpec: t`Run one infected program and watch its virus copy into the programs beside it, then switch to a network and watch a worm hop from computer to computer with no one running anything; turn on an updated antivirus or a firewall to see which one stops which.`,
  },
  misconceptions: [
    {
      id: "C05-M1",
      mistake: "Mixes up a virus and a worm: thinks a worm must attach itself to a host program and spreads only when that program runs.",
      remediation: "A virus needs a host program and spreads when the host runs. A worm is a complete program that spreads from computer to computer over a network by itself, with no host and usually no user running it.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M2",
      mistake: "Mixes up a Trojan horse with other malware: takes a program that looks useful and never copies itself for a worm, or takes a self-copying program for a Trojan horse.",
      remediation: "A Trojan horse looks useful but does harm, and it does not copy itself. A program that copies itself into other programs or documents is a virus; one that spreads by itself over a network is a worm.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M3",
      mistake: "Swaps protection and security: thinks protection deals with attacks from outside, and security only with access rights inside.",
      remediation: "Protection is the set of controls inside a system that decides who may use which resources. Security is wider: it relies on protection and also guards the system against threats from outside.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M4",
      mistake: "Thinks antivirus software, once installed, catches every virus, even ones written after it.",
      remediation: "Antivirus software finds a virus mainly by its signature. A virus written after the last update has no signature in its list, so the list must be updated often.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M5",
      mistake: "Thinks a firewall finds infected files on the disk and cleans them, as antivirus software does.",
      remediation: "A firewall stands between the computer and the network and blocks traffic its rules do not allow. Finding and cleaning infected files is the job of antivirus software.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M6",
      mistake: "Thinks keeping a backup stops a virus from infecting the computer.",
      remediation: "A backup is only a copy of the files. It does nothing to keep a virus out, but after an infection it lets clean copies be restored.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M7",
      mistake: "Mixes up authentication with access rights: thinks a user who gives the correct password may then read, change and run every file.",
      remediation: "The password only proves who the user is and lets them in. What they may then do with each file is set by that file's access rights.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M8",
      mistake: "Thinks a good password is one that is easy to remember, such as the user's own name or birth date.",
      remediation: "Names, birth dates and dictionary words are the first things a guesser tries. A good password is long and mixes capital and small letters, digits and symbols.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M9",
      mistake: "Thinks a boot sector virus is one hidden in a document, run when the document is opened.",
      remediation: "A boot sector virus infects the disk's boot sector and runs each time the computer starts. A virus hidden in a document, run when it is opened, is a macro virus.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M10",
      mistake: "Mixes up a logic bomb and a trap door: thinks a logic bomb is a secret way in that the programmer leaves in a program.",
      remediation: "A secret way in that skips the normal checks is a trap door, or back door. A logic bomb is hidden code that does harm only when a set condition occurs, such as a date.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M11",
      mistake: "Thinks a worm does no harm because it changes no files.",
      remediation: "A worm's copies multiply and use up memory, processor time and network bandwidth, so computers and the whole network slow down or stop, even if no file is changed.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M12",
      mistake: "Mixes up browsing with line tapping: thinks browsing means reading data as it travels between computers.",
      remediation: "Browsing is a user already in the system looking through files that are not theirs. Reading or changing data on a communication line as it travels is line tapping.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M13",
      mistake: "Thinks deleting a file erases its data from the disk, so a discarded disk holds nothing to recover.",
      remediation: "Deleting a file removes its directory entry and frees its space, but the data stays on the disk until it is written over. That is why waste recovery works.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M14",
      mistake: "Thinks a file virus is any virus inside a file, including one hidden in a document.",
      remediation: "A file virus attaches itself to a program file and runs when that program runs. A virus written as a macro in a document, run when the document is opened, is a macro virus.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M15",
      mistake: "Thinks only a file's owner may ever open it, whatever its permissions say.",
      remediation: "Each file's permissions are given separately for its owner, its group and all others. In rw-r--r--, others have r, so any user may read the file.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M16",
      mistake: "Thinks read permission also lets a user run a file as a program.",
      remediation: "Read, write and execute are three separate rights. Running a file as a program needs the execute right, x; in rw-r--r-- no one has it.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C05-Q1",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/operating-system/2023 March 849eb062" },
      stem: t`Which one of the following describes a computer worm?`,
      verify: { kind: "value", inputs: {  }, params: { q: "worm" } },
      options: [
        { key: "A", text: t`It attaches itself to a program and spreads only when that program is run`, correct: false, misconceptionId: "C05-M1", value: "needs_host_program" },
        { key: "B", text: t`It looks like a useful program and does harm, but it never copies itself`, correct: false, misconceptionId: "C05-M2", value: "looks_useful_no_copy" },
        { key: "C", text: t`It copies itself and spreads from computer to computer over a network by itself`, correct: true, value: "spreads_network_itself" },
        { key: "D", text: t`It copies itself over a network but does no harm, since it changes no files`, correct: false, misconceptionId: "C05-M11", value: "worm_harmless" },
      ],
      solution: {
        steps: [
          t`A worm is a complete program that copies itself and spreads over a network on its own, with no host and usually no user running it.`,
          t`Attaching to a program and spreading when it runs describes a virus; looking useful without copying itself describes a Trojan horse.`,
          t`A worm's copies use up memory, processor time and bandwidth, so it does harm even when it changes no file.`,
        ],
      },
    },
    {
      id: "C05-Q2",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/operating-system/2024 March f328b0b0" },
      stem: t`Which one of the following statements about attacks on a system's security is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "attacks" } },
      options: [
        { key: "A", text: t`Browsing is reading data as it travels along a line between two computers`, correct: false, misconceptionId: "C05-M12", value: "browsing_line" },
        { key: "B", text: t`A logic bomb is a secret way into a program, left by its programmer to skip the checks`, correct: false, misconceptionId: "C05-M10", value: "logic_bomb_secret_way" },
        { key: "C", text: t`Deleting a file erases its data from the disk, so a discarded disk holds nothing`, correct: false, misconceptionId: "C05-M13", value: "delete_erases" },
        { key: "D", text: t`Waste recovery is reading data from discarded disks or printouts that were never erased`, correct: true, value: "waste_recovery_discarded" },
      ],
      solution: {
        steps: [
          t`Waste recovery reads data left on disks or printouts that were thrown away without being erased: correct.`,
          t`Deleting a file only frees its space; the data stays until it is written over, which is why waste recovery works.`,
          t`Reading data on a line is line tapping, not browsing; a secret way in is a trap door, not a logic bomb.`,
        ],
      },
    },
    {
      id: "C05-Q3",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about protection, passwords and logging in is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "protection" } },
      options: [
        { key: "A", text: t`Protection controls which users and programs may use which files, memory and devices`, correct: true, value: "protection_inside" },
        { key: "B", text: t`Protection guards against outside attacks, while security only sets access rights inside`, correct: false, misconceptionId: "C05-M3", value: "protection_outside" },
        { key: "C", text: t`A good password is one the user cannot forget, such as their own birth date`, correct: false, misconceptionId: "C05-M8", value: "password_birth_date" },
        { key: "D", text: t`A user who types the correct password may then read and change any file`, correct: false, misconceptionId: "C05-M7", value: "password_every_file" },
      ],
      solution: {
        steps: [
          t`Protection is the set of controls inside a system that decides which users and programs may use which resources: correct.`,
          t`Security is the wider idea, which also guards against threats from outside; a birth date is one of the first guesses an intruder tries.`,
          t`A correct password only lets the user in; each file's access rights still decide what they may do with it.`,
        ],
      },
    },
    {
      id: "C05-Q4",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about guarding a computer against viruses is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "antivirus" } },
      options: [
        { key: "A", text: t`An antivirus program, once installed, catches every virus, even ones written after it`, correct: false, misconceptionId: "C05-M4", value: "catches_every_virus" },
        { key: "B", text: t`An antivirus program needs its signature list updated to recognise newly written viruses`, correct: true, value: "update_signatures" },
        { key: "C", text: t`A firewall finds the infected files on the disk and removes the virus from them`, correct: false, misconceptionId: "C05-M5", value: "firewall_cleans" },
        { key: "D", text: t`Keeping a backup of all the files stops a virus from infecting the computer`, correct: false, misconceptionId: "C05-M6", value: "backup_stops_infection" },
      ],
      solution: {
        steps: [
          t`Antivirus software recognises a known virus by its signature, so a virus newer than its signature list can slip past: the list must be updated. Correct.`,
          t`A firewall blocks unwanted network traffic; it does not clean files on the disk.`,
          t`A backup keeps no virus out; it only lets clean copies be restored after an infection.`,
        ],
      },
    },
    {
      id: "C05-Q5",
      source: { kind: "authored" },
      stem: t`A harmful program is hidden in a word-processor document. It runs each time the document is opened, and copies itself into other documents. What is it?`,
      verify: { kind: "value", inputs: {  }, params: { q: "doc_virus" } },
      options: [
        { key: "A", text: t`A boot sector virus`, correct: false, misconceptionId: "C05-M9", value: "boot_sector_virus" },
        { key: "B", text: t`A file virus`, correct: false, misconceptionId: "C05-M14", value: "file_virus" },
        { key: "C", text: t`A Trojan horse`, correct: false, misconceptionId: "C05-M2", value: "trojan_horse" },
        { key: "D", text: t`A macro virus`, correct: true, value: "macro_virus" },
      ],
      solution: {
        steps: [
          t`It copies itself into other documents, so it is a virus, not a Trojan horse, which never copies itself.`,
          t`It lives in a document and runs when the document is opened: that is a macro virus.`,
          t`A file virus attaches to a program file, and a boot sector virus runs when the computer starts.`,
        ],
      },
    },
    {
      id: "C05-Q6",
      source: { kind: "authored" },
      stem: t`On a Linux system, Asha owns a program file, grade, with permissions rw-r--r--. Ravi, an ordinary user who is not in Asha's group, logs in with his correct password. What may he do with grade?`,
      verify: { kind: "value", inputs: {  }, params: { q: "perms" } },
      options: [
        { key: "A", text: t`Read it and run it, but not change it`, correct: false, misconceptionId: "C05-M16", value: "read_and_run" },
        { key: "B", text: t`Read it, but neither change it nor run it`, correct: true, value: "read_only" },
        { key: "C", text: t`Read it, change it and run it, since his password is correct`, correct: false, misconceptionId: "C05-M7", value: "read_change_run" },
        { key: "D", text: t`Nothing at all, since only the owner of a file may open it`, correct: false, misconceptionId: "C05-M15", value: "nothing_at_all" },
      ],
      solution: {
        steps: [
          t`rw-r--r-- splits into rw- for the owner, r-- for the group and r-- for all others.`,
          t`Ravi is neither the owner nor in the group, so he gets r--: read, with no write and no execute.`,
          t`So he may read grade, but neither change it nor run it; his password only let him log in.`,
        ],
      },
    },
  ],
};
