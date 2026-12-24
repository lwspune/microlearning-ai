import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * Operating System prerequisite graph (MSBSHSE Std XII Computer Science syllabus, taught from Galvin, Gagne and Silberschatz's Operating System Concepts):
 * what an operating system does and how it manages memory, files, the screen and security.
 * `sources`: PYQ Vault's Maharashtra HSC Computer Science subtopics (PLAN.md "NDA General Ability and Computer Science").
 */
const S = (sub: string) => `mh-hsc-12/operating-system#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "os-functions-types", title: "What an Operating System Does", group: "Basics", tier: "core",
    oneLiner: t`The operating system manages the processor, memory, files and devices for the user; batch, multiprogramming, time-sharing, real-time and distributed systems share that work out differently`,
    prereqs: [], ext: [], sources: [S("Operating System Basics")],
  },
  {
    id: "C02", slug: "memory-management", title: "Memory Management", group: "Resources", tier: "core",
    oneLiner: t`Memory is shared between programs by fixed or variable partitions, paging or segmentation; virtual memory lets a program run with only part of it in main memory`,
    prereqs: ["C01"], ext: [], sources: [S("Memory Management")],
  },
  {
    id: "C03", slug: "files-and-disks", title: "Files and Disks", group: "Resources", tier: "core",
    oneLiner: t`A disk is divided into tracks and sectors; the file system keeps files in directories, and the time to reach data is seek time plus latency plus transfer time`,
    prereqs: ["C01"], ext: [], sources: [S("File Systems and Disks")],
  },
  {
    id: "C04", slug: "windows-linux", title: "Windows, the GUI and Linux", group: "Systems", tier: "core",
    oneLiner: t`A graphical user interface works through windows, icons, menus and a pointer; Linux is a free, open-source, multiuser system run from a shell of commands`,
    prereqs: ["C01"], ext: [], sources: [S("Windows and GUI"), S("Linux"), S("Video Display")],
  },
  {
    id: "C05", slug: "security-viruses", title: "Security and Viruses", group: "Systems", tier: "core",
    oneLiner: t`A virus is a program that copies itself into other programs and does harm; passwords, access rights, antivirus software and backups protect a system`,
    prereqs: ["C01"], ext: [], sources: [S("Security and Viruses")],
  },
];
