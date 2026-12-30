import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c06: Concept = {
  id: "C06",
  status: "approved",
  hook: {
    prompt: t`You travel out of a city. First flats, then a factory beside a wheat field, then a village with a mall. Where did the city end?`,
    reveal: t`Nowhere exactly. Between city and countryside lies a strip that is a mixture of both: the rural-urban fringe.`,
  },
  explanation: {
    intuition: [
      t`The city is crowded with buildings.`,
      t`The village has fields and a few houses.`,
      t`Between them lies the **rural-urban fringe**, with features of both. It is a zone of change, not a sharp line.`,
    ],
    formal: [
      {
        title: "How the fringe forms",
        points: [
          t`As a city grows, land at its centre runs short.`,
          t`Buildings spread outward over the farmland. This is **urban sprawl**.`,
          t`The fringe itself moves further out, and more villages fall inside it.`,
        ],
        figure: F.sprawl,
      },
      {
        title: "Two kinds of government",
        points: [
          t`Places close to the main city are run by Municipal Councils and share its better services.`,
          t`Villages further out have Gram Panchayats, and their services are generally poorer.`,
        ],
        figure: F.fringeProblems,
      },
      {
        title: "Suburbs",
        points: [
          t`**Suburbs** are towns near a main city that grew because of it. Bhandup is a suburb of Mumbai.`,
          t`Kalyan and Virar are cities in themselves, but they too grew with Mumbai. Wakad and Hinjawadi are suburbs of Pune.`,
        ],
        figure: F.suburbMap,
      },
    ],
    worked: {
      prompt: t`A village on a highway near a city has some fields left. Others now hold flats and a factory, and many people travel to the city to work. What kind of area is it?`,
      steps: [
        t`It has fields and village houses, which are rural, beside flats and a factory, which are urban.`,
        t`Many people work in the city each day, so it is closely tied to it.`,
      ],
      answer: t`It is part of the rural-urban fringe.`,
      figure: F.fringeWorked,
    },
    figure: F.transect,
    visualSpec: t`A side view from city to village; rings of sprawl; Mumbai's suburbs on a scaled map`,
  },
  misconceptions: [
    {
      id: "C06-M1",
      mistake: "Takes the fringe as a sharp boundary line.",
      remediation: "The fringe is a zone where rural and urban land uses mix. It has no exact edge.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M2",
      mistake: "Takes the fringe as wholly urban or wholly rural.",
      remediation: "It has both: fields beside factories, a Gram Panchayat near a Municipal Council.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M3",
      mistake: "Takes suburbs as separate from the main city's growth.",
      remediation: "Suburbs may be cities in themselves, but they grew because of the main city, and many of their people work there.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M4",
      mistake: "Confuses urban sprawl with movement from cities back to villages, or with taller buildings.",
      remediation: "Sprawl is the outward spread of the city over the land around it.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C06-Q1",
      source: { kind: "authored" },
      stem: t`What is the rural-urban fringe?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`The line on a map where a city ends`, correct: false, misconceptionId: "C06-M1", value: "line_map_where" },
        { key: "B", text: t`The busiest part at the centre of a city`, correct: false, misconceptionId: "C06-M2", value: "busiest_part_centre" },
        { key: "C", text: t`A town that grew far from any large city`, correct: false, misconceptionId: "C06-M3", value: "town_grew_far" },
        { key: "D", text: t`A zone where rural and urban land uses mix`, correct: true, value: "zone_where_rural" },
      ],
      solution: {
        steps: [
          t`It lies between the city and the villages.`,
          t`It has features of both.`,
          t`It is a transition, so no exact line can be drawn.`,
        ],
        figure: whole(F.transect),
      },
    },
    {
      id: "C06-Q2",
      source: { kind: "authored" },
      stem: t`The outward spread of a city over the land around it is called`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`urban sprawl`, correct: true, value: "urban_sprawl_3" },
        { key: "B", text: t`a return to the villages`, correct: false, misconceptionId: "C06-M4", value: "return_villages_3" },
        { key: "C", text: t`the city limit`, correct: false, misconceptionId: "C06-M1", value: "city_limit_3" },
        { key: "D", text: t`a separate city`, correct: false, misconceptionId: "C06-M3", value: "separate_city_3" },
      ],
      solution: {
        steps: [
          t`As a city needs more land, it builds on the farmland at its edge.`,
          t`The built-up area grows outward.`,
          t`This is urban sprawl.`,
        ],
        figure: whole(F.sprawl),
      },
    },
    {
      id: "C06-Q3",
      source: { kind: "authored" },
      stem: t`Kalyan and Virar are called suburbs of Mumbai because`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`they developed as a result of Mumbai's growth`, correct: true, value: "developed_result_mumbai" },
        { key: "B", text: t`they grew up with no link to Mumbai at all`, correct: false, misconceptionId: "C06-M3", value: "grew_up_no" },
        { key: "C", text: t`they are wholly rural places near Mumbai`, correct: false, misconceptionId: "C06-M2", value: "wholly_rural_places" },
        { key: "D", text: t`they are streets of tall towers in old Mumbai`, correct: false, misconceptionId: "C06-M4", value: "streets_tall_towers" },
      ],
      solution: {
        steps: [
          t`Both are cities in themselves.`,
          t`They grew because Mumbai grew, and are tied to it by trains and work.`,
          t`That makes them suburbs.`,
        ],
        figure: whole(F.suburbMap),
      },
    },
    {
      id: "C06-Q4",
      source: { kind: "authored" },
      stem: t`Which sight is most typical of the rural-urban fringe?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`A wall with the city inside and farms outside`, correct: false, misconceptionId: "C06-M1", value: "wall_city_inside" },
        { key: "B", text: t`A block of flats beside a field of crops`, correct: true, value: "block_flats_beside" },
        { key: "C", text: t`Only fields and forest for many kilometres`, correct: false, misconceptionId: "C06-M2", value: "only_fields_forest" },
        { key: "D", text: t`Only office towers rising in the city centre`, correct: false, misconceptionId: "C06-M4", value: "only_office_towers" },
      ],
      solution: {
        steps: [
          t`The fringe is a mixture of land uses.`,
          t`A field is rural and a block of flats is urban.`,
          t`Seeing them side by side shows land in the middle of change.`,
        ],
        figure: whole(F.transect),
      },
    },
    {
      id: "C06-Q5",
      source: { kind: "authored" },
      stem: t`What usually happens to farmland in the fringe as a city grows?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`It is turned into housing and industry`, correct: true, value: "turned_into_housing" },
        { key: "B", text: t`It is left alone, as cities grow only upward`, correct: false, misconceptionId: "C06-M4", value: "left_alone_cities" },
        { key: "C", text: t`It stays rural, as all the fringe is rural`, correct: false, misconceptionId: "C06-M2", value: "stays_rural_all" },
        { key: "D", text: t`It is untouched, as suburbs need no land`, correct: false, misconceptionId: "C06-M3", value: "untouched_suburbs_need" },
      ],
      solution: {
        steps: [
          t`The city needs land for houses, factories and roads.`,
          t`The nearest open land is the farmland of the fringe.`,
          t`So its use changes from agricultural to urban.`,
        ],
        figure: whole(F.sprawl),
      },
    },
    {
      id: "C06-Q6",
      source: { kind: "authored" },
      stem: t`In the fringe, how do services in villages far from the main city usually compare with those in towns close to it?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`They are better, as suburbs have none`, correct: false, misconceptionId: "C06-M3", value: "better_suburbs_have" },
        { key: "B", text: t`They change exactly at the city line`, correct: false, misconceptionId: "C06-M1", value: "change_exactly_city" },
        { key: "C", text: t`They are generally poorer`, correct: true, value: "generally_poorer_3" },
        { key: "D", text: t`They are the same, as all of it is urban`, correct: false, misconceptionId: "C06-M2", value: "same_all_urban" },
      ],
      solution: {
        steps: [
          t`Towns close to the city share its water, transport and other services.`,
          t`Villages further out are run by Gram Panchayats with less money.`,
          t`So their services are generally of lower quality.`,
        ],
        figure: whole(F.fringeProblems),
      },
    },
  ],
};
