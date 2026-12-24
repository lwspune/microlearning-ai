import type { Concept, Figure } from "../../../types.ts";

const t = String.raw;

/** Hub vs switch: PC1 sends a frame to PC3; the hub sends it out of every other port, the switch out of PC3's port only. */
const hubSwitchFigure: Figure = {
  alt: "Two star networks side by side, each with PC1 above a central device and PC2, PC3 and PC4 below it. On the left the device is a hub: PC1's frame for PC3 goes in and comes out to PC2, PC3 and PC4, every other port. On the right the device is a switch: the same frame comes out only to PC3.",
  axes: "none",
  view: { x: [-11, 11], y: [-4.7, 3.8] },
  elements: [
    { kind: "box", at: [-5.7, 0], w: 3.4, h: 1.1, label: "Hub", step: 1 },
    { kind: "box", at: [-5.7, 3], w: 2.7, h: 1.1, label: "PC1", step: 1 },
    { kind: "box", at: [-8.9, -3], w: 2.7, h: 1.1, label: "PC2", step: 1 },
    { kind: "box", at: [-5.7, -3], w: 2.7, h: 1.1, label: "PC3", tone: "good", step: 1 },
    { kind: "box", at: [-2.5, -3], w: 2.7, h: 1.1, label: "PC4", step: 1 },
    { kind: "segment", from: [-5.7, 2.45], to: [-5.7, 0.55], step: 1 },
    { kind: "segment", from: [-6.7, -0.55], to: [-8.9, -2.45], step: 1 },
    { kind: "segment", from: [-5.7, -0.55], to: [-5.7, -2.45], step: 1 },
    { kind: "segment", from: [-4.7, -0.55], to: [-2.5, -2.45], step: 1 },
    { kind: "vector", from: [-5.2, 2.35], to: [-5.2, 0.7], step: 1 },
    { kind: "label", at: [-5.0, 1.55], label: "To PC3", labelAt: "e", step: 1 },
    { kind: "vector", from: [-5.2, -0.7], to: [-5.2, -2.35], step: 1 },
    { kind: "vector", from: [-7.544, -0.684], to: [-8.644, -1.634], step: 1 },
    { kind: "vector", from: [-3.856, -0.684], to: [-2.756, -1.634], step: 1 },
    { kind: "label", at: [-5.7, -3.85], label: "Every other port", labelAt: "s", step: 1 },
    { kind: "box", at: [5.7, 0], w: 3.4, h: 1.1, label: "Switch", step: 3 },
    { kind: "box", at: [5.7, 3], w: 2.7, h: 1.1, label: "PC1", step: 3 },
    { kind: "box", at: [2.5, -3], w: 2.7, h: 1.1, label: "PC2", step: 3 },
    { kind: "box", at: [5.7, -3], w: 2.7, h: 1.1, label: "PC3", tone: "good", step: 3 },
    { kind: "box", at: [8.9, -3], w: 2.7, h: 1.1, label: "PC4", step: 3 },
    { kind: "segment", from: [5.7, 2.45], to: [5.7, 0.55], step: 3 },
    { kind: "segment", from: [4.7, -0.55], to: [2.5, -2.45], step: 3 },
    { kind: "segment", from: [5.7, -0.55], to: [5.7, -2.45], step: 3 },
    { kind: "segment", from: [6.7, -0.55], to: [8.9, -2.45], step: 3 },
    { kind: "vector", from: [6.2, 2.35], to: [6.2, 0.7], step: 3 },
    { kind: "label", at: [6.4, 1.55], label: "To PC3", labelAt: "e", step: 3 },
    { kind: "vector", from: [6.2, -0.7], to: [6.2, -2.35], tone: "good", step: 4 },
    { kind: "label", at: [5.7, -3.85], label: "PC3's port only", labelAt: "s", tone: "good", step: 4 },
  ],
};

