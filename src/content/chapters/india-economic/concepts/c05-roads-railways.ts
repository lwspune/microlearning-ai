import { geo, indiaFigure } from "../../../../figures/maps/india.ts";
import type { Concept, Figure, FigureElement } from "../../../types.ts";

const t = String.raw;

type Tone = FigureElement["tone"];
type At = FigureElement["labelAt"];
type LonLat = [number, number];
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
/** A road or rail route drawn through the towns it passes (a simplified course, not the exact alignment). */
const route = (pts: LonLat[], step?: number, tone: Tone = "accent", dashed?: boolean): FigureElement => ({
  kind: "curve",
  points: pts.map(([lon, lat]) => geo(lon, lat)),
  tone,
  ...(dashed && { dashed }),
  ...(step && { step }),
});

// Coordinates (decimal degrees, longitude first; city centres from standard gazetteers, the less-known ones looked up
// 2026-12-24): Delhi 77.21 28.61, Mumbai 72.88 19.08, Chennai 80.27 13.08, Kolkata 88.36 22.57, Jaipur 75.79 26.91,
// Ajmer 74.64 26.45, Udaipur 73.71 24.59, Ahmedabad 72.57 23.02, Vadodara 73.18 22.31, Surat 72.83 21.17, Pune 73.86
// 18.52, Satara 74.00 17.68, Kolhapur 74.24 16.70, Belagavi 74.50 15.85, Hubballi 75.12 15.36, Davangere 75.92 14.46,
// Chitradurga 76.40 14.23, Tumakuru 77.10 13.34, Bengaluru 77.59 12.97, Krishnagiri 78.21 12.52, Vellore 79.13 12.92,
// Nellore 79.99 14.44, Ongole 80.05 15.50, Vijayawada 80.65 16.51, Rajahmundry 81.78 17.00, Visakhapatnam 83.22 17.69,
// Berhampur 84.79 19.31, Bhubaneswar 85.82 20.30, Balasore 86.93 21.49, Kharagpur 87.32 22.35, Durgapur 87.31 23.52,
// Asansol 86.98 23.68, Dhanbad 86.43 23.80, Aurangabad (Bihar) 84.37 24.75, Varanasi 82.97 25.32, Prayagraj 81.85
// 25.44, Kanpur 80.33 26.45, Agra 78.01 27.18, Mathura 77.67 27.49.
// GQ arms (NHAI): Delhi–Mumbai about 1,419 km, Mumbai–Chennai about 1,290 km, Chennai–Kolkata about 1,684 km,
// Kolkata–Delhi about 1,453 km; about 5,846 km in all.
const DELHI: LonLat = [77.21, 28.61];
const MUMBAI: LonLat = [72.88, 19.08];
const CHENNAI: LonLat = [80.27, 13.08];
const KOLKATA: LonLat = [88.36, 22.57];
const GQ_DM: LonLat[] = [DELHI, [75.79, 26.91], [74.64, 26.45], [73.71, 24.59], [72.57, 23.02], [73.18, 22.31], [72.83, 21.17], MUMBAI];
const GQ_MC: LonLat[] = [
  MUMBAI, [73.86, 18.52], [74.0, 17.68], [74.24, 16.7], [74.5, 15.85], [75.12, 15.36], [75.92, 14.46], [76.4, 14.23], [77.1, 13.34],
  [77.59, 12.97], [78.21, 12.52], [79.13, 12.92], CHENNAI,
];
const GQ_CK: LonLat[] = [
  CHENNAI, [79.99, 14.44], [80.05, 15.5], [80.65, 16.51], [81.78, 17.0], [83.22, 17.69], [84.79, 19.31], [85.82, 20.3], [86.93, 21.49],
  [87.32, 22.35], KOLKATA,
];
const GQ_KD: LonLat[] = [
  KOLKATA, [87.31, 23.52], [86.98, 23.68], [86.43, 23.8], [84.37, 24.75], [82.97, 25.32], [81.85, 25.44], [80.33, 26.45], [78.01, 27.18],
  [77.67, 27.49], DELHI,
];

