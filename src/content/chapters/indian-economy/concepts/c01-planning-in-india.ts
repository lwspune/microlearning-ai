import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`In 2015 India replaced the body that had drawn up its Five-Year Plans for over sixty years. No amendment to the Constitution and no Act of Parliament was needed. How was that possible?`,
    reveal: t`The Planning Commission was never set up by the Constitution or by an Act: a resolution of the Union Cabinet created it. So another Cabinet resolution could replace it with NITI Aayog on 1 January 2015.`,
  },
  explanation: {
    intuition: [
      t`A **plan** sets goals for the whole economy over a period, often five years, and says how to reach them.`,
      t`From 1928 the Soviet Union built heavy industry fast through state-run five-year plans, and Nehru admired them.`,
      t`Before independence, Indians drew up several plans for a free India; the best known is the Bombay Plan (1944).`,
      t`In 1950 India set up the **Planning Commission**, with Prime Minister Jawaharlal Nehru as its chairman.`,
      t`The Commission drew up India's Five-Year Plans, the first of them starting in 1951.`,
      t`In 2015 **NITI Aayog**, an advisory body, replaced the Planning Commission.`,
    ],
    figure: F.planningPath,
    formal: [
      {
        title: "Early plans, 1934 to 1950",
        figure: F.earlyPlans,
        points: [
          t`In 1934 the engineer M. Visvesvaraya wrote Planned Economy for India, an early call for planning.`,
          t`In 1938 the Congress set up the **National Planning Committee**, with Jawaharlal Nehru as its chairman.`,
          t`The **Bombay Plan** (1944) came from leading industrialists, among them J. R. D. Tata and G. D. Birla.`,
          t`It wanted the State to invest in infrastructure and heavy industry, with a large place left for private firms.`,
          t`The **Gandhian Plan** (1944), by Shriman Narayan Agarwal, rested on self-sufficient villages and cottage industries.`,
          t`M. N. Roy's **People's Plan** (1945) put farming first; J. P. Narayan's **Sarvodaya Plan** followed in 1950.`,
        ],
      },
      {
        title: "Why India planned",
        figure: F.whyPlan,
        points: [
          t`At independence India was poor, with stagnant farming and little industry, after long colonial rule.`,
          t`India chose a **mixed economy**: a **public sector** owned by the State, alongside private firms.`,
          t`So it copied neither Soviet planning, where the State owned almost everything, nor a free market.`,
          t`The NCERT book names four goals of the plans: growth, modernisation, self-reliance and equity.`,
          t`**Growth** is a rise in the country's output of goods and services.`,
          t`**Modernisation** means new technology; **self-reliance**, fewer imports; **equity**, gains that reach the poor too.`,
        ],
      },
      {
        title: "The Planning Commission",
        figure: F.planningCommission,
        points: [
          t`It was set up on 15 March 1950 by a resolution of the Union Cabinet.`,
          t`So it was **extra-constitutional** (not set up by the Constitution) and **non-statutory** (not set up by an Act).`,
          t`The Prime Minister was its chairman; Jawaharlal Nehru was the first.`,
          t`A **deputy chairman** ran its work from day to day.`,
          t`It assessed the country's resources and drew up the Five-Year Plans, the first starting in 1951.`,
          t`It also allocated the Centre's plan funds among the states, using a formula the NDC approved.`,
        ],
      },
      {
        title: "The National Development Council",
        figure: F.ndc,
        points: [
          t`The **National Development Council** (NDC) was set up in 1952 by a government resolution, not by the Constitution.`,
          t`The Prime Minister chaired it; its members included the Union Cabinet ministers and the chief ministers of all states.`,
          t`The Planning Commission drew up each plan; the NDC approved it, so the states had a say.`,
          t`**Economic and social planning** is Entry 20 of the Concurrent List, so both the Centre and the states may plan.`,
          t`The Concurrent List names the subject only: no article sets up a national planning body.`,
        ],
      },
      {
        title: "NITI Aayog",
        figure: F.niti,
        points: [
          t`On 1 January 2015 a Cabinet resolution replaced the Planning Commission with **NITI Aayog**.`,
          t`NITI stands for National Institution for Transforming India; aayog is Hindi for commission.`,
          t`It is a **think tank**: it studies and advises, and has no power to allocate funds to the states.`,
          t`The Prime Minister chairs it; a vice-chairperson and a **chief executive officer** (CEO) run it.`,
          t`Its **Governing Council** includes the chief ministers of all states and of Union Territories with legislatures, and the Lieutenant Governors of other Union Territories.`,
          t`It works by **cooperative federalism** (the Centre and the states as partners), planning from the bottom up.`,
        ],
      },
    ],
    worked: {
      figure: F.c01Worked,
      prompt: t`Name the body for each task: (a) drawing up a Five-Year Plan; (b) approving that plan, with the chief ministers present; (c) advising the Centre and the states as a think tank since 2015.`,
      steps: [
        t`(a) The Planning Commission, chaired by the Prime Minister, drew up the Five-Year Plans.`,
        t`(b) The National Development Council, where the chief ministers sat with the Prime Minister and Union ministers, approved each plan.`,
        t`(c) NITI Aayog, which replaced the Planning Commission in 2015, is a think tank.`,
        t`The two planning bodies side by side: $$\begin{array}{l|l} \text{Planning Commission} & \text{NITI Aayog} \\ \hline \text{allocated plan funds} & \text{no power over funds} \\ \text{planned top-down} & \text{plans bottom-up} \end{array}$$`,
      ],
      answer: t`(a) the Planning Commission; (b) the National Development Council; (c) NITI Aayog`,
    },
    visualSpec: t`A timeline from 1934 to 2015: tap each early plan or body to see who made it, how it was set up and what it did.`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Thinks the Planning Commission came with independence, in 1947.",
      remediation: "The Planning Commission was set up on 15 March 1950, by a Cabinet resolution, soon after the Constitution came into force.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M2",
      mistake: "Dates the Planning Commission to 1951, when its First Five-Year Plan began.",
      remediation: "The Commission was set up in March 1950. Its first product, the First Five-Year Plan, began in 1951.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M3",
      mistake: "Mixes up the Planning Commission and the National Development Council, as if they were one body.",
      remediation: "The Planning Commission (1950), a small body at the Centre, drew up the plans. The NDC (1952), the Prime Minister with Union ministers and the chief ministers of all states, approved them.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M4",
      mistake: "Thinks the planning bodies were set up by the Constitution, since planning is in the Concurrent List.",
      remediation: "Economic and social planning is Entry 20 of the Concurrent List, but no article sets up a national planning body. The Planning Commission and the NDC were set up by government resolutions.",
      fallback: { kind: "ext", topic: "the Seventh Schedule's three lists" },
    },
    {
      id: "C01-M5",
      mistake: "Thinks the Planning Commission was a statutory body, set up by an Act of Parliament.",
      remediation: "No Act set up the Planning Commission: a Cabinet resolution did, in 1950. That is why another Cabinet resolution could replace it with NITI Aayog in 2015.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M6",
      mistake: "Thinks the President, as head of state, chaired the planning bodies.",
      remediation: "The Prime Minister chaired the Planning Commission and the NDC, and chairs NITI Aayog. The President heads none of them.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M7",
      mistake: "Thinks NITI Aayog kept the Planning Commission's power to share out plan funds among the states.",
      remediation: "NITI Aayog is a think tank: it advises but has no power to allocate funds. Deciding plan funds for the states was the Planning Commission's power.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M8",
      mistake: "Thinks Indian planning, even the industrialists' Bombay Plan, left industry to private firms with the State staying out.",
      remediation: "The Bombay Plan and the Five-Year Plans both gave the State a big role: public investment in infrastructure and heavy industry, with private firms alongside.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M9",
      mistake: "Mixes Indian planning up with the Gandhian vision of self-sufficient villages and cottage industries.",
      remediation: "That was the Gandhian Plan (1944, S. N. Agarwal). The Bombay Plan wanted heavy industry, and the Five-Year Plans built it through the public sector.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M10",
      mistake: "Thinks India copied Soviet planning in full, with the State owning all industry.",
      remediation: "Soviet five-year plans inspired Indian planning, but India chose a mixed economy: a public sector alongside private firms. The Bombay Plan too left a large place for private firms.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/indian-economy/practice 9eac5ed1" },
      stem: t`In which year was the Planning Commission of India set up?`,
      verify: { kind: "value", inputs: {  }, params: { q: "pc_year" } },
      options: [
        { key: "A", text: t`1947`, correct: false, misconceptionId: "C01-M1", value: "in_1947" },
        { key: "B", text: t`1950`, correct: true, value: "in_1950" },
        { key: "C", text: t`1951`, correct: false, misconceptionId: "C01-M2", value: "in_1951" },
        { key: "D", text: t`1952`, correct: false, misconceptionId: "C01-M3", value: "in_1952" },
      ],
      solution: {
        steps: [
          t`A resolution of the Union Cabinet set up the Planning Commission on 15 March 1950.`,
          t`Its First Five-Year Plan began in 1951; the National Development Council came in 1952.`,
        ],
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about the Planning Commission is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "pc_nature" } },
      options: [
        { key: "A", text: t`It was set up by an Act of Parliament.`, correct: false, misconceptionId: "C01-M5", value: "by_act" },
        { key: "B", text: t`The President of India was its chairman.`, correct: false, misconceptionId: "C01-M6", value: "president_chairman" },
        { key: "C", text: t`It was set up under an article of the Constitution.`, correct: false, misconceptionId: "C01-M4", value: "by_constitution" },
        { key: "D", text: t`The Prime Minister was its chairman.`, correct: true, value: "pm_chairman" },
      ],
      solution: {
        steps: [
          t`The Prime Minister was the Planning Commission's chairman; Nehru was the first.`,
          t`It was set up by a Cabinet resolution, not by an Act of Parliament or an article of the Constitution.`,
        ],
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/indian-economy/practice 8b2d2251" },
      stem: t`Consider the following statements about the National Development Council: (1) The Prime Minister chaired it. (2) The chief ministers of all the states were its members. (3) It was set up under an article of the Constitution. Which of the statements given above is/are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "ndc" } },
      options: [
        { key: "A", text: t`2 only`, correct: false, misconceptionId: "C01-M6", value: "two_only" },
        { key: "B", text: t`1 and 2 only`, correct: true, value: "one_two" },
        { key: "C", text: t`1 only`, correct: false, misconceptionId: "C01-M3", value: "one_only" },
        { key: "D", text: t`1, 2 and 3`, correct: false, misconceptionId: "C01-M4", value: "all_three" },
      ],
      solution: {
        steps: [
          t`Statement 1 is correct: the Prime Minister chaired the NDC.`,
          t`Statement 2 is correct: the chief ministers of all the states were members, with the Union Cabinet ministers.`,
          t`Statement 3 is wrong: the NDC was set up in 1952 by a government resolution, not under any article.`,
        ],
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/indian-economy/practice 12b4a30f" },
      stem: t`The Bombay Plan (1944), drawn up by leading industrialists such as J. R. D. Tata and G. D. Birla, wanted`,
      verify: { kind: "value", inputs: {  }, params: { q: "bombay" } },
      options: [
        { key: "A", text: t`private firms to build heavy industry, with the State staying out`, correct: false, misconceptionId: "C01-M8", value: "private_alone" },
        { key: "B", text: t`the State to own all industry, as in the Soviet Union`, correct: false, misconceptionId: "C01-M10", value: "state_owns_all" },
        { key: "C", text: t`the State to invest in infrastructure and heavy industry`, correct: true, value: "state_invests" },
        { key: "D", text: t`growth to rest on self-sufficient villages and cottage industries`, correct: false, misconceptionId: "C01-M9", value: "village_cottage" },
      ],
      solution: {
        steps: [
          t`The industrialists of the Bombay Plan asked the State to invest in infrastructure and heavy industry.`,
          t`They left a large place for private firms, so they did not want the State to own all industry.`,
          t`Self-sufficient villages and cottage industries were the Gandhian Plan's idea, also of 1944.`,
        ],
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "authored" },
      stem: t`Which one of the following marks NITI Aayog off from the Planning Commission it replaced?`,
      verify: { kind: "value", inputs: {  }, params: { q: "niti_vs_pc" } },
      options: [
        { key: "A", text: t`It plans from the bottom up, with the states as partners.`, correct: true, value: "plans_bottom_up" },
        { key: "B", text: t`Its chairperson is the Prime Minister.`, correct: false, misconceptionId: "C01-M6", value: "pm_chairs" },
        { key: "C", text: t`It decides how central plan funds are shared out among the states.`, correct: false, misconceptionId: "C01-M7", value: "shares_funds" },
        { key: "D", text: t`It was set up by a resolution of the Union Cabinet.`, correct: false, misconceptionId: "C01-M5", value: "cabinet_resolution" },
      ],
      solution: {
        steps: [
          t`NITI Aayog was set up to plan from the bottom up, with the states as partners: cooperative federalism.`,
          t`Both bodies were set up by Cabinet resolutions, and both have the Prime Minister as chairperson.`,
          t`NITI Aayog has no power to allocate funds; the Planning Commission had decided the states' plan funds.`,
        ],
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "authored" },
      stem: t`Under the Five-Year Plans drawn up by the Planning Commission, India's economy was meant to be`,
      verify: { kind: "value", inputs: {  }, params: { q: "economy" } },
      options: [
        { key: "A", text: t`a free-market economy, with industry left to private firms`, correct: false, misconceptionId: "C01-M8", value: "free_market" },
        { key: "B", text: t`a village economy of cottage industries, without heavy industry`, correct: false, misconceptionId: "C01-M9", value: "village_economy" },
        { key: "C", text: t`a mixed economy, with public and private sectors side by side`, correct: true, value: "mixed" },
        { key: "D", text: t`a command economy, with the State owning all industry`, correct: false, misconceptionId: "C01-M10", value: "command" },
      ],
      solution: {
        steps: [
          t`India chose a mixed economy: a public sector owned by the State, alongside private firms.`,
          t`Soviet planning inspired it, but the State did not own all industry; nor was industry left to a free market.`,
          t`The plans built heavy industry too, unlike the Gandhian vision of a village economy.`,
        ],
      },
    },
  ],
};
