import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c03: Concept = {
  id: "C03",
  status: "approved",
  hook: {
    prompt: t`Gold was found deep in the Australian desert, a place with almost no water. What happened next?`,
    reveal: t`Towns grew there. People moved in for work in the mines, and water was brought to them. A human factor can outweigh a harsh climate.`,
  },
  explanation: {
    intuition: [
      t`Physical factors do not decide everything: people change a place by what they do there.`,
      t`Farming that yields more food can feed more people.`,
      t`**Mining** and industry bring jobs, and jobs bring people.`,
      t`Good transport makes a place easy to reach.`,
      t`Cities offer work, schools and hospitals.`,
      t`Governments can encourage people to move in or out.`,
    ],
    formal: [
      {
        title: "Farming and food",
        points: [
          t`Irrigation and fertilisers raise the harvest, so the same land can support more people.`,
          t`The crop matters too: rice yields much food from small fields and needs many hands.`,
          t`Compare the rice map with the population map: the rice lands of Asia are also its crowded lands.`,
        ],
        figure: F.riceMap,
      },
      {
        title: "Mining against the odds",
        points: [
          t`Mineral areas draw industry and workers: Chota Nagpur in India, Katanga, the Appalachians, western Europe and Manchuria.`,
          t`Precious minerals draw people even to deserts: gold in Australia, oil in South-West Asia.`,
        ],
        figure: F.miningMap,
      },
      {
        title: "Transport fills the empty fields",
        points: [
          t`Ambegaon Budruk, near Pune, was mostly open land in 2005; by 2019 houses packed both sides of the highway.`,
          t`A road makes a place quicker and cheaper to reach, so people settle along it.`,
          t`Ports grow the same way: the Suez Canal increased trade, and coasts filled with people.`,
        ],
        figure: F.ambegaon,
      },
      {
        title: "Cities feed their own growth",
        points: [
          t`A new industry starts the chain.`,
          t`It gives jobs.`,
          t`Jobs bring people.`,
          t`People need shops, schools, hospitals and transport, and these give still more jobs.`,
        ],
        figure: F.cityChain,
      },
      {
        title: "What a government can do",
        points: [
          t`The Russian government gave people opportunities and incentives to settle in parts of Siberia.`,
          t`The Japanese government gives incentives to people who leave Tokyo, because the city is too crowded.`,
        ],
        figure: F.policyArrows,
      },
    ],
    worked: {
      prompt: t`A village has three houses and open fields. A new highway passes through it. What will happen to its population, and why?`,
      steps: [
        t`The highway makes the village quick and cheap to reach from the city.`,
        t`People who work in the city can now live here, and shops and workshops open along the road.`,
      ],
      answer: t`Its population grows, first in lines along the road, as happened at Ambegaon Budruk.`,
      figure: F.highwayWorked,
    },
    figure: F.humanFactors,
    visualSpec: t`Factors feeding a crowd; satellite pictures of a highway suburb; a map of mining areas`,
  },
  misconceptions: [
    {
      id: "C03-M1",
      mistake: "Calls a natural condition, such as climate or soil, a human factor.",
      remediation: "Human factors are what people do: farming methods, mining, transport, cities and policy. Climate, relief and soil are physical.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C03-M2",
      mistake: "Assumes harsh physical conditions always rule out a large population.",
      remediation: "Valuable minerals can outweigh climate: gold in the Australian desert and oil in South-West Asia brought people in.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C03-M3",
      mistake: "Thinks a government can only add people to a place, never draw them away.",
      remediation: "Policy works both ways: Russia encouraged people to settle in Siberia, while Japan pays people to leave Tokyo.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M4",
      mistake: "Thinks a new road or port empties a place because people can now leave.",
      remediation: "Easy access brings people, trade and jobs in. Ambegaon Budruk filled up after the highway came.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C03-Q1",
      source: { kind: "authored" },
      stem: t`Which of these is a human factor affecting the distribution of population?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`Soil`, correct: false, misconceptionId: "C03-M2", value: "soil_answer_3" },
        { key: "B", text: t`Relief`, correct: false, misconceptionId: "C03-M3", value: "relief_answer_3" },
        { key: "C", text: t`Transportation`, correct: true, value: "transportation_answer_3" },
        { key: "D", text: t`Climate`, correct: false, misconceptionId: "C03-M1", value: "climate_answer_3" },
      ],
      solution: {
        steps: [
          t`Climate, soil and relief come from nature, so they are physical factors.`,
          t`Transport is built and run by people.`,
          t`It is therefore a human factor.`,
        ],
        figure: whole(F.humanFactors),
      },
    },
    {
      id: "C03-Q2",
      source: { kind: "authored" },
      stem: t`The Appalachian region of the USA is densely populated mainly because of`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`a law forbidding people to leave it`, correct: false, misconceptionId: "C03-M3", value: "law_forbidding_people" },
        { key: "B", text: t`a lack of roads leading out of it`, correct: false, misconceptionId: "C03-M4", value: "lack_roads_leading" },
        { key: "C", text: t`the coal and iron mined there`, correct: true, value: "coal_iron_mined" },
        { key: "D", text: t`its level plains and black soil`, correct: false, misconceptionId: "C03-M1", value: "level_plains_black" },
      ],
      solution: {
        steps: [
          t`The Appalachians are old mountains, not plains.`,
          t`Coal and iron ore are found there.`,
          t`Mines and industries gave work, and workers settled there.`,
        ],
        figure: whole(F.miningMap),
      },
    },
    {
      id: "C03-Q3",
      source: { kind: "authored" },
      stem: t`People live and work in parts of the hot deserts of South-West Asia today mainly because`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`the climate there is no longer dry`, correct: false, misconceptionId: "C03-M2", value: "climate_there_no" },
        { key: "B", text: t`the soil there is deep black regur`, correct: false, misconceptionId: "C03-M1", value: "soil_there_deep" },
        { key: "C", text: t`governments stopped people from leaving`, correct: false, misconceptionId: "C03-M3", value: "governments_stopped_people" },
        { key: "D", text: t`mineral oil is found there`, correct: true, value: "mineral_oil_found" },
      ],
      solution: {
        steps: [
          t`These deserts are still hot and dry.`,
          t`Mineral oil is very valuable, so companies work there in spite of the climate.`,
          t`The jobs bring in people from many countries.`,
        ],
        figure: whole(F.miningMap),
      },
    },
    {
      id: "C03-Q4",
      source: { kind: "authored" },
      stem: t`The population of Ambegaon Budruk near Pune rose sharply between 2005 and 2019. The satellite pictures suggest that the main cause was`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`the discovery of gold under it`, correct: false, misconceptionId: "C03-M2", value: "discovery_gold_under" },
        { key: "B", text: t`people using the highway to leave`, correct: false, misconceptionId: "C03-M4", value: "people_using_highway" },
        { key: "C", text: t`the highway passing through it`, correct: true, value: "highway_passing_through" },
        { key: "D", text: t`a change to a milder climate`, correct: false, misconceptionId: "C03-M1", value: "change_milder_climate" },
      ],
      solution: {
        steps: [
          t`In 2005 the highway crossed mostly open fields.`,
          t`By 2019 buildings lined the highway on both sides.`,
          t`Easy access brought people in.`,
        ],
        figure: whole(F.ambegaon),
      },
    },
    {
      id: "C03-Q5",
      source: { kind: "authored" },
      stem: t`The government of Japan gives people money to move out of Tokyo. This shows that government policy can`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`lower the population of a crowded place`, correct: true, value: "lower_population_crowded" },
        { key: "B", text: t`only ever raise the population of a place`, correct: false, misconceptionId: "C03-M3", value: "only_ever_raise" },
        { key: "C", text: t`never work where conditions are favourable`, correct: false, misconceptionId: "C03-M2", value: "never_work_where" },
        { key: "D", text: t`change the relief and climate of a place`, correct: false, misconceptionId: "C03-M1", value: "change_relief_climate" },
      ],
      solution: {
        steps: [
          t`Tokyo is very crowded.`,
          t`Incentives make it worthwhile for some people to live elsewhere.`,
          t`So a policy can reduce crowding; in Siberia the opposite policy drew people in.`,
        ],
        figure: whole(F.policyArrows),
      },
    },
    {
      id: "C03-Q6",
      source: { kind: "authored" },
      stem: t`Irrigation and fertilisers are brought to a farming district. How is this likely to affect its population?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`It can support more people, as the harvest rises`, correct: true, value: "can_support_more" },
        { key: "B", text: t`It loses people, as new canals let them leave`, correct: false, misconceptionId: "C03-M4", value: "loses_people_new" },
        { key: "C", text: t`No change, as only its climate decides that`, correct: false, misconceptionId: "C03-M2", value: "no_change_only" },
        { key: "D", text: t`It loses people, as the government moves them`, correct: false, misconceptionId: "C03-M3", value: "loses_people_government" },
      ],
      solution: {
        steps: [
          t`Irrigation and fertilisers increase production from the same land.`,
          t`More food can feed more people, and more work is needed in the fields.`,
          t`So the district can support a denser population.`,
        ],
        figure: whole(F.riceMap),
      },
    },
  ],
};
