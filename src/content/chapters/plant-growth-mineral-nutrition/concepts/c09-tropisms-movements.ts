import type { Concept } from "../../../types.ts";
import { growthVsTurgor, mimosaFold, seedlingLight, seedlingOnSide, shootBending, tropismTable } from "../figures.ts";

const t = String.raw;

export const c09: Concept = {
  id: "C09",
  status: "approved",
  hook: {
    prompt: t`Tree roots often grow into underground water pipes and block them. How do roots find a pipe in the dark soil?`,
    reveal: t`Roots grow towards moisture: they are positively hydrotropic. Water seeping from a leaking joint draws them to the pipe.`,
  },
  explanation: {
    figure: seedlingLight,
    intuition: [
      t`Plants cannot walk, but their parts move: they bend, coil or fold.`,
      t`A **stimulus** is a change around the plant, such as light, gravity, water, a chemical or touch.`,
      t`A **tropism** is growth towards or away from a stimulus that comes from one direction.`,
      t`Growth **towards** the stimulus is **positive**; growth **away** from it is **negative**.`,
      t`A **nastic movement** is a response whose direction does not depend on where the stimulus comes from.`,
    ],
    formal: [
      {
        title: "Kinds of tropism",
        figure: tropismTable,
        points: [
          t`**Phototropism** is a response to light: shoots grow towards it, roots away from it.`,
          t`**Geotropism** (gravitropism) is a response to gravity: roots grow down, shoots grow up.`,
          t`So roots are positively geotropic, and shoots are negatively geotropic.`,
          t`**Hydrotropism** is a response to water: roots grow towards moisture.`,
          t`**Chemotropism** is a response to a chemical: a pollen tube grows towards the ovule.`,
          t`**Thigmotropism** is a response to touch: the tendrils of a pea plant coil around a support.`,
        ],
      },
      {
        title: "How a shoot bends",
        figure: shootBending,
        points: [
          t`**Auxin**, made at the shoot tip, makes the cells of the shoot grow longer.`,
          t`When light comes from one side, auxin moves to the shaded side of the shoot.`,
          t`Cells on the shaded side then grow longer than cells on the lit side.`,
          t`The longer shaded side makes the shoot curve towards the light.`,
          t`A tendril coils by uneven growth too: the side touching the support grows more slowly.`,
          t`Young sunflower plants turn their heads to follow the sun: a phototropic response.`,
        ],
      },
      {
        title: "Nastic and turgor movements",
        figure: mimosaFold,
        points: [
          t`Touch-me-not, *Mimosa pudica*, folds its leaflets within seconds of a touch.`,
          t`Cells at the base of each leaflet lose water and shrink, so the leaflets fold.`,
          t`No growth is involved: the cells take water back, and the leaflets open again.`,
          t`Plants have no nerves or muscles; the signal passes from cell to cell by electrical and chemical means.`,
          t`Flowers opening in the morning and closing at night are also nastic movements.`,
        ],
      },
      {
        title: "Growth versus turgor movements",
        figure: growthVsTurgor,
        points: [
          t`Tropisms are **growth movements**: slow, taking hours or days, and permanent.`,
          t`**Turgor movements**, as in *Mimosa*, come from cells gaining or losing water.`,
          t`They are fast and reversible.`,
          t`In a tropism, the stimulus's direction decides the direction of the response.`,
          t`In a nastic movement, the response is the same whichever side the stimulus comes from.`,
        ],
      },
    ],
    worked: {
      figure: seedlingOnSide,
      prompt: t`A potted bean seedling is laid on its side and left in a dark cupboard for two days. Which way do its shoot and root bend, and why?`,
      steps: [
        t`In the dark there is no light to respond to; gravity is the main stimulus left.`,
        t`The root is positively geotropic, so its tip curves downwards.`,
        t`The shoot is negatively geotropic, so its tip curves upwards.`,
        t`Both bends are growth movements, so they are slow and stay.`,
      ],
      answer: t`The root curves down and the shoot curves up: both are geotropism`,
    },
    visualSpec: t`A seedling with a lamp that can be dragged around it: auxin dots slide to the shaded side and the shoot curves to the lamp.`,
  },
  misconceptions: [
    {
      id: "C09-M1",
      mistake: "Thinks 'positive' means growing upward, not towards the stimulus.",
      remediation: "Positive means towards the stimulus, negative away from it. Gravity pulls down, so a shoot growing up is negatively geotropic.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M2",
      mistake: "Swaps shoot and root: gives shoots the root's response to light.",
      remediation: "Shoots grow towards light, so they are positively phototropic; roots grow away from it.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M3",
      mistake: "Gives shoots the root's response to water.",
      remediation: "Roots grow towards water; a shoot growing up is responding to gravity, which is negative geotropism.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M4",
      mistake: "Thinks gibberellin, which lengthens stems, causes the bend.",
      remediation: "Gibberellins lengthen the whole stem; a bend needs uneven growth, which auxin gives by collecting on the shaded side.",
      fallback: { kind: "concept", id: "C04" },
    },
    {
      id: "C09-M5",
      mistake: "Thinks cytokinin, a growth promoter, makes the shoot bend.",
      remediation: "Cytokinins promote cell division; the bend to light comes from auxin making shaded-side cells grow longer.",
      fallback: { kind: "concept", id: "C04" },
    },
    {
      id: "C09-M6",
      mistake: "Credits ethylene, the gaseous hormone, with the bend.",
      remediation: "Ethylene ripens fruit; a shoot's bend towards light is controlled by auxin.",
      fallback: { kind: "concept", id: "C04" },
    },
    {
      id: "C09-M7",
      mistake: "Thinks auxin gathers on the lit side, so the lit side grows longer.",
      remediation: "Auxin moves to the shaded side. If the lit side grew longer, the shoot would bend away from the light.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M8",
      mistake: "Thinks auxin slows the growth of shoot cells.",
      remediation: "In a shoot, auxin makes cells grow longer; the shaded side, with more auxin, grows faster, so the shoot curves towards light.",
      fallback: { kind: "concept", id: "C04" },
    },
    {
      id: "C09-M9",
      mistake: "Thinks the bend comes from faster cell division on the lit side.",
      remediation: "The bend comes from cells growing longer, not dividing: cells on the shaded side elongate more.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M10",
      mistake: "Thinks the sunflower head's turning is a response to gravity.",
      remediation: "The head follows the sun's position, so light is the stimulus: this is phototropism.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M11",
      mistake: "Links every flower movement with chemotropism, as in the pollen tube.",
      remediation: "Chemotropism is growth towards a chemical, such as a pollen tube's growth to the ovule; turning to the sun is phototropism.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M12",
      mistake: "Thinks any movement of a flower is nastic, like flowers opening.",
      remediation: "A nastic movement ignores where the stimulus comes from; the sunflower turns towards the sun, so it is a tropism: phototropism.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M13",
      mistake: "Thinks Mimosa's folding is thigmotropism, like a tendril coiling.",
      remediation: "Thigmotropism is slow, directional growth, as in tendrils. *Mimosa* folds in seconds, by cells losing water, with no growth.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M14",
      mistake: "Thinks plants have nerves and muscles, like animals.",
      remediation: "Plants have no nerves or muscles. The signal passes from cell to cell, and cells at the leaflet bases lose water and shrink.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M15",
      mistake: "Applies the shoot's bending mechanism, auxin moving to one side, to Mimosa.",
      remediation: "Auxin works through growth, which takes hours; *Mimosa* folds in seconds through a change in its cells' water content.",
      fallback: { kind: "concept", id: "C04" },
    },
    {
      id: "C09-M16",
      mistake: "Thinks the pollen tube grows towards moisture.",
      remediation: "The ovule releases chemicals that guide the tube, so its growth is chemotropism. Hydrotropism is roots growing towards water.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M17",
      mistake: "Thinks the pollen tube grows down the style because of gravity.",
      remediation: "The tube reaches the ovule whichever way the flower faces; it follows chemicals from the ovule, which is chemotropism.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M18",
      mistake: "Thinks the pollen tube is guided by touching the style.",
      remediation: "Touch guides tendrils (thigmotropism); the pollen tube follows chemicals released by the ovule, which is chemotropism.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C09-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/plant-biology/2021 Sep d5cdeb58" },
      stem: t`The shoot of a plant grows upward. This shows that the shoot is`,
      verify: { kind: "value", inputs: {  }, params: { q: "shoot_up" } },
      options: [
        { key: "A", text: t`Negatively phototropic`, correct: false, misconceptionId: "C09-M2", value: "neg_phototropic" },
        { key: "B", text: t`Positively hydrotropic`, correct: false, misconceptionId: "C09-M3", value: "pos_hydrotropic" },
        { key: "C", text: t`Negatively geotropic`, correct: true, value: "neg_geotropic" },
        { key: "D", text: t`Positively geotropic`, correct: false, misconceptionId: "C09-M1", value: "pos_geotropic" },
      ],
      solution: {
        steps: [
          t`Gravity pulls downwards, and the shoot grows upwards, away from it.`,
          t`Growth away from a stimulus is negative.`,
          t`So the shoot is negatively geotropic.`,
        ],
      },
    },
    {
      id: "C09-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/plant-biology/practice 8d1df1f2" },
      stem: t`Phototropic movement in a plant is controlled by`,
      verify: { kind: "value", inputs: {  }, params: { q: "photo_hormone" } },
      options: [
        { key: "A", text: t`Auxin`, correct: true, value: "auxin_h" },
        { key: "B", text: t`Gibberellin`, correct: false, misconceptionId: "C09-M4", value: "gibberellin_h" },
        { key: "C", text: t`Cytokinin`, correct: false, misconceptionId: "C09-M5", value: "cytokinin_h" },
        { key: "D", text: t`Ethylene`, correct: false, misconceptionId: "C09-M6", value: "ethylene_h" },
      ],
      solution: {
        steps: [
          t`A shoot bends to light because one side grows longer than the other.`,
          t`Auxin makes shoot cells grow longer, and it collects on the shaded side.`,
          t`So phototropism is controlled by auxin.`,
        ],
      },
    },
    {
      id: "C09-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/plant-biology/practice 02385402" },
      stem: t`A shoot lit from one side bends towards the light because`,
      verify: { kind: "value", inputs: {  }, params: { q: "bend" } },
      options: [
        { key: "A", text: t`auxin collects on the lit side, whose cells grow longer`, correct: false, misconceptionId: "C09-M7", value: "lit_longer" },
        { key: "B", text: t`auxin collects on the shaded side and stops its cells growing`, correct: false, misconceptionId: "C09-M8", value: "shaded_inhibited" },
        { key: "C", text: t`auxin collects on the lit side, whose cells divide faster`, correct: false, misconceptionId: "C09-M9", value: "lit_divide" },
        { key: "D", text: t`auxin collects on the shaded side, whose cells grow longer`, correct: true, value: "shaded_longer" },
      ],
      solution: {
        steps: [
          t`Light from one side makes auxin move to the shaded side.`,
          t`Auxin makes shoot cells grow longer, so the shaded side grows more.`,
          t`The longer shaded side curves the shoot towards the light.`,
        ],
      },
    },
    {
      id: "C09-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/plant-biology/practice 6bd7ae60" },
      stem: t`A young sunflower plant turns its head to follow the sun across the sky. This is an example of`,
      verify: { kind: "value", inputs: {  }, params: { q: "sunflower" } },
      options: [
        { key: "A", text: t`Phototropism`, correct: true, value: "phototropism_r" },
        { key: "B", text: t`Geotropism`, correct: false, misconceptionId: "C09-M10", value: "geotropism_r" },
        { key: "C", text: t`Chemotropism`, correct: false, misconceptionId: "C09-M11", value: "chemotropism_r" },
        { key: "D", text: t`A nastic movement`, correct: false, misconceptionId: "C09-M12", value: "nastic_r" },
      ],
      solution: {
        steps: [
          t`The head turns towards wherever the sun is, so light is the stimulus.`,
          t`A directional growth response to light is phototropism.`,
        ],
      },
    },
    {
      id: "C09-Q5",
      source: { kind: "authored" },
      stem: t`The leaflets of touch-me-not, *Mimosa pudica*, fold within seconds of a touch. How?`,
      verify: { kind: "value", inputs: {  }, params: { q: "mimosa" } },
      options: [
        { key: "A", text: t`Nerves carry the touch to muscles that pull the leaflets shut`, correct: false, misconceptionId: "C09-M14", value: "nerves_r" },
        { key: "B", text: t`Auxin moves to one side of each leaflet and makes that side grow`, correct: false, misconceptionId: "C09-M15", value: "auxin_side" },
        { key: "C", text: t`Cells at the leaflet bases lose water and shrink; no growth is involved`, correct: true, value: "turgor_loss" },
        { key: "D", text: t`The leaflets grow towards the touch, as a tendril coils round a support`, correct: false, misconceptionId: "C09-M13", value: "thigmotropism_r" },
      ],
      solution: {
        steps: [
          t`The folding takes seconds, far too fast for growth.`,
          t`Plants have no nerves or muscles.`,
          t`Cells at the leaflet bases lose water and shrink, so the leaflets fold; it is a turgor movement.`,
        ],
      },
    },
    {
      id: "C09-Q6",
      source: { kind: "authored" },
      stem: t`After pollination, the pollen tube grows down the style towards the ovule. This growth is`,
      verify: { kind: "value", inputs: {  }, params: { q: "pollen" } },
      options: [
        { key: "A", text: t`Thigmotropism`, correct: false, misconceptionId: "C09-M18", value: "thigmotropism_r" },
        { key: "B", text: t`Chemotropism`, correct: true, value: "chemotropism_r" },
        { key: "C", text: t`Hydrotropism`, correct: false, misconceptionId: "C09-M16", value: "hydrotropism_r" },
        { key: "D", text: t`Geotropism`, correct: false, misconceptionId: "C09-M17", value: "geotropism_r" },
      ],
      solution: {
        steps: [
          t`The ovule releases chemicals that the pollen tube grows towards.`,
          t`Growth towards a chemical is chemotropism.`,
        ],
      },
    },
  ],
};
