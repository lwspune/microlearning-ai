import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c03: Concept = {
  id: "C03",
  status: "approved",
  hook: {
    prompt: t`A Buddhist text names sixteen great states, from Gandhara in the north-west to Anga in the east. In about two hundred years, one of them became the most powerful. Which one was it, and where?`,
    reveal: t`Magadha, in present-day Bihar. Its kings took over neighbours such as Anga, and its capital later moved from Rajagriha, a hill fort, to Pataliputra (Patna) on the Ganga.`,
  },
  explanation: {
    intuition: [
      t`From about the sixth century BCE, north India changed: states grew, towns rose and iron came into wider use.`,
      t`A **mahajanapada** was a 'great janapada': a large state, usually with its own capital city.`,
      t`Buddhist and Jaina texts name sixteen mahajanapadas.`,
      t`Most were ruled by kings; some, the **ganas** or **sanghas**, by many rulers together.`,
      t`Their rulers built fortified capitals, kept armies and collected regular taxes.`,
      t`Between the sixth and fourth centuries BCE, **Magadha**, in present-day Bihar, became the most powerful of them.`,
    ],
    figure: F.janapadasIdea,
    formal: [
      {
        title: "A turning point",
        figure: F.turningPoint,
        points: [
          t`Historians often see the sixth century BCE as a turning point in early Indian history.`,
          t`It is linked with early states, growing towns and a wider use of iron.`,
          t`**Iron** tools, such as ploughshares, helped farmers clear land and grow more crops.`,
          t`**Punch-marked coins**, pieces of silver or copper stamped with symbols, were among the earliest coins.`,
          t`Most of the major towns grew up along routes of communication, by rivers and roads.`,
          t`Many of these towns were capitals of mahajanapadas, often fortified with walls.`,
        ],
      },
      {
        title: "Sixteen mahajanapadas",
        figure: F.janapadasList,
        points: [
          t`A **janapada** was the land where a jana (a people or clan) settled; a mahajanapada was a great janapada.`,
          t`Buddhist and Jaina texts list sixteen mahajanapadas.`,
          t`The Buddhist list is in the **Anguttara Nikaya**; a Jaina text, the **Bhagavati Sutra**, gives another.`,
          t`The lists differ, but Vajji, Magadha, Kosala, Kuru, Panchala, Gandhara and Avanti appear often.`,
          t`They stretched from Gandhara and Kamboja in the north-west to Anga in the east.`,
          t`Many of them lay in the Ganga valley; Avanti lay in central India, around Ujjain.`,
        ],
      },
      {
        title: "Some capitals to know",
        figure: F.janapadaCapitals,
        points: [
          t`Magadha, in south Bihar: **Rajagriha**, called Rajagaha in Prakrit.`,
          t`Kosala: **Shravasti**.`,
          t`Vatsa: **Kaushambi**, near present-day Prayagraj.`,
          t`Avanti: **Ujjayini**, present-day Ujjain.`,
          t`Gandhara: **Taxila**, in the north-west, now in Pakistan.`,
          t`Vajji: **Vaishali**, north of the Ganga in Bihar.`,
        ],
      },
      {
        title: "Kingdoms and ganas",
        figure: F.kingdomGana,
        points: [
          t`Most mahajanapadas were kingdoms, each ruled by a **raja** (king).`,
          t`Some were **ganas** or **sanghas**: states ruled not by one ruler but by many.`,
          t`In a gana each of the rulers was called a raja, sometimes thousands of them together.`,
          t`The rajas met in **assemblies** and decided matters by discussion and debate.`,
          t`Women, **dasas** (slaves) and **kammakaras** (hired labourers) could not take part in these assemblies.`,
          t`The **Vajji**, ruled from Vaishali, was a gana; the **Lichchhavis** were one of its clans.`,
        ],
      },
      {
        title: "How the rajas ruled",
        figure: F.rajasRule,
        points: [
          t`Most mahajanapadas had a capital city; many capitals were fortified with huge walls of wood, brick or stone.`,
          t`Their rulers kept armies, and soldiers were paid regular salaries all year round.`,
          t`So, instead of depending on occasional gifts, as earlier rajas had, they collected **regular taxes**.`,
          t`The tax on crops was usually a sixth of the harvest, called **bhaga** (a share).`,
          t`Crafts persons, herders, hunters and gatherers paid taxes too, in labour, animals or forest produce; goods traded were taxed.`,
          t`From about the sixth century BCE, Brahmanas wrote the **Dharmasutras**: Sanskrit texts with rules for rulers and others.`,
        ],
      },
      {
        title: "Why Magadha grew strongest",
        figure: F.magadhaStrength,
        points: [
          t`Magadha's land was fertile, so its farms gave large harvests.`,
          t`Iron mines, in present-day Jharkhand, were within reach, for tools and weapons.`,
          t`Its forests had **elephants**, an important part of its army.`,
          t`The Ganga and its tributaries gave cheap and easy transport.`,
          t`Buddhist and Jaina writers also credit ambitious kings and their ministers.`,
          t`The best known of these kings are Bimbisara, Ajatashatru and Mahapadma Nanda.`,
        ],
      },
      {
        title: "Rajagriha to Pataliputra",
        figure: F.magadhaDynasties,
        points: [
          t`Magadha's first capital was **Rajagriha** (Rajgir), a fortified town among hills; the name means 'house of the king'.`,
          t`Later the capital moved to **Pataliputra** (present-day Patna), on the Ganga; it was the capital by the fourth century BCE.`,
          t`Bimbisara and his son Ajatashatru are usually placed in the **Haryanka** dynasty; Bimbisara added Anga, and Ajatashatru fought the Vajji.`,
          t`The **Shishunaga** dynasty came next, and then the **Nandas**, founded by Mahapadma Nanda.`,
          t`In 326 BCE Alexander of Macedon defeated Porus at the Hydaspes (Jhelum), but his army would not go beyond the Beas.`,
          t`The last Nanda king was overthrown by Chandragupta Maurya, who founded the Mauryan Empire.`,
        ],
      },
    ],
    worked: {
      prompt: t`A student's notes give three mahajanapadas, each with its capital and form of rule: (a) Avanti, Ujjayini, kingdom; (b) Vatsa, Kaushambi, kingdom; (c) Anga, Champa, gana. Which entry has an error?`,
      steps: [
        t`(a) Avanti was ruled by a king from Ujjayini, so this entry is right.`,
        t`(b) Vatsa was a kingdom with its capital at Kaushambi, so this entry is right too.`,
        t`(c) Anga's capital was Champa, but Anga was a kingdom, not a gana; Bimbisara of Magadha took it over.`,
        t`Ganas among the sixteen include the Vajji and the Malla, not Anga.`,
      ],
      answer: t`(c): Anga, with its capital at Champa, was a kingdom, not a gana.`,
    },
    visualSpec: t`A map of north India with the sixteen mahajanapadas: tapping each shows its capital and whether it was a kingdom or a gana, and a slider grows Magadha from the sixth to the fourth century BCE.`,
  },
  misconceptions: [
    {
      id: "C03-M1",
      mistake: "Thinks Pataliputra was Magadha's capital from the start.",
      remediation: "Magadha's first capital was Rajagriha, a fortified town among hills. The capital moved to Pataliputra later; it was the capital by the fourth century BCE.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M2",
      mistake: "Confuses Magadha with its neighbour the Vajji: gives one the other's capital or form of rule.",
      remediation: "Magadha was a kingdom, ruled from Rajagriha. The Vajji was a gana, ruled by many rajas together from Vaishali.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M3",
      mistake: "Thinks the Vajji, like most mahajanapadas, had one raja whose son succeeded him.",
      remediation: "The Vajji was a gana or sangha: many rulers, each called a raja, ruled together and decided matters in an assembly.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M4",
      mistake: "Thinks a gana was a democracy in which every adult, women included, had a say.",
      remediation: "In a gana only the rajas met in the assembly. Women, dasas (slaves) and kammakaras (hired labourers) could not take part.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M5",
      mistake: "Thinks every mahajanapada was a kingdom ruled by one raja.",
      remediation: "Most mahajanapadas were kingdoms, but some, such as the Vajji, were ganas ruled by many rajas together.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M6",
      mistake: "Thinks Magadha's rise began with the Mauryas.",
      remediation: "Magadha became the most powerful mahajanapada between the sixth and fourth centuries BCE, under kings such as Bimbisara, Ajatashatru and Mahapadma Nanda, before the Mauryas.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M7",
      mistake: "Thinks the earliest Indian coins were gold coins bearing a king's name and portrait.",
      remediation: "Among the earliest coins, from about the sixth century BCE, were punch-marked coins of silver and copper, stamped with symbols rather than names.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M8",
      mistake: "Thinks the new towns of the sixth century BCE grew up away from the capitals of the mahajanapadas.",
      remediation: "Many of the new towns were themselves capitals of mahajanapadas, often fortified, and most major towns lay on routes of communication.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M9",
      mistake: "Pictures the mahajanapadas like the Rig Vedic age: rajas without towns, armies or regular taxes, living on gifts.",
      remediation: "Earlier Vedic rajas depended on occasional gifts, but the rulers of the mahajanapadas built fortified capitals, kept armies and collected regular taxes.",
      fallback: { kind: "concept", id: "C02" },
    },
    {
      id: "C03-M10",
      mistake: "Swaps the capitals of the neighbouring mahajanapadas Kosala and Vatsa.",
      remediation: "Kosala's capital was Shravasti; Vatsa's was Kaushambi, near present-day Prayagraj.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C03-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/ancient-india/2025 Apr a08694d0" },
      stem: t`Which one of the following statements about the Vajji mahajanapada is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "vajji" } },
      options: [
        { key: "A", text: t`It was a kingdom ruled from Rajagriha, a fortified hill town.`, correct: false, misconceptionId: "C03-M2", value: "vajji_rajagriha" },
        { key: "B", text: t`It was a gana: all its men and women voted in the assembly.`, correct: false, misconceptionId: "C03-M4", value: "all_voted" },
        { key: "C", text: t`It was a gana: many rajas ruled together, from Vaishali.`, correct: true, value: "gana_vaishali" },
        { key: "D", text: t`It was a kingdom: one raja ruled, and his son came after him.`, correct: false, misconceptionId: "C03-M3", value: "vajji_one_king" },
      ],
      solution: {
        steps: [
          t`The Vajji was a gana: many rulers, each called a raja, ruled together from Vaishali.`,
          t`Only the rajas met in its assembly; women, dasas and kammakaras could not take part.`,
          t`Rajagriha was the capital of Magadha, a kingdom.`,
        ],
      },
    },
    {
      id: "C03-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/ancient-india/2024 Sep 02d9bef7" },
      stem: t`In the sixth century BCE, which one of the following mahajanapadas is correctly matched with its capital?`,
      verify: { kind: "value", inputs: {  }, params: { q: "capitals" } },
      options: [
        { key: "A", text: t`Kosala – Kaushambi`, correct: false, misconceptionId: "C03-M10", value: "kosala_kaushambi" },
        { key: "B", text: t`Vajji – Rajagriha`, correct: false, misconceptionId: "C03-M2", value: "vajji_rajagriha_pair" },
        { key: "C", text: t`Gandhara – Taxila`, correct: true, value: "gandhara_taxila" },
        { key: "D", text: t`Magadha – Pataliputra`, correct: false, misconceptionId: "C03-M1", value: "magadha_pataliputra" },
      ],
      solution: {
        steps: [
          t`Gandhara's capital was Taxila, in the north-west.`,
          t`In the sixth century BCE Magadha's capital was Rajagriha; Pataliputra became its capital later.`,
          t`Kaushambi was Vatsa's capital (Kosala's was Shravasti), and the Vajji ruled from Vaishali.`,
        ],
      },
    },
    {
      id: "C03-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/ancient-india/2024 Apr b8767cd4" },
      stem: t`Consider the following statements about north India from about the sixth century BCE: (1) Many of the new towns were capitals of mahajanapadas, often fortified. (2) Punch-marked coins of silver and copper were among the earliest coins used. Which of the statements given above is/are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "sixth" } },
      options: [
        { key: "A", text: t`1 only`, correct: false, misconceptionId: "C03-M7", value: "one_only" },
        { key: "B", text: t`2 only`, correct: false, misconceptionId: "C03-M8", value: "two_only" },
        { key: "C", text: t`Neither 1 nor 2`, correct: false, misconceptionId: "C03-M9", value: "neither_true" },
        { key: "D", text: t`Both 1 and 2`, correct: true, value: "both_true" },
      ],
      solution: {
        steps: [
          t`Statement 1 is correct: many of the new towns were capitals of mahajanapadas, often fortified.`,
          t`Statement 2 is correct: punch-marked coins of silver and copper were among the earliest coins.`,
          t`These coins were stamped with symbols, not with kings' names or portraits.`,
        ],
      },
    },
    {
      id: "C03-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/ancient-india/practice d90b4b49" },
      stem: t`Which one of the following statements about the rise of Magadha is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "rise" } },
      options: [
        { key: "A", text: t`Bimbisara ruled it from Pataliputra, on the Ganga.`, correct: false, misconceptionId: "C03-M1", value: "pataliputra_start" },
        { key: "B", text: t`Its rajas kept no standing army, living on gifts from their people.`, correct: false, misconceptionId: "C03-M9", value: "no_army" },
        { key: "C", text: t`Fertile land, iron mines and forest elephants added to its strength.`, correct: true, value: "land_iron_elephants" },
        { key: "D", text: t`Its rise began under the Mauryas; before them it was a minor state.`, correct: false, misconceptionId: "C03-M6", value: "only_mauryas" },
      ],
      solution: {
        steps: [
          t`Magadha's fertile land, nearby iron mines and forest elephants all added to its strength.`,
          t`It became the most powerful mahajanapada between the sixth and fourth centuries BCE, before the Mauryas.`,
          t`Its first capital was Rajagriha; Pataliputra became the capital later, by the fourth century BCE.`,
        ],
      },
    },
    {
      id: "C03-Q5",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about the sixteen mahajanapadas is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "sixteen" } },
      options: [
        { key: "A", text: t`Most were ruled by kings, but some were ganas ruled by many rajas.`, correct: true, value: "most_kingdoms" },
        { key: "B", text: t`Each of the sixteen had a single king, whose son ruled after him.`, correct: false, misconceptionId: "C03-M5", value: "all_kingdoms" },
        { key: "C", text: t`Magadha, like the Vajji, was a gana ruled by many rajas together.`, correct: false, misconceptionId: "C03-M2", value: "magadha_gana" },
        { key: "D", text: t`Most capitals stayed villages; the new towns grew up away from them.`, correct: false, misconceptionId: "C03-M8", value: "village_capitals" },
      ],
      solution: {
        steps: [
          t`Most mahajanapadas were kingdoms, each ruled by a raja.`,
          t`Some, such as the Vajji, were ganas ruled by many rajas together; Magadha was a kingdom.`,
          t`Many of the new towns were capitals of mahajanapadas, often fortified.`,
        ],
      },
    },
    {
      id: "C03-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about the rajas of the mahajanapadas is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "rajas" } },
      options: [
        { key: "A", text: t`Many built fortified capitals, kept armies and took regular taxes.`, correct: true, value: "forts_taxes" },
        { key: "B", text: t`Most took no regular taxes, living on gifts brought by the people.`, correct: false, misconceptionId: "C03-M9", value: "gifts_only" },
        { key: "C", text: t`Most paid their soldiers in gold coins stamped with their own names.`, correct: false, misconceptionId: "C03-M7", value: "gold_named_coins" },
        { key: "D", text: t`Even in the Vajji, one raja ruled, and his son took over after him.`, correct: false, misconceptionId: "C03-M3", value: "vajji_heir" },
      ],
      solution: {
        steps: [
          t`The rulers of the mahajanapadas built fortified capitals and kept armies of paid soldiers.`,
          t`To pay for them they collected regular taxes, such as a sixth of the crop.`,
          t`The earliest coins were punch-marked, with symbols, not names; and the Vajji was ruled by many rajas.`,
        ],
      },
    },
  ],
};
