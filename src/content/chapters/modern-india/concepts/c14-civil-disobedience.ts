import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c14: Concept = {
  id: "C14",
  status: "approved",
  hook: {
    prompt: t`In March 1930 Gandhi set out on foot from his ashram at Sabarmati to the sea at Dandi, over 240 miles away, to make a pinch of salt. Why salt?`,
    reveal: t`The British government kept a monopoly on making and selling salt, and taxed it. Rich and poor alike ate salt, so the salt law touched every home: breaking it was a protest anyone could join.`,
  },
  explanation: {
    intuition: [
      t`After Non-Cooperation ended in 1922, the national movement was quieter for some years.`,
      t`In 1927 Britain appointed a commission to plan reforms for India, with no Indian on it.`,
      t`Indians protested, and the Congress raised its goal from self-rule within the Empire to complete independence.`,
      t`In 1930 Gandhi began **civil disobedience**: breaking unjust laws openly and peacefully, starting with the salt law.`,
      t`Talks with Britain followed: a pact with the Viceroy, and conferences in London.`,
      t`The talks failed, the movement was crushed, and it was withdrawn in 1934.`,
    ],
    figure: F.cdmLadder,
    formal: [
      {
        title: "The Simon Commission",
        points: [
          t`In November 1927 Britain appointed a **Statutory Commission** under Sir John Simon; the 1919 Act had promised a review after ten years.`,
          t`It was to report on how the 1919 reforms were working and suggest changes.`,
          t`All its members were British; not one was Indian.`,
          t`The Congress decided to boycott it, and so did many other Indian leaders.`,
          t`It reached India in February 1928 and was met with black flags and the cry 'Simon go back'.`,
          t`At Lahore, police beat a protest led by Lala Lajpat Rai; he died weeks later.`,
        ],
      },
      {
        title: "The Nehru Report",
        points: [
          t`Indian leaders answered by drafting a constitution of their own.`,
          t`A committee of an all-parties conference, headed by **Motilal Nehru**, wrote the **Nehru Report** (1928).`,
          t`It asked for **dominion status**: self-government inside the British Empire, as Canada and Australia had.`,
          t`It proposed joint electorates, with some seats reserved for minorities.`,
          t`A **separate electorate** is one in which only a community's own voters choose its members; a **joint electorate** is shared by all.`,
          t`Jawaharlal Nehru and Subhas Chandra Bose wanted complete independence instead.`,
        ],
      },
      {
        title: "Jinnah's Fourteen Points",
        figure: F.nehruVsJinnah,
        points: [
          t`Muhammad Ali Jinnah of the Muslim League wanted changes to the Nehru Report; they were not accepted.`,
          t`In 1929 he set out his **Fourteen Points**, the League's demands.`,
          t`They included separate electorates for Muslims, which the Nehru Report had rejected.`,
          t`The rift kept many Muslims away from the movement that followed.`,
        ],
      },
      {
        title: "Bardoli, 1928",
        points: [
          t`Bardoli is a taluka (a district subdivision) in Surat district, Gujarat.`,
          t`The Bombay government had raised its land revenue sharply.`,
          t`**Vallabhbhai Patel** led the peasants in refusing to pay the raised revenue.`,
          t`The government seized land and cattle, but the peasants held out.`,
          t`An inquiry later cut the increase, and the peasants won.`,
          t`The women of Bardoli gave Patel the title **Sardar**, meaning leader.`,
        ],
      },
      {
        title: "Lahore, 1929",
        points: [
          t`In December 1928 the Congress gave the government a year to grant dominion status.`,
          t`In October 1929 the Viceroy, Lord Irwin, offered dominion status vaguely, at some unnamed future date; it did not satisfy the Congress.`,
          t`In December 1929 the Congress met at Lahore, with **Jawaharlal Nehru** as president.`,
          t`It adopted **purna swaraj**, complete independence, as the Congress's goal.`,
          t`It declared that 26 January 1930 would be observed as Independence Day.`,
          t`On that day people met, hoisted the national flag, sang patriotic songs and took a pledge.`,
        ],
      },
      {
        title: "Eleven demands and salt",
        points: [
          t`On 31 January 1930 Gandhi wrote to Irwin with **eleven demands**, some for all Indians, some for particular groups.`,
          t`The most stirring was the demand to abolish the salt tax.`,
          t`The government held a monopoly on making and selling salt.`,
          t`Salt was eaten by rich and poor alike, so its tax touched everyone.`,
          t`If the demands were not met by 11 March, Gandhi said, the Congress would begin civil disobedience.`,
          t`Irwin would not negotiate.`,
        ],
      },
      {
        title: "The Dandi march",
        figure: F.dandiMarch,
        points: [
          t`On 12 March 1930 Gandhi left his Sabarmati ashram with 78 trusted volunteers.`,
          t`They walked over 240 miles to Dandi, on the Gujarat coast, in about 24 days.`,
          t`On 6 April he made salt from sea water at Dandi, breaking the salt law.`,
          t`**Civil disobedience** went beyond non-cooperation: people now broke colonial laws, not just withdrew their help.`,
          t`The American magazine Time first mocked the march, then hailed Gandhi as a saint and statesman.`,
        ],
      },
      {
        title: "The movement spreads",
        points: [
          t`In the Madras Presidency, C. Rajagopalachari led a salt march from Trichinopoly to Vedaranyam.`,
          t`In the North-West Frontier, Abdul Ghaffar Khan led the **Khudai Khidmatgars**, 'Servants of God'.`,
          t`After his arrest in April 1930, crowds protested in Peshawar; a platoon of the Garhwal Rifles refused to fire on them.`,
          t`Gandhi was arrested in May 1930; Sarojini Naidu then led volunteers to the Dharasana salt works, where police beat them.`,
          t`Elsewhere people broke forest laws, refused to pay revenue and taxes, and picketed liquor and foreign-cloth shops.`,
          t`The government struck back with mass arrests, beatings and firing.`,
        ],
      },
      {
        title: "Who joined",
        points: [
          t`Women took part in large numbers, one of the movement's most striking features.`,
          t`Kamaladevi Chattopadhyay had persuaded Gandhi not to keep the protests to men.`,
          t`Rich peasants, such as the Patidars of Gujarat and the Jats of UP, were active.`,
          t`Many Indian merchants and industrialists backed the movement, at least at first.`,
          t`Fewer Muslims took part than in 1920–22.`,
          t`B. R. Ambedkar organised the depressed classes in their own association and asked for separate electorates for them.`,
        ],
      },
      {
        title: "A pact with Irwin",
        points: [
          t`The British held the **First Round Table Conference** in London, November 1930 to January 1931; the Congress stayed away.`,
          t`On 5 March 1931 Gandhi and Irwin signed the **Gandhi–Irwin Pact**.`,
          t`Gandhi called off civil disobedience and agreed to attend the Second Round Table Conference.`,
          t`The government agreed to free prisoners not convicted of violence.`,
          t`People near the coast might make salt for their own use.`,
          t`The pact promised no dominion status and no inquiry into police excesses.`,
        ],
      },
      {
        title: "Karachi and London, 1931",
        points: [
          t`In March 1931 the Congress met at Karachi, with **Vallabhbhai Patel** as president, and endorsed the pact.`,
          t`It passed a resolution on **Fundamental Rights and Economic Policy**: civil liberties, adult suffrage, and more.`,
          t`It said the state should own or control key industries and services.`,
          t`The **Second Round Table Conference** met in London from September to December 1931.`,
          t`Gandhi went as the Congress's sole representative; talks broke down over separate electorates for minorities.`,
          t`He came back disappointed, relaunched civil disobedience in January 1932, and was arrested.`,
        ],
      },
      {
        title: "The Communal Award",
        points: [
          t`The **depressed classes** were the castes treated as untouchable; they were later called the Scheduled Castes.`,
          t`In August 1932 the British Prime Minister, Ramsay MacDonald, announced the **Communal Award**.`,
          t`It gave separate electorates to minorities, and to the depressed classes too.`,
          t`Gandhi, in Yerawada jail at Poona, began a fast unto death against separate electorates for the depressed classes.`,
          t`He held that they would split Hindu society and slow the depressed classes' integration.`,
        ],
      },
      {
        title: "The Poona Pact",
        figure: F.poonaPact,
        points: [
          t`In September 1932 Ambedkar accepted Gandhi's position, and the **Poona Pact** was agreed.`,
          t`The depressed classes got seats reserved for them in the provincial and central legislatures.`,
          t`But voters of the general electorate would choose who filled those seats.`,
          t`The **Third Round Table Conference** met in London late in 1932; the Congress again stayed away.`,
          t`Ambedkar attended all three conferences.`,
        ],
      },
      {
        title: "After 1932",
        points: [
          t`Gandhi turned to a campaign against untouchability, calling the depressed classes **Harijans**, 'people of God'.`,
          t`Under heavy repression civil disobedience faded, and the Congress withdrew it in 1934.`,
          t`The Government of India Act 1935 then gave the provinces autonomy.`,
          t`After the 1937 provincial elections the Congress formed ministries in most provinces.`,
          t`Those ministries resigned in October–November 1939, when India was taken into the Second World War without being asked.`,
        ],
      },
    ],
    worked: {
      figure: F.cdmOrder,
      prompt: t`Put these in order, earliest first: (a) the Lahore session adopts purna swaraj; (b) the Simon Commission reaches India; (c) Gandhi writes to Irwin with eleven demands; (d) the Nehru Report is drawn up.`,
      steps: [
        t`(b) The Simon Commission reached India in February 1928, and was boycotted.`,
        t`(d) The Nehru Report, Indian leaders' reply, was drawn up later in 1928.`,
        t`(a) When dominion status did not come within a year, the Lahore session of December 1929 adopted purna swaraj.`,
        t`(c) On 31 January 1930 Gandhi sent Irwin his eleven demands; the Dandi march followed in March.`,
      ],
      answer: t`(b), (d), (a), (c).`,
    },
    visualSpec: t`A timeline from 1927 to 1934: tapping each event (the Simon Commission, Bardoli, Lahore, Dandi, the pact, the conferences, the Award and the Poona Pact) shows its date, its leaders and what it changed.`,
  },
  misconceptions: [
    {
      id: "C14-M1",
      mistake: "Mixes up the Nehru Report with the Lahore session: thinks it asked for complete independence, or that Motilal Nehru presided at Lahore.",
      remediation: "The Nehru Report (1928), from a committee headed by Motilal Nehru, asked for dominion status. Complete independence, purna swaraj, was adopted at Lahore in 1929, with Jawaharlal Nehru presiding.",
      fallback: { kind: "none" },
    },
    {
      id: "C14-M2",
      mistake: "Thinks the salt tax burdened only the people who made salt, missing why Gandhi chose it.",
      remediation: "The government held a monopoly on salt and taxed it. Rich and poor alike ate salt, so the tax touched every Indian: that is why salt could unite everyone.",
      fallback: { kind: "none" },
    },
    {
      id: "C14-M3",
      mistake: "Misreads the Simon Commission: thinks it had Indian members, or ties later British decisions such as the Communal Award to it.",
      remediation: "The Simon Commission, appointed in November 1927, was all British, which is why it was boycotted. The Communal Award came much later, in August 1932, from Prime Minister Ramsay MacDonald.",
      fallback: { kind: "none" },
    },
    {
      id: "C14-M4",
      mistake: "Credits Gandhi with every campaign of these years, including those others led.",
      remediation: "Vallabhbhai Patel led Bardoli (1928). Rajagopalachari led Vedaranyam; after Gandhi's arrest in May 1930 Sarojini Naidu led Dharasana; Abdul Ghaffar Khan led the Frontier.",
      fallback: { kind: "none" },
    },
    {
      id: "C14-M5",
      mistake: "Mixes up the Lahore session (1929) with the Karachi session (1931).",
      remediation: "Lahore, December 1929: Jawaharlal Nehru presided, and purna swaraj became the goal. Karachi, March 1931: Vallabhbhai Patel presided; it endorsed the Gandhi–Irwin Pact and passed the Fundamental Rights resolution.",
      fallback: { kind: "none" },
    },
    {
      id: "C14-M6",
      mistake: "Mixes up the Lahore session of 1929 with the sessions of 1920 that adopted non-cooperation.",
      remediation: "Non-cooperation was adopted in 1920: at Calcutta, with Lala Lajpat Rai presiding, and confirmed at Nagpur. Lahore, in 1929, adopted purna swaraj.",
      fallback: { kind: "concept", id: "C13" },
    },
    {
      id: "C14-M7",
      mistake: "Mixes up who led the salt satyagraha where.",
      remediation: "C. Rajagopalachari led the march to Vedaranyam, Sarojini Naidu led the Dharasana raid, and Abdul Ghaffar Khan's Khudai Khidmatgars rose in the North-West Frontier.",
      fallback: { kind: "none" },
    },
    {
      id: "C14-M8",
      mistake: "Thinks the Gandhi–Irwin Pact won the Congress's big demands and ended civil disobedience for good, as the movement's last event.",
      remediation: "The pact (March 1931) freed non-violent prisoners and let coastal people make salt; it promised no dominion status. It only paused the movement, which resumed in 1932.",
      fallback: { kind: "none" },
    },
    {
      id: "C14-M9",
      mistake: "Thinks the Congress took part in all three Round Table Conferences.",
      remediation: "The Congress stayed away from the first (1930–31) and the third (1932). Only at the second (1931) was it present, with Gandhi as its sole representative.",
      fallback: { kind: "none" },
    },
    {
      id: "C14-M10",
      mistake: "Reverses the Communal Award and the Poona Pact: what each gave, or which came first.",
      remediation: "The Communal Award (August 1932) gave the depressed classes separate electorates. Gandhi fasted against that; the Poona Pact (September 1932) replaced them with reserved seats in the general electorate.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C14-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/practice 739efe39" },
      stem: t`Arrange the following events in chronological order, earliest first: (1) Gandhi's Dandi march; (2) the Poona Pact; (3) the Communal Award; (4) the Gandhi–Irwin Pact.`,
      verify: { kind: "value", inputs: {  }, params: { q: "order" } },
      options: [
        { key: "A", text: t`3, 1, 4, 2`, correct: false, misconceptionId: "C14-M3", value: "order_3142" },
        { key: "B", text: t`1, 4, 3, 2`, correct: true, value: "order_1432" },
        { key: "C", text: t`1, 4, 2, 3`, correct: false, misconceptionId: "C14-M10", value: "order_1423" },
        { key: "D", text: t`1, 3, 2, 4`, correct: false, misconceptionId: "C14-M8", value: "order_1324" },
      ],
      solution: {
        steps: [
          t`The Dandi march began in March 1930, and the Gandhi–Irwin Pact was signed in March 1931.`,
          t`The Communal Award was announced in August 1932.`,
          t`The Poona Pact followed in September 1932, to replace the Award's separate electorates for the depressed classes.`,
          t`So the order is 1, 4, 3, 2.`,
        ],
      },
    },
    {
      id: "C14-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/2017 Apr 2efb2514" },
      stem: t`Consider the following statements: (1) In 1928 Vallabhbhai Patel led the peasants of Bardoli, in Gujarat, in refusing to pay a raised land revenue. (2) The Nehru Report (1928) asked for purna swaraj, complete independence, for India. (3) The Simon Commission had no Indian member, and the Congress boycotted it. Which of the statements given above is/are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "three" } },
      options: [
        { key: "A", text: t`1, 2 and 3`, correct: false, misconceptionId: "C14-M1", value: "all_three" },
        { key: "B", text: t`2 and 3 only`, correct: false, misconceptionId: "C14-M4", value: "two_and_three" },
        { key: "C", text: t`1 and 3 only`, correct: true, value: "one_and_three" },
        { key: "D", text: t`1 and 2 only`, correct: false, misconceptionId: "C14-M3", value: "one_and_two" },
      ],
      solution: {
        steps: [
          t`Statement 1 is correct: Vallabhbhai Patel led Bardoli, and earned the title Sardar there.`,
          t`Statement 2 is wrong: the Nehru Report asked for dominion status; purna swaraj came at Lahore in 1929.`,
          t`Statement 3 is correct: the Commission was all British, so the Congress boycotted it.`,
        ],
      },
    },
    {
      id: "C14-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/2026 Sep 230d2b36" },
      stem: t`Which one of the following statements about the Lahore session of the Congress, in December 1929, is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "lahore" } },
      options: [
        { key: "A", text: t`Jawaharlal Nehru presided, and it adopted purna swaraj as the Congress's goal.`, correct: true, value: "nehru_purna_swaraj" },
        { key: "B", text: t`Vallabhbhai Patel presided, and it passed a resolution on Fundamental Rights.`, correct: false, misconceptionId: "C14-M5", value: "patel_fundamental_rights" },
        { key: "C", text: t`Motilal Nehru presided, and it accepted the Nehru Report's dominion status.`, correct: false, misconceptionId: "C14-M1", value: "motilal_dominion" },
        { key: "D", text: t`Lala Lajpat Rai presided, and it adopted the programme of non-cooperation.`, correct: false, misconceptionId: "C14-M6", value: "lajpat_non_cooperation" },
      ],
      solution: {
        steps: [
          t`At Lahore, in December 1929, Jawaharlal Nehru presided, and purna swaraj became the goal.`,
          t`Motilal Nehru presided at Calcutta in 1928, which accepted the Nehru Report.`,
          t`Patel presided at Karachi in 1931 (Fundamental Rights); Lajpat Rai at Calcutta in 1920 (non-cooperation).`,
        ],
      },
    },
    {
      id: "C14-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/2024 Sep 5b04984d" },
      stem: t`Which one of the following statements about the salt satyagraha of 1930 is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "salt" } },
      options: [
        { key: "A", text: t`On the Tamil coast, Sarojini Naidu led a salt march from Trichinopoly to Vedaranyam.`, correct: false, misconceptionId: "C14-M7", value: "naidu_vedaranyam" },
        { key: "B", text: t`At Dharasana, Gandhi himself led the volunteers' raid on the government salt works.`, correct: false, misconceptionId: "C14-M4", value: "gandhi_dharasana" },
        { key: "C", text: t`Gandhi chose salt because its tax fell only on the salt makers of the coast.`, correct: false, misconceptionId: "C14-M2", value: "tax_on_makers_only" },
        { key: "D", text: t`In the North-West Frontier, Abdul Ghaffar Khan's Khudai Khidmatgars joined it.`, correct: true, value: "khudai_khidmatgars" },
      ],
      solution: {
        steps: [
          t`Abdul Ghaffar Khan's Khudai Khidmatgars joined the movement in the North-West Frontier.`,
          t`Rajagopalachari, not Sarojini Naidu, led the march to Vedaranyam; she led the Dharasana raid after Gandhi's arrest.`,
          t`Salt was chosen because everyone, rich or poor, paid its tax.`,
        ],
      },
    },
    {
      id: "C14-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/practice 4f3578a1" },
      stem: t`Which one of the following statements about the Gandhi–Irwin Pact of 5 March 1931 is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "pact" } },
      options: [
        { key: "A", text: t`The British promised dominion status, and the Congress ended civil disobedience for good.`, correct: false, misconceptionId: "C14-M8", value: "dominion_promised" },
        { key: "B", text: t`The Congress agreed to send its delegates to all three Round Table Conferences in London.`, correct: false, misconceptionId: "C14-M9", value: "all_three_rtcs" },
        { key: "C", text: t`The Congress session at Karachi rejected it and adopted purna swaraj as its goal instead.`, correct: false, misconceptionId: "C14-M5", value: "karachi_rejected" },
        { key: "D", text: t`Gandhi agreed to go to the Second Round Table Conference; non-violent prisoners were freed.`, correct: true, value: "second_rtc_prisoners" },
      ],
      solution: {
        steps: [
          t`Under the pact, Gandhi called off civil disobedience and agreed to attend the Second Round Table Conference.`,
          t`The government freed prisoners not convicted of violence; it promised no dominion status.`,
          t`The Karachi session endorsed the pact, and the Congress stayed away from the first and third conferences.`,
        ],
      },
    },
    {
      id: "C14-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about civil disobedience after the Second Round Table Conference (1931) is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "after" } },
      options: [
        { key: "A", text: t`Gandhi fasted in Yerawada jail against the reserved seats of the Poona Pact.`, correct: false, misconceptionId: "C14-M10", value: "fast_against_poona" },
        { key: "B", text: t`The Congress attended the Third Round Table Conference in 1932 to end it.`, correct: false, misconceptionId: "C14-M9", value: "congress_at_third_rtc" },
        { key: "C", text: t`Gandhi relaunched it in 1932, and it was withdrawn in 1934.`, correct: true, value: "relaunched_withdrawn_1934" },
        { key: "D", text: t`It never resumed, because the Gandhi–Irwin Pact had ended it for good.`, correct: false, misconceptionId: "C14-M8", value: "never_resumed" },
      ],
      solution: {
        steps: [
          t`Gandhi came back from London disappointed and relaunched civil disobedience in January 1932.`,
          t`His Yerawada fast was against the Communal Award's separate electorates; the Poona Pact ended it.`,
          t`The Congress stayed away from the Third Round Table Conference; it withdrew the movement in 1934.`,
        ],
      },
    },
  ],
};