// North–South Corridor (NH44, with the Salem–Kochi branch): Srinagar 74.80 34.08, Jammu 74.86 32.73, Pathankot 75.65
// 32.27, Jalandhar 75.58 31.33, Ludhiana 75.86 30.90, Ambala 76.78 30.38, Panipat 76.97 29.39, Delhi, Agra, Gwalior
// 78.18 26.22, Jhansi 78.57 25.45, Sagar 78.74 23.84, Nagpur 79.09 21.15, Adilabad 78.53 19.67, Hyderabad 78.49 17.39,
// Kurnool 78.04 15.83, Anantapur 77.60 14.68, Bengaluru, Krishnagiri, Salem 78.15 11.66, Karur 78.08 10.96, Madurai
// 78.12 9.93, Tirunelveli 77.70 8.73, Kanyakumari 77.54 8.08; Coimbatore 76.96 11.02, Kochi 76.27 9.93.
// East–West Corridor (NH27): Porbandar 69.61 21.64, Rajkot 70.80 22.30, Radhanpur 71.60 23.83, Palanpur 72.43 24.17,
// Udaipur, Chittorgarh 74.63 24.88, Kota 75.86 25.18, Shivpuri 77.66 25.42, Jhansi, Kanpur, Lucknow 80.95 26.85,
// Gorakhpur 83.37 26.76, Muzaffarpur 85.39 26.12, Purnia 87.47 25.78, Siliguri 88.43 26.73, Bongaigaon 90.56 26.48,
// Guwahati 91.74 26.14, Nagaon 92.68 26.35, Lumding 93.17 25.75, Silchar 92.80 24.83. The two cross at Jhansi (NHAI).
const JHANSI: LonLat = [78.57, 25.45];
const NS: LonLat[] = [
  [74.8, 34.08], [74.86, 32.73], [75.65, 32.27], [75.58, 31.33], [75.86, 30.9], [76.78, 30.38], [76.97, 29.39], DELHI, [78.01, 27.18],
  [78.18, 26.22], JHANSI, [78.74, 23.84], [79.09, 21.15], [78.53, 19.67], [78.49, 17.39], [78.04, 15.83], [77.6, 14.68], [77.59, 12.97],
  [78.21, 12.52], [78.15, 11.66], [78.08, 10.96], [78.12, 9.93], [77.7, 8.73], [77.54, 8.08],
];
const NS_KOCHI: LonLat[] = [[78.15, 11.66], [76.96, 11.02], [76.27, 9.93]];
const EW: LonLat[] = [
  [69.61, 21.64], [70.8, 22.3], [71.6, 23.83], [72.43, 24.17], [73.71, 24.59], [74.63, 24.88], [75.86, 25.18], [77.66, 25.42], JHANSI,
  [80.33, 26.45], [80.95, 26.85], [83.37, 26.76], [85.39, 26.12], [87.47, 25.78], [88.43, 26.73], [90.56, 26.48], [91.74, 26.14],
  [92.68, 26.35], [93.17, 25.75], [92.8, 24.83],
];

// Railway zone headquarters: Gorakhpur 83.37 26.76 (North Eastern), Maligaon, Guwahati 91.70 26.15 (Northeast
// Frontier), Hajipur 85.21 25.69 (East Central), Kolkata (Eastern; South Eastern at Garden Reach; Metro), Bhubaneswar
// 85.82 20.30 (East Coast), Bilaspur 82.15 22.08 (South East Central), Jabalpur 79.95 23.18 (West Central), Jaipur
// 75.79 26.91 (North Western), Secunderabad 78.50 17.44 (South Central), Hubballi 75.12 15.36 (South Western).

// Konkan Railway (KRCL): Roha station 73.12 18.45, Chiplun 73.52 17.53, Ratnagiri 73.33 16.99, Sawantwadi 73.83 15.90,
// Madgaon 73.96 15.27, Karwar 74.13 14.81, Kumta 74.42 14.43, Udupi 74.75 13.34, Thokur station 74.83 12.96. About 740 km
// (KRCL gives 739–741 km); Maharashtra about 382 km, Goa 106 km, Karnataka 252 km (Ministry of Railways).
// Western Ghats crest, as in india-physical C03/C05: near the Tapi 73.85 21.0, Kalsubai 73.711 19.601, Mahabaleshwar
// 73.656 17.924, Amboli 74.0 15.96, Kudremukh 75.27 13.13.
const WESTERN_GHATS: LonLat[] = [[73.711, 19.601], [73.656, 17.924], [74.0, 15.96], [75.27, 13.13]];
const KONKAN: LonLat[] = [
  [73.12, 18.45], [73.52, 17.53], [73.33, 16.99], [73.83, 15.9], [73.96, 15.27], [74.13, 14.81], [74.42, 14.43], [74.75, 13.34], [74.83, 12.96],
];

