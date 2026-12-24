import type { Concept, Figure } from "../../../types.ts";

const t = String.raw;

/** Density drives the deep circulation: warm water flows polewards along the surface, cold water sinks near the pole and creeps back along the bottom (a section, not to scale). */
const densityFigure: Figure = {
  alt: "A section through the ocean, not to scale, from the equator on the left to a pole on the right. Warm water flows along the surface from the equator towards the pole. Near the pole, cold water sinks to the ocean floor, then creeps slowly back towards the equator along the bottom as a deep, cold current.",
  axes: "none",
  view: { x: [-0.5, 24.5], y: [-1.6, 9.8] },
  elements: [
    { kind: "area", points: [[0, 0.6], [24, 0.6], [24, -0.4], [0, -0.4]], tone: "muted" },
    { kind: "segment", from: [0, 8], to: [24, 8], tone: "muted" },
    { kind: "label", at: [1.5, 8], label: "Equator", labelAt: "n" },
    { kind: "label", at: [22.5, 8], label: "Pole", labelAt: "n" },
    { kind: "label", at: [12, -0.4], label: "Not to scale", labelAt: "s", tone: "muted" },
    { kind: "vector", from: [3.5, 7], to: [19.5, 7], tone: "bad", step: 4 },
    { kind: "label", at: [11.5, 7], label: "Warm surface water", labelAt: "s", step: 4 },
    { kind: "vector", from: [21.5, 6.6], to: [21.5, 2.6], tone: "accent", step: 3 },
    { kind: "label", at: [21.1, 4.6], label: "Cold water sinks", labelAt: "w", step: 3 },
    { kind: "vector", from: [20.5, 1.6], to: [4.5, 1.6], tone: "accent", step: 3 },
    { kind: "label", at: [11.5, 1.6], label: "Deep, cold and slow", labelAt: "n", step: 3 },
  ],
};

