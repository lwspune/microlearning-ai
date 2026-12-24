import type { Concept, Figure, FigureElement, Pt } from "../../../types.ts";

const t = String.raw;

type Tone = FigureElement["tone"];
type At = FigureElement["labelAt"];
const box = (at: Pt, w: number, label: string, step?: number, tone?: Tone): FigureElement => ({
  kind: "box",
  at,
  w,
  h: 0.6,
  label,
  ...(tone && { tone }),
  ...(step && { step }),
});
const text = (at: Pt, label: string, labelAt: At, step?: number, tone?: Tone): FigureElement => ({
  kind: "label",
  at,
  label,
  labelAt,
  ...(tone && { tone }),
  ...(step && { step }),
});

/**
 * A row of two boxes joined by a strait: the left box, a line across the gap with the strait's name above it, the
 * right box. Schematic only: no coastlines are drawn.
 */
const pair = (y: number, left: string, strait: string, right: string, step: number, tone?: Tone): FigureElement[] => [
  box([1.7, y], 3.1, left, step, tone),
  { kind: "segment", from: [3.3, y], to: [6.5, y], tone: "good", step },
  text([4.9, y], strait, "n", step, "good"),
  box([8.25, y], 3.4, right, step, tone),
];

// Facts drawn (checked): the Volga ends in the Caspian Sea, the Danube in the Black Sea, the Rhine and the Thames in
// the North Sea. Lake depths (greatest): Baikal about 1,640 m, Tanganyika about 1,470 m, Caspian about 1,025 m,
// Superior about 406 m; bars are drawn to one scale (1 unit = 270 m). Suez Canal: Port Said on the Mediterranean in
// the north, Suez on the Gulf of Suez (Red Sea) in the south, the Great Bitter Lake between; no locks. Panama Canal:
// Gatun Locks (three steps) on the Atlantic side lift ships about 26 m to Gatun Lake; Pedro Miguel (one step) and
// Miraflores (two steps) lower them to the Pacific. Straits: Gibraltar Atlantic–Mediterranean, Bab-el-Mandeb Red
// Sea–Gulf of Aden, Hormuz Persian Gulf–Gulf of Oman, Malacca Andaman Sea–South China Sea; Bosphorus Europe–Asia,
// Dover England–France, Bering Asia (Russia)–North America (Alaska), Straits of Florida Florida–Cuba.

/** Where four rivers of Europe end. */
const europeRivers: Figure = {
  alt: "A diagram of four rivers of Europe and where they end: the Volga flows through Russia into the Caspian Sea; the Danube flows through ten countries into the Black Sea; the Rhine, through the Netherlands, and the Thames, past London, both flow into the North Sea",
  axes: "none",
  view: { x: [0, 10], y: [0, 5] },
  elements: [
    box([1.6, 4.3], 2.4, "Volga", 1),
    { kind: "vector", from: [2.9, 4.3], to: [6.4, 4.3], step: 1 },
    text([4.65, 4.3], "Russia", "n", 1, "muted"),
    box([8.0, 4.3], 3.0, "Caspian Sea", 1, "muted"),
    box([1.6, 3.1], 2.4, "Danube", 2),
    { kind: "vector", from: [2.9, 3.1], to: [6.4, 3.1], step: 2 },
    text([4.65, 3.1], "10 countries", "n", 2, "muted"),
    box([8.0, 3.1], 3.0, "Black Sea", 2, "muted"),
    box([1.6, 1.9], 2.4, "Rhine", 4),
    { kind: "vector", from: [2.9, 1.9], to: [6.4, 1.4], step: 4 },
    text([4.65, 1.65], "Netherlands", "n", 4, "muted"),
    box([8.0, 1.3], 3.0, "North Sea", 4, "muted"),
    box([1.6, 0.7], 2.4, "Thames", 6),
    { kind: "vector", from: [2.9, 0.7], to: [6.4, 1.2], step: 6 },
    text([4.65, 0.95], "London", "s", 6, "muted"),
  ],
};

