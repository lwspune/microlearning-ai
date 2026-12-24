import type { Concept, Figure } from "../../../types.ts";

const t = String.raw;

/**
 * Endogenic and exogenic processes as a two-column flowchart; denudation splits into its four parts. Step n appears
 * with point n of "Endogenic and exogenic processes".
 */
const denudation: Figure = {
  alt: "A flowchart of the processes that shape the surface. Left: endogenic processes, from energy within the Earth, are diastrophism and volcanism; they build up relief. Right: exogenic processes, driven by the Sun's energy and gravity, are grouped as denudation: weathering, mass movement, erosion and transportation; they wear relief down.",
  axes: "none",
  view: { x: [0, 10], y: [0.6, 7.5] },
  elements: [
    { kind: "box", at: [2.4, 7], w: 3.9, h: 0.7, label: "Endogenic", step: 2, tone: "bad" },
    { kind: "vector", from: [2.4, 6.62], to: [2.4, 6], step: 2, tone: "bad" },
    { kind: "box", at: [2.4, 5.6], w: 3.9, h: 0.7, label: "Diastrophism", step: 2, tone: "muted" },
    { kind: "box", at: [2.4, 4.7], w: 3.9, h: 0.7, label: "Volcanism", step: 2, tone: "muted" },
    { kind: "label", at: [2.4, 4], label: "build up relief", labelAt: "s", step: 2, tone: "bad" },
    { kind: "box", at: [7.6, 7], w: 3.9, h: 0.7, label: "Exogenic", step: 3, tone: "good" },
    { kind: "vector", from: [7.6, 6.62], to: [7.6, 6], step: 4, tone: "good" },
    { kind: "box", at: [7.6, 5.6], w: 3.9, h: 0.7, label: "Denudation", step: 4, tone: "good" },
    { kind: "segment", from: [5.65, 5.6], to: [5.35, 5.6], step: 4, tone: "good" },
    { kind: "segment", from: [5.35, 5.6], to: [5.35, 1.75], step: 4, tone: "good" },
    { kind: "vector", from: [5.35, 4.45], to: [5.62, 4.45], step: 4, tone: "good" },
    { kind: "box", at: [7.6, 4.45], w: 3.9, h: 0.7, label: "Weathering", step: 4, tone: "muted" },
    { kind: "vector", from: [5.35, 3.55], to: [5.62, 3.55], step: 4, tone: "good" },
    { kind: "box", at: [7.6, 3.55], w: 3.9, h: 0.7, label: "Mass movement", step: 4, tone: "muted" },
    { kind: "vector", from: [5.35, 2.65], to: [5.62, 2.65], step: 4, tone: "good" },
    { kind: "box", at: [7.6, 2.65], w: 3.9, h: 0.7, label: "Erosion", step: 4, tone: "muted" },
    { kind: "vector", from: [5.35, 1.75], to: [5.62, 1.75], step: 4, tone: "good" },
    { kind: "box", at: [7.6, 1.75], w: 3.9, h: 0.7, label: "Transportation", step: 4, tone: "muted" },
    { kind: "label", at: [7.6, 1.3], label: "wear relief down", labelAt: "s", step: 4, tone: "good" },
  ],
};

/**
 * A granite dome shedding curved sheets (onion weathering), with arrows for unloading. Step n appears with point n of
 * "Exfoliation, or onion weathering".
 */
