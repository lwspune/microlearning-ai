import { geo, indiaFigure, river } from "../../../../figures/maps/india.ts";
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
const box = (at: Pt, w: number, label: string, step?: number, tone?: Tone): FigureElement => ({
  kind: "box",
  at,
  w,
  h: 0.55,
  label,
  ...(tone && { tone }),
  ...(step && { step }),
});
const link = (from: Pt, to: Pt, step?: number): FigureElement => ({ kind: "segment", from, to, tone: "muted", ...(step && { step }) });

// Coordinates (decimal degrees, looked up): Noamundi 85.53E 22.15N (West Singhbhum, Jharkhand), Bailadila 81.22E
// 18.70N (Dantewada, Chhattisgarh), Ballari 76.92E 15.14N, Kudremukh 75.27E 13.13N, Khetri 75.80E 27.98N (Jhunjhunu,
// Rajasthan), Balaghat town 80.18E 21.80N (manganese district), Malanjkhand 80.71E 22.00N (Balaghat, Madhya Pradesh), Koraput 82.71E 18.81N (the Panchpatmali bauxite
// is in Koraput district), Jharia 86.42E 23.75N (Dhanbad, Jharkhand), Raniganj 87.12E 23.63N (West Bengal),
// Kothagudem 80.63E 17.55N (Singareni collieries, Telangana), Margherita 95.68E 27.28N (the Makum coalfield),
// Kalakot 74.42E 33.21N (Rajouri, Jammu and Kashmir), Neyveli 79.48E 11.53N (Cuddalore, Tamil Nadu), Digboi 95.63E
// 27.38N, Ankleshwar 73.00E 21.63N (Bharuch, Gujarat), Mumbai High 71.33E 19.42N (about 160 km offshore), Mumbai
// 72.88E 19.08N, Kakinada 82.26E 16.97N (the KG basin's gas fields lie off this coast).

/** NCERT Class 10 ch. 5: the classes of minerals, each with the examples the slide names. */
const kindsChart: Figure = {
  alt: "A tree chart: minerals split into metallic, non-metallic and energy minerals; metallic minerals split into ferrous (iron ore, manganese) and non-ferrous (copper, bauxite); non-metallic minerals include mica and limestone; energy minerals include coal and petroleum",
  axes: "none",
  view: { x: [0, 10.5], y: [0.6, 6] },
  elements: [
    box([5.2, 5.5], 2.4, "Minerals", 1),
    link([5.2, 5.22], [2.5, 4.38], 2),
    box([2.5, 4.1], 2.4, "Metallic", 2),
    link([2.5, 3.82], [1.15, 2.98], 3),
    box([1.15, 2.7], 2.3, "Ferrous", 3, "good"),
    box([1.15, 1.85], 2.3, "Iron ore", 3, "muted"),
    box([1.15, 1.0], 2.3, "Manganese", 3, "muted"),
    link([2.5, 3.82], [3.85, 2.98], 4),
    box([3.85, 2.7], 2.7, "Non-ferrous", 4, "good"),
    box([3.85, 1.85], 2.3, "Copper", 4, "muted"),
    box([3.85, 1.0], 2.3, "Bauxite", 4, "muted"),
    link([5.2, 5.22], [6.55, 4.38], 5),
    box([6.55, 4.1], 2.9, "Non-metallic", 5),
    link([6.55, 3.82], [6.55, 2.98], 5),
    box([6.55, 2.7], 2.3, "Mica", 5, "muted"),
    box([6.55, 1.85], 2.3, "Limestone", 5, "muted"),
    link([5.2, 5.22], [9.25, 4.38], 6),
    box([9.25, 4.1], 2.0, "Energy", 6),
    link([9.25, 3.82], [9.25, 2.98], 6),
    box([9.25, 2.7], 2.3, "Coal", 6, "muted"),
    box([9.25, 1.85], 2.3, "Petroleum", 6, "muted"),
  ],
};

