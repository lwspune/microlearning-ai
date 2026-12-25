import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c15: Concept = {
  id: "C15",
  status: "approved",
  hook: {
    prompt: t`Before dawn on 9 August 1942 the police arrested Gandhi and the Congress leaders in Bombay. That morning a young woman hoisted the Congress flag at a Bombay maidan as the police fired tear gas. Who was she, and how could a movement go on without its leaders?`,
    reveal: t`She was Aruna Asaf Ali, at the Gowalia Tank Maidan, where the Congress had met the day before. With the leaders in jail, students, workers, peasants and underground leaders carried the Quit India movement on by themselves.`,
  },
  explanation: {
    intuition: [
      t`In 1939 Britain took India into the Second World War without asking any Indian leader.`,
      t`The Congress wanted freedom first, and Britain's offers of 1940 and 1942 did not satisfy it.`,
      t`In August 1942 the Congress told the British to quit India, and its leaders were jailed at once.`,
      t`People rose across India anyway, and in some places they ran their own governments for a while.`,
      t`Abroad, Subhas Chandra Bose led an Indian National Army, raised largely from prisoners of war, against the British.`,
      t`After the war, trials of its officers and a revolt in the navy helped show that British rule was near its end.`,
    ],
    figure: F.quitIndiaLadder,
    formal: [
      {
        title: "War comes to India, 1939",
        points: [
          t`The Second World War began in September 1939.`,
          t`The Viceroy, Lord Linlithgow, declared India at war without consulting Indian leaders.`,
          t`In protest, the Congress ministries in the provinces, in office since 1937, resigned in October and November 1939.`,
          t`The Muslim League marked 22 December 1939 as a **Day of Deliverance** from Congress rule.`,
          t`In March 1940, at Lahore, the League demanded a measure of autonomy for the Muslim-majority areas.`,
          t`This **Lahore resolution** is often called the Pakistan resolution, though it did not use that name.`,
        ],
      },
      {
        title: "The August Offer, 1940",
        points: [
          t`**Dominion status** means self-government inside the British Commonwealth, as Canada and Australia had.`,
          t`In August 1940 Linlithgow offered dominion status as Britain's goal for India, with no date fixed.`,
          t`He offered more Indians on his **Executive Council**, the Viceroy's cabinet, and a war advisory council.`,
          t`An Indian body would frame a constitution after the war; no plan rejected by the minorities would be imposed.`,
          t`The Congress rejected the offer.`,
        ],
      },
      {
        title: "Individual satyagraha, 1940",
        points: [
          t`Gandhi did not want a mass movement that would hamper Britain's war effort.`,
          t`Instead, from October 1940, chosen individuals, **satyagrahis**, offered satyagraha one by one.`,
          t`Each made a speech against India's part in the war and courted arrest.`,
          t`Vinoba Bhave was the first satyagrahi and Jawaharlal Nehru the second.`,
          t`Thousands of Congress members were jailed over the next year.`,
        ],
      },
      {
        title: "The Cripps Mission, 1942",
        points: [
          t`Japan advanced fast in Asia: Singapore fell in February 1942, and Rangoon in March.`,
          t`In March 1942 Britain sent Sir Stafford Cripps, a member of its war cabinet, to win Indian support.`,
          t`He offered dominion status after the war, and a body elected by the provincial assemblies to frame a constitution.`,
          t`Any province could stay out of the new Union; defence stayed in British hands during the war.`,
          t`NCERT says the talks broke down when the Congress asked for an Indian Defence Member on the Viceroy's council.`,
          t`Gandhi is often quoted as calling the offer a 'post-dated cheque'.`,
        ],
      },
      {
        title: "The Quit India resolution",
        points: [
          t`After the Cripps Mission failed, Gandhi called for the British to quit India at once.`,
          t`The All-India Congress Committee met at the Gowalia Tank Maidan in Bombay.`,
          t`On 8 August 1942 it passed the **Quit India resolution**: British rule must end immediately.`,
          t`It called for a mass struggle on non-violent lines under Gandhi's lead.`,
          t`Gandhi told the people: 'Do or Die' (karo ya maro).`,
          t`The movement is also called the August Revolution, or August Kranti.`,
        ],
      },
      {
        title: "A movement without its leaders",
        points: [
          t`Early on 9 August 1942 Gandhi and the Congress leaders were arrested; Gandhi was held at the Aga Khan Palace, Pune.`,
          t`Students, workers and peasants went on strike and attacked railways, telegraph lines and police stations.`,
          t`Underground leaders such as Jayaprakash Narayan and Ram Manohar Lohia kept the movement going.`,
          t`Usha Mehta ran the secret Congress Radio from Bombay.`,
          t`Women stood in front: Kanaklata Barua was shot at Gohpur, Assam, and Matangini Hazra at Tamluk, Bengal.`,
        ],
      },
      {
        title: "Parallel governments",
        figure: F.parallelGovernments,
        points: [
          t`A **parallel government** is one that people set up in place of British rule in an area.`,
          t`At Ballia, in eastern UP, Chittu Pandey led one for a short while in August 1942.`,
          t`At Tamluk, in Midnapore district of Bengal, the **Jatiya Sarkar** lasted from 1942 to 1944.`,
          t`At Satara, in Maharashtra, the **Prati Sarkar** lasted the longest, into 1945.`,
          t`NCERT names Satara in the west and Medinipur in the east among these areas.`,
        ],
      },
      {
        title: "Repression and who stood aside",
        points: [
          t`The British put the movement down by force; it took them more than a year.`,
          t`NCERT Class 8 says over 90,000 people were arrested and about 1,000 killed in police firing.`,
          t`The Muslim League and the Hindu Mahasabha did not join the movement.`,
          t`The Communist Party backed the war after Germany attacked the Soviet Union in 1941, and stayed out too.`,
          t`In jail, Gandhi fasted for 21 days in February 1943; Kasturba Gandhi died in detention in 1944.`,
          t`Gandhi was released in May 1944 because of his poor health.`,
        ],
      },
      {
        title: "Talks and the Wavell Plan",
        figure: F.wavellCouncil,
        points: [
          t`In 1944 C. Rajagopalachari proposed a formula for Congress–League agreement; Gandhi and Jinnah talked in Bombay, without result.`,
          t`In June 1945 the Viceroy, Lord Wavell, made a new offer, the **Wavell Plan**.`,
          t`All members of the Executive Council would be Indians, except the Viceroy and the Commander-in-Chief.`,
          t`Caste Hindus and Muslims would have equal numbers on the council.`,
          t`A conference at Simla, in June and July 1945, met to settle the names.`,
          t`It broke down when Jinnah insisted that the League alone should name every Muslim member.`,
        ],
      },
      {
        title: "Subhas Chandra Bose",
        figure: F.boseLadder,
        points: [
          t`Bose was elected Congress president at Haripura in 1938 and again at Tripuri in 1939.`,
          t`In 1939 he defeated Pattabhi Sitaramayya, the candidate Gandhi backed, but soon resigned after differences with Gandhi's followers.`,
          t`In May 1939 he formed the **Forward Bloc**, a group within the Congress.`,
          t`In January 1941 he escaped from house arrest in Calcutta and reached Germany through Afghanistan.`,
          t`In Berlin he set up the Free India Centre and broadcast to India over **Azad Hind Radio**.`,
          t`He also raised an Indian Legion from Indian prisoners in Germany; it was separate from the INA in Southeast Asia.`,
        ],
      },
      {
        title: "The Indian National Army",
        figure: F.inaChain,
        points: [
          t`Rash Behari Bose, a revolutionary living in Japan, led the **Indian Independence League** of Indians in East Asia.`,
          t`In 1942 Mohan Singh, a captured officer, formed the first **Indian National Army** (INA) from Indian prisoners of war.`,
          t`Subhas Bose reached Southeast Asia in 1943 by submarine and took over the League and the INA.`,
          t`On 21 October 1943, at Singapore, he proclaimed the **Provisional Government of Free India**.`,
          t`His calls were 'Delhi Chalo' and 'Give me blood, and I will give you freedom'.`,
          t`The INA's women's unit, the Rani of Jhansi Regiment, was led by Lakshmi Swaminathan, later Lakshmi Sahgal.`,
        ],
      },
      {
        title: "Imphal, Kohima and after",
        figure: F.imphalKohima,
        points: [
          t`Japan handed the Andaman and Nicobar Islands to his government in name; he renamed them Shaheed and Swaraj.`,
          t`In 1944 the INA fought beside the Japanese towards Imphal and Kohima, in India's north-east.`,
          t`The attack failed, and the INA retreated through Burma.`,
          t`Japan surrendered in August 1945.`,
          t`Bose is reported to have died in an air crash at Taipei that month, though some still dispute it.`,
        ],
      },
      {
        title: "The INA trials, 1945",
        points: [
          t`In November 1945 the British put three INA officers on trial at the Red Fort in Delhi.`,
          t`They were Shah Nawaz Khan, Prem Kumar Sahgal and Gurbaksh Singh Dhillon.`,
          t`Bhulabhai Desai led their defence; Jawaharlal Nehru also appeared for them.`,
          t`Protests swept India; the court sentenced them, but the Commander-in-Chief remitted their life terms.`,
        ],
      },
      {
        title: "The naval ratings rise, 1946",
        points: [
          t`**Ratings** are sailors below the rank of officer.`,
          t`On 18 February 1946 ratings of the Royal Indian Navy rose at Bombay, starting at HMIS Talwar, a training base.`,
          t`They protested against poor food and racial insults from British officers.`,
          t`The revolt spread to Karachi and other ports; ships flew the flags of the Congress, the League and the Communists.`,
          t`On 23 February they surrendered, after Vallabhbhai Patel, with Jinnah, persuaded them.`,
        ],
      },
    ],
    worked: {
      figure: F.quitIndiaOrder,
      prompt: t`Put these in order, earliest first: (a) the naval ratings' rising at Bombay; (b) Gandhi's release from detention; (c) the start of the Red Fort trial; (d) the proclamation of the Provisional Government of Free India.`,
      steps: [
        t`(d) Bose proclaimed the Provisional Government at Singapore in October 1943.`,
        t`(b) Gandhi was released in May 1944, because of his poor health.`,
        t`(c) The Red Fort trial of three INA officers began in November 1945.`,
        t`(a) The ratings rose at Bombay in February 1946.`,
      ],
      answer: t`(d), (b), (c), (a).`,
    },
    visualSpec: t`A timeline from 1939 to 1946 in two lanes, India and East Asia: tapping each event (the August Offer, Cripps, Quit India, Singapore 1943, Imphal, the Red Fort trial, the naval rising) shows its place on a map and what came of it.`,
  },
  misconceptions: [
    {
      id: "C15-M1",
      mistake: "Reverses Cripps and Quit India: thinks the Congress launched Quit India first and Britain sent the Cripps Mission in reply.",
      remediation: "The Cripps Mission came in March 1942 and failed. The Congress passed the Quit India resolution after that, on 8 August 1942.",
      fallback: { kind: "none" },
    },
    {
      id: "C15-M2",
      mistake: "Confuses the Quit India resolution of 1942 with the Lahore Congress of 1929, which set purna swaraj as the goal.",
      remediation: "The Lahore Congress of December 1929 adopted purna swaraj. The Quit India resolution was passed by the All-India Congress Committee at Bombay on 8 August 1942.",
      fallback: { kind: "concept", id: "C14" },
    },
    {
      id: "C15-M3",
      mistake: "Misplaces the individual satyagraha: takes it for Quit India itself, or for the Congress's reply to the Cripps Mission.",
      remediation: "Individual satyagraha began in October 1940, after the Congress rejected the August Offer; chosen satyagrahis, Vinoba Bhave first, spoke against the war. Quit India, in 1942, was a mass movement.",
      fallback: { kind: "none" },
    },
    {
      id: "C15-M4",
      mistake: "Thinks every party joined Quit India, the Muslim League and the Communist Party of India included.",
      remediation: "The Muslim League and the Hindu Mahasabha did not join it. The Communist Party, which backed the war after Germany attacked the Soviet Union in 1941, stayed out too.",
      fallback: { kind: "none" },
    },
    {
      id: "C15-M5",
      mistake: "Thinks Gandhi and the Congress leaders led Quit India in the field.",
      remediation: "Gandhi and the Congress leaders were arrested early on 9 August 1942, the morning after the resolution. Students, workers, peasants and underground leaders such as Jayaprakash Narayan carried the movement on.",
      fallback: { kind: "none" },
    },
    {
      id: "C15-M6",
      mistake: "Thinks Gandhi called off Quit India after violence, as he had called off Non-Cooperation after Chauri Chaura.",
      remediation: "Gandhi called off Non-Cooperation after Chauri Chaura in 1922. Quit India did not end that way: Gandhi was in detention from 9 August 1942, and the British put the movement down by force.",
      fallback: { kind: "concept", id: "C13" },
    },
    {
      id: "C15-M7",
      mistake: "Mixes up Britain's wartime offers: the August Offer (1940), the Cripps proposals (1942) and the Wavell Plan (1945).",
      remediation: "In 1940 the August Offer named dominion status as the goal. In 1942 Cripps offered it after the war, with a right for provinces to stay out. In 1945 the Wavell Plan proposed an Indian council, except the Viceroy and Commander-in-Chief.",
      fallback: { kind: "none" },
    },
    {
      id: "C15-M8",
      mistake: "Puts Bose's Southeast Asian work in Germany: thinks he proclaimed his government or commanded the INA from Berlin.",
      remediation: "In Germany (1941 to 1943) Bose ran the Free India Centre and Azad Hind Radio. He reached Southeast Asia in 1943, took command of the INA and proclaimed the Provisional Government at Singapore.",
      fallback: { kind: "none" },
    },
    {
      id: "C15-M9",
      mistake: "Mixes up the roles of Rash Behari Bose, Mohan Singh and Subhas Chandra Bose in East Asia.",
      remediation: "Rash Behari Bose led the Indian Independence League from Japan, and Mohan Singh formed the first INA from prisoners of war in 1942. Subhas Bose took over both in 1943 and proclaimed the Provisional Government.",
      fallback: { kind: "none" },
    },
    {
      id: "C15-M10",
      mistake: "Thinks the INA's 1944 campaign captured Imphal and Kohima.",
      remediation: "In 1944 the INA fought beside the Japanese towards Imphal and Kohima, but the attack failed and they retreated through Burma. Neither town was taken.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C15-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/2023 Sep 6ca5b7b3" },
      stem: t`Which one of the following statements about the Quit India resolution is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "resolution" } },
      options: [
        { key: "A", text: t`The All-India Congress Committee passed it at its meeting in Bombay.`, correct: true, value: "aicc_bombay_1942" },
        { key: "B", text: t`The Congress passed it at its Lahore session, which made purna swaraj its goal.`, correct: false, misconceptionId: "C15-M2", value: "lahore_purna_swaraj" },
        { key: "C", text: t`Britain sent the Cripps Mission to India in reply to it.`, correct: false, misconceptionId: "C15-M1", value: "cripps_in_reply" },
        { key: "D", text: t`It allowed only chosen individuals, Vinoba Bhave first, to offer satyagraha.`, correct: false, misconceptionId: "C15-M3", value: "chosen_individuals" },
      ],
      solution: {
        steps: [
          t`The All-India Congress Committee passed the Quit India resolution at Bombay on 8 August 1942.`,
          t`It came after the Cripps Mission failed; the Lahore Congress of 1929 had adopted purna swaraj.`,
          t`Satyagraha by chosen individuals, Vinoba Bhave first, was the campaign of 1940, not Quit India.`,
        ],
      },
    },
    {
      id: "C15-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/2017 Apr b92324ba" },
      stem: t`Which one of the following was a feature of the Quit India movement?`,
      verify: { kind: "value", inputs: {  }, params: { q: "movement" } },
      options: [
        { key: "A", text: t`The Muslim League and the Communist Party of India both took an active part.`, correct: false, misconceptionId: "C15-M4", value: "league_cpi_joined" },
        { key: "B", text: t`Gandhi led it in person, touring the provinces until his arrest in 1943.`, correct: false, misconceptionId: "C15-M5", value: "gandhi_toured" },
        { key: "C", text: t`Gandhi called it off when crowds turned violent, as he had done in 1922.`, correct: false, misconceptionId: "C15-M6", value: "called_off_violence" },
        { key: "D", text: t`Parallel governments were set up in places such as Ballia, Tamluk and Satara.`, correct: true, value: "parallel_governments" },
      ],
      solution: {
        steps: [
          t`Parallel governments ran for a while at Ballia, Tamluk and Satara.`,
          t`Gandhi was arrested on 9 August 1942, the day after the resolution, and was held until May 1944.`,
          t`So he neither toured nor called it off; the League and the Communist Party stayed out of it.`,
        ],
      },
    },
    {
      id: "C15-Q3",
      source: { kind: "authored" },
      stem: t`Arrange these in order, earliest first: (1) the Quit India resolution; (2) the Simla Conference; (3) the start of individual satyagraha; (4) the Cripps Mission.`,
      verify: { kind: "value", inputs: {  }, params: { q: "order" } },
      options: [
        { key: "A", text: t`4, 3, 1, 2`, correct: false, misconceptionId: "C15-M3", value: "order_4312" },
        { key: "B", text: t`3, 4, 1, 2`, correct: true, value: "order_3412" },
        { key: "C", text: t`2, 3, 4, 1`, correct: false, misconceptionId: "C15-M7", value: "order_2341" },
        { key: "D", text: t`3, 1, 4, 2`, correct: false, misconceptionId: "C15-M1", value: "order_3142" },
      ],
      solution: {
        steps: [
          t`(3) Individual satyagraha began in October 1940.`,
          t`(4) The Cripps Mission came in March 1942; (1) the Quit India resolution followed on 8 August 1942.`,
          t`(2) The Simla Conference met in June and July 1945. The order is 3, 4, 1, 2.`,
        ],
      },
    },
    {
      id: "C15-Q4",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about the Cripps Mission is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "cripps" } },
      options: [
        { key: "A", text: t`Its rejection led the Congress to start individual satyagraha, Vinoba Bhave first.`, correct: false, misconceptionId: "C15-M3", value: "individual_after_cripps" },
        { key: "B", text: t`Britain sent it in 1942 in reply to the Quit India resolution.`, correct: false, misconceptionId: "C15-M1", value: "reply_to_quit_india" },
        { key: "C", text: t`It offered dominion status after the war; provinces could stay out.`, correct: true, value: "dominion_opt_out" },
        { key: "D", text: t`It offered an Executive Council of Indians, except the Viceroy and Commander-in-Chief.`, correct: false, misconceptionId: "C15-M7", value: "indian_council" },
      ],
      solution: {
        steps: [
          t`Cripps offered dominion status after the war, and any province could stay out of the new Union.`,
          t`He came in March 1942, before the Quit India resolution; individual satyagraha had begun in 1940.`,
          t`A council of Indians, except the Viceroy and Commander-in-Chief, was the Wavell Plan of 1945.`,
        ],
      },
    },
    {
      id: "C15-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/2022 Sep ea526ba9" },
      stem: t`Which one of the following statements about the Provisional Government of Free India is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "provisional" } },
      options: [
        { key: "A", text: t`Rash Behari Bose proclaimed it at Tokyo in 1942, with Mohan Singh.`, correct: false, misconceptionId: "C15-M9", value: "rash_behari_tokyo" },
        { key: "B", text: t`Subhas Bose proclaimed it at Singapore in 1943, as head of the INA.`, correct: true, value: "singapore_1943" },
        { key: "C", text: t`Subhas Bose proclaimed it at Berlin in 1942, before leaving Germany.`, correct: false, misconceptionId: "C15-M8", value: "berlin_1942" },
        { key: "D", text: t`Subhas Bose proclaimed it at Imphal in 1944, once the INA held the town.`, correct: false, misconceptionId: "C15-M10", value: "imphal_1944" },
      ],
      solution: {
        steps: [
          t`Subhas Bose proclaimed the Provisional Government of Free India at Singapore on 21 October 1943.`,
          t`In Germany he had run the Free India Centre; Rash Behari Bose led the Indian Independence League.`,
          t`The INA's 1944 push towards Imphal failed, so the town was never in its hands.`,
        ],
      },
    },
    {
      id: "C15-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/practice 5a20eba9" },
      stem: t`Which one of the following statements about the Indian National Army (INA) is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "ina" } },
      options: [
        { key: "A", text: t`Subhas Bose commanded it from Berlin, where he ran the Free India Centre.`, correct: false, misconceptionId: "C15-M8", value: "commanded_from_berlin" },
        { key: "B", text: t`Mohan Singh took it over from Subhas Bose in 1943 and led it into Burma.`, correct: false, misconceptionId: "C15-M9", value: "mohan_singh_took_over" },
        { key: "C", text: t`It captured Imphal and Kohima in 1944 and held them until Japan surrendered.`, correct: false, misconceptionId: "C15-M10", value: "held_imphal_kohima" },
        { key: "D", text: t`Three of its officers were put on trial at Delhi's Red Fort in 1945.`, correct: true, value: "red_fort_trial" },
      ],
      solution: {
        steps: [
          t`In November 1945 Shah Nawaz Khan, P. K. Sahgal and G. S. Dhillon were tried at the Red Fort.`,
          t`Mohan Singh formed the first INA in 1942; Subhas Bose took it over in 1943, in Southeast Asia, not Berlin.`,
          t`The attack towards Imphal and Kohima in 1944 failed.`,
        ],
      },
    },
  ],
};
