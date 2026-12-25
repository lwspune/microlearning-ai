import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`From 1765 Bengal still had a Nawab on his throne, yet its land revenue went to the East India Company. Who was really governing Bengal?`,
    reveal: t`Neither fully. As Diwan the Company collected the revenue and ran the civil courts; the Nawab kept the police and criminal justice, through a deputy the Company chose, but had no revenue of his own. This split rule, the dual government, lasted until 1772.`,
  },
  explanation: {
    intuition: [
      t`In the 1700s Mughal power weakened, and regional rulers such as the Nawabs of Bengal ruled almost on their own.`,
      t`A **Nawab** was a Mughal governor who, by then, ruled his province like a king.`,
      t`The **diwani** was the right to collect a province's land revenue; its holder was the **Diwan**.`,
      t`To **annex** a state is to take it over and rule it directly.`,
      t`A **Resident** was a Company officer posted at an Indian ruler's court to watch and steer him.`,
      t`The Company won land by battles, by treaties that tied rulers to it, and by rules that let it take kingdoms.`,
    ],
    figure: F.conquestMap,
    formal: [
      {
        title: "Trouble in Bengal (1756)",
        points: [
          t`Siraj-ud-daulah became Nawab of Bengal in 1756, after his grandfather Alivardi Khan.`,
          t`He told the Company to stop fortifying Calcutta, stop meddling in politics and pay its dues.`,
          t`The Company refused, so in 1756 he seized its factory at Kassimbazar and then its fort at Calcutta.`,
          t`Robert Clive came from Madras with an army and won Calcutta back early in 1757.`,
        ],
      },
      {
        title: "Plassey (1757)",
        figure: F.plasseyMap,
        points: [
          t`On 23 June 1757 Clive met Siraj-ud-daulah's far larger army at Plassey.`,
          t`Mir Jafar, one of the Nawab's commanders, kept his troops out of the fight.`,
          t`Clive had won him over by promising to make him Nawab.`,
          t`Siraj-ud-daulah lost; he fled and was killed soon after.`,
          t`Mir Jafar became Nawab, and the Company gained land and large payments, but not yet the diwani.`,
        ],
      },
      {
        title: "Mir Qasim and Buxar (1764)",
        figure: F.buxarMap,
        points: [
          t`When Mir Jafar protested at its demands, the Company put Mir Qasim in his place (1760).`,
          t`Mir Qasim objected to the misuse of **dastaks**, the Company's duty-free passes, and war broke out in 1763.`,
          t`The Company put Mir Jafar back on the throne, and Mir Qasim fled to Awadh.`,
          t`There he joined Shuja-ud-daulah, Nawab of Awadh, and the Mughal emperor Shah Alam II.`,
          t`At Buxar, in 1764, the Company's army under Hector Munro defeated all three.`,
        ],
      },
      {
        title: "The diwani (1765)",
        figure: F.dualGovernment,
        points: [
          t`By the Treaty of Allahabad (1765), Shah Alam II made the Company Diwan of Bengal, Bihar and Orissa.`,
          t`Clive, back in Bengal as governor, made the settlement; Shuja-ud-daulah got Awadh back by paying the Company.`,
          t`Bengal's revenue now paid for the Company's armies and the Indian goods it bought.`,
          t`Bengal had a **dual government** until 1772: the Company took the revenue and civil justice; the Nawab kept police and criminal justice.`,
          t`Because the diwani followed it, Buxar is often called the formal foundation of British rule in India.`,
        ],
      },
      {
        title: "Haidar Ali and Tipu Sultan",
        points: [
          t`Mysore grew strong under Haidar Ali (ruled 1761–1782) and his son Tipu Sultan (ruled 1782–1799).`,
          t`Mysore controlled the trade of the Malabar coast, where the Company bought pepper and cardamom.`,
          t`In 1785 Tipu stopped the export of sandalwood, pepper and cardamom through his ports.`,
          t`He also barred local merchants from trading with the Company.`,
          t`He built close ties with the French and modernised his army with their help.`,
        ],
      },
      {
        title: "Four Anglo-Mysore Wars",
        figure: F.mysoreWars,
        points: [
          t`The Company fought Mysore four times: 1767–69, 1780–84, 1790–92 and 1799.`,
          t`The first ended in the Treaty of Madras (1769), with Haidar Ali unbeaten.`,
          t`Haidar Ali died in 1782, during the second war, and Tipu fought on; the Treaty of Mangalore (1784) ended it, each side returning its conquests.`,
          t`In the third war Tipu had to give up half his kingdom, by the Treaty of Seringapatam (1792).`,
          t`In the fourth war Tipu was killed defending his capital, Seringapatam (1799).`,
          t`Mysore went back to the old Wodeyar dynasty, which had to accept a subsidiary alliance.`,
        ],
      },
      {
        title: "Three Anglo-Maratha Wars",
        figure: F.marathaWars,
        points: [
          t`After their defeat at Panipat (1761), the Maratha chiefs were held together in a confederacy under the **Peshwa**, the chief minister, at Pune.`,
          t`The first war ended with the Treaty of Salbai (1782), with no clear victor.`,
          t`By the Treaty of Bassein (1802) Peshwa Baji Rao II accepted a subsidiary alliance; other Maratha chiefs resisted.`,
          t`In the second war (1803–05) the Company won Orissa and lands north of the Yamuna, including Agra and Delhi.`,
          t`The third war (1817–19) crushed Maratha power.`,
          t`In 1818 the Peshwa was removed and sent to Bithur, near Kanpur, on a pension.`,
        ],
      },
      {
        title: "Wellesley's subsidiary alliance",
        figure: F.subsidiaryTerms,
        points: [
          t`Lord Wellesley, Governor-General from 1798 to 1805, pressed Indian rulers into **subsidiary alliances**.`,
          t`The ruler kept a Company force in his state and paid for it, in money or in land.`,
          t`He could not keep his own independent army.`,
          t`He accepted a British Resident at his court, and dealt with other rulers only through the Company.`,
          t`If he failed to pay, the Company took territory: Awadh had to give up over half its land in 1801.`,
          t`Hyderabad was the first to accept, in 1798; Mysore (1799) and the Peshwa (1802) followed.`,
        ],
      },
      {
        title: "Dalhousie's doctrine of lapse",
        figure: F.lapseRule,
        points: [
          t`Lord Dalhousie was Governor-General from 1848 to 1856.`,
          t`His **doctrine of lapse**: if a dependent ruler died without a natural son, his kingdom passed to the Company.`,
          t`An adopted son was not accepted as heir to the kingdom.`,
          t`Satara (1848) was the first state annexed this way.`,
          t`Sambalpur, Nagpur and Jhansi followed; Jhansi was annexed in 1854.`,
        ],
      },
      {
        title: "Awadh and Punjab",
        points: [
          t`Dalhousie annexed Awadh in 1856, charging Nawab Wajid Ali Shah with misgovernment.`,
          t`Awadh was not taken by lapse: the ground was misgovernment, not a missing heir.`,
          t`Punjab was annexed in 1849, after two Anglo-Sikh Wars that followed Ranjit Singh's death (1839).`,
          t`How the Company taxed its new lands, and how Parliament controlled the Company, come in the next concepts.`,
          t`The annexation of Awadh fed the anger that broke out in 1857: see the Revolt concept.`,
        ],
      },
    ],
    worked: {
      figure: F.takeoverTable,
      prompt: t`How did each come under the Company's control? (a) Hyderabad, 1798; (b) Satara, 1848; (c) Jhansi, 1854; (d) Punjab, 1849.`,
      steps: [
        t`(a) Hyderabad's Nizam signed Wellesley's subsidiary alliance in 1798, the first ruler to do so; he kept his throne.`,
        t`(b) Satara's ruler died without a natural son, and Dalhousie annexed it by the doctrine of lapse.`,
        t`(c) Jhansi's ruler also died without a natural son; his adopted son was refused, and Jhansi lapsed.`,
        t`(d) Punjab was conquered in two Anglo-Sikh Wars and annexed in 1849.`,
      ],
      answer: t`(a) subsidiary alliance, (b) lapse, (c) lapse, (d) conquest`,
    },
    visualSpec: t`A map of India that fills in Company territory year by year from 1757 to 1856, each new patch tagged battle, subsidiary alliance or lapse.`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Mixes up Plassey (1757) and Buxar (1764): whom each was fought against and what each won.",
      remediation: "Plassey (1757) was fought against Siraj-ud-daulah and made Mir Jafar Nawab. Buxar (1764) beat Mir Qasim, Awadh and the emperor, and the diwani followed in 1765.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M2",
      mistake: "Mixes up Mir Jafar and Mir Qasim.",
      remediation: "Mir Jafar betrayed Siraj-ud-daulah at Plassey and became Nawab in 1757. Mir Qasim replaced him in 1760 and fought the Company at Buxar in 1764.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M3",
      mistake: "Thinks the Mughal emperor backed the Company in Bengal, since Shah Alam II later granted it the diwani.",
      remediation: "The emperor did not fight for the Company: Shah Alam II fought against it at Buxar (1764). Only after his defeat did he grant the diwani, by the Treaty of Allahabad (1765).",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M4",
      mistake: "Thinks the third Anglo-Mysore War (1790–92) finished Mysore.",
      remediation: "In 1792 Tipu Sultan lost half his kingdom but went on fighting. The fourth war ended it: Tipu was killed defending Seringapatam in 1799.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M5",
      mistake: "Thinks the Company annexed a state as soon as it beat its ruler in war.",
      remediation: "Victory did not always mean annexation. Awadh's Nawab got his state back after Buxar (1764), and Mysore went back to the Wodeyars in 1799.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M6",
      mistake: "Uses the doctrine of lapse to explain annexations it did not cause.",
      remediation: "Lapse applied when a dependent ruler died without a natural son, as at Satara and Jhansi. Mysore fell in war (1799), and Awadh was annexed for misgovernment (1856).",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M7",
      mistake: "Thinks the Company paid for the force it kept in an allied state, and the ruler kept his own army.",
      remediation: "The ruler paid for the Company's subsidiary force, in money or in land, and could not keep his own independent army.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M8",
      mistake: "Thinks a subsidiary alliance left the ruler free to run his court and deal with other rulers.",
      remediation: "The ally accepted a British Resident at his court and dealt with other powers only through the Company. The alliance meant control, not non-interference.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M9",
      mistake: "Mixes up Wellesley's subsidiary alliance (from 1798) with Dalhousie's annexations (1848–56).",
      remediation: "Wellesley (1798–1805) made rulers keep and pay for Company troops. Dalhousie (1848–56) annexed states by the doctrine of lapse, and Awadh for misgovernment.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M10",
      mistake: "Mixes up the treaties of the Anglo-Maratha Wars: Salbai (1782), Bassein (1802) and the Peshwa's fall (1818).",
      remediation: "Salbai (1782) ended the first war with no clear victor. At Bassein (1802) the Peshwa accepted a subsidiary alliance. The Peshwa was removed in 1818, after the third war.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/practice d57ce04f" },
      stem: t`Which one of these statements about the Battle of Plassey (1757) is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "plassey" } },
      options: [
        { key: "A", text: t`Mir Jafar, one of Siraj-ud-daulah's commanders, kept his troops out of the fight.`, correct: true, value: "jafar_held_back" },
        { key: "B", text: t`The victory won the Company the diwani of Bengal, Bihar and Orissa at once.`, correct: false, misconceptionId: "C02-M1", value: "plassey_diwani" },
        { key: "C", text: t`Straight after the battle, Clive made Mir Qasim the new Nawab of Bengal.`, correct: false, misconceptionId: "C02-M2", value: "qasim_after_plassey" },
        { key: "D", text: t`The Mughal emperor sent his troops to fight beside Clive against the Nawab.`, correct: false, misconceptionId: "C02-M3", value: "emperor_joined_clive" },
      ],
      solution: {
        steps: [
          t`At Plassey (1757) Mir Jafar, one of Siraj-ud-daulah's commanders, kept his troops back; Clive had promised to make him Nawab.`,
          t`Mir Jafar, not Mir Qasim, became Nawab after the battle; Mir Qasim replaced him in 1760.`,
          t`No Mughal army fought for Clive, and the diwani came only in 1765, after Buxar.`,
        ],
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/2022 Sep 7cb30820" },
      stem: t`The Battle of Buxar (1764) is often seen as laying the formal foundation of British rule in India. Which one of these statements about it is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "buxar" } },
      options: [
        { key: "A", text: t`It was fought against Siraj-ud-daulah, who had seized the Company's fort at Calcutta.`, correct: false, misconceptionId: "C02-M1", value: "siraj_and_french" },
        { key: "B", text: t`It was fought against Mir Jafar, after the Company had removed him from the throne.`, correct: false, misconceptionId: "C02-M2", value: "jafar_shuja_shahalam" },
        { key: "C", text: t`The Mughal emperor Shah Alam II fought on the Company's side, and it rewarded him.`, correct: false, misconceptionId: "C02-M3", value: "qasim_marathas_emperor_for" },
        { key: "D", text: t`Mir Qasim, Shuja-ud-daulah of Awadh and Shah Alam II fought together against the Company.`, correct: true, value: "qasim_shuja_shahalam" },
      ],
      solution: {
        steps: [
          t`Mir Qasim, driven out of Bengal, joined Shuja-ud-daulah of Awadh and the emperor Shah Alam II.`,
          t`The Company's army under Hector Munro beat all three at Buxar (1764).`,
          t`Siraj-ud-daulah was the enemy at Plassey (1757), and Mir Jafar was back on the throne as the Company's Nawab.`,
          t`Shah Alam II granted the Company the diwani in 1765, after his defeat.`,
        ],
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "authored" },
      stem: t`How did the four Anglo-Mysore Wars end?`,
      verify: { kind: "value", inputs: {  }, params: { q: "mysore" } },
      options: [
        { key: "A", text: t`Tipu Sultan died without a male heir, so Mysore lapsed to the Company.`, correct: false, misconceptionId: "C02-M6", value: "mysore_lapsed" },
        { key: "B", text: t`Tipu Sultan was killed defending his capital, Seringapatam, in the fourth war (1799).`, correct: true, value: "tipu_killed_1799" },
        { key: "C", text: t`Tipu Sultan's treaty of 1792, giving up half his kingdom, ended them for good.`, correct: false, misconceptionId: "C02-M4", value: "ended_1792" },
        { key: "D", text: t`Having beaten Tipu Sultan, the Company annexed the whole of Mysore and ruled it itself.`, correct: false, misconceptionId: "C02-M5", value: "annexed_after_first" },
      ],
      solution: {
        steps: [
          t`The third war (1790–92) cost Tipu Sultan half his kingdom, but he fought on.`,
          t`In the fourth war (1799) Tipu was killed defending Seringapatam.`,
          t`Mysore was not annexed whole: it went back to the Wodeyars under a subsidiary alliance. Tipu left sons; lapse played no part.`,
        ],
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "authored" },
      stem: t`Which one of these statements about the Anglo-Maratha Wars is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "maratha" } },
      options: [
        { key: "A", text: t`By the Treaty of Bassein (1802), the Peshwa's power ended and he was sent to Bithur.`, correct: false, misconceptionId: "C02-M10", value: "bassein_ended_peshwa" },
        { key: "B", text: t`By the Treaty of Bassein (1802), Peshwa Baji Rao II accepted a subsidiary alliance.`, correct: true, value: "bassein_subsidiary" },
        { key: "C", text: t`Under the Treaty of Bassein (1802), the Company agreed to stay out of Pune's affairs.`, correct: false, misconceptionId: "C02-M8", value: "bassein_hands_off" },
        { key: "D", text: t`Lord Dalhousie ended the Peshwa's rule in 1818 under his doctrine of lapse.`, correct: false, misconceptionId: "C02-M9", value: "dalhousie_1818" },
      ],
      solution: {
        steps: [
          t`By the Treaty of Bassein (1802) Peshwa Baji Rao II accepted a subsidiary alliance: a Company force and a Resident at Pune.`,
          t`Salbai (1782) ended the first war with no clear victor; the Peshwa was removed in 1818, after the third war.`,
          t`That was conquest, not lapse: Dalhousie came only in 1848.`,
        ],
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/2017 Apr c0c8740f" },
      stem: t`Under Lord Wellesley's subsidiary alliance (from 1798), what did an Indian ruler who signed it have to accept?`,
      verify: { kind: "value", inputs: {  }, params: { q: "subsidiary" } },
      options: [
        { key: "A", text: t`The loss of his kingdom to the Company if he died without a natural son`, correct: false, misconceptionId: "C02-M9", value: "lapse_clause" },
        { key: "B", text: t`A Company force kept in his state at his own cost, and a British Resident at his court`, correct: true, value: "pay_force_resident" },
        { key: "C", text: t`Company troops to guard him, paid for by the Company, while he kept his own army`, correct: false, misconceptionId: "C02-M7", value: "company_pays_force" },
        { key: "D", text: t`Company protection from outside attack, with his court and foreign dealings left to him`, correct: false, misconceptionId: "C02-M8", value: "outside_only" },
      ],
      solution: {
        steps: [
          t`The ally kept a Company force in his state and paid for it; he could not keep his own independent army.`,
          t`A British Resident sat at his court, and his dealings with other rulers went through the Company.`,
          t`Taking a kingdom when a ruler died without a natural son was Dalhousie's doctrine of lapse, from 1848.`,
        ],
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/practice 0d817772" },
      stem: t`Why did Lord Dalhousie annex Awadh in 1856?`,
      verify: { kind: "value", inputs: {  }, params: { q: "awadh" } },
      options: [
        { key: "A", text: t`Its Nawab was charged with misgoverning his people.`, correct: true, value: "misgovernment" },
        { key: "B", text: t`It was the Company's prize for beating Awadh's Nawab at Buxar.`, correct: false, misconceptionId: "C02-M5", value: "buxar_prize" },
        { key: "C", text: t`Its Nawab died without a natural son, so the state lapsed to the Company.`, correct: false, misconceptionId: "C02-M6", value: "awadh_lapsed" },
        { key: "D", text: t`Its Nawab had failed to pay for his subsidiary force, the penalty Wellesley's alliance set.`, correct: false, misconceptionId: "C02-M9", value: "subsidiary_arrears" },
      ],
      solution: {
        steps: [
          t`Dalhousie annexed Awadh in 1856, charging Nawab Wajid Ali Shah with misgovernment.`,
          t`It was not lapse: Awadh was not taken for want of an heir.`,
          t`After Buxar (1764) Awadh was given back to Shuja-ud-daulah, and the 1801 penalty under Wellesley took over half of Awadh, not the whole state.`,
        ],
      },
    },
  ],
};
