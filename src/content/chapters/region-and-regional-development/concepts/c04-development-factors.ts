import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c04: Concept = {
  id: "C04",
  status: "approved",
  hook: {
    prompt: t`Japan has few minerals and little level land, yet it is one of the most developed countries. What did it have instead?`,
    reveal: t`A broken coast with fine ports, skilled people and technology. Land matters to development, but so do people.`,
  },
  explanation: {
    intuition: [
      t`Development needs **resources** and the **people** to use them.`,
      t`Too few people: the land lies unused.`,
      t`A balance: resources are used well.`,
      t`Too many: resources run short.`,
    ],
    formal: [
      {
        title: "Physical factors",
        points: [
          t`Fertile soil, a mild climate, level land and good harbours help.`,
          t`Lack of water, high mountains, disease and distance from the sea hold a region back.`,
        ],
        figure: F.physicalFactors,
      },
      {
        title: "Examples on the map",
        points: [
          t`Helped: Mediterranean lands by climate, Japan by its coast.`,
          t`Held back: tropical rainforests by climate, landlocked areas by position.`,
        ],
        figure: F.placesMap,
      },
      {
        title: "The quality of population",
        points: [
          t`With many workers and few dependents, income can be saved and invested.`,
          t`With many dependents, most income goes on their care. Education and health raise the worth of every worker.`,
        ],
        figure: F.dependency,
      },
      {
        title: "Land use",
        points: [
          t`In rural regions most land is under farms.`,
          t`In urban regions homes, shops and factories take most of it, and they earn more for each hectare.`,
        ],
        figure: F.landUse,
      },
      {
        title: "From farms to services",
        points: [
          t`As a region develops, work shifts from farms to factories.`,
          t`Then it shifts to services, and income usually rises.`,
        ],
        figure: F.sectorShift,
      },
    ],
    worked: {
      prompt: t`Japan is mountainous and has few minerals. Explain how it became developed.`,
      steps: [
        t`Few minerals and little flat land were against it.`,
        t`A broken coast with ports, skilled people and technology were for it.`,
        t`It imported raw materials by sea, made goods and exported them.`,
      ],
      answer: t`People, position and technology made up for scarce resources.`,
      figure: F.japanWorked,
    },
    figure: F.populationIdea,
    visualSpec: t`Two cards of physical factors; a map; three panels of population; two scales of dependents; land use bars; Japan's account`,
  },
  misconceptions: [
    {
      id: "C04-M1",
      mistake: "Thinks rich natural resources alone make a region developed.",
      remediation: "Resources must be used. That needs people, skill, transport and money.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M2",
      mistake: "Thinks a bigger population always speeds up development.",
      remediation: "Beyond a balance, too many people share too little.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M3",
      mistake: "Thinks a very small population is always best for development.",
      remediation: "With too few people, resources stay unused.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M4",
      mistake: "Thinks being landlocked or mountainous makes no difference.",
      remediation: "Without a coast or level land, transport is costly and trade is harder.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M5",
      mistake: "Thinks a high dependency ratio helps development.",
      remediation: "Dependents must be supported by the workers, which leaves less to invest.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C04-Q1",
      source: { kind: "authored" },
      stem: t`Antarctica has minerals but is not developed. What is the best reason?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`Few people live there, which is always an advantage`, correct: false, misconceptionId: "C04-M3", value: "few_people_live" },
        { key: "B", text: t`It needs only a larger birth rate`, correct: false, misconceptionId: "C04-M2", value: "needs_only_larger" },
        { key: "C", text: t`Its climate is too harsh for people to live there`, correct: true, value: "climate_too_harsh" },
        { key: "D", text: t`It is developed, as minerals bring development`, correct: false, misconceptionId: "C04-M1", value: "developed_minerals_bring" },
      ],
      solution: {
        steps: [
          t`Minerals alone do not bring development.`,
          t`People are needed to use them.`,
          t`The extreme cold keeps people away, so there is no settled population.`,
        ],
        figure: whole(F.physicalFactors),
      },
    },
    {
      id: "C04-Q2",
      source: { kind: "authored" },
      stem: t`How can a landlocked position slow down development?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`It cannot: position has no effect on trade`, correct: false, misconceptionId: "C04-M4", value: "cannot_position_has" },
        { key: "B", text: t`It cannot, if the land has some minerals`, correct: false, misconceptionId: "C04-M1", value: "cannot_if_land" },
        { key: "C", text: t`The population there is always too small`, correct: false, misconceptionId: "C04-M2", value: "population_there_always" },
        { key: "D", text: t`Trade costs more without ports of its own`, correct: true, value: "trade_costs_more" },
      ],
      solution: {
        steps: [
          t`The cheapest transport for heavy goods is by sea.`,
          t`A landlocked country must cross another country to reach a port.`,
          t`So its trade is slower and costs more.`,
        ],
        figure: whole(F.placesMap),
      },
    },
    {
      id: "C04-Q3",
      source: { kind: "authored" },
      stem: t`Region A has 70 dependents for every 100 workers; region B has 40. Other things being equal, which can invest more?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`A, as it has more people in all`, correct: false, misconceptionId: "C04-M2", value: "has_more_people" },
        { key: "B", text: t`Both alike, as people make no difference`, correct: false, misconceptionId: "C04-M4", value: "both_alike_people" },
        { key: "C", text: t`B, as fewer dependents must be supported`, correct: true, value: "b_fewer_dependents" },
        { key: "D", text: t`A, as more dependents bring in more money`, correct: false, misconceptionId: "C04-M5", value: "more_dependents_bring" },
      ],
      solution: {
        steps: [
          t`Dependents are the young and the old who do not earn.`,
          t`Workers must pay for their food, schooling and care.`,
          t`B has fewer of them for each worker, so more can be saved and invested.`,
        ],
        figure: whole(F.dependency),
      },
    },
    {
      id: "C04-Q4",
      source: { kind: "authored" },
      stem: t`A region has forests, water and minerals but very few people. What is likely?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`It develops fastest, as few people share it`, correct: false, misconceptionId: "C04-M3", value: "develops_fastest_few" },
        { key: "B", text: t`It is developed, as resources are enough`, correct: false, misconceptionId: "C04-M1", value: "developed_resources_enough" },
        { key: "C", text: t`It gains from having many dependents`, correct: false, misconceptionId: "C04-M5", value: "gains_having_many" },
        { key: "D", text: t`Its resources stay largely unused`, correct: true, value: "resources_stay_largely" },
      ],
      solution: {
        steps: [
          t`Resources need workers, skill and transport.`,
          t`With very few people there is not enough labour.`,
          t`So the region may stay undeveloped.`,
        ],
        figure: whole(F.populationIdea),
      },
    },
    {
      id: "C04-Q5",
      source: { kind: "authored" },
      stem: t`How does land use usually change as a region develops?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`Land use stays as the relief first made it`, correct: false, misconceptionId: "C04-M4", value: "land_use_stays" },
        { key: "B", text: t`Land under homes, factories and services grows`, correct: true, value: "land_under_homes" },
        { key: "C", text: t`More land is left as forest with minerals`, correct: false, misconceptionId: "C04-M1", value: "more_land_left" },
        { key: "D", text: t`More people move out to farms each year`, correct: false, misconceptionId: "C04-M2", value: "more_people_move" },
      ],
      solution: {
        steps: [
          t`Work shifts from farms to factories and services.`,
          t`These need buildings, roads and houses.`,
          t`So the share of farmland falls near towns.`,
        ],
        figure: whole(F.landUse),
      },
    },
    {
      id: "C04-Q6",
      source: { kind: "authored" },
      stem: t`Which mix is most helpful to a region's development?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`Good resources and a skilled, healthy population`, correct: true, value: "good_resources_skilled" },
        { key: "B", text: t`Large resources, whoever lives there`, correct: false, misconceptionId: "C04-M1", value: "large_resources_whoever" },
        { key: "C", text: t`The largest possible population, skilled or not`, correct: false, misconceptionId: "C04-M2", value: "largest_possible_population" },
        { key: "D", text: t`The smallest possible population, on rich land`, correct: false, misconceptionId: "C04-M3", value: "smallest_possible_population" },
      ],
      solution: {
        steps: [
          t`Resources are the material and people are the users.`,
          t`Skill and health decide how well they are used.`,
          t`Development needs both sides together.`,
        ],
        figure: whole(F.japanWorked),
      },
    },
  ],
};
