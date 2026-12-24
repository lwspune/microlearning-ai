import { geo, indiaFigure } from "../../../../figures/maps/india.ts";
import type { Concept, Figure, FigureElement, Pt } from "../../../types.ts";

const t = String.raw;

type Tone = FigureElement["tone"];
type At = FigureElement["labelAt"];
const place = (lon: number, lat: number, label: string, labelAt: At, step?: number, tone?: Tone): FigureElement => ({
  kind: "point",
  at: geo(lon, lat),
  label,
  labelAt,
  ...(tone && { tone }),
  ...(step && { step }),
});
const note = (lon: number, lat: number, label: string, labelAt: At, step?: number, tone: Tone = "accent"): FigureElement => ({
  kind: "label",
  at: geo(lon, lat),
  label,
  labelAt,
  tone,
  ...(step && { step }),
});
/** A schematic forest region on the India map, drawn through looked-up places on its edge. */
const zone = (pts: [number, number][], tone: Tone, step?: number): FigureElement => ({
  kind: "area",
  points: pts.map(([lon, lat]) => geo(lon, lat)),
  tone,
  ...(step && { step }),
});

// Forest regions are schematic (NCERT Class 11 "India: Physical Environment" ch. 5 and Class 9 "Contemporary India I"
// ch. 5 give no coordinates), drawn through looked-up places (decimal degrees):
// Evergreen, the western slopes of the Western Ghats from Amboli south: crest at Amboli 74.0E 15.96N, Kudremukh 75.27E
// 13.13N, Kodagu 75.7E 12.2N, Doda Betta 76.736E 11.401N, Anai Mudi 77.064E 10.17N, Agasthyamalai 77.25E 8.62N; the
// western edge just inland of the coast at Vengurla 73.63E 15.86N, Karwar 74.13E 14.81N, Udupi 74.75E 13.34N, Kannur
// 75.37E 11.87N, Kozhikode 75.78E 11.25N, Kochi 76.27E 9.93N, Kollam 76.6E 8.88N (each moved about 0.25° inland).
// Evergreen, the north-east: Dehing Patkai (tropical wet evergreen forest, Upper Assam) 95.4E 27.3N.
// Thorn, western Rajasthan as C07's arid soil: Anupgarh 73.24E 29.19N, Bikaner 73.3E 28.0N, Tanot 70.28E 27.8N,
// Jaisalmer 70.91E 26.91N, Munabao 70.27E 25.75N, Barmer 71.4E 25.75N, Jodhpur 73.0E 26.3N, Nagaur 73.73E 27.2N,
// Churu 74.97E 28.3N. Kachchh mainland: Lakhpat 68.77E 23.82N, Khavda 69.72E 23.85N, Gandhidham 70.13E 23.08N,
// Mundra 69.72E 22.84N, Mandvi 69.35E 22.83N, Jakhau 68.72E 23.22N.
// Mangroves: Sundarbans National Park 88.89E 21.94N.
// Protected areas: Corbett 78.77E 29.53N, Sariska 76.43E 27.32N, Similipal 86.33E 21.83N, Periyar (Thekkady) 77.17E
// 9.47N, Nilgiri biosphere reserve (Mudumalai) 76.55E 11.57N, Sundarbans 88.89E 21.94N. Keibul Lamjao (93.81E 24.50N)
// is left off the map: its label has no room inside Manipur. The close-up maps of the southern hills and the east-coast
// deltas were dropped: the outline is too coarse at that zoom (Bhitarkanika fell in the sea).
// Worked example: Agumbe 75.09E 13.50N, Jaisalmer 70.91E 26.91N, Shimla 77.17E 31.10N.
const EVERGREEN: [number, number][] = [
  [73.9, 15.86], [74.35, 14.81], [74.98, 13.34], [75.6, 11.87], [76.0, 11.25], [76.5, 9.93], [76.85, 8.88], [77.25, 8.62],
  [77.064, 10.17], [76.736, 11.401], [75.7, 12.2], [75.27, 13.13], [74.0, 15.96],
];
const ARID: [number, number][] = [
  [73.0, 29.0], [72.0, 28.2], [70.6, 27.6], [70.0, 26.8], [70.5, 25.6], [71.3, 24.9], [72.4, 25.3], [73.3, 26.0],
  [74.0, 27.0], [74.6, 28.2], [74.0, 28.9],
];
const KACHCHH: [number, number][] = [[68.85, 23.75], [69.72, 23.8], [70.35, 23.5], [70.13, 23.1], [69.72, 22.9], [69.35, 22.9], [68.8, 23.22]];

