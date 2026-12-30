import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c05: Concept = {
  id: "C05",
  status: "approved",
  hook: {
    prompt: t`Mumbai has ports, banks and factories. A hill district far away has steep slopes and few roads. If each is left alone, will the gap close or widen?`,
    reveal: t`It usually widens: new factories go where roads and power already are. So governments step in to help the regions left behind.`,
  },
  explanation: {
    intuition: [
      t`Some regions of a country are ahead, with ports, factories and services.`,
      t`Others are behind. This gap is **regional imbalance**.`,
    ],
    formal: [
      {
        title: "Causes",
        points: [
          t`Physical: difficult relief, few resources, floods and cyclones, distance from ports.`,
          t`Human: lack of skill, transport, power, banks and markets.`,
        ],
        figure: F.causes,
      },
      {
        title: "Why the gap grows",
        points: [
          t`Private firms invest where good roads and power exist.`,
          t`Jobs and taxes then pay for still better services there.`,
        ],
        figure: F.richGetRicher,
      },
      {
        title: "How a government closes it",
        points: [
          t`Identify the regions that are behind.`,
          t`Find out why: physical, social or economic reasons.`,
          t`Give special funds and subsidies to those areas and sectors.`,
          t`Spread industries out: **decentralisation**.`,
        ],
        figure: F.strategies,
      },
      {
        title: "What the funds provide",
        points: [
          t`First the basic services: water, electricity, roads, schools, hospitals, law and order.`,
          t`Then training in skills, and help for new work. Drought-prone, hilly and tribal areas get special care.`,
        ],
        figure: F.basics,
      },
    ],
    worked: {
      prompt: t`A hill region has steep land, no large factories and few trained workers. Suggest a measure for each problem.`,
      steps: [
        t`Steep land: all-weather roads and tunnels.`,
        t`No large factories: work that suits hills, such as tourism and fruit processing.`,
        t`Few skills: training centres for young people.`,
      ],
      answer: t`Each measure answers a cause.`,
      figure: F.hillWorked,
    },
    figure: F.uneven,
    visualSpec: t`Two regions of one country; two cards of causes; a ring that widens the gap; four steps of strategy; basic services`,
  },
  misconceptions: [
    {
      id: "C05-M1",
      mistake: "Thinks imbalance comes only from nature.",
      remediation: "Transport, power, skill, banks and investment matter as much as relief and climate.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M2",
      mistake: "Thinks the gap closes by itself if firms are left free.",
      remediation: "Private firms go where services are already good, so the gap tends to widen.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M3",
      mistake: "Thinks all regions should get equal funds, whatever their need.",
      remediation: "Regions behind need more help. Funds go to the area and the sector that need them.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M4",
      mistake: "Thinks putting all industries in one city reduces imbalance.",
      remediation: "Decentralisation, which spreads industries out, reduces imbalance.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C05-Q1",
      source: { kind: "authored" },
      stem: t`What does regional imbalance mean?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`All the industries of a country are in one city`, correct: false, misconceptionId: "C05-M4", value: "all_industries_country" },
        { key: "B", text: t`Some regions are more developed than others`, correct: true, value: "some_regions_more" },
        { key: "C", text: t`Nature gives every region a different climate`, correct: false, misconceptionId: "C05-M1", value: "nature_gives_every" },
        { key: "D", text: t`All regions receive the same amount of funds`, correct: false, misconceptionId: "C05-M3", value: "all_regions_receive" },
      ],
      solution: {
        steps: [
          t`Some regions have more income, services and jobs.`,
          t`Others lag behind.`,
          t`This difference in development is regional imbalance.`,
        ],
        figure: whole(F.uneven),
      },
    },
    {
      id: "C05-Q2",
      source: { kind: "authored" },
      stem: t`Why do private firms often add to regional imbalance?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`They invest evenly, so all regions grow at one rate`, correct: false, misconceptionId: "C05-M2", value: "invest_evenly_so" },
        { key: "B", text: t`They can work only in a certain climate`, correct: false, misconceptionId: "C05-M1", value: "can_work_only" },
        { key: "C", text: t`They prefer regions that need the most help`, correct: false, misconceptionId: "C05-M3", value: "prefer_regions_need" },
        { key: "D", text: t`They invest where roads and power are already good`, correct: true, value: "invest_where_roads" },
      ],
      solution: {
        steps: [
          t`A firm looks for low cost and quick profit.`,
          t`Good roads, power and markets give this.`,
          t`So regions that are ahead get still more, and those behind get less.`,
        ],
        figure: whole(F.richGetRicher),
      },
    },
    {
      id: "C05-Q3",
      source: { kind: "authored" },
      stem: t`Which step comes first in a plan to reduce imbalance?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`Identify the regions that are behind, and why`, correct: true, value: "identify_regions_behind" },
        { key: "B", text: t`Divide the funds equally among all regions`, correct: false, misconceptionId: "C05-M3", value: "divide_funds_equally" },
        { key: "C", text: t`Shift every industry to the largest city`, correct: false, misconceptionId: "C05-M4", value: "shift_every_industry" },
        { key: "D", text: t`Wait for private firms to choose the regions`, correct: false, misconceptionId: "C05-M2", value: "wait_private_firms" },
      ],
      solution: {
        steps: [
          t`Help must reach the right place.`,
          t`So the government first finds which regions lag and what holds them back.`,
          t`Funds and projects then follow the need.`,
        ],
        figure: whole(F.strategies),
      },
    },
    {
      id: "C05-Q4",
      source: { kind: "authored" },
      stem: t`What is meant by decentralisation of industries?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`Letting climate decide each industry`, correct: false, misconceptionId: "C05-M1", value: "letting_climate_decide" },
        { key: "B", text: t`Leaving each firm to go where it likes`, correct: false, misconceptionId: "C05-M2", value: "leaving_each_firm" },
        { key: "C", text: t`Setting up industries in many regions`, correct: true, value: "setting_up_industries" },
        { key: "D", text: t`Bringing all industries to one centre`, correct: false, misconceptionId: "C05-M4", value: "bringing_all_industries" },
      ],
      solution: {
        steps: [
          t`Decentralise means move away from the centre.`,
          t`New industries in backward regions bring jobs there.`,
          t`This reduces the gap between regions.`,
        ],
        figure: whole(F.strategies),
      },
    },
    {
      id: "C05-Q5",
      source: { kind: "authored" },
      stem: t`Himachal Pradesh and parts of the North-East are less industrialised than many other states. Which reason fits best?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`Hilly land makes transport and building costly`, correct: true, value: "hilly_land_makes" },
        { key: "B", text: t`Nature alone, so no policy can ever help`, correct: false, misconceptionId: "C05-M1", value: "nature_alone_so" },
        { key: "C", text: t`They were given funds exactly equal to others`, correct: false, misconceptionId: "C05-M3", value: "given_funds_exactly" },
        { key: "D", text: t`Their factories are spread out too widely`, correct: false, misconceptionId: "C05-M4", value: "factories_spread_out" },
      ],
      solution: {
        steps: [
          t`These states have steep slopes and dense forest.`,
          t`Roads and railways are hard and costly to build.`,
          t`Good roads, power and training can still improve matters.`,
        ],
        figure: whole(F.causes),
      },
    },
    {
      id: "C05-Q6",
      source: { kind: "authored" },
      stem: t`Region P has good schools but no water for its farms. Region Q has water but no schools. How should special funds be used?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`Irrigation in P and schools in Q`, correct: true, value: "irrigation_p_schools" },
        { key: "B", text: t`The same two projects in both regions`, correct: false, misconceptionId: "C05-M3", value: "same_two_projects" },
        { key: "C", text: t`None: each will make up its own lack`, correct: false, misconceptionId: "C05-M2", value: "none_each_will" },
        { key: "D", text: t`None: such lacks come from nature alone`, correct: false, misconceptionId: "C05-M1", value: "none_such_lacks" },
      ],
      solution: {
        steps: [
          t`The cause of backwardness differs between regions.`,
          t`P lacks water and Q lacks education.`,
          t`So money should go to the sector that each region needs.`,
        ],
        figure: whole(F.basics),
      },
    },
  ],
};
