import type { Concept, Figure } from "../../../types.ts";

const t = String.raw;

/** Twisted pair, side view: two insulated copper wires twisted round each other; noise reaches both; the same noise on both cancels. */
const twistFigure: Figure = {
  alt: "Side view of a twisted pair: two insulated copper wires wound round each other, crossing again and again along the cable. Two arrows bring electrical noise down onto the pair from outside. A note says that both wires pick up the same noise, so it cancels.",
  axes: "none",
  view: { x: [-0.6, 13.2], y: [-2.9, 3.2] },
  elements: [
    { kind: "curve", points: [[0, 0], [0.393, 0.23], [0.785, 0.424], [1.178, 0.554], [1.571, 0.6], [1.963, 0.554], [2.356, 0.424], [2.749, 0.23], [3.142, 0], [3.534, -0.23], [3.927, -0.424], [4.32, -0.554], [4.712, -0.6], [5.105, -0.554], [5.498, -0.424], [5.89, -0.23], [6.283, 0], [6.676, 0.23], [7.069, 0.424], [7.461, 0.554], [7.854, 0.6], [8.247, 0.554], [8.639, 0.424], [9.032, 0.23], [9.425, 0], [9.817, -0.23], [10.21, -0.424], [10.603, -0.554], [10.996, -0.6], [11.388, -0.554], [11.781, -0.424], [12.174, -0.23], [12.566, 0]], step: 1 },
    { kind: "curve", points: [[0, 0], [0.393, -0.23], [0.785, -0.424], [1.178, -0.554], [1.571, -0.6], [1.963, -0.554], [2.356, -0.424], [2.749, -0.23], [3.142, 0], [3.534, 0.23], [3.927, 0.424], [4.32, 0.554], [4.712, 0.6], [5.105, 0.554], [5.498, 0.424], [5.89, 0.23], [6.283, 0], [6.676, -0.23], [7.069, -0.424], [7.461, -0.554], [7.854, -0.6], [8.247, -0.554], [8.639, -0.424], [9.032, -0.23], [9.425, 0], [9.817, 0.23], [10.21, 0.424], [10.603, 0.554], [10.996, 0.6], [11.388, 0.554], [11.781, 0.424], [12.174, 0.23], [12.566, 0]], tone: "muted", step: 1 },
    { kind: "label", at: [6.283, -0.8], label: "Two insulated copper wires", labelAt: "s", step: 1 },
    { kind: "vector", from: [1.571, 3], to: [1.571, 0.85], tone: "bad", step: 2 },
    { kind: "vector", from: [10.996, 3], to: [10.996, 0.85], tone: "bad", step: 2 },
    { kind: "label", at: [6.283, 3], label: "Noise (EMI)", labelAt: "s", tone: "bad", step: 2 },
    { kind: "label", at: [6.283, -1.75], label: "Same noise on both: the difference cancels it", labelAt: "s", tone: "good", step: 3 },
  ],
};