/** Router: Network A and Network B, each with two computers, joined by a router; a packet for 10.0.0.7 goes from 192.168.1.5 through the router, which looks up its table. */
const routerFigure: Figure = {
  alt: "Two separate networks, Network A with computers 192.168.1.5 and 192.168.1.6, and Network B with computers 10.0.0.7 and 10.0.0.8, both joined to a router between them. A packet addressed to 10.0.0.7 leaves 192.168.1.5. The router's table says that addresses 10.0.0.x lie towards Network B, and arrows show the packet going through the router to 10.0.0.7.",
  axes: "none",
  view: { x: [-11.2, 11.2], y: [-3.4, 3.6] },
  elements: [
    { kind: "area", points: [[-10.8, -2.4], [-3.6, -2.4], [-3.6, 3.2], [-10.8, 3.2]], tone: "muted", step: 1 },
    { kind: "area", points: [[3.6, -2.4], [10.8, -2.4], [10.8, 3.2], [3.6, 3.2]], tone: "muted", step: 1 },
    { kind: "label", at: [-7, -2.4], label: "Network A", labelAt: "s", step: 1 },
    { kind: "label", at: [7, -2.4], label: "Network B", labelAt: "s", step: 1 },
    { kind: "box", at: [-7.4, 1.1], w: 6.2, h: 0.9, label: "192.168.1.5", step: 1 },
    { kind: "box", at: [-7.4, -1.1], w: 6.2, h: 0.9, label: "192.168.1.6", step: 1 },
    { kind: "box", at: [7.4, 1.1], w: 6.2, h: 0.9, label: "10.0.0.7", tone: "good", step: 1 },
    { kind: "box", at: [7.4, -1.1], w: 6.2, h: 0.9, label: "10.0.0.8", step: 1 },
    { kind: "box", at: [0, 0], w: 3.4, h: 1.2, label: "Router", step: 1 },
    { kind: "segment", from: [-4.3, 1.1], to: [-1.7, 0.15], step: 1 },
    { kind: "segment", from: [-4.3, -1.1], to: [-1.7, -0.15], step: 1 },
    { kind: "segment", from: [1.7, 0.15], to: [4.3, 1.1], step: 1 },
    { kind: "segment", from: [1.7, -0.15], to: [4.3, -1.1], step: 1 },
    { kind: "label", at: [-7.4, 1.8], label: "To 10.0.0.7", labelAt: "n", step: 2 },
    { kind: "box", at: [0, 2.2], w: 6.2, h: 0.9, label: "10.0.0.x → B", tone: "muted", step: 3 },
    { kind: "vector", from: [-3.77, 1.33], to: [-1.95, 0.67], tone: "good", step: 4 },
    { kind: "vector", from: [1.95, 0.67], to: [3.77, 1.33], tone: "good", step: 4 },
  ],
};

/** Modems: PC A, a modem, the telephone line, a modem, PC B; square waves on the digital cables, a smooth wave on the line; modulation at the sending modem, demodulation at the receiving one. */
const modemFigure: Figure = {
  alt: "PC A joined to a modem, which is joined by a telephone line to a second modem joined to PC B. The cables between each computer and its modem carry a square, digital wave; the telephone line carries a smooth, analog wave. The sending modem is marked Modulation and the receiving modem Demodulation.",
  axes: "none",
  view: { x: [-11, 11], y: [-1.5, 2.8] },
  elements: [
    { kind: "box", at: [-9.6, 0], w: 2.6, h: 1, label: "PC A", step: 1 },
    { kind: "box", at: [-4.8, 0], w: 3.6, h: 1, label: "Modem", step: 1 },
    { kind: "box", at: [4.8, 0], w: 3.6, h: 1, label: "Modem", step: 1 },
    { kind: "box", at: [9.6, 0], w: 2.6, h: 1, label: "PC B", step: 1 },
    { kind: "segment", from: [-8.3, 0], to: [-6.6, 0], step: 1 },
    { kind: "segment", from: [-3, 0], to: [3, 0], step: 1 },
    { kind: "segment", from: [6.6, 0], to: [8.3, 0], step: 1 },
    { kind: "label", at: [0, 0], label: "Telephone line", labelAt: "n", step: 1 },
    { kind: "curve", points: [[-8.15, 0.45], [-7.87, 0.45], [-7.87, 0.95], [-7.59, 0.95], [-7.59, 0.45], [-7.31, 0.45], [-7.31, 0.95], [-7.03, 0.95], [-7.03, 0.45], [-6.75, 0.45]], step: 2 },
    { kind: "curve", points: [[6.75, 0.45], [7.03, 0.45], [7.03, 0.95], [7.31, 0.95], [7.31, 0.45], [7.59, 0.45], [7.59, 0.95], [7.87, 0.95], [7.87, 0.45], [8.15, 0.45]], step: 2 },
    { kind: "curve", points: [[-3.2, 1.5], [-3.0, 1.712], [-2.8, 1.8], [-2.6, 1.712], [-2.4, 1.5], [-2.2, 1.288], [-2.0, 1.2], [-1.8, 1.288], [-1.6, 1.5], [-1.4, 1.712], [-1.2, 1.8], [-1.0, 1.712], [-0.8, 1.5], [-0.6, 1.288], [-0.4, 1.2], [-0.2, 1.288], [0.0, 1.5], [0.2, 1.712], [0.4, 1.8], [0.6, 1.712], [0.8, 1.5], [1.0, 1.288], [1.2, 1.2], [1.4, 1.288], [1.6, 1.5], [1.8, 1.712], [2.0, 1.8], [2.2, 1.712], [2.4, 1.5], [2.6, 1.288], [2.8, 1.2], [3.0, 1.288], [3.2, 1.5]], tone: "good", step: 2 },
    { kind: "label", at: [-7.3, 1.05], label: "Digital", labelAt: "n", step: 2 },
    { kind: "label", at: [0, 2.0], label: "Analog", labelAt: "n", tone: "good", step: 2 },
    { kind: "label", at: [7.3, 1.05], label: "Digital", labelAt: "n", step: 2 },
    { kind: "label", at: [-4.8, -0.5], label: "Modulation", labelAt: "s", step: 3 },
    { kind: "label", at: [4.8, -0.5], label: "Demodulation", labelAt: "s", step: 4 },
  ],
};

