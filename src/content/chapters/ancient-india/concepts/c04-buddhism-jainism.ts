import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c04: Concept = {
  id: "C04",
  status: "approved",
  hook: {
    prompt: t`Buddhist stories tell of a young man who left a comfortable home and starved himself until he was too weak to think. Then he began to eat again, and his fellow ascetics left him in disgust. Was he giving up?`,
    reveal: t`No. He had decided that neither a life of luxury nor severe penance leads to wisdom. Meditating under a peepal tree at Bodh Gaya, he became the Buddha, 'the awakened one', and taught a middle way.`,
  },
  explanation: {
    intuition: [
      t`About 2500 years ago, several new teachers in north India questioned the Vedic sacrifices and the priests who performed them.`,
      t`Two of them started traditions that are still followed: the Buddha and Mahavira.`,
      t`**Buddhism** grew from the teachings of the Buddha; **Jainism** grew from the teachings of Mahavira.`,
      t`Both men were kshatriyas from **ganas**, states ruled by assemblies rather than by a single king.`,
      t`Both taught in **Prakrit**, the language of ordinary people, not in Sanskrit, the language of the Vedas.`,
      t`Both said that how a person lives matters more than birth or sacrifice.`,
    ],
    figure: F.teachersGanas,
    formal: [
      {
        title: "The Buddha's life",
        figure: F.buddhaLife,
        points: [
          t`**Siddhartha**, also called **Gautama**, was a kshatriya of the **Sakya gana**; Buddhist tradition places his birth at **Lumbini**.`,
          t`His dates are disputed; he is usually placed around the 6th to 5th century BCE.`,
          t`He left home in search of knowledge and tried severe penance, then gave it up.`,
          t`He attained **enlightenment** (understanding of the truth) while meditating under a peepal tree at **Bodh Gaya**.`,
          t`He gave his first sermon at **Sarnath**, near Varanasi; Buddhists call it 'turning the wheel of dharma'.`,
          t`He taught for the rest of his life and died at **Kusinagara**; his death is called the **mahaparinirvana**.`,
        ],
      },
      {
        title: "The Four Noble Truths",
        figure: F.fourTruths,
        points: [
          t`First: life is full of suffering and unhappiness, called **dukkha**.`,
          t`Second: suffering is caused by craving, the constant wanting of things, which the Buddha called **tanha** ('thirst').`,
          t`Third: suffering can end; its ending is called **nirvana** (nibbana in Pali).`,
          t`Fourth: the way to end it is the **Eightfold Path**.`,
          t`The Buddha also taught that the world is **impermanent**: it is always changing.`,
          t`He taught **anatta**, 'no self': nothing in the world is permanent or eternal, not even a soul.`,
        ],
      },
      {
        title: "The Eightfold Path",
        figure: F.eightfoldPath,
        points: [
          t`Its eight steps are right view, right resolve, right speech and right action.`,
          t`The other four are right livelihood, right effort, right mindfulness and right concentration.`,
          t`Together they make the **middle way**, between a life of luxury and a life of severe penance.`,
          t`He asked people to be kind and to respect the lives of others, including animals.`,
          t`He taught that the results of our actions, called **karma**, affect us in this life and the next.`,
          t`He encouraged people to think for themselves rather than simply accept what he said.`,
        ],
      },
      {
        title: "The sangha",
        figure: F.sanghaFigure,
        points: [
          t`The **sangha** was the community of Buddhist monks, called **bhikkhus**, and nuns, called **bhikkhunis**.`,
          t`They lived simply and begged for food from lay followers, who were not monks.`,
          t`Their rules are collected in the **Vinaya Pitaka**.`,
          t`Women were admitted too: **Mahapajapati Gotami**, the Buddha's foster mother, was the first woman ordained as a nun.`,
          t`Members came from many groups: kings, rich men, craftspeople, workers and slaves.`,
          t`Some needed permission to join: children from their parents, slaves from their masters.`,
        ],
      },
      {
        title: "The Tipitaka and later schools",
        figure: F.tipitaka,
        points: [
          t`The Buddha's teachings were compiled after his death in the **Tipitaka** ('three baskets'), in Pali, a Prakrit.`,
          t`The **Vinaya Pitaka** holds the rules for the sangha; the **Sutta Pitaka** holds the Buddha's teachings.`,
          t`The **Abhidhamma Pitaka** holds philosophy; the **Jataka** stories of his earlier births sit inside the Sutta Pitaka.`,
          t`Buddhist tradition tells of councils of monks, including one at Pataliputra under Ashoka and one under Kanishka.`,
          t`Later, **Mahayana** Buddhists honoured **Bodhisattvas**: beings who put off their own nirvana to help others.`,
          t`They worshipped images of the Buddha and called the older schools **Hinayana**, 'lesser vehicle', a name those schools never used; the one surviving is **Theravada**.`,
        ],
      },
      {
        title: "Mahavira and the tirthankaras",
        figure: F.tirthankaras,
        points: [
          t`**Vardhamana Mahavira** was a kshatriya prince of the **Lichchhavis**, part of the **Vajji** sangha, a gana.`,
          t`He left home at about thirty and lived a hard life for twelve years before attaining enlightenment.`,
          t`He is called the **jina**, 'the conqueror'; his followers are called **Jainas**.`,
          t`A **tirthankara** ('ford-maker') is a teacher who guides people across the river of existence.`,
          t`Jaina tradition counts 24 tirthankaras: **Rishabhanatha** the first, **Parshvanatha** the 23rd and Mahavira the 24th.`,
          t`So Jainas hold that Mahavira carried on an older path rather than founding a new one.`,
        ],
      },
      {
        title: "What the Jainas taught",
        figure: F.jainaVows,
        points: [
          t`Jainas teach that the whole world is alive: even stones, rocks and water have life.`,
          t`So the heart of Jainism is **ahimsa**: not hurting or killing any living being, even insects.`,
          t`Jaina monks and nuns take five vows: not to kill, steal or lie; to stay celibate; and to own no property.`,
          t`Jaina tradition says Parshvanatha taught four vows and Mahavira added celibacy, called **brahmacharya**.`,
          t`Farmers had to kill insects to protect crops, so Jainism was supported mainly by traders.`,
          t`Jainas later split into **Digambaras** ('sky-clad', whose monks wear no clothes) and **Shvetambaras** ('white-clad').`,
        ],
      },
      {
        title: "What the two shared",
        figure: F.buddhismJainism,
        points: [
          t`Both rejected the Vedic sacrifices and the authority of the Vedas.`,
          t`Both welcomed men and women as followers, whatever their varna.`,
          t`Both taught in Prakrit so that ordinary people could understand.`,
          t`Mahavira's teachings were written down in their present form at **Valabhi**, in Gujarat, about 1500 years ago.`,
          t`These Jaina texts are called the **Agamas**; the Buddhist ones are the Tipitaka.`,
        ],
      },
    ],
    worked: {
      prompt: t`Say whether each belongs to Buddhism, Jainism or both: (a) the title jina; (b) the Eightfold Path; (c) rejecting Vedic sacrifice; (d) the Digambara and Shvetambara sects.`,
      steps: [
        t`(a) Jina, 'the conqueror', is Mahavira's title, so it is Jaina.`,
        t`(b) The Eightfold Path is the fourth of the Buddha's Noble Truths, so it is Buddhist.`,
        t`(c) The Buddha and Mahavira both rejected Vedic sacrifice, so it belongs to both.`,
        t`(d) Digambaras and Shvetambaras are the two Jaina sects.`,
      ],
      answer: t`(a) Jainism, (b) Buddhism, (c) both, (d) Jainism`,
    },
    visualSpec: t`A map of the Ganga plain that marks Lumbini, Bodh Gaya, Sarnath and Kusinagara in the order of the Buddha's life, with Mahavira's Vajji lands beside them.`,
  },
  misconceptions: [
    {
      id: "C04-M1",
      mistake: "Mixes up the places of the Buddha's life: Lumbini, Bodh Gaya, Sarnath and Kusinagara.",
      remediation: "Tradition places his birth at Lumbini. He attained enlightenment at Bodh Gaya, gave his first sermon at Sarnath and died at Kusinagara.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M2",
      mistake: "Mixes up Jaina and Buddhist terms and texts: tirthankaras, the jina and the Agamas with Bodhisattvas and the Tipitaka.",
      remediation: "Tirthankaras, the jina and the Agamas are Jaina. Bodhisattvas, the sangha's Vinaya and the Tipitaka are Buddhist.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M3",
      mistake: "Thinks the Buddha and Mahavira kept the Vedic religion: the authority of the Vedas and its sacrifices.",
      remediation: "Both rejected the Vedic sacrifices and the authority of the Vedas. They taught that how a person lives matters, not sacrifice.",
      fallback: { kind: "concept", id: "C02" },
    },
    {
      id: "C04-M4",
      mistake: "Thinks the Buddha and Mahavira taught in Sanskrit, the language of the Vedas.",
      remediation: "Both taught in Prakrit, the language of ordinary people. The Tipitaka is in Pali, a Prakrit.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M5",
      mistake: "Thinks the Buddha taught severe penance and fasting as the way to enlightenment.",
      remediation: "The Buddha tried severe penance and gave it up. He taught a middle way between luxury and severe penance.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M6",
      mistake: "Mixes up the three baskets of the Tipitaka, or takes the Jataka stories for one of them.",
      remediation: "The Vinaya Pitaka holds the sangha's rules, the Sutta Pitaka the Buddha's teachings and the Abhidhamma philosophy. The Jatakas sit inside the Sutta Pitaka.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M7",
      mistake: "Mixes up the Mahayana Bodhisattva with the older tradition's ideal of seeking one's own nirvana.",
      remediation: "A Bodhisattva puts off his own nirvana to help others reach it. The older tradition stressed reaching nirvana by one's own effort.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M8",
      mistake: "Thinks the Buddha and Mahavira were sons of the king of a great kingdom such as Magadha.",
      remediation: "Both were kshatriyas from ganas: the Buddha from the Sakya gana, Mahavira from the Lichchhavis of the Vajji sangha.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M9",
      mistake: "Thinks Mahavira founded Jainism as its first tirthankara.",
      remediation: "Jaina tradition counts 24 tirthankaras: Rishabhanatha the first, Parshvanatha the 23rd and Mahavira the 24th.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M10",
      mistake: "Thinks the Buddhist sangha was closed to women.",
      remediation: "Women joined the sangha as nuns. Mahapajapati Gotami, the Buddha's foster mother, was the first woman ordained.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C04-Q1",
      source: { kind: "authored" },
      stem: t`Which statement about the Buddha's life is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "life" } },
      options: [
        { key: "A", text: t`He attained enlightenment through years of severe fasting.`, correct: false, misconceptionId: "C04-M5", value: "penance_enlightened" },
        { key: "B", text: t`He was the son of the king who ruled Magadha.`, correct: false, misconceptionId: "C04-M8", value: "magadha_king_son" },
        { key: "C", text: t`He gave his first sermon at Sarnath, near Varanasi.`, correct: true, value: "sarnath_sermon" },
        { key: "D", text: t`He attained enlightenment at Lumbini, where he was born.`, correct: false, misconceptionId: "C04-M1", value: "lumbini_enlightened" },
      ],
      solution: {
        steps: [
          t`The Buddha attained enlightenment at Bodh Gaya, then gave his first sermon at Sarnath, near Varanasi.`,
          t`He gave up severe penance before his enlightenment and taught a middle way.`,
          t`He was a kshatriya of the Sakya gana, not a son of Magadha's king.`,
        ],
      },
    },
    {
      id: "C04-Q2",
      source: { kind: "authored" },
      stem: t`Consider the following statements about the Buddhist sangha: (1) Mahapajapati Gotami, the Buddha's foster mother, became the first woman ordained as a nun. (2) The rules for monks and nuns are collected in the Vinaya Pitaka. (3) Monks of the sangha were expected to perform Vedic sacrifices. Which of the statements given above is/are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "sangha" } },
      options: [
        { key: "A", text: t`1, 2 and 3`, correct: false, misconceptionId: "C04-M3", value: "all_three" },
        { key: "B", text: t`2 and 3 only`, correct: false, misconceptionId: "C04-M10", value: "two_three" },
        { key: "C", text: t`1 and 3 only`, correct: false, misconceptionId: "C04-M6", value: "one_three" },
        { key: "D", text: t`1 and 2 only`, correct: true, value: "one_two" },
      ],
      solution: {
        steps: [
          t`Statement 1 is correct: Mahapajapati Gotami was the first woman ordained as a nun.`,
          t`Statement 2 is correct: the Vinaya Pitaka holds the rules for monks and nuns.`,
          t`Statement 3 is wrong: the Buddha rejected Vedic sacrifices.`,
        ],
      },
    },
    {
      id: "C04-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/ancient-india/practice 6df4bdca" },
      stem: t`Which statement about the Tipitaka is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "tipitaka" } },
      options: [
        { key: "A", text: t`It is the Jaina canon, written down at Valabhi.`, correct: false, misconceptionId: "C04-M2", value: "jain_canon" },
        { key: "B", text: t`It was composed in Sanskrit, the language of the Vedas.`, correct: false, misconceptionId: "C04-M4", value: "sanskrit_text" },
        { key: "C", text: t`Its Sutta Pitaka holds the teachings of the Buddha.`, correct: true, value: "sutta_teachings" },
        { key: "D", text: t`The Jataka tales form one of its three baskets.`, correct: false, misconceptionId: "C04-M6", value: "jatakas_basket" },
      ],
      solution: {
        steps: [
          t`The Tipitaka's three baskets are the Vinaya, the Sutta and the Abhidhamma Pitakas.`,
          t`The Sutta Pitaka holds the Buddha's teachings; the Jatakas sit inside it and are not a basket of their own.`,
          t`It is in Pali, a Prakrit; the Jaina texts written down at Valabhi are the Agamas.`,
        ],
      },
    },
    {
      id: "C04-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/ancient-india/practice fe77433d" },
      stem: t`In Mahayana Buddhism, a Bodhisattva is`,
      verify: { kind: "value", inputs: {  }, params: { q: "bodhisattva" } },
      options: [
        { key: "A", text: t`a monk who seeks his own nirvana alone, by his own effort`, correct: false, misconceptionId: "C04-M7", value: "own_nirvana_alone" },
        { key: "B", text: t`one of the 24 ford-makers, of whom Mahavira was the last`, correct: false, misconceptionId: "C04-M2", value: "ford_maker" },
        { key: "C", text: t`a monk who wins nirvana by starving the body in penance`, correct: false, misconceptionId: "C04-M5", value: "starves_body" },
        { key: "D", text: t`a being who puts off his own nirvana to help others`, correct: true, value: "delays_nirvana" },
      ],
      solution: {
        steps: [
          t`Mahayana Buddhists honoured Bodhisattvas, beings who put off their own nirvana to help others reach it.`,
          t`The older tradition stressed reaching nirvana by one's own effort.`,
          t`The 24 ford-makers are the Jaina tirthankaras, and the Buddha rejected severe penance.`,
        ],
      },
    },
    {
      id: "C04-Q5",
      source: { kind: "authored" },
      stem: t`Which statement about Jainism is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "jainism" } },
      options: [
        { key: "A", text: t`It accepted the authority of the Vedas and their sacrifices.`, correct: false, misconceptionId: "C04-M3", value: "accepts_vedas" },
        { key: "B", text: t`Mahavira was its 24th tirthankara; Parshvanatha was the 23rd.`, correct: true, value: "mahavira_24th" },
        { key: "C", text: t`Mahavira founded it, and was the first of its tirthankaras.`, correct: false, misconceptionId: "C04-M9", value: "mahavira_first" },
        { key: "D", text: t`Its sacred texts are the three baskets of the Tipitaka.`, correct: false, misconceptionId: "C04-M2", value: "tipitaka_jain" },
      ],
      solution: {
        steps: [
          t`Jaina tradition counts 24 tirthankaras: Rishabhanatha the first, Parshvanatha the 23rd and Mahavira the 24th.`,
          t`The Jaina texts are the Agamas; the Tipitaka is Buddhist.`,
          t`Jainism rejected the authority of the Vedas and taught ahimsa.`,
        ],
      },
    },
    {
      id: "C04-Q6",
      source: { kind: "authored" },
      stem: t`Consider the following statements about the Buddha and Mahavira: (1) Both rejected the authority of the Vedas. (2) Both were born into the royal family of the kingdom of Magadha. (3) Both taught in Prakrit, the language of ordinary people. Which of the statements given above is/are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "shared" } },
      options: [
        { key: "A", text: t`1 and 3 only`, correct: true, value: "one_three" },
        { key: "B", text: t`1, 2 and 3`, correct: false, misconceptionId: "C04-M8", value: "all_three" },
        { key: "C", text: t`2 and 3 only`, correct: false, misconceptionId: "C04-M3", value: "two_three" },
        { key: "D", text: t`1 and 2 only`, correct: false, misconceptionId: "C04-M4", value: "one_two" },
      ],
      solution: {
        steps: [
          t`Statement 1 is correct: both rejected the authority of the Vedas.`,
          t`Statement 2 is wrong: the Buddha came from the Sakya gana and Mahavira from the Lichchhavis.`,
          t`Statement 3 is correct: both taught in Prakrit.`,
        ],
      },
    },
  ],
};