/** The greatest depths of four lakes, as bars to one scale. */
const lakeDepths: Figure = {
  alt: "Bars comparing the greatest depths of four lakes, drawn to one scale: Lake Baikal, over 1,600 m, is the deepest; Lake Tanganyika, about 1,500 m, comes next; the Caspian Sea is about 1,000 m deep and Lake Superior about 400 m",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.6] },
  elements: [
    text([2.35, 3.9], "Baikal", "w", 2),
    box([2.5 + 6.08 / 2, 3.9], 6.08, "over 1,600 m", 2, "good"),
    text([2.35, 2.9], "Tanganyika", "w", 2),
    box([2.5 + 5.44 / 2, 2.9], 5.44, "about 1,500 m", 2),
    text([2.35, 1.9], "Caspian", "w", 1),
    box([2.5 + 3.8 / 2, 1.9], 3.8, "about 1,000 m", 1, "muted"),
    text([2.35, 0.9], "Superior", "w", 3),
    { kind: "box", at: [2.5 + 1.5 / 2, 0.9], w: 1.5, h: 0.6, tone: "muted", step: 3 },
    text([4.1, 0.9], "about 400 m", "e", 3, "muted"),
  ],
};

/** A plan of the Suez Canal, north at the top. */
const suezPlan: Figure = {
  alt: "A plan of the Suez Canal, north at the top: it runs from Port Said on the Mediterranean Sea south through the Great Bitter Lake to Suez on the Red Sea, with Africa to its west and the Sinai Peninsula of Asia to its east",
  axes: "none",
  view: { x: [0, 10], y: [0, 7] },
  elements: [
    text([2.2, 3.9], "Africa", "n", 2, "muted"),
    text([7.8, 5.0], "Sinai (Asia)", "n", 2, "muted"),
    box([5, 6.4], 6, "Mediterranean Sea", 3),
    { kind: "point", at: [5, 5.75], label: "Port Said", labelAt: "e", step: 3 },
    { kind: "segment", from: [5, 5.75], to: [5, 4.1], tone: "good", step: 3 },
    { kind: "ellipse", centre: [5, 3.4], rx: 0.45, ry: 0.7, step: 4 },
    text([5.6, 3.4], "Great Bitter Lake", "e", 4, "muted"),
    { kind: "segment", from: [5, 2.7], to: [5, 1.6], tone: "good", step: 3 },
    text([4.8, 2.2], "Suez Canal", "w", 3, "good"),
    { kind: "point", at: [5, 1.6], label: "Suez", labelAt: "e", step: 3 },
    box([5, 0.6], 6, "Red Sea (Gulf of Suez)", 3),
  ],
};

/** A side view of the Panama Canal's water levels (heights exaggerated). */
const panamaProfile: Figure = {
  alt: "A side view of the Panama Canal, heights exaggerated: from the Caribbean Sea, the original locks: the three steps of the Gatun Locks lift ships to Gatun Lake, about 26 m above sea level; on the Pacific side, the Pedro Miguel lock and then the two steps of the Miraflores locks lower them back to sea level",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.4] },
  elements: [
    { kind: "segment", from: [0.2, 1], to: [9.8, 1], dashed: true, tone: "muted", step: 1 },
    text([0.3, 0.75], "Caribbean Sea", "e", 1),
    text([9.7, 0.75], "Pacific", "w", 1),
    {
      kind: "curve",
      points: [[0.2, 1], [2.0, 1], [2.0, 1.67], [2.4, 1.67], [2.4, 2.33], [2.8, 2.33], [2.8, 3.0], [6.3, 3.0], [6.3, 2.3], [7.4, 2.3], [7.4, 1.65], [7.8, 1.65], [7.8, 1.0], [9.8, 1.0]],
      tone: "good",
      step: 3,
    },
    text([2.2, 2.7], "Gatun Locks", "w", 3, "good"),
    text([4.4, 3.0], "Gatun Lake (26 m)", "n", 3),
    text([6.45, 3.0], "Pedro Miguel", "e", 4, "good"),
    text([7.6, 2.0], "Miraflores", "ne", 4, "good"),
  ],
};

/** Four straits on the sea route between Europe and Asia, each with the two waters it joins. */
const tradeStraits: Figure = {
  alt: "A diagram of four straits and the two bodies of water each joins: Gibraltar joins the Atlantic Ocean and the Mediterranean Sea; the Bab-el-Mandeb joins the Red Sea and the Gulf of Aden; Hormuz joins the Persian Gulf and the Gulf of Oman; Malacca joins the Andaman Sea and the South China Sea",
  axes: "none",
  view: { x: [0, 10], y: [0, 5.6] },
  elements: [
    ...pair(4.8, "Atlantic", "Gibraltar", "Mediterranean", 2),
    ...pair(3.5, "Red Sea", "Bab-el-Mandeb", "Gulf of Aden", 3),
    ...pair(2.2, "Persian Gulf", "Hormuz", "Gulf of Oman", 4),
    ...pair(0.9, "Andaman Sea", "Malacca", "South China Sea", 5),
  ],
};

