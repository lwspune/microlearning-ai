import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c03: Concept = {
  id: "C03",
  status: "approved",
  hook: {
    prompt: t`A village says its wells are drying up. How would a geographer find out whether it is true, and why?`,
    reveal: t`By measuring many wells, mapping the results, comparing them with rainfall, and then explaining the pattern. These are skills you can learn.`,
  },
  explanation: {
    intuition: [
      t`First **observe**, and **collect** data.`,
      t`Then **organise** it, and show it in maps and graphs.`,
      t`Then **analyse** it, explain it and **report** the findings.`,
    ],
    formal: [
      {
        title: "Collecting data",
        points: [
          t`Field surveys, photographs from the air and satellite images all give data.`,
          t`Land is surveyed with instruments, today often linked to GPS.`,
        ],
        figure: F.dataSources,
      },
      {
        title: "Showing data",
        points: [
          t`A table is hard to read quickly. A graph or a map shows the pattern.`,
          t`Here the monsoon months stand out at once.`,
        ],
        figure: F.tableToGraph,
      },
      {
        title: "Analysing data",
        points: [
          t`Do two things rise and fall together?`,
          t`Statistical methods, such as correlation, measure how closely they do.`,
        ],
        figure: F.stats,
      },
      {
        title: "Why this makes geography scientific",
        points: [
          t`Its answers rest on evidence, not opinion.`,
          t`The data is measured first and compared later.`,
          t`So others can check the result.`,
        ],
        figure: F.wellWhole,
      },
    ],
    worked: {
      prompt: t`Plan a study to find out why the wells of a village are drying up.`,
      steps: [
        t`Collect: measure the water level in 30 wells.`,
        t`Organise and show: make a table and a map.`,
        t`Analyse: compare the levels with rainfall and with the water pumped.`,
        t`Report: write the findings for the village.`,
      ],
      answer: t`Measure, map, compare, report.`,
      figure: F.wellWorked,
    },
    figure: F.skillChain,
    visualSpec: t`Six skills in a chain; three sources of data; a rain graph; a scatter of points; a study of wells`,
  },
  misconceptions: [
    {
      id: "C03-M1",
      mistake: "Thinks a geographer's main skill is remembering names.",
      remediation: "The skills are observing, collecting, mapping, analysing and explaining.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M2",
      mistake: "Analyses or concludes before collecting any data.",
      remediation: "Data comes first. A conclusion without evidence is only a guess.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M3",
      mistake: "Mixes up collecting data with showing it.",
      remediation: "Surveys and satellite images collect data. Graphs and maps show it.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M4",
      mistake: "Thinks satellite images have made field surveys useless.",
      remediation: "Images show a wide area; surveys check details on the ground. Both are used.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C03-Q1",
      source: { kind: "authored" },
      stem: t`Which comes first in a geographer's study?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`Drawing the graph`, correct: false, misconceptionId: "C03-M3", value: "drawing_graph_3" },
        { key: "B", text: t`Learning the names by heart`, correct: false, misconceptionId: "C03-M1", value: "learning_names_heart" },
        { key: "C", text: t`Observing and collecting data`, correct: true, value: "observing_collecting_data" },
        { key: "D", text: t`Writing the conclusion`, correct: false, misconceptionId: "C03-M2", value: "writing_conclusion_3" },
      ],
      solution: {
        steps: [
          t`A graph needs data, and a conclusion needs analysis.`,
          t`So data must be gathered first.`,
          t`It begins with observation.`,
        ],
        figure: whole(F.skillChain),
      },
    },
    {
      id: "C03-Q2",
      source: { kind: "authored" },
      stem: t`Which of these is a way of **showing** data?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`A satellite image in place of any survey`, correct: false, misconceptionId: "C03-M4", value: "satellite_image_place" },
        { key: "B", text: t`A list of names to learn`, correct: false, misconceptionId: "C03-M1", value: "list_names_learn" },
        { key: "C", text: t`A bar graph`, correct: true, value: "bar_graph_3" },
        { key: "D", text: t`A field survey`, correct: false, misconceptionId: "C03-M3", value: "field_survey_3" },
      ],
      solution: {
        steps: [
          t`A field survey and an image bring data in.`,
          t`A graph sets it out so that a pattern can be seen.`,
          t`So the bar graph represents data.`,
        ],
        figure: whole(F.tableToGraph),
      },
    },
    {
      id: "C03-Q3",
      source: { kind: "authored" },
      stem: t`Why do geographers still walk over an area that satellites have photographed?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`They need not: images have replaced surveys`, correct: false, misconceptionId: "C03-M4", value: "need_not_images" },
        { key: "B", text: t`To draw their graphs out in the open air`, correct: false, misconceptionId: "C03-M3", value: "draw_graphs_out" },
        { key: "C", text: t`To memorise the names of its villages`, correct: false, misconceptionId: "C03-M1", value: "memorise_names_villages" },
        { key: "D", text: t`To check details that the image cannot show`, correct: true, value: "check_details_image" },
      ],
      solution: {
        steps: [
          t`An image shows a forest, but not who uses it or what lives there.`,
          t`A survey on the ground adds this and checks the image.`,
          t`The two methods support each other.`,
        ],
        figure: whole(F.dataSources),
      },
    },
    {
      id: "C03-Q4",
      source: { kind: "authored" },
      stem: t`The graph shows monthly rain in a town. When is the rainy season?`,
      figure: F.tableStem,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`January to April, where data was collected`, correct: false, misconceptionId: "C03-M3", value: "january_april_where" },
        { key: "B", text: t`It must be learnt by heart, not read`, correct: false, misconceptionId: "C03-M1", value: "must_learnt_heart" },
        { key: "C", text: t`June to September`, correct: true, value: "june_september_3" },
        { key: "D", text: t`It cannot be told until a report is written`, correct: false, misconceptionId: "C03-M2", value: "cannot_told_until" },
      ],
      solution: {
        steps: [
          t`The bars are short from January to May.`,
          t`They rise sharply in June and stay high to September.`,
          t`So the graph shows the rainy season at a glance.`,
        ],
        figure: whole(F.tableToGraph),
      },
    },
    {
      id: "C03-Q5",
      source: { kind: "authored" },
      stem: t`Which skill finds out whether literacy and income rise together in twenty districts?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`Analysis with statistics`, correct: true, value: "analysis_statistics_3" },
        { key: "B", text: t`Collection of photographs`, correct: false, misconceptionId: "C03-M3", value: "collection_photographs_3" },
        { key: "C", text: t`A conclusion made before the data`, correct: false, misconceptionId: "C03-M2", value: "conclusion_made_before" },
        { key: "D", text: t`Naming all twenty districts`, correct: false, misconceptionId: "C03-M1", value: "naming_all_twenty" },
      ],
      solution: {
        steps: [
          t`Two sets of figures must be compared.`,
          t`Correlation measures how closely they move together.`,
          t`This is statistical analysis.`,
        ],
        figure: whole(F.stats),
      },
    },
    {
      id: "C03-Q6",
      source: { kind: "authored" },
      stem: t`Why is geography called a scientific subject?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`Its findings rest on data that others can check`, correct: true, value: "findings_rest_data" },
        { key: "B", text: t`It has a long list of names to remember`, correct: false, misconceptionId: "C03-M1", value: "has_long_list" },
        { key: "C", text: t`Its answers are decided before the study`, correct: false, misconceptionId: "C03-M2", value: "answers_decided_before" },
        { key: "D", text: t`It uses only satellites and never the field`, correct: false, misconceptionId: "C03-M4", value: "uses_only_satellites" },
      ],
      solution: {
        steps: [
          t`Geographers observe, measure and record.`,
          t`They analyse the data and give reasons.`,
          t`Anyone can repeat the work and test the result.`,
        ],
        figure: whole(F.wellWhole),
      },
    },
  ],
};
