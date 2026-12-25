import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c09: Concept = {
  id: "C09",
  status: "approved",
  hook: {
    prompt: t`In the first century CE, a Roman writer complained that Rome was pouring its money into India, to buy luxuries such as pepper, gems and fine cloth. Who was he, and how can historians check his complaint?`,
    reveal: t`He was **Pliny the Elder**, in his book, the **Natural History**. Hoards of Roman coins dug up in south India back him up: one kind of source checks another.`,
  },
  explanation: {
    intuition: [
      t`A **source** is anything from the past that tells historians what happened.`,
      t`**Texts** are writings that were copied by hand: sacred books, epics, law books, plays and travellers' accounts.`,
      t`**Inscriptions** are writings cut into hard surfaces, such as stone or metal.`,
      t`**Coins** show who ruled, which metals were used, and how far trade reached.`,
      t`Each kind of source shows some things and hides others, so historians compare them.`,
      t`Many sources could be read only after scholars **deciphered** (worked out) their forgotten scripts.`,
    ],
    figure: F.sourcesTree,
    formal: [
      {
        title: "Manuscripts and inscriptions",
        figure: F.manuscriptInscription,
        points: [
          t`A **manuscript** is a book written by hand.`,
          t`Ancient manuscripts were written on **palm leaves**, or on the bark of the **birch**, a tree of the Himalayas.`,
          t`Many were eaten by insects or lost; others were copied again and again, so copies differ.`,
          t`An **inscription** is writing on a hard surface, such as a stone pillar, a rock or a copper plate.`,
          t`Grants of land, for example, were often recorded on **copper plates**.`,
          t`**Epigraphy** is the study of inscriptions; an **epigraphist** reads and explains them.`,
        ],
      },
      {
        title: "Reading the old scripts",
        figure: F.scriptDirections,
        points: [
          t`The earliest inscriptions are mostly in **Prakrit**, a spoken language of the people, not in Sanskrit.`,
          t`Most use one of two scripts: **Brahmi** across most of India, and **Kharosthi** in the north-west.`,
          t`Brahmi is written left to right; Kharosthi, right to left.`,
          t`In the 1830s **James Prinsep**, an officer in the East India Company's mint, deciphered both scripts.`,
          t`Kharosthi was read by comparing Indo-Greek coins, which carry a king's name in Greek and in Kharosthi.`,
          t`Once read, Ashoka's inscriptions call their king **devanampiya**, 'beloved of the gods', and **piyadassi**, 'pleasant to behold'.`,
        ],
      },
      {
        title: "What inscriptions cannot tell",
        points: [
          t`Some letters are faint or damaged, so a word may be missing or uncertain.`,
          t`The exact meaning of some words is still not clear.`,
          t`Thousands of inscriptions have been found, but not all have been deciphered or published.`,
          t`Inscriptions record what those who had them made thought important: grand, unique events.`,
          t`Routine farming and the joys and sorrows of daily life rarely find mention in them.`,
          t`They show the point of view of the kings and donors who paid for them.`,
        ],
      },
      {
        title: "Coins and numismatics",
        figure: F.coinsSources,
        points: [
          t`**Numismatics** is the study of coins: their scripts, images and metal, and where they are found.`,
          t`**Punch-marked** coins of silver and copper, from about the sixth century BCE, were among the earliest.`,
          t`They were stamped with symbols, not with rulers' names or faces.`,
          t`The **Indo-Greeks**, c. second century BCE, issued the first coins with rulers' names and images.`,
          t`The **Kushanas** issued the first gold coins, c. first century CE, close in weight to Roman ones.`,
          t`The Guptas later issued fine gold coins; hoards of Roman coins in south India show trade with Rome.`,
        ],
      },
      {
        title: "Sacred texts and epics",
        figure: F.sacredTexts,
        points: [
          t`The **Vedas**, the oldest Indian texts, were passed on by word of mouth for centuries before being written down.`,
          t`By tradition, **Valmiki** composed the **Ramayana**, and **Vyasa** the **Mahabharata**.`,
          t`The Mahabharata, with over 100,000 verses, grew over about a thousand years, from c. 500 BCE.`,
          t`The **Puranas** ('old' stories) tell of gods such as Vishnu and Shiva; tradition counts eighteen major ones.`,
          t`Buddhist texts such as the **Tripitakas** and the **Jatakas**, and the Jain Agamas, are sources too.`,
        ],
      },
      {
        title: "Law books and the critical edition",
        figure: F.criticalEdition,
        points: [
          t`The **Dharmashastras**, written in Sanskrit by Brahmanas, laid down rules for social life.`,
          t`The best known, the **Manusmriti**, was compiled c. 200 BCE to 200 CE; it sets out each varna's duties.`,
          t`These law books recognised eight forms of marriage.`,
          t`In 1919, scholars led by **V. S. Sukthankar** began a **critical edition** of the Mahabharata.`,
          t`A critical edition compares many manuscripts to recover the verses common to most; theirs drew on manuscripts from across India.`,
          t`The work, at the Bhandarkar Oriental Research Institute, Pune, took 47 years and was finished in 1966.`,
        ],
      },
      {
        title: "Treatises on grammar, yoga, statecraft",
        figure: F.treatisesTable,
        points: [
          t`A **treatise** is a book that sets out one subject in order.`,
          t`**Panini's Ashtadhyayi**, 'eight chapters', is a grammar of Sanskrit.`,
          t`**Patanjali** wrote a great commentary on Panini; the **Yoga Sutras**, on yoga's eight limbs, are also credited to a Patanjali.`,
          t`The **Arthashastra** deals with **statecraft**: how a king should govern, collect taxes, use spies and wage war.`,
          t`Tradition credits it to **Kautilya** (Chanakya), Chandragupta Maurya's minister; parts were probably written later.`,
          t`R. Shamasastry found a manuscript of it in 1905 and later published it.`,
        ],
      },
      {
        title: "Plays, poems and biographies",
        figure: F.playsTable,
        points: [
          t`**Kalidasa**, of the Gupta age, wrote the play Abhijnana Shakuntalam and the poem Meghaduta.`,
          t`**Bhasa** was an early playwright; **Shudraka** wrote the **Mricchakatika**, 'the little clay cart'.`,
          t`**Vishakhadatta's Mudrarakshasa** is a play about Chanakya's plans for Chandragupta Maurya.`,
          t`**Banabhatta** (Bana) wrote the **Harshacharita**, a life of King Harsha, in Sanskrit.`,
          t`**Ashvaghosha** wrote the **Buddhacharita**, a life of the Buddha.`,
          t`In the south, the **Sangam** poems in Tamil describe chiefs, poets and trade.`,
        ],
      },
      {
        title: "Accounts by foreigners",
        figure: F.foreignAccounts,
        points: [
          t`**Megasthenes**, a Greek envoy at Chandragupta's court, wrote the **Indica**; it survives only in later writers' quotations.`,
          t`**Pliny the Elder**, a Roman, wrote the **Natural History** in Latin, in the first century CE.`,
          t`The **Periplus of the Erythraean Sea**, by an unknown Greek sailor, c. first century CE, describes ports and trade.`,
          t`It names ports such as **Barygaza**, today's Bharuch in Gujarat.`,
          t`The Chinese pilgrims **Faxian** and **Xuanzang** came later, and wrote of what they saw.`,
        ],
      },
    ],
    worked: {
      figure: F.sourcesSort,
      prompt: t`Sort these four sources into texts by Indians, inscriptions and foreign accounts, and say what each tells: the Harshacharita, the Junagadh inscription of Rudradaman, the Periplus of the Erythraean Sea and the Mudrarakshasa.`,
      steps: [
        t`The **Harshacharita** is a text: Bana's life of King Harsha, in Sanskrit.`,
        t`The **Mudrarakshasa** is a text too: Vishakhadatta's play about Chanakya and Chandragupta Maurya.`,
        t`**Rudradaman's** record at Junagadh is an inscription, cut on a rock, a long early one in Sanskrit.`,
        t`The **Periplus** is a foreign account: an unknown Greek sailor's guide to ports and trade.`,
      ],
      answer: t`Texts: the Harshacharita and the Mudrarakshasa. Inscription: Rudradaman's at Junagadh. Foreign account: the Periplus.`,
    },
    visualSpec: t`Three trays, texts, inscriptions and coins: tapping a source shows what it tells, what it leaves out, and who first read it.`,
  },
  misconceptions: [
    {
      id: "C09-M1",
      mistake: "Thinks the earliest inscriptions, Ashoka's among them, were written in Sanskrit.",
      remediation: "The earliest inscriptions, Ashoka's among them, are mostly in Prakrit. Long inscriptions in Sanskrit came later.",
      fallback: { kind: "concept", id: "C05" },
    },
    {
      id: "C09-M2",
      mistake: "Takes inscriptions as a full record of the past, ordinary daily life and farming included.",
      remediation: "Inscriptions record what those who paid for them thought important: grand, unique events. Routine farming and daily life rarely find mention.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M3",
      mistake: "Swaps epigraphy and numismatics.",
      remediation: "Epigraphy is the study of inscriptions. Numismatics is the study of coins.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M4",
      mistake: "Thinks punch-marked coins carried the names and portraits of kings.",
      remediation: "Punch-marked coins of silver and copper were stamped with symbols. Coins with rulers' names and images came later, with the Indo-Greeks.",
      fallback: { kind: "concept", id: "C03" },
    },
    {
      id: "C09-M5",
      mistake: "Gives the Guptas' famous gold coins the early firsts in Indian coinage.",
      remediation: "The Indo-Greeks issued the first coins with rulers' names and images, and the Kushanas the first gold coins. The Guptas came later.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M6",
      mistake: "Swaps the two coin firsts: thinks the Kushanas, not the Indo-Greeks, first put rulers' names and images on coins.",
      remediation: "The Indo-Greeks, c. second century BCE, issued the first coins with rulers' names and images. The Kushanas, c. first century CE, issued the first gold coins.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M7",
      mistake: "Swaps the traditional authors of the two epics, Valmiki and Vyasa.",
      remediation: "By tradition, Valmiki composed the Ramayana, and Vyasa the Mahabharata.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M8",
      mistake: "Mixes up the two Mauryan-age sources, Kautilya's Arthashastra and Megasthenes's Indica.",
      remediation: "The Arthashastra is a Sanskrit treatise on statecraft, credited by tradition to Kautilya. The Indica is the account of Megasthenes, a Greek envoy.",
      fallback: { kind: "concept", id: "C05" },
    },
    {
      id: "C09-M9",
      mistake: "Mixes up the Arthashastra with the Dharmashastras, such as the Manusmriti.",
      remediation: "The Arthashastra, credited to Kautilya, deals with statecraft. The Manusmriti, credited to Manu, lays down social rules: varna duties and forms of marriage.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M10",
      mistake: "Mixes up Panini's Ashtadhyayi with other treatises, such as those on statecraft or yoga.",
      remediation: "Panini's Ashtadhyayi, 'eight chapters', is a grammar of Sanskrit. Yoga's eight limbs are in the Yoga Sutras, credited to Patanjali.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C09-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/ancient-india/2024 Apr ace175f2" },
      stem: t`Which one of the following statements about ancient Indian inscriptions is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "inscr" } },
      options: [
        { key: "A", text: t`Most inscriptions describe routine farming and everyday life in detail.`, correct: false, misconceptionId: "C09-M2", value: "record_daily_life" },
        { key: "B", text: t`The study of inscriptions on stone and metal is called numismatics.`, correct: false, misconceptionId: "C09-M3", value: "inscr_numismatics" },
        { key: "C", text: t`James Prinsep deciphered the Brahmi and Kharosthi scripts in the 1830s.`, correct: true, value: "prinsep_1830s" },
        { key: "D", text: t`The earliest inscriptions, Ashoka's among them, are in Sanskrit.`, correct: false, misconceptionId: "C09-M1", value: "earliest_sanskrit" },
      ],
      solution: {
        steps: [
          t`James Prinsep, an officer in the East India Company's mint, deciphered Brahmi and Kharosthi in the 1830s.`,
          t`The earliest inscriptions are mostly in Prakrit, and they record grand events far more than routine farming.`,
          t`The study of inscriptions is epigraphy; numismatics is the study of coins.`,
        ],
      },
    },
    {
      id: "C09-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/ancient-india/2024 Apr 5ecef4f9" },
      stem: t`The first coins in the subcontinent to carry the names and images of rulers were issued by the`,
      verify: { kind: "value", inputs: {  }, params: { q: "portraits" } },
      options: [
        { key: "A", text: t`Indo-Greeks`, correct: true, value: "indo_greeks" },
        { key: "B", text: t`Mauryas`, correct: false, misconceptionId: "C09-M4", value: "mauryas" },
        { key: "C", text: t`Guptas`, correct: false, misconceptionId: "C09-M5", value: "guptas" },
        { key: "D", text: t`Kushanas`, correct: false, misconceptionId: "C09-M6", value: "kushanas" },
      ],
      solution: {
        steps: [
          t`Punch-marked coins, used in Mauryan times too, carried symbols, not rulers' names.`,
          t`The Indo-Greeks, c. second century BCE, issued the first coins with rulers' names and images.`,
          t`The Kushanas came later, with the first gold coins; the Guptas later still.`,
        ],
      },
    },
    {
      id: "C09-Q3",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about early Indian coins is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "coins" } },
      options: [
        { key: "A", text: t`Punch-marked coins were stamped with the names and portraits of kings.`, correct: false, misconceptionId: "C09-M4", value: "punch_portraits" },
        { key: "B", text: t`Gupta gold coins were the first to carry a ruler's name and image.`, correct: false, misconceptionId: "C09-M5", value: "gupta_first_portraits" },
        { key: "C", text: t`The study of coins, their images, scripts and metal, is called epigraphy.`, correct: false, misconceptionId: "C09-M3", value: "coins_epigraphy" },
        { key: "D", text: t`The Kushanas issued the first gold coins, around the first century CE.`, correct: true, value: "kushana_first_gold" },
      ],
      solution: {
        steps: [
          t`The Kushanas issued the first gold coins, c. first century CE.`,
          t`Punch-marked coins bore symbols; the Indo-Greeks first put rulers' names and images on coins.`,
          t`The study of coins is numismatics; epigraphy is the study of inscriptions.`,
        ],
      },
    },
    {
      id: "C09-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/ancient-india/2023 Apr 56384890" },
      stem: t`Which one of the following works is correctly paired with the author tradition gives it?`,
      verify: { kind: "value", inputs: {  }, params: { q: "authors" } },
      options: [
        { key: "A", text: t`Mricchakatika: Shudraka`, correct: true, value: "mricchakatika_shudraka" },
        { key: "B", text: t`Mahabharata: Valmiki`, correct: false, misconceptionId: "C09-M7", value: "mahabharata_valmiki" },
        { key: "C", text: t`Arthashastra: Megasthenes`, correct: false, misconceptionId: "C09-M8", value: "arthashastra_megasthenes" },
        { key: "D", text: t`Manusmriti: Kautilya`, correct: false, misconceptionId: "C09-M9", value: "manusmriti_kautilya" },
      ],
      solution: {
        steps: [
          t`The Mricchakatika, 'the little clay cart', is credited to Shudraka.`,
          t`Tradition names Vyasa for the Mahabharata, Kautilya for the Arthashastra and Manu for the Manusmriti.`,
          t`Megasthenes wrote the Indica, a Greek envoy's account.`,
        ],
      },
    },
    {
      id: "C09-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/ancient-india/2022 Apr e25a9632" },
      stem: t`The Arthashastra, a Sanskrit treatise that tradition links with Kautilya, deals mainly with`,
      verify: { kind: "value", inputs: {  }, params: { q: "arthashastra" } },
      options: [
        { key: "A", text: t`the duties of each varna and the forms of marriage`, correct: false, misconceptionId: "C09-M9", value: "varna_marriage" },
        { key: "B", text: t`the rules of Sanskrit grammar, set out in eight chapters`, correct: false, misconceptionId: "C09-M10", value: "grammar" },
        { key: "C", text: t`statecraft: how a king should govern, tax and wage war`, correct: true, value: "statecraft" },
        { key: "D", text: t`what a Greek envoy saw at the Mauryan court in Pataliputra`, correct: false, misconceptionId: "C09-M8", value: "greek_envoy" },
      ],
      solution: {
        steps: [
          t`The Arthashastra deals with statecraft: governing, taxes, spies and war.`,
          t`The Indica of Megasthenes describes the Mauryan court; the Manusmriti sets out varna duties and marriage.`,
          t`Panini's Ashtadhyayi is the grammar of Sanskrit in eight chapters.`,
        ],
      },
    },
    {
      id: "C09-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about ancient Indian texts is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "texts" } },
      options: [
        { key: "A", text: t`The Manusmriti, compiled c. 200 BCE–200 CE, is a manual of statecraft.`, correct: false, misconceptionId: "C09-M9", value: "manusmriti_statecraft" },
        { key: "B", text: t`Scholars at Pune prepared a critical edition of the Mahabharata, 1919–66.`, correct: true, value: "critical_edition" },
        { key: "C", text: t`Tradition names Vyasa as the composer of the Ramayana.`, correct: false, misconceptionId: "C09-M7", value: "ramayana_vyasa" },
        { key: "D", text: t`Panini's Ashtadhyayi sets out the eight limbs of yoga.`, correct: false, misconceptionId: "C09-M10", value: "ashtadhyayi_yoga" },
      ],
      solution: {
        steps: [
          t`Scholars led by V. S. Sukthankar, at Pune, prepared a critical edition of the Mahabharata from 1919 to 1966.`,
          t`Tradition names Valmiki, not Vyasa, as the composer of the Ramayana.`,
          t`The Ashtadhyayi is a grammar; the Manusmriti is a law book, not a manual of statecraft.`,
        ],
      },
    },
  ],
};
