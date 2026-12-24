import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * Networking prerequisite graph (MSBSHSE Std XII Computer Science syllabus, taught from Tanenbaum's Computer Networks):
 * computer networks: their kinds and shapes, the media that carry signals, and the devices and rules that move data.
 * `sources`: PYQ Vault's Maharashtra HSC Computer Science subtopics (PLAN.md "NDA General Ability and Computer Science").
 */
const S = (sub: string) => `mh-hsc-12/networking#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "network-basics-topologies", title: "Networks and Topologies", group: "Networks", tier: "core",
    oneLiner: t`Networks are LANs, MANs or WANs; their computers are joined in a bus, star, ring, tree or mesh, each with its own cost and fault tolerance`,
    prereqs: [], ext: [], sources: [S("Network Basics"), S("Topologies")],
  },
  {
    id: "C02", slug: "transmission-media", title: "Transmission Media", group: "Media", tier: "core",
    oneLiner: t`Signals travel by twisted pair, coaxial cable or optical fibre, or without wires by radio, microwave, satellite and infrared`,
    prereqs: ["C01"], ext: [], sources: [S("Transmission Media")],
  },
  {
    id: "C03", slug: "devices-protocols", title: "Network Devices and Protocols", group: "Devices", tier: "core",
    oneLiner: t`A NIC, hub, switch, repeater, bridge, router, gateway and modem each join networks at a different level; TCP/IP, HTTP and FTP are the rules they follow`,
    prereqs: ["C01"], ext: [], sources: [S("Network Devices"), S("Protocols")],
  },
];
