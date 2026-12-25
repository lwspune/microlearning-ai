import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c03: Concept = {
  id: "C03",
  status: "approved",
  hook: {
    prompt: t`In 1793 the Company promised Bengal's zamindars that their revenue would never be raised. Yet within a few years, many zamindars saw their estates auctioned. How could a fixed demand ruin them?`,
    reveal: t`It was fixed high, at a time of low crop prices, and ryots often failed to pay their rent. Under the sunset law, a zamindar who missed the deadline could have his estate auctioned, and many were.`,
  },
  explanation: {
    intuition: [
      t`**Land revenue** was the tax on land, paid from the harvest; it was the Company's main source of income in India.`,
      t`A **zamindar** was a landholder who collected rent from the cultivators of many villages.`,
      t`A **ryot** was a peasant cultivator.`,
      t`A **settlement** was the Company's arrangement for who paid the land revenue, and how much.`,
      t`**Commercial crops**, such as indigo and cotton, were grown for sale, often for export.`,
      t`Indian nationalists argued that colonial rule was making India poorer while enriching Britain.`,
    ],
    figure: F.revenueChain,
    formal: [
      {
        title: "Why land revenue mattered",
        points: [
          t`From 1765 the Company held the diwani of Bengal: its land revenue now paid for the Company's armies and trade.`,
          t`From 1772, under Warren Hastings, the right to collect revenue was auctioned to the highest bidders.`,
          t`The revenue that came in rose and fell from year to year, and many bidders failed to pay.`,
          t`The Company wanted a steady income, and landholders who would invest in improving the land.`,
        ],
      },
      {
        title: "The Permanent Settlement (1793)",
        points: [
          t`In 1793 the Governor-General, Lord Cornwallis, brought in the **Permanent Settlement** in Bengal.`,
          t`The revenue each zamindar had to pay was fixed for ever; it was never to be raised.`,
          t`The zamindar collected rent from the ryots of his villages and paid the fixed sum to the Company.`,
          t`The Company expected a steady income, and zamindars who would put money into their land.`,
        ],
      },
      {
        title: "Zamindars in trouble",
        figure: F.zamindarTrouble,
        points: [
          t`The revenue was fixed very high, and at a time when crop prices were low.`,
          t`Ryots often could not pay their rent, so zamindars could not pay the Company.`,
          t`Under the **sunset law**, if the payment was not in by sunset on the due date, the estate could be auctioned.`,
          t`Many zamindaris were auctioned in the years after 1793.`,
          t`Few zamindars invested in improving the land, as the Company had hoped.`,
        ],
      },
      {
        title: "The rise of the jotedars",
        points: [
          t`**Jotedars** were rich peasants of rural Bengal; some held thousands of acres.`,
          t`They lent money and controlled local trade, so poorer cultivators depended on them.`,
          t`Unlike zamindars, who often lived in towns, jotedars lived in the villages.`,
          t`They resisted the zamindars' demands, and were often among the buyers when estates were auctioned.`,
          t`In many villages their power counted for more than the zamindar's.`,
        ],
      },
      {
        title: "The ryotwari system",
        points: [
          t`In the south the Company moved away from the idea of a permanent settlement.`,
          t`Alexander Read tried the **ryotwari** system on a small scale in lands taken after the wars with Tipu Sultan.`,
          t`Thomas Munro developed it, and it spread across the Madras Presidency and south India.`,
          t`The revenue was settled directly with each ryot, with no zamindar in between.`,
          t`The demand was revised from time to time, not fixed for ever; it was later used in the Bombay Deccan too.`,
          t`The demand was often so high that ryots fled their villages.`,
        ],
      },
      {
        title: "The mahalwari system (1822)",
        figure: F.settlementTable,
        points: [
          t`In the North-Western Provinces, now mostly Uttar Pradesh, Holt Mackenzie devised a new system.`,
          t`It came into effect in 1822, and is called the **mahalwari** system.`,
          t`A **mahal** was a village or village estate; the revenue was settled with it as a whole.`,
          t`Officials estimated the revenue of each plot and added them up for the village.`,
          t`The village headman collected the revenue; the demand was revised from time to time.`,
        ],
      },
      {
        title: "Indigo and the Blue Rebellion",
        figure: F.indigoTable,
        points: [
          t`Britain's cloth industry wanted indigo, a blue dye; by 1810 Britain bought about 95 per cent of its indigo from India, mostly Bengal's.`,
          t`Under **nij** cultivation the planter grew indigo on land he controlled, with hired labour.`,
          t`Under **ryoti** cultivation the ryot signed a contract, took a cash advance and had to grow indigo.`,
          t`In 1859 ryots in Bengal refused to grow indigo; the rising is called the **Blue Rebellion**.`,
          t`Dinabandhu Mitra's play Nil Darpan (1860) showed the planters' cruelty to the ryots.`,
          t`The Indigo Commission (1860) blamed the planters' coercion; ryots were to fulfil existing contracts but could refuse indigo in future.`,
        ],
      },
      {
        title: "Cotton and the Deccan riots",
        figure: F.cottonChain,
        points: [
          t`The American Civil War (1861–65) cut off the American raw cotton that Britain's mills used.`,
          t`Britain turned to India, and Deccan ryots borrowed from **sahukars** (moneylenders) to grow more cotton.`,
          t`When the war ended, American cotton came back, India's exports fell and sahukars cut off credit.`,
          t`At the same time the revenue demand was raised when the land was resurveyed.`,
          t`In May 1875 ryots, starting at Supa near Poona, attacked sahukars and burnt their account books and bonds.`,
          t`The Deccan Riots Commission enquired into the riots; its report went to the British Parliament in 1878.`,
        ],
      },
      {
        title: "Weavers and mill cloth",
        figure: F.clothTrade,
        points: [
          t`Indian cloth, such as Bengal's fine muslin, sold across the world in the 1700s.`,
          t`British cloth makers pressed for laws and duties that kept Indian cloth out of Britain.`,
          t`By the 1830s cheap British mill cloth flooded Indian markets, and Indian weavers lost their buyers.`,
          t`Many weavers turned to farm labour; famous weaving centres such as Dhaka declined.`,
          t`India came to export raw materials such as raw cotton and indigo, and to import machine-made cloth.`,
          t`How far this ruined Indian industry as a whole (**deindustrialisation**) is debated by historians.`,
        ],
      },
      {
        title: "Railways",
        points: [
          t`Lord Dalhousie, Governor-General from 1848 to 1856, pressed for railways in India.`,
          t`The first passenger train in India ran from Bombay to Thane in 1853.`,
          t`Railways carried raw materials to the ports for export, and British goods to inland markets.`,
          t`They also moved troops quickly across the country.`,
          t`British investors were promised a guaranteed interest on their money, paid if needed from Indian revenues.`,
        ],
      },
      {
        title: "The drain of wealth",
        figure: F.drainDiagram,
        points: [
          t`Dadabhai Naoroji argued the **drain of wealth** from the late 1860s and gathered his case in Poverty and Un-British Rule in India (1901).`,
          t`R. C. Dutt made a similar case in The Economic History of India.`,
          t`The drain was wealth sent to Britain, with no equal return to India.`,
          t`It included salaries and pensions of British officials, interest on loans, profits, and the Home Charges.`,
          t`The **Home Charges** were costs of ruling India paid in Britain, such as the India Office in London.`,
          t`India sold more abroad than it bought, but this surplus went to pay these sums; see the early Congress concept.`,
        ],
      },
      {
        title: "The Santhals and the hul",
        figure: F.santhalChain,
        points: [
          t`The **Paharias** were hill people of the Rajmahal hills, who lived by hunting, gathering and shifting cultivation.`,
          t`The British encouraged the **Santhals** to settle the lower hills, clear the forest and plough the land.`,
          t`By 1832 a large area was marked out as the **Damin-i-Koh**, declared to be the land of the Santhals.`,
          t`Heavy taxes and moneylenders' high interest soon drove many Santhals into debt.`,
          t`In 1855–56 the Santhals rose in the **hul** against zamindars, moneylenders and the colonial state.`,
          t`After it the British created the Santhal Pargana; later Birsa Munda led the Mundas' ulgulan (1899–1900).`,
        ],
      },
    ],
    worked: {
      figure: F.risingsAgainst,
      prompt: t`Whom was each rising mainly against? (a) the Blue Rebellion in Bengal, 1859; (b) the Santhal hul, 1855–56; (c) the Deccan riots, 1875.`,
      steps: [
        t`(a) Bengal ryots refused to grow indigo for the European planters who forced it on them.`,
        t`(b) The Santhals rose against zamindars, moneylenders and the colonial state that taxed their land.`,
        t`(c) Deccan ryots attacked the sahukars, the moneylenders who had cut off their credit.`,
      ],
      answer: t`(a) indigo planters, (b) zamindars, moneylenders and the state, (c) sahukars`,
    },
    visualSpec: t`A map of British India shaded by land settlement (Permanent Settlement, ryotwari, mahalwari), with pins for the Blue Rebellion, the Santhal hul and the Deccan riots.`,
  },
  misconceptions: [
    {
      id: "C03-M1",
      mistake: "Mixes up who devised each land settlement and where: Cornwallis, Munro and Holt Mackenzie.",
      remediation: "Cornwallis brought in the Permanent Settlement in Bengal (1793). Munro developed ryotwari in Madras. Holt Mackenzie devised mahalwari for the North-Western Provinces (1822).",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M2",
      mistake: "Mixes up who paid the revenue under each settlement.",
      remediation: "Under the Permanent Settlement the zamindar paid, collecting rent from the ryots. Under ryotwari each ryot paid the state directly. Under mahalwari the village paid as a whole.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M3",
      mistake: "Takes the Company's hope for the result: thinks the Permanent Settlement made zamindars invest in their land.",
      remediation: "The Company hoped secure zamindars would improve the land, but few did. The demand was high, many estates were auctioned, and jotedars gained power in the villages.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M4",
      mistake: "Mixes up which settlement fixed the revenue for ever and which revised it.",
      remediation: "Only the Permanent Settlement fixed the revenue for ever. Under ryotwari and mahalwari the demand was revised from time to time, and often raised.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M5",
      mistake: "Mixes up the drain of wealth with the decline of Indian handicrafts.",
      remediation: "The drain was wealth sent to Britain as salaries, pensions, interest and profits, with no equal return. The weavers' loss of markets is a separate story.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M6",
      mistake: "Thinks the drain meant India imported more than it exported.",
      remediation: "India sold more abroad than it bought. The drain was that this surplus went to pay salaries, pensions, interest and Home Charges in Britain.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M7",
      mistake: "Ties the drain only to the Company's take from Bengal's diwani, as if it ended in 1858.",
      remediation: "The drain went on under the Crown: Naoroji wrote about it in 1901, long after Company rule ended. It came from salaries, pensions, interest and profits sent to Britain.",
      fallback: { kind: "concept", id: "C02" },
    },
    {
      id: "C03-M8",
      mistake: "Mixes up the Santhals and the Paharias of the Rajmahal hills.",
      remediation: "The Paharias were the old hill people, hunters and shifting cultivators. The Santhals were settled plough farmers, and the Damin-i-Koh was marked out for them.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M9",
      mistake: "Puts the Damin-i-Koh after the Santhal hul.",
      remediation: "The Damin-i-Koh was marked out by 1832, before the hul of 1855–56. The Santhal Pargana was created after the hul.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M10",
      mistake: "Mixes up the colonial risings and whom each was against.",
      remediation: "The Blue Rebellion (1859) was against indigo planters in Bengal. The Santhal hul (1855–56) was against zamindars, moneylenders and the state. The Deccan riots (1875) were against sahukars.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C03-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/2018 Apr c8aeac65" },
      stem: t`Which one of these statements about the Permanent Settlement is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "permanent" } },
      options: [
        { key: "A", text: t`It settled the revenue directly with each ryot, with no zamindar in between.`, correct: false, misconceptionId: "C03-M2", value: "settled_with_ryot" },
        { key: "B", text: t`It fixed the revenue for a term, to be reassessed as prices and harvests changed.`, correct: false, misconceptionId: "C03-M4", value: "reassessed_from_time_to_time" },
        { key: "C", text: t`Lord Cornwallis brought it in, in 1793, fixing Bengal's land revenue for ever.`, correct: true, value: "cornwallis_1793_for_ever" },
        { key: "D", text: t`Thomas Munro devised it so that the Madras ryots paid the state directly.`, correct: false, misconceptionId: "C03-M1", value: "munro_ryots_direct" },
      ],
      solution: {
        steps: [
          t`Lord Cornwallis brought in the Permanent Settlement in Bengal in 1793.`,
          t`It fixed each zamindar's revenue for ever; the zamindar collected rent from the ryots.`,
          t`Thomas Munro developed the ryotwari system in Madras, where the revenue was settled with each ryot and revised.`,
        ],
      },
    },
    {
      id: "C03-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/2020 Apr b8730ba5" },
      stem: t`What was one consequence of the Permanent Settlement for rural society in Bengal?`,
      verify: { kind: "value", inputs: {  }, params: { q: "jotedars" } },
      options: [
        { key: "A", text: t`Zamindars, secure in a fixed demand, invested heavily in improving their land.`, correct: false, misconceptionId: "C03-M3", value: "zamindars_invested" },
        { key: "B", text: t`Zamindars sank into debt as the revenue demand was raised at each revision.`, correct: false, misconceptionId: "C03-M4", value: "debt_from_revisions" },
        { key: "C", text: t`Rich peasants called jotedars strengthened their hold over many villages.`, correct: true, value: "jotedars_rose" },
        { key: "D", text: t`Ryots paid their revenue straight to the Company, and zamindars lost their place.`, correct: false, misconceptionId: "C03-M2", value: "ryots_paid_company" },
      ],
      solution: {
        steps: [
          t`The revenue was fixed high, ryots often failed to pay, and many zamindaris were auctioned under the sunset law.`,
          t`Few zamindars invested in the land; the demand was fixed, so there were no revisions to blame.`,
          t`Rich peasants called jotedars, who lent money and controlled local trade, gained power in many villages.`,
        ],
      },
    },
    {
      id: "C03-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/practice 87f05e49" },
      stem: t`Which one of these statements about the ryotwari and mahalwari systems is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "later_systems" } },
      options: [
        { key: "A", text: t`Thomas Munro devised the mahalwari system for the North-Western Provinces in 1822.`, correct: false, misconceptionId: "C03-M1", value: "munro_mahalwari" },
        { key: "B", text: t`Under the ryotwari system, zamindars paid the revenue and collected rent from the ryots.`, correct: false, misconceptionId: "C03-M2", value: "ryotwari_zamindars" },
        { key: "C", text: t`Under the ryotwari system, the revenue demand was fixed for ever, as in Bengal.`, correct: false, misconceptionId: "C03-M4", value: "ryotwari_for_ever" },
        { key: "D", text: t`Under the mahalwari system, revenue was settled with whole villages and revised over time.`, correct: true, value: "mahalwari_village_revised" },
      ],
      solution: {
        steps: [
          t`Under the mahalwari system (1822), the revenue was settled with the village or village estate and revised from time to time.`,
          t`Holt Mackenzie, not Thomas Munro, devised it for the North-Western Provinces.`,
          t`Under ryotwari each ryot paid the state directly, and the demand was revised, not fixed for ever.`,
        ],
      },
    },
    {
      id: "C03-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/2018 Sep faf6228c" },
      stem: t`In Poverty and Un-British Rule in India (1901), Dadabhai Naoroji argued that British rule caused a drain of India's wealth. What did he mean by the drain?`,
      verify: { kind: "value", inputs: {  }, params: { q: "drain" } },
      options: [
        { key: "A", text: t`India buying more goods from Britain than it sold abroad, and paying the gap in gold`, correct: false, misconceptionId: "C03-M6", value: "trade_deficit" },
        { key: "B", text: t`The Company carrying off Bengal's revenue, a loss that ended with Company rule in 1858`, correct: false, misconceptionId: "C03-M7", value: "company_plunder_ended" },
        { key: "C", text: t`Wealth sent to Britain as salaries, pensions, interest and profits, with no equal return`, correct: true, value: "no_equal_return" },
        { key: "D", text: t`The ruin of Indian weavers, as British mill cloth took the markets for Indian cloth`, correct: false, misconceptionId: "C03-M5", value: "weavers_ruined" },
      ],
      solution: {
        steps: [
          t`Naoroji's drain was wealth sent to Britain as salaries, pensions, interest, profits and Home Charges, with no equal return.`,
          t`India sold more abroad than it bought; the surplus went to pay these sums.`,
          t`He wrote in 1901, so the drain he meant ran on under the Crown; the weavers' decline is a separate story.`,
        ],
      },
    },
    {
      id: "C03-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/2020 Apr 9ce620b2" },
      stem: t`What was the Damin-i-Koh?`,
      verify: { kind: "value", inputs: {  }, params: { q: "damin" } },
      options: [
        { key: "A", text: t`Land in the Rajmahal hills marked out, by 1832, as the land of the Santhals`, correct: true, value: "santhal_land_1832" },
        { key: "B", text: t`Land in the Rajmahal hills kept for the Paharias' hunting and shifting cultivation`, correct: false, misconceptionId: "C03-M8", value: "paharia_land" },
        { key: "C", text: t`Land in the Rajmahal hills given to the Santhals after their hul of 1855–56, to end the rising`, correct: false, misconceptionId: "C03-M9", value: "after_hul" },
        { key: "D", text: t`Land where indigo planters made Santhal ryots grow indigo under contract`, correct: false, misconceptionId: "C03-M10", value: "indigo_land" },
      ],
      solution: {
        steps: [
          t`The British encouraged the Santhals to clear and plough the lower Rajmahal hills.`,
          t`By 1832 the Damin-i-Koh was marked out and declared to be the land of the Santhals.`,
          t`The Paharias were the older hill people; the hul came later, in 1855–56, and had nothing to do with indigo.`,
        ],
      },
    },
    {
      id: "C03-Q6",
      source: { kind: "authored" },
      stem: t`In May 1875 ryots in the Bombay Deccan attacked sahukars (moneylenders) and burnt their account books. What lay behind their anger?`,
      verify: { kind: "value", inputs: {  }, params: { q: "deccan" } },
      options: [
        { key: "A", text: t`When the American Civil War ended, cotton exports fell and sahukars cut off credit.`, correct: true, value: "cotton_slump_credit" },
        { key: "B", text: t`Zamindars who collected the ryots' revenue for the state kept raising their rents.`, correct: false, misconceptionId: "C03-M2", value: "zamindars_rents" },
        { key: "C", text: t`Their revenue had been fixed for ever, so it could not be lowered when prices fell.`, correct: false, misconceptionId: "C03-M4", value: "fixed_for_ever" },
        { key: "D", text: t`European planters forced them to grow indigo on the best part of their land.`, correct: false, misconceptionId: "C03-M10", value: "indigo_planters" },
      ],
      solution: {
        steps: [
          t`During the American Civil War (1861–65) Deccan ryots borrowed to grow cotton for Britain.`,
          t`When the war ended, exports fell and sahukars cut off credit; the revenue, settled with the ryots directly, was raised at resurvey.`,
          t`The ryots' anger fell on the sahukars; indigo planters belong to Bengal's Blue Rebellion.`,
        ],
      },
    },
  ],
};
