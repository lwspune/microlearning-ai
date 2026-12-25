import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c05: Concept = {
  id: "C05",
  status: "approved",
  hook: {
    prompt: t`India's passports and banknotes carry the same picture: lions standing back to back, three of them in view, above a wheel. The lions were carved in stone more than 2,200 years ago. Where do they come from?`,
    reveal: t`They crown a polished stone pillar that the emperor Ashoka set up at Sarnath, near Varanasi. This Lion Capital was adopted as India's national emblem in 1950.`,
  },
  explanation: {
    intuition: [
      t`An **empire** is a very large state in which one ruler controls many lands and peoples.`,
      t`From about 321 BCE the **Maurya** kings turned Magadha into an empire, ruled from Pataliputra.`,
      t`Its founder was **Chandragupta Maurya**; his son Bindusara and his grandson **Ashoka** ruled after him.`,
      t`A Greek envoy, **Megasthenes**, lived at Chandragupta's court and described the capital, Pataliputra.`,
      t`Ashoka conquered **Kalinga**, but the bloodshed filled him with regret, and he gave up wars of conquest.`,
      t`He then spread **dhamma**, a code of good conduct, through messages cut on rocks and pillars.`,
    ],
    figure: F.mauryanIdea,
    formal: [
      {
        title: "Founding the empire",
        figure: F.mauryaLine,
        points: [
          t`**Chandragupta Maurya** founded the Mauryan Empire in about 321 BCE, after overthrowing the last Nanda king of Magadha.`,
          t`His control reached as far north-west as Afghanistan and Baluchistan.`,
          t`**Chanakya**, also called **Kautilya**, is traditionally believed to have been his minister.`,
          t`Parts of the **Arthashastra**, a Sanskrit text on statecraft, were probably composed by Chanakya.`,
          t`Chandragupta's son **Bindusara** ruled next, and then Bindusara's son **Ashoka**, in the third century BCE.`,
          t`Do not confuse him with **Chandragupta I**, the first great king of the Gupta dynasty, in the fourth century CE.`,
        ],
      },
      {
        title: "Megasthenes and the Indica",
        figure: F.megasthenesFlow,
        points: [
          t`**Seleucus Nicator**, a Greek ruler of West Asia, sent **Megasthenes** as his ambassador to Chandragupta's court.`,
          t`Seleucus had been one of Alexander's generals, but Megasthenes came later, not with Alexander's army.`,
          t`Megasthenes wrote an account of India, the **Indica**.`,
          t`The Indica itself is lost; it survives in passages quoted by later Greek and Roman writers.`,
          t`He described Pataliputra as a large city with a massive wall, 570 towers and 64 gates.`,
          t`Its houses, two and three storeys high, were built of wood and mud brick.`,
        ],
      },
      {
        title: "Running the empire",
        figure: F.mauryanCentresMap,
        points: [
          t`The empire had five major political centres, all named in Ashoka's inscriptions.`,
          t`**Pataliputra** was the capital; **Taxila**, **Ujjayini**, **Tosali** and **Suvarnagiri** were provincial centres.`,
          t`Taxila and Ujjayini lay on long-distance trade routes; Suvarnagiri ('golden mountain') was possibly near Karnataka's gold mines.`,
          t`Historians think the empire was not run the same way in every region.`,
          t`As later writers quote him, Megasthenes describes a committee of 30, in six subcommittees, that coordinated the army.`,
          t`These looked after the navy, transport and provisions, foot soldiers, horses, chariots and elephants.`,
        ],
      },
      {
        title: "The Kalinga war",
        figure: F.kalingaWar,
        points: [
          t`**Kalinga** is the ancient name of present-day coastal Odisha.`,
          t`Ashoka conquered it in about 261 BCE, about eight years after his consecration (abhisheka).`,
          t`His **13th major rock edict** tells of the war, in his own words.`,
          t`It says about 150,000 people were taken captive and more than 100,000 were killed.`,
          t`Ashoka wrote that this suffering filled him with **remorse** (deep regret).`,
          t`He had won the war, yet he decided to give up wars of conquest.`,
        ],
      },
      {
        title: "Ashoka's dhamma",
        points: [
          t`**Dhamma** is the Prakrit form of the Sanskrit word dharma; Ashoka used it for a code of good conduct.`,
          t`It asked people to respect elders and be generous to Brahmanas and to those who gave up worldly life.`,
          t`It asked masters to treat slaves and servants kindly.`,
          t`It asked people to respect other sects and traditions as well as their own.`,
          t`It did not involve worshipping a god or performing a sacrifice; one edict forbids killing animals for sacrifice.`,
          t`Ashoka himself followed the Buddha, but dhamma did not ask his subjects to become Buddhists.`,
        ],
      },
      {
        title: "Spreading the message",
        figure: F.spreadingDhamma,
        points: [
          t`Ashoka appointed officials called **dhamma mahamattas** to go from place to place teaching dhamma.`,
          t`He had his messages cut on natural rocks and on polished stone pillars: the **rock** and **pillar edicts**.`,
          t`He sent messengers to spread dhamma to other lands, such as Syria, Egypt, Greece and Sri Lanka.`,
          t`Buddhist tradition in Sri Lanka says his son **Mahinda** took the Buddha's teaching there.`,
          t`Inscriptions on rock and pillar are among the most valuable sources on the Mauryas.`,
        ],
      },
      {
        title: "Language, script and titles",
        figure: F.ashokaScripts,
        points: [
          t`Most of Ashoka's inscriptions are in **Prakrit**, the language of ordinary people, not in Sanskrit.`,
          t`Most of the Prakrit inscriptions are in the **Brahmi** script; some in the north-west use **Kharosthi**.`,
          t`In the far north-west, including present-day Afghanistan, some are in **Greek** and **Aramaic**.`,
          t`Most call the king **devanampiya**, 'beloved of the gods', and **piyadassi**, 'pleasant to behold'.`,
          t`Only a few, such as the minor rock edict at **Maski**, name him Ashoka.`,
          t`Devanampiya did not make him a god: it was a title, not a claim to be divine.`,
        ],
      },
      {
        title: "The emblem and the end",
        figure: F.mauryanDates,
        points: [
          t`The **Lion Capital** crowned Ashoka's pillar at **Sarnath**: four lions back to back above a base with wheels and animals.`,
          t`India adopted it as its national emblem in 1950.`,
          t`In about 185 BCE **Pushyamitra Shunga** overthrew the last Maurya king, and the empire came to an end.`,
        ],
      },
    ],
    worked: {
      figure: F.mauryanCentresWorked,
      prompt: t`Name the Mauryan provincial centre for each region: (a) Gandhara, in the north-west; (b) Avanti, in central India; (c) Kalinga, on the east coast; (d) the south, near Karnataka's gold mines.`,
      steps: [
        t`(a) Gandhara's old capital, **Taxila**, became the north-western provincial centre.`,
        t`(b) Avanti's old capital, **Ujjayini**, became the provincial centre of central India.`,
        t`(c) After the Kalinga war, **Tosali** became the centre in Kalinga.`,
        t`(d) **Suvarnagiri**, 'golden mountain', was the centre in the south.`,
      ],
      answer: t`(a) Taxila, (b) Ujjayini, (c) Tosali, (d) Suvarnagiri; the capital was Pataliputra.`,
    },
    visualSpec: t`A map of the Mauryan Empire with Pataliputra and the four provincial centres; tapping a rock or pillar edict shows its language and script.`,
  },
  misconceptions: [
    {
      id: "C05-M1",
      mistake: "Mixes up the Mauryan kings, Chandragupta, Bindusara and Ashoka: their order, or which events came under which king.",
      remediation: "Chandragupta Maurya founded the empire, and Megasthenes came to his court. His son Bindusara ruled next, then Ashoka, who fought the Kalinga war.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M2",
      mistake: "Confuses the Mauryas with the Guptas: Chandragupta Maurya with Chandragupta I, or Mauryan titles with Gupta ones.",
      remediation: "Chandragupta Maurya founded the Mauryan Empire in about 321 BCE. Chandragupta I, Samudragupta's father, was the first great Gupta king, in the fourth century CE; maharajadhiraja was a Gupta title.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M3",
      mistake: "Thinks Ashoka's inscriptions usually name him Ashoka.",
      remediation: "Most of his inscriptions call him devanampiya ('beloved of the gods') and piyadassi. Only a few, such as the Maski edict, name him Ashoka.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M4",
      mistake: "Thinks Megasthenes came to India with Alexander's army.",
      remediation: "Alexander invaded in 326 BCE. Megasthenes came later, as the ambassador of Seleucus Nicator to the court of Chandragupta Maurya.",
      fallback: { kind: "concept", id: "C03" },
    },
    {
      id: "C05-M5",
      mistake: "Thinks Ashoka's inscriptions were written in Sanskrit.",
      remediation: "Most of Ashoka's inscriptions are in Prakrit, the language of ordinary people, not in Sanskrit.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M6",
      mistake: "Swaps the scripts: thinks Kharosthi was Ashoka's main script and Brahmi the north-western one.",
      remediation: "Most of Ashoka's Prakrit inscriptions are in the Brahmi script. Kharosthi was used in some in the north-west.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M7",
      mistake: "Thinks Ashoka's dhamma meant making his subjects Buddhists.",
      remediation: "Ashoka followed the Buddha, but his dhamma was a code of good conduct. It asked people to respect other sects as well as their own.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M8",
      mistake: "Thinks Ashoka kept up the Vedic sacrifices of animals.",
      remediation: "Ashoka's dhamma did not involve sacrifice, and one of his edicts forbids killing animals for sacrifice.",
      fallback: { kind: "concept", id: "C02" },
    },
    {
      id: "C05-M9",
      mistake: "Thinks Ashoka gave up war because he lost the Kalinga war.",
      remediation: "Ashoka won the Kalinga war. His 13th major rock edict says the killing and suffering filled him with remorse, so he gave up conquest.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M10",
      mistake: "Thinks Ashoka claimed to be a god, reading his title devanampiya as divinity.",
      remediation: "Devanampiya means 'beloved of the gods', not a god. Ashoka's dhamma asked for good conduct, not worship of the king; devaputra, 'son of god', was a title of later Kushana kings.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C05-Q1",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about the rulers of the Mauryan Empire is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "rulers" } },
      options: [
        { key: "A", text: t`Ashoka gave up war after his army lost in Kalinga.`, correct: false, misconceptionId: "C05-M9", value: "lost_kalinga" },
        { key: "B", text: t`Ashoka was Chandragupta Maurya's grandson.`, correct: true, value: "ashoka_grandson" },
        { key: "C", text: t`Bindusara was the son of Ashoka, and ruled after him.`, correct: false, misconceptionId: "C05-M1", value: "bindusara_son_of_ashoka" },
        { key: "D", text: t`Chandragupta Maurya was the father of Samudragupta.`, correct: false, misconceptionId: "C05-M2", value: "father_of_samudragupta" },
      ],
      solution: {
        steps: [
          t`Chandragupta Maurya founded the empire; his son Bindusara ruled next, and Bindusara's son Ashoka after him.`,
          t`So Ashoka was Chandragupta's grandson, and Bindusara was Ashoka's father.`,
          t`Samudragupta's father was Chandragupta I of the Gupta dynasty, and Ashoka won the Kalinga war.`,
        ],
      },
    },
    {
      id: "C05-Q2",
      source: { kind: "authored" },
      stem: t`Megasthenes, a Greek who wrote the Indica, is known for his account of`,
      verify: { kind: "value", inputs: {  }, params: { q: "megasthenes" } },
      options: [
        { key: "A", text: t`Ashoka's war in Kalinga, which he saw as an envoy`, correct: false, misconceptionId: "C05-M1", value: "saw_kalinga_war" },
        { key: "B", text: t`Alexander's battle with Porus, in which he fought`, correct: false, misconceptionId: "C05-M4", value: "fought_porus" },
        { key: "C", text: t`the Gupta court of Chandragupta I, as its envoy`, correct: false, misconceptionId: "C05-M2", value: "gupta_court" },
        { key: "D", text: t`Pataliputra, the Mauryan capital, and its great wall`, correct: true, value: "pataliputra_account" },
      ],
      solution: {
        steps: [
          t`Megasthenes was the ambassador of Seleucus Nicator at Chandragupta Maurya's court.`,
          t`In the Indica he described Pataliputra, the Mauryan capital, with its massive wall, towers and gates.`,
          t`He came after Alexander's invasion and long before the Guptas, and he was not at Ashoka's court.`,
        ],
      },
    },
    {
      id: "C05-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/ancient-india/practice 69c58309" },
      stem: t`Which one of the following statements about Ashoka and the Kalinga war is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "kalinga" } },
      options: [
        { key: "A", text: t`He won it; his 13th major rock edict tells of his remorse.`, correct: true, value: "won_remorse_re13" },
        { key: "B", text: t`He lost it, and gave up war after his army's defeat.`, correct: false, misconceptionId: "C05-M9", value: "lost_gave_up" },
        { key: "C", text: t`After it, he made Buddhism compulsory for his subjects.`, correct: false, misconceptionId: "C05-M7", value: "buddhism_compulsory" },
        { key: "D", text: t`It was fought by his grandfather, Chandragupta Maurya.`, correct: false, misconceptionId: "C05-M1", value: "chandragupta_fought" },
      ],
      solution: {
        steps: [
          t`Ashoka won the Kalinga war, about eight years after his consecration.`,
          t`His 13th major rock edict tells of the killing and of his remorse; he then gave up conquest.`,
          t`He followed the Buddha, but his dhamma asked people to respect other sects too.`,
        ],
      },
    },
    {
      id: "C05-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/ancient-india/2021 Apr bf1e7520" },
      stem: t`Which one of the following was a part of Ashoka's dhamma, as his inscriptions describe it?`,
      verify: { kind: "value", inputs: {  }, params: { q: "dhamma" } },
      options: [
        { key: "A", text: t`Offering animals in sacrifice to win the gods' favour`, correct: false, misconceptionId: "C05-M8", value: "animal_sacrifice" },
        { key: "B", text: t`Honouring the king as a god on earth`, correct: false, misconceptionId: "C05-M10", value: "king_as_god" },
        { key: "C", text: t`Respect for other sects as well as one's own`, correct: true, value: "respect_other_sects" },
        { key: "D", text: t`Following the Buddha's teaching and joining the sangha`, correct: false, misconceptionId: "C05-M7", value: "buddha_only_path" },
      ],
      solution: {
        steps: [
          t`Ashoka's dhamma asked people to respect other sects and traditions as well as their own.`,
          t`It was a code of conduct, not a call to become Buddhist, and it involved no sacrifice.`,
          t`His title devanampiya means 'beloved of the gods'; dhamma did not ask people to worship the king.`,
        ],
      },
    },
    {
      id: "C05-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/ancient-india/practice 1fe3d758" },
      stem: t`Which one of the following statements about Ashoka's inscriptions is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "script" } },
      options: [
        { key: "A", text: t`Most are in Prakrit, and most of these use the Brahmi script.`, correct: true, value: "prakrit_brahmi" },
        { key: "B", text: t`Most are in Sanskrit, the language of the Vedas and the court.`, correct: false, misconceptionId: "C05-M5", value: "sanskrit_court" },
        { key: "C", text: t`Most use the Kharosthi script; Brahmi is found only in the north-west.`, correct: false, misconceptionId: "C05-M6", value: "kharosthi_main" },
        { key: "D", text: t`Most record the Vedic sacrifices he performed after his victories.`, correct: false, misconceptionId: "C05-M8", value: "record_sacrifices" },
      ],
      solution: {
        steps: [
          t`Most of Ashoka's inscriptions are in Prakrit, not Sanskrit.`,
          t`Most of these are in the Brahmi script; Kharosthi appears in some in the north-west.`,
          t`They proclaim dhamma, which involved no sacrifice; they do not record Vedic sacrifices.`,
        ],
      },
    },
    {
      id: "C05-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/ancient-india/2023 Sep 122ae716" },
      stem: t`In most of his inscriptions, Ashoka is referred to as`,
      verify: { kind: "value", inputs: {  }, params: { q: "titles" } },
      options: [
        { key: "A", text: t`devanampiya, 'beloved of the gods'`, correct: true, value: "devanampiya" },
        { key: "B", text: t`devaputra, 'son of god'`, correct: false, misconceptionId: "C05-M10", value: "devaputra" },
        { key: "C", text: t`maharajadhiraja, 'great king of kings'`, correct: false, misconceptionId: "C05-M2", value: "maharajadhiraja" },
        { key: "D", text: t`Ashoka, his own personal name`, correct: false, misconceptionId: "C05-M3", value: "personal_name" },
      ],
      solution: {
        steps: [
          t`Most of Ashoka's inscriptions call him devanampiya, 'beloved of the gods', and piyadassi.`,
          t`Only a few, such as the Maski edict, name him Ashoka.`,
          t`Devaputra was a later Kushana title, and maharajadhiraja a Gupta one.`,
        ],
      },
    },
  ],
};