const exfoliation: Figure = {
  alt: "A rounded granite outcrop rising from the ground. Its surface is wrapped in curved sheets of rock, like the layers of an onion. On the right, the outermost sheet has cracked away from the dome and is sliding off; broken slabs of it lie at the foot. Arrows point outward from the dome: the rock expands as the load above it is removed.",
  axes: "none",
  view: { x: [0, 10], y: [0.3, 5.4] },
  elements: [
    { kind: "area", points: [[0, 0.3], [10, 0.3], [10, 1], [0, 1]], tone: "muted" },
    { kind: "area", points: [[6.7, 1], [6.68, 1.274], [6.622, 1.544], [6.525, 1.804], [6.392, 2.05], [6.225, 2.278], [6.026, 2.485], [5.8, 2.666], [5.55, 2.819], [5.28, 2.94], [4.995, 3.028], [4.7, 3.082], [4.4, 3.1], [4.1, 3.082], [3.805, 3.028], [3.52, 2.94], [3.25, 2.819], [3, 2.666], [2.774, 2.485], [2.575, 2.278], [2.408, 2.05], [2.275, 1.804], [2.178, 1.544], [2.12, 1.274], [2.1, 1]], tone: "muted", step: 1 },
    { kind: "area", points: [[7.1, 1], [7.077, 1.326], [7.008, 1.647], [6.894, 1.957], [6.738, 2.25], [6.542, 2.522], [6.309, 2.768], [6.044, 2.983], [5.75, 3.165], [5.433, 3.31], [5.099, 3.415], [4.752, 3.479], [4.4, 3.5], [4.048, 3.479], [3.701, 3.415], [3.367, 3.31], [3.05, 3.165], [2.756, 2.983], [2.491, 2.768], [2.258, 2.522], [2.062, 2.25], [1.906, 1.957], [1.792, 1.647], [1.723, 1.326], [1.7, 1], [2.02, 1], [2.04, 1.285], [2.101, 1.564], [2.201, 1.834], [2.339, 2.09], [2.512, 2.327], [2.717, 2.541], [2.951, 2.73], [3.21, 2.888], [3.489, 3.014], [3.784, 3.106], [4.089, 3.161], [4.4, 3.18], [4.711, 3.161], [5.016, 3.106], [5.311, 3.014], [5.59, 2.888], [5.849, 2.73], [6.083, 2.541], [6.288, 2.327], [6.461, 2.09], [6.599, 1.834], [6.699, 1.564], [6.76, 1.285], [6.78, 1]], tone: "accent", step: 1 },
    { kind: "area", points: [[6.178, 3.376], [5.94, 3.517], [5.69, 3.637], [5.428, 3.736], [5.159, 3.812], [4.883, 3.865], [4.603, 3.894], [4.321, 3.899], [4.04, 3.88], [3.762, 3.838], [3.489, 3.772], [3.224, 3.683], [2.969, 3.572], [2.725, 3.44], [2.495, 3.288], [2.281, 3.117], [2.084, 2.928], [1.907, 2.723], [1.75, 2.504], [1.615, 2.273], [1.503, 2.031], [1.415, 1.781], [1.351, 1.524], [1.313, 1.263], [1.3, 1], [1.62, 1], [1.631, 1.234], [1.666, 1.466], [1.723, 1.695], [1.802, 1.918], [1.902, 2.133], [2.023, 2.338], [2.164, 2.533], [2.323, 2.715], [2.5, 2.883], [2.692, 3.035], [2.898, 3.171], [3.116, 3.288], [3.345, 3.387], [3.583, 3.466], [3.828, 3.525], [4.077, 3.563], [4.329, 3.579], [4.582, 3.574], [4.833, 3.549], [5.08, 3.502], [5.322, 3.434], [5.557, 3.346], [5.781, 3.239], [5.995, 3.113]], tone: "accent", step: 1 },
    { kind: "label", at: [4.4, 1.9], label: "Granite", labelAt: "n", step: 1, tone: "muted" },
    { kind: "area", points: [[7.577, 1.471], [7.589, 1.674], [7.586, 1.877], [7.567, 2.08], [7.534, 2.282], [7.486, 2.481], [7.424, 2.678], [7.347, 2.87], [7.256, 3.057], [7.152, 3.238], [7.035, 3.412], [6.77, 3.233], [6.875, 3.078], [6.969, 2.916], [7.05, 2.75], [7.119, 2.579], [7.176, 2.404], [7.219, 2.226], [7.249, 2.047], [7.266, 1.866], [7.269, 1.685], [7.259, 1.505]], tone: "bad", step: 2 },
    { kind: "area", points: [[8, 1], [8.9, 1], [8.75, 1.28], [8.1, 1.34]], tone: "bad", step: 2 },
    { kind: "area", points: [[9, 1], [9.7, 1], [9.55, 1.22], [9.1, 1.25]], tone: "bad", step: 2 },
    { kind: "label", at: [8.3, 3.6], label: "Sheet peels off", labelAt: "n", step: 2, tone: "bad" },
    { kind: "label", at: [8.85, 1.4], label: "Slabs", labelAt: "n", step: 2, tone: "bad" },
    { kind: "vector", from: [4.121, 3.989], to: [4.073, 4.536], step: 3, tone: "good" },
    { kind: "vector", from: [1.949, 2.928], to: [1.527, 3.282], step: 3, tone: "good" },
    { kind: "label", at: [1.1, 4.6], label: "Load removed:", labelAt: "n", step: 3, tone: "good" },
    { kind: "label", at: [1.1, 4.15], label: "rock expands", labelAt: "n", step: 3, tone: "good" },
  ],
};

/**
 * Frost wedging in two steps: water in a crack, then ice widening it. Step n appears with point n of "Frost wedging".
 */
