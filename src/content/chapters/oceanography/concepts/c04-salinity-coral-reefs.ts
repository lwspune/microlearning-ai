import type { Concept, Figure } from "../../../types.ts";

const t = String.raw;

/** Temperature with depth in the low and middle latitudes: the warm surface layer, the thermocline and the cold deep layer (a schematic, not to scale). */
const depthFigure: Figure = {
  alt: "A temperature profile of the ocean in the low and middle latitudes, not to scale. Depth runs downwards from the sea surface, and temperature increases to the right. Temperature stays high, about 20 to 25 °C, through a warm surface layer; it falls fast through the thermocline below it; and it stays very cold, changing little, through the deep layer down to the floor.",
  axes: "none",
  view: { x: [0, 20], y: [0, 14.6] },
  elements: [
    { kind: "area", points: [[2, 11], [19.5, 11], [19.5, 13], [2, 13]], tone: "bad", step: 3 },
    { kind: "area", points: [[2, 7], [19.5, 7], [19.5, 11], [2, 11]], tone: "muted", step: 4 },
    { kind: "area", points: [[2, 1.4], [19.5, 1.4], [19.5, 7], [2, 7]], tone: "accent", step: 5 },
    { kind: "vector", from: [2, 13], to: [19.6, 13], tone: "muted" },
    { kind: "vector", from: [2, 13], to: [2, 0.5], tone: "muted" },
    { kind: "label", at: [2, 13], label: "Sea surface", labelAt: "ne" },
    { kind: "label", at: [19.4, 13], label: "Warmer", labelAt: "n" },
    { kind: "label", at: [2, 0.5], label: "Depth", labelAt: "e" },
    { kind: "curve", points: [[16.942, 13], [16.926, 12.715], [16.902, 12.43], [16.865, 12.145], [16.808, 11.86], [16.721, 11.575], [16.588, 11.29], [16.387, 11.005], [16.087, 10.72], [15.65, 10.435], [15.029, 10.15], [14.184, 9.865], [13.096, 9.58], [11.792, 9.295], [10.356, 9.01], [8.916, 8.725], [7.599, 8.44], [6.495, 8.155], [5.633, 7.87], [4.998, 7.585], [4.549, 7.3], [4.241, 7.015], [4.034, 6.73], [3.897, 6.445], [3.807, 6.16], [3.748, 5.875], [3.71, 5.59], [3.685, 5.305], [3.669, 5.02], [3.659, 4.735], [3.652, 4.45], [3.648, 4.165], [3.645, 3.88], [3.643, 3.595], [3.642, 3.31], [3.641, 3.025], [3.641, 2.74], [3.641, 2.455], [3.64, 2.17], [3.64, 1.885], [3.64, 1.6]], step: 1 },
    { kind: "label", at: [2.5, 12], label: "Warm surface layer", labelAt: "e", step: 3 },
    { kind: "label", at: [16.2, 12], label: "20–25 °C", labelAt: "w", step: 3 },
    { kind: "label", at: [3, 10.2], label: "Thermocline", labelAt: "e", step: 4 },
    { kind: "label", at: [6, 4], label: "Cold deep layer", labelAt: "e", step: 5 },
  ],
};

