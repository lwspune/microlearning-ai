import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`The gum in a sweet, the honey in a jar and the varnish on a table have one thing in common. What is it?`,
    reveal: t`Each began in a forest. Someone gathered it from trees or from a bees' nest: a primary activity.`,
  },
  explanation: {
    intuition: [
      t`A **primary activity** takes its product directly from nature.`,
      t`Farming and animal husbandry depend on land and climate.`,
      t`Gathering, hunting and lumbering depend on forests and wild animals.`,
      t`Fishing depends on water, and mining on rocks.`,
    ],
    formal: [
      {
        title: "Where they are carried on",
        points: [
          t`Climate, landforms and resources decide which activity suits a place.`,
          t`Ice sheets and the driest deserts show almost none.`,
        ],
        figure: F.activitiesMap,
      },
      {
        title: "Hunting for food today",
        points: [
          t`The Eskimos (Inuit) hunt in the cold tundra.`,
          t`The Pygmies hunt in the equatorial forest of Africa.`,
          t`The Bushmen hunt in the Kalahari desert.`,
          t`The Sentinelese, Jarawas and Onges hunt in the Andaman Islands.`,
        ],
        figure: F.huntersMap,
      },
      {
        title: "Why commercial hunting is banned",
        points: [
          t`Large-scale hunting has wiped out many species and brought others close to it.`,
          t`When one animal goes, those that eat it, or are eaten by it, are affected too.`,
          t`So laws now protect wild animals.`,
        ],
        figure: F.banHunting,
      },
      {
        title: "Gathering from the forest",
        points: [
          t`People gather fruit, roots, leaves, flowers and medicinal plants to live on.`,
          t`Gum, lac, honey, wax and rubber are gathered to sell.`,
          t`Kath comes from the khair trees of monsoon forests.`,
        ],
        figure: F.forestProducts,
      },
    ],
    worked: {
      prompt: t`One person catches fish, a second cans them in a factory, and a third carries the cans to shops. Whose work is primary?`,
      steps: [
        t`Catching fish takes them straight from the sea: primary.`,
        t`Canning changes the fish into a new product: secondary.`,
        t`Carrying the cans is a service: tertiary.`,
      ],
      answer: t`Only the person who catches the fish.`,
      figure: F.sortWorked,
    },
    figure: F.fromNature,
    visualSpec: t`The book's world map of primary activities; what nature gives; a map of hunting peoples; the book's photographs of forest products`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Calls work primary when it turns a natural material into a new product.",
      remediation: "Primary work takes the material from nature. Turning it into something else is secondary.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M2",
      mistake: "Calls a service such as transport or trade primary.",
      remediation: "A service gives help, not a product of nature. It is a tertiary activity.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M3",
      mistake: "Thinks nobody lives by hunting any more.",
      remediation: "Commercial hunting is banned, but some tribes still hunt for their own food.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M4",
      mistake: "Thinks hunting harms only the animal that is hunted.",
      remediation: "Species are linked by food chains. The loss of one affects many others.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M5",
      mistake: "Thinks gathering is easy and large in the densest forests.",
      remediation: "Equatorial forests are humid and full of reptiles and insects, so gathering there stays small.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "authored" },
      stem: t`Which of these is **not** a primary activity?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`Making motor cars`, correct: true, value: "making_motor_cars" },
        { key: "B", text: t`Hunting wild animals for food`, correct: false, misconceptionId: "C01-M3", value: "hunting_wild_animals" },
        { key: "C", text: t`Gathering honey in a thick forest`, correct: false, misconceptionId: "C01-M5", value: "gathering_honey_thick" },
        { key: "D", text: t`Fishing in a crowded sea`, correct: false, misconceptionId: "C01-M4", value: "fishing_crowded_sea" },
      ],
      solution: {
        steps: [
          t`Primary work takes its product directly from nature.`,
          t`Hunting, gathering and fishing all do so.`,
          t`A car is made from materials that were processed first: secondary.`,
        ],
        figure: whole(F.fromNature),
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "authored" },
      stem: t`Cotton is picked, spun into yarn, woven into cloth and sold. Which step is primary?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`Picking the cotton`, correct: true, value: "picking_cotton_3" },
        { key: "B", text: t`Spinning the yarn`, correct: false, misconceptionId: "C01-M1", value: "spinning_yarn_3" },
        { key: "C", text: t`Selling the cloth`, correct: false, misconceptionId: "C01-M2", value: "selling_cloth_3" },
        { key: "D", text: t`None, as no one hunts for it`, correct: false, misconceptionId: "C01-M3", value: "none_no_one" },
      ],
      solution: {
        steps: [
          t`Cotton bolls come straight from the plant.`,
          t`Spinning and weaving change the material: secondary.`,
          t`Selling is a service: tertiary.`,
        ],
        figure: whole(F.sortWorked),
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "authored" },
      stem: t`Why is commercial hunting banned?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`It harms one species, though the others are safe`, correct: false, misconceptionId: "C01-M4", value: "harms_one_species" },
        { key: "B", text: t`It is a secondary activity that uses factories`, correct: false, misconceptionId: "C01-M1", value: "secondary_activity_uses" },
        { key: "C", text: t`It drives species to extinction and upsets the ecosystem`, correct: true, value: "drives_species_extinction" },
        { key: "D", text: t`No people anywhere depend on hunting now`, correct: false, misconceptionId: "C01-M3", value: "no_people_anywhere" },
      ],
      solution: {
        steps: [
          t`Large-scale hunting has made many species extinct.`,
          t`Every animal is part of a food chain, so its loss spreads.`,
          t`The ban protects both the species and the ecosystem.`,
        ],
        figure: whole(F.banHunting),
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "authored" },
      stem: t`Which people still hunt for a living in the Kalahari desert?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`The Bushmen`, correct: true, value: "bushmen_answer_3" },
        { key: "B", text: t`No one, as all hunting has ended`, correct: false, misconceptionId: "C01-M3", value: "no_one_all" },
        { key: "C", text: t`The Pygmies, in its dense forest`, correct: false, misconceptionId: "C01-M5", value: "pygmies_dense_forest" },
        { key: "D", text: t`The makers of canned meat`, correct: false, misconceptionId: "C01-M1", value: "makers_canned_meat" },
      ],
      solution: {
        steps: [
          t`The Kalahari is a desert in southern Africa.`,
          t`The Bushmen hunt there for their own food.`,
          t`The Pygmies live in the equatorial forest.`,
        ],
        figure: whole(F.huntersMap),
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "authored" },
      stem: t`Why is gathering not done on a large scale in equatorial forests?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`Humid air, insects and reptiles trouble gatherers`, correct: true, value: "humid_air_insects" },
        { key: "B", text: t`The thick forest gives all it has without any work`, correct: false, misconceptionId: "C01-M5", value: "thick_forest_gives" },
        { key: "C", text: t`Taking one product would leave the rest unharmed`, correct: false, misconceptionId: "C01-M4", value: "taking_one_product" },
        { key: "D", text: t`Gathering is a service, so it needs a city`, correct: false, misconceptionId: "C01-M2", value: "gathering_service_so" },
      ],
      solution: {
        steps: [
          t`Equatorial forests are rich in products.`,
          t`But the hot, humid air is unhealthy, and insects and reptiles disturb the work.`,
          t`So gathering stays small there.`,
        ],
        figure: whole(F.activitiesMap),
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "authored" },
      stem: t`If all the deer in a forest are hunted out, what is likely to happen to the tigers there?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`They are safe, as hunting has ended`, correct: false, misconceptionId: "C01-M3", value: "safe_hunting_has" },
        { key: "B", text: t`They thrive, as the forest is thick`, correct: false, misconceptionId: "C01-M5", value: "thrive_forest_thick" },
        { key: "C", text: t`They go short of food and decline`, correct: true, value: "go_short_food" },
        { key: "D", text: t`Nothing, as only deer were hunted`, correct: false, misconceptionId: "C01-M4", value: "nothing_only_deer" },
      ],
      solution: {
        steps: [
          t`Tigers eat deer.`,
          t`Without deer they lose their food, so their number falls.`,
          t`This is how hunting disturbs an ecosystem.`,
        ],
        figure: whole(F.banHunting),
      },
    },
  ],
};
