import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`Bricks from Harappan towns hundreds of kilometres apart, from Punjab to Gujarat, share one shape. What is it, and what does it suggest?`,
    reveal: t`Length four times the height and breadth twice the height, a ratio of 4 : 2 : 1, whether sun-dried or baked. Such bricks were used at Harappan settlements far and wide, which suggests shared standards across a very wide area.`,
  },
  explanation: {
    intuition: [
      t`The **Harappan civilisation**, also called the Indus valley civilisation, built some of the earliest cities in the subcontinent.`,
      t`It is named after Harappa, the first site of this culture to be discovered.`,
      t`Its Mature phase is dated c. 2600 to 1900 BCE; **c.** means 'about', and BCE counts years before the Common Era.`,
      t`It was a **Bronze Age** culture: people used copper and bronze (copper mixed with tin), but not iron.`,
      t`Its sites spread far beyond the Indus, into today's Rajasthan, Gujarat, Haryana and even Afghanistan.`,
      t`Its script is still undeciphered, so we know it mainly from **material remains**: buildings, seals, pottery and bones.`,
    ],
    figure: F.harappanSites,
    formal: [
      {
        title: "How it was discovered",
        figure: F.harappanDiscovery,
        points: [
          t`Alexander Cunningham, first Director-General of the Archaeological Survey of India (ASI), reported a Harappan seal in 1875.`,
          t`He did not realise how old Harappa was.`,
          t`In the 1920s, Daya Ram Sahni found seals at Harappa in layers far older than early historic ones.`,
          t`Rakhal Das Banerji found similar seals at Mohenjodaro, so the two sites seemed part of one culture.`,
          t`In 1924, John Marshall, Director-General of the ASI, announced a new civilisation in the Indus valley.`,
          t`Harappa lies by the Ravi in Punjab, and Mohenjodaro by the Indus in Sindh, both now in Pakistan.`,
        ],
      },
      {
        title: "Where and when",
        figure: F.harappanWhereWhen,
        points: [
          t`The Mature Harappan phase: c. 2600 to 1900 BCE.`,
          t`Earlier cultures in the region are called Early Harappan; those after it, Late Harappan.`,
          t`Kalibangan is in Rajasthan; Lothal and Dholavira are in Gujarat; Rakhigarhi and Banawali are in Haryana.`,
          t`Shortughai, in Afghanistan, was a Harappan settlement near the best source of lapis lazuli, a blue stone.`,
        ],
      },
      {
        title: "Town planning",
        figure: F.mohenjodaroPlan,
        points: [
          t`Mohenjodaro had two parts: a smaller, higher **Citadel** and a much larger **Lower Town**.`,
          t`The Citadel stood on mud-brick platforms and was walled; the Lower Town was walled too.`,
          t`Streets ran in a rough grid, crossing at right angles; drains were laid out first, houses built along them.`,
          t`House bathrooms drained through the wall into street drains, and many drains were covered.`,
          t`Bricks, sun-dried or baked, followed a standard ratio: length four times and breadth twice the height.`,
          t`At Dholavira and Lothal the whole settlement was walled, with walled sections inside.`,
        ],
      },
      {
        title: "Special structures",
        figure: F.greatBath,
        points: [
          t`The **Great Bath** is a large rectangular tank on the Citadel at Mohenjodaro, with a corridor on all four sides.`,
          t`Steps led down into it; bricks set on edge in gypsum mortar kept it watertight.`,
          t`Rooms stood on three sides, one with a large well; scholars suggest it was for a special ritual bath.`,
          t`Fire altars have been found at Kalibangan and Lothal.`,
          t`At Lothal, a large brick basin was identified as a dockyard by its excavator, S. R. Rao; some read it differently.`,
        ],
      },
      {
        title: "Farming and food",
        figure: F.kalibanganField,
        points: [
          t`Grains found include wheat, barley, lentil, chickpea and sesame; finds of rice are rare.`,
          t`Bones show that cattle, sheep, goat, buffalo and pig were kept.`,
          t`Terracotta (baked clay) models of the plough come from Cholistan, in Pakistan, and from Banawali in Haryana.`,
          t`Kalibangan has a ploughed field from **Early** Harappan levels, with two sets of furrows at right angles.`,
          t`Archaeologists suggest that two different crops were grown together in that field.`,
          t`Traces of canals were found at Shortughai; Dholavira's reservoirs may have stored water for farming.`,
        ],
      },
      {
        title: "Crafts, seals and weights",
        figure: F.harappanWeights,
        points: [
          t`Beads were made of stones such as red carnelian, jasper and steatite, and of copper, gold and shell.`,
          t`Chanhudaro was a craft town: bead-making, shell-cutting, metal-working, seal-making and weight-making.`,
          t`A **seal** is a carved stamp; most were of steatite, with an animal, often one-horned, and a few signs.`,
          t`A **sealing** is a seal's impression on clay; on a package it showed who had sent it.`,
          t`Exchanges were regulated by weights, usually cubes of chert, a stone, with no markings.`,
          t`Smaller weights went up by doubling (1, 2, 4, 8, 16 and so on); larger ones went up in tens.`,
        ],
      },
      {
        title: "Trade",
        figure: F.harappanTrade,
        points: [
          t`Copper came from the Khetri area of Rajasthan, and probably from Oman; gold perhaps from south India.`,
          t`Texts from Mesopotamia (today's Iraq) name regions called Dilmun (probably Bahrain), Magan and Meluhha.`,
          t`Meluhha was possibly the Harappan region; Magan was perhaps a name for Oman.`,
        ],
      },
      {
        title: "The script",
        figure: F.harappanScript,
        points: [
          t`Signs appear on seals, copper tools, jar rims, ornaments and even a signboard at Dholavira.`,
          t`Most inscriptions are short; the longest has about 26 signs.`,
          t`It has about 375 to 400 signs: too many for an alphabet, where each sign is one vowel or consonant.`,
          t`Some seals show wide spacing on the right and cramped signs on the left: it was written right to left.`,
          t`It is still undeciphered: no one can yet read it.`,
        ],
      },
      {
        title: "The decline",
        figure: F.harappanDecline,
        points: [
          t`By c. 1800 BCE most Mature Harappan sites in regions such as Cholistan had been abandoned.`,
          t`At the same time, new settlements grew in Gujarat, Haryana and western Uttar Pradesh.`,
          t`Late Harappan sites lost seals, weights, writing and long-distance trade, but village life went on.`,
          t`Suggested causes include climate change, deforestation, floods, rivers shifting or drying up, and overused land.`,
          t`Each may explain some sites, but none explains the whole collapse; historians still debate it.`,
          t`R. E. M. Wheeler blamed an Aryan invasion; George Dales later showed the Mohenjodaro skeletons were not from one period.`,
        ],
      },
    ],
    worked: {
      figure: F.harappanWorked,
      prompt: t`Name the Harappan site for each find: (a) the Great Bath; (b) fire altars and an Early Harappan ploughed field; (c) a brick basin read as a dockyard; (d) a settlement by the best lapis lazuli source.`,
      steps: [
        t`(a) The Great Bath is on the Citadel at Mohenjodaro, in Sindh.`,
        t`(b) Kalibangan, in Rajasthan, has fire altars and the ploughed field.`,
        t`(c) Lothal, in Gujarat, has the basin that S. R. Rao read as a dockyard.`,
        t`(d) Shortughai, in Afghanistan, lay near the best source of lapis lazuli.`,
      ],
      answer: t`(a) Mohenjodaro, (b) Kalibangan, (c) Lothal, (d) Shortughai`,
    },
    visualSpec: t`A map of Harappan sites from Shortughai to Lothal: tapping a site shows its best-known find and its present-day country or state.`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Thinks Harappa gives the civilisation its name because it is the oldest site.",
      remediation: "Harappa was the first site of this culture to be discovered. Being found first does not make a site the oldest.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M2",
      mistake: "Treats what archaeologists suggest as proven: a known capital and kings, or one proven cause of the decline.",
      remediation: "No Harappan capital or king has been identified, and no single cause explains the decline. These are suggestions, not proofs.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M3",
      mistake: "Mixes up Harappa with Mohenjodaro, the best-known Harappan site.",
      remediation: "Mohenjodaro is the best-known site, but Harappa was found first, which is why the civilisation is named after it.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M4",
      mistake: "Mixes up the craft objects: seals, the clay sealings they made, and weights.",
      remediation: "A seal is a carved steatite stamp; a sealing is its impression on clay; weights were usually plain chert cubes.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M5",
      mistake: "Thinks a Bronze Age people made most of their objects of bronze.",
      remediation: "Bronze Age means people could make bronze, not that most things were bronze. Seals were usually steatite and weights usually chert.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M6",
      mistake: "Thinks the Harappan script has been deciphered.",
      remediation: "The script is still undeciphered: no one can read it. So we know the Harappans from material remains, not their own records.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M7",
      mistake: "Places the Harappans in the Vedic age: iron, the Vedas as their record, an Aryan invasion as their proven end.",
      remediation: "The Harappan cities came before the Vedic texts. They used copper and bronze, not iron, and the idea of an Aryan invasion destroying them has been questioned.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M8",
      mistake: "Gives the Harappans things of much later times: coins, an alphabet like Brahmi, travellers' accounts.",
      remediation: "Coins, the Brahmi alphabet and travellers such as Megasthenes belong to much later times. The Harappans used chert weights and a script of about 400 signs.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M9",
      mistake: "Thinks the Harappan script ran from left to right, like English or Brahmi.",
      remediation: "Some seals show wide spacing on the right and cramped signs on the left: the writer began on the right, so it ran right to left.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M10",
      mistake: "Thinks Harappan life ended suddenly and everywhere at once.",
      remediation: "The decline was gradual and uneven: Late Harappan villages carried on, and new settlements grew in Gujarat, Haryana and western Uttar Pradesh.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "authored" },
      stem: t`In 1924 John Marshall announced the discovery of a new civilisation in the Indus valley. It is called the Harappan civilisation because Harappa was`,
      verify: { kind: "value", inputs: {  }, params: { q: "name" } },
      options: [
        { key: "A", text: t`the first site of this culture to be discovered`, correct: true, value: "first_found" },
        { key: "B", text: t`the oldest settlement of this culture`, correct: false, misconceptionId: "C01-M1", value: "oldest_site" },
        { key: "C", text: t`its capital, from where its kings ruled`, correct: false, misconceptionId: "C01-M2", value: "capital_kings" },
        { key: "D", text: t`its largest and best-known city`, correct: false, misconceptionId: "C01-M3", value: "best_known_city" },
      ],
      solution: {
        steps: [
          t`Harappa was the first site of this culture to be discovered, so the civilisation is named after it.`,
          t`Mohenjodaro is the best-known site, and no Harappan capital or king has been identified.`,
        ],
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/ancient-india/2025 Apr 57e5b817" },
      stem: t`Harappan seals, often carved with an animal and a few signs of the script, were usually made of`,
      verify: { kind: "value", inputs: {  }, params: { q: "seal" } },
      options: [
        { key: "A", text: t`steatite, a soft stone`, correct: true, value: "steatite_s" },
        { key: "B", text: t`baked clay (terracotta)`, correct: false, misconceptionId: "C01-M4", value: "baked_clay_s" },
        { key: "C", text: t`bronze, cast in moulds`, correct: false, misconceptionId: "C01-M5", value: "bronze_s" },
        { key: "D", text: t`iron, beaten into shape`, correct: false, misconceptionId: "C01-M7", value: "iron_s" },
      ],
      solution: {
        steps: [
          t`Most Harappan seals were made of steatite, a soft stone, carved with an animal and a few signs.`,
          t`Clay impressions of seals are sealings, not seals; and the Harappans had no iron.`,
        ],
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "authored" },
      stem: t`Exchanges in Harappan towns were regulated by a precise system of weights. These weights were usually`,
      verify: { kind: "value", inputs: {  }, params: { q: "weight" } },
      options: [
        { key: "A", text: t`balls of bronze, cast to fixed sizes`, correct: false, misconceptionId: "C01-M5", value: "bronze_balls" },
        { key: "B", text: t`silver coins, stamped with a ruler's mark`, correct: false, misconceptionId: "C01-M8", value: "silver_coins" },
        { key: "C", text: t`cubes of chert, with no markings`, correct: true, value: "chert_cubes" },
        { key: "D", text: t`tablets of steatite, carved with script signs`, correct: false, misconceptionId: "C01-M4", value: "steatite_tablets" },
      ],
      solution: {
        steps: [
          t`Harappan weights were usually cubes of chert, a stone, with no markings.`,
          t`Smaller weights went up by doubling: 1, 2, 4, 8, 16 and so on.`,
          t`Coins came much later, and carved steatite pieces with signs are seals.`,
        ],
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "authored" },
      stem: t`Which statement about the Harappan script is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "script" } },
      options: [
        { key: "A", text: t`It is still undeciphered, and it was written from right to left.`, correct: true, value: "undeciphered_rtl" },
        { key: "B", text: t`It is still undeciphered, and it was written from left to right.`, correct: false, misconceptionId: "C01-M9", value: "undeciphered_ltr" },
        { key: "C", text: t`It has been read as an early form of Sanskrit, written from right to left.`, correct: false, misconceptionId: "C01-M6", value: "sanskrit_rtl" },
        { key: "D", text: t`It has been read as an alphabet like Brahmi, written from left to right.`, correct: false, misconceptionId: "C01-M8", value: "alphabet_ltr" },
      ],
      solution: {
        steps: [
          t`The script has about 375 to 400 signs, too many for an alphabet, and no one has deciphered it.`,
          t`Wide spacing on the right of some seals and cramped signs on the left show it ran right to left.`,
        ],
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "authored" },
      stem: t`By c. 1800 BCE most Mature Harappan sites in regions such as Cholistan had been abandoned. What do historians say about why?`,
      verify: { kind: "value", inputs: {  }, params: { q: "decline" } },
      options: [
        { key: "A", text: t`They suggest several causes, such as floods and drying rivers; none explains it all.`, correct: true, value: "several_causes" },
        { key: "B", text: t`They agree that one cause, a river drying up, is proven to have ended every city.`, correct: false, misconceptionId: "C01-M2", value: "one_river" },
        { key: "C", text: t`They agree that an Aryan invasion destroyed the cities, as skeletons at Mohenjodaro show.`, correct: false, misconceptionId: "C01-M7", value: "aryan_invasion" },
        { key: "D", text: t`They suggest that life ended suddenly everywhere, with no Late Harappan villages after it.`, correct: false, misconceptionId: "C01-M10", value: "sudden_end" },
      ],
      solution: {
        steps: [
          t`Historians suggest climate change, deforestation, floods, shifting or drying rivers and overused land.`,
          t`Each may explain some sites, but none explains the collapse of the whole civilisation.`,
          t`Late Harappan villages carried on, and the invasion idea was questioned: the skeletons were not from one period.`,
        ],
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/ancient-india/practice 734ec273" },
      stem: t`Most of what we know about the Harappans comes from`,
      verify: { kind: "value", inputs: {  }, params: { q: "sources" } },
      options: [
        { key: "A", text: t`the Vedas, which describe the Harappan cities and their rulers`, correct: false, misconceptionId: "C01-M7", value: "vedas_src" },
        { key: "B", text: t`the accounts of foreign travellers, such as Megasthenes`, correct: false, misconceptionId: "C01-M8", value: "travellers_src" },
        { key: "C", text: t`buildings, seals, pottery and bones dug up by archaeologists`, correct: true, value: "archaeology_src" },
        { key: "D", text: t`their own inscriptions on seals, which scholars have now read in full`, correct: false, misconceptionId: "C01-M6", value: "own_inscriptions" },
      ],
      solution: {
        steps: [
          t`The script is undeciphered, so Harappan writing cannot be read.`,
          t`Archaeologists rebuild Harappan life from material remains: buildings, seals, pottery, tools and bones.`,
          t`The Vedas and Megasthenes come from much later times.`,
        ],
      },
    },
  ],
};