/** UTP and STP cross-sections: four pairs of insulated copper wires in a jacket; STP adds a foil shield round each pair. */
const utpStpFigure: Figure = {
  alt: "Two cable cross-sections side by side. Left, UTP: a plastic jacket holding four pairs of insulated copper wires, with nothing round the pairs. Right, STP: the same four pairs, but each pair is wrapped in its own foil shield inside the jacket.",
  axes: "none",
  view: { x: [-6.4, 10.2], y: [-3.4, 3.4] },
  elements: [
    { kind: "circle", centre: [-3.6, 0], r: 2.5, step: 1 },
    { kind: "circle", centre: [-5.07, 1.05], r: 0.4, step: 1 },
    { kind: "region", within: [{ kind: "disc", centre: [-5.07, 1.05], r: 0.16 }], step: 1 },
    { kind: "circle", centre: [-4.23, 1.05], r: 0.4, step: 1 },
    { kind: "region", within: [{ kind: "disc", centre: [-4.23, 1.05], r: 0.16 }], step: 1 },
    { kind: "circle", centre: [-5.07, -1.05], r: 0.4, step: 1 },
    { kind: "region", within: [{ kind: "disc", centre: [-5.07, -1.05], r: 0.16 }], step: 1 },
    { kind: "circle", centre: [-4.23, -1.05], r: 0.4, step: 1 },
    { kind: "region", within: [{ kind: "disc", centre: [-4.23, -1.05], r: 0.16 }], step: 1 },
    { kind: "circle", centre: [-2.97, 1.05], r: 0.4, step: 1 },
    { kind: "region", within: [{ kind: "disc", centre: [-2.97, 1.05], r: 0.16 }], step: 1 },
    { kind: "circle", centre: [-2.13, 1.05], r: 0.4, step: 1 },
    { kind: "region", within: [{ kind: "disc", centre: [-2.13, 1.05], r: 0.16 }], step: 1 },
    { kind: "circle", centre: [-2.97, -1.05], r: 0.4, step: 1 },
    { kind: "region", within: [{ kind: "disc", centre: [-2.97, -1.05], r: 0.16 }], step: 1 },
    { kind: "circle", centre: [-2.13, -1.05], r: 0.4, step: 1 },
    { kind: "region", within: [{ kind: "disc", centre: [-2.13, -1.05], r: 0.16 }], step: 1 },
    { kind: "label", at: [-3.6, 2.5], label: "Jacket", labelAt: "n", step: 1 },
    { kind: "label", at: [-3.6, -2.5], label: "UTP", labelAt: "s", step: 1 },
    { kind: "circle", centre: [3.6, 0], r: 2.5, step: 3 },
    { kind: "circle", centre: [2.55, 1.05], r: 0.92, tone: "good", step: 3 },
    { kind: "circle", centre: [2.13, 1.05], r: 0.4, step: 3 },
    { kind: "region", within: [{ kind: "disc", centre: [2.13, 1.05], r: 0.16 }], step: 3 },
    { kind: "circle", centre: [2.97, 1.05], r: 0.4, step: 3 },
    { kind: "region", within: [{ kind: "disc", centre: [2.97, 1.05], r: 0.16 }], step: 3 },
    { kind: "circle", centre: [2.55, -1.05], r: 0.92, tone: "good", step: 3 },
    { kind: "circle", centre: [2.13, -1.05], r: 0.4, step: 3 },
    { kind: "region", within: [{ kind: "disc", centre: [2.13, -1.05], r: 0.16 }], step: 3 },
    { kind: "circle", centre: [2.97, -1.05], r: 0.4, step: 3 },
    { kind: "region", within: [{ kind: "disc", centre: [2.97, -1.05], r: 0.16 }], step: 3 },
    { kind: "circle", centre: [4.65, 1.05], r: 0.92, tone: "good", step: 3 },
    { kind: "circle", centre: [4.23, 1.05], r: 0.4, step: 3 },
    { kind: "region", within: [{ kind: "disc", centre: [4.23, 1.05], r: 0.16 }], step: 3 },
    { kind: "circle", centre: [5.07, 1.05], r: 0.4, step: 3 },
    { kind: "region", within: [{ kind: "disc", centre: [5.07, 1.05], r: 0.16 }], step: 3 },
    { kind: "circle", centre: [4.65, -1.05], r: 0.92, tone: "good", step: 3 },
    { kind: "circle", centre: [4.23, -1.05], r: 0.4, step: 3 },
    { kind: "region", within: [{ kind: "disc", centre: [4.23, -1.05], r: 0.16 }], step: 3 },
    { kind: "circle", centre: [5.07, -1.05], r: 0.4, step: 3 },
    { kind: "region", within: [{ kind: "disc", centre: [5.07, -1.05], r: 0.16 }], step: 3 },
    { kind: "label", at: [3.6, -2.5], label: "STP", labelAt: "s", step: 3 },
    { kind: "segment", from: [5.3, 1.7], to: [6.5, 2.4], tone: "good", step: 3 },
    { kind: "label", at: [6.5, 2.4], label: "Foil shield", labelAt: "e", tone: "good", step: 3 },
    { kind: "segment", from: [5.07, -1.05], to: [6.25, -1.95], step: 3 },
    { kind: "label", at: [6.5, -2.1], label: "Copper wire", labelAt: "e", step: 3 },
  ],
};

/** Coaxial cable cross-section: copper conductor at the centre, insulator round it, a braided shield, and the jacket outside. */
const coaxFigure: Figure = {
  alt: "Cross-section of a coaxial cable: a solid copper conductor at the centre; round it a thick plastic insulator; over that a braided metal shield, drawn dashed; and outside everything a plastic jacket. Each layer is labelled at the right.",
  axes: "none",
  view: { x: [-2.8, 8.2], y: [-2.9, 2.9] },
  elements: [
    { kind: "region", within: [{ kind: "disc", centre: [0, 0], r: 0.5 }], step: 1 },
    { kind: "circle", centre: [0, 0], r: 0.5, step: 1 },
    { kind: "segment", from: [0.35, 0.35], to: [3.3, 1.9], step: 1 },
    { kind: "label", at: [3.3, 1.9], label: "Copper conductor", labelAt: "e", step: 1 },
    { kind: "region", within: [{ kind: "disc", centre: [0, 0], r: 1.5 }, { kind: "outsideDisc", centre: [0, 0], r: 0.5 }], tone: "muted", step: 2 },
    { kind: "circle", centre: [0, 0], r: 1.5, tone: "muted", step: 2 },
    { kind: "segment", from: [0.906, 0.423], to: [3.3, 0.65], tone: "muted", step: 2 },
    { kind: "label", at: [3.3, 0.65], label: "Insulator", labelAt: "e", tone: "muted", step: 2 },
    { kind: "circle", centre: [0, 0], r: 1.7, dashed: true, tone: "good", step: 3 },
    { kind: "circle", centre: [0, 0], r: 1.85, dashed: true, tone: "good", step: 3 },
    { kind: "segment", from: [1.764, -0.311], to: [3.3, -0.65], tone: "good", step: 3 },
    { kind: "label", at: [3.3, -0.65], label: "Braided shield", labelAt: "e", tone: "good", step: 3 },
    { kind: "circle", centre: [0, 0], r: 2.4, step: 4 },
    { kind: "segment", from: [1.72, -1.4], to: [3.3, -1.9], step: 4 },
    { kind: "label", at: [3.3, -1.9], label: "Jacket", labelAt: "e", step: 4 },
  ],
};

