import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c06: Concept = {
  id: "C06",
  status: "approved",
  hook: {
    prompt: t`Before a Mughal noble was paid for his cavalry, his horsemen were registered and every horse was branded. Why go to the trouble of branding horses?`,
    reveal: t`The noble was paid to maintain a set number of horsemen. A brand marked each horse as already counted, so he could not show the same horse twice, or hire horses for the day of the review, and draw pay for cavalry he did not keep.`,
  },
  explanation: {
    intuition: [
      t`The Mughal emperor ran his empire through nobles and officers who held ranks called **mansabs**.`,
      t`A mansab carried two numbers: one fixed a noble's standing and salary, the other the horsemen he kept.`,
      t`Nobles were paid from the land revenue of areas called **jagirs**, which they did not own.`,
      t`The empire was divided into provinces, each with a governor and other officers.`,
      t`Most of the emperor's income came from a tax on the peasants' crops, fixed after careful surveys.`,
      t`Abul Fazl's **Ain-i Akbari** records how Akbar's empire was run, with rich figures.`,
    ],
    formal: [
      {
        title: "Mansabdars: zat and sawar",
        points: [
          t`A **mansab** was a rank; a **mansabdar** was a person who held one, in the army or the government.`,
          t`Akbar organised the mansabdari system, which fixed each holder's rank, salary and military duties.`,
          t`From the 1590s each mansab had two numbers, called **zat** and **sawar**.`,
          t`The zat fixed his position at court and his salary: the higher the zat, the higher he stood.`,
          t`The sawar fixed how many **cavalrymen**, soldiers on horseback, he had to maintain.`,
          t`He brought them for review; they were registered, their horses branded, and he was paid to keep them.`,
        ],
      },
      {
        title: "Mansabdars and the emperor",
        points: [
          t`Mansabdars came from many groups: Turani and Irani nobles, Rajputs and Indian Muslims among them.`,
          t`The emperor himself granted ranks and reviewed changes in rank, titles and postings.`,
          t`A mansab was a reward for service, not property: a son did not inherit his father's rank by right.`,
          t`Under Aurangzeb the number of mansabdars grew hugely.`,
        ],
      },
      {
        title: "Jagirs",
        points: [
          t`Mansabdars were paid through **jagirs**: revenue assignments, areas whose land revenue went to the holder as salary.`,
          t`A jagir was somewhat like the Sultans' iqta, but its holder's role was different.`,
          t`Unlike muqtis, most mansabdars did not live in or govern their jagirs; they had a right only to the revenue.`,
          t`Their servants collected it while the mansabdars served in some other part of the empire.`,
          t`Jagirs were usually not hereditary: the emperor could shift a mansabdar to another jagir. Rajput chiefs' homelands, held as watan jagirs, were an exception.`,
          t`Under Akbar a jagir's revenue roughly equalled the salary; under Aurangzeb it often fell short, and mansabdars waited long for jagirs.`,
        ],
      },
      {
        title: "Provinces and their officers",
        figure: F.provinceOfficers,
        points: [
          t`Akbar divided his empire into provinces called **subas**, each governed by a **subadar**.`,
          t`The subadar carried out both political and military functions.`,
          t`Each province also had a financial officer, the **diwan**.`,
          t`The **bakhshi** was the military paymaster, and the **sadr** was in charge of religious and charitable patronage.`,
          t`**Faujdars** were military commanders, and the **kotwal** commanded the town police.`,
        ],
      },
      {
        title: "Land revenue: zabt",
        points: [
          t`A tax on the peasants' produce was the Mughal rulers' main source of income.`,
          t`Peasants usually paid through **zamindars**: the Mughals' one word for all intermediaries, from village headmen to powerful chieftains.`,
          t`Akbar's revenue minister, **Todar Mal**, surveyed crop yields, prices and areas cultivated over ten years, 1570 to 1580.`,
          t`From this survey, tax on each crop was fixed in cash; each revenue circle had its own schedule of rates.`,
          t`This system was called **zabt**; its rates, averaged over ten years, are known as the dahsala.`,
          t`Zabt was used where land could be surveyed and accounts kept; this was not possible in provinces such as Gujarat and Bengal.`,
        ],
      },
      {
        title: "Assessment and collection",
        points: [
          t`The **jama** was the amount of revenue assessed; the **hasil** was the amount actually collected.`,
          t`Akbar told his revenue collectors to press for cash, but to keep payment in kind open.`,
          t`Under **ijara**, revenue farming, a contractor paid the state a fixed sum, then took what he could from the peasants.`,
        ],
      },
      {
        title: "The Ain-i Akbari",
        points: [
          t`Abul Fazl, a courtier of Akbar, wrote the **Akbar Nama**, a history in three volumes.`,
          t`The first two volumes are a chronicle, from Adam and Akbar's ancestors to 1601, the 46th year of his reign.`,
          t`The third volume, the **Ain-i Akbari**, describes how the empire was run: household, army, revenue and provinces.`,
          t`It is rich in figures on crops, yields, prices, wages and revenues.`,
          t`Its last two books describe the religious, literary and cultural traditions of the people of India.`,
          t`It was completed in 1598, after five revisions.`,
        ],
      },
      {
        title: "Court etiquette and gifts",
        points: [
          t`How a courtier saluted showed his status; **sijda**, complete prostration, was the highest form.`,
          t`Under Shah Jahan, sijda was replaced with chahar taslim and zaminbos, kissing the ground.`,
          t`Akbar began the **jharoka darshan**: each morning the emperor appeared on a balcony to the crowds below.`,
          t`The emperor awarded titles to men of merit, such as Asaf Khan for one of the highest ministers.`,
          t`The **khilat** was a robe of honour once worn by the emperor; the **sarapa** was a tunic, turban and sash.`,
          t`A jewelled lotus, the padma murassa, was given only in exceptional circumstances.`,
        ],
      },
      {
        title: "The household and calligraphy",
        points: [
          t`The **harem** was the Mughals' domestic world; the word comes from the Persian haram, a sacred place.`,
          t`It held the emperor's wives and concubines, relatives such as his mother, sisters and daughters, and female servants and slaves.`,
          t`Akbar's court honoured the calligrapher Muhammad Husayn of Kashmir with the title zarrin qalam, golden pen.`,
        ],
      },
    ],
    worked: {
      prompt: t`A peasant near Agra grows wheat and sugarcane in Akbar's reign. Explain how his land revenue was fixed under zabt, and how the jama differs from the hasil.`,
      steps: [
        t`Todar Mal's survey recorded the yields, prices and areas of crops over ten years, 1570 to 1580.`,
        t`From it, the peasant's revenue circle had a schedule of cash rates, one for each crop.`,
        t`The area under his wheat and under his sugarcane was measured, and each charged at its crop's rate.`,
        t`The total assessed was the jama; what the collector actually received was the hasil.`,
      ],
      answer: t`Each crop's measured area was charged at that crop's cash rate, drawn from the ten-year survey; the jama is the amount assessed, the hasil the amount collected.`,
    },
    visualSpec: t`A mansab card with two sliders, zat and sawar, showing a noble's place at court and the horsemen he keeps, beside a map where his jagir lies far from where he serves.`,
  },
  misconceptions: [
    {
      id: "C06-M1",
      mistake: "Swaps zat and sawar: thinks sawar was the personal rank and salary, and zat the horsemen.",
      remediation: "The zat fixed a mansabdar's position at court and his salary. The sawar fixed how many horsemen he had to maintain.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M2",
      mistake: "Thinks Mughal ranks, jagirs and titles were hereditary, passing to a son by right.",
      remediation: "The emperor granted mansabs, jagirs and titles for service and could change them. Apart from Rajput chiefs' watan jagirs, a son had no right to inherit them.",
      fallback: { kind: "concept", id: "C03" },
    },
    {
      id: "C06-M3",
      mistake: "Thinks a mansabdar lived in and governed his jagir, as a muqti governed his iqta.",
      remediation: "A jagir was only a right to revenue. Most mansabdars served elsewhere, and their servants collected the revenue for them.",
      fallback: { kind: "concept", id: "C03" },
    },
    {
      id: "C06-M4",
      mistake: "Places Akbar's arrangements in Aurangzeb's reign, or the strains of Aurangzeb's reign in Akbar's.",
      remediation: "Akbar organised the mansab system, began the jharoka darshan, and had the Ain-i Akbari completed in 1598. Under Aurangzeb mansabdars multiplied and jagirs fell short of salaries.",
      fallback: { kind: "concept", id: "C05" },
    },
    {
      id: "C06-M5",
      mistake: "Swaps the diwan and the bakhshi.",
      remediation: "The diwan was a province's financial officer, in charge of revenue. The bakhshi was the military paymaster.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M6",
      mistake: "Thinks the zabt system was used in every province of the empire.",
      remediation: "Zabt needed land surveys and careful accounts. It was used where these were possible, not in provinces such as Gujarat and Bengal.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M7",
      mistake: "Mixes up Abul Fazl, who recorded the empire, and Todar Mal, who surveyed its revenue.",
      remediation: "Todar Mal, Akbar's revenue minister, carried out the ten-year survey. Abul Fazl wrote the Akbar Nama, whose third volume is the Ain-i Akbari.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M8",
      mistake: "Thinks the harem meant only the emperor's wives.",
      remediation: "The harem was the whole imperial household: wives and concubines, the emperor's mother, sisters, daughters and other relatives, and female servants.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M9",
      mistake: "Thinks the Ain-i Akbari is a narrative of events rather than an account of how the empire was run.",
      remediation: "The first two volumes of the Akbar Nama narrate history. The third, the Ain-i Akbari, describes the administration, with figures on crops, prices and revenue.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C06-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/medieval-india/2023 Apr f6a10b52" },
      stem: t`Which one of the following statements about the Mughal mansabdari system is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "mansab" } },
      options: [
        { key: "A", text: t`A mansabdar's zat fixed how many horsemen he had to maintain.`, correct: false, misconceptionId: "C06-M1", value: "zat_horsemen" },
        { key: "B", text: t`A mansabdar's zat passed by right to his eldest son.`, correct: false, misconceptionId: "C06-M2", value: "zat_inherited" },
        { key: "C", text: t`A mansabdar's zat was a rank first given under Aurangzeb.`, correct: false, misconceptionId: "C06-M4", value: "zat_aurangzeb" },
        { key: "D", text: t`A mansabdar's zat fixed his position at court and his salary.`, correct: true, value: "zat_rank_salary" },
      ],
      solution: {
        steps: [
          t`The zat fixed a mansabdar's position at court and his salary: this statement is right.`,
          t`The sawar, not the zat, fixed how many horsemen he had to maintain.`,
          t`Akbar organised the system, and the emperor granted ranks for service; a son did not inherit them by right.`,
        ],
      },
    },
    {
      id: "C06-Q2",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about the jagirs of Mughal mansabdars is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "jagir" } },
      options: [
        { key: "A", text: t`Most mansabdars served elsewhere while servants collected their revenue.`, correct: true, value: "revenue_via_agents" },
        { key: "B", text: t`Most mansabdars lived in their jagirs and governed them, as muqtis did.`, correct: false, misconceptionId: "C06-M3", value: "governed_like_muqti" },
        { key: "C", text: t`Most jagirs passed by right from a mansabdar to his sons on his death.`, correct: false, misconceptionId: "C06-M2", value: "jagir_to_sons" },
        { key: "D", text: t`Under Aurangzeb, most jagirs yielded roughly the mansabdar's full salary.`, correct: false, misconceptionId: "C06-M4", value: "aurangzeb_jagirs_matched" },
      ],
      solution: {
        steps: [
          t`Most mansabdars served away from their jagirs while servants collected the revenue: this is right.`,
          t`Unlike muqtis, they did not live in or govern their jagirs, and jagirs were not hereditary.`,
          t`It was under Akbar that a jagir's revenue roughly equalled the salary; under Aurangzeb it often fell short.`,
        ],
      },
    },
    {
      id: "C06-Q3",
      source: { kind: "authored" },
      stem: t`Which one of the following pairs of a Mughal term and its meaning is correctly matched?`,
      verify: { kind: "value", inputs: {  }, params: { q: "terms" } },
      options: [
        { key: "A", text: t`Sadr : officer for religious and charitable patronage`, correct: true, value: "sadr_religious" },
        { key: "B", text: t`Bakhshi : officer in charge of a province's revenue and finances`, correct: false, misconceptionId: "C06-M5", value: "bakhshi_revenue" },
        { key: "C", text: t`Sawar : a mansabdar's personal rank and salary`, correct: false, misconceptionId: "C06-M1", value: "sawar_personal_rank" },
        { key: "D", text: t`Harem : the emperor's wives alone`, correct: false, misconceptionId: "C06-M8", value: "harem_wives_only" },
      ],
      solution: {
        steps: [
          t`The sadr was in charge of religious and charitable patronage: this pair is right.`,
          t`The diwan was the financial officer; the bakhshi was the military paymaster.`,
          t`The zat, not the sawar, was the personal rank, and the harem was the whole household, not only wives.`,
        ],
      },
    },
    {
      id: "C06-Q4",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about Akbar's zabt system of land revenue is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "zabt" } },
      options: [
        { key: "A", text: t`In each province it was run by the bakhshi, the financial officer.`, correct: false, misconceptionId: "C06-M5", value: "bakhshi_ran_zabt" },
        { key: "B", text: t`Tax on each crop was fixed in cash, from a survey covering ten years.`, correct: true, value: "cash_rates_ten_years" },
        { key: "C", text: t`It was used in every province, Gujarat and Bengal included.`, correct: false, misconceptionId: "C06-M6", value: "every_province" },
        { key: "D", text: t`Abul Fazl surveyed crop yields and prices to fix its rates.`, correct: false, misconceptionId: "C06-M7", value: "abul_fazl_survey" },
      ],
      solution: {
        steps: [
          t`Todar Mal's survey covered ten years, 1570 to 1580, and tax on each crop was fixed in cash: this is right.`,
          t`Zabt was not used in provinces such as Gujarat and Bengal, where such surveys were not possible.`,
          t`Todar Mal, not Abul Fazl, made the survey, and the diwan, not the bakhshi, was the financial officer.`,
        ],
      },
    },
    {
      id: "C06-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/medieval-india/2021 Apr e7ee9273" },
      stem: t`Which one of the following statements about the Ain-i Akbari is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "ain" } },
      options: [
        { key: "A", text: t`It is the third volume of Abul Fazl's Akbar Nama.`, correct: true, value: "third_volume" },
        { key: "B", text: t`It is Todar Mal's own report on his revenue survey.`, correct: false, misconceptionId: "C06-M7", value: "todar_mal_report" },
        { key: "C", text: t`It was compiled under Aurangzeb from Akbar's records.`, correct: false, misconceptionId: "C06-M4", value: "compiled_aurangzeb" },
        { key: "D", text: t`It is a year-by-year account of Akbar's battles.`, correct: false, misconceptionId: "C06-M9", value: "battle_narrative" },
      ],
      solution: {
        steps: [
          t`The Ain-i Akbari is the third volume of Abul Fazl's Akbar Nama: this is right.`,
          t`It was completed in 1598, in Akbar's reign; Todar Mal made the revenue survey, but did not write the Ain.`,
          t`It describes the administration, with figures; the first two volumes narrate events.`,
        ],
      },
    },
    {
      id: "C06-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/medieval-india/2018 Apr 08a7b6a6" },
      stem: t`Which one of the following statements about the Mughal court is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "court" } },
      options: [
        { key: "A", text: t`Aurangzeb began the jharoka darshan, the emperor's daily public appearance.`, correct: false, misconceptionId: "C06-M4", value: "aurangzeb_jharoka" },
        { key: "B", text: t`Court titles such as Asaf Khan passed by right to a noble's sons.`, correct: false, misconceptionId: "C06-M2", value: "titles_inherited" },
        { key: "C", text: t`The khilat, given to men of merit, was a robe once worn by the emperor.`, correct: true, value: "khilat_robe" },
        { key: "D", text: t`The harem meant the emperor's wives, not his wider household.`, correct: false, misconceptionId: "C06-M8", value: "harem_wives" },
      ],
      solution: {
        steps: [
          t`The khilat, a robe once worn by the emperor, was given as a mark of honour: this is right.`,
          t`The harem was the whole imperial household, and Akbar, not Aurangzeb, began the jharoka darshan.`,
          t`The emperor awarded titles to men of merit; they did not pass to sons by right.`,
        ],
      },
    },
  ],
};
