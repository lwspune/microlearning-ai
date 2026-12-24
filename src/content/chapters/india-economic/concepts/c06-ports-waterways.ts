import { geo, indiaFigure, river } from "../../../../figures/maps/india.ts";
import type { Concept, Figure, FigureElement, Pt } from "../../../types.ts";

const t = String.raw;

type Tone = FigureElement["tone"];
type At = FigureElement["labelAt"];
type River = Parameters<typeof river>[0];
const place = (lon: number, lat: number, label: string | undefined, labelAt: At, step?: number, tone?: Tone): FigureElement => ({
  kind: "point",
  at: geo(lon, lat),
  ...(label && { label, labelAt }),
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
/** Longitude back from a map point (geo() shortens it by cos 23°). */
const lonOf = (p: Pt) => p[0] / Math.cos((23 * Math.PI) / 180);
/** One stretch of a river's real course (Natural Earth, via river()): stretch `i`, its points kept while `keep` holds. */
function stretch(name: River, i: number, keep: (lon: number, lat: number) => boolean): Pt[] {
  const el = river(name)[i];
  if (el.kind !== "curve") throw new Error(`${name} stretch ${i} is not a curve`);
  const out: Pt[] = [];
  for (const p of el.points) {
    if (keep(lonOf(p), p[1])) out.push(p);
    else if (out.length) break;
  }
  return out;
}
const waterway = (points: Pt[], step: number): FigureElement => ({ kind: "curve", points, tone: "good", step });

// The major ports in use, as of December 2026 (Ministry of Ports, Shipping and Waterways): Deendayal (Kandla), Mumbai,
// JNPA (Nhava Sheva), Mormugao, New Mangalore, Cochin, V.O. Chidambaranar (Tuticorin), Chennai, Kamarajar (Ennore),
// Visakhapatnam, Paradip, Syama Prasad Mookerjee (Kolkata, with its Haldia dock complex). Vadhavan (Maharashtra,
// approved by the Union Cabinet in 2024) and Galathea Bay (Great Nicobar, notified 2024) have been declared major ports but are still being
// built, so the lesson counts twelve working ones and names neither.
// Coordinates (decimal degrees, looked up): Deendayal (Kandla) 70.22E 23.03N, Mumbai port 72.84E 18.94N, JNPA 72.95E
// 18.95N, Mormugao 73.79E 15.41N, New Mangalore (Panambur) 74.81E 12.92N, Cochin (Willingdon Island) 76.26E 9.97N,
// V.O. Chidambaranar (Tuticorin) 78.19E 8.76N, Chennai 80.30E 13.10N, Kamarajar (Ennore) 80.33E 13.25N, Visakhapatnam
// 83.28E 17.69N, Paradip 86.67E 20.26N, Kolkata (Kidderpore docks) 88.32E 22.54N, Haldia 88.06E 22.03N.
// Mumbai and JNPA lie 0.1 degree apart, too close for two dots: one dot carries both names. Chennai and Kamarajar
// (0.15 degree apart) get a dot each, labelled above and below.
// Waterways: Prayagraj 81.85E 25.43N, Varanasi (on the Ganga) 83.01E 25.32N, Haldia 88.06E 22.03N, Sadiya 95.67E 27.83N,
// Jorhat 94.22E 26.75N (just south of the Brahmaputra; the NW-2 label hangs below it), Dhubri 89.98E 26.02N; the West Coast Canal through Kottapuram 76.20E
// 10.19N, Kochi 76.26E 9.96N, Alappuzha 76.33E 9.50N, Kayamkulam 76.50E 9.17N, Kollam 76.60E 8.88N.
// NW-1 follows Natural Earth's Ganga from Prayagraj to Farakka (87.93E), the Bhagirathi stretch and the Hooghly
// stretch, which ends just north of Haldia: the last step to Haldia is added. NW-2 follows the Brahmaputra's Assam
// stretch down to Dhubri.
const NW1: Pt[] = [
  ...stretch("Ganga", 0, (lon) => lon >= 81.85 && lon <= 87.93),
  ...stretch("Ganga", 1, () => true),
  ...stretch("Ganga", 10, () => true),
  geo(88.06, 22.03),
];
const NW2: Pt[] = [geo(95.67, 27.83), ...stretch("Brahmaputra", 2, (lon, lat) => lon >= 89.98 && lat < 27.9), geo(89.98, 26.02)];
const NW3: Pt[] = [geo(76.2, 10.19), geo(76.26, 9.96), geo(76.33, 9.5), geo(76.5, 9.17), geo(76.6, 8.88)];

/** NCERT Class 12 "India: People and Economy", ch. 10: the major ports of the west coast. */
const westMap: Figure = indiaFigure(
  "A map of western India marking the major ports of the west coast from north to south: Deendayal (Kandla) on the Gulf of Kachchh in Gujarat, Mumbai and JNPA (one dot for both), Mormugao in Goa, New Mangalore in Karnataka and Kochi in Kerala, all facing the Arabian Sea",
  [
    place(70.22, 23.03, "Deendayal", "ne", 1),
    place(72.84, 18.94, "Mumbai, JNPA", "w", 2),
    place(73.79, 15.41, "Mormugao", "w", 3),
    place(74.81, 12.92, "New Mangalore", "w", 4),
    place(76.26, 9.97, "Kochi", "w", 5),
    note(69.0, 16.8, "Arabian Sea", "n", 6, "muted"),
  ],
  { lon: [66.6, 78.6], lat: [7.6, 24.6] },
);

/** NCERT Class 12 "India: People and Economy", ch. 10: the major ports of the east coast. */
const eastMap: Figure = indiaFigure(
  "A map of eastern India marking the major ports of the east coast from south to north: V.O. Chidambaranar at Tuticorin, Chennai with Kamarajar just north of it, Visakhapatnam, Paradip in the Mahanadi delta, and Kolkata up the Hooghly with its Haldia docks downstream, all on the Bay of Bengal",
  [
    place(78.19, 8.76, "Tuticorin", "e", 1),
    place(80.3, 13.1, "Chennai", "se", 2),
    place(80.33, 13.25, "Kamarajar", "ne", 3),
    place(83.28, 17.69, "Visakhapatnam", "e", 4),
    place(86.67, 20.26, "Paradip", "e", 5),
    place(88.32, 22.54, "Kolkata", "n", 6),
    place(88.06, 22.03, "Haldia", "w", 6),
    note(85.6, 15.0, "Bay of Bengal", "n", 6, "muted"),
  ],
  { lon: [76.6, 90.4], lat: [7.6, 24.0] },
);

/** IWAI: national waterways 1, 2 and 3. */
const waterMap: Figure = indiaFigure(
  "A map of India with three national waterways: NW-1 along the Ganga, Bhagirathi and Hooghly from Prayagraj to Haldia; NW-2 along the Brahmaputra in Assam from Sadiya to Dhubri; and NW-3, the West Coast Canal in Kerala, from Kottapuram to Kollam",
  [
    waterway(NW1, 3),
    place(81.85, 25.43, "Prayagraj", "w", 3),
    place(88.06, 22.03, "Haldia", "s", 3),
    note(83.01, 25.32, "NW-1", "n", 3, "good"),
    waterway(NW2, 4),
    place(95.67, 27.83, "Sadiya", "n", 4),
    place(89.98, 26.02, "Dhubri", "n", 4),
    note(94.2, 26.8, "NW-2", "s", 4, "good"),
    waterway(NW3, 5),
    place(76.2, 10.19, "Kottapuram", "e", 5),
    place(76.6, 8.88, "Kollam", "w", 5),
    note(76.55, 9.1, "NW-3", "e", 5, "good"),
  ],
  { lon: [72, 97.6], lat: [7.0, 29.6] },
);

export const c06: Concept = {
  id: "C06",
  status: "approved",
  hook: {
    prompt: t`At Visakhapatnam, ships lie in a harbour almost ringed by land, reached only through a narrow channel cut through rock. Why build a port hidden from the open sea?`,
    reveal: t`Sheltered on almost every side, a **landlocked harbour** stays calm when storms whip up the Bay of Bengal. Visakhapatnam's is the deepest landlocked harbour in India.`,
  },
  explanation: {
    intuition: [
      t`A **port** is a place on a coast or a river where ships load and unload goods and passengers.`,
      t`A **harbour** is the sheltered water where ships lie safe from waves while they are at the port.`,
      t`Ships are the cheapest way to move heavy, bulky goods, such as coal, iron ore and oil, over long distances.`,
      t`India's twelve working **major ports** are run by the Union (central) government: six on each coast.`,
      t`Some harbours are made by nature; others had to be built, with walls out into the sea.`,
      t`Inland, **national waterways** carry goods by boat on rivers, canals and backwaters.`,
    ],
    formal: [
      {
        title: "Major and non-major ports",
        points: [
          t`As of 2026, India's coast has twelve working **major ports** and many smaller **non-major ports**.`,
          t`The major ports come under the Union government's **Ministry of Ports, Shipping and Waterways**.`,
          t`The non-major ports, often called minor ports, come under the state governments or their maritime boards.`,
          t`"Major" is a legal status, not a size: Mundra, a big private port in Gujarat, is a non-major port.`,
          t`Six of the twelve major ports lie on the west coast and six on the east coast.`,
          t`Haldia is not a major port of its own: it is a dock complex of the port at Kolkata.`,
        ],
      },
      {
        title: "Kinds of ports and harbours",
        points: [
          t`A **natural harbour** is sheltered by the shape of the coast itself, such as a deep bay or a river mouth.`,
          t`An **artificial harbour** is sheltered by **breakwaters**: walls built out into the sea to break the waves.`,
          t`A **riverine port** stands on a river, inland from the sea: Kolkata's port, on the Hooghly, is one.`,
          t`A **tidal port** stands where the tide rises and falls a lot, and big ships move with the high tide: Kandla is one.`,
          t`A **landlocked harbour** is almost ringed by land and joined to the sea by a narrow channel.`,
          t`The east coast is **emergent** (risen from the sea): its wide, shallow sea floor gives it fewer natural harbours.`,
        ],
      },
      {
        title: "Major ports of the west coast",
        points: [
          t`**Deendayal** (once Kandla), a tidal port on Gujarat's Gulf of Kachchh, was built after Partition to replace Karachi and ease Mumbai's load.`,
          t`**Mumbai** is a natural harbour; **JNPA**, at Nhava Sheva across the harbour, was built to relieve its load.`,
          t`**Mormugao**, in Goa, is a natural harbour at the entrance of the Zuari estuary, remodelled to export iron ore.`,
          t`**New Mangalore**, in Karnataka, was developed to export iron ore from the Kudremukh mines.`,
          t`**Kochi** (Cochin), called the Queen of the Arabian Sea, is a natural harbour at the mouth of the Vembanad lagoon.`,
          t`The west coast is **submerged**: the land sank, the sea drowned its river mouths, and deep natural harbours formed.`,
        ],
        figure: westMap,
      },
      {
        title: "Major ports of the east coast",
        points: [
          t`**V.O. Chidambaranar** port, at Tuticorin in Tamil Nadu, lies near the Peninsula's southern tip, on the Gulf of Mannar.`,
          t`**Chennai**, one of the oldest ports on the east coast, is an artificial harbour.`,
          t`**Kamarajar** (once Ennore), just north of Chennai, was built to relieve it; it was the first major port set up as a company.`,
          t`**Visakhapatnam**, in Andhra Pradesh, is a landlocked harbour joined to the sea by a channel cut through rock and sand.`,
          t`**Paradip**, in the Mahanadi delta in Odisha, has a deep harbour suited to very large ships.`,
          t`**Kolkata**'s port lies far up the Hooghly; the river brings silt, so docks were built downstream at **Haldia**.`,
        ],
        figure: eastMap,
      },
      {
        title: "Old and new names",
        points: [
          t`Kandla Port, in Gujarat, was renamed **Deendayal Port** in 2017.`,
          t`Ennore Port, in Tamil Nadu, is now **Kamarajar Port**.`,
          t`Tuticorin's port is now **V.O. Chidambaranar Port**, after a freedom fighter who founded a swadeshi shipping company.`,
          t`Kolkata's port is now **Syama Prasad Mookerjee Port**, with two parts: the Kolkata docks and the Haldia docks.`,
          t`The port at Nhava Sheva, near Mumbai, is the **Jawaharlal Nehru Port Authority** (JNPA).`,
          t`So Tamil Nadu has three major ports: Chennai, Kamarajar and V.O. Chidambaranar.`,
        ],
      },
      {
        title: "National waterways",
        points: [
          t`A **national waterway** (NW) is a stretch of river, canal or backwater that Parliament declares by law for shipping.`,
          t`The **Inland Waterways Authority of India** (IWAI), a Union body set up in 1986, develops and maintains them.`,
          t`**NW-1**, the longest, runs on the Ganga, Bhagirathi and Hooghly from Prayagraj to Haldia, about 1,620 km.`,
          t`**NW-2** runs on the Brahmaputra, in Assam, from Sadiya to Dhubri.`,
          t`**NW-3** is the **West Coast Canal** in Kerala, from Kottapuram to Kollam, with two side canals (the 2016 Act extended it north to Kozhikode).`,
          t`The National Waterways Act, 2016 raised the number of national waterways to 111.`,
        ],
        figure: waterMap,
      },
    ],
    worked: {
      prompt: t`A steel plant in Odisha wants to bring in coal on very large ships. Which nearby major port suits it, and why?`,
      steps: [
        t`Very large ships need deep water right up to the berths where they unload.`,
        t`Odisha's major port is Paradip, in the Mahanadi delta.`,
        t`Paradip has a deep harbour, suited to very large ships.`,
        t`Kolkata's port, farther north, lies up the silt-laden Hooghly, where the water is too shallow for the largest ships.`,
      ],
      answer: t`Paradip, in the Mahanadi delta in Odisha: its deep harbour can take very large ships, unlike the riverine port at Kolkata.`,
    },
    visualSpec: t`A map of India's coastline on which the student drops each major port onto its coast and then sorts it as natural, artificial, riverine, tidal or landlocked, before tracing the three national waterways along their rivers and canal.`,
  },
  misconceptions: [
    {
      id: "C06-M1",
      mistake: "Puts a port in the wrong state or on the wrong coast: Kamarajar in Andhra Pradesh, Mormugao in Odisha's Mahanadi delta, or Paradip on the west coast.",
      remediation: "Kamarajar lies just north of Chennai, in Tamil Nadu. Mormugao is in Goa, on the west coast; Paradip is in Odisha's Mahanadi delta, on the east coast.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M2",
      mistake: "Mixes up natural and artificial harbours: thinks Chennai and Kamarajar are natural harbours.",
      remediation: "Chennai and Kamarajar are artificial harbours, sheltered by breakwaters on the shallow east coast. Mumbai, Mormugao and Kochi are natural harbours; Visakhapatnam is a landlocked one.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M3",
      mistake: "Mixes up the ports' sites: calls Kandla a riverine port or Visakhapatnam a tidal one, or takes Kochi's lagoon mouth for Mormugao's Zuari estuary.",
      remediation: "Kandla is a tidal port on the Gulf of Kachchh; Kolkata is the riverine port, on the Hooghly; Visakhapatnam is a landlocked harbour. Kochi lies at the mouth of the Vembanad lagoon, Mormugao at the entrance of the Zuari estuary.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M4",
      mistake: "Mixes up the ports' old and new names: thinks Deendayal was once Paradip, or that Kolkata's port became V.O. Chidambaranar.",
      remediation: "Deendayal was Kandla, and Kamarajar was Ennore. V.O. Chidambaranar is Tuticorin's port; Kolkata's port is now Syama Prasad Mookerjee Port.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M5",
      mistake: "Mixes up why a port was built: gives Kolkata Kandla's job of replacing Karachi, or says Kamarajar was built to relieve Visakhapatnam.",
      remediation: "Kandla was built after Partition to replace Karachi and ease Mumbai's load. Kamarajar was built to relieve Chennai, and Haldia to relieve Kolkata, a port far older than Partition.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M6",
      mistake: "Thinks the states run water transport: that each national waterway is declared and run by the state it crosses.",
      remediation: "Parliament declares national waterways by law, and the Union's Inland Waterways Authority of India develops them. The states run only the non-major ports.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M7",
      mistake: "Mixes up the numbers of the first national waterways: calls the West Coast Canal NW-2, or puts NW-1 on the Brahmaputra.",
      remediation: "NW-1 is the Ganga–Bhagirathi–Hooghly from Prayagraj to Haldia, NW-2 the Brahmaputra from Sadiya to Dhubri, and NW-3 the West Coast Canal from Kottapuram to Kollam.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M8",
      mistake: "Thinks inland waterways are rivers only, so canals and backwaters cannot be waterways.",
      remediation: "Inland waterways include canals and backwaters as well as rivers: NW-3 is the West Coast Canal, through Kerala's backwaters.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M9",
      mistake: "Thinks \"major port\" means a big port: counts Haldia as a major port of its own, or big private ports such as Mundra as major ports.",
      remediation: "A major port is one run by the Union government; twelve are working. Haldia is a dock complex of the Kolkata port, and Mundra, though big, is a non-major port.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M10",
      mistake: "Mixes up the west coast's two iron-ore ports: puts New Mangalore, in Karnataka, on Goa's Zuari estuary.",
      remediation: "Mormugao, in Goa, stands at the entrance of the Zuari estuary and exports Goa's iron ore. New Mangalore, in Karnataka, was developed to export iron ore from Kudremukh.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C06-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-economy-resources-and-transport/2023 Apr 0478860e" },
      stem: t`Which one of the following statements about Deendayal Port is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "deendayal" } },
      options: [
        { key: "A", text: t`It is the new name of the old Paradip Port, in Odisha.`, correct: false, misconceptionId: "C06-M4", value: "paradip_renamed" },
        { key: "B", text: t`It was built after Partition to replace the port of Karachi.`, correct: true, value: "karachi_replaced" },
        { key: "C", text: t`It lies on the east coast, in Andhra Pradesh.`, correct: false, misconceptionId: "C06-M1", value: "east_coast_ap" },
        { key: "D", text: t`It was built far up a river, as a riverine port.`, correct: false, misconceptionId: "C06-M3", value: "deendayal_riverine" },
      ],
      solution: {
        steps: [
          t`Deendayal Port is the old Kandla Port, on the Gulf of Kachchh in Gujarat.`,
          t`Partition left Karachi in Pakistan, so Kandla was built to take its place; it is a tidal port, not a riverine one.`,
          t`It also eased the load on Mumbai; it lies on the west coast, in Gujarat, not in Andhra Pradesh or Odisha.`,
        ],
      },
    },
    {
      id: "C06-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-economy-resources-and-transport/2018 Sep 4a8de603" },
      stem: t`Which one of the following pairs of a port and its site is correctly matched?`,
      verify: { kind: "value", inputs: {}, params: { q: "sites" } },
      options: [
        { key: "A", text: t`Visakhapatnam : a tidal port on a creek of a gulf`, correct: false, misconceptionId: "C06-M3", value: "vizag_tidal" },
        { key: "B", text: t`Chennai : a natural harbour at a river's mouth`, correct: false, misconceptionId: "C06-M2", value: "chennai_natural" },
        { key: "C", text: t`Kolkata : a riverine port on the Hooghly`, correct: true, value: "kolkata_riverine" },
        { key: "D", text: t`Mormugao : a port in the Mahanadi delta, Odisha`, correct: false, misconceptionId: "C06-M1", value: "mormugao_mahanadi" },
      ],
      solution: {
        steps: [
          t`Kolkata's port lies far up the Hooghly, inland from the sea: a riverine port.`,
          t`Visakhapatnam is a landlocked harbour, and Chennai an artificial harbour sheltered by breakwaters.`,
          t`Mormugao is in Goa, at the Zuari estuary; the port in the Mahanadi delta is Paradip.`,
        ],
      },
    },
    {
      id: "C06-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-economy-resources-and-transport/2026 Apr e9b83ae5" },
      stem: t`Which one of the following statements about Kamarajar Port is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "kamarajar" } },
      options: [
        { key: "A", text: t`It was earlier known as Ennore Port.`, correct: true, value: "ennore_renamed" },
        { key: "B", text: t`It is a natural harbour, behind a rocky headland.`, correct: false, misconceptionId: "C06-M2", value: "kamarajar_natural" },
        { key: "C", text: t`It stands on the coast of Andhra Pradesh.`, correct: false, misconceptionId: "C06-M1", value: "kamarajar_andhra" },
        { key: "D", text: t`It was built to ease the load on Visakhapatnam.`, correct: false, misconceptionId: "C06-M5", value: "relieve_vizag" },
      ],
      solution: {
        steps: [
          t`Kamarajar Port is the old Ennore Port, just north of Chennai in Tamil Nadu.`,
          t`It was built to relieve the Chennai port, not Visakhapatnam.`,
          t`Like Chennai, it is an artificial harbour, sheltered by breakwaters.`,
        ],
      },
    },
    {
      id: "C06-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-economy-resources-and-transport/practice 1cc4aeb4" },
      stem: t`Which one of the following statements about India's national waterways is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "waterways" } },
      options: [
        { key: "A", text: t`NW-2 is the West Coast Canal, in Kerala.`, correct: false, misconceptionId: "C06-M7", value: "nw2_west_coast_canal" },
        { key: "B", text: t`Only rivers, never canals, can be inland waterways.`, correct: false, misconceptionId: "C06-M8", value: "rivers_only" },
        { key: "C", text: t`Each NW is declared and run by the state it crosses.`, correct: false, misconceptionId: "C06-M6", value: "states_run_nw" },
        { key: "D", text: t`NW-1 runs on the Ganga, from Prayagraj to Haldia.`, correct: true, value: "nw1_ganga" },
      ],
      solution: {
        steps: [
          t`NW-1 runs on the Ganga, Bhagirathi and Hooghly from Prayagraj to Haldia; NW-2 is the Brahmaputra from Sadiya to Dhubri.`,
          t`The West Coast Canal in Kerala is NW-3, so canals can be national waterways too.`,
          t`Parliament declares national waterways by law, and the Union's IWAI develops them, not the states.`,
        ],
      },
    },
    {
      id: "C06-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-economy-resources-and-transport/2024 Apr 53131cf8" },
      stem: t`A major port on the west coast is a natural harbour at the entrance of the Zuari estuary, remodelled to export iron ore. Which port is it?`,
      verify: { kind: "value", inputs: {}, params: { q: "mormugao" } },
      options: [
        { key: "A", text: t`New Mangalore`, correct: false, misconceptionId: "C06-M10", value: "new_mangalore" },
        { key: "B", text: t`Kochi`, correct: false, misconceptionId: "C06-M3", value: "kochi" },
        { key: "C", text: t`Paradip`, correct: false, misconceptionId: "C06-M1", value: "paradip" },
        { key: "D", text: t`Mormugao`, correct: true, value: "mormugao" },
      ],
      solution: {
        steps: [
          t`The Zuari estuary is in Goa, and Goa's major port is Mormugao, a natural harbour remodelled to export iron ore.`,
          t`New Mangalore, in Karnataka, exports Kudremukh's ore; Kochi lies at the mouth of the Vembanad lagoon.`,
          t`Paradip is an east-coast port, in Odisha's Mahanadi delta.`,
        ],
      },
    },
    {
      id: "C06-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-economy-resources-and-transport/practice 494fbe94" },
      stem: t`Which one of the following statements about the port at Kolkata is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "kolkata" } },
      options: [
        { key: "A", text: t`It and Haldia are two separate major ports of West Bengal.`, correct: false, misconceptionId: "C06-M9", value: "haldia_separate" },
        { key: "B", text: t`It has been renamed V.O. Chidambaranar Port.`, correct: false, misconceptionId: "C06-M4", value: "kolkata_voc" },
        { key: "C", text: t`It is a riverine port, far up the Hooghly from the sea.`, correct: true, value: "kolkata_hooghly" },
        { key: "D", text: t`It was built after Partition to replace the port of Karachi.`, correct: false, misconceptionId: "C06-M5", value: "kolkata_karachi" },
      ],
      solution: {
        steps: [
          t`Kolkata's port lies far up the Hooghly: a riverine port, now named Syama Prasad Mookerjee Port.`,
          t`Haldia is its dock complex downstream, not a separate major port; V.O. Chidambaranar is Tuticorin's port.`,
          t`Kolkata's port is far older than Partition; Kandla was the port built to replace Karachi.`,
        ],
      },
    },
  ],
};
