import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c06: Concept = {
  id: "C06",
  status: "approved",
  hook: {
    prompt: t`Gold coins of Roman emperors, minted about 2,000 years ago, keep turning up in hoards in south India, thousands of kilometres from Rome. What were the Romans buying?`,
    reveal: t`Above all, pepper from south India's forests. The Romans valued it so much that it was called **black gold**, and many Roman gold coins found in south India are traces of this trade.`,
  },
  explanation: {
    intuition: [
      t`After the Mauryas, several kingdoms ruled different regions of the subcontinent at the same time.`,
      t`In the north-west, Greek kings called the **Indo-Greeks** ruled, and later the **Kushanas** from Central Asia.`,
      t`The most famous Kushana king was **Kanishka**; the **Shakas** ruled parts of western India.`,
      t`In the Deccan the **Satavahanas** ruled; their best-known king was **Gautamiputra Satakarni**.`,
      t`In the far south, Tamil poems called **Sangam** poems describe the **Chera**, **Chola** and **Pandya** chiefs.`,
      t`Trade flourished: Roman ships came for pepper, and the silk routes carried Chinese silk westward.`,
    ],
    figure: F.postMauryanMap,
    formal: [
      {
        title: "After the Mauryas",
        figure: F.afterMauryas,
        points: [
          t`After Pushyamitra Shunga overthrew the last Maurya king, the **Shungas** and then the **Kanvas** ruled Magadha.`,
          t`The **Indo-Greeks** were Greek kings who ruled the north-western subcontinent from about the second century BCE.`,
          t`Their best-known king, **Menander**, is called **Milinda** in Buddhist texts.`,
          t`The **Milindapanho** ('questions of Milinda') records his questions to a Buddhist monk, **Nagasena**.`,
          t`NCERT says the first coins to bear the **names and images** of rulers were issued by the Indo-Greeks.`,
        ],
      },
      {
        title: "Coins and kings",
        figure: F.coinsPostMaurya,
        points: [
          t`Earlier **punch-marked coins** of silver and copper, used under the Mauryas too, carried stamped symbols.`,
          t`They did not carry a ruler's name or portrait.`,
          t`NCERT says the first gold coins were issued, c. first century CE, by the **Kushanas**.`,
          t`Kushana gold coins were virtually identical in weight to those of the Roman emperors of the time.`,
          t`The **Guptas**, who rose later, in the fourth century CE, issued some of the most spectacular gold coins.`,
        ],
      },
      {
        title: "The Shakas and Rudradaman",
        figure: F.sudarshanaLake,
        points: [
          t`The **Shakas** were a people from Central Asia who set up kingdoms in the north-west and west.`,
          t`**Rudradaman** was one of the best-known Shaka rulers; his lands included present-day Gujarat.`,
          t`His deeds are recorded in **Sanskrit**, not Prakrit, on a rock at **Junagadh**, in the second century CE.`,
          t`It says the **Sudarshana lake**, a reservoir, had been built by a local governor under the Mauryas.`,
          t`A storm broke its embankments; Rudradaman claimed he had it repaired without taxing his subjects.`,
          t`Another inscription on the same rock, c. fifth century, tells of a Gupta ruler repairing it again.`,
        ],
      },
      {
        title: "The Kushanas",
        figure: F.kushanaMap,
        points: [
          t`The **Kushanas** ruled Central Asia and north-west India about 2,000 years ago.`,
          t`Their two major centres of power were **Peshawar** and **Mathura**; Taxila was in their kingdom too.`,
          t`**Kanishka** was the most famous Kushana ruler, but **Kujula Kadphises** founded the empire.`,
          t`Buddhist tradition says Kanishka called a council; the poet **Ashvaghosha**, who wrote the Buddhacharita, lived at his court.`,
          t`Many Kushana rulers took the title **devaputra**, 'son of god', possibly inspired by Chinese 'sons of heaven'.`,
          t`Colossal statues of Kushana rulers stood in a shrine at **Mat**, near Mathura; the art of this age comes up again with stupas and temples.`,
        ],
      },
      {
        title: "The Satavahanas",
        figure: F.satavahanaMap,
        points: [
          t`The **Satavahanas** became powerful in the Deccan and western India.`,
          t`A major capital was **Pratishthana**, present-day **Paithan** in Maharashtra.`,
          t`They were called lords of the **dakshinapatha**, 'the route leading to the south'.`,
          t`Their best-known ruler was **Gautamiputra Satakarni**, though not the dynasty's founder.`,
          t`We know of him from an inscription at **Nashik**, made on behalf of his mother, **Gautami Balashri**.`,
        ],
      },
      {
        title: "Names from mothers",
        figure: F.metronymic,
        points: [
          t`A **metronymic** is a name drawn from one's mother's name.`,
          t`Many Satavahana kings had one: Gautami-putra means 'son of Gautami'.`,
          t`This suggests mothers were important, but NCERT warns against reading too much into it.`,
          t`Succession to the Satavahana throne was generally **patrilineal**, that is, through the male line.`,
          t`Many women who married Satavahana kings kept names drawn from their fathers' gotra.`,
        ],
      },
      {
        title: "The Sangam poems",
        figure: F.sangamSouth,
        points: [
          t`The **Sangam** poems are early poems in **Tamil**; NCERT's Class 6 book dates them to about 2,300 years ago.`,
          t`They are called Sangam after the assemblies (sangams) of poets traditionally held in **Madurai**.`,
          t`They tell of the **muvendar**, 'three chiefs': the heads of the **Chera**, **Chola** and **Pandya** families.`,
          t`Each chief had two centres of power, one inland and one on the coast.`,
          t`**Puhar** (Kaveripattinam) was the Chola port, and **Madurai** the Pandya capital.`,
          t`NCERT's Class 6 book says the chiefs did not collect regular taxes; they received gifts and took tribute.`,
        ],
      },
      {
        title: "Two later Tamil epics",
        points: [
          t`Two Tamil epics were composed later than the Sangam poems.`,
          t`**Silappadikaram**, by **Ilango**, tells of Kovalan, a merchant of Puhar, and his wife **Kannagi**.`,
          t`In Madurai, Kovalan was wrongly accused of theft and put to death on the Pandya king's orders.`,
          t`**Manimekalai**, by **Sattanar**, tells the story of Kovalan's daughter.`,
        ],
      },
      {
        title: "Trade with the Romans",
        figure: F.romanTrade,
        points: [
          t`South India was famous for spices, especially **pepper**, and for precious stones.`,
          t`The Romans valued pepper so much that it was called **black gold**.`,
          t`Many **Roman gold coins** have been found in south India.`,
          t`**Arikamedu**, near Pondicherry, was a coastal settlement where ships unloaded goods from distant lands.`,
          t`Finds there include **amphorae**, tall jars for wine or oil, and stamped red pottery from the Mediterranean.`,
          t`The **Periplus of the Erythraean Sea**, a Greek guide for sailors, describes trade at Indian ports.`,
        ],
      },
      {
        title: "The silk routes",
        figure: F.silkRoutes,
        points: [
          t`The **silk routes** carried Chinese silk **westward**, towards West Asia and Rome.`,
          t`There were several of them, over land and by sea, joining Asia with Europe and northern Africa.`,
          t`Chinese pottery, and textiles and spices from India and South-east Asia, travelled the same routes.`,
          t`The **Kushanas** controlled parts of them; a branch ran down to seaports at the mouth of the Indus.`,
          t`From those ports silk was shipped west to the Roman Empire.`,
        ],
      },
    ],
    worked: {
      prompt: t`Each source below tells us about a people of this age. Say who: (a) the Milindapanho; (b) an inscription at Nashik made for Gautami Balashri; (c) Mediterranean jars dug up at Arikamedu; (d) Silappadikaram.`,
      steps: [
        t`(a) The Milindapanho records the questions of **Milinda**, that is Menander, the Indo-Greek king, to the monk Nagasena.`,
        t`(b) The Nashik inscription praises her son, **Gautamiputra Satakarni**, the best-known Satavahana king.`,
        t`(c) Amphorae at Arikamedu show goods from the **Mediterranean**, unloaded at a south Indian coastal settlement.`,
        t`(d) Silappadikaram, a later Tamil epic, tells of Kovalan of Puhar and the **Pandya** king's court at Madurai.`,
      ],
      answer: t`(a) the Indo-Greeks (Menander), (b) the Satavahanas, (c) trade with the Roman world, (d) the Tamil kingdoms of the far south.`,
    },
    visualSpec: t`A map of the subcontinent about 2,000 years ago: tapping a region shows who ruled there (Kushanas, Shakas, Satavahanas, the muvendar), and arrows trace the silk and pepper trade.`,
  },
  misconceptions: [
    {
      id: "C06-M1",
      mistake: "Takes a dynasty's best-known king for its founder: Kanishka for the Kushanas, Gautamiputra Satakarni for the Satavahanas.",
      remediation: "The best-known king is not always the first. Kanishka was the most famous Kushana ruler, but Kujula Kadphises founded the empire; Gautamiputra Satakarni was not the first Satavahana either.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M2",
      mistake: "Credits the Kushanas, known for their gold coins, with the first coins bearing rulers' names and images.",
      remediation: "NCERT says the first coins to bear rulers' names and images were issued by the Indo-Greeks. The Kushanas came later and are credited with the first gold coins.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M3",
      mistake: "Thinks the Mauryas' punch-marked coins carried the names and portraits of kings.",
      remediation: "Punch-marked coins of silver and copper carried stamped symbols, not rulers' names or portraits. NCERT credits the Indo-Greeks with the first coins bearing rulers' names and images.",
      fallback: { kind: "concept", id: "C03" },
    },
    {
      id: "C06-M4",
      mistake: "Mixes up which dynasty ruled where (in fact the Kushanas held the north-west, the Shakas the west, the Satavahanas the Deccan).",
      remediation: "The Kushanas ruled Central Asia and the north-west, from Peshawar and Mathura, and controlled parts of the silk routes. The Satavahanas ruled the Deccan from Pratishthana (Paithan).",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M5",
      mistake: "Reads the Satavahana metronymics as proof that the throne passed through the mother's line.",
      remediation: "Names like Gautami-putra ('son of Gautami') show mothers were important, but NCERT says succession to the Satavahana throne was generally patrilineal, through the male line.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M6",
      mistake: "Mixes up the languages of this age's records: Rudradaman's inscription in Prakrit, or the Sangam poems in Sanskrit.",
      remediation: "Rudradaman's inscription at Junagadh is in Sanskrit, unlike Ashoka's Prakrit edicts. The Sangam poems are in Tamil.",
      fallback: { kind: "concept", id: "C05" },
    },
    {
      id: "C06-M7",
      mistake: "Reverses the silk trade, thinking silk went east from Europe to China.",
      remediation: "Silk came from China. The silk routes carried Chinese silk westward, towards West Asia and the Roman Empire.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M8",
      mistake: "Pulls the Gupta age back into the centuries after the Mauryas: Gupta coins, Kalidasa or Gupta kings placed earlier.",
      remediation: "The Guptas rose in the fourth century CE, after the age of Kanishka, Rudradaman and Gautamiputra Satakarni. The Gupta repair of the Sudarshana lake came after Rudradaman's, and Kalidasa was not at Kanishka's court.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M9",
      mistake: "Assumes every ruler of this age raised regular taxes, like the kings of Magadha.",
      remediation: "NCERT says the Sangam chiefs did not collect regular taxes; they received gifts and took tribute. Rudradaman claimed he repaired the Sudarshana lake without taxing his subjects.",
      fallback: { kind: "concept", id: "C03" },
    },
    {
      id: "C06-M10",
      mistake: "Pictures the Silk Route as one single road over land.",
      remediation: "There were several silk routes, over land and by sea, joining Asia with Europe and northern Africa.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C06-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/ancient-india/2024 Apr 5ecef4f9" },
      stem: t`As NCERT's history book puts it, the first coins to bear the names and images of rulers were issued by the`,
      verify: { kind: "value", inputs: {  }, params: { q: "coins" } },
      options: [
        { key: "A", text: t`Kushanas`, correct: false, misconceptionId: "C06-M2", value: "kushanas" },
        { key: "B", text: t`Mauryas`, correct: false, misconceptionId: "C06-M3", value: "mauryas" },
        { key: "C", text: t`Guptas`, correct: false, misconceptionId: "C06-M8", value: "guptas" },
        { key: "D", text: t`Indo-Greeks`, correct: true, value: "indo_greeks" },
      ],
      solution: {
        steps: [
          t`NCERT says the first coins to bear the names and images of rulers were issued by the Indo-Greeks.`,
          t`The Mauryas used punch-marked coins with symbols, not names or portraits.`,
          t`The Kushanas and, later, the Guptas issued gold coins, after the Indo-Greeks.`,
        ],
      },
    },
    {
      id: "C06-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/ancient-india/2023 Apr 9cf0506a" },
      stem: t`Which one of the following statements about the Kushanas is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "kushanas" } },
      options: [
        { key: "A", text: t`Huge statues of Kushana rulers were found at Mat, near Mathura.`, correct: true, value: "statues_at_mat" },
        { key: "B", text: t`Kanishka founded the Kushana empire and was its first king.`, correct: false, misconceptionId: "C06-M1", value: "kanishka_founder" },
        { key: "C", text: t`The poet Kalidasa lived at the court of Kanishka.`, correct: false, misconceptionId: "C06-M8", value: "kalidasa_at_court" },
        { key: "D", text: t`They ruled the Deccan from their capital, Pratishthana, present-day Paithan.`, correct: false, misconceptionId: "C06-M4", value: "ruled_from_paithan" },
      ],
      solution: {
        steps: [
          t`Colossal statues of Kushana rulers were found in a shrine at Mat, near Mathura.`,
          t`Kanishka was the most famous Kushana king, but Kujula Kadphises founded the empire.`,
          t`Kalidasa belongs to the later Gupta age, and Pratishthana was the Satavahana capital.`,
        ],
      },
    },
    {
      id: "C06-Q3",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about the Shaka ruler Rudradaman's inscription at Junagadh is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "junagadh" } },
      options: [
        { key: "A", text: t`It says he had the Sudarshana lake repaired after a storm.`, correct: true, value: "repaired_after_storm" },
        { key: "B", text: t`It says a Gupta king had repaired the lake before him.`, correct: false, misconceptionId: "C06-M8", value: "gupta_repair_before" },
        { key: "C", text: t`It says he raised a new tax on his subjects to pay for the repairs.`, correct: false, misconceptionId: "C06-M9", value: "new_tax_for_repair" },
        { key: "D", text: t`It is in Prakrit, the language of Ashoka's edicts.`, correct: false, misconceptionId: "C06-M6", value: "prakrit_inscription" },
      ],
      solution: {
        steps: [
          t`Rudradaman's inscription, in Sanskrit, says a storm broke the Sudarshana lake's embankments and he had them repaired.`,
          t`He claimed he did this without taxing his subjects.`,
          t`The Gupta repair, recorded on the same rock, came later, in about the fifth century.`,
        ],
      },
    },
    {
      id: "C06-Q4",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about the Satavahanas is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "satavahanas" } },
      options: [
        { key: "A", text: t`They ruled mainly the north-west, from centres at Peshawar and Mathura.`, correct: false, misconceptionId: "C06-M4", value: "ruled_north_west" },
        { key: "B", text: t`Many kings bore their mothers' names, yet succession was generally patrilineal.`, correct: true, value: "metronymic_patrilineal" },
        { key: "C", text: t`The throne usually passed through the mother's line, as names like Gautamiputra show.`, correct: false, misconceptionId: "C06-M5", value: "throne_through_mother" },
        { key: "D", text: t`Gautamiputra Satakarni, known from his mother's inscription at Nashik, founded the dynasty.`, correct: false, misconceptionId: "C06-M1", value: "gautamiputra_founder" },
      ],
      solution: {
        steps: [
          t`Many Satavahana kings bore metronymics, names from their mothers, such as Gautami-putra.`,
          t`Even so, succession to the throne was generally patrilineal, through the male line.`,
          t`Gautamiputra Satakarni was the best-known king, not the founder; the Satavahanas ruled the Deccan.`,
        ],
      },
    },
    {
      id: "C06-Q5",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about the Sangam poems is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "sangam" } },
      options: [
        { key: "A", text: t`They are in Tamil, and tell of the Chera, Chola and Pandya chiefs.`, correct: true, value: "tamil_muvendar" },
        { key: "B", text: t`They are Sanskrit poems praising the muvendar of the far south.`, correct: false, misconceptionId: "C06-M6", value: "sanskrit_poems" },
        { key: "C", text: t`They tell of the Satavahana kings, who ruled the Deccan from Pratishthana.`, correct: false, misconceptionId: "C06-M4", value: "tell_of_satavahanas" },
        { key: "D", text: t`They were composed at the court of the Gupta kings.`, correct: false, misconceptionId: "C06-M8", value: "gupta_court" },
      ],
      solution: {
        steps: [
          t`The Sangam poems are in Tamil and tell of the muvendar: the Chera, Chola and Pandya chiefs.`,
          t`They tell of the Tamil chiefs of the far south, not of the Satavahanas, who ruled the Deccan.`,
          t`The poems come from the far south, not from the Gupta court.`,
        ],
      },
    },
    {
      id: "C06-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/ancient-india/2024 Apr 751fd9e8" },
      stem: t`Which one of the following statements about the silk routes is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "silk" } },
      options: [
        { key: "A", text: t`The Satavahanas controlled most of them from their capital, Pratishthana.`, correct: false, misconceptionId: "C06-M4", value: "satavahanas_controlled" },
        { key: "B", text: t`They were one single road over land, with no routes by sea.`, correct: false, misconceptionId: "C06-M10", value: "single_land_road" },
        { key: "C", text: t`The Kushanas, rulers of the north-west, controlled parts of them.`, correct: true, value: "kushanas_controlled_parts" },
        { key: "D", text: t`They carried silk from Europe eastward, to be sold in China.`, correct: false, misconceptionId: "C06-M7", value: "silk_went_east" },
      ],
      solution: {
        steps: [
          t`The Kushanas, who ruled Central Asia and the north-west, controlled parts of the silk routes.`,
          t`The routes carried Chinese silk westward, and there were several, over land and by sea.`,
          t`The Satavahanas ruled the Deccan; NCERT names the Kushanas as the best-known rulers who controlled the Silk Route.`,
        ],
      },
    },
  ],
};
