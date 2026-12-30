import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`A desert gets almost no rain. One person says nobody can farm there. Another digs a canal and grows wheat. Who is right?`,
    reveal: t`Geographers have argued over this for a long time. The first view is called determinism and the second possibilism.`,
  },
  explanation: {
    intuition: [
      t`A geographer asks **where** a thing is, and **what** it is.`,
      t`**When** did it come to be, and how has it changed?`,
      t`**Why** is it there? This is the search for cause and effect.`,
    ],
    formal: [
      {
        title: "Space and time",
        points: [
          t`Geography studies **space**: how things are spread over an area.`,
          t`It also studies **time**: how they change. So geography is **dynamic**.`,
        ],
        figure: F.spaceTime,
      },
      {
        title: "Cause and effect",
        points: [
          t`Heavy rain and clay soil hold water.`,
          t`So rice grows there, and rice mills follow.`,
        ],
        figure: F.causeEffect,
      },
      {
        title: "Hecataeus: the first description",
        points: [
          t`Hecataeus, a Greek, wrote **Ges Periodos** (description of the earth) before the end of the 6th century BC.`,
          t`It described the Mediterranean lands and gave a general outline of the known world.`,
        ],
        figure: F.hecataeus,
      },
      {
        title: "Strabo: seventeen volumes",
        points: [
          t`Strabo, in the Roman Empire, wrote **Geographica** in 17 volumes. Ptolemy's *Geography* included an atlas.`,
          t`Your book prints the captions of these two maps the wrong way round.`,
        ],
        figure: F.strabo,
      },
      {
        title: "Two views: dualism",
        points: [
          t`**Determinism:** nature decides how people live.`,
          t`**Possibilism:** nature offers choices, and people choose.`,
          t`Having two opposite approaches is called **dualism**.`,
        ],
        figure: F.dualism,
      },
    ],
    worked: {
      prompt: t`Name the view. (a) No rain falls here, so no one can farm. (b) We dug a canal, and now wheat grows.`,
      steps: [
        t`(a) Nature has the last word: determinism.`,
        t`(b) People found a way to use the land: possibilism.`,
      ],
      answer: t`(a) determinism; (b) possibilism.`,
      figure: F.desertWorked,
    },
    figure: F.questions,
    visualSpec: t`Four questions round a place; a town growing on three maps; a chain of causes; two old maps of the world; two opposite views`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Swaps determinism and possibilism.",
      remediation: "Determinism: nature decides. Possibilism: people choose among possibilities.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M2",
      mistake: "Thinks geography only lists places and names.",
      remediation: "It also asks why things are where they are, and how they change.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M3",
      mistake: "Thinks places and patterns stay the same, so geography is static.",
      remediation: "Towns, climates and landforms change with time. Geography is dynamic.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M4",
      mistake: "Matches an ancient book with the wrong writer.",
      remediation: "Hecataeus: Ges Periodos. Strabo: Geographica, 17 volumes. Ptolemy: Geography.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "authored" },
      stem: t`The view that man dominates nature and can choose is called`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`possibilism`, correct: true, value: "possibilism_answer_3" },
        { key: "B", text: t`determinism`, correct: false, misconceptionId: "C02-M1", value: "determinism_answer_3" },
        { key: "C", text: t`a static view`, correct: false, misconceptionId: "C02-M3", value: "static_view_3" },
        { key: "D", text: t`Strabo's Ges Periodos`, correct: false, misconceptionId: "C02-M4", value: "strabo_s_ges" },
      ],
      solution: {
        steps: [
          t`Nature offers several possibilities.`,
          t`People choose among them with skill and technology.`,
          t`This view is possibilism. Determinism says that nature decides.`,
        ],
        figure: whole(F.dualism),
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "authored" },
      stem: t`Who wrote Geographica, a work of 17 volumes?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`Hecataeus`, correct: false, misconceptionId: "C02-M4", value: "hecataeus_answer_3" },
        { key: "B", text: t`No one: the earth has not changed`, correct: false, misconceptionId: "C02-M3", value: "no_one_earth" },
        { key: "C", text: t`A list of places without an author`, correct: false, misconceptionId: "C02-M2", value: "list_places_without" },
        { key: "D", text: t`Strabo`, correct: true, value: "strabo_answer_3" },
      ],
      solution: {
        steps: [
          t`Hecataeus wrote Ges Periodos.`,
          t`Ptolemy wrote Geography, with an atlas.`,
          t`The 17-volume Geographica is by Strabo.`,
        ],
        figure: whole(F.strabo),
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "authored" },
      stem: t`Why is geography called dynamic?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`It holds that nature decides all of human life`, correct: false, misconceptionId: "C02-M1", value: "holds_nature_decides" },
        { key: "B", text: t`What it studies changes over space and time`, correct: true, value: "what_studies_changes" },
        { key: "C", text: t`Its facts were fixed long ago by the Greeks`, correct: false, misconceptionId: "C02-M3", value: "facts_fixed_long" },
        { key: "D", text: t`It lists more place names than other subjects`, correct: false, misconceptionId: "C02-M2", value: "lists_more_place" },
      ],
      solution: {
        steps: [
          t`Population, towns, weather and landforms keep changing.`,
          t`Geographers study these changes.`,
          t`So the subject is dynamic, not static.`,
        ],
        figure: whole(F.spaceTime),
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "authored" },
      stem: t`Why is geography called dualistic?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`It gives each place two names`, correct: false, misconceptionId: "C02-M2", value: "gives_each_place" },
        { key: "B", text: t`It has pairs of opposite approaches`, correct: true, value: "has_pairs_opposite" },
        { key: "C", text: t`It was founded by two Greek writers`, correct: false, misconceptionId: "C02-M4", value: "founded_two_greek" },
        { key: "D", text: t`It studies two places that never change`, correct: false, misconceptionId: "C02-M3", value: "studies_two_places" },
      ],
      solution: {
        steps: [
          t`Some geographers stress nature and others stress people.`,
          t`Some study a whole region, and others one topic everywhere.`,
          t`Such pairs of approaches are called dualism.`,
        ],
        figure: whole(F.dualism),
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "authored" },
      stem: t`Which is a question of cause and effect?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`Which book did Ptolemy write?`, correct: false, misconceptionId: "C02-M4", value: "which_book_did" },
        { key: "B", text: t`Why is rice grown in this valley?`, correct: true, value: "why_rice_grown" },
        { key: "C", text: t`What is the name of this valley?`, correct: false, misconceptionId: "C02-M2", value: "what_name_this" },
        { key: "D", text: t`Which fact about it can never change?`, correct: false, misconceptionId: "C02-M3", value: "which_fact_about" },
      ],
      solution: {
        steps: [
          t`Cause and effect asks for a reason.`,
          t`Rice grows there because of water, soil and warmth.`,
          t`A name alone explains nothing.`,
        ],
        figure: whole(F.causeEffect),
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "authored" },
      stem: t`People in a cold land heat glasshouses and grow tomatoes all winter. Which view does this support?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`Possibilism, as people overcame a limit`, correct: true, value: "possibilism_people_overcame" },
        { key: "B", text: t`Determinism, as people overcame a limit`, correct: false, misconceptionId: "C02-M1", value: "determinism_people_overcame" },
        { key: "C", text: t`Neither, as climates never change`, correct: false, misconceptionId: "C02-M3", value: "neither_climates_never" },
        { key: "D", text: t`Neither, as geography only names places`, correct: false, misconceptionId: "C02-M2", value: "neither_geography_only" },
      ],
      solution: {
        steps: [
          t`Nature made the winter too cold for tomatoes.`,
          t`People used technology to get round it.`,
          t`Choosing a way in spite of nature is possibilism.`,
        ],
        figure: whole(F.desertWorked),
      },
    },
  ],
};