/** NCERT Class 10 ch. 5: the iron ore belts, one mine or range in each. */
const ironMap: Figure = indiaFigure(
  "A map of peninsular India marking iron ore at Noamundi in Jharkhand (the Odisha–Jharkhand belt), the Bailadila range in Chhattisgarh (the Durg–Bastar–Chandrapur belt), and Ballari and Kudremukh in Karnataka",
  [
    place(85.53, 22.15, "Noamundi", "w", 4),
    place(81.22, 18.7, "Bailadila", "e", 5),
    place(76.92, 15.14, "Ballari", "e", 6),
    place(75.27, 13.13, "Kudremukh", "e", 6),
  ],
  { lon: [73, 88], lat: [11.5, 23.5] },
);

/** NCERT Class 10 ch. 5: bauxite in Koraput district, copper at Khetri and Malanjkhand. */
const metalsMap: Figure = indiaFigure(
  "A map of India marking manganese at Balaghat in Madhya Pradesh, bauxite in Koraput district of Odisha, and copper at Khetri in Rajasthan",
  [
    place(82.71, 18.81, "Koraput", "e", 4, "bad"),
    place(75.8, 27.98, "Khetri", "e", 6, "good"),
    place(80.18, 21.8, "Balaghat", "w", 2),
  ],
  { lon: [64, 97], lat: [6, 36.5] },
);

/** NCERT Class 10 ch. 5 (Raniganj is left off: at this zoom its dot touches Jharia's): Gondwana coal in the Damodar and Godavari valleys, tertiary coal, and lignite. */
const coalMap: Figure = indiaFigure(
  "A map of India marking Gondwana coal at Jharia in the Damodar valley and at Kothagudem near the Godavari; tertiary coal at Makum in Assam and Kalakot in Jammu and Kashmir; and lignite at Neyveli in Tamil Nadu",
  [
    place(86.42, 23.75, "Jharia", "w", 3, "good"),
    ...river("Godavari", 4),
    note(77.38, 19.156, "Godavari", "s", 4),
    place(80.63, 17.55, "Kothagudem", "sw", 4, "good"),
    place(95.68, 27.28, "Makum", "s", 5, "bad"),
    place(74.42, 33.21, "Kalakot", "e", 5, "bad"),
    place(79.48, 11.53, "Neyveli", "e", 6),
  ],
);

/** NCERT Class 10 and 12: the oil fields of Assam and Gujarat, Mumbai High offshore, and the KG basin's gas. */
const oilMap: Figure = indiaFigure(
  "A map of India marking the oil fields at Digboi in Assam and Ankleshwar in Gujarat, the Mumbai High field in the Arabian Sea off Mumbai, and the Krishna–Godavari (KG) basin at Kakinada on the east coast",
  [
    place(95.63, 27.38, "Digboi", "s", 2),
    place(73.0, 21.63, "Ankleshwar", "e", 3),
    place(71.33, 19.42, "Mumbai High", "nw", 4),
    place(72.88, 19.08, "Mumbai", "e", 4, "muted"),
    place(82.26, 16.97, "KG basin", "e", 5),
  ],
  { lon: [62.5, 98.5], lat: [6, 38] },
);

