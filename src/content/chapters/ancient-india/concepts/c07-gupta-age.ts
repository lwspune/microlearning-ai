import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c07: Concept = {
  id: "C07",
  status: "approved",
  hook: {
    prompt: t`An iron pillar over 7 metres tall stands in the open at Mehrauli, in Delhi. It is about 1,500 years old, yet it has not rusted. Who made it?`,
    reveal: t`Ironsmiths of about 1,500 years ago. Its inscription names a king called **Chandra**, who probably belonged to the **Gupta** dynasty, the subject of this concept.`,
  },
  explanation: {
    intuition: [
      t`The **Guptas** built a large empire in north India from the fourth century CE.`,
      t`**Chandragupta I** made the family powerful; his son **Samudragupta** fought many wars.`,
      t`Samudragupta's court poet **Harishena** praised him in a poem carved on a pillar at Allahabad.`,
      t`**Chandragupta II** overcame the Shakas of western India; the Chinese pilgrim **Faxian** came in his time.`,
      t`Poets such as **Kalidasa** and scientists such as **Aryabhata** worked in this age.`,
      t`Later, attacks by the **Hunas** from Central Asia weakened the empire.`,
    ],
    figure: F.guptaIdea,
    formal: [
      {
        title: "The rise of the Guptas",
        figure: F.guptaRise,
        points: [
          t`Harishena's prashasti names Samudragupta's great-grandfather, **Sri Gupta**, and grandfather, **Ghatotkacha**, as maharajas.`,
          t`Sri Gupta is taken as the founder of the dynasty; the family was not yet a great power.`,
          t`His grandson **Chandragupta I** was the first great Gupta king, ruling from c. 319–320 CE.`,
          t`The **Gupta era**, the count of years used in Gupta records, is commonly dated from c. 319–320 CE.`,
          t`Chandragupta I married **Kumaradevi**, a princess of the **Lichchhavi** gana, an old and powerful clan.`,
          t`He was the first Gupta ruler to take the grand title **maharajadhiraja**, 'great king of kings'.`,
        ],
      },
      {
        title: "Samudragupta and his prashasti",
        figure: F.prashastiPillar,
        points: [
          t`A **prashasti** is an inscription composed in praise of a king.`,
          t`**Harishena**, a poet and minister at Samudragupta's court, composed his prashasti, in Sanskrit.`,
          t`It was carved on an Ashokan pillar at **Allahabad** (Prayaga) that already carried one of Ashoka's edicts.`,
          t`So one pillar carries the words of Ashoka and of Samudragupta, about six centuries apart.`,
          t`The prashasti praises Samudragupta as a warrior, and as a poet too.`,
          t`His gold coins show him seated, playing the **veena**, a stringed instrument.`,
        ],
      },
      {
        title: "Four ways with other rulers",
        figure: F.samudraguptaRulers,
        points: [
          t`The prashasti describes how Samudragupta treated four kinds of rulers.`,
          t`Nine rulers of **Aryavarta**, the north, were uprooted, and their kingdoms made part of his empire.`,
          t`Twelve rulers of **Dakshinapatha**, the south, surrendered after defeat, and he allowed them to rule again.`,
          t`Neighbouring states, such as Assam, coastal Bengal and Nepal, brought **tribute**, followed his orders and attended his court.`,
          t`Distant rulers, perhaps descendants of the Kushanas and Shakas, and the ruler of Sri Lanka, submitted to him.`,
          t`These distant rulers also offered him daughters in marriage; their kingdoms were not annexed.`,
        ],
      },
      {
        title: "Chandragupta II",
        figure: F.chandraguptaIIMap,
        points: [
          t`Samudragupta's son, **Chandragupta II**, is also known by the title **Vikramaditya**.`,
          t`He led an army to western India and overcame the last of the **Shakas**.`,
          t`He married his daughter, **Prabhavati Gupta**, into the **Vakataka** family, who ruled in the Deccan.`,
          t`Tradition holds that the poet **Kalidasa** lived at his court.`,
          t`The **Iron Pillar** at Mehrauli is commonly dated to the Gupta age; its king Chandra may be Chandragupta II.`,
        ],
      },
      {
        title: "Pilgrims from China",
        figure: F.chinesePilgrims,
        points: [
          t`**Faxian**, a Chinese Buddhist pilgrim, came about 1,600 years ago, in the time of Chandragupta II.`,
          t`He noticed the plight of people treated as **untouchables**, who had to live outside the city.`,
          t`He wrote that they struck a piece of wood on entering a town, so that others could avoid touching them.`,
          t`**Xuanzang**, another pilgrim, came later, about 1,400 years ago, to the court of **Harshavardhana**.`,
          t`Harsha's court poet, **Banabhatta**, wrote his biography, the **Harshacharita**, in Sanskrit.`,
        ],
      },
      {
        title: "Mathematics and astronomy",
        figure: F.aryabhataFigure,
        points: [
          t`**Aryabhata**, a mathematician and astronomer, wrote the **Aryabhatiya** in Sanskrit, about 1,500 years ago.`,
          t`He said day and night are caused by the earth's **rotation on its axis**, though the sun seems to move.`,
          t`He gave a scientific explanation of eclipses, and a way to find a circle's circumference.`,
          t`Indian mathematicians invented a special symbol for **zero**, and a place-value system of counting.`,
          t`The Arabs adapted this way of counting, and it then spread to Europe.`,
          t`**Varahamihira**, an astronomer, lived about this time; **Brahmagupta**, a mathematician, came a little later.`,
        ],
      },
      {
        title: "Literature of the age",
        figure: F.shakuntalamLanguages,
        points: [
          t`**Kalidasa** wrote in Sanskrit: the play **Abhijnana Shakuntalam** and the poem **Meghaduta**, 'the cloud messenger'.`,
          t`In Shakuntalam the king and most Brahmins speak Sanskrit, while women and other men speak Prakrit.`,
          t`The **Puranas**, stories about gods such as Vishnu, Shiva and Durga, were being compiled in these centuries.`,
          t`They were written in simple Sanskrit verse, meant to be heard by everyone, including women and shudras.`,
        ],
      },
      {
        title: "The later Guptas",
        figure: F.laterGuptas,
        points: [
          t`Chandragupta II's son, **Kumaragupta I**, ruled next; tradition credits him with founding the monastery at **Nalanda**.`,
          t`His son **Skandagupta** is remembered for holding back the **Hunas**, invaders from Central Asia.`,
          t`Later Huna attacks weakened the empire, and it declined in the sixth century.`,
          t`The Guptas issued some of the most spectacular gold coins of ancient India, called **dinaras**.`,
        ],
      },
    ],
    worked: {
      figure: F.guptaOrder,
      prompt: t`Put these Gupta kings in order, earliest first, and give one fact about each: Skandagupta, Chandragupta I, Kumaragupta I, Chandragupta II.`,
      steps: [
        t`**Chandragupta I** comes first: he married the Lichchhavi princess Kumaradevi.`,
        t`His grandson **Chandragupta II**, Samudragupta's son, took the title Vikramaditya and married his daughter into the Vakataka family.`,
        t`**Kumaragupta I**, son of Chandragupta II, is traditionally credited with founding Nalanda.`,
        t`**Skandagupta**, son of Kumaragupta I, held back the Hunas.`,
      ],
      answer: t`Chandragupta I, Chandragupta II, Kumaragupta I, Skandagupta.`,
    },
    visualSpec: t`A timeline of the Gupta kings from Sri Gupta to Skandagupta: tapping a king shows his deeds, and a map shows Samudragupta's four kinds of rulers in four colours.`,
  },
  misconceptions: [
    {
      id: "C07-M1",
      mistake: "Takes Chandragupta I, the first great Gupta king, for the founder of the dynasty.",
      remediation: "The Gupta line began with Sri Gupta, Chandragupta I's grandfather. Chandragupta I was its first great king and the first to take the title maharajadhiraja.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M2",
      mistake: "Mixes up Chandragupta I with his successors: the title maharajadhiraja, the conquests in the prashasti, or the time of Faxian.",
      remediation: "Chandragupta I took the title maharajadhiraja. Harishena's prashasti praises his son Samudragupta, and Faxian came under his grandson, Chandragupta II.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M3",
      mistake: "Mixes up Samudragupta and his son Chandragupta II: the veena coins, the war with the Shakas, or Faxian's visit.",
      remediation: "Samudragupta is the king of Harishena's prashasti and the veena coins. His son Chandragupta II overcame the last of the Shakas, and Faxian came in his time.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M4",
      mistake: "Mixes up the Gupta age with Harsha's, in the seventh century: Faxian, Aryabhata or Xuanzang placed at the wrong court.",
      remediation: "Faxian came about 1,600 years ago, under Chandragupta II, and Aryabhata wrote in the Gupta age. Xuanzang came about 1,400 years ago, to Harshavardhana's court.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M5",
      mistake: "Swaps the prashasti's north and south: thinks the rulers of Aryavarta were restored (or those of Dakshinapatha annexed).",
      remediation: "The prashasti says the nine rulers of Aryavarta, the north, were uprooted and their lands annexed. The rulers of Dakshinapatha, the south, surrendered and were allowed to rule again.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M6",
      mistake: "Mixes up who wrote what in the Gupta age, giving Kalidasa's or Harishena's works to the wrong author.",
      remediation: "Harishena composed Samudragupta's prashasti; Kalidasa wrote Abhijnana Shakuntalam and the Meghaduta; Aryabhata wrote the Aryabhatiya, on mathematics and astronomy.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M7",
      mistake: "Thinks the Allahabad pillar was raised for Samudragupta, forgetting the Ashokan edict already on it.",
      remediation: "The Allahabad pillar is an Ashokan pillar carrying one of Ashoka's edicts. Harishena's prashasti of Samudragupta was carved on it about six centuries later.",
      fallback: { kind: "concept", id: "C05" },
    },
    {
      id: "C07-M8",
      mistake: "Confuses the Gupta Chandraguptas with Chandragupta Maurya, the founder of the Mauryan Empire.",
      remediation: "Chandragupta Maurya overthrew the last Nanda king in about 321 BCE, and Megasthenes came to his court. Chandragupta I and II were Gupta kings of the fourth and fifth centuries CE.",
      fallback: { kind: "concept", id: "C05" },
    },
    {
      id: "C07-M9",
      mistake: "Thinks Aryabhata held that the sun goes round the earth, causing day and night.",
      remediation: "Aryabhata said day and night are caused by the earth's rotation on its axis, even though the sun seems to rise and set.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M10",
      mistake: "Takes the prashasti's distant rulers, such as the ruler of Sri Lanka, for kings Samudragupta conquered and annexed.",
      remediation: "The prashasti says the Aryavarta kingdoms were annexed. Distant rulers, such as the ruler of Sri Lanka, submitted and offered daughters in marriage, but kept their kingdoms.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C07-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/ancient-india/2022 Sep 096cc2a3" },
      stem: t`Which one of the following statements about the pillar at Allahabad (Prayaga) is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "pillar" } },
      options: [
        { key: "A", text: t`It carries a prashasti of Samudragupta composed by Kalidasa.`, correct: false, misconceptionId: "C07-M6", value: "kalidasa_prashasti" },
        { key: "B", text: t`It carries a prashasti of Chandragupta I composed by Harishena.`, correct: false, misconceptionId: "C07-M2", value: "prashasti_of_chandragupta_i" },
        { key: "C", text: t`It bore an edict of Ashoka centuries before Harishena's prashasti.`, correct: true, value: "ashoka_and_harishena" },
        { key: "D", text: t`Samudragupta had it raised to carry Harishena's prashasti of him.`, correct: false, misconceptionId: "C07-M7", value: "raised_by_samudragupta" },
      ],
      solution: {
        steps: [
          t`The pillar at Allahabad is an Ashokan pillar: it already carried one of Ashoka's edicts.`,
          t`About six centuries later, Harishena's prashasti of Samudragupta was carved on it.`,
          t`Harishena, Samudragupta's court poet, composed it, not Kalidasa; it praises Samudragupta, not his father.`,
        ],
      },
    },
    {
      id: "C07-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/ancient-india/practice 04512b20" },
      stem: t`Which one of the following statements about Chandragupta I of the Gupta dynasty is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "cg1" } },
      options: [
        { key: "A", text: t`He founded the Gupta dynasty and was the first king of his line.`, correct: false, misconceptionId: "C07-M1", value: "founded_dynasty" },
        { key: "B", text: t`His conquests are the subject of Harishena's prashasti at Allahabad.`, correct: false, misconceptionId: "C07-M2", value: "subject_of_prashasti" },
        { key: "C", text: t`He founded his empire after overthrowing the last Nanda king.`, correct: false, misconceptionId: "C07-M8", value: "overthrew_nanda" },
        { key: "D", text: t`He was the first Gupta ruler to take the title maharajadhiraja.`, correct: true, value: "first_maharajadhiraja" },
      ],
      solution: {
        steps: [
          t`Chandragupta I was the first Gupta ruler to take the title maharajadhiraja.`,
          t`The dynasty began earlier, with his grandfather Sri Gupta.`,
          t`Harishena's prashasti praises his son Samudragupta; the Nandas fell to Chandragupta Maurya, centuries earlier.`,
        ],
      },
    },
    {
      id: "C07-Q3",
      source: { kind: "authored" },
      stem: t`According to Harishena's prashasti, which one of the following is correct about Samudragupta's dealings with other rulers?`,
      verify: { kind: "value", inputs: {  }, params: { q: "rulers" } },
      options: [
        { key: "A", text: t`The Shaka rulers of western India were uprooted, and their lands annexed.`, correct: false, misconceptionId: "C07-M3", value: "shakas_uprooted" },
        { key: "B", text: t`The rulers of Dakshinapatha surrendered, and he let them rule again.`, correct: true, value: "dakshinapatha_restored" },
        { key: "C", text: t`The rulers of Aryavarta kept their kingdoms by paying him tribute.`, correct: false, misconceptionId: "C07-M5", value: "aryavarta_restored" },
        { key: "D", text: t`The ruler of Sri Lanka was defeated, and his kingdom was annexed.`, correct: false, misconceptionId: "C07-M10", value: "sri_lanka_annexed" },
      ],
      solution: {
        steps: [
          t`The rulers of Dakshinapatha surrendered after defeat, and Samudragupta let them rule again.`,
          t`The rulers of Aryavarta were uprooted and their kingdoms annexed.`,
          t`The ruler of Sri Lanka submitted and kept his kingdom; the last Shakas were overcome later, by Chandragupta II.`,
        ],
      },
    },
    {
      id: "C07-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/ancient-india/practice c8c22210" },
      stem: t`Which one of the following statements about Chandragupta II is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "cg2" } },
      options: [
        { key: "A", text: t`He overcame the last of the Shakas in western India.`, correct: true, value: "last_shakas" },
        { key: "B", text: t`His gold coins show him seated, playing the veena.`, correct: false, misconceptionId: "C07-M3", value: "veena_coins" },
        { key: "C", text: t`The Greek envoy Megasthenes described his capital.`, correct: false, misconceptionId: "C07-M8", value: "megasthenes" },
        { key: "D", text: t`The pilgrim Xuanzang spent several years at his court.`, correct: false, misconceptionId: "C07-M4", value: "xuanzang_at_court" },
      ],
      solution: {
        steps: [
          t`Chandragupta II led an army to western India and overcame the last of the Shakas.`,
          t`The veena coins are his father Samudragupta's.`,
          t`Megasthenes came to Chandragupta Maurya's court, and Xuanzang to Harshavardhana's, much later.`,
        ],
      },
    },
    {
      id: "C07-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/ancient-india/practice c15de7a7" },
      stem: t`The Chinese Buddhist pilgrim Faxian came to the subcontinent in the reign of`,
      verify: { kind: "value", inputs: {  }, params: { q: "faxian" } },
      options: [
        { key: "A", text: t`Harshavardhana`, correct: false, misconceptionId: "C07-M4", value: "harshavardhana" },
        { key: "B", text: t`Chandragupta Maurya`, correct: false, misconceptionId: "C07-M8", value: "chandragupta_maurya" },
        { key: "C", text: t`Chandragupta I`, correct: false, misconceptionId: "C07-M2", value: "chandragupta_i" },
        { key: "D", text: t`Chandragupta II`, correct: true, value: "chandragupta_ii" },
      ],
      solution: {
        steps: [
          t`Faxian came about 1,600 years ago, in the time of Chandragupta II.`,
          t`Chandragupta I was his grandfather; Chandragupta Maurya ruled about seven centuries earlier.`,
          t`Harshavardhana ruled about 1,400 years ago; Xuanzang, not Faxian, came to his court.`,
        ],
      },
    },
    {
      id: "C07-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about Aryabhata is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "aryabhata" } },
      options: [
        { key: "A", text: t`He gave a scientific explanation of eclipses, in the Aryabhatiya.`, correct: true, value: "eclipses" },
        { key: "B", text: t`He explained day and night by the sun going round the earth.`, correct: false, misconceptionId: "C07-M9", value: "sun_round_earth" },
        { key: "C", text: t`He wrote the Meghaduta, a Sanskrit poem about a cloud messenger.`, correct: false, misconceptionId: "C07-M6", value: "wrote_meghaduta" },
        { key: "D", text: t`He was the court astronomer of Harshavardhana of Kanauj.`, correct: false, misconceptionId: "C07-M4", value: "harsha_astronomer" },
      ],
      solution: {
        steps: [
          t`In the Aryabhatiya, Aryabhata gave a scientific explanation of eclipses.`,
          t`He said day and night come from the earth's rotation; the sun only seems to go round.`,
          t`Kalidasa wrote the Meghaduta, and Aryabhata wrote about a century before Harsha's reign.`,
        ],
      },
    },
  ],
};