// Dedicated freight corridors (DFCCIL; Ministry of Railways factsheet 2023): Eastern, Ludhiana 75.86 30.90 – Rajpura
// 76.59 30.48 – Saharanpur 77.55 29.97 – Khurja 77.85 28.25 – Bhaupur (Kanpur) 80.13 26.45 – Prayagraj 81.85 25.44 –
// Pt. Deen Dayal Upadhyaya Jn 83.12 25.28 – Son Nagar 84.23 24.88, with the Khurja–Dadri link; Western, Dadri 77.55
// 28.55 – Rewari 76.62 28.20 – Ajmer (Madar) 74.65 26.47 – Palanpur 72.43 24.17 – Vadodara (Makarpura) 73.18 22.27 –
// Vapi 72.90 20.37 – Vaitarna 72.85 19.52 – JNPT 72.94 18.95. A Sonnagar–Dankuni stretch was planned; left out (dates).
const LUDHIANA: LonLat = [75.86, 30.9];
const SONNAGAR: LonLat = [84.23, 24.88];
const DADRI: LonLat = [77.55, 28.55];
const KHURJA: LonLat = [77.85, 28.25];
const JNPT: LonLat = [72.94, 18.95];
const EDFC: LonLat[] = [LUDHIANA, [76.59, 30.48], [77.55, 29.97], KHURJA, [80.13, 26.45], [81.85, 25.44], [83.12, 25.28], SONNAGAR];
const WDFC: LonLat[] = [DADRI, [76.62, 28.2], [74.65, 26.47], [72.43, 24.17], [73.18, 22.27], [72.9, 20.37], [72.85, 19.52], JNPT];

/** NCERT Class 10 "Lifelines of National Economy": the Golden Quadrilateral joins the four metros. */
const gqMap: Figure = indiaFigure(
  "A map of India: the Golden Quadrilateral's four arms, drawn through the main cities on them, join Delhi, Mumbai, Chennai and Kolkata in a loop; Jaipur, Bengaluru, Visakhapatnam and Kanpur are marked on the arms",
  [
    place(...DELHI, "Delhi", "n", 1, "good"),
    place(...MUMBAI, "Mumbai", "w", 1, "good"),
    place(...CHENNAI, "Chennai", "e", 1, "good"),
    place(...KOLKATA, "Kolkata", "se", 1, "good"),
    route(GQ_DM, 2),
    place(75.79, 26.91, "Jaipur", "nw", 2),
    route(GQ_MC, 3),
    place(77.59, 12.97, "Bengaluru", "sw", 3),
    route(GQ_CK, 4),
    place(83.22, 17.69, "Visakhapatnam", "e", 4),
    route(GQ_KD, 5),
    place(80.33, 26.45, "Kanpur", "sw", 5),
  ],
);

/** NHDP phase II: the North–South and East–West corridors, crossing at Jhansi. */
const corridorsMap: Figure = indiaFigure(
  "A map of India: the North–South Corridor runs from Srinagar through Delhi, Jhansi and Nagpur to Kanyakumari, with a branch from Salem to Kochi; the East–West Corridor runs from Porbandar through Jhansi and the Ganga plain to Silchar; the two cross at Jhansi",
  [
    route(NS, 1, "good"),
    place(74.8, 34.08, "Srinagar", "e", 1),
    place(77.54, 8.08, "Kanyakumari", "e", 1),
    route(NS_KOCHI, 2, "good"),
    place(79.09, 21.15, "Nagpur", "e", 2, "muted"),
    route(EW, 3),
    place(69.61, 21.64, "Porbandar", "s", 3),
    place(92.8, 24.83, "Silchar", "e", 3),
    place(...JHANSI, "Jhansi", "se", 5, "good"),
  ],
);

