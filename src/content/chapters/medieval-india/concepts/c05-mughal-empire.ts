import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c05: Concept = {
  id: "C05",
  status: "approved",
  hook: {
    prompt: t`Jahangir wrote that the first order he gave as emperor was to hang a golden chain with bells, from the Agra fort down to the river bank. What was it for?`,
    reveal: t`He called it the **chain of justice**. If the officials who heard complaints delayed or cheated, anyone wronged could shake the chain, and its bells would bring the case to the emperor. This is Jahangir's own account of the just ruler he wished to be seen as.`,
  },
  explanation: {
    intuition: [
      t`The **Mughals** were a dynasty, a line of rulers from one family, who ruled from Agra and Delhi from 1526.`,
      t`Babur founded the empire by defeating Ibrahim Lodi, the last Delhi Sultan, at Panipat in 1526.`,
      t`His son Humayun lost the kingdom to the Afghan Sher Khan in 1540 and won it back in 1555.`,
      t`Akbar, who ruled from 1556 to 1605, enlarged the empire and built a new capital, Fatehpur Sikri.`,
      t`Jahangir, Shah Jahan and Aurangzeb followed, each the son of the emperor before him.`,
      t`After Aurangzeb died in 1707 the empire weakened, and invaders from Iran and Afghanistan sacked Delhi.`,
    ],
    figure: F.mughalEmperors,
    formal: [
      {
        title: "Babur (1526 to 1530)",
        figure: F.baburCampaigns,
        points: [
          t`Babur, a ruler from Central Asia, seized Kabul in 1504.`,
          t`In 1526 he defeated Ibrahim Lodi at the first battle of **Panipat**, and took Delhi and Agra.`,
          t`In 1527 he defeated Rana Sanga of Mewar and his Rajput allies at **Khanua**.`,
          t`So Babur fought Ibrahim Lodi at Panipat first, and Rana Sanga at Khanua a year later.`,
          t`His son Humayun succeeded him in 1530; the worked example traces Humayun's reign.`,
        ],
      },
      {
        title: "Sher Shah Sur (1540 to 1545)",
        points: [
          t`Sher Khan began as the manager of a small territory in Bihar, and rose to defeat Humayun.`,
          t`He took the title Sher Shah and founded the **Sur** dynasty, which ruled Delhi from 1540 to 1555.`,
          t`So the Surs ruled between Humayun's two reigns, not before Babur.`,
          t`His administration borrowed from Alauddin Khalji's and became a model for Akbar's.`,
          t`He is credited with issuing a silver coin called the **rupiya**, the forerunner of the rupee.`,
          t`He is also commonly credited with rebuilding the great road across north India, later called the Grand Trunk road.`,
        ],
      },
      {
        title: "Akbar (1556 to 1605)",
        points: [
          t`Akbar became emperor at 13; his regent, **Bairam Khan**, ran the government at first.`,
          t`In 1556 Akbar's forces defeated Hemu, a commander serving the Surs, at the second battle of Panipat.`,
          t`Akbar made alliances with Rajput rulers; Jahangir's mother was a Kachhwaha princess of Amber.`,
          t`He abolished the tax on pilgrimage in 1563, and **jizya**, a tax on non-Muslims, in 1564.`,
          t`From 1575 he held religious debates in the **Ibadat Khana** at Fatehpur Sikri; in time scholars of many faiths joined.`,
          t`These led him to **sulh-i kul**, universal peace: rule that did not discriminate between religions.`,
        ],
      },
      {
        title: "Fatehpur Sikri",
        points: [
          t`In the 1570s Akbar shifted his capital to Fatehpur Sikri, near Agra.`,
          t`It lay on the direct road to Ajmer, where the dargah of Shaikh Muinuddin Chishti stands.`,
          t`Akbar had a white marble tomb built there for Shaikh Salim Chishti, next to the Friday mosque.`,
          t`NCERT says its huge gateway, the **Buland Darwaza**, was meant to recall the Mughal victory in Gujarat.`,
          t`In 1585 Akbar moved the capital to Lahore, to bring the north-west under closer control.`,
        ],
      },
      {
        title: "Jahangir and Shah Jahan",
        points: [
          t`Jahangir ruled from 1605 to 1627; in 1611 he married Mehrunnisa, who later received the title **Nur Jahan**.`,
          t`Jahangir had silver coins struck in her name, a mark of her high standing at court.`,
          t`Mughal painting, portraits above all, reached a high point under Jahangir's patronage.`,
          t`His son Shah Jahan ruled from 1627 to 1658, and built the **Taj Mahal** at Agra as a tomb for his wife Mumtaz Mahal.`,
          t`He built a new capital at Delhi, **Shahjahanabad**, with the Red Fort; the court moved there in 1648.`,
          t`The jewelled **Peacock Throne** was made for Shah Jahan.`,
        ],
      },
      {
        title: "Aurangzeb (1658 to 1707)",
        points: [
          t`Aurangzeb won a war of succession against his brothers; Shah Jahan spent the rest of his life a prisoner in Agra.`,
          t`In 1679 Aurangzeb reimposed jizya on non-Muslims.`,
          t`He faced risings by the Marathas, the Sikhs and Rajput chiefs; a later concept covers the Marathas and Sikhs.`,
          t`In the Deccan his armies annexed Bijapur in 1686 and Golconda in 1687.`,
          t`From 1698 he himself led the campaigns against the Marathas in the Deccan, and he died there in 1707.`,
        ],
      },
      {
        title: "Decline after 1707",
        points: [
          t`After Aurangzeb, powerful nobles and governors grew stronger, and the emperors steadily lost control.`,
          t`**Nadir Shah**, the ruler of Iran, sacked Delhi in 1739, in Muhammad Shah's reign.`,
          t`He carried off the wealth of Delhi, the Peacock Throne among it.`,
          t`**Ahmad Shah Abdali**, the ruler of Afghanistan, invaded north India several times from 1748.`,
          t`In 1761 Abdali defeated the Marathas at the third battle of Panipat; Shah Alam II was the Mughal emperor.`,
          t`How the Mughals governed, through mansabs and land revenue, is the next concept.`,
        ],
      },
    ],
    worked: {
      prompt: t`Humayun became emperor in 1530 and died in 1556, yet he ruled for only about eleven of those years. Explain the gap, and who ruled Delhi during it.`,
      steps: [
        t`Humayun succeeded his father Babur in 1530.`,
        t`Sher Khan defeated him at Chausa in 1539 and at Kanauj in 1540.`,
        t`Humayun fled to Iran, where the **Safavid** Shah, the ruler of Iran, helped him.`,
        t`Meanwhile Sher Shah and his Sur successors ruled Delhi, from 1540 to 1555.`,
        t`Humayun recaptured Delhi in 1555 and died the next year; his son Akbar, aged 13, succeeded him.`,
      ],
      answer: t`Sher Shah Sur drove Humayun out in 1540; the Surs ruled Delhi until Humayun, helped by the Safavid Shah, returned in 1555.`,
    },
    visualSpec: t`A timeline from 1526 to 1761 with one band per emperor and the Sur years between Humayun's two reigns; tapping a battle or a building shows its year and its emperor.`,
  },
  misconceptions: [
    {
      id: "C05-M1",
      mistake: "Mixes up Babur's two battles, putting Khanua (against Rana Sanga) before Panipat (against Ibrahim Lodi).",
      remediation: "Babur first defeated Ibrahim Lodi at Panipat in 1526. A year later, in 1527, he defeated Rana Sanga at Khanua.",
      fallback: { kind: "concept", id: "C03" },
    },
    {
      id: "C05-M2",
      mistake: "Mixes up the three battles of Panipat and who fought in each.",
      remediation: "Panipat 1526: Babur beat Ibrahim Lodi. Panipat 1556: Akbar's forces beat Hemu. Panipat 1761: Ahmad Shah Abdali beat the Marathas.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M3",
      mistake: "Thinks Sher Shah's Sur dynasty ruled Delhi before the Mughals, like the Lodis.",
      remediation: "The Lodis were the last Delhi Sultans. Sher Shah drove out Humayun in 1540, so the Surs ruled between Humayun's two reigns, 1540 to 1555.",
      fallback: { kind: "concept", id: "C03" },
    },
    {
      id: "C05-M4",
      mistake: "Thinks Akbar moved his capital from Fatehpur Sikri to Delhi.",
      remediation: "In 1585 Akbar moved the capital to Lahore, to control the north-west. The Mughal court moved to Delhi only in 1648, when Shah Jahan's new city, Shahjahanabad, was completed.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M5",
      mistake: "Mixes up the two Chishti saints: Shaikh Salim Chishti of Sikri and Shaikh Muinuddin Chishti of Ajmer.",
      remediation: "The white marble tomb at Fatehpur Sikri is Shaikh Salim Chishti's. Shaikh Muinuddin Chishti's dargah is at Ajmer, on whose road Sikri lay.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M6",
      mistake: "Credits a building to the wrong emperor: Shah Jahan's Taj Mahal or Red Fort to Akbar or Aurangzeb, or Akbar's Fatehpur Sikri to Shah Jahan.",
      remediation: "Akbar built Fatehpur Sikri in the 1570s. Shah Jahan built the Taj Mahal at Agra and Shahjahanabad, with the Red Fort, at Delhi.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M7",
      mistake: "Swaps Akbar and Aurangzeb on jizya.",
      remediation: "Akbar abolished jizya, a tax on non-Muslims, in 1564. Aurangzeb reimposed it in 1679.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M8",
      mistake: "Attaches Nur Jahan to the wrong emperor, or thinks the Taj Mahal was built for her.",
      remediation: "Nur Jahan was Jahangir's queen, married in 1611. The Taj Mahal is Shah Jahan's tomb for his wife Mumtaz Mahal.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M9",
      mistake: "Confuses Nadir Shah's raid with Ahmad Shah Abdali's invasions.",
      remediation: "Nadir Shah of Iran sacked Delhi in 1739, under Muhammad Shah. Ahmad Shah Abdali of Afghanistan beat the Marathas at Panipat in 1761, under Shah Alam II.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M10",
      mistake: "Thinks the eighteenth-century invasions came in Aurangzeb's reign.",
      remediation: "Aurangzeb died in 1707. Nadir Shah came in 1739 and Abdali fought the Marathas at Panipat in 1761, decades later.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C05-Q1",
      source: { kind: "authored" },
      stem: t`Arrange the following in chronological order: (1) Akbar's forces defeat Hemu at Panipat; (2) Babur defeats Rana Sanga at Khanua; (3) Sher Khan defeats Humayun at Chausa; (4) Babur defeats Ibrahim Lodi at Panipat.`,
      verify: { kind: "value", inputs: {  }, params: { q: "order_early" } },
      options: [
        { key: "A", text: t`3, 4, 2, 1`, correct: false, misconceptionId: "C05-M3", value: "order_3421" },
        { key: "B", text: t`4, 2, 3, 1`, correct: true, value: "order_4231" },
        { key: "C", text: t`2, 4, 3, 1`, correct: false, misconceptionId: "C05-M1", value: "order_2431" },
        { key: "D", text: t`1, 4, 2, 3`, correct: false, misconceptionId: "C05-M2", value: "order_1423" },
      ],
      solution: {
        steps: [
          t`Babur defeated Ibrahim Lodi at Panipat in 1526, and Rana Sanga at Khanua in 1527.`,
          t`Sher Khan defeated Humayun at Chausa in 1539.`,
          t`Akbar's forces defeated Hemu at the second battle of Panipat in 1556.`,
          t`So the order is 4, 2, 3, 1.`,
        ],
      },
    },
    {
      id: "C05-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/medieval-india/2017 Apr cd784c50" },
      stem: t`Which one of the following statements about Fatehpur Sikri is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "sikri" } },
      options: [
        { key: "A", text: t`In 1585 Akbar moved his capital from there to Delhi.`, correct: false, misconceptionId: "C05-M4", value: "moved_to_delhi" },
        { key: "B", text: t`Its white marble tomb is that of Shaikh Muinuddin Chishti.`, correct: false, misconceptionId: "C05-M5", value: "muinuddin_tomb" },
        { key: "C", text: t`Shah Jahan founded it as his new capital.`, correct: false, misconceptionId: "C05-M6", value: "shah_jahan_built" },
        { key: "D", text: t`Its Buland Darwaza recalled the Mughal victory in Gujarat.`, correct: true, value: "gujarat_gate" },
      ],
      solution: {
        steps: [
          t`The Buland Darwaza recalled the Mughal victory in Gujarat: this statement is right.`,
          t`Akbar built Fatehpur Sikri in the 1570s, and in 1585 moved his capital to Lahore, not Delhi.`,
          t`The marble tomb there is Shaikh Salim Chishti's; Shaikh Muinuddin Chishti's dargah is at Ajmer.`,
        ],
      },
    },
    {
      id: "C05-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/medieval-india/practice c743c4d9" },
      stem: t`Which one of the following statements about the third battle of Panipat is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "panipat3" } },
      options: [
        { key: "A", text: t`Ahmad Shah Abdali defeated the Marathas; Shah Alam II was the Mughal emperor.`, correct: true, value: "abdali_shah_alam" },
        { key: "B", text: t`Nadir Shah defeated the Marathas; Muhammad Shah was the Mughal emperor.`, correct: false, misconceptionId: "C05-M9", value: "nadir_muhammad_shah" },
        { key: "C", text: t`Nadir Shah defeated the Marathas; Aurangzeb was the Mughal emperor.`, correct: false, misconceptionId: "C05-M10", value: "nadir_aurangzeb" },
        { key: "D", text: t`Akbar's forces defeated Hemu; Bairam Khan was regent for the young emperor.`, correct: false, misconceptionId: "C05-M2", value: "akbar_hemu" },
      ],
      solution: {
        steps: [
          t`The third battle of Panipat was fought in 1761: Ahmad Shah Abdali defeated the Marathas.`,
          t`Shah Alam II was the Mughal emperor then; Aurangzeb had died in 1707.`,
          t`Nadir Shah's sack of Delhi was in 1739, long after Aurangzeb died in 1707; Akbar's forces beat Hemu at the second battle, in 1556.`,
        ],
      },
    },
    {
      id: "C05-Q4",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about Akbar is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "akbar" } },
      options: [
        { key: "A", text: t`His forces defeated Ibrahim Lodi at the second battle of Panipat.`, correct: false, misconceptionId: "C05-M2", value: "beat_ibrahim" },
        { key: "B", text: t`His queen Nur Jahan had coins struck in her name.`, correct: false, misconceptionId: "C05-M8", value: "nur_jahan_queen" },
        { key: "C", text: t`He abolished the pilgrimage tax and jizya.`, correct: true, value: "abolished_taxes" },
        { key: "D", text: t`He imposed jizya, which Aurangzeb later lifted.`, correct: false, misconceptionId: "C05-M7", value: "imposed_jizya" },
      ],
      solution: {
        steps: [
          t`Akbar abolished the pilgrimage tax in 1563 and jizya in 1564: this statement is right.`,
          t`Aurangzeb reimposed jizya in 1679; he did not lift it.`,
          t`At the second battle of Panipat Akbar's forces beat Hemu, and Nur Jahan was Jahangir's queen.`,
        ],
      },
    },
    {
      id: "C05-Q5",
      source: { kind: "authored" },
      stem: t`Which one of the following pairs of emperor and work is correctly matched?`,
      verify: { kind: "value", inputs: {  }, params: { q: "pairs" } },
      options: [
        { key: "A", text: t`Shah Jahan : the Peacock Throne`, correct: true, value: "sj_peacock" },
        { key: "B", text: t`Akbar : the Red Fort at Delhi`, correct: false, misconceptionId: "C05-M6", value: "akbar_red_fort" },
        { key: "C", text: t`Jahangir : the Taj Mahal, for Nur Jahan`, correct: false, misconceptionId: "C05-M8", value: "jahangir_taj" },
        { key: "D", text: t`Aurangzeb : the abolition of jizya`, correct: false, misconceptionId: "C05-M7", value: "aurangzeb_ended_jizya" },
      ],
      solution: {
        steps: [
          t`The Peacock Throne was made for Shah Jahan: this pair is right.`,
          t`Shah Jahan also built the Red Fort at Delhi, and the Taj Mahal for his wife Mumtaz Mahal.`,
          t`Aurangzeb reimposed jizya; it was Akbar who abolished it.`,
        ],
      },
    },
    {
      id: "C05-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about Aurangzeb is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "aurangzeb" } },
      options: [
        { key: "A", text: t`He spent his last years at war with the Marathas in the Deccan.`, correct: true, value: "deccan_marathas" },
        { key: "B", text: t`He abolished jizya, which Akbar had imposed.`, correct: false, misconceptionId: "C05-M7", value: "abolished_jizya" },
        { key: "C", text: t`Nadir Shah sacked Delhi and took the Peacock Throne in his reign.`, correct: false, misconceptionId: "C05-M10", value: "nadir_in_reign" },
        { key: "D", text: t`He built the Taj Mahal at Agra as a tomb for his wife.`, correct: false, misconceptionId: "C05-M6", value: "built_taj" },
      ],
      solution: {
        steps: [
          t`From 1698 Aurangzeb led the Deccan campaigns against the Marathas, and he died there in 1707: this is right.`,
          t`He reimposed jizya, which Akbar had abolished; Shah Jahan built the Taj Mahal.`,
          t`Nadir Shah sacked Delhi in 1739, long after Aurangzeb's death.`,
        ],
      },
    },
  ],
};