const frostWedging: Figure = {
  alt: "Frost wedging in two steps. Left: a block of rock with a narrow crack, its lower part filled with water. Right: the same block after freezing; the water has turned to ice, which has expanded and pushed the crack wider and deeper, shown by arrows pressing outward on its walls. Each thaw lets water seep deeper and each frost widens the crack again, until the rock splits.",
  axes: "none",
  view: { x: [0, 10], y: [0, 5.5] },
  elements: [
    { kind: "area", points: [[0.3, 0.5], [4.5, 0.5], [4.5, 4], [2.12, 4], [2.4, 1.7], [2.68, 4], [0.3, 4]], tone: "muted", step: 1 },
    { kind: "area", points: [[2.205, 3.3], [2.4, 1.7], [2.595, 3.3]], tone: "accent", step: 1 },
    { kind: "label", at: [2.4, 4.5], label: "1. Water fills a crack", labelAt: "n", step: 1 },
    { kind: "label", at: [2.55, 2.5], label: "water", labelAt: "e", step: 1, tone: "accent" },
    { kind: "area", points: [[5.5, 0.5], [9.7, 0.5], [9.7, 4], [7, 4], [7.6, 1], [8.2, 4], [5.5, 4]], tone: "muted", step: 2 },
    { kind: "area", points: [[7.09, 3.55], [7.6, 1], [8.11, 3.55]], tone: "good", step: 2 },
    { kind: "label", at: [7.6, 4.5], label: "2. Ice widens it", labelAt: "n", step: 2 },
    { kind: "vector", from: [7.33, 2.6], to: [6.6, 2.6], step: 2, tone: "bad" },
    { kind: "vector", from: [7.87, 2.6], to: [8.6, 2.6], step: 2, tone: "bad" },
    { kind: "label", at: [8.65, 2.6], label: "ice", labelAt: "e", step: 2, tone: "good" },
    { kind: "vector", from: [4.6, 2.2], to: [5.4, 2.2], step: 2 },
    { kind: "segment", from: [7.6, 1], to: [7.6, 0.55], dashed: true, step: 3, tone: "bad" },
    { kind: "label", at: [7.6, 0.45], label: "thaw, freeze again: crack grows", labelAt: "s", step: 3, tone: "bad" },
  ],
};

/**
 * Soil creep on a slope: leaning posts and a bent tree trunk. Appears with point 2 of "Slow and rapid movements".
 */
const soilCreep: Figure = {
  alt: "A hillside in section, sloping down to the right. A layer of soil lies over bedrock. Arrows inside the soil point downslope: the soil creeps slowly downhill, faster near the surface. Fence posts on the slope lean downhill, and a tree's trunk is bent at its base, curving downhill before it turns upright.",
  axes: "none",
  view: { x: [0, 10], y: [0, 6.3] },
  elements: [
    { kind: "area", points: [[0, 0], [10, 0], [10, 1], [0, 5]], tone: "muted", step: 2 },
    { kind: "area", points: [[0, 4.2], [10, 0.2], [10, 1], [0, 5]], tone: "good", step: 2 },
    { kind: "label", at: [5.6, 0.6], label: "Bedrock", labelAt: "n", step: 2, tone: "muted" },
    { kind: "segment", from: [1.4, 4.44], to: [1.85, 5.39], step: 2 },
    { kind: "segment", from: [2.4, 4.04], to: [2.85, 4.99], step: 2 },
    { kind: "segment", from: [3.4, 3.64], to: [3.85, 4.59], step: 2 },
    { kind: "label", at: [1.75, 5.49], label: "Posts lean downhill", labelAt: "n", step: 2 },
    { kind: "curve", points: [[6.3, 2.48], [6.55, 2.56], [6.75, 2.78], [6.85, 3.13], [6.88, 3.83]], step: 2, tone: "good" },
    { kind: "circle", centre: [6.88, 4.23], r: 0.45, tone: "good", step: 2 },
    { kind: "label", at: [7.45, 3.48], label: "Trunk bends", labelAt: "e", step: 2, tone: "good" },
    { kind: "vector", from: [3.3, 3.38], to: [4.5, 2.9], step: 2, tone: "bad" },
    { kind: "vector", from: [3.6, 2.94], to: [4.3, 2.66], step: 2, tone: "bad" },
    { kind: "label", at: [2.6, 2.35], label: "Soil creeps downhill", labelAt: "s", step: 2, tone: "bad" },
  ],
};

/**
 * Two landslides: a slump rotating back on a curved slip surface, and a rockfall from a cliff. Step n appears with
 * point n of "Landslides".
 */
