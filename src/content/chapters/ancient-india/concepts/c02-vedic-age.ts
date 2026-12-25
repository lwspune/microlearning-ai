import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`One hymn of the Rig Veda is a conversation between a sage and two rivers, worshipped as goddesses. Which rivers are they, and what do they tell us about where the hymn was composed?`,
    reveal: t`The sage Vishvamitra speaks to the Beas and the Sutlej, two rivers of the Punjab. The rivers the Rig Veda names most are the Indus and its tributaries, so its people lived in the north-west of the subcontinent.`,
  },
  explanation: {
    intuition: [
      t`The **Vedas** are among the oldest books in the world; the word Veda means 'knowledge'.`,
      t`There are four Vedas: the Rig Veda, the Sama Veda, the Yajur Veda and the Atharva Veda.`,
      t`The **Rig Veda** is the oldest; its hymns were composed over several centuries from about 3500 years ago (c. 1500 BCE).`,
      t`It was learnt by heart and recited for centuries; it was written down much later.`,
      t`The **later Vedic** texts came after it, as farming spread east into the Ganga valley.`,
      t`In that later age kingdoms grew larger, and priests said a person's **varna** (social group) was fixed by birth.`,
    ],
    figure: F.vedicLands,
    formal: [
      {
        title: "The four Vedas",
        figure: F.fourVedas,
        points: [
          t`Each Veda's core is a **Samhita**: a collection of verses.`,
          t`Rig Veda: more than a thousand hymns, called **suktas** ('well-said'), in praise of gods.`,
          t`Sama Veda: verses, mostly taken from the Rig Veda, set to melody to be chanted.`,
          t`Yajur Veda: **sacrificial formulae**, the words priests recite while making offerings at a sacrifice.`,
          t`Atharva Veda: spells and charms, for example against illness and enemies.`,
          t`The Sama, Yajur and Atharva Vedas were composed after the Rig Veda.`,
        ],
      },
      {
        title: "Later layers of texts",
        figure: F.vedicLayers,
        points: [
          t`The **Brahmanas** are prose texts that explain the rituals of the sacrifice and the meaning of the hymns.`,
          t`The **Aranyakas** ('forest books') came next, between the Brahmanas and the Upanishads.`,
          t`The **Upanishads** are texts of ideas, which ask questions about life, death and the world.`,
          t`They speak of the **atman** (the individual soul) and **brahman** (the universal soul), and many hold that the two are ultimately one.`,
          t`The word Upanishad means 'approaching and sitting near' a teacher.`,
          t`India's motto, Satyameva Jayate ('truth alone triumphs'), comes from the Mundaka Upanishad.`,
        ],
      },
      {
        title: "How the Rig Veda survived",
        figure: F.rigVedaOral,
        points: [
          t`The hymns were composed by **rishis** (sages) in Vedic Sanskrit, the old form of Sanskrit.`,
          t`Most hymns were composed by men; a few were composed by women.`,
          t`Priests taught students to recite and memorise every syllable, word and sentence.`,
          t`So the Rig Veda was recited and heard, not read; it was written down several centuries later.`,
          t`It has ten books, called **mandalas**: Book IX is all hymns to Soma; the Gayatri mantra is in Book III.`,
        ],
      },
      {
        title: "Gods of the Rig Veda",
        figure: F.rigVedicGods,
        points: [
          t`Three gods are especially important: Agni, Indra and Soma.`,
          t`Agni is the god of fire; offerings put into the fire were thought to reach the gods through him.`,
          t`Indra is a warrior god, praised in more hymns than any other god.`,
          t`Soma is a plant from which a special drink was made, and also the god of that drink.`,
          t`People prayed to the gods for cattle, horses and children, especially sons.`,
        ],
      },
      {
        title: "Rig Vedic people",
        figure: F.rigVedicRivers,
        points: [
          t`The rivers they name most are the Indus and its tributaries, and the Sarasvati.`,
          t`Their land is often called **Sapta Sindhu**, 'the land of seven rivers'; the Ganga is named only rarely.`,
          t`They kept cattle and horses; horses drew the **chariots** used in battle.`,
          t`Battles were fought over land, water and cattle, and some of the wealth won was given to priests.`,
          t`Two words were used for the people or community as a whole: **jana** and **vish**.`,
          t`The word **vaishya** comes from vish.`,
        ],
      },
      {
        title: "Rajas and assemblies",
        points: [
          t`A **raja** was a leader who led his people in battle.`,
          t`These rajas had no capital cities, palaces or armies, and collected no regular taxes.`,
          t`A raja's son did not automatically succeed him.`,
          t`Assemblies such as the **sabha** and the **samiti** met to discuss matters such as war.`,
        ],
      },
      {
        title: "The later Vedic age",
        figure: F.laterVedicDoab,
        points: [
          t`Many of the later Vedic texts were composed in the **Ganga-Yamuna doab**.`,
          t`A **doab** is the land between two rivers; farming spread here and further east.`,
          t`Iron came into wider use in this age.`,
          t`Rajas who performed big sacrifices came to be seen as rulers of **janapadas** (lands), not just of janas.`,
          t`**Ashvamedha** (horse sacrifice): a horse wandered freely; rajas who let it pass accepted the sacrificer as stronger.`,
          t`**Rajasuya**: the sacrifice that consecrated a raja, that is, formally made him raja.`,
        ],
      },
      {
        title: "Varnas and ashramas",
        figure: F.purushaSukta,
        points: [
          t`The **Purusha Sukta**, in Book X of the Rig Veda, is the first statement of the four varnas.`,
          t`From Purusha, a primeval man, came the brahmana (mouth), the rajanya or kshatriya (arms), the vaishya (thighs) and the shudra (feet).`,
          t`Priests later laid down each varna's work: brahmanas were to study and teach the Vedas and perform sacrifices; kshatriyas were to fight and protect.`,
          t`Vaishyas were to farm, herd cattle and trade; shudras were to serve the other three groups.`,
          t`In the later Vedic age priests said varna was decided by birth, so it became **hereditary**.`,
          t`Later texts set out four **ashramas**, stages of a man's life: student, householder, forest-dweller and renouncer.`,
        ],
      },
      {
        title: "Other sources of the age",
        figure: F.megalithsMap,
        points: [
          t`**Megaliths**, burials marked by big stones, began about 3000 years ago and are found across the Deccan, south India, the north-east and Kashmir.`,
        ],
      },
    ],
    worked: {
      prompt: t`Name the Vedic text for each: (a) hymns in praise of Agni and Indra; (b) words priests recite while making offerings; (c) spells and charms against enemies; (d) prose that explains the rituals.`,
      steps: [
        t`(a) Hymns in praise of the gods make up the Rig Veda.`,
        t`(b) Sacrificial formulae are the Yajur Veda.`,
        t`(c) Spells and charms are the Atharva Veda.`,
        t`(d) Prose explaining the rituals is a Brahmana.`,
      ],
      answer: t`(a) Rig Veda, (b) Yajur Veda, (c) Atharva Veda, (d) the Brahmanas`,
    },
    visualSpec: t`A map of north India that switches between the Rig Vedic land of the Indus and its tributaries and the later Vedic Ganga-Yamuna doab, with the texts of each age beside it.`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Mixes up what the later Vedas hold: the Yajur Veda's sacrificial formulae with the Atharva Veda's spells and charms.",
      remediation: "The Yajur Veda holds the formulae priests recite at a sacrifice; the Atharva Veda holds spells and charms; the Sama Veda holds chants.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M2",
      mistake: "Mixes up the order of the Vedic texts: takes a later text for the oldest, or thinks all were composed together.",
      remediation: "The Rig Veda is the oldest. The other three Vedas, then the Brahmanas, Aranyakas and Upanishads, came later; the Purusha Sukta is in the Rig Veda itself.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M3",
      mistake: "Thinks the Vedas were written down as soon as they were composed.",
      remediation: "The Rig Veda was memorised and recited for centuries, syllable by syllable. It was written down several centuries after it was composed.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M4",
      mistake: "Mixes up the layers of the Vedic texts: the hymns, the Brahmanas' ritual prose and the Upanishads' ideas.",
      remediation: "The Vedas are verse hymns and formulae. The Brahmanas explain the rituals in prose; the Upanishads discuss the atman and brahman.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M5",
      mistake: "Gives the Rig Vedic rajas the features of later kingdoms: capitals, palaces, taxes and rule passed from father to son.",
      remediation: "Rig Vedic rajas led their people in battle, but had no capitals, palaces, armies or regular taxes, and a son did not automatically succeed.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M6",
      mistake: "Mixes up the regions of the two ages: the Rig Veda's land of the Indus and its tributaries and the later Vedic Ganga-Yamuna doab.",
      remediation: "The Rig Veda names mainly the Indus, its tributaries and the Sarasvati. Farming spread into the Ganga-Yamuna doab in the later Vedic age.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M7",
      mistake: "Mixes up which varna the Purusha Sukta says came from which part of Purusha.",
      remediation: "In the Purusha Sukta the brahmana came from the mouth, the kshatriya from the arms, the vaishya from the thighs and the shudra from the feet.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M8",
      mistake: "Thinks varna stayed a matter of a person's chosen work in the later Vedic age.",
      remediation: "Later Vedic priests said a person's varna was decided by birth, so it passed from parents to children.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M9",
      mistake: "Thinks the Rig Vedic rajas ruled alone, with no assemblies of the people.",
      remediation: "Rig Vedic people met in assemblies such as the sabha and the samiti, to discuss matters such as war.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M10",
      mistake: "Mixes up the two big later Vedic sacrifices, the ashvamedha and the rajasuya.",
      remediation: "In the ashvamedha a horse was let loose to wander through other rajas' lands. The rajasuya was the sacrifice that consecrated a raja.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/ancient-india/practice 609d62a8" },
      stem: t`Which Veda is matched correctly with what it mainly holds?`,
      verify: { kind: "value", inputs: {  }, params: { q: "vedas" } },
      options: [
        { key: "A", text: t`Sama Veda: verses set to melody, to be chanted`, correct: true, value: "sama_melody" },
        { key: "B", text: t`Yajur Veda: spells and charms against illness`, correct: false, misconceptionId: "C02-M1", value: "yajur_spells" },
        { key: "C", text: t`Rig Veda: prose that explains how to perform sacrifices`, correct: false, misconceptionId: "C02-M4", value: "rig_prose" },
        { key: "D", text: t`Atharva Veda: the oldest hymns in praise of the gods`, correct: false, misconceptionId: "C02-M2", value: "atharva_oldest" },
      ],
      solution: {
        steps: [
          t`The Sama Veda holds verses, mostly from the Rig Veda, set to melody to be chanted.`,
          t`Spells and charms are the Atharva Veda; the Yajur Veda holds sacrificial formulae.`,
          t`The Rig Veda is the oldest Veda, and its hymns are verse, not prose.`,
        ],
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/ancient-india/practice 6517c88f" },
      stem: t`Which statement about how the Rig Veda reached us is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "oral" } },
      options: [
        { key: "A", text: t`It was written down as it was composed, and priests read out the written text.`, correct: false, misconceptionId: "C02-M3", value: "written_at_once" },
        { key: "B", text: t`It was composed at one time, together with the other three Vedas.`, correct: false, misconceptionId: "C02-M2", value: "composed_together" },
        { key: "C", text: t`It was composed in the Ganga valley, and the Ganga is the river it names most often.`, correct: false, misconceptionId: "C02-M6", value: "ganga_composed" },
        { key: "D", text: t`It was learnt by heart and recited for centuries before it was written down.`, correct: true, value: "oral_then_written" },
      ],
      solution: {
        steps: [
          t`Priests taught students to memorise every syllable, so the hymns were recited and heard.`,
          t`The Rig Veda was written down several centuries after it was composed.`,
          t`It is older than the other three Vedas, and it names the Indus and its tributaries far more than the Ganga.`,
        ],
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "authored" },
      stem: t`Which statement about the rajas of the Rig Veda is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "rajas" } },
      options: [
        { key: "A", text: t`They ruled settled farming villages in the Ganga-Yamuna doab.`, correct: false, misconceptionId: "C02-M6", value: "ganga_villages" },
        { key: "B", text: t`They led in battle, but had no capitals, palaces or regular taxes.`, correct: true, value: "led_no_capitals" },
        { key: "C", text: t`A raja's son took over from him automatically, as of right.`, correct: false, misconceptionId: "C02-M5", value: "son_succeeds" },
        { key: "D", text: t`They ruled alone, for the people had no assemblies of their own.`, correct: false, misconceptionId: "C02-M9", value: "no_assemblies" },
      ],
      solution: {
        steps: [
          t`Rig Vedic rajas led in battle but had no capitals, palaces, armies or regular taxes.`,
          t`A son did not automatically succeed his father, and people met in the sabha and the samiti.`,
          t`Farming in the Ganga-Yamuna doab belongs to the later Vedic age.`,
        ],
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/ancient-india/practice b7a60593" },
      stem: t`Which statement about varna in the Vedic texts is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "varna" } },
      options: [
        { key: "A", text: t`Later Vedic priests said a person's varna was set by the work they chose, not by birth.`, correct: false, misconceptionId: "C02-M8", value: "varna_by_work" },
        { key: "B", text: t`The Purusha Sukta says the brahmana came from Purusha's mouth and the shudra from his feet.`, correct: true, value: "mouth_feet" },
        { key: "C", text: t`The Purusha Sukta says the kshatriya came from Purusha's mouth and the brahmana from his arms.`, correct: false, misconceptionId: "C02-M7", value: "kshatriya_mouth" },
        { key: "D", text: t`The Upanishads say the kshatriya came from Purusha's mouth and the brahmana from his arms.`, correct: false, misconceptionId: "C02-M2", value: "upanishad_kshatriya" },
      ],
      solution: {
        steps: [
          t`The Purusha Sukta is in Book X of the Rig Veda.`,
          t`It says the brahmana came from Purusha's mouth, the kshatriya from his arms, the vaishya from his thighs and the shudra from his feet.`,
          t`In the later Vedic age priests said varna was decided by birth.`,
        ],
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "authored" },
      stem: t`The Upanishads are best described as`,
      verify: { kind: "value", inputs: {  }, params: { q: "upanishads" } },
      options: [
        { key: "A", text: t`spells and charms against illness and enemies`, correct: false, misconceptionId: "C02-M1", value: "spells_charms" },
        { key: "B", text: t`texts of ideas that ask about the atman and brahman`, correct: true, value: "atman_brahman" },
        { key: "C", text: t`prose texts that explain how to perform sacrifices`, correct: false, misconceptionId: "C02-M4", value: "ritual_prose" },
        { key: "D", text: t`the oldest hymns, composed before the Rig Veda`, correct: false, misconceptionId: "C02-M2", value: "before_rig" },
      ],
      solution: {
        steps: [
          t`The Upanishads are later Vedic texts of ideas about the atman and brahman.`,
          t`Ritual prose is the Brahmanas, and spells and charms are the Atharva Veda.`,
        ],
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "authored" },
      stem: t`Consider the following statements about the later Vedic age: (1) Farming spread into the Ganga-Yamuna doab. (2) Priests said that a person's varna was decided by birth. (3) In the rajasuya, a horse was let loose to wander through other rajas' lands. Which of the statements given above is/are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "later" } },
      options: [
        { key: "A", text: t`1 and 2 only`, correct: true, value: "one_two" },
        { key: "B", text: t`2 and 3 only`, correct: false, misconceptionId: "C02-M6", value: "two_three" },
        { key: "C", text: t`1 and 3 only`, correct: false, misconceptionId: "C02-M8", value: "one_three" },
        { key: "D", text: t`1, 2 and 3`, correct: false, misconceptionId: "C02-M10", value: "all_three" },
      ],
      solution: {
        steps: [
          t`Statement 1 is correct: farming spread into the Ganga-Yamuna doab.`,
          t`Statement 2 is correct: later Vedic priests said varna was decided by birth.`,
          t`Statement 3 is wrong: the horse was let loose in the ashvamedha; the rajasuya consecrated a raja.`,
        ],
      },
    },
  ],
};
