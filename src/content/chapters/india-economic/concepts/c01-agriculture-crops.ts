import { geo, indiaFigure } from "../../../../figures/maps/india.ts";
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
const note = (lon: number, lat: number, label: string, labelAt: At, step?: number, tone: Tone = "accent"): FigureElement => ({
  kind: "label",
  at: geo(lon, lat),
  label,
  labelAt,
  tone,
  ...(step && { step }),
});

// Sources: NCERT Class 10 "Contemporary India II" ch. 4 (Agriculture) and Class 12 "India: People and Economy" ch. 3
// (Land Resources and Agriculture): the nine land-use categories of the land revenue records, seasons, crops' climate and soil, farming types, the Green Revolution.
// Coordinates (decimal degrees, looked up): Jorhat 94.22E 26.75N (Assam tea), Ooty 76.70E 11.41N (Nilgiris tea),
// Chikkamagaluru 75.77E 13.32N (coffee; the Baba Budan hills), Kottayam 76.52E 9.59N (rubber), Krishnanagar (Nadia)
// 88.50E 23.40N, Purnia 87.47E 25.78N and Nagaon 92.68E 26.35N (jute), Rajkot 70.80E 22.30N (Saurashtra) and Yavatmal 78.12E 20.39N
// (Vidarbha) (cotton on black soil), Ludhiana 75.85E 30.90N, Karnal 76.99E 29.69N, Meerut 77.71E 28.98N.
// Coffee: Karnataka grew about 70% of India's coffee in 2023-24 (Ministry of Commerce, Lok Sabha reply 11 March 2025:
// 2,54,575 t of 3,60,500 t). A share that changes, so it is not a key.

/** Crop calendar, June to June: one unit a month, June = 0. */
const M = (month: number) => month; // months after 1 June
const ROW = { kharif: 3.6, rabi: 2.6, zaid: 1.6 };
const AXIS = 0.9;
const MONTHS: [string, number][] = [["Jun", 0.5], ["Aug", 2.5], ["Oct", 4.5], ["Dec", 6.5], ["Feb", 8.5], ["Apr", 10.5], ["Jun", 12.5]];
const band = (from: number, to: number, y: number, label: string, step: number, tone: Tone): FigureElement => ({
  kind: "box",
  at: [(from + to) / 2, y],
  w: to - from,
  h: 0.7,
  label,
  tone,
  step,
});
const rowName = (y: number, label: string, step: number): FigureElement => ({ kind: "label", at: [-0.25, y], label, labelAt: "w", step });

/** NCERT Class 10 and 12: kharif with the monsoon, rabi through the winter, zaid in the short summer between them. */
const calendarFigure: Figure = {
  alt: "A crop calendar from June to the next June. A muted bar marks the south-west monsoon from June to September. The kharif band, rice and cotton, runs from June to October; the rabi band, wheat and mustard, from mid-October to mid-April; the zaid band, melons, from April to mid-June",
  axes: "none",
  view: { x: [-2.6, 13.2], y: [0, 5.5] },
  elements: [
    { kind: "segment", from: [0, AXIS], to: [13, AXIS], tone: "muted", step: 1 },
    ...MONTHS.map(([m, x]): FigureElement => ({ kind: "label", at: [x, AXIS], label: m, labelAt: "s", tone: "muted", step: 1 })),
    { kind: "segment", from: [M(0), 4.5], to: [M(4), 4.5], tone: "muted", step: 2 },
    { kind: "label", at: [2, 4.5], label: "south-west monsoon", labelAt: "n", tone: "muted", step: 2 },
    rowName(ROW.kharif, "Kharif", 2),
    band(M(0), M(5), ROW.kharif, "rice, cotton", 2, "good"),
    rowName(ROW.rabi, "Rabi", 4),
    band(M(4.5), M(10.7), ROW.rabi, "wheat, mustard", 4, "accent"),
    rowName(ROW.zaid, "Zaid", 6),
    band(M(10), M(12.5), ROW.zaid, "melons", 6, "bad"),
  ],
};

