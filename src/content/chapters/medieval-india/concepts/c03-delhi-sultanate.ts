import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c03: Concept = {
  id: "C03",
  status: "approved",
  hook: {
    prompt: t`A Sultan of Delhi ordered coins of cheap metal and declared them worth as much as silver coins. Within a few years the plan had failed. What went wrong?`,
    reveal: t`This was Muhammad Tughluq's **token currency**. People did not trust the cheap coins: they kept their gold and silver, paid their taxes in tokens, and forged tokens were easy to make. The coins had to be withdrawn.`,
  },
  explanation: {
    intuition: [
      t`The **Delhi Sultanate** was the kingdom ruled from Delhi by **Sultans** (rulers) from 1206 to 1526.`,
      t`Five dynasties ruled it in turn; a **dynasty** is a line of rulers from one family or group.`,
      t`They were the Early Turkish rulers, the Khaljis, the Tughluqs, the Sayyids and the Lodis.`,
      t`Sultans paid their commanders with **iqtas**: territories whose revenue the commander collected as his pay.`,
      t`Alauddin Khalji and Muhammad Tughluq raised huge armies against the Mongols, in very different ways.`,
      t`The Sultanate ended in 1526, when Babur defeated Ibrahim Lodi at Panipat.`,
    ],
    figure: F.sultanateMap,
    formal: [
      {
        title: "Five dynasties in order",
        figure: F.sultanateDynasties,
        points: [
          t`Early Turkish rulers, often called the **Mamluk** or Slave dynasty: 1206 to 1290.`,
          t`The Khaljis (also spelt Khilji): 1290 to 1320.`,
          t`The Tughluqs (also spelt Tughlaq): 1320 to 1414.`,
          t`The Sayyids: 1414 to 1451.`,
          t`The Lodis: 1451 to 1526, the last dynasty of the Delhi Sultanate.`,
          t`**Mamluk** means slave: Aybak, Iltutmish and Balban had all once been slaves.`,
        ],
      },
      {
        title: "The early Turkish Sultans",
        points: [
          t`Qutbuddin Aybak (also spelt Aibak), a general of Muhammad Ghori, founded the line in 1206.`,
          t`Aybak began the **Qutb Minar** in Delhi; Iltutmish added more storeys, and Firuz Shah Tughluq later rebuilt the top.`,
          t`Iltutmish, once Aybak's slave, ruled from 1210 to 1236 and strengthened the Sultanate.`,
          t`His daughter **Raziyya** became Sultan in 1236.`,
          t`The nobles disliked her attempts to rule on her own, and she was removed in 1240.`,
          t`Ghiyasuddin Balban, once a slave of Iltutmish, ruled from 1266 to 1287.`,
        ],
      },
      {
        title: "Alauddin Khalji (1296 to 1316)",
        points: [
          t`The **Mongols** of Central Asia raided north India again and again in his reign.`,
          t`To resist them he kept a large **standing army**: soldiers kept ready all year, not only in war.`,
          t`He built a garrison town, Siri, at Delhi for his soldiers.`,
          t`He paid his soldiers salaries in cash, rather than with iqtas.`,
          t`They bought supplies from Delhi's merchants, so he fixed prices; officers punished sellers who charged more.`,
          t`He had land measured for revenue; in the Ganga–Yamuna doab the tax was half the peasant's yield.`,
        ],
      },
      {
        title: "Muhammad Tughluq (1324 to 1351)",
        figure: F.tughluqCapital,
        points: [
          t`He too faced the Mongols, and kept a large army at Delhi.`,
          t`He moved many of Delhi's people to **Daulatabad** in the Deccan, his new capital; the move was later reversed.`,
          t`To pay his soldiers he issued a **token currency**: coins of cheap metal, meant to count as silver.`,
          t`People did not trust them: they hoarded gold and silver, paid taxes in tokens, and forged them easily.`,
          t`The token coins were withdrawn.`,
          t`The Moroccan traveller Ibn Battuta served at his court; a later concept covers the travellers.`,
        ],
      },
      {
        title: "Firuz Shah to the Lodis",
        points: [
          t`Firuz Shah Tughluq, who ruled from 1351 to 1388, is known for digging irrigation canals.`,
          t`In 1398 **Timur**, a conqueror from Central Asia, sacked Delhi under a later Tughluq Sultan.`,
          t`The Sayyids ruled next, from 1414; their first ruler was Khizr Khan.`,
          t`The Lodis followed in 1451: Bahlul, then Sikandar, then Ibrahim.`,
          t`Sikandar Lodi is credited with founding the city of Agra, and ruled from there.`,
          t`In 1526 Babur defeated Ibrahim Lodi at the first battle of Panipat, and the Mughal age began.`,
        ],
      },
      {
        title: "Iqtas and muqtis",
        points: [
          t`An **iqta** was a territory assigned to a military commander, called the **muqti** or iqtadar.`,
          t`The muqti led military campaigns and kept law and order in his iqta.`,
          t`As his pay, he collected the iqta's revenue, and he paid his soldiers from it.`,
          t`The Sultan's accountants checked that he took only the set taxes and kept the set number of soldiers.`,
          t`An iqta was not the muqti's property: the Sultan could take it back or shift him.`,
          t`Strong Sultans shifted muqtis after short terms; Firuz Shah later let iqtas pass to sons.`,
        ],
      },
    ],
    worked: {
      prompt: t`Put these Sultans in the order they ruled, and name each one's dynasty: Ibrahim Lodi, Ghiyasuddin Tughluq, Balban, Jalaluddin Khalji.`,
      steps: [
        t`Balban, once a slave of Iltutmish, was an Early Turkish (Mamluk) Sultan, ruling from 1266 to 1287.`,
        t`Jalaluddin Khalji founded the Khalji dynasty in 1290.`,
        t`Ghiyasuddin Tughluq founded the Tughluq dynasty in 1320; do not mix him up with Ghiyasuddin Balban.`,
        t`Ibrahim Lodi, of the last dynasty, lost to Babur at Panipat in 1526.`,
      ],
      answer: t`Balban (Early Turkish), Jalaluddin Khalji (Khalji), Ghiyasuddin Tughluq (Tughluq), Ibrahim Lodi (Lodi).`,
    },
    visualSpec: t`A timeline from 1206 to 1526 in five coloured bands, one per dynasty; tapping a Sultan's name shows his years and the measure he is known for.`,
  },
  misconceptions: [
    {
      id: "C03-M1",
      mistake: "Thinks the Tughluqs ruled before the Khaljis.",
      remediation: "The Khaljis ruled from 1290 to 1320; the Tughluqs came after them, from 1320 to 1414.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M2",
      mistake: "Thinks the Lodis ruled before the Sayyids, so a Sayyid Sultan was the one Babur defeated.",
      remediation: "The Sayyids ruled from 1414 to 1451; the Lodis came last, from 1451 to 1526. Babur defeated Ibrahim Lodi at Panipat.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M3",
      mistake: "Mixes up Alauddin Khalji and Muhammad Tughluq, giving one the other's measures.",
      remediation: "Alauddin Khalji paid his army in cash and fixed prices in Delhi. Muhammad Tughluq moved people to Daulatabad and issued token coins.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M4",
      mistake: "Thinks Alauddin Khalji paid his standing army with iqtas, as commanders were paid.",
      remediation: "Alauddin paid his soldiers salaries in cash, not with iqtas. That is why he fixed the prices of what they bought in Delhi.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M5",
      mistake: "Thinks Alauddin fixed prices mainly to help peasants get a fair price for their crops.",
      remediation: "The price control kept supplies cheap for soldiers living on cash salaries. Peasants in the doab paid a heavy tax: half their yield.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M6",
      mistake: "Mixes up the two Tughluq Sultans, Muhammad Tughluq and Firuz Shah.",
      remediation: "Muhammad Tughluq (1324 to 1351) shifted people to Daulatabad and issued token coins. Firuz Shah, who ruled after him, is known for canals.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M7",
      mistake: "Thinks an iqta was land the muqti owned outright.",
      remediation: "An iqta was a revenue assignment given for service. The Sultan could take it back or shift the muqti to another iqta.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M8",
      mistake: "Mixes up Muhammad Tughluq's shift to Daulatabad with Sikandar Lodi's move to Agra.",
      remediation: "Muhammad Tughluq moved people to Daulatabad in the Deccan. Sikandar Lodi, much later, is credited with founding Agra, and ruled from there.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M9",
      mistake: "Confuses the Sultanate's iqta with the Mughal mansab system.",
      remediation: "Numbered ranks (mansabs) belong to the Mughal system. A Sultanate muqti held an iqta and drew its revenue as his pay.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M10",
      mistake: "Thinks Timur invaded in the Lodi years, just before Babur, who was descended from him.",
      remediation: "Timur sacked Delhi in 1398, under the Tughluqs. The Sayyids and then the Lodis ruled after that.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C03-Q1",
      source: { kind: "authored" },
      stem: t`Arrange the following in chronological order: (1) Firuz Shah Tughluq has irrigation canals dug; (2) Raziyya rules as Sultan; (3) Muhammad Tughluq issues token coins of cheap metal; (4) Alauddin Khalji fixes the prices of goods in Delhi.`,
      verify: { kind: "value", inputs: {  }, params: { q: "order_rulers" } },
      options: [
        { key: "A", text: t`2, 3, 4, 1`, correct: false, misconceptionId: "C03-M3", value: "order_2341" },
        { key: "B", text: t`2, 4, 1, 3`, correct: false, misconceptionId: "C03-M6", value: "order_2413" },
        { key: "C", text: t`2, 4, 3, 1`, correct: true, value: "order_2431" },
        { key: "D", text: t`2, 3, 1, 4`, correct: false, misconceptionId: "C03-M1", value: "order_2314" },
      ],
      solution: {
        steps: [
          t`Raziyya ruled from 1236 to 1240, under the Early Turkish rulers.`,
          t`Alauddin Khalji (1296 to 1316) fixed prices; Muhammad Tughluq (1324 to 1351) issued token coins.`,
          t`Firuz Shah Tughluq (1351 to 1388) came after Muhammad Tughluq.`,
          t`So the order is 2, 4, 3, 1.`,
        ],
      },
    },
    {
      id: "C03-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/medieval-india/practice a82ffd6f" },
      stem: t`Which one of the following statements about Alauddin Khalji is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "alauddin" } },
      options: [
        { key: "A", text: t`He paid his soldiers with iqtas and left prices to the merchants.`, correct: false, misconceptionId: "C03-M4", value: "iqtas_no_prices" },
        { key: "B", text: t`He fixed grain prices mainly so that peasants got a fair price for their crops.`, correct: false, misconceptionId: "C03-M5", value: "fair_price_peasants" },
        { key: "C", text: t`He paid his soldiers in cash and fixed the prices of goods in Delhi.`, correct: true, value: "cash_and_prices" },
        { key: "D", text: t`He issued token coins of cheap metal to pay his soldiers.`, correct: false, misconceptionId: "C03-M3", value: "token_coins" },
      ],
      solution: {
        steps: [
          t`Alauddin paid his soldiers salaries in cash, not with iqtas.`,
          t`They bought supplies from Delhi's merchants, so he fixed prices to keep the army's costs down.`,
          t`Token coins were Muhammad Tughluq's measure, not Alauddin's.`,
        ],
      },
    },
    {
      id: "C03-Q3",
      source: { kind: "authored" },
      stem: t`Which Sultan of Delhi moved many of Delhi's people to Daulatabad and issued token coins of cheap metal?`,
      verify: { kind: "value", inputs: {  }, params: { q: "daulatabad" } },
      options: [
        { key: "A", text: t`Alauddin Khalji`, correct: false, misconceptionId: "C03-M3", value: "alauddin_khalji" },
        { key: "B", text: t`Firuz Shah Tughluq`, correct: false, misconceptionId: "C03-M6", value: "firuz_shah" },
        { key: "C", text: t`Sikandar Lodi`, correct: false, misconceptionId: "C03-M8", value: "sikandar_lodi" },
        { key: "D", text: t`Muhammad Tughluq`, correct: true, value: "muhammad_tughluq" },
      ],
      solution: {
        steps: [
          t`Muhammad Tughluq shifted many of Delhi's people to Daulatabad in the Deccan.`,
          t`He also issued token coins of cheap metal, which people did not trust.`,
          t`Alauddin Khalji fixed prices, Firuz Shah dug canals, and Sikandar Lodi is credited with founding Agra.`,
        ],
      },
    },
    {
      id: "C03-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/medieval-india/practice f1c5ed5f" },
      stem: t`Which one of the following statements about the iqta under the Delhi Sultans is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "iqta" } },
      options: [
        { key: "A", text: t`It was land that the muqti owned outright and could sell.`, correct: false, misconceptionId: "C03-M7", value: "owned_outright" },
        { key: "B", text: t`Its holder had a numbered rank (mansab) fixing his pay and horsemen.`, correct: false, misconceptionId: "C03-M9", value: "mansab_rank" },
        { key: "C", text: t`Its holder, the muqti, drew its revenue as pay and kept soldiers from it.`, correct: true, value: "revenue_as_pay" },
        { key: "D", text: t`It was how Alauddin Khalji paid the soldiers of his standing army.`, correct: false, misconceptionId: "C03-M4", value: "alauddin_army_iqtas" },
      ],
      solution: {
        steps: [
          t`An iqta was a territory assigned to a commander, the muqti, who collected its revenue as pay.`,
          t`He paid his soldiers from it; the iqta was not his property, and mansabs were Mughal ranks.`,
          t`Alauddin paid his standing army in cash, not with iqtas.`,
        ],
      },
    },
    {
      id: "C03-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/medieval-india/practice b60b804e" },
      stem: t`Arrange the following in chronological order: (1) Timur sacks Delhi; (2) Bahlul Lodi takes the throne; (3) Alauddin Khalji's armies beat back Mongol raids; (4) Khizr Khan founds the Sayyid dynasty.`,
      verify: { kind: "value", inputs: {  }, params: { q: "order_events" } },
      options: [
        { key: "A", text: t`3, 1, 4, 2`, correct: true, value: "order_3142" },
        { key: "B", text: t`1, 3, 2, 4`, correct: false, misconceptionId: "C03-M1", value: "order_1324" },
        { key: "C", text: t`3, 1, 2, 4`, correct: false, misconceptionId: "C03-M2", value: "order_3124" },
        { key: "D", text: t`3, 4, 2, 1`, correct: false, misconceptionId: "C03-M10", value: "order_3421" },
      ],
      solution: {
        steps: [
          t`Alauddin Khalji (1296 to 1316) beat back Mongol raids.`,
          t`Timur sacked Delhi in 1398, under the Tughluqs.`,
          t`Khizr Khan founded the Sayyid dynasty in 1414; Bahlul Lodi took the throne in 1451.`,
          t`So the order is 3, 1, 4, 2.`,
        ],
      },
    },
    {
      id: "C03-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/medieval-india/practice 5503daf3" },
      stem: t`Which one of the following pairs is correctly matched?`,
      verify: { kind: "value", inputs: {  }, params: { q: "pairs" } },
      options: [
        { key: "A", text: t`Firuz Shah Tughluq: irrigation canals`, correct: true, value: "firuz_canals" },
        { key: "B", text: t`Khizr Khan: lost to Babur at Panipat`, correct: false, misconceptionId: "C03-M2", value: "khizr_panipat" },
        { key: "C", text: t`Alauddin Khalji: token coins of cheap metal`, correct: false, misconceptionId: "C03-M3", value: "alauddin_tokens" },
        { key: "D", text: t`Sikandar Lodi: capital shifted to Daulatabad`, correct: false, misconceptionId: "C03-M8", value: "sikandar_daulatabad" },
      ],
      solution: {
        steps: [
          t`Firuz Shah Tughluq is known for digging irrigation canals: this pair is right.`,
          t`Token coins and Daulatabad belong to Muhammad Tughluq, not Alauddin or Sikandar Lodi.`,
          t`Babur defeated Ibrahim Lodi at Panipat in 1526; Khizr Khan was a Sayyid, long before.`,
        ],
      },
    },
  ],
};