/** An idealised ocean basin between two continents: the clockwise northern gyre and the anticlockwise southern gyre, with the Atlantic's currents; warm limbs red, cold limbs blue. */
const gyresFigure: Figure = {
  alt: "An idealised ocean between two continents, with latitude lines at 60° N, 30° N, the equator, 30° S and 60° S. North of the equator the currents turn clockwise: the warm North Equatorial current flows west, the warm Gulf Stream flows north along the western side, the warm North Atlantic Drift flows east, and the cold Canary current flows south along the eastern side. South of the equator they turn anticlockwise: the warm South Equatorial current flows west, the warm Brazil current flows south along the western side, the cold West Wind Drift flows east, and the cold Benguela current flows north along the eastern side.",
  axes: "none",
  view: { x: [-3.4, 20.2], y: [-8.3, 8.3] },
  elements: [
    { kind: "area", points: [[0, -8.3], [3, -8.3], [3, 8.3], [0, 8.3]], tone: "muted" },
    { kind: "area", points: [[17, -8.3], [20, -8.3], [20, 8.3], [17, 8.3]], tone: "muted" },
    { kind: "segment", from: [0, 7.5], to: [20, 7.5], tone: "muted", dashed: true },
    { kind: "segment", from: [0, 3.75], to: [20, 3.75], tone: "muted", dashed: true },
    { kind: "segment", from: [0, -3.75], to: [20, -3.75], tone: "muted", dashed: true },
    { kind: "segment", from: [0, -7.5], to: [20, -7.5], tone: "muted", dashed: true },
    { kind: "segment", from: [0, 0], to: [20, 0], tone: "muted" },
    { kind: "label", at: [-0.2, 7.5], label: "60° N", labelAt: "w", tone: "muted" },
    { kind: "label", at: [-0.2, 3.75], label: "30° N", labelAt: "w", tone: "muted" },
    { kind: "label", at: [-0.2, 0], label: "0°", labelAt: "w", tone: "muted" },
    { kind: "label", at: [-0.2, -3.75], label: "30° S", labelAt: "w", tone: "muted" },
    { kind: "label", at: [-0.2, -7.5], label: "60° S", labelAt: "w", tone: "muted" },
    { kind: "curve", points: [[14.544, 0.847], [14.243, 0.78], [13.901, 0.725], [13.509, 0.68], [13.052, 0.645], [12.5, 0.62], [11.771, 0.605], [10, 0.6], [8.229, 0.605], [7.5, 0.62], [6.948, 0.645], [6.491, 0.68], [6.099, 0.725], [5.757, 0.78], [5.456, 0.847]], tone: "bad", step: 2 },
    { kind: "vector", from: [5.757, 0.78], to: [5.456, 0.847], tone: "bad", step: 2 },
    { kind: "label", at: [10, 0.75], label: "North Equatorial", labelAt: "n", step: 2 },
    { kind: "curve", points: [[4.57, 1.231], [4.416, 1.362], [4.288, 1.51], [4.184, 1.679], [4.103, 1.877], [4.046, 2.117], [4.011, 2.432], [4, 3.2], [4.011, 3.968], [4.046, 4.283], [4.103, 4.523], [4.184, 4.721], [4.288, 4.89], [4.416, 5.038], [4.57, 5.169]], tone: "bad", step: 3 },
    { kind: "vector", from: [4.416, 5.038], to: [4.57, 5.169], tone: "bad", step: 3 },
    { kind: "label", at: [4.7, 4.6], label: "Gulf Stream", labelAt: "e", step: 3 },
    { kind: "curve", points: [[5.456, 5.553], [5.757, 5.62], [6.099, 5.675], [6.491, 5.72], [6.948, 5.755], [7.5, 5.78], [8.229, 5.795], [10, 5.8], [11.771, 5.795], [12.5, 5.78], [13.052, 5.755], [13.509, 5.72], [13.901, 5.675], [14.243, 5.62], [14.544, 5.553]], tone: "bad", step: 4 },
    { kind: "vector", from: [14.243, 5.62], to: [14.544, 5.553], tone: "bad", step: 4 },
    { kind: "label", at: [10, 5.9], label: "North Atlantic Drift", labelAt: "n", step: 4 },
    { kind: "curve", points: [[15.43, 5.169], [15.584, 5.038], [15.712, 4.89], [15.816, 4.721], [15.897, 4.523], [15.954, 4.283], [15.989, 3.968], [16, 3.2], [15.989, 2.432], [15.954, 2.117], [15.897, 1.877], [15.816, 1.679], [15.712, 1.51], [15.584, 1.362], [15.43, 1.231]], tone: "accent", step: 5 },
    { kind: "vector", from: [15.584, 1.362], to: [15.43, 1.231], tone: "accent", step: 5 },
    { kind: "label", at: [15.3, 4.6], label: "Canary", labelAt: "w", step: 5 },
    { kind: "curve", points: [[14.544, -0.847], [14.243, -0.78], [13.901, -0.725], [13.509, -0.68], [13.052, -0.645], [12.5, -0.62], [11.771, -0.605], [10, -0.6], [8.229, -0.605], [7.5, -0.62], [6.948, -0.645], [6.491, -0.68], [6.099, -0.725], [5.757, -0.78], [5.456, -0.847]], tone: "bad", step: 6 },
    { kind: "vector", from: [5.757, -0.78], to: [5.456, -0.847], tone: "bad", step: 6 },
    { kind: "curve", points: [[4.57, -1.231], [4.416, -1.362], [4.288, -1.51], [4.184, -1.679], [4.103, -1.877], [4.046, -2.117], [4.011, -2.432], [4, -3.2], [4.011, -3.968], [4.046, -4.283], [4.103, -4.523], [4.184, -4.721], [4.288, -4.89], [4.416, -5.038], [4.57, -5.169]], tone: "bad", step: 6 },
    { kind: "vector", from: [4.416, -5.038], to: [4.57, -5.169], tone: "bad", step: 6 },
    { kind: "label", at: [4.7, -2.7], label: "Brazil", labelAt: "e", step: 6 },
    { kind: "curve", points: [[5.456, -5.553], [5.757, -5.62], [6.099, -5.675], [6.491, -5.72], [6.948, -5.755], [7.5, -5.78], [8.229, -5.795], [10, -5.8], [11.771, -5.795], [12.5, -5.78], [13.052, -5.755], [13.509, -5.72], [13.901, -5.675], [14.243, -5.62], [14.544, -5.553]], tone: "accent", step: 6 },
    { kind: "vector", from: [14.243, -5.62], to: [14.544, -5.553], tone: "accent", step: 6 },
    { kind: "label", at: [10, -5.9], label: "West Wind Drift", labelAt: "s", step: 6 },
    { kind: "curve", points: [[15.43, -5.169], [15.584, -5.038], [15.712, -4.89], [15.816, -4.721], [15.897, -4.523], [15.954, -4.283], [15.989, -3.968], [16, -3.2], [15.989, -2.432], [15.954, -2.117], [15.897, -1.877], [15.816, -1.679], [15.712, -1.51], [15.584, -1.362], [15.43, -1.231]], tone: "accent", step: 6 },
    { kind: "vector", from: [15.584, -1.362], to: [15.43, -1.231], tone: "accent", step: 6 },
    { kind: "label", at: [15.3, -2.7], label: "Benguela", labelAt: "w", step: 6 },
  ],
};

