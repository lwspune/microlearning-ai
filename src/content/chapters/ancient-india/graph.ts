import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * Ancient India prerequisite graph (NCERT Class 12 "Themes in Indian History, Part I", with Class 6 "Our Pasts I", for
 * NDA's General Ability Test): the Harappans, the Vedic age, Magadha and the Mauryas, Buddhism and Jainism, the kingdoms
 * after the Mauryas, the Guptas, and the sources historians read. Edges are hard prerequisites, transitively reduced.
 * `sources`: PYQ Vault's NDA Ancient India subtopics (PLAN.md "NDA General Ability and Computer Science").
 */
const A = (sub: string) => `nda/ancient-india#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "harappan-civilisation", title: "The Harappan Civilisation", group: "Earliest India", tier: "core",
    oneLiner: t`A Bronze Age civilisation of the Indus and beyond (mature phase c. 2600–1900 BCE): planned cities with drains (Harappa, Mohenjo-daro, Dholavira, Lothal), standard weights and a script still undeciphered`,
    prereqs: [], ext: [], sources: [A("Harappan and Indus Valley Civilization")],
  },
  {
    id: "C02", slug: "vedic-age", title: "The Vedic Age", group: "Earliest India", tier: "core",
    oneLiner: t`The Rig Veda is the oldest of the four Vedas; the later Vedic texts show farming spreading in the Ganga valley, the varna order hardening and larger kingdoms`,
    prereqs: [], ext: [], sources: [A("Vedic Age, Society and Literature")],
  },
  {
    id: "C03", slug: "mahajanapadas-magadha", title: "Mahajanapadas and the Rise of Magadha", group: "Kingdoms and empires", tier: "core",
    oneLiner: t`Sixteen mahajanapadas are named in Buddhist and Jain texts of the sixth century BCE; Magadha became the strongest, with Rajagriha and later Pataliputra as its capital`,
    prereqs: ["C02"], ext: [], sources: [A("Mahajanapadas, Magadha and Mauryan Empire")],
  },
  {
    id: "C04", slug: "buddhism-jainism", title: "Buddhism and Jainism", group: "Religion and thought", tier: "core",
    oneLiner: t`The Buddha taught the Four Noble Truths and the Eightfold Path; Mahavira, the 24th tirthankara, taught ahimsa; both rejected Vedic sacrifice and taught in the people's Prakrit`,
    prereqs: ["C02"], ext: [], sources: [A("Buddhism, Jainism and Religious Architecture")],
  },
  {
    id: "C05", slug: "mauryan-empire", title: "The Mauryan Empire and Ashoka", group: "Kingdoms and empires", tier: "core",
    oneLiner: t`Chandragupta Maurya founded the empire (c. 321 BCE); Megasthenes described its capital Pataliputra; after the Kalinga war Ashoka spread dhamma through his rock and pillar edicts`,
    prereqs: ["C03"], ext: [], sources: [A("Mahajanapadas, Magadha and Mauryan Empire")],
  },
  {
    id: "C06", slug: "post-mauryan-kingdoms", title: "After the Mauryas: Kushanas, Satavahanas and the Sangam Age", group: "Kingdoms and empires", tier: "core",
    oneLiner: t`After the Mauryas the Kushanas (Kanishka) ruled the north-west, the Satavahanas the Deccan, and the Sangam poems describe the Chera, Chola and Pandya chiefs of the far south`,
    prereqs: ["C05"], ext: [], sources: [A("Post-Mauryan, Gupta and Sangam Period"), A("Society, Trade and Foreign Connections")],
  },
  {
    id: "C07", slug: "gupta-age", title: "The Gupta Age", group: "Kingdoms and empires", tier: "core",
    oneLiner: t`The Guptas ruled from the fourth century CE; Harishena's prashasti on the Allahabad pillar praises Samudragupta; the age of Kalidasa, Aryabhata and the Chinese pilgrim Faxian`,
    prereqs: ["C06"], ext: [], sources: [A("Post-Mauryan, Gupta and Sangam Period")],
  },
  {
    id: "C08", slug: "stupas-caves-temples", title: "Stupas, Caves and Temples", group: "Religion and thought", tier: "core",
    oneLiner: t`Stupas such as Sanchi's hold relics under a dome; monks lived in rock-cut caves such as Ajanta's, famous for paintings; the first stone temples were small shrines with a garbhagriha`,
    prereqs: ["C04"], ext: [], sources: [A("Buddhism, Jainism and Religious Architecture")],
  },
  {
    id: "C09", slug: "ancient-sources", title: "Texts and Inscriptions", group: "Sources", tier: "core",
    oneLiner: t`Historians read ancient India from inscriptions (James Prinsep deciphered Ashoka's Brahmi in the 1830s), coins and texts such as the Arthashastra, Megasthenes' Indica and the Sangam poems`,
    prereqs: ["C05"], ext: [], sources: [A("Ancient Indian Literature and Inscriptions"), A("Society, Trade and Foreign Connections")],
  },
];