/** Optical fibre cross-section: a glass core at the centre, cladding round it, a buffer coating, and the jacket. */
const fibreFigure: Figure = {
  alt: "Cross-section of an optical fibre: a hair-thin glass core at the centre; round it a thicker layer of glass cladding, shaded; then a plastic buffer coating; and outside a protective jacket. Each layer is labelled at the left.",
  axes: "none",
  view: { x: [-8.2, 2.8], y: [-2.9, 2.9] },
  elements: [
    { kind: "region", within: [{ kind: "disc", centre: [0, 0], r: 0.4 }], tone: "good", step: 1 },
    { kind: "circle", centre: [0, 0], r: 0.4, tone: "good", step: 1 },
    { kind: "segment", from: [-0.28, 0.28], to: [-3.3, 1.9], tone: "good", step: 1 },
    { kind: "label", at: [-3.3, 1.9], label: "Glass core", labelAt: "w", tone: "good", step: 1 },
    { kind: "region", within: [{ kind: "disc", centre: [0, 0], r: 1.3 }, { kind: "outsideDisc", centre: [0, 0], r: 0.4 }], tone: "muted", step: 2 },
    { kind: "circle", centre: [0, 0], r: 1.3, tone: "muted", step: 2 },
    { kind: "segment", from: [-0.85, 0.4], to: [-3.3, 0.65], tone: "muted", step: 2 },
    { kind: "label", at: [-3.3, 0.65], label: "Cladding", labelAt: "w", tone: "muted", step: 2 },
    { kind: "circle", centre: [0, 0], r: 1.75, step: 3 },
    { kind: "segment", from: [-1.68, -0.47], to: [-3.3, -0.65], step: 3 },
    { kind: "label", at: [-3.3, -0.65], label: "Buffer coating", labelAt: "w", step: 3 },
    { kind: "circle", centre: [0, 0], r: 2.4, step: 3 },
    { kind: "segment", from: [-1.84, -1.54], to: [-3.3, -1.9], step: 3 },
    { kind: "label", at: [-3.3, -1.9], label: "Jacket", labelAt: "w", step: 3 },
  ],
};

/** Light in a fibre, side view: a light source sends a ray into the core; it meets the core-cladding boundary at more than the critical angle and bounces down the core. */
const tirFigure: Figure = {
  alt: "Side view of an optical fibre: a core between two bands of cladding, with a light source at the left end. A ray of light enters the core and strikes the boundary with the cladding at an angle θ to the normal, drawn dashed, larger than the critical angle. It is totally reflected, and goes on zigzagging down the core from one boundary to the other.",
  axes: "none",
  view: { x: [-4.2, 14.4], y: [-3, 3.7] },
  elements: [
    { kind: "area", points: [[0, 1.2], [14, 1.2], [14, 2.6], [0, 2.6]], label: "Cladding", tone: "muted" },
    { kind: "area", points: [[0, -1.2], [14, -1.2], [14, -2.6], [0, -2.6]], label: "Cladding", tone: "muted" },
    { kind: "segment", from: [0, 1.2], to: [14, 1.2], tone: "muted" },
    { kind: "segment", from: [0, -1.2], to: [14, -1.2], tone: "muted" },
    { kind: "box", at: [-2.2, 0], w: 3.4, h: 1.2, label: "Source" },
    { kind: "label", at: [7.5, 0.3], label: "Core", labelAt: "s" },
    { kind: "segment", from: [1.5, 0.1], to: [1.5, 2.4], dashed: true, step: 2 },
    { kind: "vector", from: [0, 0], to: [1.5, 1.2], tone: "good", step: 2 },
    { kind: "angle", at: [1.5, 1.2], from: 218.66, to: 270, step: 3 },
    { kind: "label", at: [1.07, 0.3], label: "θ", labelAt: "s", step: 3 },
    { kind: "vector", from: [1.5, 1.2], to: [4.5, -1.2], tone: "good", step: 3 },
    { kind: "vector", from: [4.5, -1.2], to: [7.5, 1.2], tone: "good", step: 4 },
    { kind: "vector", from: [7.5, 1.2], to: [10.5, -1.2], tone: "good", step: 4 },
    { kind: "vector", from: [10.5, -1.2], to: [13.5, 1.2], tone: "good", step: 4 },
    { kind: "label", at: [7.5, 2.7], label: "Total internal reflection", labelAt: "n", tone: "good", step: 4 },
  ],
};