/** The idea slide: India's main forest belts, one per point, drawn as schematic areas and places. */
const forestMap: Figure = indiaFigure(
  "A schematic map of India's main forests: tropical evergreen forest along the western slopes of the Western Ghats and in Upper Assam in the north-east; the label deciduous over central India; thorn forest in western Rajasthan and Kachchh; the label montane on the western Himalaya; and a point for the mangroves of the Sundarbans",
  [
    zone(EVERGREEN, "good", 3),
    note(74.9, 13.0, "evergreen", "w", 3, "good"),
    place(95.4, 27.3, "evergreen", "sw", 3, "good"),
    note(80.0, 22.3, "deciduous", "n", 4),
    zone(ARID, "bad", 5),
    zone(KACHCHH, "bad", 5),
    note(72.6, 26.2, "thorn", "n", 5, "bad"),
    note(77.6, 30.4, "montane", "n", 6, "muted"),
    place(88.89, 21.94, "mangroves", "se", 6),
  ],
);

/** Plane units, not a map: a band of a banded schematic, with its range written beside it. */
const band = (y: number, label: string, tone?: Tone, step?: number): FigureElement => ({
  kind: "box",
  at: [3.2, y],
  w: 5.4,
  h: 0.75,
  label,
  ...(tone && { tone }),
  ...(step && { step }),
});
const side = (y: number, label: string, step?: number): FigureElement => ({
  kind: "label",
  at: [6.1, y] as Pt,
  label,
  labelAt: "e",
  tone: "muted",
  ...(step && { step }),
});

/** NCERT Class 11 ch. 5 and Class 9 ch. 5: the forest types in order of the rain they need. */
const rainBands: Figure = {
  alt: "A banded diagram of forest types by yearly rainfall, from least rain at the bottom to most at the top: thorn and scrub under about 50 to 70 cm, dry deciduous at 70 to 100 cm, moist deciduous at 100 to 200 cm, and tropical evergreen over 200 cm",
  axes: "none",
  view: { x: [0, 10], y: [0.2, 4.4] },
  elements: [
    { kind: "vector", from: [0.25, 0.45], to: [0.25, 3.95], tone: "muted", step: 1 },
    { kind: "label", at: [0.25, 4.0], label: "more rain", labelAt: "ne", tone: "muted", step: 1 },
    band(3.5, "tropical evergreen", "good", 2),
    side(3.5, "over 200 cm", 2),
    band(2.6, "moist deciduous", "accent", 3),
    side(2.6, "100–200 cm", 3),
    band(1.7, "dry deciduous", "muted", 4),
    side(1.7, "70–100 cm", 4),
    band(0.8, "thorn and scrub", "bad", 5),
    side(0.8, "under 50–70 cm", 5),
  ],
};

/** NCERT Class 11 ch. 5: the Himalayan forest belts from the foothills up; heights rounded, as "about". */
const heightBands: Figure = {
  alt: "A banded diagram of the Himalayan forests from the foothills at the bottom to the snow at the top: sal below about 1,000 m; oak and chir pine at about 1,000 to 2,000 m; deodar and spruce at about 2,000 to 3,000 m; silver fir, birch and juniper at about 3,000 to 4,000 m; pastures and mosses above about 4,000 m; then snow",
  axes: "none",
  view: { x: [0, 10], y: [0.2, 6.2] },
  elements: [
    { kind: "vector", from: [0.25, 0.45], to: [0.25, 5.75], tone: "muted", step: 1 },
    { kind: "label", at: [0.25, 5.8], label: "height", labelAt: "ne", tone: "muted", step: 1 },
    band(0.8, "sal", "accent", 2),
    side(0.8, "below 1,000 m", 2),
    band(1.7, "oak, chir pine", "good", 3),
    side(1.7, "1,000–2,000 m", 3),
    band(2.6, "deodar, spruce", "good", 4),
    side(2.6, "2,000–3,000 m", 4),
    band(3.5, "fir, birch, juniper", "muted", 5),
    side(3.5, "3,000–4,000 m", 5),
    band(4.4, "pastures, mosses", "muted", 5),
    side(4.4, "above 4,000 m", 5),
    band(5.3, "snow", undefined, 5),
  ],
};