/** Indian Railways zone headquarters that NDA papers ask. */
const zonesMap: Figure = indiaFigure(
  "A map of India marking railway zone headquarters: Gorakhpur, Maligaon (Guwahati), Hajipur, Kolkata, Bhubaneswar, Jabalpur, Bilaspur, Jaipur, Secunderabad and Hubballi",
  [
    place(83.37, 26.76, "Gorakhpur", "w", 2),
    place(91.7, 26.15, "Maligaon", "n", 2),
    place(85.21, 25.69, "Hajipur", "s", 3),
    place(...KOLKATA, "Kolkata", "n", 3),
    place(85.82, 20.3, "Bhubaneswar", "e", 4),
    place(79.95, 23.18, "Jabalpur", "w", 5),
    place(82.15, 22.08, "Bilaspur", "s", 5),
    place(75.79, 26.91, "Jaipur", "w", 6),
    place(78.5, 17.44, "Secunderabad", "e", 6),
    place(75.12, 15.36, "Hubballi", "w", 6),
  ],
  { lon: [70.5, 95.5], lat: [13.5, 29.5] },
);

/** The Konkan Railway along the west coast. */
const konkanMap: Figure = indiaFigure(
  "A map of India's west coast: the crest of the Western Ghats runs inland; the Konkan Railway runs south from Roha in Maharashtra, past Ratnagiri and through Madgaon in Goa, to Thokur near Mangaluru in Karnataka, between the Western Ghats and the Arabian Sea",
  [
    route(WESTERN_GHATS, 1, "good"),
    note(74.75, 15.6, "Western Ghats", "e", 1, "good"),
    route(KONKAN, 1),
    place(73.12, 18.45, "Roha", "w", 2),
    place(74.83, 12.96, "Thokur", "e", 2),
    place(73.33, 16.99, "Ratnagiri", "w", 3),
    place(73.96, 15.27, "Madgaon (Goa)", "w", 3),
    place(...MUMBAI, "Mumbai", "w", 6, "muted"),
    note(75.6, 17.9, "Maharashtra", "n", 2, "muted"),
    note(75.9, 14.2, "Karnataka", "n", 2, "muted"),
    note(72.4, 15.6, "Arabian Sea", "n", 1, "muted"),
  ],
  { lon: [71.0, 77.0], lat: [12.3, 19.6] },
);

/** The two dedicated freight corridors (DFCCIL), drawn through their main junctions. */
const dfcMap: Figure = indiaFigure(
  "A map of northern and western India: the Eastern Dedicated Freight Corridor runs from Ludhiana in Punjab down the Ganga plain to Sonnagar in Bihar; the Western runs from Dadri near Delhi through Rajasthan and Gujarat to JNPT near Mumbai; a short link joins Dadri to Khurja on the Eastern corridor",
  [
    route(EDFC, 3),
    place(...LUDHIANA, "Ludhiana", "w", 3),
    place(...SONNAGAR, "Sonnagar", "e", 3),
    note(80.4, 27.0, "Eastern DFC", "ne", 3),
    route(WDFC, 4, "good"),
    place(...DADRI, "Dadri", "nw", 4, "good"),
    note(73.4, 24.3, "Western DFC", "e", 4, "good"),
    place(...JNPT, "JNPT", "w", 4, "good"),
    route([DADRI, KHURJA], 5, "muted"),
    place(...KHURJA, "Khurja", "e", 5),
  ],
  { lon: [69.5, 87.0], lat: [17.5, 32.5] },
);