/** Satellite link: earth station A beams the uplink to a geostationary satellite about 36,000 km up, which sends the downlink to earth station B. */
const satelliteFigure: Figure = {
  alt: "A curved strip of the Earth's surface with two earth stations, A and B, on it. High above sits a satellite. An arrow labelled Uplink goes from station A up to the satellite, and an arrow labelled Downlink comes from the satellite down to station B. A dashed line from the ground up to the satellite is marked about 36,000 km.",
  axes: "none",
  view: { x: [-6.6, 6.6], y: [-1.7, 7.9] },
  elements: [
    { kind: "arc", centre: [0, -14], r: 14, from: 65, to: 115, tone: "muted" },
    { kind: "box", at: [-3.6, 0.45], w: 3.2, h: 0.9, label: "Station A" },
    { kind: "box", at: [3.6, 0.45], w: 3.2, h: 0.9, label: "Station B" },
    { kind: "label", at: [0, -0.6], label: "Earth", labelAt: "s", tone: "muted" },
    { kind: "box", at: [0, 7], w: 3.4, h: 1, label: "Satellite", step: 1 },
    { kind: "vector", from: [-3.3, 0.95], to: [-0.9, 6.45], tone: "good", step: 2 },
    { kind: "label", at: [-2.2, 3.5], label: "Uplink", labelAt: "w", tone: "good", step: 2 },
    { kind: "vector", from: [0.9, 6.45], to: [3.3, 0.95], step: 3 },
    { kind: "label", at: [2.2, 3.5], label: "Downlink", labelAt: "e", step: 3 },
    { kind: "segment", from: [0, 0], to: [0, 1.25], dashed: true, tone: "muted", step: 4 },
    { kind: "segment", from: [0, 2.65], to: [0, 6.45], dashed: true, tone: "muted", step: 4 },
    { kind: "label", at: [0, 1.6], label: "About 36,000 km", labelAt: "n", tone: "muted", step: 4 },
  ],
};

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`Your TV remote stops working when you carry it into the next room, yet your phone stays on the home Wi-Fi in every room. Both send invisible waves through the air. Why does one pass the wall and not the other?`,
    reveal: t`The remote sends infrared, which cannot pass through walls; Wi-Fi uses radio waves, which can. Every medium, wired or wireless, has its own range, protection from noise and cost, and a network picks the one that suits the job.`,
  },
  explanation: {
    intuition: [
      t`Every network needs a path that carries its signals from one computer to another.`,
      t`Some paths are cables you can hold; others are waves through the air.`,
      t`Copper cables carry electrical signals; an optical fibre carries light.`,
      t`Electrical noise from motors and power lines can spoil a signal in copper, but not light in glass.`,
      t`Waves through the air need no cable, but most spread out, so others can pick them up.`,
      t`Each path trades the data it carries, the distance it reaches, its protection from noise and its cost.`,
    ],
    formal: [
      {
        title: "Guided and unguided media",
        points: [
          t`A **transmission medium** is the path that carries signals from a sender to a receiver.`,
          t`**Guided** (wired) media carry signals along a cable: twisted pair, coaxial cable and optical fibre.`,
          t`**Unguided** (wireless) media carry signals as electromagnetic waves through air or space, with no cable.`,
          t`Radio waves, microwaves, satellite links and infrared are unguided media.`,
          t`Optical fibre is a guided medium too: the glass guides its light, though no electricity flows.`,
        ],
      },
      {
        title: "Characteristics of media",
        points: [
          t`**Bandwidth** is the range of frequencies a medium carries; more bandwidth carries more data each second.`,
          t`**Attenuation** is the loss of signal strength with distance; a **repeater** boosts a weak signal on its way.`,
          t`**Interference** (EMI, electromagnetic interference) is outside electrical noise that disturbs the signal.`,
          t`**Distance** is how far a signal goes before it needs a repeater.`,
          t`**Cost** counts the cable, its connectors and its installation; ease of laying and repair matters too.`,
          t`**Security** is how hard it is for someone to tap, or secretly pick up, the signal.`,
        ],
      },
      {
        title: "Twisted pair cable",
        points: [
          t`A **twisted pair** is two insulated copper wires twisted round each other, like the strands of a rope.`,
          t`Noise from motors, power lines and nearby cables reaches the pair from outside.`,
          t`Twisting exposes both wires to nearly the same noise; the receiver reads the difference between them, so the noise mostly cancels.`,
          t`Twisting also cuts **crosstalk**, one pair picking up the signal of the pair beside it.`,
          t`A cable usually holds four pairs in a plastic jacket, and ends in an **RJ-45** plug.`,
          t`Unshielded twisted pair is the cheapest cable and the easiest to lay; telephone lines and most Ethernet LANs use it.`,
        ],
        figure: twistFigure,
      },
      {
        title: "UTP and STP",
        points: [
          t`**UTP** (unshielded twisted pair) has no metal shield round its pairs: only their insulation and the jacket.`,
          t`UTP is cheap, thin and flexible, so most office and school LANs use it.`,
          t`**STP** (shielded twisted pair) wraps each pair, or the whole bundle, in metal foil or braid.`,
          t`The shield keeps out more interference and crosstalk, so STP suits places with heavy electrical noise.`,
          t`But STP costs more, is thicker and stiffer, and its shield must be **earthed** (grounded).`,
          t`A shield reduces interference but does not remove it: STP is still a copper cable.`,
        ],
        figure: utpStpFigure,
      },
      {
        title: "Coaxial cable",
        points: [
          t`A **coaxial cable** has a solid copper **centre conductor** that carries the signal.`,
          t`Round it lies a plastic **insulator**, which keeps the conductor apart from the shield.`,
          t`Over the insulator a **braided shield** of fine copper mesh keeps outside noise out and the signal in.`,
          t`An outer plastic **jacket** protects the whole cable from knocks and damp.`,
          t`The conductor and the shield share one axis, so the cable is called co-axial.`,
        ],
        figure: coaxFigure,
      },
      {
        title: "Using coaxial cable",
        points: [
          t`Cable TV uses coaxial cable, and older Ethernet LANs did; a **BNC** connector joins it.`,
          t`Thin coaxial cable runs up to about 185 m without a repeater, and thick coaxial up to about 500 m.`,
          t`It carries more data than UTP, over longer distances, and picks up less noise.`,
          t`But it is thicker and stiffer than twisted pair, so it costs more and is harder to lay.`,
          t`It is still copper, so it picks up some interference, and it can be tapped.`,
        ],
      },
      {
        title: "Optical fibre",
        points: [
          t`An **optical fibre** carries data as pulses of light along its **core**, a hair-thin strand of very pure glass.`,
          t`Round the core lies the **cladding**, glass with a lower **refractive index** than the core's, so light travels a little faster in it.`,
          t`A plastic **buffer coating** and an outer **jacket** protect the fragile glass.`,
          t`At one end a light source, an **LED** or a **laser**, flashes the pulses into the core.`,
          t`At the other end a light detector turns the pulses back into electrical signals.`,
        ],
        figure: fibreFigure,
      },
      {
        title: "Total internal reflection",
        points: [
          t`A material's refractive index tells how much it slows light: the higher the index, the slower the light.`,
          t`Light passing into a lower-index material bends away from the **normal**, the line at right angles to the boundary.`,
          t`If its angle θ with the normal is more than the **critical angle**, no light passes out: all of it reflects back.`,
          t`This is **total internal reflection**; it happens at every bounce, so the light zigzags down the core.`,
          t`The light follows the fibre even round gentle bends, losing very little on the way.`,
          t`The cladding is no mirror: the reflection happens because its index is lower than the core's.`,
        ],
        figure: tirFigure,
      },
      {
        title: "Single-mode and multimode",
        points: [
          t`In **multimode** fibre the core is wider, so light takes many paths, or **modes**, at different angles.`,
          t`The paths have different lengths, so parts of a pulse arrive at different times and the pulse spreads.`,
          t`So multimode fibre suits shorter links, within a building or campus; it can use a cheap LED.`,
          t`In **single-mode** fibre the core is so thin that light goes almost straight down it, by one path.`,
          t`Single-mode fibre needs a laser, and costs more, but carries the most data the farthest.`,
        ],
      },
      {
        title: "Optical fibre: strengths and limits",
        points: [
          t`It has the highest bandwidth of all the media.`,
          t`Its signals go many kilometres before they need a repeater, much farther than copper's.`,
          t`Light in glass is not disturbed by electrical noise, so fibre can run beside motors and power lines.`,
          t`It gives off no electrical signal, so it is very hard to tap: it is secure.`,
          t`But it costs the most: the cable, the light sources and the special connectors.`,
          t`The glass is fragile, and joining two fibres needs special tools and skill.`,
        ],
      },
      {
        title: "Radio waves",
        points: [
          t`**Radio waves** are easy to make, travel long distances and spread out in all directions.`,
          t`They pass through walls, so the sender and the receiver need not face each other.`,
          t`Radio and TV broadcasts, mobile phones, Wi-Fi and Bluetooth all use radio waves.`,
          t`**Wi-Fi** is a wireless LAN: laptops and phones join a network through a wireless access point.`,
          t`**Bluetooth** joins devices only a few metres apart, such as a phone and its wireless earphones.`,
          t`Because radio spreads out, nearby signals can interfere, and anyone in range can pick it up.`,
        ],
      },
      {
        title: "Microwaves",
        points: [
          t`**Microwaves** are radio waves of very high frequency, which travel in straight lines.`,
          t`A dish antenna on a tower sends them as a narrow beam, aimed at the dish on the next tower.`,
          t`So the dishes need **line of sight**: a clear straight path, with no hill or building between them.`,
          t`The Earth curves, so long links use tall towers, with repeater towers some tens of kilometres apart.`,
          t`Microwave links need no cable over rough land, but heavy rain can weaken the beam.`,
        ],
      },
      {
        title: "Satellite communication",
        points: [
          t`A **communication satellite** is a relay station in space for microwave signals.`,
          t`An **earth station** beams the signal up to the satellite: this is the **uplink**.`,
          t`The satellite's **transponder** receives it, amplifies it and sends it down on another frequency: the **downlink**.`,
          t`A **geostationary** satellite orbits about 36,000 km above the equator, once a day, so it seems fixed in the sky.`,
          t`Its beam covers a huge area, and the cost of a link does not depend on the distance between the stations.`,
          t`But the trip up and down takes about a quarter of a second: a delay you notice in a phone call.`,
        ],
        figure: satelliteFigure,
      },
      {
        title: "Infrared",
        points: [
          t`**Infrared** waves have a higher frequency than microwaves, just below that of visible light.`,
          t`They work only over short distances, within a room, and need a fairly clear path.`,
          t`They do not pass through walls, so an infrared remote cannot work a TV through a wall.`,
          t`That is a benefit too: a signal in one room cannot disturb, or be picked up in, the next.`,
          t`TV and air-conditioner remotes use infrared; older phones and laptops used it to swap files.`,
        ],
      },
      {
        title: "Wireless: gains and losses",
        points: [
          t`Wireless media need no cables, so they are quick and cheap to set up across rivers, hills or old buildings.`,
          t`Users can move about and stay connected: this is called **mobility**.`,
          t`They reach remote places where laying a cable is hard.`,
          t`But weather, walls and other signals can weaken or disturb them, so they are less reliable than cable.`,
          t`And anyone in range may pick up the signal, so wireless is less secure unless the data is **encrypted** (scrambled by a code).`,
        ],
      },
      {
        title: "Comparing the media",
        points: [
          t`Bandwidth, lowest to highest: twisted pair, coaxial cable, optical fibre.`,
          t`Cost: UTP is the cheapest, coaxial cable and STP cost more, and optical fibre the most.`,
          t`Interference: UTP picks up the most, STP and coaxial cable less, and optical fibre none.`,
          t`Distance: a twisted-pair LAN cable runs up to about 100 m; fibre runs many kilometres without a repeater.`,
          t`Wireless needs no cable and gives mobility, but it is less secure and more easily disturbed than cable.`,
        ],
      },
    ],
    worked: {
      prompt: t`A school needs three links: a LAN inside one lab, with cables about 20 m long; a link to its second building about 2 km away, past a power substation; and access for students' laptops anywhere in the library. Which medium suits each?`,
      steps: [
        t`The lab's runs are short and cost matters, so UTP cable with RJ-45 plugs is enough.`,
        t`The second building is 2 km away, far beyond twisted pair's reach of about 100 m.`,
        t`The substation makes heavy electrical noise, which would disturb any copper cable.`,
        t`Optical fibre carries light, so the noise does not disturb it, and it runs kilometres without a repeater.`,
        t`In the library, students move about with laptops, so a wireless LAN, Wi-Fi, gives them mobility.`,
      ],
      answer: t`UTP for the lab, optical fibre to the second building, and Wi-Fi in the library.`,
    },
    visualSpec: t`Pick a medium and slide a distance and a noise level: watch the signal weaken and pick up noise along twisted pair or coaxial cable, stay clean down a fibre by total internal reflection, or bounce up to a satellite and back with its delay.`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Thinks a medium is guided only if electricity flows along a metal wire, so takes optical fibre, which carries light, for an unguided medium.",
      remediation: "A guided medium carries the signal along a cable; an unguided one sends waves through air or space. Optical fibre guides its light along the glass, so it is a guided medium.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M2",
      mistake: "Thinks the wires of a twisted pair are twisted only to make the cable stronger or easier to bend.",
      remediation: "The twist exposes both wires to nearly the same noise; the receiver reads the difference between them, so the noise mostly cancels. It also cuts crosstalk between neighbouring pairs.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M3",
      mistake: "Swaps UTP and STP: gives the unshielded cable the metal shield, and with it STP's cost and its use near electrical noise.",
      remediation: "UTP is unshielded: it is the cheap, thin cable of most LANs. STP is shielded: its foil or braid keeps out more noise, so it costs more and suits noisy places.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M4",
      mistake: "Thinks a metal shield makes a copper cable, such as STP, completely free of interference, as optical fibre is.",
      remediation: "A shield reduces interference but does not remove it: STP and coaxial cable still carry electrical signals in copper. Only optical fibre, which carries light, is free of electrical noise.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M5",
      mistake: "Thinks the cladding keeps light in the core by reflecting it like a mirror, because the cladding has the higher refractive index.",
      remediation: "The core has the higher refractive index. Light meeting the boundary with the lower-index cladding at more than the critical angle is totally reflected: total internal reflection, not a mirror.",
      fallback: { kind: "ext", topic: "refraction and total internal reflection" },
    },
    {
      id: "C02-M6",
      mistake: "Thinks multimode fibre, with its many light paths, carries signals farther than single-mode fibre.",
      remediation: "In multimode fibre the many paths have different lengths, so pulses spread and the reach is shorter. Single-mode fibre, with one path and a laser, carries data the farthest.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M7",
      mistake: "Thinks microwaves spread and bend round obstacles as ordinary radio waves do, so microwave towers need no line of sight.",
      remediation: "Microwaves travel in straight lines in a narrow beam, so the dishes on two towers need line of sight, with nothing in between. That is why the towers are tall and placed on high ground.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M8",
      mistake: "Swaps the uplink and the downlink of a satellite link.",
      remediation: "The uplink goes up, from the earth station to the satellite; the downlink comes down, from the satellite to an earth station.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M9",
      mistake: "Thinks infrared passes through walls as radio waves do.",
      remediation: "Infrared does not pass through walls, so it works only within one room: that is why a TV remote does not work from the next room. Radio waves, as used by Wi-Fi, do pass through walls.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M10",
      mistake: "Ranks cost by the metal in the cable: thinks thick, shielded coaxial cable is the costliest, and glass fibre, made from sand, is cheap.",
      remediation: "Optical fibre costs the most: its very pure glass, light sources, special connectors and skilled joining. UTP is the cheapest; coaxial cable and STP cost more.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M11",
      mistake: "Thinks a coaxial cable's braided shield is armour against knocks, so puts it outside the jacket.",
      remediation: "The braided shield lies under the jacket, over the insulator: it blocks electrical noise. From the centre out: copper conductor, insulator, braided shield, jacket.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M12",
      mistake: "Mixes up coaxial cable and optical fibre: gives coaxial cable a glass core and cladding, or thinks optical fibre carries electricity in a copper wire.",
      remediation: "Coaxial cable carries electrical signals in a copper conductor under a braided shield. Optical fibre carries light in a glass core inside a cladding, with no copper.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M13",
      mistake: "Thinks a coaxial cable is made of two twisted wires, as a twisted pair is.",
      remediation: "A coaxial cable has one centre conductor inside a braided shield, both on the same axis; that is where its name comes from. Two twisted wires make a twisted pair.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M14",
      mistake: "Thinks copper, a good conductor, loses less signal than glass, so coaxial cable reaches farther than optical fibre.",
      remediation: "Light in pure glass fades very little, so a fibre runs many kilometres without a repeater. A coaxial cable's signal weakens much sooner and needs repeaters far more often.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/networking/2023 March fd01e448" },
      stem: t`Which one of the following cables is the most expensive, and why?`,
      verify: { kind: "value", inputs: {  }, params: { q: "cost" } },
      options: [
        { key: "A", text: t`Coaxial cable: it has the most copper, under a thick braided metal shield`, correct: false, misconceptionId: "C02-M10", value: "coax_metal" },
        { key: "B", text: t`UTP: it wraps each of its twisted pairs in its own metal foil shield`, correct: false, misconceptionId: "C02-M3", value: "utp_shield" },
        { key: "C", text: t`Optical fibre: pure glass, light sources and special connectors`, correct: true, value: "fibre_cost" },
        { key: "D", text: t`STP: its metal shield keeps out all interference, better than any other cable`, correct: false, misconceptionId: "C02-M4", value: "stp_best" },
      ],
      solution: {
        steps: [
          t`Optical fibre needs very pure glass, light sources, special connectors and skilled joining, so it costs the most.`,
          t`UTP is the cheapest cable; it has no shield, and STP's shield adds cost.`,
          t`Coaxial cable costs more than UTP, but less than optical fibre; and no copper shield keeps out all interference.`,
        ],
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/networking/2024 March da05621c" },
      stem: t`Which one of the following statements about UTP and STP cables is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "utp_stp" } },
      options: [
        { key: "A", text: t`STP's metal shield keeps out interference as completely as optical fibre does`, correct: false, misconceptionId: "C02-M4", value: "stp_immune" },
        { key: "B", text: t`Their wires are twisted only to make the cables stronger and easier to bend`, correct: false, misconceptionId: "C02-M2", value: "twist_strength" },
        { key: "C", text: t`UTP's metal shield makes it the right choice near motors and power lines`, correct: false, misconceptionId: "C02-M3", value: "utp_noisy_sites" },
        { key: "D", text: t`STP: its shield cuts interference, but adds cost and stiffness`, correct: true, value: "stp_shield" },
      ],
      solution: {
        steps: [
          t`STP wraps its pairs in metal foil or braid, which keeps out more interference, but adds cost and stiffness: correct.`,
          t`UTP is the unshielded one: it has no metal shield, and it is the cheap cable of most LANs.`,
          t`The twist cuts crosstalk and lets the noise mostly cancel; a shield only reduces interference, while fibre's light is free of it.`,
        ],
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/networking/2023 March 868f7ba3" },
      stem: t`Going from the centre outward, which one of the following lists the layers of a coaxial cable?`,
      verify: { kind: "value", inputs: {  }, params: { q: "coax" } },
      options: [
        { key: "A", text: t`Copper conductor, insulator, braided shield, jacket`, correct: true, value: "coax_layers" },
        { key: "B", text: t`Glass core, cladding, buffer coating, jacket`, correct: false, misconceptionId: "C02-M12", value: "fibre_layers" },
        { key: "C", text: t`Copper conductor, insulator, jacket, braided shield`, correct: false, misconceptionId: "C02-M11", value: "shield_outside" },
        { key: "D", text: t`Two insulated copper wires twisted together, jacket`, correct: false, misconceptionId: "C02-M13", value: "twisted_wires" },
      ],
      solution: {
        steps: [
          t`At the centre is the copper conductor; the insulator round it keeps it apart from the shield.`,
          t`The braided shield sits over the insulator, to keep out noise; the plastic jacket outside protects it all.`,
          t`A glass core and cladding make an optical fibre, and two twisted wires make a twisted pair.`,
        ],
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about optical fibre is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "fibre" } },
      options: [
        { key: "A", text: t`Its cladding has the higher refractive index, and reflects light back like a mirror`, correct: false, misconceptionId: "C02-M5", value: "cladding_mirror" },
        { key: "B", text: t`It carries light, not electricity, so it is an unguided medium like infrared`, correct: false, misconceptionId: "C02-M1", value: "fibre_unguided" },
        { key: "C", text: t`Its core has the higher index; light past the critical angle reflects totally`, correct: true, value: "tir_core" },
        { key: "D", text: t`Multimode fibre, with its many light paths, carries signals farther than single-mode`, correct: false, misconceptionId: "C02-M6", value: "multimode_far" },
      ],
      solution: {
        steps: [
          t`The core's refractive index is higher than the cladding's, so light meeting the boundary at more than the critical angle is totally reflected: correct.`,
          t`Optical fibre guides its light along the glass, so it is a guided medium.`,
          t`Multimode fibre's many paths spread the pulses, so single-mode fibre reaches farther.`,
        ],
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/networking/2026 March d1be833a" },
      stem: t`Which one of the following compares optical fibre and coaxial cable correctly?`,
      verify: { kind: "value", inputs: {  }, params: { q: "fibre_coax" } },
      options: [
        { key: "A", text: t`Coaxial cable carries a signal farther than fibre before it needs a repeater`, correct: false, misconceptionId: "C02-M14", value: "coax_farther" },
        { key: "B", text: t`Electrical noise does not disturb fibre's light; coaxial cable picks some up`, correct: true, value: "fibre_no_emi" },
        { key: "C", text: t`Both carry electrical signals; fibre's glass just insulates a fine copper wire`, correct: false, misconceptionId: "C02-M12", value: "fibre_copper" },
        { key: "D", text: t`Fibre costs less than coaxial cable, since its glass is made from cheap sand`, correct: false, misconceptionId: "C02-M10", value: "fibre_cheaper" },
      ],
      solution: {
        steps: [
          t`Optical fibre carries light in glass, which electrical noise cannot disturb; coaxial cable's copper still picks some up: correct.`,
          t`Light in pure glass fades very little, so fibre goes many kilometres before a repeater, far beyond coaxial cable.`,
          t`Fibre has no copper wire, and it costs more than coaxial cable, not less.`,
        ],
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about unguided media is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "unguided" } },
      options: [
        { key: "A", text: t`Infrared passes through walls, so a remote can usually work a TV in the next room`, correct: false, misconceptionId: "C02-M9", value: "ir_walls" },
        { key: "B", text: t`The uplink carries the signal from the satellite down to an earth station`, correct: false, misconceptionId: "C02-M8", value: "uplink_down" },
        { key: "C", text: t`Microwave towers can work without line of sight, as microwaves bend round hills`, correct: false, misconceptionId: "C02-M7", value: "microwave_no_los" },
        { key: "D", text: t`A geostationary satellite link has a delay of about a quarter of a second`, correct: true, value: "sat_delay" },
      ],
      solution: {
        steps: [
          t`A geostationary satellite is about 36,000 km up, so the trip up and down takes about a quarter of a second: correct.`,
          t`The uplink goes up to the satellite; the downlink comes down from it.`,
          t`Microwaves go in straight lines and need line of sight, and infrared does not pass through walls.`,
        ],
      },
    },
  ],
};