/** Surface salinity of some seas, in parts per thousand (approximate: salinity varies from place to place and season to season). */
const salinityFigure: Figure = {
  alt: "A bar chart of the surface salinity of some seas, in parts per thousand, approximate: the Red Sea about 41, the Mediterranean Sea about 38, the open ocean about 35, the Black Sea about 17 and the Baltic Sea about 7.",
  axes: "none",
  view: { x: [0, 20], y: [0, 11.8] },
  elements: [
    { kind: "segment", from: [7.6, 1.5], to: [7.6, 10.5], tone: "muted" },
    { kind: "label", at: [11.6, 10.9], label: "Salinity, parts per thousand", labelAt: "n", tone: "muted" },
    { kind: "box", at: [11.7, 9.6], w: 8.2, h: 1.2, tone: "bad", step: 3 },
    { kind: "label", at: [7.2, 9.6], label: "Red Sea", labelAt: "w", step: 3 },
    { kind: "label", at: [15.9, 9.6], label: "41‰", labelAt: "e", step: 3 },
    { kind: "box", at: [11.4, 7.8], w: 7.6, h: 1.2, tone: "bad", step: 3 },
    { kind: "label", at: [7.2, 7.8], label: "Mediterranean", labelAt: "w", step: 3 },
    { kind: "label", at: [15.3, 7.8], label: "38‰", labelAt: "e", step: 3 },
    { kind: "box", at: [11.1, 6], w: 7, h: 1.2, tone: "muted", step: 1 },
    { kind: "label", at: [7.2, 6], label: "Open ocean", labelAt: "w", step: 1 },
    { kind: "label", at: [14.7, 6], label: "35‰", labelAt: "e", step: 1 },
    { kind: "box", at: [9.3, 4.2], w: 3.4, h: 1.2, tone: "accent", step: 4 },
    { kind: "label", at: [7.2, 4.2], label: "Black Sea", labelAt: "w", step: 4 },
    { kind: "label", at: [11.1, 4.2], label: "17‰", labelAt: "e", step: 4 },
    { kind: "box", at: [8.3, 2.4], w: 1.4, h: 1.2, tone: "accent", step: 4 },
    { kind: "label", at: [7.2, 2.4], label: "Baltic Sea", labelAt: "w", step: 4 },
    { kind: "label", at: [9.1, 2.4], label: "7‰", labelAt: "e", step: 4 },
  ],
};

/** Darwin's subsidence theory: as a volcanic island sinks and its coral grows upward, a fringing reef becomes a barrier reef and then an atoll (cross-sections, not to scale). */
const reefsFigure: Figure = {
  alt: "Darwin's subsidence theory in three cross-sections, one above the other, not to scale. Top: a volcanic island with a fringing reef close along its shore on each side. Middle: the island has sunk part way and is smaller; the reef has grown upward and now stands apart from the shrinking shore, a barrier reef, with a lagoon between it and the island; an arrow shows the island sinking. Bottom: the island has sunk below the sea; the ring of reef, an atoll, encloses a lagoon.",
  axes: "none",
  view: { x: [0, 20], y: [0, 18] },
  elements: [
    { kind: "area", points: [[0.5, 12.2], [19.5, 12.2], [19.5, 15.4], [0.5, 15.4]], tone: "accent", step: 1 },
    { kind: "area", points: [[3, 12.2], [5.5, 15.4], [8.8, 17.3], [10, 17.5], [11.2, 17.3], [14.5, 15.4], [17, 12.2]], tone: "muted", step: 1 },
    { kind: "area", points: [[5.76, 15.55], [4, 15.55], [4.3, 14.4], [4.72, 14.4]], tone: "bad", step: 1 },
    { kind: "area", points: [[14.24, 15.55], [16, 15.55], [15.7, 14.4], [15.28, 14.4]], tone: "bad", step: 1 },
    { kind: "label", at: [0.6, 17.3], label: "Fringing reef", labelAt: "e", step: 1 },
    { kind: "label", at: [10, 17.3], label: "Island", labelAt: "s", step: 1 },
    { kind: "area", points: [[0.5, 6.1], [19.5, 6.1], [19.5, 9.3], [0.5, 9.3]], tone: "accent", step: 2 },
    { kind: "area", points: [[4.25, 6.1], [5.5, 7.7], [8.8, 9.6], [10, 9.8], [11.2, 9.6], [14.5, 7.7], [15.75, 6.1]], tone: "muted", step: 2 },
    { kind: "area", points: [[5, 9.45], [3.8, 9.45], [3.9, 8.3], [4.3, 6.7], [4.72, 6.7]], tone: "bad", step: 2 },
    { kind: "area", points: [[15, 9.45], [16.2, 9.45], [16.1, 8.3], [15.7, 6.7], [15.28, 6.7]], tone: "bad", step: 2 },
    { kind: "label", at: [0.6, 11.2], label: "Barrier reef", labelAt: "e", step: 2 },
    { kind: "label", at: [6.64, 9.3], label: "Lagoon", labelAt: "n", step: 2 },
    { kind: "vector", from: [12.4, 11.100000000000001], to: [12.4, 9.8], step: 4 },
    { kind: "label", at: [12.6, 10.45], label: "Island sinks", labelAt: "e", step: 4 },
    { kind: "area", points: [[0.5, 0.2], [19.5, 0.2], [19.5, 3.4], [0.5, 3.4]], tone: "accent", step: 3 },
    { kind: "area", points: [[5.5, 0.2], [8.8, 2.1], [10, 2.3], [11.2, 2.1], [14.5, 0.2]], tone: "muted", step: 3 },
    { kind: "area", points: [[5.1, 3.55], [3.6, 3.55], [3.8, 1.8], [4.2, 0.2], [5.5, 0.2], [5.1, 1.9]], tone: "bad", step: 3 },
    { kind: "area", points: [[14.9, 3.55], [16.4, 3.55], [16.2, 1.8], [15.8, 0.2], [14.5, 0.2], [14.9, 1.9]], tone: "bad", step: 3 },
    { kind: "label", at: [0.6, 5.3], label: "Atoll", labelAt: "e", step: 3 },
    { kind: "label", at: [10, 3.4], label: "Lagoon", labelAt: "n", step: 3 },
  ],
};

