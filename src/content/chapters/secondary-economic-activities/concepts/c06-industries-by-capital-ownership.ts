import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c06: Concept = {
  id: "C06",
  status: "approved",
  hook: {
    prompt: t`A dairy brand sold across India is owned by the farmers who bring the milk. What kind of company is that?`,
    reveal: t`A cooperative. The members put in their money and milk, and share the profit. AMUL works this way.`,
  },
  explanation: {
    intuition: [
      t`A **cottage** industry needs very little money.`,
      t`**Micro**, **small** and **medium** industries need more.`,
      t`**Large-scale** industries need the most: over ₹10 crore, by the book's limits.`,
    ],
    formal: [
      {
        title: "Cottage industry",
        points: [
          t`Goods are made at home, by hand, from local material: pots, baskets, woven cloth.`,
          t`It needs little capital but much skill. Paithani sarees are sold abroad.`,
        ],
        figure: F.cottage,
      },
      {
        title: "Micro, small and medium",
        points: [
          t`Small works make goods such as pens, toys, bottles and paper.`,
          t`The government sets the limits of investment, and has changed them since the book was printed.`,
        ],
        figure: F.small,
      },
      {
        title: "Large-scale industry",
        points: [
          t`It needs a great deal of money, machinery and power.`,
          t`Iron and steel, power and cotton textiles are examples.`,
        ],
        figure: F.large,
      },
      {
        title: "Who owns it?",
        points: [
          t`**Public:** the State. Bharat Heavy Electricals (BHEL).`,
          t`**Private:** a person or a group. Tata Iron and Steel (TISCO).`,
          t`**Joint:** the State and private owners together. Maharashtra Natural Gas (MNGL).`,
          t`**Cooperative:** the members. AMUL.`,
        ],
        figure: F.owners,
      },
      {
        title: "How a cooperative works",
        points: [
          t`Members pool their money or their produce.`,
          t`They share the profits and the losses. Many sugar and milk units in Maharashtra work this way.`,
        ],
        figure: F.coop,
      },
      {
        title: "Multinational corporations",
        points: [
          t`A **multinational** (MNC) works in more than one country, with its head office in one.`,
          t`It goes where labour is cheap, skills are found and there are buyers.`,
        ],
        figure: F.mnc,
      },
    ],
    worked: {
      prompt: t`Name the sector: (a) a power plant owned by the government; (b) a bakery owned by two brothers; (c) a sugar mill whose 400 farmer members share the profit.`,
      steps: [
        t`(a) The State owns it: public.`,
        t`(b) Private persons own it: private.`,
        t`(c) The members own it and share the gain: cooperative.`,
      ],
      answer: t`Public, private, cooperative.`,
      figure: F.sectorWorked,
    },
    figure: F.capitalLadder,
    visualSpec: t`A ladder of capital; the book's photographs of large, small and cottage industry; a table of owners; the cooperative circle; a map of one company`,
  },
  misconceptions: [
    {
      id: "C06-M1",
      mistake: "Calls a cooperative a joint-sector industry.",
      remediation: "A cooperative is owned by its members. In the joint sector the government and private owners share.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M2",
      mistake: "Calls a company public because the public buys from it.",
      remediation: "Public sector means owned by the State, whoever the buyers are.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M3",
      mistake: "Thinks a cottage industry needs large capital or machines.",
      remediation: "Cottage work is done by hand at home with little money.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M4",
      mistake: "Orders industries by the size of the product, not by the capital.",
      remediation: "The groups micro, small, medium and large depend on the money invested.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C06-Q1",
      source: { kind: "authored" },
      stem: t`Which order runs from the least capital to the most?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`Micro, small, medium, cottage, large`, correct: false, misconceptionId: "C06-M3", value: "micro_small_medium" },
        { key: "B", text: t`Small, micro, cottage, large, medium`, correct: false, misconceptionId: "C06-M4", value: "small_micro_cottage" },
        { key: "C", text: t`Joint, cottage, small, medium, large`, correct: false, misconceptionId: "C06-M1", value: "joint_cottage_small" },
        { key: "D", text: t`Cottage, micro, small, medium, large`, correct: true, value: "cottage_micro_small" },
      ],
      solution: {
        steps: [
          t`Cottage work needs almost no money.`,
          t`Micro, small and medium units need more in turn.`,
          t`Large-scale industry needs the most.`,
        ],
        figure: whole(F.capitalLadder),
      },
    },
    {
      id: "C06-Q2",
      source: { kind: "authored" },
      stem: t`BHEL is owned by the government. To which sector does it belong?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`Public sector`, correct: true, value: "public_sector_3" },
        { key: "B", text: t`Joint sector`, correct: false, misconceptionId: "C06-M1", value: "joint_sector_3" },
        { key: "C", text: t`Private sector, as few people buy from it`, correct: false, misconceptionId: "C06-M2", value: "private_sector_few" },
        { key: "D", text: t`Large sector, by its owner`, correct: false, misconceptionId: "C06-M4", value: "large_sector_owner" },
      ],
      solution: {
        steps: [
          t`Ownership decides the sector.`,
          t`The State holds BHEL.`,
          t`So it belongs to the public sector.`,
        ],
        figure: whole(F.owners),
      },
    },
    {
      id: "C06-Q3",
      source: { kind: "authored" },
      stem: t`AMUL is an example of which sector?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`Cooperative`, correct: true, value: "cooperative_answer_3" },
        { key: "B", text: t`Joint`, correct: false, misconceptionId: "C06-M1", value: "joint_answer_3" },
        { key: "C", text: t`Public, as the public buys its milk`, correct: false, misconceptionId: "C06-M2", value: "public_public_buys" },
        { key: "D", text: t`Cottage, with large machines`, correct: false, misconceptionId: "C06-M3", value: "cottage_large_machines" },
      ],
      solution: {
        steps: [
          t`Milk producers are its members.`,
          t`They pool their milk and share the profit.`,
          t`That is a cooperative.`,
        ],
        figure: whole(F.coop),
      },
    },
    {
      id: "C06-Q4",
      source: { kind: "authored" },
      stem: t`Which of these belongs to the joint sector?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`A potter's home workshop with costly machines`, correct: false, misconceptionId: "C06-M3", value: "potter_s_home" },
        { key: "B", text: t`A gas company run by the State and private owners`, correct: true, value: "gas_company_run" },
        { key: "C", text: t`A sugar mill whose farmer members share the profit`, correct: false, misconceptionId: "C06-M1", value: "sugar_mill_whose" },
        { key: "D", text: t`A shop that is open to all members of the public`, correct: false, misconceptionId: "C06-M2", value: "shop_open_all" },
      ],
      solution: {
        steps: [
          t`The joint sector has both the State and private owners.`,
          t`Both invest, manage and share the profit.`,
          t`MNGL, which supplies gas in Pune, is the book's example.`,
        ],
        figure: whole(F.owners),
      },
    },
    {
      id: "C06-Q5",
      source: { kind: "authored" },
      stem: t`Weaving baskets at home by hand, from local cane, is`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`a cottage industry`, correct: true, value: "cottage_industry_3" },
        { key: "B", text: t`a medium industry, as baskets are medium-sized`, correct: false, misconceptionId: "C06-M4", value: "medium_industry_baskets" },
        { key: "C", text: t`a large industry, as skill costs a lot of money`, correct: false, misconceptionId: "C06-M3", value: "large_industry_skill" },
        { key: "D", text: t`a public industry, as anyone may buy a basket`, correct: false, misconceptionId: "C06-M2", value: "public_industry_anyone" },
      ],
      solution: {
        steps: [
          t`The work is done at home and by hand.`,
          t`The material is local and little money is needed.`,
          t`These are the marks of a cottage industry.`,
        ],
        figure: whole(F.cottage),
      },
    },
    {
      id: "C06-Q6",
      source: { kind: "authored" },
      stem: t`What makes a company multinational?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`People of the whole country buy from it`, correct: false, misconceptionId: "C06-M2", value: "people_whole_country" },
        { key: "B", text: t`It makes very large and heavy goods`, correct: false, misconceptionId: "C06-M4", value: "makes_very_large" },
        { key: "C", text: t`It works in more than one country`, correct: true, value: "works_more_than" },
        { key: "D", text: t`Its members share all of its profits`, correct: false, misconceptionId: "C06-M1", value: "members_share_all" },
      ],
      solution: {
        steps: [
          t`A multinational has its head office in one country.`,
          t`It also makes or sells goods in other countries.`,
          t`It may be privately or publicly owned.`,
        ],
        figure: whole(F.mnc),
      },
    },
  ],
};
