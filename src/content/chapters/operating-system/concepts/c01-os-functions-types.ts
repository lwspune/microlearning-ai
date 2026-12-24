import type { Concept, Figure } from "../../../types.ts";

const t = String.raw;

/** The layers of a computer system: the user on top, then application programs, the operating system and the hardware, with arrows for use, system calls, results and control. */
const layersFigure: Figure = {
  alt: "Four layers stacked one above another. At the top is the user, who uses the application programs in the layer below. Below them is the operating system, and at the bottom the hardware: the CPU, memory and disks. An arrow labelled system call runs down from the application programs to the operating system, and an arrow labelled result runs back up. An arrow labelled controls runs down from the operating system to the hardware.",
  axes: "none",
  view: { x: [2.2, 11.8], y: [1, 9] },
  elements: [
    { kind: "box", at: [7.2, 8], w: 8, h: 1.1, label: "User", step: 1 },
    { kind: "vector", from: [5.6, 7.45], to: [5.6, 6.55], tone: "muted", step: 1 },
    { kind: "label", at: [5.3, 7], label: "uses", labelAt: "w", step: 1 },
    { kind: "box", at: [7.2, 6], w: 8, h: 1.1, label: "Application programs", step: 1 },
    { kind: "box", at: [7.2, 4], w: 8, h: 1.1, label: "Operating system", tone: "good", step: 2 },
    { kind: "box", at: [7.2, 2], w: 8, h: 1.1, label: "Hardware: CPU, memory, disks", step: 3 },
    { kind: "vector", from: [5.6, 3.45], to: [5.6, 2.55], tone: "good", step: 3 },
    { kind: "label", at: [5.3, 3], label: "controls", labelAt: "w", step: 3 },
    { kind: "vector", from: [5.6, 5.45], to: [5.6, 4.55], step: 4 },
    { kind: "label", at: [5.3, 5], label: "system call", labelAt: "w", step: 4 },
    { kind: "vector", from: [8.8, 4.55], to: [8.8, 5.45], tone: "good", step: 4 },
    { kind: "label", at: [9.1, 5], label: "result", labelAt: "e", step: 4 },
  ],
};

/** The operating system's six functions as six boxes joined to a central OS box: process, memory and files above; devices, security and the user interface below. */
const functionsFigure: Figure = {
  alt: "A box for the operating system in the middle, joined by lines to six boxes for its functions. Above it are process management, memory management and file management; below it are device (I/O) management, security and the user interface.",
  axes: "none",
  view: { x: [-0.2, 12.2], y: [0.4, 7.6] },
  elements: [
    { kind: "box", at: [6, 4], w: 4.6, h: 1.1, label: "Operating system", tone: "good" },
    { kind: "segment", from: [4.6, 4.55], to: [2.6, 6.4], tone: "muted", step: 1 },
    { kind: "box", at: [2, 6.9], w: 3.8, h: 1, label: "Process", step: 1 },
    { kind: "segment", from: [5.6, 4.55], to: [5.6, 6.4], tone: "muted", step: 2 },
    { kind: "box", at: [6, 6.9], w: 3.4, h: 1, label: "Memory", step: 2 },
    { kind: "segment", from: [7.4, 4.55], to: [9.4, 6.4], tone: "muted", step: 3 },
    { kind: "box", at: [10, 6.9], w: 4, h: 1, label: "Files", step: 3 },
    { kind: "segment", from: [4.6, 3.45], to: [2.6, 1.6], tone: "muted", step: 4 },
    { kind: "box", at: [2, 1.1], w: 3.8, h: 1, label: "Devices (I/O)", step: 4 },
    { kind: "segment", from: [5.6, 3.45], to: [5.6, 1.6], tone: "muted", step: 5 },
    { kind: "box", at: [6, 1.1], w: 3.4, h: 1, label: "Security", step: 5 },
    { kind: "segment", from: [7.4, 3.45], to: [9.4, 1.6], tone: "muted", step: 6 },
    { kind: "box", at: [10, 1.1], w: 4, h: 1, label: "User interface", step: 6 },
  ],
};