export const c04: Concept = {
  id: "C04",
  status: "approved",
  hook: {
    prompt: t`In the Dead Sea, swimmers float without trying, and some lie back and read a newspaper. In the sea off Mumbai they must paddle to stay up. What makes the difference?`,
    reveal: t`Salt. The Dead Sea is a salt lake in a hot desert, and its water holds several times as much dissolved salt as the ocean's. Saltier water is denser, so it holds a swimmer up more strongly.`,
  },
  explanation: {
    intuition: [
      t`Sea water is salty: every 1,000 g of it holds, on average, about 35 g of dissolved salts.`,
      t`The Sun heats the sea from above, so the water is warmest at the surface and cold in the depths.`,
      t`Evaporation takes water away but leaves the salt behind, so hot, dry seas grow saltier.`,
      t`Rain, rivers and melting ice add fresh water, so they make the sea less salty.`,
      t`Coral reefs are built by tiny sea animals that need warm, clear, shallow, sunlit water.`,
      t`Reefs come in three kinds: fringing reefs, barrier reefs and atolls.`,
    ],
    formal: [
      {
        title: "Surface temperature",
        points: [
          t`The Sun heats the ocean; the sea warms up and cools down more slowly than the land.`,
          t`Surface temperature falls from the equator towards the poles, as **insolation**, the sunlight received, falls.`,
          t`The warmest surface water lies not on the equator itself but a little north of it.`,
          t`Northern hemisphere oceans average about 19 °C, southern ones about 16 °C: the north touches more land.`,
          t`Winds blowing off the land push warm surface water away, and cold water wells up from below; currents also warm or cool seas.`,
          t`Enclosed seas in low latitudes are warmer than the open sea; in high latitudes they are colder.`,
        ],
      },
      {
        title: "Temperature with depth",
        points: [
          t`Heat from the Sun reaches the deep water only slowly, so temperature falls with depth.`,
          t`In the low and middle latitudes, the ocean has three layers of temperature.`,
          t`On top lies a warm layer, a few hundred metres thick, at about 20–25 °C.`,
          t`Below it is the **thermocline**, a layer several hundred metres thick in which temperature falls fast with depth.`,
          t`Below that, a very cold layer reaches the floor: about 90% of the ocean's water lies below the thermocline.`,
          t`Near the poles the surface water is already close to 0 °C, so there is just one cold layer.`,
        ],
        figure: depthFigure,
      },
      {
        title: "What salinity is",
        points: [
          t`**Salinity** is the total amount of salt dissolved in sea water.`,
          t`It is the grams of salt in 1,000 g (1 kg) of sea water, written in parts per thousand: ‰ or ppt.`,
          t`Most of the open ocean lies between about 33‰ and 37‰; the average is about 35‰.`,
          t`Most of the salt is common salt, sodium chloride.`,
          t`Water below about 24.7‰ is called **brackish**: only slightly salty, as where rivers meet the sea.`,
        ],
      },
      {
        title: "What changes salinity",
        points: [
          t`**Evaporation** removes water but leaves the salt, so it raises salinity.`,
          t`**Precipitation**, rain and snow, adds fresh water, so it lowers salinity.`,
          t`Near coasts, rivers pour in fresh water and lower it.`,
          t`In polar seas, melting ice lowers it, while freezing raises it: sea ice leaves most of its salt behind.`,
          t`Winds and currents carry salty or fresher water from one area to another.`,
          t`So salinity is high where evaporation is strong and little fresh water comes in.`,
        ],
      },
      {
        title: "Where salinity is high or low",
        points: [
          t`In the open ocean, salinity is highest in the subtropics, near the tropics, not at the equator.`,
          t`The equator is hot, but heavy rain falls there almost every day and freshens the sea.`,
          t`Enclosed seas in hot, dry lands are saltier: the Red Sea reaches about 41‰; the Mediterranean is high too.`,
          t`Enclosed seas fed by great rivers are fresher: the Baltic Sea and the Black Sea.`,
          t`The North Sea is fairly salty for its high latitude: the North Atlantic Drift brings in salty water.`,
          t`In hot, dry places where evaporation is very high, salinity can reach about 70‰.`,
        ],
        figure: salinityFigure,
      },
      {
        title: "Seas round India",
        points: [
          t`The Indian Ocean's average salinity is about 35‰.`,
          t`The Bay of Bengal is less salty: the Ganga, the Brahmaputra and other rivers pour in fresh water.`,
          t`The Arabian Sea is saltier: evaporation there is high and little river water flows in.`,
        ],
      },
      {
        title: "Salinity with depth",
        points: [
          t`Salinity changes most at the surface, where evaporation, rain, rivers and ice act.`,
          t`In the deep, no water is lost and no salt is added, so salinity there stays nearly fixed.`,
          t`Salinity generally increases with depth.`,
          t`The **halocline** is the zone in which salinity increases sharply with depth.`,
          t`Other things being equal, saltier water is denser, so it sinks below fresher water: the sea is layered by salinity.`,
          t`In hot, dry seas, though, the surface water is the saltiest.`,
        ],
      },
      {
        title: "What corals need",
        points: [
          t`**Corals** are tiny sea animals, called **polyps**, that build hard skeletons of lime (calcium carbonate).`,
          t`Over many years the skeletons pile up into a rock-like ridge near the surface: a **coral reef**.`,
          t`Tiny algae live inside the polyps; they make food from sunlight and give the corals their colours.`,
          t`The corals that build reefs need warm water, generally above about 20 °C, so most reefs lie in tropical seas.`,
          t`They need clear, shallow water that sunlight reaches, and sea water of normal salinity.`,
          t`So few reefs grow at river mouths, with their fresh, muddy water, or by tropical west coasts that cold currents chill.`,
        ],
      },
      {
        title: "Fringing, barrier and atoll",
        points: [
          t`A **fringing reef** grows close along the shore, with at most a narrow, shallow channel inside it.`,
          t`A **barrier reef** lies farther out, parted from the coast by a wide **lagoon**, a stretch of calm sea water.`,
          t`An **atoll** is a ring of reef, often topped by low islands, round a lagoon with no central island.`,
          t`Darwin's **subsidence theory**: a volcanic island slowly sinks, while its coral keeps growing upward towards the light.`,
          t`So a fringing reef becomes a barrier reef and, once the island has sunk from sight, an atoll.`,
          t`Lakshadweep, in the Arabian Sea, and the Maldives, south of it, are made up of coral atolls.`,
        ],
        figure: reefsFigure,
      },
      {
        title: "Reefs of the world and India",
        points: [
          t`The **Great Barrier Reef**, off Queensland in north-east Australia, is the world's largest coral reef system.`,
          t`India's main reefs lie in the Gulf of Mannar, the Gulf of Kachchh, the Andaman and Nicobar Islands and Lakshadweep.`,
          t`The Gulf of Mannar and the Gulf of Kachchh have mainly fringing reefs, round small islands near the coast.`,
          t`The Andaman and Nicobar Islands have mostly fringing reefs, with a long barrier reef off the west of the Andamans; Lakshadweep's reefs are mostly atolls.`,
          t`**Coral bleaching**: if the water stays too warm, by 1–2 °C for long, corals throw out their algae and turn white.`,
          t`Bleached corals can recover if the heat soon passes; if it lasts long, many die.`,
        ],
      },
    ],
    worked: {
      prompt: t`The surface water of the Arctic Ocean is much fresher in summer than in winter. Use the factors that control salinity to explain why.`,
      steps: [
        t`In summer, sea ice melts, and great rivers flowing north, swollen by melting snow, pour in fresh water.`,
        t`Fresh water lowers salinity, and in the cold there is little evaporation to raise it again.`,
        t`In winter more of the sea freezes; the new ice leaves most of its salt in the water below, so salinity rises.`,
      ],
      answer: t`Melting ice and river water freshen the surface in summer; in winter, freezing leaves the salt behind and the surface grows saltier.`,
    },
    visualSpec: t`Slide evaporation, rainfall and river inflow over a model sea and watch its salinity rise or fall; then sink a volcanic island and watch its fringing reef grow upward into a barrier reef and then an atoll.`,
  },
  misconceptions: [
    {
      id: "C04-M1",
      mistake: "Thinks the sea is warmest and saltiest right on the equator, where the Sun is strongest, forgetting the heavy daily rain there.",
      remediation: "Heavy rain falls near the equator almost every day and freshens the sea, so salinity peaks in the subtropics. The warmest surface water lies a little north of the equator.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M2",
      mistake: "Thinks the salts that rivers carry, and melting ice, make the sea saltier, forgetting that such water is far fresher than sea water; so expects river-fed seas such as the Baltic or the Bay of Bengal to be salty, and river mouths saltiest.",
      remediation: "River water carries only a little salt and is far fresher than sea water, so rivers, like melting ice, lower salinity. Seas fed by great rivers, such as the Baltic and the Bay of Bengal, are less salty.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M3",
      mistake: "Links salinity to coldness: thinks cold water holds more salt than warm, so expects polar seas to be the saltiest and hot seas such as the Red Sea fresh.",
      remediation: "Salinity depends on how much fresh water is taken away or added, not on how cold the water is. Evaporation raises it; rain, rivers and melting ice lower it. Hot, dry seas such as the Red Sea are the saltiest.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M4",
      mistake: "Mixes up the thermocline and the halocline: takes the thermocline for the zone of sharp salinity change, or the halocline for the zone where temperature falls fast.",
      remediation: "The thermocline is where temperature falls fast with depth; the halocline is where salinity increases sharply with depth. Thermo- means heat; halo- means salt.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M5",
      mistake: "Pictures the ocean as warm right through: thinks most of its water lies in the warm surface layer, or that the deep water stays nearly as warm as the surface.",
      remediation: "The Sun heats the sea from above, so only a top layer a few hundred metres thick is warm. About 90% of the ocean's water lies below the thermocline, and it is very cold.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M6",
      mistake: "Has the density of salty water backwards: thinks saltier water is lighter, so expects the freshest water at the bottom.",
      remediation: "Other things being equal, saltier water is denser, so it sinks below fresher water. That is why salinity generally increases with depth.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M7",
      mistake: "Thinks a sinking island drowns its reef: does not see that the coral keeps growing upward, towards the light, as the island sinks.",
      remediation: "In Darwin's theory the coral grows upward about as fast as the island sinks, so the reef stays near the surface: a fringing reef becomes a barrier reef, then an atoll.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M8",
      mistake: "Thinks reef corals can thrive in cold, deep or dark water, so expects reefs on the deep ocean floor or by coasts that cold currents chill, such as Peru's.",
      remediation: "The corals that build tropical reefs need warm water, generally above about 20 °C, and sunlight for the algae inside them, so their reefs grow in warm, shallow, sunlit seas.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M9",
      mistake: "Thinks the muddy, food-rich water at river mouths feeds corals, so expects reefs to grow best off large rivers.",
      remediation: "Corals need clear, salty water: a river's fresh water and mud cut off the sunlight and smother them, so few reefs grow off large river mouths.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M10",
      mistake: "Mixes up the three kinds of reef: puts a fringing reef far out beyond a lagoon, or has the atoll come before the barrier reef in Darwin's sequence.",
      remediation: "A fringing reef grows close along the shore; a barrier reef lies beyond a wide lagoon; an atoll rings a lagoon with no island. Darwin's order is fringing reef, barrier reef, then atoll.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C04-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/oceanography/2018 Sep 86b80b7d" },
      stem: t`Which one of the following statements about the ocean from its surface downwards is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "vertical" } },
      options: [
        { key: "A", text: t`Saltier water is lighter, so the freshest water lies at the bottom`, correct: false, misconceptionId: "C04-M6", value: "salty_water_lighter" },
        { key: "B", text: t`Salinity generally increases with depth, rising sharply in the halocline`, correct: true, value: "salinity_rises_halocline" },
        { key: "C", text: t`The zone in which salinity changes sharply with depth is the thermocline`, correct: false, misconceptionId: "C04-M4", value: "salinity_zone_thermocline" },
        { key: "D", text: t`Most of the ocean's water lies above the thermocline, in the warm layer`, correct: false, misconceptionId: "C04-M5", value: "most_water_above_thermocline" },
      ],
      solution: {
        steps: [
          t`Salinity generally increases with depth, and the zone where it rises sharply is the halocline.`,
          t`The thermocline is where temperature, not salinity, falls fast; about 90% of the ocean's water lies below it.`,
          t`Saltier water is denser, so it lies below fresher water, not above it.`,
        ],
      },
    },
    {
      id: "C04-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/oceanography/practice 9d0715a9" },
      stem: t`Leaving out enclosed seas, where is the surface salinity of the oceans usually highest?`,
      verify: { kind: "value", inputs: {  }, params: { q: "highest" } },
      options: [
        { key: "A", text: t`At the equator, where the Sun's heat is strongest all year`, correct: false, misconceptionId: "C04-M1", value: "equator" },
        { key: "B", text: t`Off the mouths of great rivers, which carry dissolved salts to the sea`, correct: false, misconceptionId: "C04-M2", value: "river_mouths" },
        { key: "C", text: t`Near the poles, where the cold water can hold the most salt`, correct: false, misconceptionId: "C04-M3", value: "near_poles" },
        { key: "D", text: t`In the subtropics, where evaporation is high and rain is scarce`, correct: true, value: "subtropics" },
      ],
      solution: {
        steps: [
          t`Salinity is highest where evaporation is high and little fresh water comes in.`,
          t`In the subtropics, near the tropics, dry sinking air gives strong evaporation and little rain.`,
          t`At the equator heavy rain freshens the sea; rivers and melting polar ice add fresh water too.`,
        ],
      },
    },
    {
      id: "C04-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/oceanography/practice 0267e8b2" },
      stem: t`Which one of the following is paired correctly with its salinity and the reason for it?`,
      verify: { kind: "value", inputs: {  }, params: { q: "seas" } },
      options: [
        { key: "A", text: t`Bay of Bengal: lower than the Arabian Sea, as great rivers pour fresh water into it`, correct: true, value: "bay_of_bengal_rivers" },
        { key: "B", text: t`Equatorial seas: the saltiest open waters, as the heat drives the most evaporation`, correct: false, misconceptionId: "C04-M1", value: "equatorial_seas_saltiest" },
        { key: "C", text: t`Baltic Sea: high, as the many rivers flowing into it bring salt`, correct: false, misconceptionId: "C04-M2", value: "baltic_rivers_salt" },
        { key: "D", text: t`Red Sea: low, as its warm water holds less salt than cold water`, correct: false, misconceptionId: "C04-M3", value: "red_sea_warm_low" },
      ],
      solution: {
        steps: [
          t`The Ganga, the Brahmaputra and other rivers pour fresh water into the Bay of Bengal, so it is less salty than the Arabian Sea.`,
          t`The Baltic has low salinity, as its many rivers add fresh water; the Red Sea is very salty, about 41‰, as evaporation there is high.`,
          t`Heavy rain near the equator freshens the sea; the open ocean is saltiest in the subtropics.`,
        ],
      },
    },
    {
      id: "C04-Q4",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about the temperature of ocean water is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "temperature" } },
      options: [
        { key: "A", text: t`The zone in which temperature falls fast with depth is called the halocline`, correct: false, misconceptionId: "C04-M4", value: "halocline_temperature" },
        { key: "B", text: t`In the tropics the deep water stays nearly as warm as the surface water`, correct: false, misconceptionId: "C04-M5", value: "deep_as_warm" },
        { key: "C", text: t`The oceans of the northern hemisphere are, on average, a little warmer than the southern`, correct: true, value: "north_warmer" },
        { key: "D", text: t`The surface water is usually warmest right on the equator, where the Sun is strongest`, correct: false, misconceptionId: "C04-M1", value: "warmest_on_equator" },
      ],
      solution: {
        steps: [
          t`Northern hemisphere oceans average about 19 °C and southern ones about 16 °C, as the north touches more land.`,
          t`The warmest surface water lies a little north of the equator, not on it.`,
          t`Temperature falls with depth, fastest in the thermocline; the halocline is the zone of sharp salinity change.`,
        ],
      },
    },
    {
      id: "C04-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/oceanography/practice cd9543e4" },
      stem: t`Which one of the following statements about coral reefs is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "reefs" } },
      options: [
        { key: "A", text: t`Reefs flourish off Peru's coast, because the cold current there suits corals`, correct: false, misconceptionId: "C04-M8", value: "cold_current_coasts" },
        { key: "B", text: t`Reefs grow best off large river mouths, because rivers bring the corals food`, correct: false, misconceptionId: "C04-M9", value: "river_mouths_food" },
        { key: "C", text: t`A fringing reef lies far out from the shore, beyond a wide, deep lagoon`, correct: false, misconceptionId: "C04-M10", value: "fringing_far_out" },
        { key: "D", text: t`Reefs grow in shallow water, because reef corals need sunlight`, correct: true, value: "shallow_sunlight" },
      ],
      solution: {
        steps: [
          t`The algae inside reef corals need sunlight, so reefs grow in shallow, clear water.`,
          t`Fresh, muddy river water smothers corals, and the cold current off Peru keeps the water too cold for reefs.`,
          t`A fringing reef grows close along the shore; a reef beyond a wide lagoon is a barrier reef.`,
        ],
      },
    },
    {
      id: "C04-Q6",
      source: { kind: "authored" },
      stem: t`A volcanic island in a warm sea has a fringing reef round it. In Darwin's subsidence theory, the island slowly sinks. What does the reef become next?`,
      verify: { kind: "value", inputs: {  }, params: { q: "darwin" } },
      options: [
        { key: "A", text: t`An atoll, a ring of reef round a lagoon with no island left in it`, correct: false, misconceptionId: "C04-M10", value: "atoll_next" },
        { key: "B", text: t`A barrier reef, with a wide lagoon between it and the shrinking island`, correct: true, value: "barrier_reef_next" },
        { key: "C", text: t`Nothing: it sinks with the island into dark water and dies there`, correct: false, misconceptionId: "C04-M7", value: "reef_drowns" },
        { key: "D", text: t`A deep reef, spreading across the dark ocean floor round the island`, correct: false, misconceptionId: "C04-M8", value: "deep_floor_reef" },
      ],
      solution: {
        steps: [
          t`As the island sinks, the coral keeps growing upward, so the reef stays near the sunlit surface.`,
          t`The island shrinks inside the reef, and a wide lagoon opens between them: a barrier reef.`,
          t`The ring of reef becomes an atoll only later, once the island has sunk from sight.`,
        ],
      },
    },
  ],
};