/** The grades of coal as a staircase: the higher the step, the more carbon and heat. */
const gradesChart: Figure = {
  alt: "A staircase of four boxes rising from left to right: peat, lignite, bituminous coal and anthracite, with an arrow along them marked higher grade",
  axes: "none",
  view: { x: [0, 10], y: [0.3, 4] },
  elements: [
    { kind: "vector", from: [0.6, 1.5], to: [6.4, 3.6], label: "higher grade", labelAt: "nw", tone: "muted", step: 1 },
    box([1.4, 0.8], 2.2, "Peat", 2, "muted"),
    box([3.8, 1.6], 2.2, "Lignite", 3),
    box([6.2, 2.4], 2.4, "Bituminous", 4),
    box([8.6, 3.2], 2.4, "Anthracite", 6, "good"),
  ],
};

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`The Chota Nagpur plateau is rich in iron ore, coal and mica, yet no oil is pumped there. The Mumbai High oil field lies under the sea, about 160 km off Mumbai. Why do the two places hold such different minerals?`,
    reveal: t`Metal ores lie in the plateau's old, hard crystalline rocks, and its coal in younger Gondwana rocks in its valleys. Petroleum forms and is trapped in much younger sedimentary rocks, such as those under the sea off Mumbai and in Assam and Gujarat.`,
  },
  explanation: {
    intuition: [
      t`A **mineral** is a natural substance with a definite chemical make-up, such as haematite or mica.`,
      t`Most of India's metal ores lie in the old, hard rocks of the Peninsular plateau.`,
      t`The Chota Nagpur plateau and its neighbours hold iron ore, coal, manganese, bauxite and mica.`,
      t`Coal lies in younger rocks in the plateau's river valleys, such as the Damodar.`,
      t`Petroleum lies in still younger rocks, in Assam, Gujarat and under the sea off Mumbai.`,
      t`The northern plains, built of thick river silt, have almost no minerals worth mining.`,
    ],
    formal: [
      {
        title: "Kinds of minerals",
        points: [
          t`An **ore** is a rock from which a mineral can be taken out at a profit; minerals fall into three classes.`,
          t`**Metallic** minerals give metals when their ores are smelted.`,
          t`**Ferrous** minerals contain iron or are used with it to make steel: iron ore and manganese.`,
          t`**Non-ferrous** minerals give other metals: copper, and bauxite, the ore of aluminium.`,
          t`**Non-metallic** minerals give no metal: mica and limestone are examples.`,
          t`**Energy** minerals are burnt for power and fuel: coal, petroleum and natural gas.`,
        ],
        figure: kindsChart,
      },
      {
        title: "Where minerals lie",
        points: [
          t`Most metallic minerals lie in the old **crystalline** rocks (hard rocks of interlocking crystals) of the Peninsular plateau.`,
          t`The north-eastern plateau, Chota Nagpur and Odisha, holds iron ore, coal, manganese, bauxite and mica.`,
          t`The south-western plateau, in Karnataka and Goa, has iron ore, manganese and limestone; Kerala's beach sands hold monazite.`,
          t`Along the Aravalli in Rajasthan and Gujarat lie copper and zinc, with marble, sandstone and gypsum.`,
          t`Coal lies in younger **sedimentary** rocks (laid down in layers) in the Peninsula's valleys; petroleum, in still younger ones.`,
          t`The northern plains have almost no economic minerals; the Himalaya has some copper, lead and zinc.`,
        ],
      },
      {
        title: "Iron ore",
        points: [
          t`Iron ore is the basic raw material of the iron and steel industry.`,
          t`**Magnetite**, a black ore, is the finest: up to about 70% iron, and magnetic.`,
          t`**Haematite**, a reddish ore with slightly less iron than magnetite (NCERT: 50–60%), is the ore used in the largest amounts.`,
          t`The **Odisha–Jharkhand belt** has mines at Noamundi and Gua in Singhbhum, and in Kendujhar and Mayurbhanj.`,
          t`The **Durg–Bastar–Chandrapur belt** includes the Bailadila range of Chhattisgarh, with very high-grade haematite.`,
          t`In **Karnataka**, Ballari and Kudremukh are known for iron ore; another belt runs through Goa.`,
        ],
        figure: ironMap,
      },
      {
        title: "Manganese, bauxite and copper",
        points: [
          t`**Manganese** is used mainly to make steel; it also goes into bleaching powder, insecticides and paints.`,
          t`It is mined in Odisha, in Balaghat (Madhya Pradesh), in Karnataka, and around Nagpur and Bhandara (Maharashtra).`,
          t`**Bauxite**, the ore of aluminium, forms when rocks rich in aluminium silicates break down.`,
          t`It lies on the Amarkantak plateau and the Maikal hills; the Panchpatmali deposits, in Koraput district of Odisha, are the most important.`,
          t`**Copper**, a good conductor of electricity, goes into wires and electronics; India mines far less than it uses.`,
          t`Copper comes from Khetri (Rajasthan), Malanjkhand in Balaghat (Madhya Pradesh) and Singhbhum (Jharkhand).`,
        ],
        figure: metalsMap,
      },
      {
        title: "Mica and limestone",
        points: [
          t`**Mica** is a non-metallic mineral that splits into very thin, tough and flexible sheets.`,
          t`It does not carry electricity and stands high heat and voltage, so electrical and electronic goods use it.`,
          t`It is found along the northern edge of the Chota Nagpur plateau; the Koderma–Gaya–Hazaribagh belt of Jharkhand leads.`,
          t`Rajasthan's mica is mined around Ajmer, and Andhra Pradesh has the Nellore mica belt.`,
          t`**Limestone**, made mostly of calcium carbonate, is found in sedimentary rocks.`,
          t`It is the basic raw material of cement, and blast furnaces use it to smelt iron ore.`,
        ],
      },
      {
        title: "Coal: where and how old",
        points: [
          t`Coal forms from plants buried and pressed for millions of years; India's coal is of two ages.`,
          t`**Gondwana** coal, over 200 million years old, makes up most of India's coal.`,
          t`Jharia (Jharkhand) and Raniganj (West Bengal), in the Damodar valley, are among its chief coalfields.`,
          t`The Son, Mahanadi and Godavari valleys hold Gondwana coal too, as around Kothagudem in Telangana.`,
          t`**Tertiary** coal, much younger, occurs in Meghalaya, Assam (Makum), Arunachal Pradesh, Nagaland and at Kalakot in Jammu and Kashmir.`,
          t`**Lignite**, a brown coal, is mined mainly at Neyveli in Tamil Nadu.`,
        ],
        figure: coalMap,
      },
      {
        title: "Grades of coal",
        points: [
          t`Buried deeper and heated longer, plant matter turns into coal of ever higher grade.`,
          t`**Peat**, from decaying plants in swamps, has little carbon, much moisture, and gives little heat.`,
          t`**Lignite** is a low-grade brown coal: soft, with much moisture.`,
          t`**Bituminous** coal, buried deeper and heated more, is the most used; most of India's coal is of this kind.`,
          t`High-grade bituminous coal that makes coke for blast furnaces is **coking** coal; Jharia's is the best known.`,
          t`**Anthracite**, the hardest coal, has the most carbon; India has very little of it.`,
        ],
        figure: gradesChart,
      },
      {
        title: "Petroleum and natural gas",
        points: [
          t`Petroleum lies in young sedimentary rocks of Tertiary age, held in upfolds (anticlines) and fault traps.`,
          t`Assam is India's oldest oil-producing state; Digboi, Naharkatiya and Moran are among its fields.`,
          t`In Gujarat, Ankleshwar is the most important field; Kalol, Mehsana and Kosamba lie in the Cambay basin too.`,
          t`**Mumbai High**, an offshore field in the Arabian Sea, began producing oil in 1976.`,
          t`Natural gas often comes with oil; large reserves lie in the Krishna–Godavari (KG) basin off the east coast.`,
        ],
        figure: oilMap,
      },
      {
        title: "How minerals are mined",
        points: [
          t`Minerals near the surface are dug out by **open-cast** mining: the layers above them are stripped off.`,
          t`Deep deposits need **shaft** mining: deep shafts are sunk down to the ore.`,
          t`Petroleum and natural gas are brought up by **drilling** wells.`,
          // As of 2023-24: Odisha first in iron ore and bauxite (Economic Survey of Odisha 2023-24, ASSOCHAM 2024, from
          // Ministry of Mines data); Madhya Pradesh (about 67%) and Rajasthan (about 33%) of copper ore (IBM Monthly Statistics of Mineral Production, March 2024).
          t`In 2023–24, Odisha produced the most iron ore and bauxite; Madhya Pradesh (about two-thirds) and Rajasthan mined nearly all of India's copper ore.`,
        ],
      },
    ],
    worked: {
      prompt: t`A student marks three places on a map: Koderma in Jharkhand, Jharia in Jharkhand and Digboi in Assam. What does each give, and what kind of rock holds it?`,
      steps: [
        t`Koderma lies on the northern edge of the Chota Nagpur plateau, in the Koderma–Gaya–Hazaribagh mica belt.`,
        t`So it gives mica, a non-metallic mineral of the plateau's old crystalline rocks.`,
        t`Jharia, in the Damodar valley, is a coalfield in Gondwana rocks; its coking coal goes to blast furnaces.`,
        t`Digboi, in upper Assam, is an oil field: its petroleum lies in young Tertiary sedimentary rocks.`,
      ],
      answer: t`Koderma gives mica, from old crystalline rocks; Jharia gives coking coal, from Gondwana rocks; Digboi gives petroleum, from young Tertiary sedimentary rocks.`,
    },
    visualSpec: t`A map of India with layers the student switches on one at a time: iron ore, bauxite and copper sites on the old Peninsular rocks, Gondwana and Tertiary coalfields, and oil and gas fields on land and offshore; tapping a site names its mineral and its rock.`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Mixes up ferrous and non-ferrous minerals: thinks copper or bauxite is ferrous because it is a metal ore, or that bauxite goes into steel like iron ore.",
      remediation: "Ferrous minerals contain iron or are used with it to make steel: iron ore and manganese. Copper and bauxite (the ore of aluminium) are non-ferrous: they give other metals.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M2",
      mistake: "Sorts minerals by how they look, not by what they give: thinks bauxite, an earthy rock, is non-metallic, or that shiny mica is a metal.",
      remediation: "A mineral is metallic if its ore gives a metal: bauxite gives aluminium, so it is metallic. Mica gives no metal; it is a non-metallic mineral that splits into thin sheets.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M3",
      mistake: "Swaps haematite and magnetite: thinks haematite is the black, magnetic ore with the most iron.",
      remediation: "Magnetite is the black, magnetic ore, with up to about 70% iron. Haematite is reddish, has less iron, and is the ore used in the largest amounts.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M4",
      mistake: "Gives a mine or field the wrong mineral: Kudremukh or Bailadila for bauxite or copper, or Lakwa for copper.",
      remediation: "Kudremukh (Karnataka) and Bailadila (Chhattisgarh) are known for iron ore; Khetri and Malanjkhand for copper; Koraput for bauxite. Lakwa, in Assam, is an oil field.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M5",
      mistake: "Puts coal and petroleum in the same old crystalline rocks as the metal ores: thinks India's coal lies in the ancient Dharwar rocks, or its petroleum in the Peninsula's crystalline rocks.",
      remediation: "Metal ores lie in the Peninsula's old crystalline rocks, such as the Dharwar. Coal lies in younger Gondwana sedimentary rocks, and petroleum in still younger Tertiary sedimentary rocks.",
      fallback: { kind: "ext", topic: "rocks and geological time (Earth's Structure and Landforms)" },
    },
    {
      id: "C02-M6",
      mistake: "Mixes up Gondwana and Tertiary coal: thinks the north-east's coal is Gondwana coal, or that the Damodar valley's coal at Raniganj or Jharia is Tertiary.",
      remediation: "Gondwana coal, the older and larger kind, lies in the Damodar, Son, Mahanadi and Godavari valleys. Tertiary coal is younger and occurs in the north-east and at Kalakot in Jammu and Kashmir.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M7",
      mistake: "Mixes up the grades of coal: thinks Neyveli's lignite is a high-grade coking coal.",
      remediation: "Lignite, mined mainly at Neyveli, is a low-grade brown coal, soft and moist. Coking coal is high-grade bituminous coal, as at Jharia, and makes coke for blast furnaces.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M8",
      mistake: "Puts an oil field in the wrong state: thinks Ankleshwar and Kosamba are in Assam, or Digboi and Naharkatiya in Gujarat.",
      remediation: "Ankleshwar, Kalol, Mehsana and Kosamba are oil fields of Gujarat. Digboi, Naharkatiya and Moran are in upper Assam, India's oldest oil-producing state.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M9",
      mistake: "Swaps the uses of minerals: thinks mica goes mainly into steel, or that manganese is used for electrical insulation.",
      remediation: "Manganese goes mainly into steel. Mica, which does not carry electricity, is used in electrical and electronic goods; limestone makes cement; bauxite gives aluminium.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M10",
      mistake: "Thinks India's minerals lie mainly in the north: its coal under the northern plains, or its iron ores in the Himalaya.",
      remediation: "Most of India's metal ores lie in the old rocks of the Peninsular plateau, and most of its coal in the Peninsula's river valleys. The northern plains, built of river silt, have almost no economic minerals.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-economy-resources-and-transport/2019 Sep 93a7b8af" },
      stem: t`Which one of the following statements about kinds of minerals is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "kinds" } },
      options: [
        { key: "A", text: t`Bauxite is a non-metallic mineral, not a ferrous one.`, correct: false, misconceptionId: "C02-M2", value: "bauxite_nonmetallic" },
        { key: "B", text: t`Copper, a metal like iron, is a ferrous mineral.`, correct: false, misconceptionId: "C02-M1", value: "copper_ferrous" },
        { key: "C", text: t`Manganese, used to make steel, is a ferrous mineral.`, correct: true, value: "manganese_ferrous" },
        { key: "D", text: t`Mica is used mainly in the iron and steel industry.`, correct: false, misconceptionId: "C02-M9", value: "mica_steel" },
      ],
      solution: {
        steps: [
          t`Ferrous minerals contain iron or are used with it to make steel; manganese goes mainly into steel, so it is ferrous.`,
          t`Copper gives a metal other than iron, so it is non-ferrous; bauxite gives aluminium, so it is metallic.`,
          t`Mica gives no metal and does not carry electricity: it is used in electrical goods, not in steel.`,
        ],
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-economy-resources-and-transport/2017 Sep 288ecdc2" },
      stem: t`Which one of the following statements about iron ore is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "iron" } },
      options: [
        { key: "A", text: t`Magnetite, with up to about 70% iron, is a magnetic ore.`, correct: true, value: "magnetite_magnetic" },
        { key: "B", text: t`Haematite, a reddish ore, is richer in iron than magnetite.`, correct: false, misconceptionId: "C02-M3", value: "haematite_richer" },
        { key: "C", text: t`Bailadila, in Chhattisgarh, is mined for copper, not haematite.`, correct: false, misconceptionId: "C02-M4", value: "bailadila_copper" },
        { key: "D", text: t`Most of India's magnetite lies in the Himalayan ranges.`, correct: false, misconceptionId: "C02-M10", value: "magnetite_himalaya" },
      ],
      solution: {
        steps: [
          t`Magnetite, the black ore, has up to about 70% iron and is magnetic; haematite has less iron.`,
          t`The Bailadila range, in Chhattisgarh, is known for very high-grade haematite.`,
          t`India's iron ores lie in the old rocks of the Peninsular plateau, not in the Himalaya.`,
        ],
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-economy-resources-and-transport/2023 Sep 733165ea" },
      stem: t`Which one of the following pairs of a mine or field and its mineral is correctly matched?`,
      verify: { kind: "value", inputs: {}, params: { q: "sites" } },
      options: [
        { key: "A", text: t`Kudremukh : bauxite`, correct: false, misconceptionId: "C02-M4", value: "kudremukh_bauxite" },
        { key: "B", text: t`Khetri : copper`, correct: true, value: "khetri_copper" },
        { key: "C", text: t`Raniganj : Tertiary coal`, correct: false, misconceptionId: "C02-M6", value: "raniganj_tertiary" },
        { key: "D", text: t`Neyveli : coking coal`, correct: false, misconceptionId: "C02-M7", value: "neyveli_coking" },
      ],
      solution: {
        steps: [
          t`Khetri, in Rajasthan, is a copper mine; Kudremukh, in Karnataka, is known for iron ore.`,
          t`Raniganj, in the Damodar valley, is a Gondwana coalfield; Tertiary coal is found in the north-east.`,
          t`Neyveli is known for lignite, a low-grade brown coal, not coking coal.`,
        ],
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-economy-resources-and-transport/practice ae0cfcf0" },
      stem: t`Which one of the following statements about India's coal is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "coal" } },
      options: [
        { key: "A", text: t`Most of it lies in the ancient Dharwar rocks, with the iron ore.`, correct: false, misconceptionId: "C02-M5", value: "coal_dharwar" },
        { key: "B", text: t`The coal of Meghalaya and Assam is as old as Jharia's.`, correct: false, misconceptionId: "C02-M6", value: "meghalaya_gondwana" },
        { key: "C", text: t`Most of it lies under the thick river silt of the northern plains.`, correct: false, misconceptionId: "C02-M10", value: "coal_plains" },
        { key: "D", text: t`Most of it lies in Gondwana rocks, in valleys such as the Damodar.`, correct: true, value: "gondwana_valleys" },
      ],
      solution: {
        steps: [
          t`Most of India's coal lies in Gondwana rocks, in the Damodar, Son, Mahanadi and Godavari valleys.`,
          t`The Dharwar rocks are far older and hold metal ores, not coal; the northern plains have almost no minerals.`,
          t`Meghalaya's and Assam's coal is younger Tertiary coal.`,
        ],
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-economy-resources-and-transport/2025 Apr ea3447ee" },
      stem: t`Which one of the following statements about India's oil fields is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "oil" } },
      options: [
        { key: "A", text: t`Ankleshwar and Kosamba are oil fields of upper Assam.`, correct: false, misconceptionId: "C02-M8", value: "ankleshwar_assam" },
        { key: "B", text: t`Most oil lies in the old crystalline rocks of the Peninsula.`, correct: false, misconceptionId: "C02-M5", value: "oil_crystalline" },
        { key: "C", text: t`Mumbai High is an oil field under the Arabian Sea, off Mumbai.`, correct: true, value: "mumbai_high_offshore" },
        { key: "D", text: t`Lakwa, in Assam, is a copper mine, not an oil field.`, correct: false, misconceptionId: "C02-M4", value: "lakwa_copper" },
      ],
      solution: {
        steps: [
          t`Mumbai High is an offshore field in the Arabian Sea, about 160 km off Mumbai.`,
          t`Ankleshwar and Kosamba are in Gujarat; Lakwa, like Digboi, is an oil field of Assam.`,
          t`Petroleum lies in young Tertiary sedimentary rocks, not in the Peninsula's old crystalline rocks.`,
        ],
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-economy-resources-and-transport/practice 25092970" },
      stem: t`Which one of the following pairs of a mineral and its main use is correctly matched?`,
      verify: { kind: "value", inputs: {}, params: { q: "uses" } },
      options: [
        { key: "A", text: t`Limestone : cement`, correct: true, value: "limestone_cement" },
        { key: "B", text: t`Bauxite : steel, like iron ore`, correct: false, misconceptionId: "C02-M1", value: "bauxite_steel" },
        { key: "C", text: t`Mica : drawn out into electric wires`, correct: false, misconceptionId: "C02-M2", value: "mica_wires" },
        { key: "D", text: t`Manganese : electrical insulation`, correct: false, misconceptionId: "C02-M9", value: "manganese_insulation" },
      ],
      solution: {
        steps: [
          t`Limestone is the basic raw material of cement.`,
          t`Bauxite is the ore of aluminium, a non-ferrous metal; manganese goes into steel.`,
          t`Mica is no metal: it does not carry electricity, so it insulates in electrical goods.`,
        ],
      },
    },
  ],
};
