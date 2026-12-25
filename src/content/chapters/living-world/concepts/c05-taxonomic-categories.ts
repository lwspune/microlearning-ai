import type { Concept } from "../../../types.ts";
import { animalTaxa, charactersShared, lionCat, plantTaxa, rankLadder, rankTree, sevenRanks } from "../figures.ts";

const t = String.raw;

export const c05: Concept = {
  id: "C05",
  status: "approved",
  hook: {
    prompt: t`Man is *Homo sapiens*: two names. How many ranks sit between the species and the kingdom Animalia?`,
    reveal: t`Five: genus, family, order, class and phylum. Every organism sits in all seven ranks at once.`,
  },
  explanation: {
    intuition: [
      t`Classifying sorts organisms into groups, and groups into bigger groups.`,
      t`Each level of this ladder is a **taxonomic category**, or rank.`,
      t`A group at any rank, such as Mammalia, is a **taxon** (plural taxa).`,
      t`Low ranks hold close relatives; high ranks hold very different organisms.`,
    ],
    figure: rankLadder,
    formal: [
      {
        title: "The seven ranks",
        points: [
          t`From lowest to highest: **species**, **genus**, **family**, **order**, **class**, **phylum**, **kingdom**.`,
          t`Plants use **division** in place of phylum.`,
          t`A **species** is one kind of organism whose members interbreed.`,
          t`These seven are the **obligate categories**: every organism has one of each.`,
        ],
        figure: sevenRanks,
      },
      {
        title: "Each rank groups the one below",
        points: [
          t`A **genus** groups related species: *Panthera* holds the lion, tiger and leopard.`,
          t`A **family** groups related genera: Felidae holds *Panthera* and *Felis* (the cat).`,
          t`An **order** groups families: Carnivora holds Felidae and Canidae (dogs).`,
          t`A **class** groups orders: Mammalia holds Carnivora and Primata (NCERT; the MH Board book spells it Primates).`,
          t`A **phylum** groups classes, and a kingdom groups phyla.`,
        ],
        figure: rankTree,
      },
      {
        title: "Characters shared",
        points: [
          t`Going up the ranks, each taxon holds more varied organisms.`,
          t`So the higher the rank, the **fewer characters** its members share.`,
          t`Members of one genus share far more than members of one class.`,
        ],
        figure: charactersShared,
      },
      {
        title: "Animals: examples",
        points: [
          t`Man: *Homo sapiens*, family Hominidae, order Primata, class Mammalia, phylum Chordata.`,
          t`Housefly: *Musca domestica*, family Muscidae, order Diptera, class Insecta, phylum Arthropoda.`,
          t`The MH Board book (MH Board, CET) uses the cobra: *Naja naja*, family Elapidae, order Squamata, class Reptilia, phylum Chordata.`,
        ],
        figure: animalTaxa,
      },
      {
        title: "Plants: examples",
        points: [
          t`Mango: *Mangifera indica*, family Anacardiaceae, order Sapindales, class Dicotyledonae, division Angiospermae.`,
          t`Wheat: *Triticum aestivum*, family Poaceae, order Poales, class Monocotyledonae, division Angiospermae.`,
          t`The MH Board book (MH Board, CET) uses the China-rose: *Hibiscus rosa-sinensis*, family Malvaceae, order Malvales, class Dicotyledonae, division Angiospermae.`,
          t`Plant family names end in **-aceae**; plant order names end in **-ales**.`,
        ],
        figure: plantTaxa,
      },
    ],
    worked: {
      prompt: t`The lion is *Panthera leo* and the cat is *Felis catus*; both are in family Felidae. Which is the lowest rank they share?`,
      steps: [
        t`Their genera differ: *Panthera* and *Felis*.`,
        t`The next rank up is the family, and both are Felidae.`,
      ],
      answer: t`The family`,
      figure: lionCat,
    },
    visualSpec: t`A ladder of seven rungs from species to kingdom, with man's taxon on each rung.`,
  },
  misconceptions: [
    {
      id: "C05-M1",
      mistake: "Lists the ranks from kingdom down when asked for ascending order (or takes a rank for its mirror, such as class for family).",
      remediation: "Ascending order starts at the lowest rank, species, and climbs to kingdom.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M2",
      mistake: "Puts order below family.",
      remediation: "A family groups genera, and an order groups families, so the order is the higher rank.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M3",
      mistake: "Puts class below order.",
      remediation: "An order groups families, and a class groups orders, so the class is the higher rank.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M4",
      mistake: "Thinks higher ranks share more characters.",
      remediation: "A higher rank holds more varied organisms, so its members share fewer characters.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M5",
      mistake: "Takes a name ending in -ales for a plant family.",
      remediation: "Plant family names end in -aceae (Anacardiaceae); names in -ales (Sapindales) are orders.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M6",
      mistake: "Confuses genus with family.",
      remediation: "A genus groups related species; a family groups related genera, such as *Mangifera* and others in Anacardiaceae.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M7",
      mistake: "Confuses genus with species.",
      remediation: "A species is one interbreeding kind; a genus groups several related species.",
      fallback: { kind: "ext", topic: "Binomial nomenclature" },
    },
    {
      id: "C05-M8",
      mistake: "Confuses genus with order.",
      remediation: "The first word of a scientific name is the genus, two ranks below the order.",
      fallback: { kind: "ext", topic: "Binomial nomenclature" },
    },
    {
      id: "C05-M9",
      mistake: "Thinks every rank's members share the same characters.",
      remediation: "Ranks are sorted by how much members share: a genus shares many characters, a class far fewer.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M10",
      mistake: "Thinks higher ranks group organisms by where they live.",
      remediation: "Every rank groups organisms by shared characters, never by habitat alone.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C05-Q1",
      source: { kind: "authored" },
      stem: t`Arrange genus, class, order, phylum, family, kingdom and species in ascending order.`,
      verify: { kind: "value", inputs: {  }, params: { q: "ascending" } },
      options: [
        { key: "A", text: t`species → genus → family → class → order → phylum → kingdom`, correct: false, misconceptionId: "C05-M3", value: "s_g_f_c_o_p_k" },
        { key: "B", text: t`species → genus → family → order → class → phylum → kingdom`, correct: true, value: "s_g_f_o_c_p_k" },
        { key: "C", text: t`kingdom → phylum → class → order → family → genus → species`, correct: false, misconceptionId: "C05-M1", value: "k_p_c_o_f_g_s" },
        { key: "D", text: t`species → genus → order → family → class → phylum → kingdom`, correct: false, misconceptionId: "C05-M2", value: "s_g_o_f_c_p_k" },
      ],
      solution: {
        steps: [
          t`Ascending means lowest first: species.`,
          t`Each rank groups the one below: genus, family, order, class, phylum.`,
          t`Kingdom is the highest.`,
        ],
      },
    },
    {
      id: "C05-Q2",
      source: { kind: "authored" },
      stem: t`A genus is`,
      verify: { kind: "value", inputs: {  }, params: { q: "genus" } },
      options: [
        { key: "A", text: t`a group of related genera`, correct: false, misconceptionId: "C05-M6", value: "related_genera" },
        { key: "B", text: t`one kind of organism whose members interbreed`, correct: false, misconceptionId: "C05-M7", value: "one_interbreeding_kind" },
        { key: "C", text: t`a group of related families`, correct: false, misconceptionId: "C05-M8", value: "related_families" },
        { key: "D", text: t`a group of related species`, correct: true, value: "related_species" },
      ],
      solution: {
        steps: [
          t`A species is one interbreeding kind.`,
          t`A genus is the next rank up: it groups related species.`,
        ],
      },
    },
    {
      id: "C05-Q3",
      source: { kind: "authored" },
      stem: t`The housefly, *Musca domestica*, belongs to the order`,
      verify: { kind: "value", inputs: {  }, params: { q: "housefly_order" } },
      options: [
        { key: "A", text: t`Diptera`, correct: true, value: "diptera" },
        { key: "B", text: t`Muscidae`, correct: false, misconceptionId: "C05-M2", value: "muscidae" },
        { key: "C", text: t`Insecta`, correct: false, misconceptionId: "C05-M3", value: "insecta" },
        { key: "D", text: t`*Musca*`, correct: false, misconceptionId: "C05-M8", value: "musca" },
      ],
      solution: {
        steps: [
          t`*Musca* is its genus and Muscidae its family.`,
          t`The order above Muscidae is Diptera; Insecta is the class.`,
        ],
      },
    },
    {
      id: "C05-Q4",
      source: { kind: "authored" },
      stem: t`Mango, *Mangifera indica*, belongs to the family`,
      verify: { kind: "value", inputs: {  }, params: { q: "mango_family" } },
      options: [
        { key: "A", text: t`*Mangifera*`, correct: false, misconceptionId: "C05-M6", value: "mangifera" },
        { key: "B", text: t`Dicotyledonae`, correct: false, misconceptionId: "C05-M1", value: "dicotyledonae" },
        { key: "C", text: t`Anacardiaceae`, correct: true, value: "anacardiaceae" },
        { key: "D", text: t`Sapindales`, correct: false, misconceptionId: "C05-M5", value: "sapindales" },
      ],
      solution: {
        steps: [
          t`*Mangifera* is the genus.`,
          t`Plant family names end in -aceae: Anacardiaceae.`,
          t`Sapindales is the order and Dicotyledonae the class.`,
        ],
      },
    },
    {
      id: "C05-Q5",
      source: { kind: "authored" },
      stem: t`Compared with the members of one genus, the members of one class share`,
      verify: { kind: "value", inputs: {  }, params: { q: "shared" } },
      options: [
        { key: "A", text: t`fewer characters`, correct: true, value: "fewer_characters" },
        { key: "B", text: t`more characters`, correct: false, misconceptionId: "C05-M4", value: "more_characters" },
        { key: "C", text: t`the same characters`, correct: false, misconceptionId: "C05-M9", value: "same_characters" },
        { key: "D", text: t`only their habitat, not their characters`, correct: false, misconceptionId: "C05-M10", value: "only_habitat" },
      ],
      solution: {
        steps: [
          t`A class sits four ranks above a genus.`,
          t`It holds more varied organisms, so its members share fewer characters.`,
        ],
      },
    },
  ],
};
