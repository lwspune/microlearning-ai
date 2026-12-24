import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * Medieval India prerequisite graph (NCERT Class 12 "Themes in Indian History, Part II", with Class 7 "Our Pasts II",
 * for NDA's General Ability Test): the early medieval kingdoms and the Cholas, the Delhi Sultanate, Vijayanagara, the
 * Mughals, the Marathas, Sikhs and Ahoms, bhakti and Sufi traditions, and the travellers and texts historians read.
 * Edges are hard prerequisites, transitively reduced.
 * `sources`: PYQ Vault's NDA Medieval India subtopics (PLAN.md "NDA General Ability and Computer Science").
 */
const M = (sub: string) => `nda/medieval-india#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "early-medieval-kingdoms", title: "Kingdoms of the Early Medieval Age", group: "Kingdoms", tier: "core",
    oneLiner: t`From the eighth century the Gurjara-Pratiharas, Palas and Rashtrakutas fought over Kanauj (the tripartite struggle) while Rajput clans rose in the north`,
    prereqs: [], ext: [], sources: [M("Other Medieval Kingdoms (Chola, Rajput, Ahom, Sikh)")],
  },
  {
    id: "C02", slug: "cholas", title: "The Cholas", group: "Kingdoms", tier: "core",
    oneLiner: t`Rajaraja I and Rajendra I made the Cholas a power on land and sea; Rajaraja built the Brihadeshvara temple at Thanjavur, and village assemblies (ur, sabha) ran local affairs`,
    prereqs: [], ext: [], sources: [M("Other Medieval Kingdoms (Chola, Rajput, Ahom, Sikh)")],
  },
  {
    id: "C03", slug: "delhi-sultanate", title: "The Delhi Sultanate", group: "Kingdoms", tier: "core",
    oneLiner: t`Five dynasties ruled from Delhi between 1206 and 1526: the Mamluks, Khaljis, Tughluqs, Sayyids and Lodis; Alauddin Khalji controlled markets, Firuz Shah Tughluq dug canals`,
    prereqs: [], ext: [], sources: [M("Other Medieval Kingdoms (Chola, Rajput, Ahom, Sikh)")],
  },
  {
    id: "C04", slug: "vijayanagara", title: "The Vijayanagara Empire", group: "Kingdoms", tier: "core",
    oneLiner: t`Harihara and Bukka founded Vijayanagara in 1336; under Krishnadeva Raya it reached its height; its capital Hampi was sacked after the battle of Talikota (1565)`,
    prereqs: [], ext: [], sources: [M("Vijayanagara Empire")],
  },
  {
    id: "C05", slug: "mughal-empire", title: "The Mughal Emperors", group: "The Mughals", tier: "core",
    oneLiner: t`Babur won the first battle of Panipat (1526); Akbar built the empire and Fatehpur Sikri; Jahangir, Shah Jahan and Aurangzeb followed, and the empire weakened in the eighteenth century`,
    prereqs: ["C03"], ext: [], sources: [M("Mughal Empire and Administration")],
  },
  {
    id: "C06", slug: "mughal-administration", title: "How the Mughals Ruled", group: "The Mughals", tier: "core",
    oneLiner: t`Mughal nobles held mansabs ranked by zat and sawar; land revenue was assessed on measured land; Abul Fazl's Ain-i Akbari records how Akbar's empire was run`,
    prereqs: ["C05"], ext: [], sources: [M("Mughal Empire and Administration")],
  },
  {
    id: "C07", slug: "marathas-sikhs-ahoms", title: "Marathas, Sikhs and Ahoms", group: "Kingdoms", tier: "core",
    oneLiner: t`Shivaji, crowned in 1674, ruled with a council of eight ministers (the Ashtapradhan); Guru Gobind Singh founded the Khalsa in 1699; the Ahoms of Assam resisted the Mughals`,
    prereqs: ["C05"], ext: [], sources: [M("Other Medieval Kingdoms (Chola, Rajput, Ahom, Sikh)")],
  },
  {
    id: "C08", slug: "bhakti-sufi", title: "Bhakti and Sufi Traditions", group: "Religion and culture", tier: "core",
    oneLiner: t`Bhakti began with the Alvars and Nayanars of the Tamil land and spread through saints such as Basavanna, Kabir, Guru Nanak and Mirabai; Sufi orders such as the Chishtis taught at khanqahs`,
    prereqs: [], ext: [], sources: [M("Bhakti and Sufi Movements")],
  },
  {
    id: "C09", slug: "medieval-sources", title: "Travellers and Texts", group: "Religion and culture", tier: "core",
    oneLiner: t`Al-Biruni, Ibn Battuta and François Bernier wrote about India; court histories (the Akbar Nama, the Badshah Nama) and memoirs (the Baburnama) record the Mughal age`,
    prereqs: [], ext: [], sources: [M("Medieval Travellers, Trade and Crops"), M("Medieval Literature and Texts")],
  },
];