/** Where a warm current meets a cold one, as off Newfoundland: fog and rich fishing grounds (a schematic, not a map). */
const meetFigure: Figure = {
  alt: "A schematic, not a map. Land lies on the left. The cold Labrador current flows south from the top, close to the land; the warm Gulf Stream flows north-east from the bottom left. Where they meet, offshore, a patch of fog lies over the sea; the mixed water is rich in plankton and in fish: the Grand Banks.",
  axes: "none",
  view: { x: [0, 22], y: [-0.8, 11.4] },
  elements: [
    { kind: "area", points: [[0, -0.8], [3, -0.8], [3.6, 3], [4.6, 6], [5.4, 9], [5.6, 11.4], [0, 11.4]], tone: "muted" },
    { kind: "label", at: [2.2, 8.5], label: "Land", labelAt: "n", tone: "muted" },
    { kind: "curve", points: [[7.4, 11], [7.6, 9.5], [8.3, 8], [9.3, 6.6], [10.8, 5]], tone: "accent" },
    { kind: "vector", from: [9.3, 6.6], to: [10.8, 5], tone: "accent" },
    { kind: "label", at: [7.9, 10.4], label: "Labrador (cold)", labelAt: "e" },
    { kind: "curve", points: [[5, 0], [9, 2.2], [11.5, 4.2], [14, 6.2], [17, 7.8], [20.6, 8.8]], tone: "bad" },
    { kind: "vector", from: [17, 7.8], to: [20.6, 8.8], tone: "bad" },
    { kind: "label", at: [7.6, 0.2], label: "Gulf Stream (warm)", labelAt: "e" },
    { kind: "ellipse", centre: [11.5, 4.6], rx: 3, ry: 1.5, dashed: true, tone: "muted", step: 1 },
    { kind: "label", at: [8.2, 4.6], label: "Fog", labelAt: "w", step: 1 },
    { kind: "label", at: [15.5, 4], label: "Plankton thrive", labelAt: "e", step: 2 },
    { kind: "label", at: [15.5, 2.8], label: "Rich fishing", labelAt: "e", step: 3 },
    { kind: "label", at: [15.5, 1.6], label: "Grand Banks", labelAt: "e", step: 4 },
  ],
};