/** TCP/IP: a sender and a receiver at 10.0.0.7; TCP's numbered packets 1, 2, 3 on their way; packet 2 is lost and sent again. */
const tcpFigure: Figure = {
  alt: "A sender on the left and a receiver on the right, with IP address 10.0.0.7, joined by a dashed path across the network. Three numbered packets, 1, 2 and 3, travel from the sender to the receiver. Packet 2 is marked lost, and a second copy of packet 2 is sent again below the others.",
  axes: "none",
  view: { x: [-11, 11], y: [-2.1, 2.3] },
  elements: [
    { kind: "box", at: [-8.6, 0], w: 3.8, h: 1.1, label: "Sender" },
    { kind: "box", at: [8.2, 0], w: 5.2, h: 1.1, label: "Receiver" },
    { kind: "segment", from: [-6.7, 0], to: [5.6, 0], dashed: true, tone: "muted", step: 4 },
    { kind: "label", at: [8.2, -0.55], label: "10.0.0.7", labelAt: "s", step: 4 },
    { kind: "box", at: [-3, 1.2], w: 1.2, h: 0.9, label: "1", step: 5 },
    { kind: "box", at: [0, 1.2], w: 1.2, h: 0.9, label: "2", step: 5 },
    { kind: "box", at: [3.8, 1.2], w: 1.2, h: 0.9, label: "3", step: 5 },
    { kind: "vector", from: [-6.5, 1.2], to: [-4, 1.2], step: 5 },
    { kind: "box", at: [0, 1.2], w: 1.2, h: 0.9, label: "2", tone: "bad", step: 6 },
    { kind: "label", at: [0.7, 1.2], label: "Lost", labelAt: "e", tone: "bad", step: 6 },
    { kind: "vector", from: [-6.5, -1.2], to: [-0.8, -1.2], tone: "good", step: 6 },
    { kind: "box", at: [0, -1.2], w: 1.2, h: 0.9, label: "2", tone: "good", step: 6 },
    { kind: "label", at: [0.8, -1.2], label: "Sent again", labelAt: "e", tone: "good", step: 6 },
  ],
};