/** Four straits and the two lands each separates. */
const landStraits: Figure = {
  alt: "A diagram of four straits and the two lands each separates: the Bosphorus separates Europe and Asia; the Strait of Dover, England and France; the Bering Strait, Asia (Russia) and North America; the Straits of Florida, Florida (USA) and Cuba",
  axes: "none",
  view: { x: [0, 10], y: [0, 5.6] },
  elements: [
    ...pair(4.8, "Europe", "Bosphorus", "Asia", 1, "muted"),
    ...pair(3.5, "England", "Dover", "France", 2, "muted"),
    ...pair(2.2, "Asia (Russia)", "Bering", "North America", 3, "muted"),
    ...pair(0.9, "Florida (USA)", "Florida", "Cuba", 5, "muted"),
  ],
};

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`Before 1869, a ship sailing from Mumbai to London had to go all the way round the southern tip of Africa. Today the same ship saves thousands of kilometres. What changed?`,
    reveal: t`The Suez Canal opened in 1869. The ship now enters the Red Sea through the Bab-el-Mandeb, crosses the canal into the Mediterranean, and leaves it past Gibraltar for the Atlantic.`,
  },
  explanation: {
    intuition: [
      t`A few great rivers carry much of the world's river water to the sea.`,
      t`The Nile is usually given as the longest river; the Amazon carries by far the most water.`,
      t`Lakes range from the salty Caspian Sea, the largest, to Lake Baikal, the deepest.`,
      t`A **canal** is a waterway dug by people; the Suez and Panama canals cut thousands of kilometres off sea voyages.`,
      t`A **strait** is a narrow strip of sea between two land masses, joining two larger bodies of water.`,
      t`Much of the world's trade squeezes through a few straits, such as Malacca and Hormuz.`,
    ],
    formal: [
      {
        title: "Longest river, largest flow",
        points: [
          t`The **Nile**, about 6,650 km long, is usually given as the world's longest river; some measurements put the Amazon ahead.`,
          t`Its White Nile flows from Lake Victoria and its Blue Nile from Lake Tana in Ethiopia; they meet at Khartoum, in Sudan.`,
          t`The Nile then flows north through Egypt and builds a delta on the Mediterranean Sea.`,
          t`A river's **discharge** is the volume of water it carries past a point each second.`,
          t`The **Amazon**, flowing east from the Andes across Brazil to the Atlantic, has the largest: about a fifth of all river flow to the oceans.`,
          t`The **Congo** (or Zaire), second in discharge, crosses the equator twice on its way to the Atlantic.`,
        ],
      },
      {
        title: "Great rivers of other continents",
        points: [
          t`The **Yangtze**, Asia's longest river, flows east across China to the East China Sea at Shanghai.`,
          t`The **Mississippi–Missouri**, North America's longest river system, flows south through the USA to the Gulf of Mexico.`,
          t`The **Mekong** rises on the Tibetan Plateau and flows through or along China, Myanmar, Laos, Thailand, Cambodia and Vietnam.`,
          t`It builds a delta in southern Vietnam on the South China Sea, not on the Andaman Sea.`,
          t`The **Zambezi** drops over the Victoria Falls and reaches the Indian Ocean through Mozambique.`,
          t`The **Helmand** rises in the Hindu Kush and ends in the Hamoun wetlands; Afghanistan and Iran have long disputed its water.`,
        ],
      },
      {
        title: "Rivers of Europe",
        points: [
          t`The **Volga**, Europe's longest river, flows through Russia into the Caspian Sea, which has no outlet to the ocean.`,
          t`The **Danube** rises in the Black Forest of Germany and flows east to the Black Sea.`,
          t`It flows through or along ten countries and past four capitals: Vienna, Bratislava, Budapest and Belgrade.`,
          t`The **Rhine** rises in the Swiss Alps and flows through Germany and the Netherlands to the North Sea.`,
          t`It is one of Europe's busiest inland waterways; the great port of Rotterdam stands near its mouth.`,
          t`The **Thames** flows east past London to the North Sea.`,
        ],
        figure: europeRivers,
      },
      {
        title: "The world's great lakes",
        points: [
          t`The **Caspian Sea** is the largest lake by area; its water is salty, and it has no outlet to the ocean.`,
          t`Lake **Baikal**, in Siberia (Russia), is the deepest lake, over 1,600 m, and holds the most fresh water; Lake Tanganyika comes next in depth.`,
          t`**Lake Superior**, shared by the USA and Canada, is the largest freshwater lake by area; Lake Michigan lies wholly in the USA.`,
          t`**Lake Victoria**, shared by Uganda, Kenya and Tanzania, is Africa's largest lake; the White Nile flows out of it.`,
          t`**Lake Titicaca**, at about 3,800 m on the Peru–Bolivia border, is often called the highest navigable lake.`,
          t`The **Dead Sea**, in the Jordan rift valley, has the lowest shore on land, more than 400 m below sea level.`,
        ],
        figure: lakeDepths,
      },
      {
        title: "Landlocked seas and gulfs",
        points: [
          t`A **landlocked** water body has no natural link to the ocean; the Caspian Sea and the Aral Sea are landlocked.`,
          t`The **Black Sea** is not: the Bosphorus, the Sea of Marmara and the Dardanelles join it to the Mediterranean.`,
          t`The **Aral Sea**, between Kazakhstan and Uzbekistan, has shrunk greatly since its feeder rivers were drawn off for irrigation.`,
          t`From west to east these four lie in order: the Mediterranean, the Black Sea, the Caspian and the Aral.`,
          t`The **Red Sea**, between Africa and Arabia, has Jeddah and Yanbu, ports of Saudi Arabia, on its shore.`,
          t`The **Persian Gulf**, between Arabia and Iran, has Doha (Qatar) and Dubai (UAE) on its shore.`,
        ],
      },
      {
        title: "The Suez Canal",
        points: [
          t`An **isthmus** is a narrow strip of land joining two larger land masses.`,
          t`The **Suez Canal**, opened in 1869, crosses the Isthmus of Suez, in Egypt: the strip of land that joins Africa to Asia.`,
          t`It joins the Mediterranean Sea at Port Said, in the north, to the Red Sea at Suez, in the south.`,
          t`On the way it passes through the Bitter Lakes.`,
          t`It is a **sea-level canal**: the seas at its two ends stand at about the same level, so it needs no locks.`,
          t`It gives ships from Europe a short way to the Indian Ocean, instead of the voyage round Africa.`,
        ],
        figure: suezPlan,
      },
      {
        title: "The Panama and Kiel canals",
        points: [
          t`The **Panama Canal**, opened in 1914, crosses the Isthmus of Panama, joining the Atlantic (through the Caribbean Sea) to the Pacific.`,
          t`A **lock** is a chamber with gates at each end; filling or emptying it raises or lowers a ship.`,
          t`On the Atlantic side, the Gatun Locks lift ships about 26 m to Gatun Lake, made by damming the Chagres River.`,
          t`On the Pacific side, the Pedro Miguel and Miraflores locks lower them to sea level; since 2016, larger ships use wider new locks beside these.`,
          t`It spares ships sailing between the two coasts of the Americas the long voyage round South America.`,
          t`The **Kiel Canal**, opened in 1895 across northern Germany, joins the North Sea to the Baltic Sea.`,
        ],
        figure: panamaProfile,
      },
      {
        title: "Straits on the trade routes",
        points: [
          t`Ships between Europe and Asia pass through a chain of straits as well as the Suez Canal.`,
          t`The **Strait of Gibraltar**, between Spain and Morocco, joins the Atlantic Ocean to the Mediterranean Sea.`,
          t`The **Bab-el-Mandeb**, between Yemen and the Horn of Africa (Djibouti and Eritrea), joins the Red Sea to the Gulf of Aden and the Indian Ocean.`,
          t`The **Strait of Hormuz**, between Iran and Oman, is the Persian Gulf's only way out to the Gulf of Oman and the ocean.`,
          t`The **Strait of Malacca**, between the Malay Peninsula and Sumatra, joins the Andaman Sea to the South China Sea.`,
          t`Such narrow passages are **chokepoints**: much of the world's sea trade, and much of its oil, passes through Hormuz and Malacca.`,
        ],
        figure: tradeStraits,
      },
      {
        title: "Straits that part lands",
        points: [
          t`The **Bosphorus**, at Istanbul in Turkey, joins the Black Sea to the Sea of Marmara and separates Europe from Asia.`,
          t`The **Strait of Dover**, between England and France, joins the English Channel to the North Sea.`,
          t`The **Bering Strait** separates Asia (Russia) from North America (Alaska), joining the Bering Sea to the Arctic Ocean.`,
          t`The **Strait of Magellan**, near the southern tip of South America, joins the Atlantic to the Pacific.`,
          t`The **Straits of Florida**, between Florida and Cuba, join the Gulf of Mexico to the Atlantic.`,
          t`The **Bass Strait** separates mainland Australia from Tasmania, the **Davis Strait** Canada from Greenland, and the **Palk Strait** India from Sri Lanka.`,
        ],
        figure: landStraits,
      },
    ],
    worked: {
      prompt: t`A cargo ship must carry goods from New York, on the Atlantic coast of the USA, to Los Angeles, on its Pacific coast. Name two sea routes it could take, and say which is shorter.`,
      steps: [
        t`The two usual routes cross from the Atlantic to the Pacific far to the south: one at Panama, one round the tip of South America.`,
        t`One route goes all the way round South America, through the Strait of Magellan near the continent's southern tip.`,
        t`The other crosses the Isthmus of Panama by the Panama Canal, entering from the Caribbean Sea.`,
        t`In the canal, the Gatun Locks lift the ship to Gatun Lake; the Pedro Miguel and Miraflores locks lower it to the Pacific.`,
        t`The canal cuts thousands of kilometres off the voyage, so the Panama route is far shorter.`,
      ],
      answer: t`Round South America through the Strait of Magellan, or across the Isthmus of Panama by the Panama Canal; the Panama Canal route is far shorter.`,
    },
    visualSpec: t`A world map on which the student drags each strait and canal label onto the passage it names and watches a ship's route from Europe to Asia light up, with bars that compare the great rivers by length and by discharge.`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Mixes up the river records: gives the largest discharge to a river other than the Amazon (the Nile, as the longest, or the Congo, which is second), or takes the Amazon to be beyond doubt the longest.",
      remediation: "The Nile is usually given as the longest river, though some measurements put the Amazon ahead. The Amazon carries by far the most water, about a fifth of all river flow to the oceans; the Congo comes second.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M2",
      mistake: "Mixes up Africa's two great rivers: gives the Congo the Nile's course north to the Mediterranean, gives the Nile the Congo's mouth on the Atlantic, or gives the Congo's double crossing of the equator to the Nile or the Amazon.",
      remediation: "The Nile flows north through Sudan and Egypt to the Mediterranean. The Congo crosses the equator twice and reaches the Atlantic; no other great river crosses it twice.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M3",
      mistake: "Mixes up where Europe's rivers end: swaps the Danube (Black Sea) and the Rhine (North Sea), sends the Volga to the Black Sea, or the Thames to the Irish Sea.",
      remediation: "The Danube flows east to the Black Sea; the Rhine and the Thames reach the North Sea; the Volga, Europe's longest river, ends in the Caspian Sea.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M4",
      mistake: "Mixes up the lake records: takes Lake Superior, the largest freshwater lake, for the largest of all lakes, or takes it or the Caspian for the deepest.",
      remediation: "The Caspian Sea, a salty lake, is the largest lake by area; Lake Superior is the largest freshwater lake by area; Lake Baikal is the deepest.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M5",
      mistake: "Muddles landlocked and almost-enclosed seas: thinks the landlocked Caspian is joined to the Black Sea by the Bosphorus, and so to the ocean, or that the Black Sea or the Mediterranean has no link to the ocean.",
      remediation: "The Caspian and the Aral are landlocked: no natural channel joins them to the ocean. The Black Sea reaches the Mediterranean through the Bosphorus and the Dardanelles, and the Mediterranean reaches the Atlantic through Gibraltar.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M6",
      mistake: "Mixes up the Suez and Panama canals: gives the Suez Canal the Panama Canal's locks or its opening year (1914), or thinks the Panama Canal is a sea-level canal.",
      remediation: "The Suez Canal, opened in 1869, joins two seas at about the same level, so it needs no locks. The Panama Canal, opened in 1914, climbs about 26 m to Gatun Lake, so locks lift ships up and lower them down.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M7",
      mistake: "Mixes up which two bodies of water a strait or canal joins: the Suez Canal to the Persian Gulf, Hormuz as the Red Sea's way out to the Arabian Sea, or the Straits of Florida to the Caribbean Sea.",
      remediation: "The Suez Canal joins the Mediterranean to the Red Sea, and the Bab-el-Mandeb joins the Red Sea to the Gulf of Aden. Hormuz joins the Persian Gulf to the Gulf of Oman; the Straits of Florida join the Gulf of Mexico to the Atlantic.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M8",
      mistake: "Mixes up which lands a strait separates or an isthmus joins: puts the Bosphorus between Europe and Africa, Hormuz between Yemen and Djibouti, or has the Isthmus of Suez join Africa to Europe.",
      remediation: "The Bosphorus separates Europe from Asia, and Gibraltar separates Europe from Africa. Hormuz lies between Iran and Oman; the Bab-el-Mandeb between Yemen and Djibouti. The Isthmus of Suez joins Africa to Asia.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M9",
      mistake: "Puts a river's mouth, a lake or a port in the wrong country or sea: gives the Congo the Zambezi's mouth in Mozambique, ends the Mekong in the Andaman Sea, puts Lake Titicaca between Chile and Argentina, or Jeddah on the Persian Gulf.",
      remediation: "The Congo reaches the Atlantic and the Zambezi the Indian Ocean; the Mekong ends in the South China Sea, in Vietnam. Lake Titicaca lies between Peru and Bolivia, and Jeddah is a Red Sea port of Saudi Arabia.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/world-and-human-geography/practice 25ea93e9" },
      stem: t`Which one of the following statements about the Congo (also called the Zaire) is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "congo" } },
      options: [
        { key: "A", text: t`No other river carries as much water to the sea.`, correct: false, misconceptionId: "C01-M1", value: "congo_most_water" },
        { key: "B", text: t`It crosses the equator twice before it reaches the Atlantic.`, correct: true, value: "congo_twice" },
        { key: "C", text: t`It flows north through Sudan and Egypt to the Mediterranean.`, correct: false, misconceptionId: "C01-M2", value: "congo_north" },
        { key: "D", text: t`It reaches the Indian Ocean through Mozambique.`, correct: false, misconceptionId: "C01-M9", value: "congo_mozambique" },
      ],
      solution: {
        steps: [
          t`The Congo rises south of the equator, arcs north across it, then turns west and south-west and crosses it again before reaching the Atlantic.`,
          t`It is second in discharge; the Amazon carries the most water.`,
          t`The Nile flows north to the Mediterranean, and the Zambezi reaches the Indian Ocean through Mozambique.`,
        ],
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/world-and-human-geography/practice d89375fa" },
      stem: t`Which one of the following pairs of a river and the sea or ocean it flows into is correctly matched?`,
      verify: { kind: "value", inputs: {}, params: { q: "mouths" } },
      options: [
        { key: "A", text: t`Mekong : the Andaman Sea`, correct: false, misconceptionId: "C01-M9", value: "mekong_andaman" },
        { key: "B", text: t`Nile : the Atlantic Ocean`, correct: false, misconceptionId: "C01-M2", value: "nile_atlantic" },
        { key: "C", text: t`Danube : the North Sea`, correct: false, misconceptionId: "C01-M3", value: "danube_north_sea" },
        { key: "D", text: t`Volga : the Caspian Sea`, correct: true, value: "volga_caspian" },
      ],
      solution: {
        steps: [
          t`The Volga, Europe's longest river, flows through Russia into the Caspian Sea.`,
          t`The Danube ends in the Black Sea; it is the Rhine that reaches the North Sea.`,
          t`The Mekong reaches the South China Sea through its delta in Vietnam, and the Nile flows north to the Mediterranean.`,
        ],
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/world-and-human-geography/2024 Sep 6b6626a4" },
      stem: t`Which one of the following statements about the world's lakes is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "lakes" } },
      options: [
        { key: "A", text: t`Lake Baikal, in Siberia, is the deepest lake in the world.`, correct: true, value: "baikal_deepest" },
        { key: "B", text: t`Of all lakes, Lake Superior covers the largest area.`, correct: false, misconceptionId: "C01-M4", value: "superior_largest" },
        { key: "C", text: t`The Caspian Sea is joined to the Black Sea by the Bosphorus.`, correct: false, misconceptionId: "C01-M5", value: "caspian_bosphorus" },
        { key: "D", text: t`Lake Titicaca lies on the border of Chile and Argentina.`, correct: false, misconceptionId: "C01-M9", value: "titicaca_chile" },
      ],
      solution: {
        steps: [
          t`Lake Baikal, in Siberia, is the deepest lake, over 1,600 m.`,
          t`The Caspian Sea is the largest lake by area; Lake Superior is the largest freshwater lake.`,
          t`The Caspian is landlocked; the Bosphorus joins the Black Sea to the Sea of Marmara.`,
          t`Lake Titicaca lies on the border of Peru and Bolivia.`,
        ],
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/world-and-human-geography/2019 Sep 765ec01f" },
      stem: t`Which one of the following statements about the Suez Canal is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "suez" } },
      options: [
        { key: "A", text: t`It cuts across the isthmus that joins Africa to Europe.`, correct: false, misconceptionId: "C01-M8", value: "africa_europe_isthmus" },
        { key: "B", text: t`It joins the Mediterranean Sea to the Persian Gulf.`, correct: false, misconceptionId: "C01-M7", value: "suez_persian_gulf" },
        { key: "C", text: t`Both its ends are at sea level, so it needs no locks.`, correct: true, value: "sea_level_no_locks" },
        { key: "D", text: t`It was opened to shipping in 1914.`, correct: false, misconceptionId: "C01-M6", value: "suez_1914" },
      ],
      solution: {
        steps: [
          t`The seas at the canal's two ends stand at about the same level, so it is a sea-level canal with no locks.`,
          t`It opened in 1869; 1914 is the year the Panama Canal opened.`,
          t`It joins the Mediterranean to the Red Sea, not to the Persian Gulf.`,
          t`It crosses the Isthmus of Suez, which joins Africa to Asia.`,
        ],
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/world-and-human-geography/practice 0216f4b2" },
      stem: t`Which one of the following statements about the Strait of Hormuz is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "hormuz" } },
      options: [
        { key: "A", text: t`It separates Yemen from Djibouti.`, correct: false, misconceptionId: "C01-M8", value: "yemen_djibouti" },
        { key: "B", text: t`It leads out of the Persian Gulf into the Gulf of Oman.`, correct: true, value: "persian_gulf_oman" },
        { key: "C", text: t`It joins the Red Sea to the Arabian Sea.`, correct: false, misconceptionId: "C01-M7", value: "red_sea_arabian" },
        { key: "D", text: t`Ships leaving Jeddah pass through it to reach the Arabian Sea.`, correct: false, misconceptionId: "C01-M9", value: "jeddah_hormuz" },
      ],
      solution: {
        steps: [
          t`The Strait of Hormuz, between Iran and Oman, leads out of the Persian Gulf into the Gulf of Oman.`,
          t`The Bab-el-Mandeb, between Yemen and Djibouti and Eritrea, joins the Red Sea to the Gulf of Aden and the Arabian Sea.`,
          t`Jeddah is on the Red Sea, so ships leaving it go out through the Bab-el-Mandeb, not Hormuz.`,
        ],
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/world-and-human-geography/practice bc25d982" },
      stem: t`Which one of the following statements about straits and canals is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "straits" } },
      options: [
        { key: "A", text: t`The Bosphorus separates Europe from Africa.`, correct: false, misconceptionId: "C01-M8", value: "bosphorus_africa" },
        { key: "B", text: t`The Straits of Florida join the Gulf of Mexico to the Caribbean Sea.`, correct: false, misconceptionId: "C01-M7", value: "florida_caribbean" },
        { key: "C", text: t`The Panama Canal is a sea-level canal with no locks.`, correct: false, misconceptionId: "C01-M6", value: "panama_sea_level" },
        { key: "D", text: t`The Strait of Dover lies between England and France.`, correct: true, value: "dover_england_france" },
      ],
      solution: {
        steps: [
          t`The Strait of Dover lies between England and France, joining the English Channel to the North Sea.`,
          t`The Bosphorus separates Europe from Asia; Gibraltar separates Europe from Africa.`,
          t`The Straits of Florida join the Gulf of Mexico to the Atlantic.`,
          t`The Panama Canal uses locks to lift ships to Gatun Lake; the Suez is the sea-level canal.`,
        ],
      },
    },
  ],
};