/** Batch against time-sharing on one time line: batch runs A, B, C each to the end; time-sharing gives one-unit slices in turn (A B C A B C A B C A C), the same work in the same total time if switching time is left out. */
const timelineFigure: Figure = {
  alt: "Two rows of CPU time over one time line running left to right. In the batch row, job A runs to the end, then job B, then job C, so job C starts only after A and B. In the time-sharing row the same three jobs get short slices in turn, A, B, C, A, B, C and so on, so each job gets the CPU almost at once; leaving out the short time each switch takes, all the work ends at the same time in both rows.",
  axes: "none",
  view: { x: [0, 12.6], y: [0, 7] },
  elements: [
    { kind: "vector", from: [0.5, 1], to: [11.9, 1], tone: "muted" },
    { kind: "label", at: [11.9, 1], label: "Time", labelAt: "s", tone: "muted" },
    { kind: "label", at: [0.5, 6.4], label: "Batch: each job runs to the end", labelAt: "e", step: 1 },
    { kind: "box", at: [2.5, 5.4], w: 4, h: 1, label: "Job A", step: 1 },
    { kind: "box", at: [6, 5.4], w: 3, h: 1, label: "Job B", tone: "good", step: 1 },
    { kind: "box", at: [9.5, 5.4], w: 4, h: 1, label: "Job C", tone: "bad", step: 1 },
    { kind: "label", at: [12.1, 4.35], label: "C starts only after A and B", labelAt: "w", tone: "bad", step: 2 },
    { kind: "label", at: [0.5, 3.4], label: "Time-sharing: a short slice each, in turn", labelAt: "e", step: 3 },
    { kind: "box", at: [1, 2.4], w: 1, h: 1, label: "A", step: 3 },
    { kind: "box", at: [2, 2.4], w: 1, h: 1, label: "B", tone: "good", step: 3 },
    { kind: "box", at: [3, 2.4], w: 1, h: 1, label: "C", tone: "bad", step: 3 },
    { kind: "box", at: [4, 2.4], w: 1, h: 1, label: "A", step: 3 },
    { kind: "box", at: [5, 2.4], w: 1, h: 1, label: "B", tone: "good", step: 3 },
    { kind: "box", at: [6, 2.4], w: 1, h: 1, label: "C", tone: "bad", step: 3 },
    { kind: "box", at: [7, 2.4], w: 1, h: 1, label: "A", step: 3 },
    { kind: "box", at: [8, 2.4], w: 1, h: 1, label: "B", tone: "good", step: 3 },
    { kind: "box", at: [9, 2.4], w: 1, h: 1, label: "C", tone: "bad", step: 3 },
    { kind: "box", at: [10, 2.4], w: 1, h: 1, label: "A", step: 3 },
    { kind: "box", at: [11, 2.4], w: 1, h: 1, label: "C", tone: "bad", step: 3 },
  ],
};

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`A phone may have thirty apps open but only eight processor cores. Who decides which app runs on a core at each moment, and where each app keeps its data while it runs?`,
    reveal: t`The operating system. It gives the apps that need the processor short turns on the cores, switching many times a second, and gives each running app its own part of the memory.`,
  },
  explanation: {
    intuition: [
      t`A computer's **hardware** is its physical parts: the processor (CPU), memory, disks, keyboard, screen and printer.`,
      t`**Application programs**, such as a browser, a word processor or a game, do the user's tasks.`,
      t`The **operating system** (OS) is a set of programs that manages the hardware and runs the other programs.`,
      t`It sits between the user and the hardware, so no user or program has to drive the hardware directly.`,
      t`Windows, Linux and Android are operating systems.`,
      t`Different types of OS share the computer out differently: in batches, by turns, by deadlines or over many computers.`,
    ],
    formal: [
      {
        title: "The OS between user and hardware",
        points: [
          t`The user works with **application programs**, such as a word processor, a browser or a game.`,
          t`The **operating system** sits below the application programs and above the hardware.`,
          t`Programs leave the **hardware** to the OS: it controls the CPU, memory, disks and input-output (I/O) devices.`,
          t`A program asks the OS for a service through a **system call**, such as 'open a file', and gets the result back.`,
          t`So the OS is the **interface** between the user and the hardware, and the manager of the computer's resources.`,
          t`It hides the detail: a program saves a file without knowing where on the disk it is kept.`,
        ],
        figure: layersFigure,
      },
      {
        title: "The functions of an OS",
        points: [
          t`**Process management**: a **process** is a program while it runs; the OS creates, schedules and ends processes, sharing the CPU among them.`,
          t`**Memory management**: it gives each process space in main memory and takes it back when the process ends.`,
          t`**File management**: it creates, deletes, stores and finds files and folders (**directories**) on disks.`,
          t`**Device management**: it runs I/O devices, such as the keyboard and printer, through programs called **device drivers**.`,
          t`**Security**: it guards data and programs with passwords and access rights, deciding who may use what.`,
          t`**User interface**: it takes the user's orders, as typed commands or as clicks on windows and icons.`,
        ],
        figure: functionsFigure,
      },
      {
        title: "Services and system calls",
        points: [
          t`The HSC syllabus groups the OS's services, and the system calls for them, into three main areas; other books split them into more groups.`,
          t`**Information management** keeps data on disks (files and directories): it creates, opens, closes, reads and writes files.`,
          t`It also creates or removes a directory, and changes the working directory.`,
          t`**Process management** creates and ends processes, changes a process's priority, and blocks or wakes one up.`,
          t`**Memory management** allocates a chunk of main memory to a process, and frees it afterwards.`,
          t`Other calls work devices, such as reading a key from the keyboard.`,
        ],
      },
      {
        title: "Batch and multiprogramming",
        points: [
          t`A **job** is a program with its data, handed in to be run.`,
          t`A **batch system** collects similar jobs into a batch and runs them one after another, with no user at the machine.`,
          t`Example: a bank prints all its customers' monthly statements in one overnight run.`,
          t`Its weakness: while a job waits for slow input or output, such as the printer, the CPU sits idle.`,
          t`**Multiprogramming** keeps several jobs in main memory at once; when the running job must wait for I/O, the OS gives the one CPU to another.`,
          t`So the CPU is kept busy, like a cook who stirs one pot while another dish bakes.`,
        ],
      },
      {
        title: "Batch versus time-sharing",
        points: [
          t`In simple **batch** processing, jobs run one after another, each to the end, with no user at the machine.`,
          t`A job at the back of the queue waits: job C starts only after jobs A and B finish.`,
          t`A **time-sharing** system gives each job a **time slice**, a short fixed turn on the CPU, in rotation.`,
          t`A slice is often 10 to 100 milliseconds, so every user seems to have the computer alone.`,
          t`Time-sharing suits people at terminals, such as many users logged in to one shared server; batch suits big jobs needing no replies.`,
          t`Each switch costs a little time, so time-sharing ends the whole set slightly later; its gain is a quick reply for every user.`,
        ],
        figure: timelineFigure,
      },
      {
        title: "Multitasking and priorities",
        points: [
          t`**Multitasking** is time-sharing among one user's programs (some books use the two words for the same thing): music plays while you type a letter.`,
          t`On a single-core CPU the programs take turns; they only seem to run at the same instant.`,
          t`The **scheduler**, a part of the OS, picks which ready process gets the CPU next.`,
          t`An **external priority** is given from outside the scheduler, by the user or the system manager.`,
          t`An **internal priority** is worked out by the scheduler from the process itself, such as its expected running time.`,
          t`A **purchased priority** is bought: the user pays more for computer time (some books count it as a kind of external priority).`,
        ],
      },
      {
        title: "Multiprocessing and real time",
        points: [
          t`A **multiprocessing** system has two or more CPUs in one computer, sharing its memory.`,
          t`Its programs truly run at the same instant, one on each CPU; each core of a multi-core laptop chip acts as a CPU.`,
          t`Multiprogramming and multitasking need only one CPU, shared by turns; multiprocessing adds CPUs, and each of them can be shared by turns too.`,
          t`A **real-time** system must respond to each event within a fixed time limit, its **deadline**.`,
          t`In **hard real time** a missed deadline is a failure: a car's airbag, a heart pacemaker, an aircraft's controls.`,
          t`In **soft real time** a missed deadline only lowers quality: a video stream may stutter for a moment.`,
        ],
      },
      {
        title: "Network and distributed systems",
        points: [
          t`A **network** joins computers by cables or radio so that they can exchange data.`,
          t`A **network operating system** lets users share files and printers kept on other computers of the network.`,
          t`Each user knows which computer holds what: an office's shared file server is an example.`,
          t`A **distributed system** joins many computers, each with its own memory, so that they work as one.`,
          t`The user does not see which computer does the work: a large shopping website runs on many servers acting as one.`,
          t`The load is shared out, and if one computer fails, the others can carry on.`,
        ],
      },
    ],
    worked: {
      prompt: t`Name the type of operating system each one needs. (a) An electricity board prints every customer's bill in one overnight run, with nobody at the machine. (b) A heart pacemaker must give each pulse on time. (c) On a laptop with a single-core CPU, a video downloads while the user edits a photo. (d) An office's computers open files kept on a shared file server, and each user knows which server holds a file.`,
      steps: [
        t`(a) Similar jobs run one after another, each to the end, with no user: a **batch** system.`,
        t`(b) A late pulse can harm the patient, so a missed deadline is a failure: a **hard real-time** system.`,
        t`(c) One user's programs take turns on one CPU: **multitasking**, time-sharing on one computer.`,
        t`(d) Users share another computer's files and know where they are: a **network operating system**.`,
      ],
      answer: t`(a) Batch, (b) hard real-time, (c) multitasking, (d) a network operating system.`,
    },
    visualSpec: t`Drag jobs onto a CPU time line and switch between batch and time-sharing, to watch when each job first gets the CPU and when it finishes.`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Takes the operating system for an application program, one the user opens to do a task, like a word processor.",
      remediation: "Application programs do the user's tasks. The operating system is the set of programs underneath them that manages the hardware and runs them.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M2",
      mistake: "Thinks the OS only starts programs, which then drive the hardware themselves.",
      remediation: "Programs ask the OS for services, such as opening a file, through system calls. The OS controls the CPU, memory, disks and devices for them.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M3",
      mistake: "Mixes up memory management and file management: thinks memory management keeps files and folders on the disk.",
      remediation: "Memory management gives running processes space in main memory and frees it. File management keeps files and directories on disks.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M4",
      mistake: "Mixes up multiprocessing, two or more CPUs in one computer, with multiprogramming (several jobs sharing one CPU) or with a distributed system (many computers working as one).",
      remediation: "Multiprogramming shares one CPU among several jobs in memory. Multiprocessing puts two or more CPUs in one computer, sharing its memory. A distributed system joins separate computers by a network.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M5",
      mistake: "Mixes up batch and time-sharing: thinks a batch system gives users quick replies, or that time-sharing runs each job to the end.",
      remediation: "A simple batch system runs each job to the end with no user at the machine, so results come late. Time-sharing gives each job a short time slice in turn, so every user gets a quick reply.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M6",
      mistake: "Thinks real time just means fast: takes any quick-replying system, such as time-sharing or a search engine, for a real-time system.",
      remediation: "A real-time system must respond to each event within a fixed deadline, as an airbag must. A system that is usually quick but has no deadline to meet is not real time.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M7",
      mistake: "Swaps hard and soft real time: thinks a late frame in a video call is a failure, as a late airbag is.",
      remediation: "In hard real time, such as an airbag or a pacemaker, a missed deadline is a failure. In soft real time, such as a video call, it only lowers the quality.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M8",
      mistake: "Mixes up the linked systems: swaps a network OS and a distributed system, or takes one central computer with many terminals for a distributed system.",
      remediation: "In a network OS, users share files and printers and know which computer holds what. A distributed system joins many computers to work as one, hiding which one does the work. Terminals on one central computer make a time-sharing system.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M9",
      mistake: "Swaps external and internal priority: thinks an internal priority is one set from outside, by the user or the system manager.",
      remediation: "An external priority is given from outside, by the user or the system manager. An internal priority is worked out by the scheduler from the process itself, such as its expected running time.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M10",
      mistake: "Thinks a single-core CPU runs several programs at the very same instant when it multitasks.",
      remediation: "A single-core CPU runs one program at a time (one with two hardware threads, at most two), switching between them so fast that they seem to run together. Programs that truly run at once need more CPUs or cores.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M11",
      mistake: "Thinks a process gets all the CPU time it needs in one time slice.",
      remediation: "A time slice is a short, fixed turn. A process that needs more time is stopped when its slice ends, and waits for its next turn.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/operating-system/2026 March faaf8b1e" },
      stem: t`Which one of the following statements about an operating system is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "what_os" } },
      options: [
        { key: "A", text: t`It is an application program, like a word processor, that the user opens to do a task`, correct: false, misconceptionId: "C01-M1", value: "app_program" },
        { key: "B", text: t`It manages the CPU, memory, files and devices, and programs use the hardware through it`, correct: true, value: "manages_resources" },
        { key: "C", text: t`It only starts programs; once they run, they drive the hardware by themselves`, correct: false, misconceptionId: "C01-M2", value: "starts_only" },
        { key: "D", text: t`Its memory management keeps the user's files and folders on the disk`, correct: false, misconceptionId: "C01-M3", value: "memory_keeps_files" },
      ],
      solution: {
        steps: [
          t`An operating system is a set of programs that manages the CPU, memory, files and devices; programs use the hardware through it: correct.`,
          t`It is not an application program like a word processor: it runs underneath them, from start-up to shutdown.`,
          t`Programs ask it for services by system calls rather than driving the hardware themselves; files on the disk are file management's work, not memory management's.`,
        ],
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "authored" },
      stem: t`Thirty students work at once at terminals joined to one central computer with a single CPU. Each gets a reply within a second, as if the computer were theirs alone. Which type of operating system is this?`,
      verify: { kind: "value", inputs: {  }, params: { q: "lab" } },
      options: [
        { key: "A", text: t`A batch system`, correct: false, misconceptionId: "C01-M5", value: "batch" },
        { key: "B", text: t`A real-time system`, correct: false, misconceptionId: "C01-M6", value: "real_time" },
        { key: "C", text: t`A distributed system`, correct: false, misconceptionId: "C01-M8", value: "distributed" },
        { key: "D", text: t`A time-sharing system`, correct: true, value: "time_sharing" },
      ],
      solution: {
        steps: [
          t`One CPU serves thirty users with quick replies, so it must give each user a short time slice in turn: a time-sharing system.`,
          t`A batch system has no user at the machine and gives results only when a job ends.`,
          t`Real time means meeting a deadline for each event, not just replying quickly; a distributed system joins many computers, not terminals on one.`,
        ],
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "authored" },
      stem: t`Which one of the following statements is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "real_time" } },
      options: [
        { key: "A", text: t`A video call is a hard real-time system: one late frame makes the call fail`, correct: false, misconceptionId: "C01-M7", value: "video_call_hard" },
        { key: "B", text: t`A time-sharing system is a real-time system, as it replies to users quickly`, correct: false, misconceptionId: "C01-M6", value: "time_sharing_is_rt" },
        { key: "C", text: t`An airbag controller is a hard real-time system: a late response is a failure`, correct: true, value: "airbag_hard" },
        { key: "D", text: t`A laptop with one single-core CPU runs its ten open programs at the very same instant`, correct: false, misconceptionId: "C01-M10", value: "one_cpu_same_instant" },
      ],
      solution: {
        steps: [
          t`An airbag that fires late is useless in a crash, so its controller is a hard real-time system: correct.`,
          t`A video call is soft real time: a late frame only makes the picture jerky. Time-sharing aims at quick replies but has no deadlines to meet.`,
          t`A single-core CPU runs one program at a time, switching so fast that they seem to run together.`,
        ],
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about the types of operating system is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "types" } },
      options: [
        { key: "A", text: t`Multiprogramming keeps the one CPU busy with another job while a job waits for I/O`, correct: true, value: "multiprog_busy" },
        { key: "B", text: t`A batch system gives each user a quick reply while the user's job runs`, correct: false, misconceptionId: "C01-M5", value: "batch_quick_reply" },
        { key: "C", text: t`Multiprogramming means the computer has two or more CPUs, one for each job`, correct: false, misconceptionId: "C01-M4", value: "multiprog_many_cpus" },
        { key: "D", text: t`In a distributed system, each user must name the computer that does the work`, correct: false, misconceptionId: "C01-M8", value: "distributed_name_machine" },
      ],
      solution: {
        steps: [
          t`Multiprogramming keeps several jobs in memory, so when one waits for I/O the one CPU runs another: correct.`,
          t`It needs only one CPU; two or more CPUs in one computer is multiprocessing.`,
          t`A batch system has no user at the machine and gives results only at the end; a distributed system hides which computer does the work.`,
        ],
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "authored" },
      stem: t`A web search engine shares each search out among thousands of computers that work as one, and the user cannot tell which machine did the work. Which type of system is this?`,
      verify: { kind: "value", inputs: {  }, params: { q: "search" } },
      options: [
        { key: "A", text: t`A network operating system`, correct: false, misconceptionId: "C01-M8", value: "network_os" },
        { key: "B", text: t`A multiprocessing system`, correct: false, misconceptionId: "C01-M4", value: "multiprocessing" },
        { key: "C", text: t`A real-time system`, correct: false, misconceptionId: "C01-M6", value: "real_time" },
        { key: "D", text: t`A distributed system`, correct: true, value: "distributed" },
      ],
      solution: {
        steps: [
          t`Many separate computers working as one, with the user unable to tell which did the work, make a distributed system.`,
          t`In a network operating system each user knows which computer holds what; multiprocessing means two or more CPUs inside one computer.`,
          t`A quick answer does not make it real time: a real-time system has a deadline for each event.`,
        ],
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/operating-system/2024 March 11fbf4d6" },
      stem: t`Which one of the following statements about sharing the CPU is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "cpu_share" } },
      options: [
        { key: "A", text: t`An internal priority is one the user or the system manager gives a job from outside`, correct: false, misconceptionId: "C01-M9", value: "internal_from_outside" },
        { key: "B", text: t`A time-sharing system lets each process run to the end before the next one starts`, correct: false, misconceptionId: "C01-M5", value: "ts_runs_to_end" },
        { key: "C", text: t`Each process gets all the CPU time it needs in one single time slice`, correct: false, misconceptionId: "C01-M11", value: "slice_whole_run" },
        { key: "D", text: t`A time slice is a short, fixed turn on the CPU, after which the next process runs`, correct: true, value: "time_slice_turn" },
      ],
      solution: {
        steps: [
          t`A time slice is the short, fixed time a process may use the CPU before the next process gets its turn: correct.`,
          t`A process that needs more time is stopped when its slice ends and waits for its next turn, so time-sharing does not run each process to the end.`,
          t`An internal priority is worked out by the scheduler from the process itself; one set from outside, by the user or the manager, is an external priority.`,
        ],
      },
    },
  ],
};
