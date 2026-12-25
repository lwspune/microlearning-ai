import type { Concept } from "../../../types.ts";
import { dietJobs, dietPlate, ironAnaemia, mineralUses, vitaminNames, vitaminSources } from "../figures.ts";

const t = String.raw;

export const c07: Concept = {
  id: "C07",
  status: "approved",
  hook: {
    prompt: t`Old advice says carrots and pumpkin are good for the eyes. What in them helps?`,
    reveal: t`Their orange pigment, carotene, which the body turns into vitamin A (retinol), needed for vision in dim light.`,
  },
  explanation: {
    intuition: [
      t`Vitamins and minerals are needed in small amounts, yet a lack of one causes disease.`,
      t`Exams ask each vitamin by its chemical name: B₁ is thiamine, C is ascorbic acid.`,
      t`**Minerals** are inorganic elements, such as iron, iodine and calcium, taken in with food and water.`,
      t`A **balanced diet** gives every nutrient in the right amount, plus roughage and water.`,
    ],
    figure: dietPlate,
    formal: [
      {
        title: "Chemical names of vitamins",
        points: [
          t`A is **retinol**. B₁ is **thiamine**; its lack causes beriberi.`,
          t`B₂ is **riboflavin**. B₃ is **niacin**; its lack causes pellagra.`,
          t`B₁₂ is **cobalamin**; its lack causes pernicious anaemia.`,
          t`C is **ascorbic acid** (scurvy). D is **calciferol** (rickets).`,
          t`E is **tocopherol**, an antioxidant that protects cell membranes.`,
          t`K is **phylloquinone**, needed to make the blood clotting factors.`,
        ],
        figure: vitaminNames,
      },
      {
        title: "Where vitamins come from",
        points: [
          t`Bacteria in the large intestine make vitamin K and some B vitamins, such as B₁₂.`,
          t`The skin makes vitamin D in sunlight.`,
          t`Humans cannot make vitamin C; it comes from fresh fruits such as citrus and amla.`,
          t`Orange **carotene** in carrots and pumpkin is turned into vitamin A in the body.`,
          t`B and C dissolve in water: apart from B₁₂, the body stores little, and the extra leaves in urine.`,
        ],
        figure: vitaminSources,
      },
      {
        title: "Minerals",
        points: [
          t`**Iron** builds haemoglobin, which carries oxygen; its lack causes anaemia.`,
          t`**Iodine** is needed to make thyroxine; its lack causes goitre, prevented by iodised salt.`,
          t`**Calcium** and **phosphorus** build bones and teeth, as calcium phosphate.`,
          t`**Sodium** and **potassium** are needed to carry nerve impulses.`,
          t`Green leafy vegetables give iron and vitamins.`,
        ],
        figure: mineralUses,
      },
      {
        title: "A balanced diet",
        points: [
          t`Seven components: carbohydrates, proteins, fats, vitamins, minerals, roughage and water.`,
          t`Carbohydrates and fats give energy; proteins build and repair the body.`,
          t`**Roughage** (dietary fibre) gives no energy, but it helps food move and prevents constipation.`,
          t`Water carries nutrients and wastes and helps keep body temperature steady.`,
          t`**Gout** comes from too much uric acid in the blood; it is made from purines, so patients cut purine-rich food.`,
        ],
        figure: dietJobs,
      },
    ],
    worked: {
      prompt: t`A girl is pale and tires easily. Her diet has few green leafy vegetables. Which mineral is she likely short of, and why does it matter?`,
      steps: [
        t`Green leafy vegetables are a main source of iron.`,
        t`Iron is needed to build haemoglobin, which carries oxygen in the blood.`,
        t`Too little haemoglobin is anaemia: pale skin and tiredness.`,
      ],
      answer: t`Iron; without it she makes too little haemoglobin and has anaemia`,
      figure: ironAnaemia,
    },
    visualSpec: t`A plate split into the seven components of a balanced diet; tapping each shows its job and two foods.`,
  },
  misconceptions: [
    {
      id: "C07-M1",
      mistake: "Swaps B1 and B2: takes riboflavin for B1.",
      remediation: "B₁ is thiamine (beriberi); B₂ is riboflavin.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M2",
      mistake: "Thinks retinol is a B vitamin.",
      remediation: "Retinol is vitamin A; B₁ is thiamine.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M3",
      mistake: "Takes tocopherol for vitamin B1.",
      remediation: "Tocopherol is vitamin E, an antioxidant; B₁ is thiamine.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M4",
      mistake: "Thinks vitamin A is water-soluble, like B.",
      remediation: "A is fat-soluble and stored in the liver; only B and C dissolve in water and pass out in urine.",
      fallback: { kind: "ext", topic: "Vitamins (Chemistry: Biomolecules)" },
    },
    {
      id: "C07-M5",
      mistake: "Thinks vitamin D is water-soluble, like C.",
      remediation: "D is fat-soluble and stored in the body; B and C are the water-soluble pair.",
      fallback: { kind: "ext", topic: "Vitamins (Chemistry: Biomolecules)" },
    },
    {
      id: "C07-M6",
      mistake: "Reverses the groups: thinks the fat-soluble vitamins pass out in urine.",
      remediation: "Fat-soluble A, D, E and K are stored in the liver and fat; water-soluble B and C leave in urine.",
      fallback: { kind: "ext", topic: "Vitamins (Chemistry: Biomolecules)" },
    },
    {
      id: "C07-M7",
      mistake: "Thinks gut bacteria make vitamin D.",
      remediation: "The skin makes vitamin D in sunlight; bacteria in the large intestine make vitamin K.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M8",
      mistake: "Thinks vitamin C is made inside the body.",
      remediation: "Humans cannot make vitamin C; it must come from fresh fruits such as citrus and amla.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M9",
      mistake: "Thinks gut bacteria make vitamin A.",
      remediation: "Vitamin A comes from food: carotene in carrots and pumpkin is turned into vitamin A.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M10",
      mistake: "Confuses iodine with iron.",
      remediation: "Iron builds haemoglobin; iodine is needed to make thyroxine in the thyroid gland.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M11",
      mistake: "Thinks iodine goes into insulin.",
      remediation: "Insulin is a pancreas hormone with no iodine in it; iodine goes into thyroxine.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M12",
      mistake: "Thinks iodine goes into adrenaline.",
      remediation: "Adrenaline comes from the adrenal glands and has no iodine; iodine goes into thyroxine, made by the thyroid.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M13",
      mistake: "Thinks iron strengthens bones.",
      remediation: "Iron builds haemoglobin; bones and teeth are mainly calcium phosphate, so they need calcium and phosphorus.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M14",
      mistake: "Thinks sodium and potassium build bones.",
      remediation: "Sodium and potassium carry nerve impulses; calcium and phosphorus build bones and teeth.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M15",
      mistake: "Thinks iodine builds bones.",
      remediation: "Iodine is needed for thyroxine; bones need calcium and phosphorus.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M16",
      mistake: "Leaves out roughage and water because they give no energy.",
      remediation: "A balanced diet also needs roughage, which keeps food moving, and water, which carries nutrients and wastes.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M17",
      mistake: "Leaves out fats as harmful, and roughage as useless.",
      remediation: "Fats give energy and carry vitamins A, D, E and K, and roughage keeps food moving: a balanced diet needs both.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M18",
      mistake: "Leaves out carbohydrates, thinking proteins and fats give enough energy.",
      remediation: "Carbohydrates are the main source of energy; a balanced diet has all seven components.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C07-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/human-physiology/2025 Apr 444f9493" },
      stem: t`Vitamin B₁ is also known as`,
      verify: { kind: "value", inputs: {  }, params: { q: "b1" } },
      options: [
        { key: "A", text: t`Retinol`, correct: false, misconceptionId: "C07-M2", value: "retinol" },
        { key: "B", text: t`Tocopherol`, correct: false, misconceptionId: "C07-M3", value: "tocopherol" },
        { key: "C", text: t`Thiamine`, correct: true, value: "thiamine" },
        { key: "D", text: t`Riboflavin`, correct: false, misconceptionId: "C07-M1", value: "riboflavin" },
      ],
      solution: {
        steps: [
          t`B₁ is thiamine; B₂ is riboflavin, A is retinol and E is tocopherol.`,
          t`So vitamin B₁ is thiamine.`,
        ],
      },
    },
    {
      id: "C07-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/human-physiology/practice 9e7a8d75" },
      stem: t`The vitamins that are generally excreted in urine are`,
      verify: { kind: "value", inputs: {  }, params: { q: "urine" } },
      options: [
        { key: "A", text: t`Vitamins A and B`, correct: false, misconceptionId: "C07-M4", value: "a_and_b" },
        { key: "B", text: t`Vitamins C and D`, correct: false, misconceptionId: "C07-M5", value: "c_and_d" },
        { key: "C", text: t`Vitamins D and K`, correct: false, misconceptionId: "C07-M6", value: "d_and_k" },
        { key: "D", text: t`Vitamins B and C`, correct: true, value: "b_and_c" },
      ],
      solution: {
        steps: [
          t`Vitamins A, D, E and K are fat-soluble and are stored in the liver and fat.`,
          t`B and C dissolve in water; apart from B₁₂, the body stores little, and the extra leaves in urine.`,
          t`So vitamins B and C are excreted in urine.`,
        ],
      },
    },
    {
      id: "C07-Q3",
      source: { kind: "authored" },
      stem: t`Bacteria living in the human large intestine make which one of these vitamins?`,
      verify: { kind: "value", inputs: {  }, params: { q: "bacteria" } },
      options: [
        { key: "A", text: t`Vitamin A`, correct: false, misconceptionId: "C07-M9", value: "vit_a" },
        { key: "B", text: t`Vitamin K`, correct: true, value: "vit_k" },
        { key: "C", text: t`Vitamin D`, correct: false, misconceptionId: "C07-M7", value: "vit_d" },
        { key: "D", text: t`Vitamin C`, correct: false, misconceptionId: "C07-M8", value: "vit_c" },
      ],
      solution: {
        steps: [
          t`Vitamin D is made in the skin in sunlight, not by bacteria.`,
          t`Vitamins A and C come from food.`,
          t`Bacteria in the large intestine make vitamin K.`,
        ],
      },
    },
    {
      id: "C07-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/human-physiology/2025 Sep 5b951590" },
      stem: t`Iodised salt is a vital part of our diet because iodine is essential for the synthesis of`,
      verify: { kind: "value", inputs: {  }, params: { q: "iodine" } },
      options: [
        { key: "A", text: t`thyroxine`, correct: true, value: "thyroxine" },
        { key: "B", text: t`haemoglobin`, correct: false, misconceptionId: "C07-M10", value: "haemoglobin" },
        { key: "C", text: t`insulin`, correct: false, misconceptionId: "C07-M11", value: "insulin" },
        { key: "D", text: t`adrenaline`, correct: false, misconceptionId: "C07-M12", value: "adrenaline" },
      ],
      solution: {
        steps: [
          t`The thyroid gland uses iodine to make the hormone thyroxine.`,
          t`Too little iodine causes goitre; iodised salt prevents it.`,
          t`So iodine is essential for the synthesis of thyroxine.`,
        ],
      },
    },
    {
      id: "C07-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/human-physiology/practice 102db644" },
      stem: t`A shortage of which two minerals weakens the bones and teeth?`,
      verify: { kind: "value", inputs: {  }, params: { q: "bones" } },
      options: [
        { key: "A", text: t`Calcium and iron`, correct: false, misconceptionId: "C07-M13", value: "ca_and_fe" },
        { key: "B", text: t`Sodium and potassium`, correct: false, misconceptionId: "C07-M14", value: "na_and_k" },
        { key: "C", text: t`Iodine and calcium`, correct: false, misconceptionId: "C07-M15", value: "iodine_and_ca" },
        { key: "D", text: t`Calcium and phosphorus`, correct: true, value: "ca_and_p" },
      ],
      solution: {
        steps: [
          t`Bones and teeth are made mainly of calcium phosphate.`,
          t`So a shortage of calcium or phosphorus weakens them.`,
          t`Iron is for haemoglobin, iodine for thyroxine, sodium and potassium for nerve impulses.`,
        ],
      },
    },
    {
      id: "C07-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/human-physiology/2024 Sep 086307de" },
      stem: t`Which combination best lists the components of a balanced diet?`,
      verify: { kind: "value", inputs: {  }, params: { q: "diet" } },
      options: [
        { key: "A", text: t`Carbohydrates, proteins, fats, vitamins, minerals, roughage and water`, correct: true, value: "all_seven" },
        { key: "B", text: t`Carbohydrates, proteins, fats, vitamins and minerals`, correct: false, misconceptionId: "C07-M16", value: "no_roughage_water" },
        { key: "C", text: t`Carbohydrates, proteins, vitamins, minerals and water`, correct: false, misconceptionId: "C07-M17", value: "no_fat_roughage" },
        { key: "D", text: t`Proteins, fats, vitamins, minerals, roughage and water`, correct: false, misconceptionId: "C07-M18", value: "no_carbohydrate" },
      ],
      solution: {
        steps: [
          t`A balanced diet has nutrients for energy, growth and protection: carbohydrates, proteins, fats, vitamins and minerals.`,
          t`It also needs roughage and water, though they give no energy.`,
          t`So all seven components belong in it.`,
        ],
      },
    },
  ],
};
