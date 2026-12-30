import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c03: Concept = {
  id: "C03",
  status: "approved",
  hook: {
    prompt: t`Mumbai has a port, banks, film studios, mills and the state's offices. Is it a transport, commercial, industrial or administrative city?`,
    reveal: t`All of these, as every large city is. We name it after its strongest function, trade and finance, and call it a commercial city.`,
  },
  explanation: {
    intuition: [
      t`A town often begins with one job: a port, a fort, a temple.`,
      t`As it grows, it adds others: trade, factories, colleges. It becomes **multi-functional**.`,
    ],
    formal: [
      {
        title: "Named after the main function",
        points: [
          t`**Administrative:** offices of government. Delhi.`,
          t`**Industrial:** factories. Jamshedpur.`,
          t`**Commercial** and **transport:** trade, as in Mumbai, and ports, as at Kandla.`,
          t`**Mining:** Dhanbad.`,
          t`**Educational:** Kota. **Cantonment:** army towns such as Deolali.`,
          t`**Religious:** Varanasi. **Tourism:** Ooty.`,
        ],
        figure: F.functionMap,
      },
      {
        title: "Grouped by population",
        points: [
          t`The Census of India puts towns in six classes, from Class VI (below 5,000) up.`,
          t`**Class I** towns have one lakh people or more.`,
          t`A **metropolitan city** has ten lakh or more.`,
          t`A **mega city** has one crore or more, such as Mumbai or Delhi.`,
        ],
        figure: F.sizeClasses,
      },
    ],
    worked: {
      prompt: t`Nashik is known for its temples and the Kumbh Mela. It also has large factories, colleges and markets. How would you classify it?`,
      steps: [
        t`Its best-known function is religious.`,
        t`But it is also industrial, educational and commercial: it is multi-functional.`,
      ],
      answer: t`A religious town that has become multi-functional.`,
      figure: F.nashikWorked,
    },
    figure: F.multiFunction,
    visualSpec: t`A town with several functions; India's towns by main function on a map; the Census size classes`,
  },
  misconceptions: [
    {
      id: "C03-M1",
      mistake: "Thinks a town has only one function.",
      remediation: "A growing town takes on more and more functions. Its class name gives only the main one.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M2",
      mistake: "Matches a town with the wrong main function.",
      remediation: "Ask what the town is best known for: steel in Jamshedpur, coal in Dhanbad, temples in Varanasi, government in Delhi.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M3",
      mistake: "Confuses the size class of a town with its function.",
      remediation: "Metropolitan and mega city describe population. Administrative or mining describes function.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M4",
      mistake: "Muddles the population limits of metropolitan and mega cities.",
      remediation: "Class I starts at one lakh, a metropolitan city at ten lakh and a mega city at one crore.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C03-Q1",
      source: { kind: "authored" },
      stem: t`As a town grows into a city, its functions usually`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`change from mining to religious`, correct: false, misconceptionId: "C03-M2", value: "change_mining_religious" },
        { key: "B", text: t`depend only on its size class`, correct: false, misconceptionId: "C03-M3", value: "depend_only_size" },
        { key: "C", text: t`increase in number`, correct: true, value: "increase_number_3" },
        { key: "D", text: t`stay limited to a single one`, correct: false, misconceptionId: "C03-M1", value: "stay_limited_single" },
      ],
      solution: {
        steps: [
          t`More people need more kinds of services.`,
          t`Trade, industry, education and administration are added one after another.`,
          t`So large cities are multi-functional.`,
        ],
        figure: whole(F.multiFunction),
      },
    },
    {
      id: "C03-Q2",
      source: { kind: "authored" },
      stem: t`Which town is matched correctly with its main function?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`Varanasi: mega city`, correct: false, misconceptionId: "C03-M3", value: "varanasi_mega_city" },
        { key: "B", text: t`Mumbai: a port only`, correct: false, misconceptionId: "C03-M1", value: "mumbai_port_only" },
        { key: "C", text: t`Jamshedpur: industrial`, correct: true, value: "jamshedpur_industrial_3" },
        { key: "D", text: t`Dhanbad: tourism`, correct: false, misconceptionId: "C03-M2", value: "dhanbad_tourism_3" },
      ],
      solution: {
        steps: [
          t`Jamshedpur grew round its steel works.`,
          t`Dhanbad is a coal-mining town and Varanasi a religious one.`,
          t`Mumbai has a port but also trade, industry and administration.`,
        ],
        figure: whole(F.functionMap),
      },
    },
    {
      id: "C03-Q3",
      source: { kind: "authored" },
      stem: t`A town has a large army camp around which shops and schools have grown. Its main function makes it a`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`religious town`, correct: false, misconceptionId: "C03-M2", value: "religious_town_3" },
        { key: "B", text: t`Class I town`, correct: false, misconceptionId: "C03-M3", value: "class_i_town" },
        { key: "C", text: t`town with one function only`, correct: false, misconceptionId: "C03-M1", value: "town_one_function" },
        { key: "D", text: t`cantonment town`, correct: true, value: "cantonment_town_3" },
      ],
      solution: {
        steps: [
          t`A cantonment is a place where troops are stationed.`,
          t`The town grew because of the army camp.`,
          t`The shops and schools are added functions.`,
        ],
        figure: whole(F.functionMap),
      },
    },
    {
      id: "C03-Q4",
      source: { kind: "authored" },
      stem: t`A city has 32 lakh people. By the Indian Census it is a`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`commercial city`, correct: false, misconceptionId: "C03-M3", value: "commercial_city_3" },
        { key: "B", text: t`cantonment`, correct: false, misconceptionId: "C03-M2", value: "cantonment_answer_3" },
        { key: "C", text: t`metropolitan city`, correct: true, value: "metropolitan_city_3" },
        { key: "D", text: t`mega city`, correct: false, misconceptionId: "C03-M4", value: "mega_city_3" },
      ],
      solution: {
        steps: [
          t`A metropolitan city has ten lakh people or more.`,
          t`A mega city needs one crore, that is, a hundred lakh.`,
          t`32 lakh is above the first limit and below the second.`,
        ],
        figure: whole(F.sizeClasses),
      },
    },
    {
      id: "C03-Q5",
      source: { kind: "authored" },
      stem: t`On what basis is a city called a mega city?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`Its population of one crore or more`, correct: true, value: "population_one_crore" },
        { key: "B", text: t`Its population of ten lakh or more`, correct: false, misconceptionId: "C03-M4", value: "population_ten_lakh" },
        { key: "C", text: t`Its function as a centre of government`, correct: false, misconceptionId: "C03-M3", value: "function_centre_government" },
        { key: "D", text: t`Its factories, mines and markets`, correct: false, misconceptionId: "C03-M2", value: "factories_mines_markets" },
      ],
      solution: {
        steps: [
          t`Mega city is a size class.`,
          t`The limit is one crore people.`,
          t`Its functions are described by other words, such as commercial.`,
        ],
        figure: whole(F.sizeClasses),
      },
    },
    {
      id: "C03-Q6",
      source: { kind: "authored" },
      stem: t`Pune is called an educational city. This means that`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`education is its best-known function among many`, correct: true, value: "education_best_known" },
        { key: "B", text: t`nothing but education is carried on there`, correct: false, misconceptionId: "C03-M1", value: "nothing_but_education" },
        { key: "C", text: t`it has less than one lakh people living in it`, correct: false, misconceptionId: "C03-M3", value: "has_less_than" },
        { key: "D", text: t`it is mainly a mining town with a few schools`, correct: false, misconceptionId: "C03-M2", value: "mainly_mining_town" },
      ],
      solution: {
        steps: [
          t`Pune also has industries, an army base and trade.`,
          t`It is best known for its colleges and universities.`,
          t`The name picks out the dominant function, not the only one.`,
        ],
        figure: whole(F.multiFunction),
      },
    },
  ],
};