/** NCERT Class 10: cotton on the black soil of the Deccan, jute in the delta and flood plains of the east. */
const fibreMap: Figure = indiaFigure(
  "A map of central and eastern India: cotton marked on black soil at Rajkot in Saurashtra and at Yavatmal in Vidarbha on the Deccan plateau; jute marked at Krishnanagar in the delta of West Bengal, at Purnia in Bihar and at Nagaon in the Brahmaputra valley of Assam",
  [
    note(77.0, 18.3, "Deccan plateau", "n", 2, "muted"),
    place(70.8, 22.3, "Cotton", "n", 2, "good"),
    place(78.12, 20.39, "Cotton", "n", 2, "good"),
    place(88.5, 23.4, "Jute", "n", 4),
    place(87.47, 25.78, "Jute", "w", 4),
    place(92.68, 26.35, "Jute", "s", 4),
    note(87.6, 17.0, "Bay of Bengal", "n", 4, "muted"),
  ],
  { lon: [68, 95], lat: [15, 29] },
);

/** NCERT Class 10: where tea, coffee and rubber are grown. */
const plantationMap: Figure = indiaFigure(
  "A map of India marking plantation crops: tea at Jorhat in Assam and at Ooty in the Nilgiris; coffee at Chikkamagaluru in the hills of Karnataka; rubber at Kottayam in Kerala",
  [
    place(94.22, 26.75, "Tea", "w", 4, "good"),
    place(76.7, 11.41, "Tea", "e", 4, "good"),
    place(75.77, 13.32, "Coffee", "e", 5),
    place(76.52, 9.59, "Rubber", "e", 6, "bad"),
  ],
);