export const c03: Concept = {
  id: "C03",
  status: "approved",
  hook: {
    prompt: t`A lab joins 20 computers through one hub. PC1 sends a file to PC2. How many computers does the file reach? And if a switch takes the hub's place?`,
    reveal: t`Through the hub it reaches all 19 other computers, though only PC2 keeps it. A switch reads the address on each frame and, once it has learned which port PC2 is on, sends it to PC2 alone, so the other 18 never see it.`,
  },
  explanation: {
    intuition: [
      t`Devices join computers into a network, and networks into bigger ones.`,
      t`Some devices only pass the signal on; others read an address and decide where the data goes.`,
      t`A hub sends what it gets to everyone; a switch sends it only to the computer it is for.`,
      t`A router joins separate networks and picks a path for each packet, as a post office sorts letters by address.`,
      t`A modem lets a computer send data over a telephone or cable line.`,
      t`**Protocols**, such as TCP/IP, HTTP and FTP, are the rules for how data is addressed, sent and checked.`,
    ],
    formal: [
      {
        title: "Network card and MAC address",
        points: [
          t`A **NIC** (network interface card) joins a computer to the network's cable or wireless link.`,
          t`The NIC turns the computer's data into signals for the medium, and signals back into data.`,
          t`Data travels in **frames**: blocks that carry the destination's address and the sender's address with the data.`,
          t`Each NIC has a **MAC address** (Media Access Control address), fixed in it by its maker: 48 bits long.`,
          t`A MAC address is written as 12 hexadecimal digits in six pairs, such as 00-1A-2B-3C-4D-5E.`,
          t`Makers give every card a different MAC address, so it names one computer on a LAN.`,
        ],
      },
      {
        title: "Repeaters and hubs",
        points: [
          t`A signal weakens along a cable; a **repeater** regenerates it to full strength and sends it on, so the cable can run further.`,
          t`A repeater passes on every bit it receives; it reads no address.`,
          t`A **hub** joins the computers of a star; each cable plugs into one of its **ports**, its sockets.`,
          t`A signal arriving at one port of a hub goes out on all the other ports.`,
          t`An **active hub** regenerates the signal, like a repeater with many ports, and needs electric power; a **passive hub** only passes it on.`,
          t`An **intelligent hub** is an active hub that can also monitor each port's traffic, find faults and be configured.`,
        ],
      },
      {
        title: "Hub versus switch",
        points: [
          t`Through a hub, every computer receives every frame; only the one whose MAC address it carries keeps it.`,
          t`So a hub's computers share one channel, and two sending at once garble each other's signals, a **collision**.`,
          t`A **switch** also joins the computers of a star, but it reads each frame's destination MAC address.`,
          t`It sends the frame out of the destination's port only; a switch costs more than a hub.`,
          t`It learns which MAC address is on which port from each frame's sender address; until then, it sends the frame out of every port.`,
          t`So, once it has learned the port, other computers never see the frame, and pairs on different ports can send at once.`,
        ],
        figure: hubSwitchFigure,
      },
      {
        title: "Bridges",
        points: [
          t`A **bridge** joins two **segments**, parts of one LAN, and passes frames between them.`,
          t`It keeps a table of the MAC addresses on each side.`,
          t`A frame for a computer on the sender's own side is kept on that side: the bridge **filters** it.`,
          t`A frame for the other side crosses, so each segment carries less traffic and has fewer collisions.`,
          t`A bridge joins segments that use the same protocols; a switch works like a bridge with many ports.`,
        ],
      },
      {
        title: "Routers and gateways",
        points: [
          t`A **router** joins two or more separate networks, such as a college LAN and the Internet.`,
          t`Data crosses networks in **packets**, each carrying its destination's **IP address**: the network and the computer on it.`,
          t`The router looks the address up in its **routing table**, a list of which way leads to which network.`,
          t`It sends the packet on by the best path it knows; across the Internet, many routers pass it on in turn.`,
          t`Switches and bridges work inside one network, by MAC address; routers work between networks, by IP address.`,
          t`A **gateway** translates between networks with different protocols; a router joins same-protocol networks, and a PC's "default gateway" setting means its router.`,
        ],
        figure: routerFigure,
      },
      {
        title: "IPv4 addresses",
        points: [
          t`An **IPv4 address** is 32 bits long, written as four decimal numbers separated by dots, such as 192.168.1.10.`,
          t`Each of the four numbers stands for 8 bits, so it runs from 0 to 255.`,
          t`So 172.16.300.4 is not a valid address: 300 is more than 255.`,
          t`The network gives a computer its IP address, so it can change when the computer joins another network.`,
          t`The 48-bit MAC address stays fixed in the card wherever the computer goes.`,
          t`There are too few IPv4 addresses for every device, so a newer form, **IPv6**, uses 128 bits.`,
        ],
      },
      {
        title: "Modems",
        points: [
          t`A **modem** (modulator-demodulator) joins a computer to a telephone or cable line.`,
          t`A computer's signal is **digital**, pulses for 0 and 1; such a line carries an **analog** signal, a smoothly varying wave.`,
          t`**Modulation:** at the sending end, the modem turns the computer's digital signal into an analog one for the line.`,
          t`**Demodulation:** at the receiving end, the other modem turns the analog signal back into digital.`,
          t`An **internal modem** is a card fitted inside the computer; an **external modem** is a separate box joined to it by a cable.`,
        ],
        figure: modemFigure,
      },
      {
        title: "Protocols and TCP/IP",
        points: [
          t`A **protocol** is a set of rules that every system on a network follows so that they can communicate.`,
          t`It fixes how data is formatted, addressed, sent, checked for errors and received.`,
          t`**TCP/IP** is the protocol suite of the Internet: TCP and IP work together.`,
          t`**IP** (Internet Protocol) defines each computer's IP address and routes each packet towards it.`,
          t`**TCP** (Transmission Control Protocol) breaks a message into numbered packets; the receiver checks them and puts them in order.`,
          t`If a packet is lost or damaged, TCP has it sent again, so TCP gives **reliable** delivery.`,
        ],
        figure: tcpFigure,
      },
      {
        title: "Protocols for services",
        points: [
          t`**HTTP** (HyperText Transfer Protocol) carries web pages from a web server to a browser.`,
          t`**FTP** (File Transfer Protocol) copies files between two computers: uploading to a server and downloading from it.`,
          t`**SMTP** (Simple Mail Transfer Protocol) sends email from the sender's computer on to the mail servers.`,
          t`**POP** (Post Office Protocol) fetches email from the mailbox to the user's computer; **IMAP**, a newer one, fetches it but keeps it on the server.`,
          t`**Telnet** lets a user log in to a remote computer and type commands on it, as if sitting at it.`,
          t`Each of these services usually hands its data to TCP/IP to deliver.`,
        ],
      },
    ],
    worked: {
      prompt: t`Meera, in her college's computer lab, emails a file to a friend in another city. Which device or protocol does each job on the way?`,
      steps: [
        t`Her mail program uses SMTP to send the email towards her mail server.`,
        t`TCP breaks the email into numbered packets, and IP puts the mail server's IP address on each one.`,
        t`Her NIC sends the packets out in frames; the lab's switch passes them only to the port of the college's router.`,
        t`The router reads each packet's IP address and sends it into the Internet, where other routers pass it on.`,
        t`TCP at the mail server checks that every packet arrived and puts them in order; her friend's mail program later fetches the email by POP.`,
      ],
      answer: t`SMTP sends the email; TCP and IP split, address and check it; the NIC and the switch carry it across the LAN; routers carry it across the Internet; and POP fetches it for her friend.`,
    },
    visualSpec: t`Send a frame from one computer and watch it spread out of every port of a hub but only one port of a switch; then send a packet between two networks and watch the router choose its path.`,
  },
  misconceptions: [
    {
      id: "C03-M1",
      mistake: "Swaps the hub and the switch: thinks a hub, or an intelligent hub, reads a frame's address and sends it out of one port only, as a switch does.",
      remediation: "Every kind of hub sends a signal out on all its other ports. A switch reads each frame's destination MAC address and sends it out of that computer's port only.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M2",
      mistake: "Thinks a repeater reads addresses and directs frames to their destination.",
      remediation: "A repeater only regenerates a weak signal and passes on every bit; it reads no address. A switch is the device that sends each frame to its destination's port.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M3",
      mistake: "Mixes up the MAC and IP addresses: thinks the IP address is the one fixed in the network card by its maker.",
      remediation: "The 48-bit MAC address is fixed in the card by its maker. The 32-bit IPv4 address is given by the network, and can change when the computer joins another network.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M4",
      mistake: "Thinks a gateway is needed to join any two networks, even ones that use the same protocols, such as a LAN and the Internet that both use TCP/IP.",
      remediation: "A gateway translates between networks that use different protocols. Networks that both use IP are joined by a router.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M5",
      mistake: "Mixes up the two ends of a modem link: thinks the receiving modem modulates, turning digital signals into analog.",
      remediation: "The sending modem modulates: digital to analog for the line. The receiving modem demodulates: analog back to digital for the computer.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M6",
      mistake: "Mixes up the repeater's and the modem's jobs: thinks a modem regenerates weak signals, or that a repeater or active hub turns digital signals into analog.",
      remediation: "A repeater, or an active hub, regenerates the same signal to full strength. A modem changes the signal's form, from digital to analog and back, for a telephone or cable line.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M7",
      mistake: "Swaps the active and passive hubs: thinks a passive hub regenerates the signal and needs power.",
      remediation: "An active hub regenerates the signal and needs electric power. A passive hub only passes the signal on and needs no power.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M8",
      mistake: "Mixes up what bridges and routers join: thinks a bridge joins a LAN to the Internet and chooses paths, or that a router sorts frames between the computers of one LAN.",
      remediation: "A bridge joins two segments of one LAN, by MAC address. A router joins separate networks, such as a LAN and the Internet, and chooses each packet's path by its IP address.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M9",
      mistake: "Swaps the jobs of TCP and IP: thinks TCP gives the addresses and routes the packets.",
      remediation: "IP defines each computer's IP address and routes each packet towards it. TCP numbers the packets, checks they all arrive in order, and has lost ones sent again.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M10",
      mistake: "Swaps SMTP and POP: thinks SMTP fetches new email from the mailbox on the server.",
      remediation: "SMTP sends email from the sender on to the mail servers. POP fetches the email waiting in a mailbox down to the user's computer.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M11",
      mistake: "Thinks FTP is used to fetch anything from a server, email included, because it transfers files.",
      remediation: "FTP copies files to and from a server. Email has its own protocols: SMTP to send it, and POP (or IMAP) to fetch it.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M12",
      mistake: "Guesses Telnet's job from its name: takes it for a messaging or telephone protocol.",
      remediation: "Telnet lets a user log in to a remote computer and type commands on it. Email is fetched by POP or IMAP.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M13",
      mistake: "Takes a protocol for hardware: thinks TCP/IP is a cable or device that joins computers.",
      remediation: "A protocol is a set of rules, not hardware. TCP/IP is the set of rules for addressing, sending and checking data on the Internet, whatever cables carry it.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M14",
      mistake: "Thinks a modem routes data: that it reads IP addresses, chooses paths and joins networks, as a router does.",
      remediation: "A modem only turns signals between digital and analog for a telephone or cable line. Reading IP addresses and choosing each packet's path is a router's job.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C03-Q1",
      source: { kind: "authored" },
      stem: t`Which device, at the centre of one star LAN, sends each frame only out of the port of the computer it is addressed to?`,
      verify: { kind: "value", inputs: {  }, params: { q: "one_port" } },
      options: [
        { key: "A", text: t`Repeater`, correct: false, misconceptionId: "C03-M2", value: "repeater_dev" },
        { key: "B", text: t`Switch`, correct: true, value: "switch_dev" },
        { key: "C", text: t`Router`, correct: false, misconceptionId: "C03-M8", value: "router_dev" },
        { key: "D", text: t`Hub`, correct: false, misconceptionId: "C03-M1", value: "hub_dev" },
      ],
      solution: {
        steps: [
          t`A hub sends every frame out on all its other ports, and a repeater only regenerates the signal.`,
          t`A router joins separate networks; it is not what sorts frames between the computers of one LAN.`,
          t`A switch reads each frame's destination MAC address and sends it out of that computer's port only: the switch.`,
        ],
      },
    },
    {
      id: "C03-Q2",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/networking/2026 March a9d2096a" },
      stem: t`Which one of the following statements about the types of hub is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "hub_types" } },
      options: [
        { key: "A", text: t`A passive hub regenerates the signal, so it needs an electric supply`, correct: false, misconceptionId: "C03-M7", value: "passive_regenerates" },
        { key: "B", text: t`An intelligent hub reads each frame's address and sends it out of one port only`, correct: false, misconceptionId: "C03-M1", value: "intelligent_one_port" },
        { key: "C", text: t`An active hub turns the digital signal into analog so that it travels further`, correct: false, misconceptionId: "C03-M6", value: "active_to_analog" },
        { key: "D", text: t`An intelligent hub is an active hub that also monitors each port's traffic`, correct: true, value: "intelligent_monitors" },
      ],
      solution: {
        steps: [
          t`An active hub regenerates the same signal and needs power; it does not change it to analog. A passive hub only passes the signal on and needs no power.`,
          t`Every hub, intelligent or not, sends a signal out on all its other ports.`,
          t`An intelligent hub is an active hub that can also monitor each port's traffic: correct.`,
        ],
      },
    },
    {
      id: "C03-Q3",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/networking/2023 March 093ce5f9" },
      stem: t`Two computers exchange data over a telephone line, with a modem at each end. What does the modem at the receiving end do?`,
      verify: { kind: "value", inputs: {  }, params: { q: "modem_rx" } },
      options: [
        { key: "A", text: t`It turns the analog signal from the line back into digital: demodulation`, correct: true, value: "demodulates" },
        { key: "B", text: t`It turns the computer's digital signal into analog for the line: modulation`, correct: false, misconceptionId: "C03-M5", value: "modulates_rx" },
        { key: "C", text: t`It regenerates the weakened signal so that it can travel further`, correct: false, misconceptionId: "C03-M6", value: "regenerates_line" },
        { key: "D", text: t`It reads each packet's IP address and chooses the path it takes`, correct: false, misconceptionId: "C03-M14", value: "routes_by_ip" },
      ],
      solution: {
        steps: [
          t`The line carries an analog signal, but the computer works with digital signals.`,
          t`Modulation, digital to analog, happens at the sending end; at the receiving end the modem turns the analog signal back into digital: demodulation.`,
          t`Regenerating a signal is a repeater's job, and choosing paths by IP address is a router's.`,
        ],
      },
    },
    {
      id: "C03-Q4",
      source: { kind: "authored" },
      stem: t`A college joins its LAN to the Internet. Both use TCP/IP. Which device joins the two networks and chooses the path for each packet that leaves the LAN?`,
      verify: { kind: "value", inputs: {  }, params: { q: "lan_internet" } },
      options: [
        { key: "A", text: t`Bridge`, correct: false, misconceptionId: "C03-M8", value: "bridge_join" },
        { key: "B", text: t`Modem`, correct: false, misconceptionId: "C03-M14", value: "modem_join" },
        { key: "C", text: t`Router`, correct: true, value: "router_join" },
        { key: "D", text: t`Gateway`, correct: false, misconceptionId: "C03-M4", value: "gateway_join" },
      ],
      solution: {
        steps: [
          t`A bridge joins two segments of one LAN by MAC address, and a modem only turns signals between digital and analog.`,
          t`A gateway translates between different protocols; here both use TCP/IP, so none is needed (the "default gateway" in a computer's settings is this router).`,
          t`A router joins separate networks and chooses each packet's path by its IP address: the router.`,
        ],
      },
    },
    {
      id: "C03-Q5",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about TCP/IP is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "tcp_ip" } },
      options: [
        { key: "A", text: t`TCP gives each computer its address and routes each packet towards it`, correct: false, misconceptionId: "C03-M9", value: "tcp_addresses" },
        { key: "B", text: t`A computer's IP address is fixed in its network card by the card's maker`, correct: false, misconceptionId: "C03-M3", value: "ip_in_card" },
        { key: "C", text: t`TCP/IP is the kind of cable that the Internet's computers are joined by`, correct: false, misconceptionId: "C03-M13", value: "tcpip_cable" },
        { key: "D", text: t`TCP has lost or damaged packets sent again`, correct: true, value: "tcp_resends" },
      ],
      solution: {
        steps: [
          t`TCP/IP is a set of rules, not a cable; IP gives the addresses and routes the packets.`,
          t`The address fixed in the card by its maker is the MAC address; the network gives the IP address.`,
          t`TCP numbers the packets, checks they all arrive, and has a lost or damaged one sent again: correct.`,
        ],
      },
    },
    {
      id: "C03-Q6",
      source: { kind: "authored" },
      stem: t`Which protocol does a mail program use to fetch new email from the mailbox on the mail server down to the user's computer?`,
      verify: { kind: "value", inputs: {  }, params: { q: "fetch_mail" } },
      options: [
        { key: "A", text: t`SMTP`, correct: false, misconceptionId: "C03-M10", value: "smtp_proto" },
        { key: "B", text: t`POP`, correct: true, value: "pop_proto" },
        { key: "C", text: t`Telnet`, correct: false, misconceptionId: "C03-M12", value: "telnet_proto" },
        { key: "D", text: t`FTP`, correct: false, misconceptionId: "C03-M11", value: "ftp_proto" },
      ],
      solution: {
        steps: [
          t`SMTP sends email on to the mail servers; it does not fetch it.`,
          t`FTP copies files, and Telnet logs a user in to a remote computer.`,
          t`POP, the Post Office Protocol, fetches the email waiting in the mailbox: POP.`,
        ],
      },
    },
  ],
};