const slumpRockfall: Figure = {
  alt: "Two kinds of landslide side by side. Left, a slump: a block of hillside has slipped down a curved slip surface and rotated backwards, so its top slopes less steeply than before and a tree on it tilts back towards the hill; a dashed line shows where the slope used to be. Right, a rockfall: a block breaks off a vertical cliff and falls freely through the air, clear of the face, to a pile of broken blocks at the foot.",
  axes: "none",
  view: { x: [0, 10], y: [0.2, 5.6] },
  elements: [
    { kind: "area", points: [[0, 0.3], [4.9, 0.3], [4.9, 0.75], [4.4, 0.75], [4.22, 1.2], [3.55, 1.257], [3.324, 1.225], [3.102, 1.267], [2.883, 1.328], [2.669, 1.405], [2.463, 1.499], [2.264, 1.609], [2.075, 1.735], [1.897, 1.875], [1.73, 2.028], [1.576, 2.195], [1.435, 2.373], [1.309, 2.562], [1.199, 2.76], [1.104, 2.966], [1.026, 3.18], [0.965, 3.398], [0.922, 3.621], [0.897, 3.846], [0.889, 4.073], [0.9, 4.3], [0, 4.3]], tone: "muted", step: 2 },
    { kind: "area", points: [[0.918, 3.653], [0.958, 3.429], [1.017, 3.21], [1.092, 2.996], [1.184, 2.789], [1.293, 2.589], [1.416, 2.399], [1.555, 2.219], [1.707, 2.051], [1.872, 1.895], [2.049, 1.753], [2.237, 1.626], [2.434, 1.513], [2.64, 1.417], [2.852, 1.337], [3.07, 1.275], [3.293, 1.23], [3.518, 1.202], [3.745, 1.193], [3.972, 1.202], [4.197, 1.228], [4.184, 1.284], [1.161, 3.709], [0.918, 3.653]], tone: "good", step: 2 },
    { kind: "segment", from: [1.15, 4.3], to: [3.95, 0.75], dashed: true, step: 2, tone: "muted" },
    { kind: "segment", from: [3.491, 1.84], to: [3.323, 2.57], step: 2, tone: "good" },
    { kind: "circle", centre: [3.323, 2.57], r: 0.28, tone: "good", step: 2 },
    { kind: "label", at: [2.4, 5], label: "Slump", labelAt: "n", step: 2 },
    { kind: "label", at: [3.323, 2.97], label: "tilts back", labelAt: "n", step: 2, tone: "good" },
    { kind: "area", points: [[5.4, 0.3], [6.7, 0.3], [6.7, 4.9], [5.4, 4.9]], tone: "muted", step: 5 },
    { kind: "area", points: [[7.15, 3.15], [7.65, 3], [7.75, 3.45], [7.25, 3.6]], tone: "bad", step: 5 },
    { kind: "curve", points: [[6.7, 4.55], [7.05, 4.35], [7.3, 3.85]], dashed: true, step: 5, tone: "bad" },
    { kind: "curve", points: [[7.7, 2.85], [7.95, 2], [8.1, 1.05]], dashed: true, step: 5, tone: "bad" },
    { kind: "area", points: [[6.75, 0.3], [9.2, 0.3], [8.8, 0.65], [8, 0.85], [7.2, 0.75]], tone: "bad", step: 5 },
    { kind: "label", at: [7.6, 5], label: "Rockfall", labelAt: "n", step: 5 },
    { kind: "label", at: [8.15, 2.4], label: "free fall", labelAt: "e", step: 5, tone: "bad" },
  ],
};