export const c05: Concept = {
  id: "C05",
  status: "approved",
  hook: {
    prompt: t`India's first passenger train ran in 1853, when Calcutta was the capital of British India. Did it run in Calcutta? If not, where?`,
    reveal: t`No. On 16 April 1853 it ran about 34 km from Bori Bunder, in Bombay (now Mumbai), to Thane. The first train in the east, from Howrah to Hooghly, followed in 1854.`,
  },
  explanation: {
    intuition: [
      t`Roads reach almost every village; railways carry heavy goods and crowds of people over long distances.`,
      t`India's roads are sorted by who looks after them: the Centre, the states, the districts or the Border Roads Organisation.`,
      t`The **Golden Quadrilateral** joins the four big metros, Delhi, Mumbai, Chennai and Kolkata, in a loop of highways.`,
      t`Two more highway corridors cross the country, north to south and east to west.`,
      t`Indian Railways, begun in 1853, is run in **zones**, each from its own headquarters.`,
      t`New railway lines, the **dedicated freight corridors**, carry goods trains alone.`,
    ],
    formal: [
      {
        title: "Kinds of roads",
        points: [
          t`**National highways** are the main roads joining states and big cities; the Central Government is responsible for them.`,
          t`The **National Highways Authority of India** (NHAI), working since 1995, builds, widens and runs many of them.`,
          t`**State highways**, built and kept up by the state governments, join a state's capital with its district headquarters.`,
          t`**District roads** join a district's headquarters with its towns and villages; the Zila Parishads look after them.`,
          t`**Rural roads** link villages with one another and with the nearest towns.`,
          t`**Border roads**, mainly in the north and north-east, are built by the **Border Roads Organisation** (BRO), set up in 1960.`,
        ],
      },
      {
        title: "The Golden Quadrilateral",
        points: [
          t`The **Golden Quadrilateral** (GQ) is a loop of four- and six-lane highways joining **Delhi**, **Mumbai**, **Chennai** and **Kolkata**.`,
          t`Its Delhi–Mumbai arm, about 1,419 km, runs through Jaipur and Ahmedabad.`,
          t`The Mumbai–Chennai arm, the shortest at about 1,290 km, runs through Pune and Bengaluru.`,
          t`The Chennai–Kolkata arm, the longest at about 1,684 km, follows the east coast through Visakhapatnam.`,
          t`The Kolkata–Delhi arm, about 1,453 km, crosses the Ganga plain through Varanasi, Kanpur and Agra.`,
          t`About 5,846 km in all, it was built by the NHAI, not by the BRO.`,
        ],
        figure: gqMap,
      },
      {
        title: "The North–South and East–West corridors",
        points: [
          t`The **North–South Corridor** runs from **Srinagar**, in Kashmir, to **Kanyakumari**, at India's southern tip.`,
          t`It passes Delhi, Nagpur, Hyderabad and Bengaluru; a branch runs from Salem to Kochi.`,
          t`The **East–West Corridor** runs from **Porbandar**, in Gujarat, to **Silchar**, in Assam.`,
          t`It crosses the Ganga plain through Kanpur and Lucknow, and reaches the north-east through Siliguri.`,
          t`The two corridors cross each other at **Jhansi**, in Uttar Pradesh.`,
          t`Like the GQ, they are being built by the NHAI, under the National Highways Development Project; nearly all of their length is complete.`,
        ],
        figure: corridorsMap,
      },
      {
        title: "India's first trains and gauges",
        points: [
          t`India's first passenger train ran on 16 April 1853, about 34 km from **Bori Bunder** (Mumbai) to **Thane**.`,
          t`A **gauge** is the distance between the two rails of a track.`,
          t`**Broad gauge**, the widest, has its rails 1.676 m apart; **metre gauge** has them 1 m apart.`,
          t`**Narrow gauge**, 0.762 m or 0.610 m, survives mainly on a few hill and heritage lines, such as Kalka–Shimla and Darjeeling.`,
          t`Under **Project Unigauge**, begun in 1992, many metre- and narrow-gauge lines have been converted to broad gauge.`,
          t`Broad gauge carries most of India's trains; new main lines, the freight corridors among them, are broad gauge.`,
        ],
      },
      {
        title: "Railway zones",
        points: [
          t`Indian Railways is run in **zones**; Kolkata's **Metro Railway**, India's first metro (1984), is a zone of its own.`,
          t`The **North Eastern Railway** is run from **Gorakhpur**, in Uttar Pradesh; the **Northeast Frontier Railway** from **Maligaon**, Guwahati.`,
          t`The **East Central Railway** is run from **Hajipur**, in Bihar; the **Eastern Railway** from Kolkata.`,
          t`The **South Eastern Railway** is also run from Kolkata; the **East Coast Railway** from **Bhubaneswar**.`,
          t`The **West Central Railway** is run from **Jabalpur** and the **South East Central** from **Bilaspur**: neither is a state capital.`,
          t`In the west and south: the **North Western** from **Jaipur**, the **South Central** from **Secunderabad**, the **South Western** from **Hubballi**.`,
        ],
        figure: zonesMap,
      },
      {
        title: "The Konkan Railway",
        points: [
          t`The **Konkan Railway** runs along the west coast, between the Western Ghats and the Arabian Sea.`,
          t`It runs about 740 km from **Roha**, in Maharashtra, to **Thokur**, near Mangaluru in Karnataka.`,
          t`On the way it passes Ratnagiri and crosses Goa through Madgaon.`,
          t`Opened along its whole length in 1998, it is a broad-gauge line.`,
          t`To cross the rivers and hill spurs of the coast, it runs over many bridges and through many tunnels.`,
          t`It gave Mumbai a short coastal rail route to Goa and Mangaluru, in place of a long inland one.`,
        ],
        figure: konkanMap,
      },
      {
        title: "Dedicated freight corridors",
        points: [
          t`A **dedicated freight corridor** (DFC) is a railway line built for goods trains alone.`,
          t`Long, heavy goods trains run fast on their own tracks and leave the old lines freer for passenger trains.`,
          t`The **Eastern DFC** runs from **Ludhiana**, in Punjab, down the Ganga plain to **Sonnagar**, in Bihar.`,
          t`The **Western DFC** runs from **Dadri**, near Delhi, through Rajasthan and Gujarat to **JNPT**, near Mumbai.`,
          t`A short link from Dadri to **Khurja** joins the Western corridor to the Eastern one.`,
          t`Both are broad gauge, built by the Dedicated Freight Corridor Corporation of India (DFCCIL), set up in 2006.`,
        ],
        figure: dfcMap,
      },
    ],
    worked: {
      prompt: t`A ship unloads a container at JNPT, near Mumbai. It must reach a factory in Ludhiana, in Punjab, by the dedicated freight corridors. Which corridors does it use, and where does it change from one to the other?`,
      steps: [
        t`JNPT is the southern end of the Western DFC, which runs north through Gujarat and Rajasthan to Dadri, near Delhi.`,
        t`Ludhiana is an end of the Eastern DFC, not the Western one, so the container must change corridors.`,
        t`At Dadri it takes the short link to Khurja, on the Eastern corridor.`,
        t`From Khurja the Eastern corridor runs north-west, past Saharanpur, to Ludhiana.`,
      ],
      answer: t`It goes up the Western DFC from JNPT to Dadri, takes the Dadri–Khurja link, and travels north-west on the Eastern DFC to Ludhiana.`,
    },
    visualSpec: t`A map of India on which the student switches layers: the Golden Quadrilateral lights up as a loop through the four metros, the two highway corridors draw across it and meet at Jhansi, and the freight corridors and the Konkan Railway draw as rail lines; tapping a city shows which railway zone is run from it.`,
  },
  misconceptions: [
    {
      id: "C05-M1",
      mistake: "Mixes up the Golden Quadrilateral with the North–South and East–West corridors: thinks the GQ runs from Srinagar to Kanyakumari, that the corridors meet at Delhi like two of the GQ's arms, or swaps the two corridors' ends.",
      remediation: "The GQ is a loop joining Delhi, Mumbai, Chennai and Kolkata. The North–South Corridor runs from Srinagar to Kanyakumari, the East–West Corridor from Porbandar to Silchar, and the two cross at Jhansi.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M2",
      mistake: "Mixes up road and rail projects: thinks the GQ is a railway for goods trains, that the road corridors cross at the rail junction of Itarsi, or that the freight corridors are highways for lorries.",
      remediation: "The GQ and the North–South and East–West corridors are highways built by the NHAI; the dedicated freight corridors are railway lines for goods trains. Itarsi is a big rail junction; the road corridors cross at Jhansi.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M3",
      mistake: "Mixes up who builds which roads: thinks the Border Roads Organisation built the Golden Quadrilateral.",
      remediation: "The NHAI built the GQ and builds the North–South and East–West corridors. The BRO, set up in 1960, builds and keeps up roads in the border areas, mainly in the north and north-east.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M4",
      mistake: "Thinks the North–South and East–West corridors cross in the middle of India, at Nagpur.",
      remediation: "Nagpur lies on the North–South Corridor only. The East–West Corridor runs farther north, from Porbandar through Kota, Jhansi and Kanpur, so the two cross at Jhansi.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M5",
      mistake: "Mixes up the gauges: thinks the broad gauge has its rails 1 m apart, or that new main lines such as the freight corridors are laid in metre gauge.",
      remediation: "Broad gauge, with its rails 1.676 m apart, is the widest and carries most trains; metre gauge is 1 m. New main lines, the freight corridors and the Konkan Railway among them, are broad gauge.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M6",
      mistake: "Gets the Konkan Railway's route wrong: puts it on the east coast, or runs it on into Kerala.",
      remediation: "The Konkan Railway runs along the west coast, from Roha in Maharashtra through Goa to Thokur, near Mangaluru in Karnataka.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M7",
      mistake: "Mixes up the two dedicated freight corridors: swaps their ends, or reads 'Eastern' and 'Western' as directions of travel, east to west across India.",
      remediation: "The Eastern DFC runs from Ludhiana, in Punjab, down the Ganga plain to Sonnagar, in Bihar. The Western DFC runs from Dadri, near Delhi, through Rajasthan and Gujarat to JNPT, near Mumbai.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M8",
      mistake: "Reads a zone's name as its place: puts the North Eastern Railway's headquarters in the north-east, at Maligaon (Guwahati).",
      remediation: "The North Eastern Railway is run from Gorakhpur, in Uttar Pradesh. The Northeast Frontier Railway is the zone run from Maligaon, Guwahati.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M9",
      mistake: "Thinks a railway zone is run from a state capital: the West Central Railway from Bhopal, or the East Central from Patna.",
      remediation: "Many zones are run from other cities: the West Central Railway from Jabalpur, the East Central from Hajipur and the South East Central from Bilaspur.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M10",
      mistake: "Mixes up zones with similar names: swaps the headquarters of the South Eastern, South East Central and East Coast railways (Kolkata, Bilaspur, Bhubaneswar).",
      remediation: "The South Eastern Railway is run from Kolkata. The South East Central Railway is run from Bilaspur, and the East Coast Railway from Bhubaneswar.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C05-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-economy-resources-and-transport/practice 3397288f" },
      stem: t`Which one of the following statements about the Golden Quadrilateral is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "gq" } },
      options: [
        { key: "A", text: t`It runs north to south, from Srinagar to Kanyakumari.`, correct: false, misconceptionId: "C05-M1", value: "gq_srinagar_kanyakumari" },
        { key: "B", text: t`Its highways join Delhi, Mumbai, Chennai and Kolkata.`, correct: true, value: "gq_four_metros" },
        { key: "C", text: t`It is a loop of railway lines built for goods trains.`, correct: false, misconceptionId: "C05-M2", value: "gq_freight_rail" },
        { key: "D", text: t`The Border Roads Organisation built it and runs it.`, correct: false, misconceptionId: "C05-M3", value: "gq_bro" },
      ],
      solution: {
        steps: [
          t`The Golden Quadrilateral is a loop of highways joining the four metros: Delhi, Mumbai, Chennai and Kolkata.`,
          t`It was built by the NHAI; the BRO builds roads in the border areas.`,
          t`Srinagar to Kanyakumari is the North–South Corridor, and goods-only railway lines are the freight corridors.`,
        ],
      },
    },
    {
      id: "C05-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-economy-resources-and-transport/2023 Sep 3c522246" },
      stem: t`The North–South and East–West road corridors of India cross each other at`,
      verify: { kind: "value", inputs: {}, params: { q: "cross" } },
      options: [
        { key: "A", text: t`Nagpur`, correct: false, misconceptionId: "C05-M4", value: "nagpur" },
        { key: "B", text: t`Itarsi`, correct: false, misconceptionId: "C05-M2", value: "itarsi" },
        { key: "C", text: t`Delhi`, correct: false, misconceptionId: "C05-M1", value: "delhi" },
        { key: "D", text: t`Jhansi`, correct: true, value: "jhansi" },
      ],
      solution: {
        steps: [
          t`The North–South Corridor runs from Srinagar through Delhi, Jhansi and Nagpur to Kanyakumari.`,
          t`The East–West Corridor runs from Porbandar through Kota, Jhansi and Kanpur to Silchar.`,
          t`Jhansi is the one city on both, so they cross there; Itarsi is a rail junction, not on the East–West Corridor.`,
        ],
      },
    },
    {
      id: "C05-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-economy-resources-and-transport/2018 Apr 3846582a" },
      stem: t`Which one of the following pairs of a railway zone and its headquarters is correctly matched?`,
      verify: { kind: "value", inputs: {}, params: { q: "zones" } },
      options: [
        { key: "A", text: t`North Eastern Railway : Maligaon`, correct: false, misconceptionId: "C05-M8", value: "north_eastern_maligaon" },
        { key: "B", text: t`West Central Railway : Bhopal`, correct: false, misconceptionId: "C05-M9", value: "west_central_bhopal" },
        { key: "C", text: t`East Central Railway : Hajipur`, correct: true, value: "east_central_hajipur" },
        { key: "D", text: t`South East Central Railway : Bhubaneswar`, correct: false, misconceptionId: "C05-M10", value: "south_east_central_bhubaneswar" },
      ],
      solution: {
        steps: [
          t`The East Central Railway is run from Hajipur, in Bihar.`,
          t`The North Eastern Railway is run from Gorakhpur; Maligaon is the Northeast Frontier Railway's headquarters.`,
          t`The West Central Railway is run from Jabalpur and the South East Central from Bilaspur; Bhubaneswar is the East Coast Railway's.`,
        ],
      },
    },
    {
      id: "C05-Q4",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about India's railways is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "railways" } },
      options: [
        { key: "A", text: t`The first passenger train ran from Bori Bunder to Thane.`, correct: true, value: "first_train_thane" },
        { key: "B", text: t`On the broad gauge, the rails are 1 m apart.`, correct: false, misconceptionId: "C05-M5", value: "broad_gauge_1m" },
        { key: "C", text: t`The Konkan Railway runs down the east coast.`, correct: false, misconceptionId: "C05-M6", value: "konkan_east_coast" },
        { key: "D", text: t`The Eastern freight corridor links Dadri with JNPT.`, correct: false, misconceptionId: "C05-M7", value: "eastern_dadri_jnpt" },
      ],
      solution: {
        steps: [
          t`India's first passenger train ran in 1853 from Bori Bunder, in Mumbai, to Thane.`,
          t`Broad gauge has its rails 1.676 m apart; 1 m is the metre gauge.`,
          t`The Konkan Railway runs along the west coast, and Dadri to JNPT is the Western freight corridor.`,
        ],
      },
    },
    {
      id: "C05-Q5",
      source: { kind: "authored" },
      stem: t`Which one of the following pairs is correctly matched?`,
      verify: { kind: "value", inputs: {}, params: { q: "routes" } },
      options: [
        { key: "A", text: t`Western freight corridor : Ludhiana to Sonnagar`, correct: false, misconceptionId: "C05-M7", value: "western_ludhiana_sonnagar" },
        { key: "B", text: t`North–South Corridor : Silchar to Porbandar`, correct: false, misconceptionId: "C05-M1", value: "ns_silchar_porbandar" },
        { key: "C", text: t`Golden Quadrilateral : built by the BRO`, correct: false, misconceptionId: "C05-M3", value: "gq_built_by_bro" },
        { key: "D", text: t`Konkan Railway : Roha to Thokur`, correct: true, value: "konkan_roha_thokur" },
      ],
      solution: {
        steps: [
          t`The Konkan Railway runs from Roha, in Maharashtra, to Thokur, near Mangaluru.`,
          t`Ludhiana to Sonnagar is the Eastern freight corridor, and Silchar to Porbandar is the East–West Corridor.`,
          t`The NHAI, not the BRO, built the Golden Quadrilateral.`,
        ],
      },
    },
    {
      id: "C05-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about India's dedicated freight corridors is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "dfc" } },
      options: [
        { key: "A", text: t`They are expressways for lorries, built by the NHAI.`, correct: false, misconceptionId: "C05-M2", value: "dfc_expressways" },
        { key: "B", text: t`The Eastern one runs from Ludhiana to Sonnagar.`, correct: true, value: "eastern_ludhiana_sonnagar" },
        { key: "C", text: t`The Western one runs east to west, Kolkata to Mumbai.`, correct: false, misconceptionId: "C05-M7", value: "western_kolkata_mumbai" },
        { key: "D", text: t`They are metre-gauge lines, cheaper to lay.`, correct: false, misconceptionId: "C05-M5", value: "dfc_metre_gauge" },
      ],
      solution: {
        steps: [
          t`The dedicated freight corridors are broad-gauge railway lines for goods trains, not highways.`,
          t`The Eastern one runs from Ludhiana, in Punjab, to Sonnagar, in Bihar.`,
          t`The Western one runs from Dadri, near Delhi, to JNPT, near Mumbai.`,
        ],
      },
    },
  ],
};
