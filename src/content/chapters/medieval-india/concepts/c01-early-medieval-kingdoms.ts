import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`For about two hundred years, kings from Bengal, the Deccan and western India sent armies to fight over one city in the Ganga valley. Which city was it, and why was it such a prize?`,
    reveal: t`It was **Kanauj**. It had been Harshavardhana's capital, and holding it was seen as a claim to rule north India. The Palas of Bengal, the Rashtrakutas of the Deccan and the Gurjara-Pratiharas of the west fought for it: the **tripartite struggle**.`,
  },
  explanation: {
    intuition: [
      t`After the Guptas, many new kingdoms rose and fell, and they often fought each other.`,
      t`In the seventh century **Harshavardhana** ruled a large kingdom in the north from Kanauj.`,
      t`In the Deccan and the south, the Chalukyas of Badami and the Pallavas of Kanchi fought each other.`,
      t`Many new dynasties began as **samantas**: chiefs who served an overlord with gifts and troops.`,
      t`From the eighth century three dynasties fought for Kanauj, in what is called the **tripartite struggle**.`,
      t`From about 1000 CE, Mahmud of Ghazni raided from Afghanistan, while Rajput clans ruled much of the north.`,
    ],
    formal: [
      {
        title: "Harshavardhana of Kanauj",
        points: [
          t`Harshavardhana became king of Thanesar, north of Delhi, in about 606 CE.`,
          t`When his brother-in-law, the king of Kanauj, was killed, Harsha took over Kanauj and ruled from there.`,
          t`His court poet **Banabhatta** wrote his biography, the **Harshacharita**, in Sanskrit.`,
          t`The Chinese pilgrim **Xuanzang** spent time at Harsha's court and studied at the monastery of **Nalanda**.`,
          t`Harsha tried to cross the **Narmada** into the Deccan, but the Chalukya king **Pulakeshin II** stopped him.`,
          t`That battle came by the early 630s; Harsha's kingdom broke up after his death, around 647 CE.`,
        ],
      },
      {
        title: "Chalukyas and Pallavas",
        points: [
          t`The **Chalukyas** ruled the Deccan from **Vatapi** (Badami), in present-day Karnataka.`,
          t`The **Pallavas** ruled from **Kanchipuram**, and their kingdom reached the Kaveri delta.`,
          t`The best-known Chalukya king, Pulakeshin II, is known from a **prashasti**: a poem praising a king.`,
          t`His court poet **Ravikirti** composed it; it is carved on a temple at **Aihole**, dated 634 CE.`,
          t`The two dynasties raided each other's capitals; the Pallava king **Narasimhavarman I** took Vatapi in about 642.`,
          t`The rock-cut rathas of Mahabalipuram are Pallava work; the concept on temples covers them.`,
        ],
      },
      {
        title: "Samantas and new dynasties",
        points: [
          t`By the seventh century there were big landlords and warrior chiefs in many regions.`,
          t`Kings accepted them as **samantas**: subordinates who brought gifts, attended court and supplied troops.`,
          t`As samantas grew rich and strong, some took grand titles and broke free of their overlords.`,
          t`The **Rashtrakutas** of the Deccan were at first samantas of the Chalukyas of Badami.`,
          t`In the mid-eighth century the Rashtrakuta chief **Dantidurga** overthrew his Chalukya overlord.`,
          t`He performed the **hiranyagarbha** ('golden womb') ritual, believed to make him a Kshatriya even if not one by birth.`,
        ],
      },
      {
        title: "The tripartite struggle",
        figure: F.tripartiteStruggle,
        points: [
          t`**Kanauj**, in the Ganga valley, had been Harsha's capital and was a prize for ambitious kings.`,
          t`From the eighth century the **Gurjara-Pratiharas**, the **Palas** and the **Rashtrakutas** fought for it.`,
          t`There were three parties in this long conflict, so historians call it the **tripartite struggle**.`,
          t`The Gurjara-Pratiharas held Kanauj for much of the ninth and tenth centuries.`,
          t`Do not confuse it with the Chalukya and Pallava wars, which were fought in the south.`,
        ],
      },
      {
        title: "The three rival dynasties",
        points: [
          t`The **Palas** ruled Bengal and Bihar; tradition holds that their founder, **Gopala**, was elected king.`,
          t`The Pala kings **Dharmapala** and **Devapala** were powerful; Dharmapala founded the monastery of **Vikramashila**.`,
          t`The **Gurjara-Pratiharas** rose in western India; Nagabhata I is credited with holding back Arab armies from Sind.`,
          t`Nagabhata II took Kanauj, and a later Pratihara king, **Mihira Bhoja**, ruled a large kingdom from it.`,
          t`The **Rashtrakutas** ruled the Deccan; their king **Krishna I** is credited with the Kailasa temple at Ellora.`,
        ],
      },
      {
        title: "Arabs and Mahmud of Ghazni",
        points: [
          t`In 712 the Arab general **Muhammad bin Qasim** conquered **Sind**.`,
          t`**Mahmud of Ghazni**, in Afghanistan, ruled from 997 to 1030.`,
          t`He raided the subcontinent about 17 times, between 1000 and 1025.`,
          t`His targets were rich temples, including the temple of **Somnath** in Gujarat.`,
          t`He spent the wealth on his capital, Ghazni; his lasting rule reached only the north-west of the subcontinent.`,
          t`He asked the scholar **al-Biruni** to write an account of the subcontinent: the Arabic **Kitab al-Hind**.`,
        ],
      },
      {
        title: "Rajput clans and Kashmir",
        points: [
          t`Several new dynasties were warrior clans later known as **Rajputs**.`,
          t`They included the Gurjara-Pratiharas, the Paramaras, the Chaulukyas (Solankis) and the Chahamanas.`,
          t`The **Chahamanas**, later called the **Chauhans**, ruled the region around Delhi and Ajmer.`,
          t`**Prithviraja III** (Prithviraj Chauhan) beat Muhammad Ghori at Tarain in 1191, but lost to him there in 1192.`,
          t`In Kashmir, **Kalhana** wrote the **Rajatarangini**, a Sanskrit history of its kings, in the twelfth century.`,
        ],
      },
    ],
    worked: {
      prompt: t`Put these events in order: Mahmud of Ghazni loots the Somnath temple; Muhammad bin Qasim conquers Sind; Pulakeshin II stops Harshavardhana at the Narmada; Dantidurga overthrows his Chalukya overlord.`,
      steps: [
        t`Pulakeshin II stopped Harsha in the seventh century, before the Aihole inscription of 634 recorded it.`,
        t`Muhammad bin Qasim conquered Sind in 712.`,
        t`Dantidurga overthrew the Chalukyas of Badami in the mid-eighth century, after 712.`,
        t`Mahmud of Ghazni raided in the early eleventh century, when he looted Somnath.`,
      ],
      answer: t`Harsha stopped at the Narmada, then the conquest of Sind, then Dantidurga's rise, then the looting of Somnath.`,
    },
    visualSpec: t`A map of the subcontinent around 800 CE with the Pala, Gurjara-Pratihara and Rashtrakuta lands shaded; tapping Kanauj shows who held it in each century.`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Mixes up the Chalukyas of Badami and the Pallavas of Kanchi, giving one dynasty's kings to the other.",
      remediation: "Pulakeshin II was a Chalukya king of Vatapi (Badami). Narasimhavarman I was a Pallava king of Kanchipuram, who took Vatapi.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M2",
      mistake: "Thinks the tripartite struggle was the southern wars of the Chalukyas, Pallavas and Pandyas.",
      remediation: "The tripartite struggle was fought for Kanauj by the Gurjara-Pratiharas, Palas and Rashtrakutas. The Chalukya and Pallava wars were a separate conflict in the south.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M3",
      mistake: "Places Harshavardhana in the age of the tripartite struggle, a century or more too late.",
      remediation: "Harsha ruled in the seventh century and died around 647. The fight for his old capital, Kanauj, began in the eighth century.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M4",
      mistake: "Muddles the Chalukyas of Badami and the Rashtrakutas who replaced them, as if they ruled together or in the reverse order.",
      remediation: "The Rashtrakutas began as samantas of the Chalukyas of Badami. In the mid-eighth century Dantidurga overthrew his Chalukya overlord, and the Rashtrakutas took the Deccan.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M5",
      mistake: "Mixes up the kings of the three rival dynasties: the Palas, Gurjara-Pratiharas and Rashtrakutas.",
      remediation: "Dharmapala and Devapala were Pala kings of Bengal. Nagabhata and Mihira Bhoja were Gurjara-Pratiharas; Dantidurga and Krishna I were Rashtrakutas.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M6",
      mistake: "Thinks a new ruler had to be born a Kshatriya, so no ritual could make him one.",
      remediation: "Many new rulers were not Kshatriyas by birth. Dantidurga performed the hiranyagarbha ritual with Brahmanas, believed to give him a 'rebirth' as a Kshatriya.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M7",
      mistake: "Mixes up Mahmud of Ghazni with Muhammad Ghori, who came about a century and a half later.",
      remediation: "Mahmud of Ghazni raided in the early eleventh century, and al-Biruni came in his time. Muhammad Ghori fought Prithviraj Chauhan at Tarain in 1191 and 1192.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M8",
      mistake: "Thinks Mahmud of Ghazni conquered the Ganga plains in order to rule them.",
      remediation: "Mahmud raided for wealth, above all rich temples such as Somnath, and carried it to Ghazni. His lasting rule reached only the north-west of the subcontinent.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M9",
      mistake: "Mixes up Mahmud of Ghazni with Muhammad bin Qasim: gives Mahmud the conquest of Sind, or thinks Muslim armies first came with him.",
      remediation: "The Arab general Muhammad bin Qasim conquered Sind in 712, nearly three centuries before Mahmud's raids.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M10",
      mistake: "Mixes up al-Biruni with Xuanzang, the foreign visitor to Harsha's court.",
      remediation: "Xuanzang, a Chinese pilgrim, came to Harsha's court in the seventh century. Al-Biruni came in Mahmud of Ghazni's time, in the eleventh century, and wrote the Kitab al-Hind.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/ancient-india/practice d4645230" },
      stem: t`Who stopped Harshavardhana's march into the Deccan on the banks of the Narmada?`,
      verify: { kind: "value", inputs: {  }, params: { q: "narmada" } },
      options: [
        { key: "A", text: t`Narasimhavarman I`, correct: false, misconceptionId: "C01-M1", value: "narasimhavarman_i" },
        { key: "B", text: t`Dharmapala`, correct: false, misconceptionId: "C01-M3", value: "dharmapala" },
        { key: "C", text: t`Dantidurga`, correct: false, misconceptionId: "C01-M4", value: "dantidurga" },
        { key: "D", text: t`Pulakeshin II`, correct: true, value: "pulakeshin_ii" },
      ],
      solution: {
        steps: [
          t`Harsha tried to cross the Narmada into the Deccan, but the Chalukya king Pulakeshin II stopped him.`,
          t`Ravikirti's Aihole inscription of 634, in praise of Pulakeshin II, records this victory.`,
          t`Narasimhavarman I was a Pallava; Dantidurga and Dharmapala came in the eighth century or later, after Harsha.`,
        ],
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/medieval-india/practice 323e42b1" },
      stem: t`From the eighth century, three dynasties fought for control over Kanauj, in the 'tripartite struggle'. Which were they?`,
      verify: { kind: "value", inputs: {  }, params: { q: "tripartite" } },
      options: [
        { key: "A", text: t`The Gurjara-Pratiharas, the Palas and the Rashtrakutas`, correct: true, value: "pratihara_pala_rashtrakuta" },
        { key: "B", text: t`The Chalukyas, the Pallavas and the Pandyas`, correct: false, misconceptionId: "C01-M2", value: "chalukya_pallava_pandya" },
        { key: "C", text: t`Harshavardhana, the Chalukyas and the Pallavas`, correct: false, misconceptionId: "C01-M3", value: "harsha_chalukya_pallava" },
        { key: "D", text: t`The Gurjara-Pratiharas, the Palas and the Chalukyas of Badami`, correct: false, misconceptionId: "C01-M4", value: "pratihara_pala_chalukya" },
      ],
      solution: {
        steps: [
          t`The tripartite struggle for Kanauj was fought by the Gurjara-Pratiharas, the Palas and the Rashtrakutas.`,
          t`The Chalukyas, Pallavas and Pandyas fought in the south, and Harsha had died in the seventh century.`,
          t`By the mid-eighth century the Rashtrakutas had replaced the Chalukyas of Badami in the Deccan.`,
        ],
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "authored" },
      stem: t`Consider the following statements about the Rashtrakutas: (1) At first they were samantas (subordinates) of the Chalukyas of Badami; (2) Their chief Dantidurga performed the hiranyagarbha ritual, believed to make the performer a Kshatriya even if he was not one by birth; (3) Their king Dharmapala founded the monastery of Vikramashila. Which of the statements given above are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "rashtrakutas" } },
      options: [
        { key: "A", text: t`1, 2 and 3`, correct: false, misconceptionId: "C01-M5", value: "all_three" },
        { key: "B", text: t`1 and 3 only`, correct: false, misconceptionId: "C01-M6", value: "one_and_three" },
        { key: "C", text: t`1 and 2 only`, correct: true, value: "one_and_two" },
        { key: "D", text: t`2 and 3 only`, correct: false, misconceptionId: "C01-M4", value: "two_and_three" },
      ],
      solution: {
        steps: [
          t`Statement 1 is correct: the Rashtrakutas began as samantas of the Chalukyas of Badami.`,
          t`Statement 2 is correct: the hiranyagarbha ritual was believed to make Dantidurga a Kshatriya by 'rebirth'.`,
          t`Statement 3 is wrong: Dharmapala, who founded Vikramashila, was a Pala king of Bengal.`,
          t`So statements 1 and 2 only are correct.`,
        ],
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/medieval-india/practice 82576b1d" },
      stem: t`Which one of the following statements about Sultan Mahmud of Ghazni is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "mahmud" } },
      options: [
        { key: "A", text: t`He defeated Prithviraj Chauhan at Tarain and set up Turkish rule at Delhi.`, correct: false, misconceptionId: "C01-M7", value: "tarain_delhi" },
        { key: "B", text: t`He raided the subcontinent many times, looting rich temples such as Somnath.`, correct: true, value: "raids_somnath" },
        { key: "C", text: t`He conquered the Ganga plains and ruled them from a new capital at Kanauj.`, correct: false, misconceptionId: "C01-M8", value: "ganga_empire" },
        { key: "D", text: t`He led the first Muslim conquest in the subcontinent, the conquest of Sind.`, correct: false, misconceptionId: "C01-M9", value: "first_sind" },
      ],
      solution: {
        steps: [
          t`Mahmud raided the subcontinent about 17 times and looted rich temples such as Somnath.`,
          t`He carried the wealth to Ghazni; his lasting rule reached only the north-west, not the Ganga plains.`,
          t`Tarain was Muhammad Ghori's battle, and the Arabs had conquered Sind in 712.`,
        ],
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "authored" },
      stem: t`Which one of the following pairs of king and dynasty is correctly matched?`,
      verify: { kind: "value", inputs: {  }, params: { q: "pairs" } },
      options: [
        { key: "A", text: t`Mihira Bhoja: Gurjara-Pratihara`, correct: true, value: "bhoja_pratihara" },
        { key: "B", text: t`Pulakeshin II: Pallava of Kanchi`, correct: false, misconceptionId: "C01-M1", value: "pulakeshin_pallava" },
        { key: "C", text: t`Dantidurga: Chalukya of Badami`, correct: false, misconceptionId: "C01-M4", value: "dantidurga_chalukya" },
        { key: "D", text: t`Dharmapala: Rashtrakuta`, correct: false, misconceptionId: "C01-M5", value: "dharmapala_rashtrakuta" },
      ],
      solution: {
        steps: [
          t`Mihira Bhoja was a Gurjara-Pratihara king who ruled from Kanauj: this pair is right.`,
          t`Pulakeshin II was a Chalukya, and Dantidurga a Rashtrakuta who overthrew the Chalukyas.`,
          t`Dharmapala was a Pala king of Bengal, not a Rashtrakuta.`,
        ],
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/medieval-india/practice a4fc4698" },
      stem: t`Al-Biruni, who wrote the Kitab al-Hind in Arabic, came to the subcontinent in the time of`,
      verify: { kind: "value", inputs: {  }, params: { q: "biruni" } },
      options: [
        { key: "A", text: t`Muhammad bin Qasim`, correct: false, misconceptionId: "C01-M9", value: "muhammad_bin_qasim" },
        { key: "B", text: t`Harshavardhana`, correct: false, misconceptionId: "C01-M10", value: "harshavardhana" },
        { key: "C", text: t`Mahmud of Ghazni`, correct: true, value: "mahmud_of_ghazni" },
        { key: "D", text: t`Muhammad Ghori`, correct: false, misconceptionId: "C01-M7", value: "muhammad_ghori" },
      ],
      solution: {
        steps: [
          t`Mahmud of Ghazni asked al-Biruni to write an account of the subcontinent: the Kitab al-Hind.`,
          t`Muhammad bin Qasim came long before, in 712; Muhammad Ghori came about 150 years after Mahmud.`,
          t`Harsha's famous foreign visitor was the Chinese pilgrim Xuanzang, about four centuries earlier.`,
        ],
      },
    },
  ],
};
