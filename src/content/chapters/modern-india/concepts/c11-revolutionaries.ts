import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c11: Concept = {
  id: "C11",
  status: "approved",
  hook: {
    prompt: t`In 1897, during a plague epidemic in Poona, plague officials searched homes and took the sick away by force. On 22 June the officer in charge, W. C. Rand, was shot. Who shot him?`,
    reveal: t`Two brothers, Damodar and Balkrishna Chapekar, angry at the harsh plague measures; both were hanged. A few young men striking at one hated official: many of the first revolutionaries followed that pattern.`,
  },
  explanation: {
    intuition: [
      t`A **revolutionary**, here, is someone who chose armed action to drive out British rule.`,
      t`They worked in small **secret societies**, not through open meetings and petitions.`,
      t`Most were young, angry at repression such as the partition of Bengal and its aftermath.`,
      t`The first phase ran from the 1890s to the First World War, in India and abroad.`,
      t`A second phase came after the Non-Cooperation Movement was called off in 1922.`,
      t`The British answered with hangings and long jail terms, but the revolutionaries' courage inspired many.`,
    ],
    figure: F.revolutionMap,
    formal: [
      {
        title: "Poona and Bengal",
        points: [
          t`Poona, 1897: the Chapekar brothers shot W. C. Rand, the officer in charge of plague measures.`,
          t`The **Anushilan Samiti** was set up in Calcutta in 1902; Pramathanath Mitra was a founder.`,
          t`Barindra Kumar Ghosh, Aurobindo Ghosh's younger brother, became a leader of its Calcutta group.`,
          t`Its Dacca branch, under Pulin Behari Das, grew into a large society of its own.`,
          t`**Jugantar** was a Calcutta weekly started in 1906, and the name of Barindra's group.`,
        ],
      },
      {
        title: "Muzaffarpur and Alipore",
        points: [
          t`On 30 April 1908 Khudiram Bose and Prafulla Chaki threw a bomb at Muzaffarpur, in Bihar.`,
          t`It was meant for Kingsford, a British judge, but it killed two Englishwomen instead.`,
          t`Prafulla Chaki shot himself before he could be arrested; Khudiram Bose was hanged in August 1908.`,
          t`Police found a bomb workshop in a garden house at Maniktala, Calcutta, and arrested many.`,
          t`In the **Alipore bomb case** that followed, Aurobindo Ghosh was acquitted in 1909; C. R. Das defended him.`,
          t`Barindra Kumar Ghosh was sentenced to death; this was reduced to transportation for life.`,
        ],
      },
      {
        title: "Maharashtra, London and Delhi",
        points: [
          t`V. D. Savarkar organised **Abhinav Bharat**, a secret society, in 1904, growing out of his Mitra Mela.`,
          t`Shyamji Krishna Varma set up **India House** in London in 1905, a hostel and meeting place for Indian students.`,
          t`Savarkar stayed at India House while studying in London.`,
          t`In 1909 Madan Lal Dhingra, of the India House circle, shot Curzon Wyllie in London; he was hanged.`,
          t`In 1912 a bomb was thrown at the Viceroy, Lord Hardinge, as he entered Delhi; he was wounded, not killed.`,
          t`Rash Behari Bose planned that attack; the trial that followed is the **Delhi conspiracy case**.`,
        ],
      },
      {
        title: "The Ghadar Party",
        figure: F.ghadarLadder,
        points: [
          t`The **Ghadar Party** was set up in 1913 by Indians in North America, many of them Punjabi workers.`,
          t`Its headquarters were at San Francisco; Lala Har Dayal and Sohan Singh Bhakna were its leaders.`,
          t`Its weekly paper was called **Ghadar**, meaning revolt.`,
          t`When the First World War began, many Ghadarites sailed home to raise a revolt; the British crushed it.`,
          t`In 1914 the ship **Komagata Maru**, carrying Indians, was turned away from Canada.`,
          t`When it came back, police fired on its passengers at Budge Budge, near Calcutta, killing many.`,
        ],
      },
      {
        title: "The HRA and Kakori",
        points: [
          t`The **Hindustan Republican Association (HRA)** was formed in 1924, to win a republic by armed revolution.`,
          t`Sachindranath Sanyal was its founder, with Ramprasad Bismil among its leading members.`,
          t`On 9 August 1925 its men robbed a train carrying government money at Kakori, near Lucknow.`,
          t`In the **Kakori conspiracy case**, Bismil, Ashfaqulla Khan, Rajendra Lahiri and Roshan Singh were hanged in 1927.`,
        ],
      },
      {
        title: "The HSRA and Saunders",
        figure: F.hsraChain,
        points: [
          t`In 1928, at Feroz Shah Kotla in Delhi, the HRA was renamed the **Hindustan Socialist Republican Association (HSRA)**.`,
          t`Its leaders included Chandrashekhar Azad, Bhagat Singh and Sukhdev; it added socialism to its aims.`,
          t`In October 1928 Lala Lajpat Rai led a protest against the Simon Commission at Lahore.`,
          t`Police beat the marchers with lathis; Lajpat Rai, struck in the charge, died in November.`,
          t`In December 1928 Bhagat Singh and Rajguru shot J. P. Saunders, a police officer, to avenge him.`,
          t`Azad covered their escape.`,
        ],
      },
      {
        title: "The Assembly bomb",
        points: [
          t`On 8 April 1929 Bhagat Singh and Batukeshwar Dutt threw two bombs in the Central Legislative Assembly, Delhi.`,
          t`They protested against the Public Safety Bill and the Trade Disputes Bill.`,
          t`The bombs were meant to make a loud noise, not to kill, and they killed no one.`,
          t`Their leaflets said it takes a loud voice to make the deaf hear.`,
          t`They shouted 'Inquilab Zindabad' (long live revolution) and let themselves be arrested.`,
          t`In the Assembly bomb case both were sentenced to transportation for life.`,
        ],
      },
      {
        title: "The Lahore conspiracy case",
        points: [
          t`Bhagat Singh was then tried, with others, for Saunders's killing: the **Lahore conspiracy case**.`,
          t`Do not mix it up with the 1915 Lahore trials of the Ghadarites.`,
          t`In jail they went on hunger strike to be treated as political prisoners.`,
          t`Jatin Das died in Lahore jail in 1929, after 63 days of hunger strike.`,
          t`Bhagat Singh, Rajguru and Sukhdev were hanged on 23 March 1931.`,
          t`Chandrashekhar Azad died in a gunfight with police at Alfred Park, Allahabad, in February 1931.`,
        ],
      },
      {
        title: "Chittagong",
        points: [
          t`Surya Sen was a schoolteacher in Chittagong, in east Bengal, and a Congress worker there.`,
          t`On 18 April 1930 his group raided the government armouries at Chittagong.`,
          t`The raiders then fought British troops in the Jalalabad hills.`,
          t`Women fought in his group: in 1932 Pritilata Waddedar led an attack on the Pahartali European Club and died there.`,
          t`Kalpana Dutt, of the same group, was sentenced to transportation for life.`,
          t`Surya Sen was captured in 1933 and hanged in 1934.`,
        ],
      },
    ],
    worked: {
      figure: F.phasesSort,
      prompt: t`Sort these into the first phase (before 1918) or the second phase (after 1922): (a) Madan Lal Dhingra shoots Curzon Wyllie; (b) Jatin Das's hunger strike; (c) the Komagata Maru is turned away; (d) the bomb on Lord Hardinge.`,
      steps: [
        t`(a) Dhingra, of the India House circle, shot Curzon Wyllie in London in 1909: first phase.`,
        t`(c) The Komagata Maru was turned away from Canada in 1914: first phase.`,
        t`(d) The bomb on Hardinge was thrown in Delhi in 1912: first phase.`,
        t`(b) Jatin Das died on hunger strike in Lahore jail in 1929, during the Lahore conspiracy case: second phase.`,
      ],
      answer: t`First phase: (a), (c), (d). Second phase: (b).`,
    },
    visualSpec: t`A timeline from 1897 to 1934 in two bands, the two phases: tapping each event shows its place, its group, its leaders and what became of them.`,
  },
  misconceptions: [
    {
      id: "C11-M1",
      mistake: "Mixes up India House, Shyamji Krishna Varma's base in London, with the secret societies inside India, such as Savarkar's Abhinav Bharat.",
      remediation: "V. D. Savarkar organised Abhinav Bharat in 1904, in Maharashtra. Shyamji Krishna Varma set up India House in London in 1905; Savarkar stayed there later.",
      fallback: { kind: "none" },
    },
    {
      id: "C11-M2",
      mistake: "Mixes up which group an act or a leader belonged to, across regions and across the two phases.",
      remediation: "Barindra Ghosh led in Bengal's Anushilan Samiti and Jugantar; Surya Sen led his own Chittagong group. The HSRA worked in north India, and the Delhi bomb of 1912 came in the first phase.",
      fallback: { kind: "none" },
    },
    {
      id: "C11-M3",
      mistake: "Takes the Ghadar Party for a society inside India or in London, and mixes it up with the groups at home.",
      remediation: "The Ghadar Party was set up in 1913 by Indians in North America, with its headquarters at San Francisco. Lala Har Dayal and Sohan Singh Bhakna led it; its paper was Ghadar.",
      fallback: { kind: "none" },
    },
    {
      id: "C11-M4",
      mistake: "Thinks the revolutionaries' bombs killed the people they were aimed at.",
      remediation: "The Muzaffarpur bomb missed Kingsford and killed two Englishwomen; Hardinge was wounded, not killed. The Assembly bombs were not meant to kill and killed no one.",
      fallback: { kind: "none" },
    },
    {
      id: "C11-M5",
      mistake: "Thinks Aurobindo Ghosh was convicted in the Alipore bomb case.",
      remediation: "Aurobindo Ghosh was acquitted in 1909; C. R. Das defended him. His brother Barindra was sentenced to death, reduced to transportation for life.",
      fallback: { kind: "none" },
    },
    {
      id: "C11-M6",
      mistake: "Mixes up the HRA (1924) with the HSRA (1928), and the Kakori case with Bhagat Singh's.",
      remediation: "The HRA was formed in 1924, and its men robbed the train at Kakori in 1925. In 1928, at Feroz Shah Kotla, Bhagat Singh, Sukhdev and others renamed it the HSRA, with Azad as its commander.",
      fallback: { kind: "none" },
    },
    {
      id: "C11-M7",
      mistake: "Mixes up the Assembly bomb with Saunders's killing: who took part, and which one Bhagat Singh was hanged for.",
      remediation: "Bhagat Singh threw the Assembly bombs with Batukeshwar Dutt; both got transportation for life. He was hanged with Rajguru and Sukhdev in the Lahore conspiracy case, for Saunders's killing.",
      fallback: { kind: "none" },
    },
    {
      id: "C11-M8",
      mistake: "Mixes up how the revolutionaries died.",
      remediation: "Jatin Das died on hunger strike in Lahore jail (1929). Azad died in a gunfight at Alfred Park, Allahabad (1931). Surya Sen was captured and hanged (1934).",
      fallback: { kind: "none" },
    },
    {
      id: "C11-M9",
      mistake: "Ties the HSRA's actions to the Jallianwala Bagh massacre of 1919.",
      remediation: "Saunders was shot in 1928 to avenge Lala Lajpat Rai, who died after a lathi charge on a Simon Commission protest. The Assembly bombs protested two Bills.",
      fallback: { kind: "none" },
    },
    {
      id: "C11-M10",
      mistake: "Thinks women stayed out of the armed revolutionary groups.",
      remediation: "Women fought in Surya Sen's group: Pritilata Waddedar led the 1932 attack on the Pahartali European Club, and Kalpana Dutt was sentenced to transportation for life.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C11-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/2020 Apr 9cc27d9c" },
      stem: t`Who among the following organised, in 1904, a secret society of revolutionaries named Abhinav Bharat?`,
      verify: { kind: "value", inputs: {  }, params: { q: "abhinav" } },
      options: [
        { key: "A", text: t`V. D. Savarkar`, correct: true, value: "savarkar" },
        { key: "B", text: t`Shyamji Krishna Varma`, correct: false, misconceptionId: "C11-M1", value: "shyamji_krishna_varma" },
        { key: "C", text: t`Barindra Kumar Ghosh`, correct: false, misconceptionId: "C11-M2", value: "barindra_ghosh" },
        { key: "D", text: t`Har Dayal`, correct: false, misconceptionId: "C11-M3", value: "har_dayal" },
      ],
      solution: {
        steps: [
          t`V. D. Savarkar organised Abhinav Bharat in 1904, in Maharashtra.`,
          t`Shyamji Krishna Varma set up India House in London; Barindra Kumar Ghosh led in Bengal.`,
          t`Har Dayal was a leader of the Ghadar Party, set up in North America in 1913.`,
        ],
      },
    },
    {
      id: "C11-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/practice 334329cb" },
      stem: t`Consider the following statements about the first phase of the revolutionary movement: (1) In 1908 Khudiram Bose and Prafulla Chaki threw a bomb at Muzaffarpur meant for Kingsford, a British judge, but it killed two Englishwomen instead. (2) Aurobindo Ghosh was tried in the Alipore bomb case and acquitted. (3) The Ghadar Party was set up in 1913 by Indians living in North America, with its headquarters at San Francisco. Which of the statements given above is/are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "first_phase" } },
      options: [
        { key: "A", text: t`1 and 3 only`, correct: false, misconceptionId: "C11-M5", value: "one_and_three" },
        { key: "B", text: t`1 and 2 only`, correct: false, misconceptionId: "C11-M3", value: "one_and_two" },
        { key: "C", text: t`1, 2 and 3`, correct: true, value: "all_three" },
        { key: "D", text: t`2 and 3 only`, correct: false, misconceptionId: "C11-M4", value: "two_and_three" },
      ],
      solution: {
        steps: [
          t`Statement 1 is correct: the Muzaffarpur bomb missed Kingsford and killed two Englishwomen.`,
          t`Statement 2 is correct: Aurobindo was acquitted in 1909, while his brother Barindra was convicted.`,
          t`Statement 3 is correct: Indians in North America set up the Ghadar Party, with headquarters at San Francisco.`,
        ],
      },
    },
    {
      id: "C11-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/practice 8049a7ca" },
      stem: t`Which one of the following statements about the Hindustan Republican Association (HRA) is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "hra" } },
      options: [
        { key: "A", text: t`It was formed in 1928 at Feroz Shah Kotla, Delhi, by Bhagat Singh.`, correct: false, misconceptionId: "C11-M6", value: "hra_1928_kotla" },
        { key: "B", text: t`It was formed in San Francisco and published a paper called Ghadar.`, correct: false, misconceptionId: "C11-M3", value: "hra_san_francisco" },
        { key: "C", text: t`It was formed at India House, London, by Shyamji Krishna Varma.`, correct: false, misconceptionId: "C11-M1", value: "hra_india_house" },
        { key: "D", text: t`It was formed in 1924, and its men robbed a train at Kakori in 1925.`, correct: true, value: "hra_1924_kakori" },
      ],
      solution: {
        steps: [
          t`The HRA was formed in 1924; its men robbed a train carrying government money at Kakori in 1925.`,
          t`In 1928, at Feroz Shah Kotla, it was renamed the HSRA, with Azad and Bhagat Singh among its leaders.`,
          t`The Ghadar paper came from San Francisco, and India House was in London: other bodies.`,
        ],
      },
    },
    {
      id: "C11-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/practice c0bd000d" },
      stem: t`Which one of the following statements about the bombs thrown in the Central Legislative Assembly on 8 April 1929 is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "assembly" } },
      options: [
        { key: "A", text: t`Bhagat Singh threw them with Rajguru, and both were hanged for this act.`, correct: false, misconceptionId: "C11-M7", value: "with_rajguru_hanged" },
        { key: "B", text: t`They were thrown to avenge the Jallianwala Bagh massacre of 1919.`, correct: false, misconceptionId: "C11-M9", value: "avenge_jallianwala" },
        { key: "C", text: t`They protested against the Public Safety Bill and the Trade Disputes Bill.`, correct: true, value: "against_bills" },
        { key: "D", text: t`They were meant to kill, and they killed several members of the Assembly.`, correct: false, misconceptionId: "C11-M4", value: "killed_members" },
      ],
      solution: {
        steps: [
          t`Bhagat Singh and Batukeshwar Dutt threw the bombs to protest the Public Safety and Trade Disputes Bills.`,
          t`The bombs were not meant to kill, and they killed no one.`,
          t`Both got transportation for life for this act; Saunders's killing, which avenged Lala Lajpat Rai, was tried separately.`,
        ],
      },
    },
    {
      id: "C11-Q5",
      source: { kind: "authored" },
      stem: t`Bhagat Singh, Rajguru and Sukhdev were hanged on 23 March 1931. In which case had they been sentenced to death?`,
      verify: { kind: "value", inputs: {  }, params: { q: "hanged" } },
      options: [
        { key: "A", text: t`The Assembly bomb case, over the bombs of April 1929`, correct: false, misconceptionId: "C11-M7", value: "assembly_case" },
        { key: "B", text: t`The Kakori conspiracy case, over the train robbery of 1925`, correct: false, misconceptionId: "C11-M6", value: "kakori_case" },
        { key: "C", text: t`The Delhi conspiracy case, over the bomb on Lord Hardinge`, correct: false, misconceptionId: "C11-M2", value: "delhi_hardinge" },
        { key: "D", text: t`The Lahore conspiracy case, over the killing of Saunders`, correct: true, value: "lahore_saunders" },
      ],
      solution: {
        steps: [
          t`For the Assembly bombs, Bhagat Singh got transportation for life.`,
          t`He was sentenced to death in the Lahore conspiracy case, for Saunders's killing in 1928.`,
          t`The Kakori case (1925) was the HRA's, and the Hardinge bomb (1912) came in the first phase.`,
        ],
      },
    },
    {
      id: "C11-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/2017 Apr d7844d5f" },
      stem: t`Which one of the following statements about the Chittagong armoury raid of 1930 is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "chittagong" } },
      options: [
        { key: "A", text: t`Surya Sen led it; it was carried out as a unit of Bhagat Singh's HSRA.`, correct: false, misconceptionId: "C11-M2", value: "hsra_unit" },
        { key: "B", text: t`Surya Sen led it; he had been a schoolteacher and Congress worker in Chittagong.`, correct: true, value: "schoolteacher_congress" },
        { key: "C", text: t`Surya Sen led it; his group kept women out of all its armed actions.`, correct: false, misconceptionId: "C11-M10", value: "women_kept_out" },
        { key: "D", text: t`Surya Sen led it; he was later killed by the police at Alfred Park, Allahabad.`, correct: false, misconceptionId: "C11-M8", value: "alfred_park" },
      ],
      solution: {
        steps: [
          t`Surya Sen, a schoolteacher and Congress worker in Chittagong, led the 1930 raid; his group was his own, not part of the HSRA.`,
          t`Women fought in his group: Pritilata Waddedar led the Pahartali attack in 1932, and Kalpana Dutt was sentenced to transportation for life.`,
          t`Surya Sen was captured in 1933 and hanged in 1934; Azad died at Alfred Park.`,
        ],
      },
    },
  ],
};
