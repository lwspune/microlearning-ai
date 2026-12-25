import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c10: Concept = {
  id: "C10",
  status: "approved",
  hook: {
    prompt: t`On 16 October 1905 crowds in Calcutta tied rakhis on one another's wrists, Hindus and Muslims alike, and many homes lit no cooking fires. Why mark one day with both threads and mourning?`,
    reveal: t`That day the partition of Bengal came into effect. People mourned the division of their province, and the rakhis, an idea of Rabindranath Tagore's, said that Bengalis on both sides of the new line were still one people.`,
  },
  explanation: {
    intuition: [
      t`In 1905 the Viceroy, Lord Curzon, cut the huge province of Bengal into two.`,
      t`Bengalis saw it as a blow aimed at them, and protest spread far beyond Bengal.`,
      t`**Swadeshi** means 'of one's own country': people vowed to use Indian goods only.`,
      t`**Boycott** means refusing to buy or use something; here, British cloth and goods.`,
      t`Bolder leaders, the **Extremists**, now challenged the cautious Moderates for the lead.`,
      t`The Congress split in 1907, came together again in 1916, and demanded self-rule.`,
    ],
    figure: F.swadeshiLadder,
    formal: [
      {
        title: "Curzon divides Bengal",
        figure: F.bengalPartition,
        points: [
          t`Bengal then also took in Bihar and parts of Orissa, with a population of nearly eight crore.`,
          t`Lord Curzon, Viceroy from 1899 to 1905, announced its partition in July 1905.`,
          t`The partition came into effect on 16 October 1905.`,
          t`Eastern Bengal was joined to Assam to form a new province, with Dacca as its capital.`,
          t`Western Bengal kept Bihar and Orissa, so Bengali speakers became a minority there.`,
        ],
      },
      {
        title: "Why Bengal was divided",
        points: [
          t`The government's stated reason was **administrative convenience**: the province was too big to govern well.`,
          t`Nationalists did not believe it; NCERT suggests the main aims were to curb Bengali politicians and split Bengalis.`,
          t`The new eastern province had a Muslim majority, the western part a Hindu majority.`,
          t`So nationalists saw a plan to divide Bengalis by religion and weaken the national movement.`,
          t`In 1904 the Home Secretary, H. H. Risley, wrote: 'Bengal united is a power; Bengal divided will pull several different ways.'`,
        ],
      },
      {
        title: "Swadeshi and boycott",
        points: [
          t`16 October 1905 was kept as a day of mourning; people fasted and bathed in the Ganga.`,
          t`Tagore wrote songs such as 'Amar Sonar Bangla' and led processions tying rakhis as a sign of unity.`,
          t`People boycotted British cloth, salt and sugar; foreign cloth was burnt in public bonfires.`,
          t`Students and women joined in, picketing shops that sold foreign goods.`,
          t`Leaders set up swadeshi mills, banks, soap and match factories, and stores.`,
          t`The movement spread to Maharashtra, Punjab, Madras and other regions.`,
        ],
      },
      {
        title: "National schools and colleges",
        points: [
          t`Swadeshi leaders wanted schools free of government control, teaching in Indian languages.`,
          t`A National Council of Education was set up in 1906.`,
          t`The National College in Calcutta opened with Aurobindo Ghosh as its principal.`,
          t`National schools and colleges also opened in other parts of Bengal and beyond.`,
        ],
      },
      {
        title: "Who the Extremists were",
        points: [
          t`The Extremists, also called Radicals, wanted mass action instead of petitions; their goal was swaraj, self-rule.`,
          t`Bal Gangadhar Tilak led them in Maharashtra; his slogan: 'Swaraj is my birthright and I shall have it.'`,
          t`Tilak ran two papers, **Kesari** in Marathi and **Mahratta** in English, and made the Ganapati and Shivaji festivals nationalist gatherings.`,
          t`Lala Lajpat Rai led in Punjab, and Bipin Chandra Pal in Bengal; together they were called Lal-Bal-Pal.`,
          t`Aurobindo Ghosh of Bengal was a leading Extremist writer, and principal of the National College.`,
          t`They stressed self-reliance and worked openly, by boycott, swadeshi and passive resistance.`,
        ],
      },
      {
        title: "Extremists and revolutionaries",
        figure: F.extremistsVsRevolutionaries,
        points: [
          t`Some young men, angry at the repression, turned to secret societies and bombs.`,
          t`Bengal's Anushilan Samiti was one such society; the next concept, The Revolutionaries, tells their story.`,
          t`As a group, the Extremists were Congress leaders whose method was open mass agitation, not secret action.`,
          t`Do not mix them up: Lal-Bal-Pal were Extremists, not revolutionaries.`,
        ],
      },
      {
        title: "Calcutta 1906 and the Muslim League",
        figure: F.events1906,
        points: [
          t`At its Calcutta session of 1906 the Congress, under Dadabhai Naoroji, declared **swaraj** its goal.`,
          t`Here swaraj meant self-government like Britain's self-governing colonies, not yet complete independence.`,
          t`The session also backed swadeshi, boycott and national education.`,
          t`In October 1906 a Muslim deputation led by the Aga Khan met the Viceroy, Lord Minto, at Simla.`,
          t`It asked for **separate electorates**: seats filled only by Muslim voters.`,
          t`In December 1906 the All-India Muslim League was founded at Dacca.`,
        ],
      },
      {
        title: "The split at Surat, 1907",
        figure: F.suratSplit,
        points: [
          t`Moderates and Extremists quarrelled over the methods and the pace of the struggle.`,
          t`At the Surat session of 1907 they clashed over the president; the Moderates had chosen Rash Behari Ghosh.`,
          t`The session broke up in disorder, and the Congress split.`,
          t`The Moderates kept control of the Congress; the Extremists stayed outside it until 1916.`,
          t`The government's Morley–Minto reforms of 1909 tried to win over the Moderates; separate electorates came with them.`,
        ],
      },
      {
        title: "Repression and the annulment",
        figure: F.repressionLadder,
        points: [
          t`The government banned meetings, gagged the press and jailed or deported leaders.`,
          t`Lajpat Rai was deported to Mandalay in Burma in 1907.`,
          t`In 1908 Tilak was tried for sedition and jailed at Mandalay until 1914.`,
          t`Pal went to England in 1908 and Aurobindo left politics in 1910; the movement faded after 1908.`,
          t`In 1911, at the Delhi Durbar, King George V announced that the partition was annulled.`,
          t`The same Durbar announced that the capital would move from Calcutta to Delhi; Lord Hardinge was Viceroy.`,
        ],
      },
      {
        title: "Lucknow, 1916",
        figure: F.lucknowPact,
        points: [
          t`In December 1916 the Congress and the Muslim League both met at Lucknow.`,
          t`At this session the Moderates and the Extremists came together again in the Congress.`,
          t`In the **Lucknow Pact** the Congress accepted separate electorates for Muslims.`,
          t`In return the League joined the Congress in demanding self-government for India.`,
          t`Annie Besant and Tilak worked for the reunion; Tilak and Muhammad Ali Jinnah were the chief makers of the Pact.`,
        ],
      },
      {
        title: "The Home Rule Leagues",
        points: [
          t`**Home Rule** meant self-government for India within the British Empire.`,
          t`Tilak set up his Home Rule League in April 1916, at Belgaum.`,
          t`Annie Besant, of the Theosophical Society, set up a separate league in September 1916.`,
          t`Tilak's league worked in Maharashtra (outside Bombay city), Karnataka, the Central Provinces and Berar.`,
          t`Besant's league covered the rest of India, and the two worked side by side.`,
        ],
      },
    ],
    worked: {
      figure: F.swadeshiOrder,
      prompt: t`Put these in order, earliest first: (a) the annulment of the partition at the Delhi Durbar; (b) the split of the Congress at Surat; (c) the founding of the Home Rule Leagues; (d) the founding of the Muslim League at Dacca.`,
      steps: [
        t`(d) The Muslim League was founded at Dacca in December 1906.`,
        t`(b) The Congress split at Surat in 1907.`,
        t`(a) George V announced the annulment at the Delhi Durbar in 1911.`,
        t`(c) Tilak and Besant set up their Home Rule Leagues in 1916.`,
      ],
      answer: t`(d), (b), (a), (c).`,
    },
    visualSpec: t`A map of Bengal in 1905: a slider draws Curzon's line, shading the new eastern province with Assam and Dacca, then rubs it out at 1911 while the capital marker moves from Calcutta to Delhi.`,
  },
  misconceptions: [
    {
      id: "C10-M1",
      mistake: "Mixes up the Moderates and the Extremists: gives Gokhale's work to Tilak, puts Gokhale among the Extremists, or Lal-Bal-Pal among the Moderates.",
      remediation: "Gokhale, Pherozeshah Mehta and Surendranath Banerjea were Moderates; Gokhale founded the Servants of India Society. Tilak, Lajpat Rai, Bipin Chandra Pal and Aurobindo Ghosh were Extremists.",
      fallback: { kind: "concept", id: "C09" },
    },
    {
      id: "C10-M2",
      mistake: "Mixes up the partition and its end: credits the partition to Hardinge, under whom it was annulled, or thinks the 1909 reforms undid it.",
      remediation: "Curzon partitioned Bengal in 1905. It stood until 1911, when George V announced its annulment at the Delhi Durbar, with Lord Hardinge as Viceroy. The 1909 reforms did not touch it.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M3",
      mistake: "Credits the partition to Lord Minto, the Viceroy linked with the Simla deputation and the 1909 reforms.",
      remediation: "Lord Curzon partitioned Bengal; it took effect on 16 October 1905. Minto became Viceroy only in November 1905; he met the Simla deputation in 1906.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M4",
      mistake: "Places the Swadeshi movement in the Gandhian era: dates the partition to Chelmsford's time, thinks Gandhi led it, or that its leaders were his followers.",
      remediation: "The Swadeshi movement began in 1905 under Curzon, led by the Extremists, while Gandhi was still in South Africa. Gandhi returned in 1915 and led his first movements from 1917.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M5",
      mistake: "Confuses the founding of the Muslim League with the Lucknow Pact: puts its founding at Lucknow in 1916.",
      remediation: "The All-India Muslim League was founded at Dacca in December 1906. At Lucknow in 1916 it made a pact with the Congress.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M6",
      mistake: "Swaps Surat and Lucknow: thinks the Moderates and Extremists came together at Surat, or that their split was never healed before Gandhi.",
      remediation: "The Congress split at Surat in 1907, and the Moderates kept control of it. The two sides came together again at the Lucknow session of 1916.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M7",
      mistake: "Takes the Extremists for revolutionaries who ran secret societies and planned bomb attacks.",
      remediation: "The Extremists were Congress leaders who led open mass agitation: boycott, swadeshi and passive resistance. Secret societies such as the Anushilan Samiti were the work of revolutionaries.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M8",
      mistake: "Reverses the Lucknow Pact: thinks the Congress rejected separate electorates there.",
      remediation: "In the Lucknow Pact of 1916 the Congress accepted separate electorates for Muslims, and the League joined the Congress in demanding self-government.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M9",
      mistake: "Thinks there was one Home Rule League, run jointly by Tilak and Annie Besant.",
      remediation: "There were two leagues: Tilak set up his in April 1916 at Belgaum, and Annie Besant hers in September 1916. They divided India between them and worked side by side.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M10",
      mistake: "Thinks the government openly gave dividing Hindus and Muslims as its reason for the partition.",
      remediation: "The government's stated reason was administrative convenience: Bengal was too large to govern well. It was nationalists who saw a plan to split Bengalis by religion and weaken them.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C10-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/practice 2e80f274" },
      stem: t`The partition of Bengal, which set off the Swadeshi movement, was carried out while which of the following was Viceroy of India?`,
      verify: { kind: "value", inputs: {  }, params: { q: "viceroy" } },
      options: [
        { key: "A", text: t`Lord Minto`, correct: false, misconceptionId: "C10-M3", value: "minto" },
        { key: "B", text: t`Lord Hardinge`, correct: false, misconceptionId: "C10-M2", value: "hardinge" },
        { key: "C", text: t`Lord Chelmsford`, correct: false, misconceptionId: "C10-M4", value: "chelmsford" },
        { key: "D", text: t`Lord Curzon`, correct: true, value: "curzon" },
      ],
      solution: {
        steps: [
          t`Lord Curzon was Viceroy when Bengal was partitioned in 1905.`,
          t`Lord Minto came only in November 1905, after the partition took effect.`,
          t`The partition was annulled in 1911 under Lord Hardinge; Lord Chelmsford came later, in 1916.`,
        ],
      },
    },
    {
      id: "C10-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/2018 Sep d9d6a713" },
      stem: t`Which one of the following statements about Bipin Chandra Pal is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "pal" } },
      options: [
        { key: "A", text: t`He was an Extremist, one of the Congress leaders who led the Swadeshi movement.`, correct: true, value: "pal_extremist" },
        { key: "B", text: t`He was a Moderate, one of the Congress leaders who worked with Gokhale.`, correct: false, misconceptionId: "C10-M1", value: "pal_moderate" },
        { key: "C", text: t`He was a revolutionary, the head of the Anushilan Samiti, a secret society.`, correct: false, misconceptionId: "C10-M7", value: "pal_secret_society" },
        { key: "D", text: t`He was a Gandhian, the leader of the Non-Cooperation movement in Bengal.`, correct: false, misconceptionId: "C10-M4", value: "pal_gandhi_lieutenant" },
      ],
      solution: {
        steps: [
          t`Bipin Chandra Pal was an Extremist, the 'Pal' of Lal-Bal-Pal, with Lajpat Rai and Tilak.`,
          t`The Moderates were leaders such as Gokhale and Pherozeshah Mehta.`,
          t`Pal led open agitation, not a secret society, and he did not join Gandhi's Non-Cooperation movement.`,
        ],
      },
    },
    {
      id: "C10-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/2025 Sep de430711" },
      stem: t`Consider the following statements about the year 1916: (1) Bal Gangadhar Tilak and Annie Besant set up two separate Home Rule Leagues. (2) At Lucknow the Congress, in a pact with the Muslim League, accepted separate electorates for Muslims. (3) At the Lucknow session the Moderates and the Extremists came together again in the Congress. Which of the statements given above are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "lucknow" } },
      options: [
        { key: "A", text: t`2 and 3 only`, correct: false, misconceptionId: "C10-M9", value: "two_and_three" },
        { key: "B", text: t`1, 2 and 3`, correct: true, value: "all_three" },
        { key: "C", text: t`1 and 2 only`, correct: false, misconceptionId: "C10-M6", value: "one_and_two" },
        { key: "D", text: t`1 and 3 only`, correct: false, misconceptionId: "C10-M8", value: "one_and_three" },
      ],
      solution: {
        steps: [
          t`Statement 1 is correct: Tilak set up his league in April 1916, Besant hers in September 1916.`,
          t`Statement 2 is correct: in the Lucknow Pact the Congress accepted separate electorates for Muslims.`,
          t`Statement 3 is correct: the Moderates and Extremists, apart since Surat in 1907, came together again at Lucknow.`,
        ],
      },
    },
    {
      id: "C10-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/practice e8dae44d" },
      stem: t`Which one of the following pairs of a Congress session and what it is remembered for is correctly matched?`,
      verify: { kind: "value", inputs: {  }, params: { q: "sessions" } },
      options: [
        { key: "A", text: t`Lucknow, 1916: separate electorates rejected`, correct: false, misconceptionId: "C10-M8", value: "lucknow_rejects_separate" },
        { key: "B", text: t`Surat, 1907: Moderates and Extremists reunited`, correct: false, misconceptionId: "C10-M6", value: "surat_reunion" },
        { key: "C", text: t`Calcutta, 1906: swaraj declared the Congress's goal`, correct: true, value: "calcutta_swaraj" },
        { key: "D", text: t`Lucknow, 1916: the Muslim League founded`, correct: false, misconceptionId: "C10-M5", value: "lucknow_league_founded" },
      ],
      solution: {
        steps: [
          t`At Calcutta in 1906, under Dadabhai Naoroji, the Congress declared swaraj its goal.`,
          t`The Muslim League was founded at Dacca in 1906; at Lucknow in 1916 it made a pact with the Congress.`,
          t`In that pact the Congress accepted separate electorates; Surat, 1907, was the split, not a reunion.`,
        ],
      },
    },
    {
      id: "C10-Q5",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about the partition of Bengal is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "partition" } },
      options: [
        { key: "A", text: t`Curzon's government openly gave splitting Hindus from Muslims as its reason.`, correct: false, misconceptionId: "C10-M10", value: "openly_religious_aim" },
        { key: "B", text: t`It was undone in 1909 by the Indian Councils Act, the Morley–Minto reforms.`, correct: false, misconceptionId: "C10-M2", value: "undone_1909" },
        { key: "C", text: t`Mahatma Gandhi led the first protests against it in Calcutta.`, correct: false, misconceptionId: "C10-M4", value: "gandhi_led_protest" },
        { key: "D", text: t`It took effect on 16 October 1905, a day Bengal kept as a day of mourning.`, correct: true, value: "effect_16_october" },
      ],
      solution: {
        steps: [
          t`The partition took effect on 16 October 1905, and Bengal kept the day as a day of mourning.`,
          t`The government's stated reason was administrative convenience; the religious motive was the nationalists' charge.`,
          t`It was annulled in 1911, not in 1909, and Gandhi was then in South Africa.`,
        ],
      },
    },
    {
      id: "C10-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following is correctly associated with Bal Gangadhar Tilak?`,
      verify: { kind: "value", inputs: {  }, params: { q: "tilak" } },
      options: [
        { key: "A", text: t`Founding the Servants of India Society in 1905`, correct: false, misconceptionId: "C10-M1", value: "servants_of_india" },
        { key: "B", text: t`Turning the Ganapati and Shivaji festivals into nationalist gatherings`, correct: true, value: "festivals" },
        { key: "C", text: t`Running a single Home Rule League jointly with Annie Besant`, correct: false, misconceptionId: "C10-M9", value: "one_joint_league" },
        { key: "D", text: t`Heading the Anushilan Samiti, a secret society in Bengal`, correct: false, misconceptionId: "C10-M7", value: "anushilan" },
      ],
      solution: {
        steps: [
          t`Tilak turned the Ganapati and Shivaji festivals into gatherings that spread national feeling in Maharashtra.`,
          t`Gokhale, a Moderate, founded the Servants of India Society in 1905.`,
          t`Tilak and Besant ran two separate Home Rule Leagues; the Anushilan Samiti was a revolutionary society.`,
        ],
      },
    },
  ],
};