/** NCERT Class 12: the Green Revolution's first gains, wheat on the irrigated plains of the north-west. */
const greenMap: Figure = indiaFigure(
  "A map of north-western India: Punjab, Haryana and western Uttar Pradesh named, with Ludhiana, Karnal and Meerut marked, where the Green Revolution first raised wheat yields",
  [
    note(74.9, 31.3, "Punjab", "n", 4, "good"),
    note(76.2, 29.1, "Haryana", "n", 4, "good"),
    note(79.6, 27.4, "Uttar Pradesh", "n", 4, "good"),
    place(75.85, 30.9, "Ludhiana", "e", 4),
    place(76.99, 29.69, "Karnal", "e", 4),
    place(77.71, 28.98, "Meerut", "e", 4),
  ],
  { lon: [72.5, 81.5], lat: [26.5, 32.8] },
);

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`On one irrigated field in Punjab, a farmer harvests rice in autumn and wheat in spring. How does one field give two harvests a year, and why that pair of crops?`,
    reveal: t`Rice is a kharif crop: it is sown with the monsoon in June–July and needs heat and water. Wheat is a rabi crop: it is sown in the cool winter after the rice comes off, and ripens in the spring sunshine.`,
  },
  explanation: {
    intuition: [
      t`India's farm year has two main **cropping seasons**, set by the monsoon: kharif and rabi.`,
      t`**Kharif** crops, such as rice and cotton, are sown when the monsoon rains arrive in June–July.`,
      t`**Rabi** crops, such as wheat and mustard, are sown in the cool, dry winter and harvested in spring.`,
      t`A short summer season, **zaid**, fits between them for melons, cucumbers, vegetables and fodder.`,
      t`Each crop grows best in its own climate and soil: cotton on black soil, jute on flood plains, tea in rainy, frost-free lands.`,
      t`Since the mid-1960s, better seeds, fertiliser and irrigation, the **Green Revolution**, have raised how much each field yields.`,
    ],
    formal: [
      {
        title: "Land-use categories",
        points: [
          t`India's land revenue records sort all land into nine **land-use categories**.`,
          t`Not farmed: forests, land put to non-agricultural uses (settlements, roads, industries), and **barren and wasteland** that cannot be farmed with present technology.`,
          t`Not sown with field crops: permanent pastures and grazing land, and land under miscellaneous tree crops such as orchards.`,
          t`**Current fallow** is left uncultivated for one agricultural year or less; **fallow other than current fallow**, for more than a year but less than five.`,
          t`**Culturable waste land** is left uncultivated for more than five years; it can be farmed again once it is reclaimed.`,
          t`The **net sown area** is the land sown and harvested in a year; the **gross cropped area** counts land again each time it is sown.`,
        ],
      },
      {
        title: "Three cropping seasons",
        points: [
          t`A **cropping season** is the part of the year in which a crop is sown, grown and harvested.`,
          t`**Kharif** crops are sown with the onset of the south-west monsoon and harvested in September–October.`,
          t`Kharif crops include rice, maize, jowar, bajra, tur (arhar), moong, urad, cotton, jute, groundnut and soyabean.`,
          t`**Rabi** crops are sown in winter, from October to December, and harvested from about April to June.`,
          t`Rabi crops include wheat, barley, peas, gram and mustard; winter rain from western disturbances helps them.`,
          t`**Zaid** is the short summer season between the rabi harvest and the kharif sowing: watermelon, muskmelon, cucumber, vegetables and fodder.`,
        ],
        figure: calendarFigure,
      },
      {
        title: "Rice and wheat",
        points: [
          t`**Rice**, the staple food of most Indians, is a kharif crop needing high temperature, above 25°C, and high humidity.`,
          t`It needs more than 100 cm of rain a year; where rain is less, as in Punjab and Haryana, canals and tube wells water it.`,
          t`It grows on the plains of north and north-east India, along the coasts and in the deltas.`,
          t`In Assam, West Bengal and Odisha, three crops of paddy are grown in a year: **aus**, **aman** and **boro**.`,
          t`**Wheat**, the second most important cereal, is a rabi crop: it needs a cool growing season and bright sunshine as it ripens.`,
          t`It needs 50 to 75 cm of rain spread over its season; its two main zones are the Ganga–Satluj plains and the Deccan's black-soil region.`,
        ],
      },
      {
        title: "Millets, maize and pulses",
        points: [
          t`**Millets** (jowar, bajra and ragi) are hardy coarse grains, rich in nutrients, that grow with little water.`,
          t`**Jowar** is mostly rain-fed; it is grown as a kharif crop, and in Maharashtra and Karnataka as a rabi crop too.`,
          t`**Bajra** grows well on sandy and shallow black soils, in the dry lands of Rajasthan, Gujarat and Maharashtra.`,
          t`**Ragi**, a crop of dry regions rich in iron and calcium, grows on red and shallow black soils, mainly in Karnataka and Tamil Nadu.`,
          t`**Maize**, eaten as food and fed as fodder, is a kharif crop needing 21°C to 27°C; it grows well in old alluvial soil.`,
          t`**Pulses** (tur, urad, moong, masur, peas, gram) need little moisture; most fix nitrogen from the air, so they restore the soil in rotation.`,
        ],
      },
      {
        title: "Sugarcane and oilseeds",
        points: [
          t`**Sugarcane**, a tropical and subtropical crop, needs a hot, humid climate (21°C to 27°C) and 75 to 100 cm of rain, or irrigation.`,
          t`It grows on many soils, takes almost a year to grow, and gives sugar, gur, khandsari and molasses.`,
          t`**Oilseeds** include groundnut, mustard, sesamum (til), soyabean, castor, linseed and sunflower.`,
          t`Groundnut is a kharif crop; mustard and linseed are rabi crops; sesamum is kharif in the north and rabi in the south.`,
        ],
      },
      {
        title: "Fibre crops",
        points: [
          t`India's main fibres are cotton, jute, hemp and natural silk; silk comes from rearing silkworms, called **sericulture**.`,
          t`**Cotton** is a kharif crop taking 6 to 8 months; it grows well on the drier black soils of the Deccan plateau.`,
          t`It needs high temperature, light rain or irrigation, 210 frost-free days and bright sunshine.`,
          t`**Jute**, the **golden fibre**, grows on the flood plains of West Bengal, Bihar and Assam, where floods renew the soil each year.`,
          t`It needs high temperature as it grows, and is made into gunny bags, mats, ropes, yarn and carpets.`,
        ],
        figure: fibreMap,
      },
      {
        title: "Plantation crops",
        points: [
          t`A **plantation** is a large estate growing one crop for sale, with much labour and capital: tea, coffee, rubber, sugarcane, banana.`,
          t`**Tea** needs a warm, moist, frost-free climate all year, with frequent showers that keep new leaves growing.`,
          t`It grows on deep, well-drained soil rich in humus, where water does not stand; the soil is acidic, not rich in lime.`,
          t`Tea grows mainly in Assam, the Darjeeling and Jalpaiguri districts of West Bengal, Tamil Nadu and Kerala.`,
          t`**Coffee** needs warm, moist weather and a dry spell as its berries ripen; it grows in shade on hills in Karnataka, Kerala and Tamil Nadu.`,
          t`**Rubber**, an equatorial crop, needs over 200 cm of rain and above 25°C; it grows mainly in Kerala, Tamil Nadu and Karnataka.`,
        ],
        figure: plantationMap,
      },
      {
        title: "Subsistence farming",
        points: [
          t`**Subsistence farming** grows food mainly for the farmer's own family; **commercial farming** grows crops to sell.`,
          t`**Primitive subsistence** farming uses simple tools such as the hoe, the dao and digging sticks, family labour and the soil's natural fertility.`,
          t`**Shifting cultivation** (slash and burn): farmers clear and burn a forest patch, crop it for a few years, then move on.`,
          t`The ash of the burnt plants enriches the soil; when its fertility runs down, the plot is left to grow back.`,
          t`In the north-eastern hills it is called **jhum**; it is **podu** in Andhra Pradesh and **kumari** in the Western Ghats.`,
          t`**Intensive subsistence** farming works small plots hard, with much labour, fertiliser and irrigation, where many people share little land.`,
        ],
      },
      {
        title: "Commercial and plantation farming",
        points: [
          t`**Commercial farming** uses high doses of modern inputs: high-yielding seeds, fertilisers, insecticides and pesticides.`,
          t`How commercial a crop is varies: rice is a commercial crop in Punjab and Haryana, but largely a subsistence crop in Odisha.`,
          t`**Plantation farming** is commercial farming of one crop on a large estate, sold to processing factories and markets.`,
          t`Most Indian farms are small, and food grains cover more than half of the cropped area; cash crops cover much less.`,
        ],
      },
      {
        title: "The Green Revolution",
        points: [
          t`In the early 1960s, India was short of food grains and imported them.`,
          t`From the mid-1960s, **high-yielding variety** (HYV) seeds of wheat and rice spread, with chemical fertilisers, pesticides and irrigation.`,
          t`This package raised the **yield** (the crop from each hectare); the net sown area grew little.`,
          t`Its first and biggest gains were in wheat, in irrigated Punjab, Haryana and western Uttar Pradesh.`,
          t`Rain-fed dry lands, and much of eastern India, gained far less at first.`,
          t`It made India self-sufficient in food grains, though heavy use of water and fertiliser has worn soils and groundwater in places.`,
        ],
        figure: greenMap,
      },
      {
        title: "Revolutions by colour",
        points: [
          t`Later drives to raise other farm output were named after colours, like the Green Revolution in food grains.`,
          t`**White Revolution**: milk; **Operation Flood**, begun in 1970 by the National Dairy Development Board, linked dairy co-operatives.`,
          t`**Blue Revolution**: fish, from fisheries in the sea and in inland waters.`,
          t`**Yellow Revolution**: oilseeds, raised by a technology mission begun in 1986.`,
          t`Lists of other colours differ from book to book.`,
        ],
      },
    ],
    worked: {
      prompt: t`A farmer in western Uttar Pradesh, with a tube well, wants three harvests from one field in a year: maize, gram and cucumbers. Starting in June, in which season does each go?`,
      steps: [
        t`Maize is a kharif crop needing 21°C to 27°C: it goes in with the monsoon in June–July and comes off in autumn.`,
        t`Gram is a pulse sown in the cool winter: it is a rabi crop, sown in October–November and harvested in spring.`,
        t`Cucumbers need the summer warmth after the rabi harvest: they are a zaid crop, from about April to June.`,
        t`The tube well waters the zaid crop, since the summer is dry until the monsoon returns.`,
      ],
      answer: t`Maize in kharif (June to autumn), gram in rabi (winter to spring), cucumbers in zaid (the summer before the next monsoon).`,
    },
    visualSpec: t`A year-long crop calendar where the student drags crop cards (rice, wheat, mustard, cotton, watermelon) into the kharif, rabi or zaid band, then onto a map of India where each card snaps only onto the soils and climates that suit it.`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Swaps the kharif and rabi seasons: thinks rice or cotton is sown in winter as a rabi crop, or wheat and mustard with the monsoon.",
      remediation: "Kharif crops (rice, maize, cotton, jute, groundnut) are sown with the June–July monsoon. Rabi crops (wheat, barley, gram, mustard) are sown in winter, from October to December, and harvested in spring.",
      fallback: { kind: "ext", topic: "the south-west monsoon and India's seasons (India: Climate and Monsoon)" },
    },
    {
      id: "C01-M2",
      mistake: "Misplaces the zaid season: thinks summer crops such as watermelon and cucumber are rabi (winter) crops.",
      remediation: "Zaid is the short summer season between the rabi harvest and the kharif sowing. Watermelon, muskmelon, cucumber, vegetables and fodder grow in it; rabi crops grow through the winter.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M3",
      mistake: "Sets a crop's season by how little water it needs: thinks hardy millets such as bajra or ragi are rabi crops of the dry, cool winter.",
      remediation: "A season is set by temperature as well as rain. Bajra and ragi need warmth and are mostly sown with the monsoon as kharif crops (in the south ragi is also grown in rabi); rabi crops such as wheat and barley need a cool winter.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M4",
      mistake: "Gives tea and coffee the needs of a field crop in the open: thinks tea wants soil rich in lime, or coffee strong sunshine and temperatures above 35°C.",
      remediation: "Tea needs a warm, moist, frost-free climate all year and acidic soil, not lime. Coffee is grown in shade on hill slopes: strong sun and great heat harm it, and it needs a dry spell only as its berries ripen.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M5",
      mistake: "Puts a crop or a way of farming on another's land: cotton or tea on the wrong soil, ragi in the Thar desert, or jhum on the irrigated plains of Punjab.",
      remediation: "Cotton grows on the drier black soils of the Deccan, jute on the flood plains of the east, tea in rainy Assam, North Bengal and the southern hills, ragi on red soils in Karnataka and Tamil Nadu. Jhum is practised in the forested north-eastern hills.",
      fallback: { kind: "ext", topic: "India's soils (India: Soils)" },
    },
    {
      id: "C01-M6",
      mistake: "Mixes up the fallow classes' year limits: thinks land rested for several years still counts as current fallow.",
      remediation: "Current fallow is left uncultivated for one agricultural year or less. More than a year but less than five is fallow other than current fallow; more than five is culturable waste land.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M7",
      mistake: "Thinks shifting cultivation keeps one plot year after year, its fertility kept up with fertiliser, like intensive farming.",
      remediation: "In shifting cultivation (jhum), farmers clear and burn a forest patch, crop it for a few years on the ash and the soil's natural fertility, then move to a fresh patch.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M8",
      mistake: "Mixes up subsistence, commercial and plantation farming: thinks plantation crops are grown for the household, jhum grows cash crops for sale, field crops such as ragi are plantation crops, or most Indian farmland grows cash crops.",
      remediation: "Subsistence farming feeds the farmer's family; commercial farming grows for sale; a plantation is a large estate of one crop for sale, such as tea, coffee or rubber. Food grains cover more than half of India's cropped area.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M9",
      mistake: "Thinks much new land has been ploughed since the 1960s: that the net sown area grew greatly, and that this is how the Green Revolution raised output.",
      remediation: "India's net sown area grew little; the Green Revolution raised the yield of each hectare with high-yielding seeds, chemical fertilisers, pesticides and irrigation.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M10",
      mistake: "Thinks the Green Revolution began with rice on the rain-fed farms of eastern India.",
      remediation: "Its first big gains were in wheat, on the irrigated plains of Punjab, Haryana and western Uttar Pradesh. Rain-fed lands and much of eastern India gained far less at first.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-economy-resources-and-transport/2019 Sep 7125ad5c" },
      stem: t`Which one of the following is a rabi crop in the northern states of India?`,
      verify: { kind: "value", inputs: {}, params: { q: "rabi" } },
      options: [
        { key: "A", text: t`Rice`, correct: false, misconceptionId: "C01-M1", value: "rice" },
        { key: "B", text: t`Bajra`, correct: false, misconceptionId: "C01-M3", value: "bajra" },
        { key: "C", text: t`Barley`, correct: true, value: "barley" },
        { key: "D", text: t`Watermelon`, correct: false, misconceptionId: "C01-M2", value: "watermelon" },
      ],
      solution: {
        steps: [
          t`Barley, like wheat, gram and mustard, is sown in winter and harvested in spring: a rabi crop.`,
          t`Rice and bajra are sown with the monsoon as kharif crops.`,
          t`Watermelon grows in the short summer season, zaid.`,
        ],
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-economy-resources-and-transport/2018 Apr 85157290" },
      stem: t`Which one of the following statements about tea and coffee in India is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "plantation" } },
      options: [
        { key: "A", text: t`Tea needs a warm, moist, frost-free climate all year.`, correct: true, value: "tea_frost_free" },
        { key: "B", text: t`Coffee needs strong sunshine and temperatures above 35°C.`, correct: false, misconceptionId: "C01-M4", value: "coffee_strong_sun" },
        { key: "C", text: t`Tea needs the black soil of the Deccan plateau.`, correct: false, misconceptionId: "C01-M5", value: "tea_deccan" },
        { key: "D", text: t`Tea is grown mostly for the grower's own household, not for sale.`, correct: false, misconceptionId: "C01-M8", value: "tea_own_use" },
      ],
      solution: {
        steps: [
          t`Tea needs a warm, moist, frost-free climate all year, on well-drained, acidic soils in Assam, West Bengal and the south.`,
          t`Coffee is grown in shade; strong sun and great heat harm it.`,
          t`Both are plantation crops, grown for sale; black soil suits cotton.`,
        ],
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-economy-resources-and-transport/2025 Sep 3dc89735" },
      stem: t`Which one of the following statements about ragi is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "ragi" } },
      options: [
        { key: "A", text: t`Ragi is grown mainly in the Thar desert of western Rajasthan.`, correct: false, misconceptionId: "C01-M5", value: "ragi_thar" },
        { key: "B", text: t`Ragi, like wheat, needs a cool winter to grow.`, correct: false, misconceptionId: "C01-M3", value: "ragi_cool_winter" },
        { key: "C", text: t`Ragi is a plantation crop grown on large estates.`, correct: false, misconceptionId: "C01-M8", value: "ragi_plantation" },
        { key: "D", text: t`Ragi, a crop of dry regions, grows well on red soils.`, correct: true, value: "ragi_dry_red" },
      ],
      solution: {
        steps: [
          t`Ragi is a hardy millet of dry regions; it grows on red and shallow black soils, mainly in Karnataka and Tamil Nadu.`,
          t`It needs warmth and little water, and is mostly sown with the monsoon; it is bajra that suits the sandy soils of Rajasthan.`,
          t`It is a field crop, not a plantation crop.`,
        ],
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-economy-resources-and-transport/2024 Sep 717ce702" },
      stem: t`Which one of the following statements about land use in India is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "landuse" } },
      options: [
        { key: "A", text: t`A field rested for three years still counts as current fallow.`, correct: false, misconceptionId: "C01-M6", value: "three_years_current" },
        { key: "B", text: t`Land left uncultivated for over five years is culturable waste land.`, correct: true, value: "culturable_waste_five" },
        { key: "C", text: t`India's net sown area has grown greatly since the mid-1960s.`, correct: false, misconceptionId: "C01-M9", value: "nsa_grew" },
        { key: "D", text: t`Most of India's cropped area is under plantation crops.`, correct: false, misconceptionId: "C01-M8", value: "plantation_most" },
      ],
      solution: {
        steps: [
          t`Land left uncultivated for more than five years is culturable waste land; it can be farmed again once reclaimed.`,
          t`Current fallow is one agricultural year or less; three years is fallow other than current fallow.`,
          t`The net sown area has grown little since the 1960s, and food grains, not plantation crops, cover most of the cropped area.`,
        ],
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-economy-resources-and-transport/2026 Sep b1ad4125" },
      stem: t`Which one of the following statements about shifting (slash-and-burn) cultivation in India is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "jhum" } },
      options: [
        { key: "A", text: t`The farmer keeps one plot year after year, adding fertiliser.`, correct: false, misconceptionId: "C01-M7", value: "jhum_one_plot" },
        { key: "B", text: t`It is commercial farming that grows cash crops for sale.`, correct: false, misconceptionId: "C01-M8", value: "jhum_cash" },
        { key: "C", text: t`It is practised mostly on the irrigated plains of Punjab.`, correct: false, misconceptionId: "C01-M5", value: "jhum_punjab" },
        { key: "D", text: t`Called jhum in the north-eastern hills, it is subsistence farming.`, correct: true, value: "jhum_subsistence" },
      ],
      solution: {
        steps: [
          t`Shifting cultivation is primitive subsistence farming; in the north-eastern hills it is called jhum.`,
          t`Farmers clear and burn a forest patch, crop it for a few years, and move on when its fertility runs down.`,
          t`It needs forest to clear, so it is a practice of the hills, not of the irrigated plains.`,
        ],
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-economy-resources-and-transport/practice b395877e" },
      stem: t`Which one of the following statements about the Green Revolution in India is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "green" } },
      options: [
        { key: "A", text: t`Its first big gains were in wheat, in Punjab, Haryana and western Uttar Pradesh.`, correct: true, value: "wheat_punjab" },
        { key: "B", text: t`It raised output mainly by bringing much new land under the plough.`, correct: false, misconceptionId: "C01-M9", value: "new_land" },
        { key: "C", text: t`It began with rice on the rain-fed farms of eastern India.`, correct: false, misconceptionId: "C01-M10", value: "rice_rainfed_east" },
        { key: "D", text: t`It made cash crops, not food grains, the main crops on Indian farms.`, correct: false, misconceptionId: "C01-M8", value: "cash_over_food" },
      ],
      solution: {
        steps: [
          t`From the mid-1960s, high-yielding seeds with fertiliser and irrigation raised wheat yields first, in Punjab, Haryana and western Uttar Pradesh.`,
          t`The net sown area grew little: output rose because each hectare yielded more.`,
          t`Rain-fed eastern India gained far less at first, and food grains still cover most of the cropped area.`,
        ],
      },
    },
  ],
};
