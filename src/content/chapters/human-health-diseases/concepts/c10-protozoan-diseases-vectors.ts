import type { Concept } from "../../../types.ts";
import { houseflyFigure, kalaAzarFigure, mosquitoVectors, protozoanOrNot, sleepingSicknessFigure, vectorIdea, vectorMatchWorked } from "../figures.ts";

const t = String.raw;

export const c10: Concept = {
  id: "C10",
  status: "approved",
  hook: {
    prompt: t`Kala-azar means 'black fever'. It starts with a sandfly bite, yet the sandfly is not its cause. What is?`,
    reveal: t`A protozoan, *Leishmania donovani*, that the sandfly carries from person to person. The fly is the vector; the protozoan is the pathogen.`,
  },
  explanation: {
    intuition: [
      t`A **pathogen** is the organism that causes a disease.`,
      t`A **vector** is an animal, often an insect, that carries a pathogen from one person to another.`,
      t`The vector is not the pathogen: the mosquito carries *Plasmodium*, and *Plasmodium* causes malaria.`,
      t`Several protozoans cause diseases spread by the bites of insects.`,
      t`Killing the vectors and avoiding their bites helps stop these diseases spreading.`,
    ],
    figure: vectorIdea,
    formal: [
      {
        title: "Kala-azar",
        points: [
          t`Caused by the flagellate protozoan *Leishmania donovani*.`,
          t`Spread by the bite of the **sandfly**, *Phlebotomus*.`,
          t`Long fever, a swollen spleen and liver, and darkened skin, which gives the name 'black fever'.`,
          t`*Leishmania* multiplies asexually by **binary fission**: one cell splits into two.`,
        ],
        figure: kalaAzarFigure,
      },
      {
        title: "Sleeping sickness",
        points: [
          t`Caused by the flagellate protozoan *Trypanosoma brucei*; *T. brucei gambiense* is one of its subspecies.`,
          t`Spread by the bite of the **tsetse fly**, *Glossina*.`,
          t`It is found in tropical Africa.`,
          t`The parasite finally reaches the brain, and the patient becomes very sleepy.`,
        ],
        figure: sleepingSicknessFigure,
      },
      {
        title: "Mosquito vectors",
        points: [
          t`Only **female** mosquitoes suck blood, so only females spread disease.`,
          t`Female *Anopheles* carries *Plasmodium*, the protozoan of **malaria**.`,
          t`Female *Culex* carries *Wuchereria*, the worm of **filariasis**.`,
          t`*Aedes* carries the viruses of **dengue**, **chikungunya** and **Zika**.`,
          t`**Blackwater fever**, with dark urine, is a complication of severe *P. falciparum* malaria.`,
        ],
        figure: mosquitoVectors,
      },
      {
        title: "Housefly: a mechanical carrier",
        points: [
          t`A housefly does not bite or inject germs into blood.`,
          t`It sits on faeces, then on food, carrying germs on its legs and body.`,
          t`So it spreads the germs of **typhoid**, **cholera** and **dysentery**.`,
          t`Covering food and keeping surroundings clean stops this spread.`,
        ],
        figure: houseflyFigure,
      },
      {
        title: "Protozoan or not",
        points: [
          t`Protozoan: malaria, amoebiasis, kala-azar and sleeping sickness.`,
          t`Bacterial: typhoid, cholera and tuberculosis. Viral: dengue and chikungunya.`,
          t`Filariasis is caused by a worm, not a protozoan.`,
          t`An insect vector does not make a disease protozoan: *Aedes* carries viruses, *Culex* a worm.`,
        ],
        figure: protozoanOrNot,
      },
    ],
    worked: {
      prompt: t`Match each vector with its disease. Vectors: (A) female *Anopheles*, (B) *Culex*, (C) sandfly, (D) tsetse fly. Diseases: (1) kala-azar, (2) sleeping sickness, (3) filariasis, (4) malaria.`,
      steps: [
        t`Female *Anopheles* carries *Plasmodium*: A–4, malaria.`,
        t`*Culex* carries *Wuchereria*: B–3, filariasis.`,
        t`The sandfly carries *Leishmania*: C–1, kala-azar.`,
        t`The tsetse fly carries *Trypanosoma*: D–2, sleeping sickness.`,
      ],
      answer: t`A–4, B–3, C–1, D–2`,
      figure: vectorMatchWorked,
    },
    visualSpec: t`A table of insects (female Anopheles, female Culex, Aedes, sandfly, tsetse fly, housefly); tapping each shows the pathogen it carries and the disease.`,
  },
  misconceptions: [
    {
      id: "C10-M1",
      mistake: "Swaps the parasites of sleeping sickness and kala-azar (Leishmania for Trypanosoma).",
      remediation: "*Trypanosoma* causes sleeping sickness; *Leishmania* causes kala-azar.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M2",
      mistake: "Takes the vector for the pathogen, or the pathogen for the vector.",
      remediation: "The pathogen causes the disease; the vector only carries it. Flies and mosquitoes are vectors; protozoans, bacteria and viruses are pathogens.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M3",
      mistake: "Thinks sleeping sickness is a viral disease, like dengue.",
      remediation: "Sleeping sickness is caused by a protozoan, *Trypanosoma*; the tsetse fly carries it.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M4",
      mistake: "Carries over the multiple fission of Plasmodium in liver cells and RBCs to Leishmania.",
      remediation: "Multiple fission is how *Plasmodium* forms merozoites; *Leishmania* splits in two by binary fission.",
      fallback: { kind: "concept", id: "C02" },
    },
    {
      id: "C10-M5",
      mistake: "Carries over the sporogony of Plasmodium in the mosquito to Leishmania.",
      remediation: "Sporogony forms *Plasmodium* sporozoites in the mosquito; *Leishmania* multiplies by binary fission.",
      fallback: { kind: "concept", id: "C02" },
    },
    {
      id: "C10-M6",
      mistake: "Thinks Leishmania buds, like yeast.",
      remediation: "Budding is how yeast and *Hydra* multiply; *Leishmania* splits in two by binary fission.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M7",
      mistake: "Swaps the vectors of kala-azar and sleeping sickness.",
      remediation: "The sandfly carries kala-azar; the tsetse fly carries sleeping sickness.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M8",
      mistake: "Thinks the Anopheles mosquito spreads every protozoan disease.",
      remediation: "Female *Anopheles* carries malaria; kala-azar is carried by the sandfly.",
      fallback: { kind: "concept", id: "C02" },
    },
    {
      id: "C10-M9",
      mistake: "Thinks the housefly bites and injects germs, like a mosquito.",
      remediation: "A housefly does not bite; it carries germs from faeces to food on its legs and body.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M10",
      mistake: "Thinks male mosquitoes spread malaria.",
      remediation: "Only female mosquitoes suck blood, so only the female *Anopheles* passes on *Plasmodium*.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M11",
      mistake: "Swaps the vectors of malaria and filariasis (Culex for Anopheles).",
      remediation: "Female *Anopheles* carries malaria; female *Culex* carries filariasis.",
      fallback: { kind: "concept", id: "C02" },
    },
    {
      id: "C10-M12",
      mistake: "Thinks Aedes, the dengue mosquito, carries malaria.",
      remediation: "*Aedes* carries dengue, chikungunya and Zika; female *Anopheles* carries malaria.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M13",
      mistake: "Thinks typhoid and cholera germs are breathed in.",
      remediation: "Typhoid and cholera germs are swallowed with food or water soiled by faeces; flies carry them onto food.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M14",
      mistake: "Takes typhoid and tuberculosis, which are bacterial, for protozoan diseases.",
      remediation: "Typhoid (*Salmonella typhi*) and tuberculosis (*Mycobacterium tuberculosis*) are caused by bacteria.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M15",
      mistake: "Thinks every disease spread by an insect is protozoan, so dengue and chikungunya too.",
      remediation: "Dengue and chikungunya are viral, though *Aedes* carries them; the vector does not decide the pathogen.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M16",
      mistake: "Counts filariasis as a protozoan disease, like malaria.",
      remediation: "Filariasis is caused by a roundworm, *Wuchereria bancrofti*, not a protozoan.",
      fallback: { kind: "concept", id: "C02" },
    },
  ],
  items: [
    {
      id: "C10-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/microbiology-and-disease/2017 Apr 99e6810a" },
      stem: t`Sleeping sickness is caused by`,
      verify: { kind: "value", inputs: {  }, params: { q: "sleeping" } },
      options: [
        { key: "A", text: t`the protozoan *Leishmania*`, correct: false, misconceptionId: "C10-M1", value: "leishmania_p" },
        { key: "B", text: t`the tsetse fly, *Glossina*`, correct: false, misconceptionId: "C10-M2", value: "tsetse_fly_p" },
        { key: "C", text: t`a virus carried by the tsetse fly`, correct: false, misconceptionId: "C10-M3", value: "virus_p" },
        { key: "D", text: t`the protozoan *Trypanosoma*`, correct: true, value: "trypanosoma_p" },
      ],
      solution: {
        steps: [
          t`Sleeping sickness is caused by the flagellate protozoan *Trypanosoma*.`,
          t`The tsetse fly is only its vector: it carries *Trypanosoma* from person to person.`,
        ],
      },
    },
    {
      id: "C10-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/microbiology-and-disease/practice 1c018be2" },
      stem: t`*Leishmania*, the cause of kala-azar, multiplies asexually by`,
      verify: { kind: "value", inputs: {  }, params: { q: "fission" } },
      options: [
        { key: "A", text: t`binary fission`, correct: true, value: "binary_fission" },
        { key: "B", text: t`multiple fission`, correct: false, misconceptionId: "C10-M4", value: "multiple_fission" },
        { key: "C", text: t`sporogony`, correct: false, misconceptionId: "C10-M5", value: "sporogony_r" },
        { key: "D", text: t`budding`, correct: false, misconceptionId: "C10-M6", value: "budding_r" },
      ],
      solution: {
        steps: [
          t`*Leishmania donovani* is a single-celled flagellate protozoan.`,
          t`It multiplies asexually by binary fission: one cell splits into two.`,
        ],
      },
    },
    {
      id: "C10-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/microbiology-and-disease/practice 443b49a5" },
      stem: t`Kala-azar is spread from one person to another by`,
      verify: { kind: "value", inputs: {  }, params: { q: "kala" } },
      options: [
        { key: "A", text: t`the female *Anopheles* mosquito`, correct: false, misconceptionId: "C10-M8", value: "anopheles_v" },
        { key: "B", text: t`the sandfly, *Phlebotomus*`, correct: true, value: "sandfly_v" },
        { key: "C", text: t`*Leishmania donovani*`, correct: false, misconceptionId: "C10-M2", value: "leishmania_v" },
        { key: "D", text: t`the tsetse fly, *Glossina*`, correct: false, misconceptionId: "C10-M7", value: "tsetse_fly_v" },
      ],
      solution: {
        steps: [
          t`*Leishmania donovani* is the pathogen of kala-azar, not its carrier.`,
          t`It is carried from person to person by the bite of the sandfly, *Phlebotomus*.`,
        ],
      },
    },
    {
      id: "C10-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/microbiology-and-disease/2025 Apr 9cb7e1e9" },
      stem: t`The vector of malaria parasites is the`,
      verify: { kind: "value", inputs: {  }, params: { q: "malaria" } },
      options: [
        { key: "A", text: t`female *Culex* mosquito`, correct: false, misconceptionId: "C10-M11", value: "female_culex" },
        { key: "B", text: t`female *Aedes* mosquito`, correct: false, misconceptionId: "C10-M12", value: "female_aedes" },
        { key: "C", text: t`female *Anopheles* mosquito`, correct: true, value: "female_anopheles" },
        { key: "D", text: t`male *Anopheles* mosquito`, correct: false, misconceptionId: "C10-M10", value: "male_anopheles" },
      ],
      solution: {
        steps: [
          t`Only female mosquitoes suck blood, so only females pass on parasites.`,
          t`*Plasmodium* is carried by the female *Anopheles* mosquito.`,
        ],
      },
    },
    {
      id: "C10-Q5",
      source: { kind: "authored" },
      stem: t`Houseflies spread the germs of typhoid and cholera. Which statement about the housefly is true?`,
      verify: { kind: "value", inputs: {  }, params: { q: "housefly" } },
      options: [
        { key: "A", text: t`It carries germs from faeces to food on its legs and body.`, correct: true, value: "carries_on_body" },
        { key: "B", text: t`It is itself the pathogen that causes typhoid.`, correct: false, misconceptionId: "C10-M2", value: "fly_is_pathogen" },
        { key: "C", text: t`It bites people and injects the germs into their blood.`, correct: false, misconceptionId: "C10-M9", value: "bites_injects" },
        { key: "D", text: t`It releases the germs into the air, and people breathe them in.`, correct: false, misconceptionId: "C10-M13", value: "through_air" },
      ],
      solution: {
        steps: [
          t`A housefly does not bite; it sits on faeces and then on food.`,
          t`Germs stick to its legs and body and are left on the food: it is a mechanical carrier.`,
        ],
      },
    },
    {
      id: "C10-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/microbiology-and-disease/practice 462dbd32" },
      stem: t`Which pair of diseases is caused by protozoans?`,
      verify: { kind: "value", inputs: {  }, params: { q: "protozoan" } },
      options: [
        { key: "A", text: t`Malaria and kala-azar`, correct: true, value: "malaria_kala_azar" },
        { key: "B", text: t`Typhoid and tuberculosis`, correct: false, misconceptionId: "C10-M14", value: "typhoid_tb" },
        { key: "C", text: t`Dengue and chikungunya`, correct: false, misconceptionId: "C10-M15", value: "dengue_chikungunya" },
        { key: "D", text: t`Malaria and filariasis`, correct: false, misconceptionId: "C10-M16", value: "malaria_filariasis" },
      ],
      solution: {
        steps: [
          t`Malaria is caused by *Plasmodium*, and kala-azar by *Leishmania*: both protozoans.`,
          t`Typhoid and tuberculosis are bacterial, dengue and chikungunya viral, and filariasis is caused by a worm.`,
        ],
      },
    },
  ],
};