export const c03: Concept = {
  id: "C03",
  status: "approved",
  hook: {
    prompt: t`Narvik, a port in Norway, lies well inside the Arctic Circle, yet its harbour stays open all winter. Much of Canada's Labrador coast, far to the south, is blocked by sea ice for months. Why?`,
    reveal: t`A warm current, the North Atlantic Drift, flows along Norway's coast and keeps its ports free of ice. A cold current, the Labrador, flows south past Canada's east coast and brings ice from the Arctic.`,
  },
  explanation: {
    intuition: [
      t`An **ocean current** is a steady flow of sea water along a definite path, like a river in the ocean.`,
      t`The planetary winds push the surface water along, and the Earth's spin turns it aside.`,
      t`So the currents of each ocean run round in great loops, called **gyres**.`,
      t`Currents from low latitudes carry warm water polewards; those from high latitudes carry cold water towards the equator.`,
      t`A warm current warms the coast it passes; a cold one cools it and often makes it drier.`,
      t`Where a warm current meets a cold one, there is often fog, and fish are plentiful.`,
    ],
    formal: [
      {
        title: "What starts a current",
        points: [
          t`Four **primary forces** start ocean currents: heating by the Sun, wind, gravity and the Coriolis force.`,
          t`Heating makes water expand: near the equator the sea stands about 8 cm higher than in the middle latitudes.`,
          t`Wind blowing over the sea drags the surface water along, by friction.`,
          t`Gravity pulls the piled-up water down this slight slope.`,
          t`The **Coriolis force**, due to the Earth's spin, turns moving water to the right in the northern hemisphere and to the left in the southern.`,
          t`The shape of the coast and of the sea floor, and seasonal winds, also bend and change the currents.`,
        ],
      },
      {
        title: "Density and deep currents",
        points: [
          t`Cold water is denser than warm water, and salty water is denser than fresh water.`,
          t`Denser water tends to sink, and lighter water tends to rise.`,
          t`Near the poles, cold water sinks and moves slowly towards the equator along the deep ocean.`,
          t`Warm water flows out from the equator along the surface, towards the poles, to take its place.`,
          t`**Surface currents**, in the top 400 m, hold about 10% of the ocean's water; **deep currents** move the other 90%.`,
          t`Surface currents are the fastest, mostly up to about 5 knots (9 km an hour); deep currents usually move under 0.5 knots.`,
        ],
        figure: densityFigure,
      },
      {
        title: "Warm and cold currents",
        points: [
          t`A **warm current** carries warm water from low latitudes into colder seas, usually flowing polewards.`,
          t`A **cold current** carries cold water from high latitudes into warmer seas, usually flowing towards the equator.`,
          t`So a current is warm or cold compared with the water it flows into, wherever it is.`,
          t`In low and middle latitudes, warm currents usually run along east coasts of continents, and cold currents along west coasts.`,
          t`In the high latitudes of the northern hemisphere this is reversed: cold currents on east coasts, warm ones on west coasts.`,
          t`So the cold Labrador current runs down Canada's east coast, and the warm North Atlantic Drift along Norway's west coast.`,
        ],
      },
      {
        title: "The gyres",
        points: [
          t`A **gyre** is a great loop of currents round an ocean basin, driven by the winds and turned by the Coriolis force.`,
          t`Near the equator the trade winds drive water west: the warm **North Equatorial current**.`,
          t`On the ocean's western side, the water turns polewards along the coast: the warm **Gulf Stream**.`,
          t`In the middle latitudes the westerlies drive it east across the ocean: the warm **North Atlantic Drift**.`,
          t`On the eastern side it turns back towards the equator as the cold **Canary current**: a clockwise loop.`,
          t`In the southern oceans the gyres turn anticlockwise: the warm Brazil current flows south, the cold Benguela north.`,
        ],
        figure: gyresFigure,
      },
      {
        title: "Atlantic Ocean currents",
        points: [
          t`North Atlantic, warm: the North Equatorial current, the **Gulf Stream** off the USA's east coast, and the **North Atlantic Drift** towards north-west Europe.`,
          t`North Atlantic, cold: the **Canary current** off north-west Africa, flowing south.`,
          t`North Atlantic, cold: the **Labrador current**, flowing south past Canada's east coast and Newfoundland.`,
          t`South Atlantic, warm: the **Brazil current**, flowing south along the east coast of South America.`,
          t`South Atlantic, cold: the **Benguela current**, flowing north along the west coast of southern Africa.`,
          t`South Atlantic, cold: the **Falkland current**, flowing north along the coast of Argentina.`,
        ],
      },
      {
        title: "Pacific Ocean currents",
        points: [
          t`North Pacific, warm: the **Kuroshio**, flowing north-east along the Pacific coast of Japan.`,
          t`North Pacific, cold: the **Oyashio** (Kurile current), flowing south past the Kuril Islands to north-east Japan.`,
          t`North Pacific: the warm **Alaska current**, flowing north into the Gulf of Alaska.`,
          t`North Pacific: the cold **California current**, flowing south along the west coast of North America.`,
          t`South Pacific, cold: the **Humboldt** (Peru) **current**, flowing north along the west coast of South America.`,
          t`South Pacific, warm: the **East Australian current**, flowing south along Australia's east coast.`,
        ],
      },
      {
        title: "Indian Ocean currents",
        points: [
          t`North of the equator, the Indian Ocean's currents are driven by the monsoon winds.`,
          t`They flow clockwise in summer, with the south-west monsoon, and reverse to anticlockwise in winter.`,
          t`South of the equator a gyre turns anticlockwise, as in the other southern oceans.`,
          t`Its west side: the warm **Mozambique** and **Agulhas currents**, flowing south along Africa's east coast.`,
          t`Its east side: the cold **West Australian current**, flowing north along Australia's west coast.`,
          t`Its south side is the **West Wind Drift**, a cold current that the westerlies drive east right round Antarctica.`,
        ],
      },
      {
        title: "Effects on climate",
        points: [
          t`Tropical and subtropical west coasts, except near the equator, are bordered by cold water: cool, often foggy, but dry.`,
          t`So deserts reach right to the sea beside cold currents: the Atacama beside the Humboldt, the Namib beside the Benguela.`,
          t`Warm currents along tropical and subtropical east coasts give warm, rainy climates.`,
          t`West coasts in the middle and high latitudes, bordered by warm water, have mild winters and cool summers.`,
          t`The warm North Atlantic Drift keeps Norway's ports free of ice, and brings salty water into the North Sea.`,
          t`The cold Labrador current carries icebergs south from the Arctic, past Newfoundland.`,
        ],
      },
      {
        title: "Where warm meets cold",
        points: [
          t`Where a warm current meets a cold one, warm, moist air is chilled over the cold water, giving thick **fog**.`,
          t`The mixing adds oxygen, so **plankton**, the tiny drifting life that fish feed on, thrive.`,
          t`So the world's best fishing grounds lie mainly in these mixing zones.`,
          t`Off Newfoundland the Gulf Stream meets the Labrador: the **Grand Banks**. Off north-east Japan the Kuroshio meets the Oyashio.`,
          t`**Upwelling**: where winds push surface water away from a coast, cold water rich in nutrients rises, as off Peru.`,
          t`In an **El Niño** year, warm water spreads along Peru's coast, the upwelling weakens, and the fish catch falls.`,
        ],
        figure: meetFigure,
      },
    ],
    worked: {
      prompt: t`The California current flows south, towards the equator, along the west coast of North America. Is it warm or cold, which way does its gyre turn, and what kind of coast does it border?`,
      steps: [
        t`It flows from higher latitudes towards the equator, into warmer seas, so it is a cold current.`,
        t`It is the eastern side of the North Pacific gyre; northern gyres turn clockwise, so their eastern side flows south.`,
        t`A cold current along a subtropical west coast chills the air: the coast is cool, often foggy, and dry.`,
      ],
      answer: t`A cold current, on the eastern side of the clockwise North Pacific gyre; it borders a cool, often foggy, dry subtropical coast.`,
    },
    visualSpec: t`Turn on the trade winds and the westerlies over an empty ocean basin and watch the currents wind up into a clockwise gyre in the north and an anticlockwise one in the south, each limb turning red or blue as it carries warm or cold water.`,
  },
  misconceptions: [
    {
      id: "C03-M1",
      mistake: "Judges a current warm or cold by the latitude it flows in: takes tropical currents such as the Canary, the Benguela and the West Australian for warm.",
      remediation: "A current is warm or cold compared with the water it flows into. One flowing from high latitudes towards the equator is cold, even in the tropics, like the Canary and the Benguela.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M2",
      mistake: "Stretches the low-latitude rule to every latitude: thinks every current along an east coast is warm and every one along a west coast cold, so takes the Labrador for warm and the Alaska current for cold.",
      remediation: "In the high latitudes of the northern hemisphere the rule is reversed: cold currents such as the Labrador run along east coasts, warm ones such as the Alaska current along west coasts.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M3",
      mistake: "Puts a current on the wrong coast of its continent: swaps the Benguela, off south-west Africa in the Atlantic, with the Agulhas, off south-east Africa in the Indian Ocean.",
      remediation: "Off southern Africa the cold Benguela flows north along the west coast, in the South Atlantic; the warm Agulhas flows south along the east coast, in the Indian Ocean.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M4",
      mistake: "Thinks every current the westerlies drive is warm, like the North Atlantic Drift, so takes the West Wind Drift round Antarctica for a warm current.",
      remediation: "The West Wind Drift flows through the cold waters round Antarctica, so it is a cold current. The North Atlantic Drift is warm because it carries the Gulf Stream's tropical water.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M5",
      mistake: "Has the Coriolis force backwards: thinks it turns water to the left in the northern hemisphere, so northern gyres turn anticlockwise and southern ones clockwise, and the Benguela flows away from the equator.",
      remediation: "The Coriolis force turns moving water to the right in the northern hemisphere and to the left in the southern. So northern gyres turn clockwise, southern ones anticlockwise, and the Benguela flows north.",
      fallback: { kind: "ext", topic: "the Coriolis force and the planetary winds" },
    },
    {
      id: "C03-M6",
      mistake: "Credits the tides with the work of currents: thinks the Moon's tides drive the great currents and stir up the fishing grounds.",
      remediation: "Tides are the regular rise and fall of the sea, raised by the Moon and the Sun. The great currents are driven by solar heating, wind, gravity and density, and turned by the Coriolis force.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M7",
      mistake: "Gets the density of sea water wrong: thinks warm water can sink below cold, and that the winds drive the deep currents as well as the surface ones.",
      remediation: "Cold, salty water is denser and sinks; warm water is lighter and stays on top. Deep currents are driven by these differences in density and by gravity, not by the winds.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M8",
      mistake: "Swaps the effects of the two kinds of current on climate: thinks a cold current brings rain to the coast beside it.",
      remediation: "A cold current chills the air above it, so the coast beside it is cool, often foggy, but dry, like the Atacama. Warm currents along tropical east coasts bring warm, rainy climates.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M9",
      mistake: "Thinks fish keep to warm water, so the best fishing grounds are where warm currents flow.",
      remediation: "The best fishing grounds lie mainly where warm and cold currents mix: the mixing adds oxygen, so plankton, the food of fish, thrive.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C03-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/oceanography/2025 Apr 962c22e6" },
      stem: t`Which one of the following is a warm ocean current?`,
      verify: { kind: "value", inputs: {  }, params: { q: "warm" } },
      options: [
        { key: "A", text: t`Labrador current`, correct: false, misconceptionId: "C03-M2", value: "labrador" },
        { key: "B", text: t`West Wind Drift`, correct: false, misconceptionId: "C03-M4", value: "west_wind_drift" },
        { key: "C", text: t`Alaska current`, correct: true, value: "alaska" },
        { key: "D", text: t`Canary current`, correct: false, misconceptionId: "C03-M1", value: "canary" },
      ],
      solution: {
        steps: [
          t`The Alaska current flows polewards along North America's west coast in the high latitudes, carrying warm water: it is warm.`,
          t`The Canary current flows towards the equator off north-west Africa, so it is cold, though it lies in the tropics.`,
          t`The Labrador runs down Canada's east coast from the Arctic, and the West Wind Drift circles Antarctica: both are cold.`,
        ],
      },
    },
    {
      id: "C03-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/oceanography/2024 Sep 5980683e" },
      stem: t`Which one of the following statements about the Benguela current is NOT correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "benguela" } },
      options: [
        { key: "A", text: t`It flows along the coast of north-west Africa`, correct: true, value: "off_north_west_africa" },
        { key: "B", text: t`It is a cold current, cooler than the waters it enters`, correct: false, misconceptionId: "C03-M1", value: "is_cold" },
        { key: "C", text: t`It flows towards the equator, away from the pole`, correct: false, misconceptionId: "C03-M5", value: "flows_equatorward" },
        { key: "D", text: t`It flows in the South Atlantic Ocean`, correct: false, misconceptionId: "C03-M3", value: "in_south_atlantic" },
      ],
      solution: {
        steps: [
          t`The Benguela is a cold current of the South Atlantic Ocean.`,
          t`It flows north, towards the equator, along the west coast of southern Africa, as the east side of the anticlockwise South Atlantic gyre.`,
          t`The cold current off north-west Africa is the Canary, not the Benguela; so that statement is the one that is not correct.`,
        ],
      },
    },
    {
      id: "C03-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/oceanography/2025 Sep 2b79da6c" },
      stem: t`Which one of the following statements about what moves ocean water is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "forces" } },
      options: [
        { key: "A", text: t`The winds drive the deep currents, just as they drive the surface ones`, correct: false, misconceptionId: "C03-M7", value: "winds_drive_deep_currents" },
        { key: "B", text: t`The tides, raised by the Moon, drive the great loops of surface currents`, correct: false, misconceptionId: "C03-M6", value: "tides_drive_gyres" },
        { key: "C", text: t`The Coriolis force turns moving water to the left in the northern hemisphere`, correct: false, misconceptionId: "C03-M5", value: "coriolis_left_in_north" },
        { key: "D", text: t`Near the poles, cold water sinks and creeps slowly towards the equator at depth`, correct: true, value: "polar_water_sinks_creeps_equatorward" },
      ],
      solution: {
        steps: [
          t`Cold water is denser, so near the poles it sinks and moves slowly towards the equator along the deep ocean.`,
          t`The winds drive only the surface currents; the deep currents are driven by density and gravity.`,
          t`The tides are not what drives the gyres, and the Coriolis force turns water to the right in the northern hemisphere.`,
        ],
      },
    },
    {
      id: "C03-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/oceanography/practice dcf16d0c" },
      stem: t`Off Newfoundland, the warm Gulf Stream meets the cold Labrador current. Why are these waters among the world's richest fishing grounds?`,
      verify: { kind: "value", inputs: {  }, params: { q: "fishing" } },
      options: [
        { key: "A", text: t`Strong tides there stir food up from the sea floor for the fish`, correct: false, misconceptionId: "C03-M6", value: "tides_stir_food" },
        { key: "B", text: t`Mixing warm and cold water adds oxygen, so plankton thrive`, correct: true, value: "mixing_adds_oxygen_plankton" },
        { key: "C", text: t`Fish keep to warm water, and the Gulf Stream brings plenty of it there`, correct: false, misconceptionId: "C03-M9", value: "fish_keep_to_warm_water" },
        { key: "D", text: t`The warm water sinks below the cold there, carrying food down to the fish`, correct: false, misconceptionId: "C03-M7", value: "warm_water_sinks_with_food" },
      ],
      solution: {
        steps: [
          t`Where warm and cold currents mix, the water gains oxygen, and plankton, the food of fish, thrive.`,
          t`So the best fishing grounds lie in such mixing zones, like the Grand Banks off Newfoundland.`,
          t`Warm water is lighter and stays on top of the cold; and it is the currents, not the tides, that bring the waters together.`,
        ],
      },
    },
    {
      id: "C03-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/oceanography/practice 3742deb2" },
      stem: t`Which one of the following correctly pairs a current with its effect on the coast beside it?`,
      verify: { kind: "value", inputs: {  }, params: { q: "effect" } },
      options: [
        { key: "A", text: t`The Labrador current, a warm current, gives Canada's east coast mild winters`, correct: false, misconceptionId: "C03-M2", value: "labrador_warm_mild" },
        { key: "B", text: t`The Canary current, a warm current, brings heavy rain to north-west Africa`, correct: false, misconceptionId: "C03-M1", value: "canary_warm_rain" },
        { key: "C", text: t`The Humboldt current, a cold current, brings heavy rain to the Atacama coast`, correct: false, misconceptionId: "C03-M8", value: "humboldt_cold_rain" },
        { key: "D", text: t`The North Atlantic Drift, a warm current, keeps Norway's ports free of ice`, correct: true, value: "nad_norway_ice_free" },
      ],
      solution: {
        steps: [
          t`The North Atlantic Drift is a warm current along Norway's west coast, and it keeps Norway's ports free of ice.`,
          t`The Labrador and the Canary are cold currents; the Labrador brings ice, not mild winters.`,
          t`A cold current such as the Humboldt keeps its coast dry: the Atacama is a desert.`,
        ],
      },
    },
    {
      id: "C03-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/oceanography/practice 1d94a4ab" },
      stem: t`Which one of the following statements about the currents of the Indian Ocean is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "indian" } },
      options: [
        { key: "A", text: t`North of the equator, the currents reverse their direction with the monsoons`, correct: true, value: "north_reverses_with_monsoon" },
        { key: "B", text: t`The Agulhas current flows south along the west coast of southern Africa`, correct: false, misconceptionId: "C03-M3", value: "agulhas_on_west_coast" },
        { key: "C", text: t`The West Australian current, flowing through the tropics, is a warm current`, correct: false, misconceptionId: "C03-M1", value: "west_australian_warm" },
        { key: "D", text: t`The West Wind Drift, driven by the westerlies, is a warm current`, correct: false, misconceptionId: "C03-M4", value: "west_wind_drift_warm" },
      ],
      solution: {
        steps: [
          t`North of the equator the Indian Ocean's currents follow the monsoon winds and reverse their direction with the seasons.`,
          t`The warm Agulhas flows south along Africa's east coast, not its west coast.`,
          t`The West Australian current flows towards the equator and the West Wind Drift circles Antarctica: both are cold.`,
        ],
      },
    },
  ],
};
