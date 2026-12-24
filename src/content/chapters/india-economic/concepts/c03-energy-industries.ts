import { geo, indiaFigure, river } from "../../../../figures/maps/india.ts";
import type { Concept, Figure, FigureElement } from "../../../types.ts";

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
/** A point with no label (a plant shown for context; its name is on another map). */
const dot = (lon: number, lat: number, step?: number, tone: Tone = "muted"): FigureElement => ({
  kind: "point",
  at: geo(lon, lat),
  tone,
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

// Coordinates (decimal degrees, looked up 2026-12-24, Wikipedia infoboxes).
// Dams: Bhakra 76.433E 31.411N (Bilaspur, Himachal Pradesh; on the Sutlej: river() has a vertex at 76.435E 31.422N),
// Tehri 78.481E 30.378N (on the Bhagirathi; river("Ganga") follows the Alaknanda, so no river is drawn for Tehri),
// Hirakud 83.87E 21.52N and Sardar Sarovar 73.75E 21.83N (as in india-physical C05).
// Nuclear power stations: Tarapur 72.661E 19.829N, Rawatbhata (RAPS) 75.614E 24.872N, Kalpakkam (MAPS) 80.175E 12.558N,
// Narora 78.409E 28.158N, Kakrapar 73.35E 21.239N, Kaiga 74.44E 14.865N, Kudankulam 77.713E 8.169N.
// Steel plants: Jamshedpur 86.184E 22.793N, Bokaro Steel City 86.15E 23.67N, Durgapur 87.317E 23.55N, Burnpur (Asansol's
// infobox point; Burnpur is a part of Asansol) 86.99E 23.68N, Rourkela plant 84.861E 22.221N, Bhilai plant 81.389E 21.178N,
// Visakhapatnam 83.292E 17.694N, Salem 78.15E 11.65N.
// River labels sit on vertices of river()'s course: the Sutlej at 76.506E 30.978N, the Mahanadi at 85.865E 20.446N,
// the Narmada at 77.762E 22.775N (as in C05), the Brahmani at 84.97E 21.833N (it starts at 84.668E 22.265N, by Rourkela).

/** NCERT Class 10 ch. 3: multipurpose projects on the Sutlej, the Mahanadi, the Narmada and the Bhagirathi. */
const hydelMap: Figure = indiaFigure(
  "A map of northern and central India: the Bhakra dam on the Sutlej in Himachal Pradesh, the Hirakud dam on the Mahanadi in Odisha, the Sardar Sarovar dam on the Narmada in Gujarat, and the Tehri dam in Uttarakhand",
  [
    ...river("Sutlej", 3),
    place(76.433, 31.411, "Bhakra", "nw", 3, "good"),
    note(76.506, 30.978, "Sutlej", "s", 3),
    ...river("Mahanadi", 4),
    place(83.87, 21.52, "Hirakud", "n", 4, "good"),
    note(85.865, 20.446, "Mahanadi", "s", 4),
    ...river("Narmada", 5),
    place(73.75, 21.83, "Sardar Sarovar", "s", 5, "good"),
    note(77.762, 22.775, "Narmada", "n", 5),
    place(78.481, 30.378, "Tehri", "e", 6, "good"),
  ],
  { lon: [68.5, 89], lat: [17.5, 33] },
);

/** NCERT Class 12 ch. 5: India's nuclear power stations. */
const nuclearMap: Figure = indiaFigure(
  "A map of India marking seven nuclear power stations: Tarapur on the Maharashtra coast, Rawatbhata in Rajasthan, Narora in Uttar Pradesh, Kakrapar in Gujarat, Kaiga in Karnataka, and Kalpakkam and Kudankulam in Tamil Nadu",
  [
    place(72.661, 19.829, "Tarapur", "w", 2, "good"),
    place(75.614, 24.872, "Rawatbhata", "e", 3),
    place(78.409, 28.158, "Narora", "e", 3),
    place(73.35, 21.239, "Kakrapar", "e", 4),
    place(74.44, 14.865, "Kaiga", "e", 4),
    place(80.175, 12.558, "Kalpakkam", "e", 5),
    place(77.713, 8.169, "Kudankulam", "e", 6),
  ],
  { lon: [67.5, 88], lat: [7, 30] },
);

/** NCERT Class 10 ch. 6: the iron and steel plants of the Chota Nagpur plateau region. */
const plateauMap: Figure = indiaFigure(
  "A close-up map of the Chota Nagpur plateau region: steel plants at Jamshedpur, Burnpur, Durgapur and Bokaro, and at Rourkela, on the Brahmani river",
  [
    note(85.4, 23.0, "Chota Nagpur plateau", "n", 1, "muted"),
    place(86.184, 22.793, "Jamshedpur", "s", 2),
    place(86.99, 23.68, "Burnpur", "n", 3),
    place(84.861, 22.221, "Rourkela", "e", 4),
    ...river("Brahmani", 4),
    note(84.97, 21.833, "Brahmani", "e", 4),
    place(87.317, 23.55, "Durgapur", "s", 5),
    place(86.15, 23.67, "Bokaro", "w", 6),
  ],
  { lon: [83.6, 87.7], lat: [21.7, 24.3] },
);

/** Steel plants outside the Chota Nagpur cluster, with the cluster as dots. */
const steelMap: Figure = indiaFigure(
  "A map of peninsular and eastern India: the Bhilai steel plant in Chhattisgarh, the Chota Nagpur plants as a cluster of dots, the Visakhapatnam plant on the Andhra Pradesh coast and the Salem plant in Tamil Nadu",
  [
    place(81.389, 21.178, "Bhilai", "w", 1, "good"),
    dot(86.184, 22.793, 3),
    dot(86.15, 23.67, 3),
    dot(87.317, 23.55, 3),
    dot(86.99, 23.68, 3),
    dot(84.861, 22.221, 3),
    note(86.0, 24.0, "Chota Nagpur plants", "n", 3, "muted"),
    place(83.292, 17.694, "Visakhapatnam", "e", 5, "good"),
    place(78.15, 11.65, "Salem", "e", 6, "good"),
  ],
  { lon: [75.5, 91], lat: [10.5, 25.5] },
);

export const c03: Concept = {
  id: "C03",
  status: "approved",
  hook: {
    prompt: t`The Tata Iron and Steel Company, set up in 1907, built its works near the village of Sakchi, in the forests of today's Jharkhand, far from Mumbai, where the Tatas were based. Why there?`,
    reveal: t`Iron ore and coal, heavy and bulky, lay close by on the Chota Nagpur plateau; the Subarnarekha and the Kharkai gave water, and a railway line from Kolkata ran close by. Moving the steel out costs less than hauling ore and coal to a city. Sakchi grew into Jamshedpur.`,
  },
  explanation: {
    intuition: [
      t`India makes electricity in thermal stations, which burn coal or gas, and in hydel stations, which use running water.`,
      t`Nuclear stations use the atoms of uranium; solar and wind farms catch sunlight and wind.`,
      t`Coal, gas and uranium get used up; running water, sunshine and wind are renewed by nature.`,
      t`Heavy industries such as iron and steel stand near their raw materials, which are heavy and costly to move.`,
      t`So most of India's early steel plants grew up in and around the Chota Nagpur plateau, rich in iron ore and coal.`,
      t`Other industries feel other pulls: jute mills line the Hugli, and Bengaluru grew into India's electronic capital.`,
    ],
    formal: [
      {
        title: "Sources of power",
        points: [
          t`**Thermal** power comes from burning coal, petroleum or natural gas to drive turbines that make electricity.`,
          t`**Hydel** (hydroelectric) power comes from fast-flowing water driving turbines.`,
          t`**Nuclear** (atomic) power comes from the atoms of the minerals uranium and thorium.`,
          t`Fossil fuels and nuclear minerals are **exhaustible**: once used, they are gone, so they are non-renewable.`,
          t`Running water, sunlight, wind, tides and the Earth's inner heat are **renewable**: nature keeps renewing them.`,
          t`NCERT Class 10 calls nuclear, solar, wind, tidal and geothermal energy and biogas **non-conventional** sources; coal, petroleum, gas and hydel are conventional.`,
        ],
      },
      {
        title: "Thermal power stations",
        points: [
          t`A thermal station needs a steady supply of fuel: coal, brought by rail, or gas, brought by pipeline.`,
          t`Coal is heavy and bulky, so many thermal stations stand on or near the coalfields, as in the Damodar valley.`,
          t`It needs plenty of water to raise steam and to cool it, so it stands by a river, a lake or the sea.`,
          t`Good rail or road links must bring in its fuel every day.`,
          t`Electricity travels by wire, so a station need not sit beside the city it serves.`,
        ],
      },
      {
        title: "Hydel power and multipurpose dams",
        points: [
          t`Hydel stations need plenty of water falling from a height, so they are usually built at dams, often in hilly areas.`,
          t`A **multipurpose project** is a dam whose stored water serves many uses: irrigation, power, flood control and water supply.`,
          t`**Bhakra Nangal**, in the Sutlej–Beas basin, gives power and irrigation; its Bhakra dam is on the Sutlej, in Himachal Pradesh.`,
          t`**Hirakud**, on the Mahanadi in Odisha, combines storing water with flood control.`,
          t`**Sardar Sarovar**, on the Narmada in Gujarat, brings water to drought-prone and desert areas.`,
          t`**Tehri**, on the Bhagirathi in Uttarakhand, serves power, irrigation and drinking water.`,
        ],
        figure: hydelMap,
      },
      {
        title: "Nuclear power stations",
        points: [
          t`A nuclear station needs a great deal of cooling water, so each of India's stands by the sea, a river or a reservoir.`,
          t`**Tarapur**, on the Maharashtra coast, was India's first nuclear power station; built by American firms, it began working in 1969.`,
          t`**Rawatbhata**, near Kota in Rajasthan, draws on the Chambal; **Narora**, in Uttar Pradesh, stands on the Ganga.`,
          t`**Kakrapar** is in Gujarat, near the Tapi; **Kaiga** is in Karnataka.`,
          t`**Kalpakkam** is on the Tamil Nadu coast, south of Chennai.`,
          t`**Kudankulam**, also in Tamil Nadu, near the southern tip, was built with Russian help and began working only in the 2010s.`,
        ],
        figure: nuclearMap,
      },
      {
        title: "Solar, wind and other renewables",
        points: [
          t`India, a tropical country, gets plenty of sunshine; **photovoltaic** (solar) cells turn sunlight straight into electricity.`,
          t`Western India, in Gujarat and Rajasthan, has greater potential for solar energy than the rest of the country.`,
          t`Wind turbines turn the wind's energy into electricity; Nagarcoil in Tamil Nadu and Jaisalmer in Rajasthan are known for wind energy.`,
          t`Tides can drive turbines too; the Gulf of Kachchh and the Sundarbans suit tidal power.`,
          t`**Geothermal** energy is heat from inside the Earth; a geothermal plant has been set up at Manikaran, in Himachal Pradesh.`,
          t`These sources are renewable and clean, but solar and wind power rise and fall with the weather and the hour.`,
        ],
      },
      {
        title: "Where industries stand",
        points: [
          t`An industry's site depends on its raw material, power, labour, capital, market and transport.`,
          t`**Heavy industries** use heavy, bulky raw materials and make heavy goods; iron and steel is one.`,
          t`Iron ore, coking coal and limestone are the chief raw materials of the iron and steel industry.`,
          t`Moving them is costly, so steel plants are best placed near them, with good transport to send out the steel.`,
          t`**Aluminium smelting** needs a regular supply of electricity and of bauxite; Renukoot, in Uttar Pradesh, is an aluminium centre.`,
          t`**Light industries**, such as electronics, need skilled workers and markets more; Bengaluru has emerged as India's electronic capital.`,
        ],
      },
      {
        title: "The Chota Nagpur steel belt",
        points: [
          t`The Chota Nagpur plateau region has the most iron and steel plants: iron ore and coal lie close together, and labour is cheap.`,
          t`**TISCO**, a private company set up by the Tatas in 1907, stands at Jamshedpur, where the Subarnarekha and the Kharkai meet.`,
          t`**IISCO**, the Indian Iron and Steel Company (1918), has its plant at Burnpur, in Asansol, West Bengal.`,
          t`**Rourkela**, in Odisha, where the Koel and the Sankh meet to form the Brahmani, was built with West German help and began in 1959.`,
          t`**Durgapur**, on the Damodar in West Bengal, was built with help from the United Kingdom.`,
          t`**Bokaro**, in the Damodar basin of Jharkhand, was set up in 1964 and built with Soviet help.`,
        ],
        figure: plateauMap,
      },
      {
        title: "Steel plants beyond the plateau",
        points: [
          t`**Bhilai**, in Durg district of Chhattisgarh, was built with help from the Soviet Union (USSR) and began in 1959.`,
          t`It gets its iron ore from Dalli-Rajhara and its water from the Tandula reservoir.`,
          t`In the 1950s the government began building three plants, each with a different country's help: Rourkela, Bhilai and Durgapur.`,
          t`An **integrated** steel plant does every stage, from smelting iron ore to shaping steel.`,
          t`**Visakhapatnam**, in Andhra Pradesh, began in 1992 as India's first shore-based integrated steel plant.`,
          t`**Salem**, in Tamil Nadu, makes stainless steel; **Bhadravati**, in Karnataka, has the Visvesvaraya Iron and Steel Plant.`,
        ],
        figure: steelMap,
      },
      {
        title: "Textiles and other industries",
        points: [
          t`India's first successful cotton textile mill was set up in Mumbai in 1854.`,
          t`Early mills grew in the cotton belt of Maharashtra and Gujarat, with raw cotton, markets, ports, labour and a moist climate.`,
          t`The first jute mill was set up at Rishra, near Kolkata, in 1855; most jute mills line the Hugli in a narrow belt.`,
          t`They have jute-growing areas nearby, cheap water transport, water to process raw jute, cheap labour and Kolkata's port.`,
          t`Sugar mills have been shifting to the southern and western states, especially Maharashtra, whose cane holds more sucrose.`,
          t`Keep the centres apart: Raniganj is a coalfield, Renukoot an aluminium centre, and Dhanbad–Jamshedpur a coal and steel region.`,
        ],
      },
    ],
    worked: {
      prompt: t`A power company wants a coal-based station to supply a big city 600 km from the nearest coalfield. Where should it build the station, and what must the site have?`,
      steps: [
        t`Coal is heavy and bulky; hauling it 600 km every day usually costs more than sending the power by wire.`,
        t`So the station goes on or near the coalfield.`,
        t`The site must be by a river or reservoir, for the water that raises steam and cools it.`,
        t`Rail links bring coal from the mines; power lines then carry the electricity to the city.`,
      ],
      answer: t`On or near the coalfield, by a river or reservoir, with good rail links; the electricity reaches the city by wire.`,
    },
    visualSpec: t`An India map on which the student drags a coal-based power station and a steel plant to a site and watches the cost of carrying coal, ore and steel rise or fall, while layers mark the dams, the nuclear stations and the textile belts.`,
  },
  misconceptions: [
    {
      id: "C03-M1",
      mistake: "Thinks the Soviet Union helped build every public-sector steel plant of the 1950s and 1960s, Rourkela and Durgapur as well as Bhilai and Bokaro.",
      remediation: "Each plant had its own partner: Bhilai and Bokaro the USSR, Rourkela West Germany, and Durgapur the United Kingdom.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M2",
      mistake: "Mixes up where the steel plants stand: puts Bhilai in the Damodar valley of Jharkhand, or Jamshedpur where the Damodar meets the Barakar.",
      remediation: "Bhilai is in Durg district of Chhattisgarh. Jamshedpur stands where the Subarnarekha and the Kharkai meet; Bokaro, Durgapur and Burnpur are the Damodar valley plants.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M3",
      mistake: "Thinks TISCO at Jamshedpur is a government plant built after Independence with foreign help.",
      remediation: "TISCO was set up by the Tatas in 1907, a private Indian company, forty years before Independence.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M4",
      mistake: "Gives a public-sector steel plant another plant's partner: Bhilai West Germany's help (Rourkela's), or Rourkela the United Kingdom's (Durgapur's).",
      remediation: "Rourkela was built with West German help, Durgapur with British help, and Bhilai with Soviet help.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M5",
      mistake: "Thinks heavy industries and thermal power stations are sited mainly near the big cities they serve, not near the heavy raw materials and fuel they use.",
      remediation: "Iron ore and coal are heavy and costly to carry, so steel plants and many thermal stations stand on or near them. Steel goes out by rail and power by wire.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M6",
      mistake: "Mixes up which industry a centre is known for: takes Renukoot or Raniganj for a steel centre, or the Dhanbad–Jamshedpur region for a cotton-textile region.",
      remediation: "Renukoot is an aluminium centre and Raniganj a coalfield; Dhanbad–Jamshedpur is a coal and steel region. Cotton textiles grew in Maharashtra and Gujarat.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M7",
      mistake: "Puts a nuclear power station in the wrong state: Kalpakkam in Gujarat, or Rawatbhata in Madhya Pradesh.",
      remediation: "Kalpakkam is on the Tamil Nadu coast, south of Chennai; the Gujarat station is Kakrapar. Rawatbhata is near Kota, in Rajasthan.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M8",
      mistake: "Mixes up which river a multipurpose dam is on: puts the Tehri dam on the Alaknanda.",
      remediation: "The Tehri dam is on the Bhagirathi. Bhakra is on the Sutlej, Hirakud on the Mahanadi and Sardar Sarovar on the Narmada.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M9",
      mistake: "Mixes up renewable and non-renewable sources: thinks nuclear power is renewable because it uses little fuel, or that hydel power uses up its water.",
      remediation: "Uranium is an exhaustible mineral, so nuclear power is non-renewable. Hydel power uses flowing water, which the rain renews, so it is renewable.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M10",
      mistake: "Takes a big or well-known centre for the first one: Kudankulam for India's first nuclear power station, or Ahmedabad for the first successful cotton mill.",
      remediation: "Tarapur, working since 1969, was India's first nuclear power station; Kudankulam began only in the 2010s. The first successful cotton mill was set up in Mumbai, in 1854.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C03-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-economy-resources-and-transport/2025 Apr dd502cca" },
      stem: t`A steel plant in the Damodar basin of Jharkhand was set up in 1964 and built with Soviet help. Which plant is it?`,
      verify: { kind: "value", inputs: {}, params: { q: "bokaro" } },
      options: [
        { key: "A", text: t`Bhilai`, correct: false, misconceptionId: "C03-M2", value: "bhilai" },
        { key: "B", text: t`Durgapur`, correct: false, misconceptionId: "C03-M1", value: "durgapur" },
        { key: "C", text: t`Bokaro`, correct: true, value: "bokaro" },
        { key: "D", text: t`Jamshedpur`, correct: false, misconceptionId: "C03-M3", value: "jamshedpur" },
      ],
      solution: {
        steps: [
          t`Bokaro, in the Damodar basin of Jharkhand, was set up in 1964 with Soviet help.`,
          t`Bhilai was also Soviet-built, but it is in Chhattisgarh; Durgapur is on the Damodar, but in West Bengal and built with British help.`,
          t`Jamshedpur's TISCO is a private company set up in 1907.`,
        ],
      },
    },
    {
      id: "C03-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-economy-resources-and-transport/practice 74910a9c" },
      stem: t`Which one of the following pairs of a steel plant and the country that helped build it is correctly matched?`,
      verify: { kind: "value", inputs: {}, params: { q: "partners" } },
      options: [
        { key: "A", text: t`Rourkela : the USSR`, correct: false, misconceptionId: "C03-M1", value: "rourkela_ussr" },
        { key: "B", text: t`Durgapur : the United Kingdom`, correct: true, value: "durgapur_uk" },
        { key: "C", text: t`Jamshedpur : the USSR`, correct: false, misconceptionId: "C03-M3", value: "jamshedpur_ussr" },
        { key: "D", text: t`Bhilai : West Germany`, correct: false, misconceptionId: "C03-M4", value: "bhilai_west_germany" },
      ],
      solution: {
        steps: [
          t`Durgapur, in West Bengal, was built with help from the United Kingdom.`,
          t`Rourkela was built with West German help and Bhilai with Soviet help.`,
          t`Jamshedpur's TISCO was set up by the Tatas in 1907, with no foreign government's help.`,
        ],
      },
    },
    {
      id: "C03-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-economy-resources-and-transport/2023 Sep 71b784cf" },
      stem: t`Which one of the following statements about India's steel plants is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "steel" } },
      options: [
        { key: "A", text: t`The Jamshedpur plant stands where the Damodar meets the Barakar.`, correct: false, misconceptionId: "C03-M2", value: "jamshedpur_damodar_barakar" },
        { key: "B", text: t`Most early plants were built near big cities, far from ore and coal.`, correct: false, misconceptionId: "C03-M5", value: "steel_near_cities" },
        { key: "C", text: t`Renukoot, in Uttar Pradesh, is known for its iron and steel plant.`, correct: false, misconceptionId: "C03-M6", value: "renukoot_steel" },
        { key: "D", text: t`The Bhilai plant gets its water from the Tandula reservoir.`, correct: true, value: "bhilai_tandula" },
      ],
      solution: {
        steps: [
          t`Bhilai, in Chhattisgarh, gets its water from the Tandula reservoir and its iron ore from Dalli-Rajhara.`,
          t`Jamshedpur stands where the Subarnarekha and the Kharkai meet; most early plants grew up near the ore and coal of Chota Nagpur.`,
          t`Renukoot is an aluminium centre, not a steel one.`,
        ],
      },
    },
    {
      id: "C03-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-economy-resources-and-transport/practice a412131a" },
      stem: t`Which one of the following statements about India's nuclear power stations is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "nuclear" } },
      options: [
        { key: "A", text: t`Tarapur, in Maharashtra, is India's oldest nuclear power station.`, correct: true, value: "tarapur_oldest" },
        { key: "B", text: t`Kalpakkam, a nuclear power station, lies in Gujarat.`, correct: false, misconceptionId: "C03-M7", value: "kalpakkam_gujarat" },
        { key: "C", text: t`Nuclear power is renewable, as it needs so little uranium.`, correct: false, misconceptionId: "C03-M9", value: "nuclear_renewable" },
        { key: "D", text: t`Kudankulam, in Tamil Nadu, began India's nuclear power in 1969.`, correct: false, misconceptionId: "C03-M10", value: "kudankulam_1969" },
      ],
      solution: {
        steps: [
          t`Tarapur, on the Maharashtra coast, began working in 1969: India's first nuclear power station.`,
          t`Kudankulam, in Tamil Nadu, began only in the 2010s; Kalpakkam is in Tamil Nadu too, not Gujarat.`,
          t`Uranium is an exhaustible mineral, so nuclear power is non-renewable, however little fuel it needs.`,
        ],
      },
    },
    {
      id: "C03-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-economy-resources-and-transport/practice 5c7a44f5" },
      stem: t`Which one of the following statements about India's power projects is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "power" } },
      options: [
        { key: "A", text: t`The Tehri dam stands on the Alaknanda, in Uttarakhand.`, correct: false, misconceptionId: "C03-M8", value: "tehri_alaknanda" },
        { key: "B", text: t`Rawatbhata, a nuclear power station, lies in Madhya Pradesh.`, correct: false, misconceptionId: "C03-M7", value: "rawatbhata_mp" },
        { key: "C", text: t`The Bhakra dam stands on the Sutlej, in Himachal Pradesh.`, correct: true, value: "bhakra_sutlej" },
        { key: "D", text: t`Hydel power is non-renewable, as dams use up river water.`, correct: false, misconceptionId: "C03-M9", value: "hydel_nonrenewable" },
      ],
      solution: {
        steps: [
          t`The Bhakra dam of the Bhakra Nangal project is on the Sutlej, in Himachal Pradesh.`,
          t`The Tehri dam is on the Bhagirathi, and Rawatbhata is near Kota, in Rajasthan.`,
          t`Hydel power uses flowing water that the rain renews, so it is renewable.`,
        ],
      },
    },
    {
      id: "C03-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-economy-resources-and-transport/2017 Apr 42171665" },
      stem: t`Which one of the following statements is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "industries" } },
      options: [
        { key: "A", text: t`The Dhanbad–Jamshedpur region is a major cotton-textile region.`, correct: false, misconceptionId: "C03-M6", value: "dhanbad_cotton" },
        { key: "B", text: t`Most of India's jute mills lie along the Hugli, near Kolkata.`, correct: true, value: "jute_hugli" },
        { key: "C", text: t`India's first successful cotton mill was set up at Ahmedabad.`, correct: false, misconceptionId: "C03-M10", value: "first_mill_ahmedabad" },
        { key: "D", text: t`Thermal power stations are usually built in big cities, far from coal.`, correct: false, misconceptionId: "C03-M5", value: "thermal_in_cities" },
      ],
      solution: {
        steps: [
          t`Most of India's jute mills line the Hugli near Kolkata, close to jute-growing areas, water and a port.`,
          t`Dhanbad–Jamshedpur is a coal and steel region; India's first successful cotton mill was set up in Mumbai, in 1854.`,
          t`Coal is heavy, so many thermal stations stand on or near the coalfields and send power to cities by wire.`,
        ],
      },
    },
  ],
};
