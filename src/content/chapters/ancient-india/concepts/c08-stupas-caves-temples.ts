import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c08: Concept = {
  id: "C08",
  status: "approved",
  hook: {
    prompt: t`In the 19th century, French officials asked the ruler of Bhopal for leave to carry a carved stone gateway off to a museum in France. Some Englishmen wanted to do the same. In the end both settled for plaster copies. Which monument's gateway was it?`,
    reveal: t`The eastern gateway of the Great Stupa at **Sanchi**, near Bhopal. Shahjehan Begum, the ruler of Bhopal, kept the original at the site, where it still stands.`,
  },
  explanation: {
    intuition: [
      t`Ancient Indians built in stone to honour the Buddha, Jain teachers and the gods, and many buildings survive.`,
      t`Ashoka set up tall, polished stone **pillars**, crowned by carved animals such as the lions of Sarnath.`,
      t`A **stupa** is a solid mound built over **relics**, remains such as bones or ashes, of the Buddha or a revered monk.`,
      t`Monks also cut **caves** into hillsides: halls for prayer and rooms to live in.`,
      t`The caves at **Ajanta** are famous for paintings; those at **Ellora** include a whole temple cut from rock.`,
      t`The first Hindu **temples** were small shrines; later ones grew tall towers and halls.`,
    ],
    figure: F.monumentsMap,
    formal: [
      {
        title: "Mauryan pillars and capitals",
        figure: F.ashokanPillar,
        points: [
          t`Ashoka's pillars were cut from **Chunar sandstone**, from near Varanasi, and polished till they shone.`,
          t`Each tall shaft was one piece of stone; a carved animal **capital** (the top part) was fixed on it.`,
          t`The **Lion Capital** at Sarnath shows four lions back to back, on a base carved with animals and wheels.`,
          t`Each wheel is a **dharmachakra**, a 'wheel of dharma'; India adopted the capital as its emblem in 1950.`,
          t`A pillar at **Rampurva**, in Bihar, was crowned by a finely carved bull.`,
          t`The **Didarganj yakshi**, a polished stone woman holding a fly whisk, is often dated Mauryan; some scholars place it later.`,
        ],
      },
      {
        title: "The parts of a stupa",
        figure: F.stupaParts,
        points: [
          t`**Stupa** means 'mound'; relics, such as bones or ashes, were placed in a small box at its centre.`,
          t`The solid, half-round dome is the **anda**; no one goes inside it.`,
          t`On top sits the **harmika**, a balcony-like box, with a mast carrying an umbrella, the **chhatri**.`,
          t`A stone railing, the **vedika**, ringed the mound and set the sacred space apart.`,
          t`At Sanchi and Bharhut, carved gateways, the **toranas**, stood in the railing at the four directions.`,
          t`Worshippers walked round the mound clockwise, keeping it on their right, along the **pradakshina path**.`,
        ],
      },
      {
        title: "Sanchi, Bharhut and Amaravati",
        figure: F.stupaSites,
        points: [
          t`The **Great Stupa at Sanchi**, near Bhopal, was begun in brick under Ashoka.`,
          t`In later centuries it was enlarged and cased in stone, and its four carved gateways were added.`,
          t`Inscriptions record gifts from kings, guilds, monks and nuns; the ivory workers of Vidisha gave part of one gateway.`,
          t`The Begums of Bhopal paid for its preservation; **John Marshall**, of the Archaeological Survey, restored it and wrote volumes on it.`,
          t`**Bharhut**, in Madhya Pradesh, was another early stupa with richly carved railings.`,
          t`The **Amaravati** stupa, in Andhra Pradesh, was not kept in place: many carved slabs were taken to Madras, Calcutta and London.`,
        ],
      },
      {
        title: "Showing the Buddha",
        figure: F.buddhaSymbols,
        points: [
          t`The early sculptors at Sanchi and Bharhut did not show the Buddha in human form.`,
          t`They showed his presence through symbols instead.`,
          t`An empty seat stood for his meditation, and a tree for his enlightenment.`,
          t`A **wheel** stood for his first sermon at Sarnath, and a stupa for his death, the mahaparinibbana.`,
          t`Not every carving is Buddhist: the **shalabhanjika**, a woman holding a tree, was an auspicious figure of popular belief.`,
          t`Images of the Buddha in human form appear by about the first century CE, at Mathura and in Gandhara.`,
        ],
      },
      {
        title: "Schools of sculpture",
        figure: F.sculptureSchools,
        points: [
          t`Three schools flourished in the centuries around the start of the Common Era (CE).`,
          t`**Gandhara**, in the north-west, shows Greek and Roman influence, with wavy hair and heavy robes.`,
          t`Its sculptors often worked in grey **schist**, a dark stone; the Kushana kings were among its patrons.`,
          t`**Mathura** grew from local styles; its sculptors used spotted **red sandstone**.`,
          t`Mathura made images for Buddhists, Jainas and Hindus alike.`,
          t`**Amaravati**, in the Krishna valley, is known for carvings in a pale limestone, often called white marble.`,
        ],
      },
      {
        title: "Rock-cut caves",
        figure: F.cavePlans,
        points: [
          t`A **rock-cut** cave is hollowed out of a hillside, not built up from blocks or bricks.`,
          t`Among the earliest are caves in the **Barabar hills** near Gaya, cut on Ashoka's orders for **Ajivika** monks.`,
          t`A **chaitya** is a prayer hall, with a small stupa at its far end.`,
          t`A **vihara** is a monastery: small cells, where monks lived, ring a central hall or court.`,
          t`From about the second century BCE, Buddhists cut chaityas and viharas into the western Deccan's hills.`,
          t`The great chaitya at **Karle** and the halls at **Bhaja**, in Maharashtra, are famous examples.`,
        ],
      },
      {
        title: "Ajanta, Ellora and Elephanta",
        figure: F.maharashtraCaves,
        points: [
          t`**Ajanta**, in Maharashtra, is a group of Buddhist caves, most of them viharas.`,
          t`Cut over centuries, they hold paintings, many from the fifth century CE, of **Jataka tales**, stories of the Buddha's earlier lives.`,
          t`**Ellora**, also in Maharashtra, has Buddhist, Hindu and Jain caves side by side.`,
          t`Its **Kailasa temple**, a temple of Shiva, was cut out of one mass of rock, from the top down.`,
          t`It dates from the eighth century and is credited to the Rashtrakuta king Krishna I.`,
          t`**Elephanta**, an island near Mumbai, has a rock-cut cave temple of Shiva.`,
        ],
      },
      {
        title: "The first Hindu temples",
        figure: F.templeParts,
        points: [
          t`The heart of a temple is the **garbhagriha**, a small room where the main image is kept.`,
          t`A tower, the **shikhara**, rose above it; a hall in front, the **mandapa**, was where people gathered.`,
          t`The **Dashavatara temple at Deogarh**, in Uttar Pradesh, is a Gupta-period temple of Vishnu, an early example of the northern style.`,
          t`The temple at **Bhitargaon**, also in Uttar Pradesh, was built mainly of baked brick about 1,500 years ago.`,
          t`At **Mahabalipuram**, the Pallavas carved small temples, the **rathas**, each from a single rock.`,
          t`Its **Shore Temple** came later and was built up from cut stone blocks.`,
        ],
      },
      {
        title: "Nagara and Dravida",
        figure: F.templeStyles,
        points: [
          t`Temples came to be built in two main styles, named for their regions.`,
          t`**Nagara** temples are found mainly between the Himalayas and the Vindhyas, in north India.`,
          t`A Nagara temple has a curved **shikhara** that tapers to the top.`,
          t`**Dravida** temples are found mainly in the south; their tower rises in stepped storeys, like a pyramid.`,
          t`Later Dravida temples have tall gateways, called **gopurams**, in their outer walls.`,
          t`Do not confuse Ellora's rock-cut Kailasa with the **Kailasanatha temple** at Kanchipuram, which is built of stone blocks.`,
        ],
      },
    ],
    worked: {
      figure: F.stupaWorked,
      prompt: t`A student walks up to the Great Stupa at Sanchi. Name each part she sees: (a) a carved stone gateway; (b) a stone fence round the mound; (c) the path she walks round it on; (d) the solid dome; (e) the box and umbrella on its top.`,
      steps: [
        t`(a) The carved gateway is a **torana**; Sanchi has four, one at each direction.`,
        t`(b) The stone fence is the **vedika**, the railing that marks off the sacred space.`,
        t`(c) She walks clockwise along the **pradakshina path**, keeping the mound on her right.`,
        t`(d) The solid dome over the relics is the **anda**; (e) on top are the **harmika** and the **chhatri**.`,
      ],
      answer: t`Torana, vedika, pradakshina path, anda, then harmika and chhatri.`,
    },
    visualSpec: t`A stupa that builds up part by part (anda, harmika, chhatri, vedika, toranas), then a temple that adds a garbhagriha, shikhara and mandapa.`,
  },
  misconceptions: [
    {
      id: "C08-M1",
      mistake: "Swaps the chaitya and the vihara: thinks the chaitya is where monks lived and the vihara the prayer hall.",
      remediation: "A chaitya is a prayer hall with a small stupa at its far end. A vihara is a monastery, with cells where monks lived.",
      fallback: { kind: "concept", id: "C04" },
    },
    {
      id: "C08-M2",
      mistake: "Thinks a stupa is a hollow shrine that worshippers enter to pray before an image.",
      remediation: "A stupa is a solid mound built over relics. Worshippers walked round it clockwise along the pradakshina path; no one goes inside.",
      fallback: { kind: "concept", id: "C04" },
    },
    {
      id: "C08-M3",
      mistake: "Thinks the early carvings at Sanchi and Bharhut showed the Buddha in human form.",
      remediation: "The early sculptors did not show the Buddha in human form; they used symbols: an empty seat, a tree, a wheel, a stupa. Images in human form came later, at Mathura and Gandhara.",
      fallback: { kind: "concept", id: "C04" },
    },
    {
      id: "C08-M4",
      mistake: "Swaps Gandhara and Mathura: gives Mathura the grey schist and Greek style of Gandhara.",
      remediation: "Gandhara's sculptors, influenced by Greek art, often used grey schist. Mathura's grew from local styles and used red sandstone.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M5",
      mistake: "Swaps Ajanta and Ellora: thinks Ajanta holds the Hindu and Jain caves and the Kailasa temple, and Ellora only Buddhist ones.",
      remediation: "Ajanta's caves are Buddhist and famous for their paintings. Ellora has Buddhist, Hindu and Jain caves, including the Kailasa temple.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M6",
      mistake: "Mixes up rock-cut and built monuments: which were carved from one rock and which were built of blocks.",
      remediation: "Ellora's Kailasa and Mahabalipuram's rathas were each carved from a single rock. The Shore Temple and Kanchipuram's Kailasanatha were built up from cut stone.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M7",
      mistake: "Swaps the Nagara and Dravida styles: their regions or their towers.",
      remediation: "Nagara temples, such as Deogarh's, are mainly in the north, with a curved shikhara. Dravida temples are mainly in the south, with a stepped, pyramid-like tower.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M8",
      mistake: "Dates the whole of the Great Stupa at Sanchi, with its stone casing and gateways, to Ashoka.",
      remediation: "Sanchi was begun in brick under Ashoka. It was enlarged and cased in stone later, and its carved gateways were added after that.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M9",
      mistake: "Mixes up the parts of a temple: takes the garbhagriha for the hall where people gather.",
      remediation: "The garbhagriha is the small inner room where the main image is kept. The mandapa is the hall in front, where people gather.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M10",
      mistake: "Credits the Guptas with every great work of early art, whatever its age or dynasty.",
      remediation: "The Gupta age built temples such as Deogarh's. But the first Buddha images came earlier, Ajanta's caves were cut over centuries, and Ellora's Kailasa is Rashtrakuta work.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C08-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/ancient-india/practice c315c452" },
      stem: t`Which one of the following pairs of a term and its meaning is correctly matched?`,
      verify: { kind: "value", inputs: {  }, params: { q: "terms" } },
      options: [
        { key: "A", text: t`Torana: a carved stone gateway leading to a stupa`, correct: true, value: "torana_gateway" },
        { key: "B", text: t`Chaitya: a monastery where monks lived in small cells`, correct: false, misconceptionId: "C08-M1", value: "chaitya_monastery" },
        { key: "C", text: t`Stupa: a hall that worshippers enter to see an image`, correct: false, misconceptionId: "C08-M2", value: "stupa_hall_image" },
        { key: "D", text: t`Garbhagriha: the hall where worshippers gather to pray`, correct: false, misconceptionId: "C08-M9", value: "garbhagriha_hall" },
      ],
      solution: {
        steps: [
          t`A torana is a carved stone gateway set in the railing round a stupa.`,
          t`A chaitya is a prayer hall; monks lived in the cells of a vihara.`,
          t`A stupa is a solid mound over relics, and the garbhagriha is a temple's small inner room.`,
        ],
      },
    },
    {
      id: "C08-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/ancient-india/practice 69c58309" },
      stem: t`Which one of the following statements about the Great Stupa at Sanchi is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "sanchi" } },
      options: [
        { key: "A", text: t`Its stone casing and its four carved gateways date from Ashoka's reign.`, correct: false, misconceptionId: "C08-M8", value: "all_ashokan" },
        { key: "B", text: t`Its gateway carvings show the Buddha in human form, teaching.`, correct: false, misconceptionId: "C08-M3", value: "buddha_human_form" },
        { key: "C", text: t`Pilgrims went inside its dome to pray before an image of the Buddha.`, correct: false, misconceptionId: "C08-M2", value: "enter_dome_image" },
        { key: "D", text: t`Inscriptions on it record gifts from guilds, monks and nuns.`, correct: true, value: "donor_inscriptions" },
      ],
      solution: {
        steps: [
          t`Inscriptions at Sanchi record gifts from kings, guilds, monks and nuns; the ivory workers of Vidisha gave part of a gateway.`,
          t`It was begun in brick under Ashoka; its stone casing and carved gateways came in later centuries.`,
          t`The gateways use symbols, not a human figure, for the Buddha, and the mound is solid, walked round, not entered.`,
        ],
      },
    },
    {
      id: "C08-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/ancient-india/practice 25b687c2" },
      stem: t`Which one of the following statements about early Buddhist sculpture is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "schools" } },
      options: [
        { key: "A", text: t`Mathura's images of the Buddha were carved in grey schist, in Greek style.`, correct: false, misconceptionId: "C08-M4", value: "mathura_grey_schist" },
        { key: "B", text: t`Mathura's sculptors first carved the Buddha in human form under the Guptas.`, correct: false, misconceptionId: "C08-M10", value: "first_images_gupta" },
        { key: "C", text: t`Bharhut's railing carvings, like Mathura's images, show the Buddha in human form.`, correct: false, misconceptionId: "C08-M3", value: "bharhut_human_form" },
        { key: "D", text: t`At Mathura, sculptors carved images of the Buddha in red sandstone.`, correct: true, value: "mathura_red_sandstone" },
      ],
      solution: {
        steps: [
          t`Mathura's sculptors worked in spotted red sandstone and made images of the Buddha.`,
          t`Grey schist and Greek influence mark Gandhara, not Mathura.`,
          t`Such images came long before the Guptas; Bharhut's carvings, still earlier, use symbols for the Buddha.`,
        ],
      },
    },
    {
      id: "C08-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/ancient-india/practice 452a30f6" },
      stem: t`Which one of the following statements about the caves at Ajanta is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "ajanta" } },
      options: [
        { key: "A", text: t`They were all cut under the Gupta kings, in the fifth century CE.`, correct: false, misconceptionId: "C08-M10", value: "all_gupta_fifth_century" },
        { key: "B", text: t`Most of them are chaityas, cut with cells for the monks to live in.`, correct: false, misconceptionId: "C08-M1", value: "mostly_chaityas_cells" },
        { key: "C", text: t`Their paintings tell Jataka tales of the Buddha's earlier lives.`, correct: true, value: "jataka_paintings" },
        { key: "D", text: t`They include Hindu and Jain shrines, such as the Kailasa temple.`, correct: false, misconceptionId: "C08-M5", value: "hindu_jain_kailasa" },
      ],
      solution: {
        steps: [
          t`Ajanta's paintings show Jataka tales, stories of the Buddha's earlier lives.`,
          t`Its caves are Buddhist, cut over centuries, and most are viharas, where monks lived.`,
          t`The Kailasa temple and the Hindu and Jain caves are at Ellora.`,
        ],
      },
    },
    {
      id: "C08-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/ancient-india/2017 Sep 1319f1cf" },
      stem: t`Which one of the following statements about early Indian temples is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "temples" } },
      options: [
        { key: "A", text: t`The Shore Temple at Mahabalipuram was carved out of one huge rock.`, correct: false, misconceptionId: "C08-M6", value: "shore_temple_one_rock" },
        { key: "B", text: t`Nagara temples of north India have a curved shikhara over the shrine.`, correct: true, value: "nagara_north_curved" },
        { key: "C", text: t`The Dashavatara temple at Deogarh is in the Dravida style of the south.`, correct: false, misconceptionId: "C08-M7", value: "deogarh_dravida" },
        { key: "D", text: t`The garbhagriha is the hall in front of the shrine, where people gather.`, correct: false, misconceptionId: "C08-M9", value: "garbhagriha_assembly" },
      ],
      solution: {
        steps: [
          t`Nagara temples, found mainly between the Himalayas and the Vindhyas, have a curved shikhara.`,
          t`Deogarh's Dashavatara temple is a north Indian Gupta-period temple, not a Dravida one.`,
          t`The garbhagriha is the small inner room; the Shore Temple was built up from cut stone blocks.`,
        ],
      },
    },
    {
      id: "C08-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/ancient-india/2026 Sep 2edcb61f" },
      stem: t`Which one of the following statements about the Kailasa temple at Ellora is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "kailasa" } },
      options: [
        { key: "A", text: t`It was cut under the Gupta kings, in the fifth century CE.`, correct: false, misconceptionId: "C08-M10", value: "gupta_fifth_century" },
        { key: "B", text: t`It is a Buddhist prayer hall, like the other caves at Ellora.`, correct: false, misconceptionId: "C08-M5", value: "buddhist_hall" },
        { key: "C", text: t`It is a temple of Shiva, made under a Rashtrakuta king.`, correct: true, value: "shiva_rashtrakuta" },
        { key: "D", text: t`It was built up from cut stone blocks, laid course by course.`, correct: false, misconceptionId: "C08-M6", value: "built_of_blocks" },
      ],
      solution: {
        steps: [
          t`Ellora's Kailasa temple was cut out of one mass of rock, from the top down.`,
          t`It dates from the eighth century and is credited to the Rashtrakuta king Krishna I, not the Guptas.`,
          t`It is a temple of Shiva; Ellora has Buddhist, Hindu and Jain caves side by side.`,
        ],
      },
    },
  ],
};