export const c06: Concept = {
  id: "C06",
  status: "approved",
  hook: {
    prompt: t`On 30 July 2014, after heavy rain, mud came down the hill above Malin village near Pune, and many villagers lost their lives. No river or glacier carried that mud down. What did?`,
    reveal: t`Gravity. A mass movement needs no agent such as running water: heavy rain soaked the slope's soil, making it heavy and slippery, and with little vegetation to bind it, the soil slid down under its own weight.`,
  },
  explanation: {
    intuition: [
      t`Rock at the surface slowly breaks down under sun, rain, frost and living things: this is **weathering**.`,
      t`Weathering happens where the rock stands; it does not carry anything away.`,
      t`Physical weathering breaks rock into pieces; chemical weathering changes its minerals; living things do both.`,
      t`Gravity then pulls loose material downhill, in **mass movements**.`,
      t`Some are too slow to see, like soil creep; others, like a rockfall, are over in moments.`,
      t`**Erosion** is different again: running water, ice, wind or waves carry material away.`,
    ],
    formal: [
      {
        title: "Endogenic and exogenic processes",
        points: [
          t`**Geomorphic processes** shape the Earth's surface; they come in two groups.`,
          t`**Endogenic** processes, driven by energy from within the Earth, are diastrophism and volcanism; they build up relief.`,
          t`**Exogenic** processes draw their energy from the atmosphere, and so from the Sun, and from gradients; gravity pulls material downslope.`,
          t`All exogenic processes come under **denudation** ('denude': to strip off): weathering, mass movements, erosion and transportation.`,
          t`Temperature and precipitation are the two climatic elements that control them most.`,
          t`Their effects are small and slow, but over long ages they wear rocks down severely.`,
        ],
        figure: denudation,
      },
      {
        title: "Weathering stays in place",
        points: [
          t`**Weathering** is the mechanical disintegration and chemical decomposition of rocks by the elements of weather and climate.`,
          t`Little or no material moves, so weathering is an **in situ** (on-site) process.`,
          t`**Erosion** is different: agents such as running water, glaciers, wind and waves pick up rock debris and carry it away.`,
          t`Weathering aids erosion, but erosion can happen without it.`,
          t`There are three groups of weathering: chemical, physical (mechanical) and biological.`,
          t`They rarely act alone, but in most places one of them dominates.`,
        ],
      },
      {
        title: "Physical weathering",
        points: [
          t`**Physical** (mechanical) weathering breaks rock into pieces without changing its minerals.`,
          t`Its forces are gravity (load, overburden pressure), expansion (heat, crystal growth, animals) and water pressure from wetting and drying.`,
          t`**Unloading**: when the rocks above are worn away, the buried rock expands and cracks into sheets.`,
          t`**Temperature change**: in hot deserts, minerals expand by day and contract by night, so grains break free: **granular disintegration**.`,
          t`Jointed rocks such as granite split along their joints into blocks: **block disintegration**.`,
          t`**Salt crystallisation**: salt crystals growing in pores force grains apart, in deserts and on coasts, as in Hareshwar's honeycomb rocks (where chemical weathering helps too).`,
        ],
      },
      {
        title: "Exfoliation, or onion weathering",
        points: [
          t`**Exfoliation** is the flaking off of curved sheets of rock from an outcrop, leaving smooth, rounded surfaces.`,
          t`The sheets peel away one after another, like the layers of an onion, so it is also called **onion weathering**.`,
          t`Unloading causes it: freed of the load above, the rock expands and its outer shell cracks off.`,
          t`Heating by day and cooling by night can also make outer layers swell, shrink and peel.`,
          t`NCERT calls exfoliation a result, not a process: unloading, temperature change and salt weathering produce it.`,
          t`It is common in granite; large **exfoliation domes** form this way, as on the Deccan Plateau.`,
        ],
        figure: exfoliation,
      },
      {
        title: "Frost wedging",
        points: [
          t`**Frost wedging** (freeze and thaw weathering) begins when water seeps into cracks and pores in rock.`,
          t`When it freezes, the water expands as it turns to ice and presses on the crack's walls.`,
          t`When the ice thaws, water seeps deeper, and the next frost widens the crack again.`,
          t`After many cycles the rock splits apart into sharp, angular pieces.`,
          t`It needs water and temperatures that swing above and below freezing, again and again.`,
          t`It works best in high mountains and high latitudes; hot deserts, with little water, seldom have it.`,
        ],
        figure: frostWedging,
      },
      {
        title: "Chemical weathering",
        points: [
          t`**Chemical** weathering decomposes rock by reactions with water, oxygen, carbon dioxide and acids: the minerals themselves change.`,
          t`**Solution**: water dissolves soluble minerals, such as nitrates, sulphates and potassium salts, and carries them away.`,
          t`**Carbonation**: carbon dioxide and water form carbonic acid, which breaks down limestone and feldspar.`,
          t`**Hydration**: a mineral takes up water, swells and changes, as anhydrite becomes gypsum; the swelling also stresses the rock.`,
          t`**Oxidation**: iron combines with oxygen, colouring rock red, brown or yellow; **reduction**, where oxygen is absent, turns it greenish grey.`,
          t`Water, air and heat speed up all these reactions; decaying plants and animals add carbon dioxide underground.`,
        ],
      },
      {
        title: "Climate decides the mix",
        points: [
          t`Climate matters most: it decides which kind of weathering dominates and how deep the weathered layer goes.`,
          t`Chemical weathering is greatest in hot, humid climates, with plenty of heat and water; the weathered layer is deepest there.`,
          t`In hot deserts, with little water and a large daily range of temperature, physical weathering dominates.`,
          t`In cold regions and high mountains, freeze and thaw is the main kind.`,
          t`Rock matters too: limestone resists weathering in dry climates but dissolves easily in humid ones.`,
          t`Joints, layers and large grains let water in, so jointed rock weathers faster than solid, uniform rock.`,
        ],
      },
      {
        title: "Biological weathering",
        points: [
          t`**Biological** weathering is the work of living things, which break rock apart or add chemicals that decay it.`,
          t`Plant roots grow into cracks and press hard on their walls, prising the rock apart.`,
          t`Burrowing animals such as earthworms, termites and rodents expose fresh surfaces to air and water.`,
          t`Lichens, mosses, algae and bacteria on rock surfaces make chemicals that eat into the rock.`,
          t`Decaying plants and animals produce humic, carbonic and other acids, which speed up chemical decay.`,
          t`Humans have become a powerful weathering agent, by mining, quarrying, blasting hills for roads and clearing forests.`,
        ],
      },
      {
        title: "Why weathering matters",
        points: [
          t`Weathering breaks rock into a loose layer of fragments, the **regolith**, from which soils form.`,
          t`It prepares the way for erosion and mass movements: erosion cannot be significant if rocks are not weathered.`,
          t`Forests, and so biodiversity, depend on the depth of the weathered layer.`,
          t`As water leaches some minerals away, the valuable ones left behind become concentrated: this is **enrichment**.`,
          t`Weathering enriches ores of iron, manganese, aluminium and copper, important to the national economy.`,
          t`In high-rainfall regions, leaching leaves iron and aluminium near the top, giving laterite and bauxite.`,
        ],
      },
      {
        title: "Mass movements",
        points: [
          t`**Mass movements** (mass wasting) carry rock debris down slopes under the direct pull of gravity.`,
          t`No agent such as running water, glaciers or wind carries the debris, though the debris may carry water, air or ice with it.`,
          t`So mass movements are not erosion, even though material shifts from one place to another.`,
          t`Gravity acts on bedrock too, so weathering need not come first, though weathered slopes move far more readily.`,
          t`Material on a slope holds until the pull of gravity exceeds its **shearing resistance**, its strength against sliding.`,
          t`They range from slow to rapid, and include creep, flow, slide and fall.`,
        ],
      },
      {
        title: "Slow and rapid movements",
        points: [
          t`Mass movements are often grouped into three classes: slow movements, rapid movements and landslides.`,
          t`**Soil creep** is the slowest: soil moves so slowly that it shows only over years, in leaning posts and bent trees.`,
          t`**Solifluction** is a slow downslope flow of waterlogged soil, common where the ground beneath is frozen.`,
          t`Rapid movements are common in humid regions: an **earthflow** is water-soaked clay or silt sliding down a hillside.`,
          t`A **mudflow** is weathered material soaked by heavy rain on a bare slope, flowing down a channel like a stream of mud.`,
          t`A **debris avalanche** races down a narrow track on a steep slope, faster than a mudflow; it is common in humid regions.`,
        ],
        figure: soilCreep,
      },
      {
        title: "Landslides",
        points: [
          t`**Landslides** are relatively rapid movements that can be seen as they happen; the material is fairly dry.`,
          t`A **slump** is one or more units of rock debris slipping down with a backward rotation.`,
          t`A **debris slide** is a rapid rolling or sliding of earth debris without backward rotation.`,
          t`A **rockslide** is rock masses sliding down bedding planes or joints that dip steeply.`,
          t`A **rockfall** is rock blocks falling freely from a steep face, keeping clear of the slope.`,
          t`A rockfall comes from the surface layers of a rock face; a rockslide moves rock to a substantial depth.`,
        ],
        figure: slumpRockfall,
      },
      {
        title: "What sets off mass movements",
        points: [
          t`Weak, loose material, thinly bedded rocks, faults and steep slopes or cliffs all favour mass movements.`,
          t`Heavy rain soaks a slope, adding weight and making it slippery.`,
          t`Removing support from below, as when a river undercuts a bank or a road is cut into a hillside, can set slopes moving.`,
          t`Overloading a slope, by piling material or building on it, can also make it fail.`,
          t`Earthquakes, explosions and heavy machinery can shake material loose.`,
          t`Roots bind the soil, so clearing forests leaves slopes open to landslides.`,
        ],
      },
      {
        title: "Landslides in India",
        points: [
          t`Debris avalanches and landslides are very frequent in the Himalayas.`,
          t`The Himalayas are tectonically active, made mostly of sedimentary rocks and loose deposits, with very steep slopes.`,
          t`The Western Ghats and the Nilgiris are relatively stable and made of very hard rocks, yet landslides occur there too.`,
          t`There, near-vertical cliffs, mechanical weathering from temperature changes and heavy rain in short spells bring frequent rockfalls.`,
          t`Plains and plateaus with gentle slopes, such as Marathwada, seldom have landslides.`,
        ],
      },
    ],
    worked: {
      prompt: t`A student notes four sights on a field trip. (a) A granite hill in the Deccan, shedding curved sheets of rock. (b) Cracks in rock high in Ladakh that grow wider every winter. (c) Rocks at Hareshwar on the Konkan coast, pitted like a honeycomb. (d) A hillside whose fence posts all lean downhill. Name the process behind each.`,
      steps: [
        t`(a) Curved sheets peeling from granite are exfoliation, caused mainly by unloading: physical weathering.`,
        t`(b) Water in the cracks freezes at night, expands and widens them: frost wedging, physical weathering.`,
        t`(c) Salt crystals growing in the rock's pores near the sea force out grains: salt crystallisation, mainly a physical process.`,
        t`(d) Leaning posts mark soil creep, a slow mass movement under gravity, not weathering at all.`,
      ],
      answer: t`(a) Exfoliation, (b) frost wedging and (c) salt crystallisation, all physical weathering; (d) soil creep, a slow mass movement.`,
    },
    visualSpec: t`A slope board: set the rainfall, the steepness and the forest cover, and watch soil creep, a slump or a rockfall happen; a climate dial shows physical or chemical weathering taking over.`,
  },
  misconceptions: [
    {
      id: "C06-M1",
      mistake: "Blurs weathering with the processes that move rock: thinks weathering itself carries rock away with agents such as running water and wind, or that rock must be weathered before any mass movement can start.",
      remediation: "Weathering is in situ: it breaks rock where it lies. Erosion carries rock away, by running water, wind or glaciers. Gravity can move unweathered bedrock too, so weathering aids mass movements but need not come first.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M2",
      mistake: "Thinks mass movements are carried by an agent such as running water, so treats a landslide or a slump as erosion by water.",
      remediation: "Mass movements are moved by gravity alone; no agent such as running water, ice or wind carries the debris, though the debris may carry water with it. Carrying material away is the work of erosion's agents.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M3",
      mistake: "Mixes up endogenic and exogenic processes: counts volcanic eruptions and the rise of magma as weathering, or thinks earthquakes, being endogenic, play no part in mass movements.",
      remediation: "Weathering, mass movements and erosion are exogenic, driven by the Sun's energy and gravity; volcanism and diastrophism are endogenic. Yet an earthquake can shake a slope loose and set off a landslide.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M4",
      mistake: "Thinks any weathering that involves a substance such as salt or acid is chemical, so files salt crystallisation or exfoliation under chemical weathering.",
      remediation: "Growing salt crystals and exfoliation break rock without changing its minerals, so they are physical weathering. Chemical weathering changes the minerals: solution, carbonation, hydration, oxidation and reduction.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M5",
      mistake: "Thinks hydration or oxidation is physical weathering, as if adding water or oxygen left a mineral's make-up unchanged.",
      remediation: "Hydration (water taken into a mineral, as anhydrite becomes gypsum) and oxidation (iron combining with oxygen) make new compounds, so both are chemical weathering, though hydration's swelling also stresses the rock.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M6",
      mistake: "Reverses climate and weathering: thinks chemical weathering is fastest in hot, dry deserts or in cold, dry climates.",
      remediation: "Chemical reactions need water as well as heat, so chemical weathering is greatest in hot, humid climates. Physical weathering dominates in hot deserts and in cold regions.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M7",
      mistake: "Thinks freeze-thaw weathering needs only a large daily range of temperature, so places it in hot deserts.",
      remediation: "Frost wedging needs water in cracks and temperatures that swing above and below freezing again and again, as in high mountains and high latitudes. Hot deserts have little water and seldom freeze; their large daily range causes granular disintegration instead.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M8",
      mistake: "Mixes up slow and rapid mass movements: thinks a debris avalanche is slow and gradual, or takes slow soil creep for a slump.",
      remediation: "Soil creep and solifluction are slow, seen only over years. A debris avalanche is a rapid movement, often much faster than a mudflow, and a slump is a landslide, a relatively rapid movement.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M9",
      mistake: "Mixes up the kinds of landslide: takes a rockfall, a free fall of rock blocks from a steep face, for a slump.",
      remediation: "In a slump, units of rock debris slip down a curved surface with a backward rotation. A rockfall is rock blocks falling freely from a steep face, keeping clear of the slope.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M10",
      mistake: "Reverses what favours mass movements: thinks gentle slopes of hard, unweathered rock are the most active, or that forests weigh a slope down so clearing them makes it safer.",
      remediation: "Steep slopes, weak or weathered material, heavy rain and scarce vegetation favour mass movements. Roots bind the soil, so deforested slopes are likely sites of landslides.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C06-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/practice 2b709d9e" },
      stem: t`Which one of the following statements about weathering is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "weathering" } },
      options: [
        { key: "A", text: t`Rock decays chemically fastest in hot, dry deserts, where the heat is greatest.`, correct: false, misconceptionId: "C06-M6", value: "w_chem_deserts" },
        { key: "B", text: t`It breaks rock down in situ, where it lies, with little or no movement of material.`, correct: true, value: "w_in_situ" },
        { key: "C", text: t`It carries broken rock away, with running water, wind and glaciers as its agents.`, correct: false, misconceptionId: "C06-M1", value: "w_carries_away" },
        { key: "D", text: t`Volcanic eruptions and the rise of magma are among its main processes.`, correct: false, misconceptionId: "C06-M3", value: "w_volcanic" },
      ],
      solution: {
        steps: [
          t`Weathering breaks rock down where it lies, with little or no movement: it is an in situ process.`,
          t`Carrying rock away is erosion; volcanism is an endogenic process; and chemical weathering is fastest in hot, humid climates.`,
        ],
      },
    },
    {
      id: "C06-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/2019 Apr d3452ac7" },
      stem: t`Which one of the following statements about physical weathering is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "physical" } },
      options: [
        { key: "A", text: t`Exfoliation is chemical weathering: acids dissolve the minerals of a rock's curved outer shell.`, correct: false, misconceptionId: "C06-M4", value: "p_exfoliation_chemical" },
        { key: "B", text: t`Hydration is physical weathering: water enters a mineral but leaves its make-up unchanged.`, correct: false, misconceptionId: "C06-M5", value: "p_hydration_physical" },
        { key: "C", text: t`Freeze-thaw weathering works best in hot deserts, where nights are far colder than days.`, correct: false, misconceptionId: "C06-M7", value: "p_frost_deserts" },
        { key: "D", text: t`Salt crystals that grow in a rock's pores split it apart without changing its minerals.`, correct: true, value: "p_salt" },
      ],
      solution: {
        steps: [
          t`Salt crystals growing in pores force the grains apart; the minerals do not change, so this is physical weathering.`,
          t`Exfoliation is physical too; hydration is chemical; and freeze-thaw needs water and frost, which hot deserts seldom have.`,
        ],
      },
    },
    {
      id: "C06-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/2026 Apr 7cf60ac4" },
      stem: t`Which one of the following statements about chemical weathering is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "chemical" } },
      options: [
        { key: "A", text: t`In carbonation, carbonic acid from carbon dioxide and water breaks down limestone and feldspar.`, correct: true, value: "c_carbonation" },
        { key: "B", text: t`Salt crystallisation is chemical weathering, since salts are chemical compounds.`, correct: false, misconceptionId: "C06-M4", value: "c_salt_chemical" },
        { key: "C", text: t`Oxidation is physical weathering: it stains a rock's surface but leaves its minerals unchanged.`, correct: false, misconceptionId: "C06-M5", value: "c_oxidation_physical" },
        { key: "D", text: t`It works fastest in cold, dry climates, where rocks stay frozen for months.`, correct: false, misconceptionId: "C06-M6", value: "c_cold_dry" },
      ],
      solution: {
        steps: [
          t`Carbon dioxide dissolved in water forms carbonic acid, which attacks limestone and feldspar: carbonation.`,
          t`Salt crystallisation is physical; oxidation forms new iron compounds, so it is chemical; and chemical weathering is greatest in hot, humid climates.`,
        ],
      },
    },
    {
      id: "C06-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/practice c6c61fc1" },
      stem: t`Which one of the following statements about mass movements is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "mass" } },
      options: [
        { key: "A", text: t`They are most active on gentle slopes of hard, unweathered rock.`, correct: false, misconceptionId: "C06-M10", value: "m_gentle_hard" },
        { key: "B", text: t`They can begin only after weathering has broken the rock into loose pieces.`, correct: false, misconceptionId: "C06-M1", value: "m_needs_weathering" },
        { key: "C", text: t`Solifluction is a slow flow of waterlogged soil, often over frozen ground.`, correct: true, value: "m_solifluction_slow" },
        { key: "D", text: t`A debris avalanche creeps down so gradually that it is noticed only over many years.`, correct: false, misconceptionId: "C06-M8", value: "m_avalanche_slow" },
      ],
      solution: {
        steps: [
          t`Solifluction is a slow flow of waterlogged soil, common over frozen ground.`,
          t`A debris avalanche is rapid; mass movements are most active on steep, weathered slopes; and gravity can move bedrock that is not weathered.`,
        ],
      },
    },
    {
      id: "C06-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/practice 0ebeb07c" },
      stem: t`Which one of the following describes a slump?`,
      verify: { kind: "value", inputs: {  }, params: { q: "slump" } },
      options: [
        { key: "A", text: t`Blocks of rock drop freely from a steep face, keeping clear of the slope.`, correct: false, misconceptionId: "C06-M9", value: "s_free_fall" },
        { key: "B", text: t`Soil inches downhill over many years, tilting fence posts and trees.`, correct: false, misconceptionId: "C06-M8", value: "s_creep" },
        { key: "C", text: t`A river in flood picks up loose rock and soil and carries them down its valley.`, correct: false, misconceptionId: "C06-M2", value: "s_river" },
        { key: "D", text: t`Units of rock debris slip down a slope, rotating backwards as they go.`, correct: true, value: "s_backward_rotation" },
      ],
      solution: {
        steps: [
          t`A slump is one or more units of rock debris slipping down with a backward rotation.`,
          t`A free fall from a steep face is a rockfall; slow movement over years is soil creep; and debris carried by a river is erosion.`,
        ],
      },
    },
    {
      id: "C06-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/2022 Apr e75e6940" },
      stem: t`Which one of the following statements about the causes of landslides is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "causes" } },
      options: [
        { key: "A", text: t`A landslide is a form of erosion: running water carries the debris down the slope.`, correct: false, misconceptionId: "C06-M2", value: "l_running_water" },
        { key: "B", text: t`A road cut into the foot of a slope removes its support and makes it likelier to slide.`, correct: true, value: "l_road_cut" },
        { key: "C", text: t`Forests weigh a slope down, so clearing them helps keep the slope from sliding.`, correct: false, misconceptionId: "C06-M10", value: "l_forest_weight" },
        { key: "D", text: t`Earthquakes, being an endogenic process, play no part in making slopes slide.`, correct: false, misconceptionId: "C06-M3", value: "l_no_earthquake" },
      ],
      solution: {
        steps: [
          t`Removing support from the base of a slope, as a road cutting does, is one of the causes of landslides.`,
          t`Roots bind the soil, so deforestation favours landslides; earthquakes can trigger them; and no agent carries the debris: gravity moves it.`,
        ],
      },
    },
  ],
};
