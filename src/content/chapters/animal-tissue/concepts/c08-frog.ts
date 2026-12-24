import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c08: Concept = {
  id: "C08",
  status: "approved",
  hook: {
    prompt: t`A frog never drinks water. How does it get any?`,
    reveal: t`It absorbs water through its moist skin, the same skin it breathes through.`,
  },
  explanation: {
    intuition: [
      t`The frog shows how tissues build organs and organ systems in one animal.`,
      t`India's common frog is *Rana tigrina*, an amphibian of phylum Chordata.`,
      t`It is **cold-blooded** (a poikilotherm): its temperature follows its surroundings.`,
      t`It lives on land and in fresh water, and changes colour to hide (camouflage).`,
      t`It sleeps through peak summer (**aestivation**) and winter (**hibernation**) in burrows.`,
    ],
    figure: F.frogLevels,
    formal: [
      {
        title: "The body outside",
        points: [
          t`Skin: moist and slippery with mucus; olive green with dark spots above, pale yellow below.`,
          t`Body: head and trunk only, with no neck and no tail.`,
          t`Bulging eyes with a **nictitating membrane**; a tympanum behind each eye.`,
          t`Forelimbs end in four digits; webbed hind limbs in five.`,
          t`Males have **vocal sacs** and a **copulatory pad** on the first digit of each forelimb.`,
        ],
      },
      {
        title: "Food and breathing",
        points: [
          t`A short gut, as frogs are carnivores; a bilobed tongue catches prey.`,
          t`Bile from the liver is stored in the gall bladder; wastes leave by the **cloaca**.`,
          t`In water, the frog breathes through its **skin** only: cutaneous respiration.`,
          t`On land, it uses skin, **buccal cavity** and **lungs** (pulmonary respiration).`,
          t`In aestivation and hibernation, gases are exchanged through the skin.`,
        ],
        figure: F.frogBreathing,
      },
      {
        title: "Blood and circulation",
        points: [
          t`A closed circulation, plus a lymphatic system.`,
          t`The heart has **three chambers**: two atria and one ventricle.`,
          t`The **sinus venosus** joins the right atrium and takes blood from the **vena cava**.`,
          t`The ventricle opens into the **conus arteriosus**.`,
          t`**Hepatic portal system**: liver and intestine; **renal portal system**: kidneys and lower body.`,
          t`Red blood cells are nucleated and carry haemoglobin.`,
        ],
        figure: F.frogHeart,
      },
      {
        title: "Wastes and nerves",
        points: [
          t`Kidneys, ureters, a urinary bladder and the cloaca remove wastes; frogs excrete urea (**ureotelic**).`,
          t`In males the ureter is a urinogenital duct; in females ureter and oviduct open separately into the cloaca.`,
          t`**Ten pairs** of cranial nerves arise from the brain.`,
          t`Fore-brain, mid-brain (optic lobes) and hind-brain (cerebellum and medulla oblongata).`,
        ],
        figure: F.frogWastesBrain,
      },
      {
        title: "Reproduction",
        points: [
          t`Fertilisation is **external**, in water.`,
          t`A female lays 2500 to 3000 eggs at a time.`,
          t`The egg hatches into a **tadpole**, which changes into an adult by metamorphosis.`,
        ],
        figure: F.frogLifeCycle,
      },
    ],
    worked: {
      prompt: t`A frog buries itself in mud through a hot summer. How does it breathe there?`,
      steps: [
        t`This summer sleep is aestivation.`,
        t`During aestivation, gases are exchanged through the skin.`,
      ],
      answer: t`Through its skin`,
    },
    visualSpec: t`A frog outline with tappable organs: skin, buccal cavity, lungs, heart and cloaca.`,
  },
  misconceptions: [
    {
      id: "C08-M1",
      mistake: "Gives the frog the twelve pairs of cranial nerves that humans have.",
      remediation: "A frog's brain gives off ten pairs of cranial nerves.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M2",
      mistake: "Counts single nerves instead of pairs.",
      remediation: "The count is in pairs: ten pairs, one of each on either side.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M3",
      mistake: "Takes the number of human spinal nerve pairs.",
      remediation: "Thirty-one pairs is the human count of spinal nerves; the frog has ten pairs of cranial nerves.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M4",
      mistake: "Thinks the lungs work under water.",
      remediation: "Lungs breathe air; under water a frog breathes through its skin.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M5",
      mistake: "Thinks the buccal cavity breathes under water too.",
      remediation: "Buccal breathing needs air, so it works on land; under water only the skin is used.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M6",
      mistake: "Thinks the adult frog keeps a tadpole's gills.",
      remediation: "Gills belong to the tadpole; the adult breathes through skin, buccal cavity and lungs.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M7",
      mistake: "Swaps the renal portal system with the hepatic one.",
      remediation: "The hepatic portal system links liver and intestine; the renal one links kidneys and the lower body.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M8",
      mistake: "Takes the pulmonary circulation for a portal system.",
      remediation: "A portal system joins two organs' capillaries through veins; lungs and heart are joined by pulmonary vessels.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M9",
      mistake: "Thinks a portal vein ends at the heart.",
      remediation: "A portal vein carries blood from one organ's capillaries to another organ, not to the heart.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M10",
      mistake: "Takes the pulmonary vein, which brings blood from the lungs, for the body's return vessel.",
      remediation: "Blood from the body returns by the vena cava to the sinus venosus.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M11",
      mistake: "Thinks an artery brings blood back to the heart.",
      remediation: "Arteries such as the aorta carry blood away from the heart; veins bring it back.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M12",
      mistake: "Takes the webbed hind feet, which both sexes have, as a male mark.",
      remediation: "Both sexes have webbed feet; the male's marks are vocal sacs and forelimb copulatory pads.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M13",
      mistake: "Puts the copulatory pad on the hind limb.",
      remediation: "The copulatory pad is on the first digit of each forelimb.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M14",
      mistake: "Takes the nictitating membrane, which both sexes have, as a male mark.",
      remediation: "Both sexes have a nictitating membrane; the male's marks are vocal sacs and forelimb copulatory pads.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C08-Q1",
      source: { kind: "authored" },
      stem: t`How many pairs of cranial nerves arise from a frog's brain?`,
      verify: { kind: "value", inputs: {  }, params: { q: "cranial" } },
      options: [
        { key: "A", text: t`$10$`, correct: true, value: "10" },
        { key: "B", text: t`$12$`, correct: false, misconceptionId: "C08-M1", value: "12" },
        { key: "C", text: t`$20$`, correct: false, misconceptionId: "C08-M2", value: "20" },
        { key: "D", text: t`$31$`, correct: false, misconceptionId: "C08-M3", value: "31" },
      ],
      solution: {
        steps: [
          t`The brain gives off cranial nerves in pairs.`,
          t`A frog has ten pairs.`,
        ],
      },
    },
    {
      id: "C08-Q2",
      source: { kind: "authored" },
      stem: t`When a frog is under water, it respires through`,
      verify: { kind: "value", inputs: {  }, params: { q: "water" } },
      options: [
        { key: "A", text: t`its lungs`, correct: false, misconceptionId: "C08-M4", value: "lungs" },
        { key: "B", text: t`its skin and buccal cavity`, correct: false, misconceptionId: "C08-M5", value: "skin_and_buccal" },
        { key: "C", text: t`gills`, correct: false, misconceptionId: "C08-M6", value: "gills" },
        { key: "D", text: t`its skin only`, correct: true, value: "skin_only" },
      ],
      solution: {
        steps: [
          t`Under water, dissolved oxygen diffuses through the moist skin.`,
          t`Lungs and buccal cavity need air, so only the skin works.`,
        ],
      },
    },
    {
      id: "C08-Q3",
      source: { kind: "authored" },
      stem: t`In a frog, the renal portal system is a venous connection between`,
      verify: { kind: "value", inputs: {  }, params: { q: "renal_portal" } },
      options: [
        { key: "A", text: t`the liver and the intestine`, correct: false, misconceptionId: "C08-M7", value: "liver_intestine" },
        { key: "B", text: t`the lungs and the heart`, correct: false, misconceptionId: "C08-M8", value: "lungs_heart" },
        { key: "C", text: t`the kidneys and the heart`, correct: false, misconceptionId: "C08-M9", value: "kidney_heart" },
        { key: "D", text: t`the kidneys and the lower parts of the body`, correct: true, value: "kidney_lower_body" },
      ],
      solution: {
        steps: [
          t`The hepatic portal system links liver and intestine.`,
          t`The renal portal system links the kidneys and the lower body.`,
        ],
      },
    },
    {
      id: "C08-Q4",
      source: { kind: "authored" },
      stem: t`Which vessel brings deoxygenated blood from the frog's body to its heart?`,
      verify: { kind: "value", inputs: {  }, params: { q: "to_heart" } },
      options: [
        { key: "A", text: t`the aorta`, correct: false, misconceptionId: "C08-M11", value: "aorta" },
        { key: "B", text: t`the hepatic portal vein`, correct: false, misconceptionId: "C08-M9", value: "hepatic_portal_vein" },
        { key: "C", text: t`the vena cava`, correct: true, value: "vena_cava" },
        { key: "D", text: t`the pulmonary vein`, correct: false, misconceptionId: "C08-M10", value: "pulmonary_vein" },
      ],
      solution: {
        steps: [
          t`Veins bring blood back; arteries such as the aorta carry it away.`,
          t`The body's blood enters the sinus venosus by the vena cava.`,
        ],
      },
    },
    {
      id: "C08-Q5",
      source: { kind: "authored" },
      stem: t`A male frog differs from a female in having`,
      verify: { kind: "value", inputs: {  }, params: { q: "male" } },
      options: [
        { key: "A", text: t`a nictitating membrane over each eye`, correct: false, misconceptionId: "C08-M14", value: "nictitating_membrane" },
        { key: "B", text: t`a copulatory pad on the first digit of each forelimb`, correct: true, value: "pad_forelimb" },
        { key: "C", text: t`webbed digits on its hind feet`, correct: false, misconceptionId: "C08-M12", value: "webbed_hind_feet" },
        { key: "D", text: t`a copulatory pad on the first digit of each hindlimb`, correct: false, misconceptionId: "C08-M13", value: "pad_hindlimb" },
      ],
      solution: {
        steps: [
          t`Both sexes have webbed feet and nictitating membranes.`,
          t`Only males have vocal sacs and copulatory pads on the forelimbs.`,
        ],
      },
    },
  ],
};