/** Protected areas named on the slide, at their real places. */
const parksMap: Figure = indiaFigure(
  "A map of India marking protected areas: the Nilgiri biosphere reserve; the tiger reserves of Corbett, Sariska, Similipal and Periyar; and the Sundarbans in West Bengal",
  [
    place(76.55, 11.57, "Nilgiri", "e", 4, "good"),
    place(78.77, 29.53, "Corbett", "e", 5, "bad"),
    place(76.43, 27.32, "Sariska", "w", 5, "bad"),
    place(86.33, 21.83, "Similipal", "w", 5, "bad"),
    place(77.17, 9.47, "Periyar", "e", 5, "bad"),
    place(88.89, 21.94, "Sundarbans", "se", 6),
  ],
);

/** The worked example: three places and their forests. */
const tripMap: Figure = indiaFigure(
  "A map of India marking three places: Agumbe on the Western Ghats in Karnataka, Jaisalmer in western Rajasthan, and Shimla in the Himalaya",
  [
    place(75.09, 13.5, "Agumbe", "w", 1, "good"),
    place(70.91, 26.91, "Jaisalmer", "e", 2, "bad"),
    place(77.17, 31.1, "Shimla", "e", 3),
  ],
);

export const c08: Concept = {
  id: "C08",
  status: "approved",
  hook: {
    prompt: t`In April, the forests on the western slopes of the Western Ghats are still green, while the teak forests of central India stand almost bare. Both are tropical forests. Why the difference?`,
    reveal: t`The western slopes of the Ghats get very heavy rain and stay moist, so their evergreen trees keep their leaves all year. Central India gets less rain, nearly all of it in the monsoon; in the long dry season its deciduous trees shed their leaves to save water.`,
  },
  explanation: {
    intuition: [
      t`**Natural vegetation** is plant cover that has grown by itself and been left undisturbed by people for a long time.`,
      t`Over most of India, rainfall decides which forest grows: the more rain, the denser and taller the forest.`,
      t`The wettest areas, the Western Ghats' western slopes and the north-eastern hills, bear **tropical evergreen** forests.`,
      t`Most of the country gets moderate rain, nearly all in the monsoon, and bears **tropical deciduous** (monsoon) forests.`,
      t`The dry north-west, western Rajasthan and Kachchh, bears **thorn forests** and scrub.`,
      t`In the mountains, height changes the forest; on tidal coasts and deltas grow salt-tolerant **mangroves**.`,
    ],
    figure: forestMap,
    formal: [
      {
        title: "Rainfall sets the forest",
        points: [
          t`A forest's type depends mostly on how much rain falls in a year and how long the dry season lasts.`,
          t`With over about 200 cm of rain and warmth all year grow **tropical evergreen** forests.`,
          t`Where about 100 to 200 cm falls, mostly in the monsoon, grow **moist deciduous** forests.`,
          t`Where about 70 to 100 cm falls grow **dry deciduous** forests.`,
          t`The driest areas bear **thorn forests**: NCERT puts their limit at 50 cm of rain in Class 11, 70 cm in Class 9.`,
          t`One type merges into the next: dry deciduous forest turns moist on its wetter edge and thorny on its drier edge.`,
        ],
        figure: rainBands,
      },
      {
        title: "Tropical evergreen forests",
        points: [
          t`**Evergreen** trees shed their leaves at no fixed season, so the forest stays green all year.`,
          t`They grow in warm, wet areas with over 200 cm of rain and a mean yearly temperature above 22°C.`,
          t`They cover the western slopes of the Western Ghats, the hills of the north-east and the Andaman and Nicobar Islands.`,
          t`The forest grows in layers: shrubs and creepers near the ground, then short trees, then tall trees up to 60 m or more.`,
          t`Typical trees are **rosewood**, **ebony**, **mahogany** and aini.`,
          t`Less rainy parts of these areas bear **semi-evergreen** forests, a mix of evergreen and moist deciduous trees.`,
        ],
      },
      {
        title: "Tropical deciduous forests",
        points: [
          t`These are India's most widespread forests, also called **monsoon forests**; they grow where about 70 to 200 cm of rain falls.`,
          t`**Deciduous** trees shed all their leaves for about six to eight weeks in the dry summer, to save water.`,
          t`**Moist deciduous** forests grow along the Himalayan foothills, in Jharkhand, Odisha and Chhattisgarh, and on the eastern slopes of the Western Ghats.`,
          t`Their main trees are **teak**, **sal**, shisham, mahua and **sandalwood**.`,
          t`**Dry deciduous** forests cover the rainier parts of the Peninsular plateau and the plains of Uttar Pradesh and Bihar.`,
          t`Tendu, palas, amaltas, bel and khair are common there; in the dry season the forest looks like grassland with bare trees.`,
        ],
      },
      {
        title: "Thorn forests and scrub",
        points: [
          t`**Thorn forests** grow in the semi-arid parts of Rajasthan and Gujarat, including Kachchh, and of south-west Punjab and Haryana.`,
          t`They also grow in dry parts of Madhya Pradesh and Uttar Pradesh.`,
          t`The trees stand far apart, with long roots that reach deep for water.`,
          t`Their leaves are mostly small and thick, to lose less water; most plants stay leafless for much of the year.`,
          t`Typical trees are **babool**, **ber**, **khejri**, wild date palm and neem.`,
          t`Tufts of grass up to about 2 m tall grow beneath them.`,
        ],
      },
      {
        title: "Himalayan forests by height",
        points: [
          t`In the mountains, temperature falls with height, so the forests change in belts, from tropical at the foot to alpine near the snow.`,
          t`The foothills, below about 1,000 m, carry deciduous forest with **sal**.`,
          t`At about 1,000 to 2,000 m grow wet temperate forests of broad-leaved **oak** and **chestnut**, with forests of **chir pine**.`,
          t`Higher, at about 2,000 to 3,000 m, conifers grow: **deodar**, mainly in the western Himalaya, with blue pine and spruce.`,
          t`At about 3,000 to 4,000 m grow silver fir, juniper, birch and **rhododendron**; above lie alpine pastures, mosses and lichens.`,
          t`South-facing slopes, which get more rain, carry thicker forest than the drier north-facing slopes.`,
        ],
        figure: heightBands,
      },
      {
        title: "Forests of the southern hills",
        points: [
          t`On the hills of the Peninsula, subtropical forest covers the lower slopes and temperate forest the higher ones.`,
          t`In the **Nilgiri**, **Anaimalai** and **Palani** hills, these temperate forests are called **Sholas**.`,
          t`Sholas are patches of dense, stunted evergreen trees in sheltered valleys, separated by rolling grassland.`,
          t`Magnolia, laurel, cinchona and wattle are trees of economic value in these forests.`,
          t`Such forests also grow in the Satpura and the Maikal ranges.`,
        ],
      },
      {
        title: "Mangroves and swamp forests",
        points: [
          t`**Mangroves** are salt-tolerant trees that grow along coasts in salt marshes, tidal creeks, mud flats and estuaries.`,
          t`Tides flood their muddy ground with salt water; many mangroves send breathing roots up out of the mud.`,
          t`The **Sundarbans**, in the Ganga–Brahmaputra delta of West Bengal, are India's largest mangrove forest.`,
          t`The **sundari** tree, which gives hard, durable timber, grows there, and so does the Royal Bengal tiger.`,
          t`Mangroves also grow on the Mahanadi, Godavari and Krishna deltas, at Bhitarkanika in Odisha, and in the Andaman and Nicobar Islands.`,
          t`Freshwater wetlands, such as the marsh of Keoladeo or the floating phumdis of Loktak, are not mangroves.`,
        ],
      },
      {
        title: "Parks, sanctuaries and reserves",
        points: [
          t`Under the Wildlife (Protection) Act, 1972, India sets aside national parks and wildlife sanctuaries.`,
          t`A **national park** is more strictly protected: grazing is not allowed; a **wildlife sanctuary** may allow some such uses.`,
          t`A **biosphere reserve**, under UNESCO's Man and Biosphere programme, has a protected core, a buffer and an outer zone where people live and farm.`,
          t`The **Nilgiri** biosphere reserve, set up in 1986, was India's first.`,
          t`**Project Tiger**, launched in 1973, protects tigers in the wild in tiger reserves such as Corbett, Sariska, Similipal and Periyar.`,
          t`**Keibul Lamjao**, on Loktak's phumdis, is a floating national park; the Sundarbans are a national park and a tiger reserve.`,
        ],
        figure: parksMap,
      },
      {
        title: "Forest cover",
        points: [
          t`The Forest Survey of India measures the country's forest cover every two years in the India State of Forest Report.`,
          t`In its 2023 report (released in December 2024), forest covered about 21.8% of India's area.`,
          t`In that report, among the states, Madhya Pradesh had the largest forest cover by area, and Mizoram the largest share of its own area.`,
          t`The National Forest Policy of 1988 aims to bring a third of India's area under forest or tree cover.`,
        ],
      },
    ],
    worked: {
      prompt: t`A student visits three places: Agumbe, on the western slopes of the Western Ghats in Karnataka; Jaisalmer, in western Rajasthan; and the hills around Shimla, at about 2,200 m. Name the natural forest at each, with a typical tree.`,
      steps: [
        t`Agumbe is one of the rainiest places in India, with far more than 200 cm of rain: it bears tropical evergreen forest, with trees such as rosewood and ebony.`,
        t`Jaisalmer, in the Thar Desert, gets very little rain: it bears thorn forest and scrub, with khejri and babool.`,
        t`At Shimla, height matters more than rain: at about 2,200 m it lies in the conifer belt, where deodar grows.`,
      ],
      answer: t`Agumbe: tropical evergreen forest (rosewood, ebony). Jaisalmer: thorn forest and scrub (khejri, babool). Shimla: temperate conifer forest (deodar).`,
      figure: tripMap,
    },
    visualSpec: t`A rainfall slider over a map of India: as the student raises or lowers the rain, the forest at a chosen place turns from thorn scrub to dry and moist deciduous to evergreen; a second view climbs a Himalayan slope and shows each forest belt appear with height.`,
  },
  misconceptions: [
    {
      id: "C08-M1",
      mistake: "Mixes up the rainfall each forest needs or gets: gives the deciduous (monsoon) forests the evergreen forests' over 200 cm, gives thorn forests 100 to 200 cm, or gives the wet western slopes of the Ghats only 70 to 100 cm.",
      remediation: "Evergreen forests need over about 200 cm of rain, moist deciduous about 100 to 200 cm, dry deciduous about 70 to 100 cm, and thorn forests grow where less than about 50 to 70 cm falls. The Ghats' western slopes get over 200 cm.",
      fallback: { kind: "concept", id: "C06" },
    },
    {
      id: "C08-M2",
      mistake: "Thinks India's deciduous and thorny trees shed their leaves in the cold of winter, as the trees of temperate lands do.",
      remediation: "India's deciduous trees shed their leaves in the dry season, mostly the dry summer, to save water. It is lack of water, not cold, that makes them drop their leaves.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M3",
      mistake: "Swaps the trees of the evergreen and the deciduous forests: puts teak and sal in the evergreen forests, or ebony, mahogany and rosewood in the deciduous forests.",
      remediation: "Rosewood, ebony and mahogany are evergreen-forest trees of the wettest areas. Teak, sal and sandalwood are trees of the tropical deciduous (monsoon) forests.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M4",
      mistake: "Misplaces the thorn forests and their trees: puts them in the wet north-east, or puts khejri, babool and ber in a moist forest.",
      remediation: "Thorn forests, with babool, ber and khejri, grow in the driest areas: western Rajasthan, Kachchh, south-west Punjab and Haryana. The wet north-east bears evergreen and moist deciduous forests.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M5",
      mistake: "Thinks the slope facing away from the rain-bearing winds carries the thicker forest: the Himalaya's north-facing slopes, or the eastern, rain-shadow slopes of the Western Ghats.",
      remediation: "The slope that faces the monsoon winds gets more rain and carries thicker forest: the Himalaya's south-facing slopes and the Ghats' western slopes. The far side lies in a rain shadow and is drier.",
      fallback: { kind: "concept", id: "C06" },
    },
    {
      id: "C08-M6",
      mistake: "Mixes up the Himalayan forest belts: puts sal, a tree of the foothills, high up near the alpine pastures.",
      remediation: "Going up the Himalaya, sal grows in the foothills below about 1,000 m, oak and chir pine higher, deodar higher still, then silver fir, birch and juniper, and alpine pastures near the snow.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M7",
      mistake: "Thinks the Sholas are forests of the Himalaya.",
      remediation: "The Sholas are the temperate forests of the southern hills: the Nilgiri, Anaimalai and Palani hills. They are patches of evergreen trees in valleys, among rolling grassland.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M8",
      mistake: "Thinks mangroves are freshwater swamp forests, such as the floating phumdis of Loktak or the marsh of Keoladeo.",
      remediation: "Mangroves are salt-tolerant trees of tidal coasts, creeks and deltas, such as the Sundarbans. Loktak's phumdis, home to the Keibul Lamjao National Park, and Keoladeo are freshwater wetlands.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M9",
      mistake: "Swaps a national park and a wildlife sanctuary: thinks a sanctuary is more strictly protected than a national park.",
      remediation: "A national park is the stricter of the two: grazing is not allowed in it. A wildlife sanctuary may allow some such uses.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M10",
      mistake: "Thinks a biosphere reserve keeps people out of all of it.",
      remediation: "Only the core of a biosphere reserve is strictly protected. Around it lie a buffer zone and an outer zone where people live, farm and work.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C08-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/2021 Apr e358983a" },
      stem: t`Which one of the following statements about India's tropical deciduous forests is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "deciduous" } },
      options: [
        { key: "A", text: t`Their typical trees are ebony, mahogany and rosewood.`, correct: false, misconceptionId: "C08-M3", value: "ebony_mahogany_deciduous" },
        { key: "B", text: t`They need over 200 cm of rain, spread through the year.`, correct: false, misconceptionId: "C08-M1", value: "over_200_cm" },
        { key: "C", text: t`They are the most widespread forests of India.`, correct: true, value: "most_widespread" },
        { key: "D", text: t`Their trees shed their leaves in the cold of winter.`, correct: false, misconceptionId: "C08-M2", value: "shed_in_winter" },
      ],
      solution: {
        steps: [
          t`Tropical deciduous (monsoon) forests grow where about 70 to 200 cm of rain falls, which covers most of India: they are its most widespread forests.`,
          t`Their trees shed their leaves in the dry summer, to save water, not in the winter cold.`,
          t`Teak and sal are their trees; ebony, mahogany and rosewood belong to the evergreen forests, which need over 200 cm.`,
        ],
      },
    },
    {
      id: "C08-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/practice 891db84e" },
      stem: t`Which one of the following pairs of a tree and the forest it typically grows in is correctly matched?`,
      verify: { kind: "value", inputs: {}, params: { q: "trees" } },
      options: [
        { key: "A", text: t`Teak : tropical evergreen forest`, correct: false, misconceptionId: "C08-M3", value: "teak_evergreen" },
        { key: "B", text: t`Khejri : tropical moist deciduous forest`, correct: false, misconceptionId: "C08-M4", value: "khejri_moist" },
        { key: "C", text: t`Sal : Himalayan alpine forest`, correct: false, misconceptionId: "C08-M6", value: "sal_alpine" },
        { key: "D", text: t`Sundari : coastal mangrove forest`, correct: true, value: "sundari_mangrove" },
      ],
      solution: {
        steps: [
          t`The sundari grows in the mangrove forest of the Sundarbans, in the Ganga–Brahmaputra delta.`,
          t`Teak and sal are tropical deciduous trees; sal grows in the Himalayan foothills, far below the alpine belt.`,
          t`Khejri is a thorn-forest tree of the dry north-west.`,
        ],
      },
    },
    {
      id: "C08-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/practice 29df446b" },
      stem: t`Which one of the following statements about the forests of the Himalaya is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "himalaya" } },
      options: [
        { key: "A", text: t`They change with height, from tropical at the foot to alpine.`, correct: true, value: "change_with_height" },
        { key: "B", text: t`The Himalaya's north-facing slopes carry thicker forest than its south-facing ones.`, correct: false, misconceptionId: "C08-M5", value: "north_slopes_thicker" },
        { key: "C", text: t`Sal forests grow just below the Himalayan alpine pastures.`, correct: false, misconceptionId: "C08-M6", value: "sal_below_pastures" },
        { key: "D", text: t`Their high temperate forests are called the Sholas.`, correct: false, misconceptionId: "C08-M7", value: "sholas_himalaya" },
      ],
      solution: {
        steps: [
          t`Temperature falls with height, so the Himalayan forests change in belts: sal in the foothills, then oak and chir pine, deodar, silver fir and birch, and alpine pastures.`,
          t`The south-facing slopes get more monsoon rain and carry the thicker forest.`,
          t`The Sholas are the temperate forests of the Nilgiri, Anaimalai and Palani hills, not of the Himalaya.`,
        ],
      },
    },
    {
      id: "C08-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/2026 Sep 9ccac798" },
      stem: t`Which one of the following statements about the forests of the Western Ghats and the Nilgiris is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "ghats" } },
      options: [
        { key: "A", text: t`Teak and sal are the main trees of their evergreen forests.`, correct: false, misconceptionId: "C08-M3", value: "teak_sal_evergreen" },
        { key: "B", text: t`Temperate Sholas grow in the Nilgiri, Anaimalai and Palani hills.`, correct: true, value: "sholas_nilgiri" },
        { key: "C", text: t`Their eastern, rain-shadow slopes carry thicker forest than the western.`, correct: false, misconceptionId: "C08-M5", value: "east_slopes_thicker" },
        { key: "D", text: t`Their western slopes, with 70–100 cm of rain, bear dry deciduous forest.`, correct: false, misconceptionId: "C08-M1", value: "west_slopes_dry" },
      ],
      solution: {
        steps: [
          t`On the higher parts of the Nilgiri, Anaimalai and Palani hills, the temperate forests are called Sholas.`,
          t`The western slopes face the monsoon winds and get over 200 cm of rain: they bear tropical evergreen forest, thicker than on the rain-shadow eastern slopes.`,
          t`Teak and sal are deciduous trees; the evergreen forests have rosewood, ebony and mahogany.`,
        ],
      },
    },
    {
      id: "C08-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/2022 Apr f9bcc8e2" },
      stem: t`Which one of the following statements about India's tropical thorn forests is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "thorn" } },
      options: [
        { key: "A", text: t`They cover the wet hills of the north-east.`, correct: false, misconceptionId: "C08-M4", value: "thorn_north_east" },
        { key: "B", text: t`They grow where about 100 to 200 cm of rain falls.`, correct: false, misconceptionId: "C08-M1", value: "thorn_100_200" },
        { key: "C", text: t`Their plants lose their leaves only in the winter cold.`, correct: false, misconceptionId: "C08-M2", value: "thorn_winter_fall" },
        { key: "D", text: t`Their trees have small, thick leaves and long roots.`, correct: true, value: "small_leaves_long_roots" },
      ],
      solution: {
        steps: [
          t`Thorn forests grow in the driest areas, such as western Rajasthan and Kachchh, where less than about 50 to 70 cm of rain falls.`,
          t`Their trees, such as babool, ber and khejri, have small, thick leaves to lose less water and long roots that reach deep for it.`,
          t`Their plants stay leafless for much of the year because of drought, not cold; the wet north-east bears evergreen and deciduous forests.`,
        ],
      },
    },
    {
      id: "C08-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-physical-features/practice 3bb15a69" },
      stem: t`Which one of the following statements about India's protected areas is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "protected" } },
      options: [
        { key: "A", text: t`Project Tiger protects tigers in the wild, in tiger reserves.`, correct: true, value: "project_tiger" },
        { key: "B", text: t`A wildlife sanctuary is more strictly protected than a national park.`, correct: false, misconceptionId: "C08-M9", value: "sanctuary_stricter" },
        { key: "C", text: t`A biosphere reserve keeps people out of all its zones.`, correct: false, misconceptionId: "C08-M10", value: "biosphere_no_people" },
        { key: "D", text: t`Keibul Lamjao, on Loktak lake, protects a mangrove forest.`, correct: false, misconceptionId: "C08-M8", value: "keibul_mangrove" },
      ],
      solution: {
        steps: [
          t`Project Tiger, launched in 1973, protects tigers in the wild, in tiger reserves such as Corbett and Similipal.`,
          t`A national park is stricter than a sanctuary, and a biosphere reserve protects only its core strictly; people live in its outer zone.`,
          t`Keibul Lamjao floats on the phumdis of Loktak, a freshwater lake; mangroves grow on salty tidal coasts.`,
        ],
      },
    },
  ],
};
