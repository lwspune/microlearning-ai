import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c06: Concept = {
  id: "C06",
  status: "approved",
  hook: {
    prompt: t`On 11 May 1857 sepoys from Meerut reached Delhi and went to the Red Fort, to an old poet whose power hardly went beyond its walls. Why did rebels want him?`,
    reveal: t`He was Bahadur Shah Zafar, the Mughal emperor. The rebels wanted a ruler whose name all could accept, and the Mughal name still carried that weight. He agreed, unwillingly, and a mutiny of soldiers began to turn into a wider revolt.`,
  },
  explanation: {
    intuition: [
      t`**Sepoys** were the Indian soldiers of the East India Company's army.`,
      t`In May 1857 sepoys in north India rose against their British officers.`,
      t`Soon peasants, zamindars and rulers who had lost their kingdoms joined them.`,
      t`A **revolt** is an armed rising against those who rule; this one shook Company rule across north India.`,
      t`Years of anger lay behind it: annexed kingdoms, heavy land revenue and the sepoys' own grievances.`,
      t`The British took about two years to crush it, and it ended the Company's rule.`,
    ],
    figure: F.revoltMap,
    formal: [
      {
        title: "Why anger built up",
        figure: F.angerCauses,
        points: [
          t`Under Dalhousie's doctrine of lapse, kingdoms such as Jhansi passed to the Company when a ruler left no natural son.`,
          t`In 1856 the Company annexed Awadh, charging its Nawab, Wajid Ali Shah, with misgovernment.`,
          t`Awadh's **taluqdars**, big landholders, lost their armies and forts after annexation, and much of their land under the summary settlement of 1856.`,
          t`Peasants paid heavy land revenue to the Company and fell into debt.`,
          t`Many sepoys came from Awadh's villages, so the anger of their families reached the army.`,
          t`Sepoys were also unhappy with pay and with service overseas, which many believed would cost them their caste.`,
        ],
      },
      {
        title: "The cartridges and the rumours",
        figure: F.cartridgeChain,
        points: [
          t`The General Service Enlistment Act (1856) made new recruits serve overseas if ordered.`,
          t`The spark was the new **Enfield rifle**, whose cartridges sepoys had to bite open.`,
          t`Rumour said the cartridges were greased with the fat of cows and pigs.`,
          t`That offended both Hindu and Muslim sepoys; British denials did not end the fear.`,
          t`Another rumour said bone dust of cows and pigs had been mixed into the flour sold in markets.`,
          t`A prophecy said British rule would end on 23 June 1857, 100 years after Plassey; chapatis passed from village to village.`,
        ],
      },
      {
        title: "Barrackpore and Meerut",
        figure: F.outbreakLadder,
        points: [
          t`On 29 March 1857 a sepoy, Mangal Pandey, attacked his officers at Barrackpore; he was hanged soon after.`,
          t`At Meerut, 85 sepoys who refused the new cartridges were dismissed and jailed for ten years on 9 May.`,
          t`On 10 May 1857 the sepoys at Meerut rose, broke open the jail and freed them.`,
          t`They killed British officers, took guns and ammunition, and set out for Delhi.`,
          t`So the revolt broke out at Meerut; Barrackpore had been one sepoy's lone act weeks earlier.`,
        ],
      },
      {
        title: "Delhi and the emperor",
        points: [
          t`On 11 May the Meerut sepoys reached the Red Fort and asked Bahadur Shah Zafar to lead them.`,
          t`He was unwilling at first, but agreed; the sepoys proclaimed him their leader.`,
          t`His name gave the revolt a ruler that people across north India could accept.`,
          t`**Bakht Khan**, a soldier from Bareilly, took charge of a large force of rebels who came to Delhi.`,
          t`The British retook Delhi in September 1857.`,
        ],
      },
      {
        title: "Kanpur, Lucknow and Jhansi",
        figure: F.leadersWest,
        points: [
          t`Kanpur: **Nana Saheb**, adopted son of the last Peshwa, Baji Rao II, led the revolt.`,
          t`His general was **Tantia Tope**, and Azimullah Khan was his adviser.`,
          t`Lucknow: Birjis Qadr, son of the deposed Nawab Wajid Ali Shah, was proclaimed Nawab.`,
          t`His mother, **Begum Hazrat Mahal**, led the revolt in Lucknow.`,
          t`Jhansi: **Rani Lakshmibai** joined the rebel sepoys and fought with Tantia Tope.`,
        ],
      },
      {
        title: "Bihar, Faizabad and Bareilly",
        figure: F.leadersEast,
        points: [
          t`Bihar: **Kunwar Singh**, an old zamindar of Jagdishpur near Arrah, fought the British for months.`,
          t`Faizabad: **Maulvi Ahmadullah Shah** preached that British rule would soon end.`,
          t`He fought at **Chinhat**, near Lucknow, in 1857, where British forces under Henry Lawrence were defeated.`,
          t`Bareilly: **Khan Bahadur Khan** led the revolt in Rohilkhand.`,
          t`Do not mix him up with Bakht Khan, the soldier from Bareilly who commanded at Delhi.`,
        ],
      },
      {
        title: "The rebel proclamations",
        points: [
          t`Rebels issued **ishtahars**, proclamations, calling people to rise against the British.`,
          t`They appealed to all sections of people, whatever their caste or creed.`,
          t`Even those issued in Muslim princes' names took care to speak to Hindus too.`,
          t`They looked back to the past and praised communities living together under the Mughal Empire.`,
          t`The Azamgarh Proclamation (25 August 1857) listed the wrongs done to zamindars, merchants, government servants and artisans.`,
          t`It also spoke for pundits and fakirs, and called people to support the emperor's rule.`,
        ],
      },
      {
        title: "The British strike back",
        points: [
          t`The British brought in troops and fought for about two years to regain control.`,
          t`Henry Havelock and James Outram fought their way into besieged Lucknow.`,
          t`Colin Campbell then relieved the besieged British Residency at Lucknow in November 1857; the city was retaken in March 1858.`,
          t`Hugh Rose led the campaign in central India and took Jhansi in 1858.`,
        ],
      },
      {
        title: "What became of the leaders",
        points: [
          t`Bahadur Shah Zafar was tried, sentenced to life imprisonment and exiled to Rangoon, where he died in 1862.`,
          t`Rani Lakshmibai was killed fighting the British near Gwalior in June 1858.`,
          t`Kunwar Singh died in 1858, soon after winning back Jagdishpur.`,
          t`Tantia Tope fought on in central India; he was captured, tried and executed in April 1859.`,
          t`Nana Saheb was never caught; he is believed to have escaped to Nepal.`,
        ],
      },
      {
        title: "After the revolt",
        points: [
          t`In 1858 Parliament ended Company rule; Queen Victoria's Proclamation announced the Crown's takeover.`,
          t`The princes were assured that their territory would not be annexed in future.`,
          t`They could pass their kingdoms to heirs, adopted sons included.`,
          t`The share of Indian soldiers was cut, and the number of European soldiers raised.`,
          t`More soldiers were recruited from Gurkhas, Sikhs and Pathans, fewer from Awadh and Bihar.`,
          t`The British called it the Sepoy Mutiny; in 1909 V. D. Savarkar called it 'The Indian War of Independence'.`,
        ],
      },
    ],
    worked: {
      figure: F.causesSort,
      prompt: t`Sort each into a long-term cause or the immediate spark of the revolt: (a) the annexation of Awadh; (b) the rumour about greased cartridges; (c) taluqdars losing land under the summary settlement; (d) the General Service Enlistment Act.`,
      steps: [
        t`(a) Awadh was annexed in 1856; its people and its sepoys had nursed that anger for over a year: long-term.`,
        t`(c) The summary settlement of 1856 took land and forts from taluqdars: long-term.`,
        t`(d) The 1856 Act stirred sepoys' fears of overseas service: long-term.`,
        t`(b) The cartridge rumour set off the risings at Barrackpore and Meerut: the spark.`,
      ],
      answer: t`Long-term causes: (a), (c), (d). Immediate spark: (b).`,
    },
    visualSpec: t`A map of north India in 1857: tapping each centre (Meerut, Delhi, Kanpur, Lucknow, Jhansi, Arrah, Bareilly) shows its leader, its British commander and how it ended.`,
  },
  misconceptions: [
    {
      id: "C06-M1",
      mistake: "Takes Mangal Pandey for the leader of the whole revolt, and Barrackpore for where it broke out.",
      remediation: "Mangal Pandey attacked his officers at Barrackpore on 29 March 1857 and was hanged soon after. The revolt itself broke out at Meerut on 10 May 1857, without him.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M2",
      mistake: "Thinks rajas, nawabs and taluqdars planned the revolt in advance and that it was their cause alone.",
      remediation: "The sepoys rose first and then looked for leaders; Bahadur Shah Zafar and others joined, some unwillingly. Rebel proclamations appealed to all sections of people.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M3",
      mistake: "Puts Kunwar Singh, the leader in Bihar, at Lucknow or elsewhere in Awadh.",
      remediation: "Kunwar Singh, an old zamindar of Jagdishpur near Arrah, led the revolt in Bihar. At Lucknow the leaders were Begum Hazrat Mahal and, at Chinhat, Maulvi Ahmadullah Shah.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M4",
      mistake: "Swaps the leaders of Kanpur and Lucknow.",
      remediation: "Nana Saheb, adopted son of the last Peshwa, led at Kanpur. Begum Hazrat Mahal led at Lucknow, near which the battle of Chinhat was fought.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M5",
      mistake: "Thinks Rani Lakshmibai was captured and exiled after the revolt.",
      remediation: "Rani Lakshmibai was killed fighting the British near Gwalior in June 1858. It was the emperor, Bahadur Shah Zafar, who was tried and exiled to Rangoon.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M6",
      mistake: "Thinks the rebel proclamations spoke for Muslims alone and glorified Muslim rule.",
      remediation: "Even proclamations issued in Muslim princes' names spoke to Hindus too. They praised Hindus and Muslims living together under the Mughal Empire.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M7",
      mistake: "Thinks rumours and prophecies played no part in the revolt.",
      remediation: "Rumours spread the revolt: cartridges greased with cow and pig fat, bone dust in the flour, and a prophecy that British rule would end 100 years after Plassey.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M8",
      mistake: "Reverses the army changes after 1857: thinks the British trusted Indian soldiers more and raised their share.",
      remediation: "After 1857 the British cut the share of Indian soldiers and raised the number of European soldiers. They recruited more from Gurkhas, Sikhs and Pathans.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M9",
      mistake: "Takes the revolt for a small army mutiny over cartridges: put down quickly, and changing little.",
      remediation: "It began with sepoys but drew in peasants, zamindars and rulers, and its proclamations spoke to all. The British took about two years to crush it, and it ended Company rule.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M10",
      mistake: "Mixes up the leaders at Delhi: the emperor Bahadur Shah Zafar, the general Bakht Khan, and Tantia Tope of Kanpur.",
      remediation: "At Delhi the sepoys proclaimed Bahadur Shah Zafar their leader, and Bakht Khan, a soldier from Bareilly, commanded them. Tantia Tope was Nana Saheb's general.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C06-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/2018 Apr 11b1ea4d" },
      stem: t`Name the rebel who fought against the British in the battle of Chinhat, near Lucknow, during the Revolt of 1857.`,
      verify: { kind: "value", inputs: {  }, params: { q: "chinhat" } },
      options: [
        { key: "A", text: t`Mangal Pandey`, correct: false, misconceptionId: "C06-M1", value: "mangal_pandey" },
        { key: "B", text: t`Kunwar Singh`, correct: false, misconceptionId: "C06-M3", value: "kunwar_singh" },
        { key: "C", text: t`Nana Saheb`, correct: false, misconceptionId: "C06-M4", value: "nana_saheb" },
        { key: "D", text: t`Ahmadullah Shah`, correct: true, value: "ahmadullah_shah" },
      ],
      solution: {
        steps: [
          t`Maulvi Ahmadullah Shah of Faizabad fought at Chinhat, near Lucknow, where Henry Lawrence's forces were defeated.`,
          t`Nana Saheb led at Kanpur, and Kunwar Singh in Bihar.`,
          t`Mangal Pandey had been hanged after his attack at Barrackpore in March 1857.`,
        ],
      },
    },
    {
      id: "C06-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/2020 Apr 7e74e8a3" },
      stem: t`Which one of the following statements about the Revolt of 1857 is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "statement" } },
      options: [
        { key: "A", text: t`Rebel proclamations appealed to people of every caste and creed.`, correct: true, value: "all_castes_creeds" },
        { key: "B", text: t`Rajas, nawabs and taluqdars had carefully planned it in advance.`, correct: false, misconceptionId: "C06-M2", value: "princes_planned" },
        { key: "C", text: t`Rumours and prophecies played no part in its outbreak or spread.`, correct: false, misconceptionId: "C06-M7", value: "no_rumours" },
        { key: "D", text: t`The British put down the rebels quickly and with ease.`, correct: false, misconceptionId: "C06-M9", value: "quick_and_easy" },
      ],
      solution: {
        steps: [
          t`Rebel proclamations appealed to all sections of people, whatever their caste or creed.`,
          t`The sepoys rose first and then looked for leaders; the rulers did not plan it in advance.`,
          t`Rumours, such as the greased cartridges, spread it, and the British took about two years to crush it.`,
        ],
      },
    },
    {
      id: "C06-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/2021 Sep 576ac405" },
      stem: t`Which one of the following statements about the ishtahars (proclamations) issued by the rebels in 1857 is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "ishtahar" } },
      options: [
        { key: "A", text: t`They appealed to all communities, recalling life together under the Mughals.`, correct: true, value: "mughal_coexistence" },
        { key: "B", text: t`They praised Muslim rule of the past and were addressed to Muslims, not Hindus.`, correct: false, misconceptionId: "C06-M6", value: "muslims_only" },
        { key: "C", text: t`They spoke for the princes alone, asking for their lost kingdoms.`, correct: false, misconceptionId: "C06-M2", value: "princes_alone" },
        { key: "D", text: t`Their main demand was that the new greased cartridges be withdrawn.`, correct: false, misconceptionId: "C06-M9", value: "cartridges_demand" },
      ],
      solution: {
        steps: [
          t`The ishtahars appealed to all communities and praised their living together under the Mughal Empire.`,
          t`Even those issued in Muslim princes' names spoke to Hindus too.`,
          t`They addressed zamindars, merchants, artisans and others, not just princes or sepoys.`,
        ],
      },
    },
    {
      id: "C06-Q4",
      source: { kind: "authored" },
      stem: t`Which one of the following pairs of a centre of the Revolt of 1857 and a rebel leader there is correctly matched?`,
      verify: { kind: "value", inputs: {  }, params: { q: "pairs" } },
      options: [
        { key: "A", text: t`Delhi: Tantia Tope`, correct: false, misconceptionId: "C06-M10", value: "delhi_tantia_tope" },
        { key: "B", text: t`Bareilly: Khan Bahadur Khan`, correct: true, value: "bareilly_khan_bahadur" },
        { key: "C", text: t`Kanpur: Begum Hazrat Mahal`, correct: false, misconceptionId: "C06-M4", value: "kanpur_hazrat_mahal" },
        { key: "D", text: t`Lucknow: Kunwar Singh`, correct: false, misconceptionId: "C06-M3", value: "lucknow_kunwar_singh" },
      ],
      solution: {
        steps: [
          t`Khan Bahadur Khan led the revolt at Bareilly, in Rohilkhand.`,
          t`Kanpur was led by Nana Saheb, and Lucknow by Begum Hazrat Mahal; Kunwar Singh led in Bihar.`,
          t`At Delhi Bakht Khan commanded the rebels; Tantia Tope was Nana Saheb's general.`,
        ],
      },
    },
    {
      id: "C06-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/practice 08ca3294" },
      stem: t`Consider the following statements about the Revolt of 1857: (1) It broke out at Meerut on 10 May 1857, when sepoys of the Company's army rose and marched to Delhi. (2) After the revolt, the British raised the share of Indian soldiers in their army in India. (3) It led to the end of the East India Company's rule over India. Which of the statements given above is/are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "after" } },
      options: [
        { key: "A", text: t`1 and 3 only`, correct: true, value: "one_and_three" },
        { key: "B", text: t`2 and 3 only`, correct: false, misconceptionId: "C06-M1", value: "two_and_three" },
        { key: "C", text: t`1 and 2 only`, correct: false, misconceptionId: "C06-M9", value: "one_and_two" },
        { key: "D", text: t`1, 2 and 3`, correct: false, misconceptionId: "C06-M8", value: "all_three" },
      ],
      solution: {
        steps: [
          t`Statement 1 is correct: the revolt broke out at Meerut on 10 May 1857; Barrackpore was one sepoy's earlier act.`,
          t`Statement 2 is wrong: the British cut the share of Indian soldiers and raised the number of European soldiers.`,
          t`Statement 3 is correct: in 1858 the Crown took over from the Company.`,
        ],
      },
    },
    {
      id: "C06-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/2019 Sep 37d43ce9" },
      stem: t`Which leader of the Revolt of 1857 was tried by the British and exiled to Rangoon, dying there in 1862?`,
      verify: { kind: "value", inputs: {  }, params: { q: "exile" } },
      options: [
        { key: "A", text: t`Bakht Khan`, correct: false, misconceptionId: "C06-M10", value: "bakht_khan" },
        { key: "B", text: t`Mangal Pandey`, correct: false, misconceptionId: "C06-M1", value: "mangal_pandey" },
        { key: "C", text: t`Bahadur Shah Zafar`, correct: true, value: "bahadur_shah_zafar" },
        { key: "D", text: t`Rani Lakshmibai`, correct: false, misconceptionId: "C06-M5", value: "lakshmibai" },
      ],
      solution: {
        steps: [
          t`Bahadur Shah Zafar, the Mughal emperor, was tried, exiled to Rangoon, and died there in 1862.`,
          t`Rani Lakshmibai was killed fighting near Gwalior in 1858; Mangal Pandey was hanged in 1857.`,
          t`Bakht Khan commanded the rebels at Delhi but was not the one exiled.`,
        ],
      },
    },
  ],
};
