import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`From an aeroplane, one village looks like a bead string and another like a ring. What made the shapes?`,
    reveal: t`The land and the lines of movement. The string follows a road or a river; the ring goes round a lake that gives everyone water.`,
  },
  explanation: {
    intuition: [
      t`**Linear:** in a line along a road, railway, canal or river.`,
      t`**Rectangular:** in straight rows, parallel to each other, as in planned cities.`,
      t`**Circular:** round a lake.`,
      t`**Radial:** spreading out from a central point.`,
      t`**Triangular:** where two rivers or roads meet, or on a point of the coast.`,
      t`**Patternless:** no order; houses fill whatever space there is.`,
    ],
    formal: [
      {
        title: "Linear, seen from space",
        points: [
          t`The houses follow the road.`,
          t`If the road or river bends, the line of houses bends with it.`,
        ],
        figure: F.linear,
      },
      {
        title: "Circular: water at the centre",
        points: [
          t`Houses crowd close round the lake.`,
          t`Everyone wants to be near the water.`,
        ],
        figure: F.circular,
      },
      {
        title: "Radial: a centre with many roads",
        points: [
          t`Settlement grows outward from a central object, such as a temple, a fort or a crossing.`,
          t`The centre plays an important part in the town's growth.`,
        ],
        figure: F.radial,
      },
      {
        title: "Triangular: hemmed in on two sides",
        points: [
          t`Here the sea bounds the land on two sides, so buildings fill the point between.`,
          t`The meeting of two rivers or roads gives the same shape.`,
        ],
        figure: F.triangular,
      },
      {
        title: "Rectangular: planned in rows",
        points: [
          t`Streets run in straight lines and cross at right angles.`,
          t`Such order usually means the city was planned.`,
        ],
        figure: F.rectangular,
      },
      {
        title: "Patternless: growth without a plan",
        points: [
          t`As population rises, houses are built wherever there is space.`,
          t`The result has no clear shape.`,
        ],
        figure: F.patternless,
      },
    ],
    worked: {
      prompt: t`A village has houses close together along both banks of a canal. Give its type and its pattern.`,
      steps: [
        t`Type asks how far apart the houses are. They are close together: compact.`,
        t`Pattern asks what shape they make. They follow the canal: linear.`,
      ],
      answer: t`A compact settlement with a linear pattern.`,
      figure: F.typeOrPattern,
    },
    figure: F.sixPatterns,
    visualSpec: t`Six small plans, then the book's satellite picture for each pattern`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Mixes up the type of a settlement with its pattern.",
      remediation: "Type is about spacing (compact, dispersed). Pattern is about shape (linear, circular).",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C02-M2",
      mistake: "Swaps circular and radial patterns.",
      remediation: "Circular settlements ring a lake. Radial ones spread along roads that run out from a centre.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M3",
      mistake: "Calls any settlement with a road or river in it linear.",
      remediation: "Linear means the houses follow the line. Where two rivers or roads meet, houses fill the angle: triangular.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M4",
      mistake: "Thinks a crowded, haphazard town is rectangular because it is built up.",
      remediation: "Rectangular needs straight parallel rows, as in a planned city. Haphazard growth is patternless.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "authored" },
      stem: t`Which pattern does this satellite picture show?`,
      figure: F.circular,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`Circular`, correct: true, value: "circular_answer_3" },
        { key: "B", text: t`Radial`, correct: false, misconceptionId: "C02-M2", value: "radial_answer_3" },
        { key: "C", text: t`Linear`, correct: false, misconceptionId: "C02-M3", value: "linear_answer_3" },
        { key: "D", text: t`Rectangular`, correct: false, misconceptionId: "C02-M4", value: "rectangular_answer_3" },
      ],
      solution: {
        steps: [
          t`The dark green patch in the middle is a lake.`,
          t`The houses crowd round it on every side.`,
          t`That is a circular pattern.`,
        ],
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "authored" },
      stem: t`Which pattern does this satellite picture show?`,
      figure: F.radial,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`Circular`, correct: false, misconceptionId: "C02-M2", value: "circular_answer_3" },
        { key: "B", text: t`Rectangular`, correct: false, misconceptionId: "C02-M4", value: "rectangular_answer_3" },
        { key: "C", text: t`Dispersed`, correct: false, misconceptionId: "C02-M1", value: "dispersed_answer_3" },
        { key: "D", text: t`Radial`, correct: true, value: "radial_answer_3" },
      ],
      solution: {
        steps: [
          t`Roads run out from the centre in every direction.`,
          t`The buildings follow them outward.`,
          t`That is a radial pattern. Dispersed is a type, not a pattern.`,
        ],
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "authored" },
      stem: t`A settlement grows in the angle where two rivers meet. What pattern is it likely to have?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`Rectangular`, correct: false, misconceptionId: "C02-M4", value: "rectangular_answer_3" },
        { key: "B", text: t`Triangular`, correct: true, value: "triangular_answer_3" },
        { key: "C", text: t`Linear`, correct: false, misconceptionId: "C02-M3", value: "linear_answer_3" },
        { key: "D", text: t`Radial`, correct: false, misconceptionId: "C02-M2", value: "radial_answer_3" },
      ],
      solution: {
        steps: [
          t`The rivers bound the land on two sides.`,
          t`Houses fill the angle between them.`,
          t`This gives a triangular pattern, as at a point on the coast.`,
        ],
        figure: whole(F.sixPatterns),
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "authored" },
      stem: t`What do the terms compact and linear tell you about a settlement?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`Compact means planned, and linear unplanned`, correct: false, misconceptionId: "C02-M4", value: "compact_means_planned" },
        { key: "B", text: t`Compact is its type, and linear its pattern`, correct: true, value: "compact_type_linear" },
        { key: "C", text: t`Compact is its pattern, and linear its type`, correct: false, misconceptionId: "C02-M1", value: "compact_pattern_linear" },
        { key: "D", text: t`Compact means it is on a road, linear on a river`, correct: false, misconceptionId: "C02-M3", value: "compact_means_road" },
      ],
      solution: {
        steps: [
          t`Compact describes the spacing of the houses: a type.`,
          t`Linear describes the shape they form: a pattern.`,
          t`One settlement can be both.`,
        ],
        figure: whole(F.typeOrPattern),
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "authored" },
      stem: t`Which pattern is most often found in a planned city?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`Isolated, with houses far from each other`, correct: false, misconceptionId: "C02-M1", value: "isolated_houses_far" },
        { key: "B", text: t`Rectangular, with streets in parallel rows`, correct: true, value: "rectangular_streets_parallel" },
        { key: "C", text: t`Patternless, with houses in every open space`, correct: false, misconceptionId: "C02-M4", value: "patternless_houses_every" },
        { key: "D", text: t`Circular, with houses packed round a lake`, correct: false, misconceptionId: "C02-M2", value: "circular_houses_packed" },
      ],
      solution: {
        steps: [
          t`Planners lay out straight streets that cross at right angles.`,
          t`The blocks of houses form parallel rows.`,
          t`This is a rectangular pattern.`,
        ],
        figure: whole(F.rectangular),
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "authored" },
      stem: t`Many people settle along a new highway, and houses line both its sides for two kilometres. This pattern is`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`linear`, correct: true, value: "linear_answer_3" },
        { key: "B", text: t`compact`, correct: false, misconceptionId: "C02-M1", value: "compact_answer_3" },
        { key: "C", text: t`triangular`, correct: false, misconceptionId: "C02-M3", value: "triangular_answer_3" },
        { key: "D", text: t`radial`, correct: false, misconceptionId: "C02-M2", value: "radial_answer_3" },
      ],
      solution: {
        steps: [
          t`The houses follow one line, the highway.`,
          t`A settlement along a road, railway, canal or river is linear.`,
          t`Compact would describe the spacing, not the shape.`,
        ],
        figure: whole(F.linear),
      },
    },
  ],
};
