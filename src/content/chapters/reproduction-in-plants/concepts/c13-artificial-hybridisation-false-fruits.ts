import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c13: Concept = {
  id: "C13",
  status: "approved",
  hook: {
    prompt: t`A breeder wants to cross two varieties of a plant, but each flower has its own anthers right beside its stigma. How can the breeder keep that pollen away?`,
    reveal: t`By removing the anthers from the bud before they open. This is **emasculation**. A bag then keeps other pollen out.`,
  },
  explanation: {
    intuition: [
      t`**Hybridisation** is crossing two plants that differ in useful characters.`,
      t`In **artificial hybridisation** a breeder, not wind or insects, puts the pollen on the stigma.`,
      t`The stigma must receive only the chosen pollen.`,
      t`After fertilization the ovary grows into the fruit.`,
      t`In a **false fruit** another part of the flower grows into the fruit too.`,
    ],
    figure: F.crossIdea,
    formal: [
      {
        title: "Emasculation and bagging",
        figure: F.emasculationSteps,
        points: [
          t`**Emasculation**: remove the anthers from the bud with forceps, before they open.`,
          t`**Bagging**: cover the flower with a butter-paper bag to keep unwanted pollen out.`,
          t`When the stigma is ready, dust it with pollen from the chosen male parent.`,
          t`Bag the flower again and let the fruit develop.`,
          t`If the female parent has only female flowers, skip emasculation. Bag the bud before it opens.`,
        ],
      },
      {
        title: "Why breeders do it",
        figure: F.breedingWhy,
        points: [
          t`It joins good characters of two plants, such as high yield and disease resistance.`,
          t`Both parents are known, so the breeder can plan the cross.`,
          t`Hybrids are often stronger than both parents: **hybrid vigour**.`,
          t`It gives new crop varieties.`,
        ],
      },
      {
        title: "True and false fruits",
        figure: F.falseFruits,
        points: [
          t`A **true fruit** develops only from the ovary: mango, tomato, pea.`,
          t`The **thalamus** is the part of the stalk on which the flower's parts sit.`,
          t`In a **false fruit** the thalamus also forms part of the fruit: apple, strawberry, cashew.`,
          t`In an apple the flesh is thalamus. The core around the seeds comes from the ovary.`,
        ],
      },
    ],
    worked: {
      figure: F.strawberryWorked,
      prompt: t`In a strawberry, which part is the thalamus, and what are the small hard dots on it?`,
      steps: [
        t`The juicy red part grows from the thalamus.`,
        t`Each dot is an **achene**, a small dry fruit from one ovary, with a seed inside.`,
        t`The part we eat is mostly not ovary, so a strawberry is a false fruit.`,
      ],
      answer: t`The red flesh is thalamus; each dot is a tiny true fruit`,
    },
    visualSpec: t`Drag forceps, bag and pollen brush onto a flower in the right order; then colour an apple's parts by the flower part they came from.`,
  },
  misconceptions: [
    {
      id: "C13-M1",
      mistake: "Removes the female part instead of the male one.",
      remediation: "The stigma must stay to receive the chosen pollen. The anthers go.",
      fallback: { kind: "concept", id: "C02" },
    },
    {
      id: "C13-M2",
      mistake: "Mixes up emasculation with bagging.",
      remediation: "Covering the flower is bagging, the step after emasculation.",
      fallback: { kind: "none" },
    },
    {
      id: "C13-M3",
      mistake: "Mixes up emasculation with pollination.",
      remediation: "Dusting pollen is artificial pollination. Emasculation removes the flower's own pollen source.",
      fallback: { kind: "concept", id: "C07" },
    },
    {
      id: "C13-M4",
      mistake: "Leaves the anthers in until after pollination.",
      remediation: "By then the flower's own pollen may have reached the stigma. The anthers go first.",
      fallback: { kind: "none" },
    },
    {
      id: "C13-M5",
      mistake: "Pollinates a bud whose stigma is not ready.",
      remediation: "Emasculation is done in the bud. Pollination waits until the stigma is ready.",
      fallback: { kind: "concept", id: "C08" },
    },
    {
      id: "C13-M6",
      mistake: "Leaves the flower open between emasculation and pollination.",
      remediation: "The stigma may not be ready for a day or more. Without a bag, stray pollen lands on it.",
      fallback: { kind: "none" },
    },
    {
      id: "C13-M7",
      mistake: "Thinks the apple's flesh is ovary.",
      remediation: "An apple's flesh is thalamus, so it is a false fruit.",
      fallback: { kind: "concept", id: "C11" },
    },
    {
      id: "C13-M8",
      mistake: "Thinks the strawberry's red flesh is ovary.",
      remediation: "The red flesh is thalamus. The true fruits are the small dots on it.",
      fallback: { kind: "concept", id: "C11" },
    },
    {
      id: "C13-M9",
      mistake: "Thinks a hard nut must be a true fruit.",
      remediation: "In cashew too, the thalamus takes part in the fruit.",
      fallback: { kind: "none" },
    },
    {
      id: "C13-M10",
      mistake: "Mixes up a false fruit with a parthenocarpic one.",
      remediation: "A fruit formed without fertilization is parthenocarpic, like a banana. Apples have seeds.",
      fallback: { kind: "none" },
    },
    {
      id: "C13-M11",
      mistake: "Mixes up what the ovule and the ovary become.",
      remediation: "The ovule becomes the seed.",
      fallback: { kind: "concept", id: "C11" },
    },
    {
      id: "C13-M12",
      mistake: "Gives the meaning of a true fruit.",
      remediation: "A fruit that is all ovary is a true fruit.",
      fallback: { kind: "concept", id: "C11" },
    },
    {
      id: "C13-M13",
      mistake: "Thinks a flower without anthers needs no protection.",
      remediation: "Pollen from other plants can still land on its stigma, so it is bagged.",
      fallback: { kind: "none" },
    },
    {
      id: "C13-M14",
      mistake: "Thinks a female flower sets seed on its own.",
      remediation: "Without pollen there is no fertilization and no seed.",
      fallback: { kind: "concept", id: "C09" },
    },
    {
      id: "C13-M15",
      mistake: "Thinks the danger ends once the chosen pollen is on.",
      remediation: "The stigma may still accept stray pollen, so the bag goes back on.",
      fallback: { kind: "none" },
    },
    {
      id: "C13-M16",
      mistake: "Forgets that the anthers are gone.",
      remediation: "An emasculated flower has no pollen of its own. The bag stops pollen from outside.",
      fallback: { kind: "none" },
    },
    {
      id: "C13-M17",
      mistake: "Thinks the bag changes the stigma.",
      remediation: "The stigma becomes ready by itself. The breeder waits for it.",
      fallback: { kind: "none" },
    },
    {
      id: "C13-M18",
      mistake: "Mixes up bagging with producing seedless fruit.",
      remediation: "The aim is hybrid seeds. The bag is opened to add the chosen pollen.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C13-Q1",
      source: { kind: "pyqvault-practice", ref: "up-board-12/sexual-reproduction-in-flowering-plants/2025 178a5ebc" },
      stem: t`In plant breeding, emasculation means`,
      verify: { kind: "value", inputs: {  }, params: { q: "emasculation" } },
      options: [
        { key: "A", text: t`removing the anthers from a flower bud`, correct: true, value: "remove_anthers" },
        { key: "B", text: t`removing the stigma from a flower bud`, correct: false, misconceptionId: "C13-M1", value: "remove_stigma" },
        { key: "C", text: t`covering a flower with a paper bag`, correct: false, misconceptionId: "C13-M2", value: "cover_flower" },
        { key: "D", text: t`dusting pollen on a chosen stigma`, correct: false, misconceptionId: "C13-M3", value: "dust_pollen" },
      ],
      solution: {
        steps: [
          t`The breeder must stop the flower from using its own pollen.`,
          t`So the anthers are removed from the bud before they open.`,
        ],
      },
    },
    {
      id: "C13-Q2",
      source: { kind: "pyqvault-practice", ref: "up-board-12/sexual-reproduction-in-flowering-plants/2025 c2a16829" },
      stem: t`A breeder crosses two plants with bisexual flowers. Which order of steps is right?`,
      verify: { kind: "value", inputs: {  }, params: { q: "order" } },
      options: [
        { key: "A", text: t`emasculate, bag, dust with pollen, bag again`, correct: true, value: "e_b_d" },
        { key: "B", text: t`bag, dust with pollen, emasculate, bag again`, correct: false, misconceptionId: "C13-M4", value: "b_e_d" },
        { key: "C", text: t`dust with pollen, emasculate, bag, bag again`, correct: false, misconceptionId: "C13-M5", value: "d_e_b" },
        { key: "D", text: t`emasculate, dust with pollen, bag, bag again`, correct: false, misconceptionId: "C13-M6", value: "e_d_b" },
      ],
      solution: {
        steps: [
          t`First remove the anthers from the bud, then bag it at once.`,
          t`When the stigma is ready, dust it with the chosen pollen and bag it again.`,
        ],
      },
    },
    {
      id: "C13-Q3",
      source: { kind: "pyqvault-practice", ref: "up-board-12/sexual-reproduction-in-flowering-plants/2024 9c5bb23b" },
      stem: t`Which one of these is **not** a false fruit?`,
      verify: { kind: "value", inputs: {  }, params: { q: "not_false" } },
      options: [
        { key: "A", text: t`Cashew`, correct: false, misconceptionId: "C13-M9", value: "cashew" },
        { key: "B", text: t`Mango`, correct: true, value: "mango" },
        { key: "C", text: t`Apple`, correct: false, misconceptionId: "C13-M7", value: "apple" },
        { key: "D", text: t`Strawberry`, correct: false, misconceptionId: "C13-M8", value: "strawberry" },
      ],
      solution: {
        steps: [
          t`In apple, strawberry and cashew the thalamus also forms part of the fruit.`,
          t`A mango develops only from the ovary: a true fruit.`,
        ],
      },
    },
    {
      id: "C13-Q4",
      source: { kind: "pyqvault-practice", ref: "up-board-12/sexual-reproduction-in-flowering-plants/2023 1827e76a" },
      stem: t`Why is an apple called a false fruit?`,
      verify: { kind: "value", inputs: {  }, params: { q: "why_apple" } },
      options: [
        { key: "A", text: t`It forms without fertilization`, correct: false, misconceptionId: "C13-M10", value: "no_fertilization" },
        { key: "B", text: t`Its flesh grows from the ovule`, correct: false, misconceptionId: "C13-M11", value: "flesh_ovule" },
        { key: "C", text: t`Its flesh grows from the ovary`, correct: false, misconceptionId: "C13-M12", value: "flesh_ovary" },
        { key: "D", text: t`Its flesh grows from the thalamus`, correct: true, value: "thalamus" },
      ],
      solution: {
        steps: [
          t`A true fruit grows only from the ovary.`,
          t`An apple's flesh grows from the thalamus, so it is a false fruit.`,
        ],
      },
    },
    {
      id: "C13-Q5",
      source: { kind: "pyqvault-practice", ref: "up-board-12/sexual-reproduction-in-flowering-plants/2023 220f5638" },
      stem: t`The female parent in a cross bears only female flowers. Which step can the breeder skip?`,
      verify: { kind: "value", inputs: {  }, params: { q: "skip" } },
      options: [
        { key: "A", text: t`Emasculation`, correct: true, value: "emasculation" },
        { key: "B", text: t`Bagging`, correct: false, misconceptionId: "C13-M13", value: "bagging" },
        { key: "C", text: t`Dusting with pollen`, correct: false, misconceptionId: "C13-M14", value: "dusting" },
        { key: "D", text: t`Bagging again`, correct: false, misconceptionId: "C13-M15", value: "bagging_again" },
      ],
      solution: {
        steps: [
          t`Emasculation removes anthers.`,
          t`A female flower has none, so this step is not needed.`,
        ],
      },
    },
    {
      id: "C13-Q6",
      source: { kind: "pyqvault-practice", ref: "up-board-12/sexual-reproduction-in-flowering-plants/2024 c04f4f19" },
      stem: t`Why is an emasculated flower covered with a bag?`,
      verify: { kind: "value", inputs: {  }, params: { q: "why_bag" } },
      options: [
        { key: "A", text: t`To keep its own pollen on the stigma`, correct: false, misconceptionId: "C13-M16", value: "own_pollen" },
        { key: "B", text: t`To make the stigma ripen sooner`, correct: false, misconceptionId: "C13-M17", value: "ripen" },
        { key: "C", text: t`To make the fruit grow without seeds`, correct: false, misconceptionId: "C13-M18", value: "seedless" },
        { key: "D", text: t`To keep unwanted pollen off the stigma`, correct: true, value: "no_stray" },
      ],
      solution: {
        steps: [
          t`The stigma is still open to pollen brought by wind or insects.`,
          t`The bag keeps that unwanted pollen away until the chosen pollen is dusted on.`,
        ],
      },
    },
  ],
};
