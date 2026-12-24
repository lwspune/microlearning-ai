import type { Concept } from "../../../types.ts";
import { antibioticVirus, bacterialTable, dengueSmallpox, germsIdea, hepatitisFigure, hepatitisWorked, polioRabiesMeasles, waterborneFigure } from "../figures.ts";

const t = String.raw;

export const c09: Concept = {
  id: "C09",
  status: "approved",
  hook: {
    prompt: t`Sweets are blamed for tooth decay, yet sugar itself cannot dissolve a tooth. What does the damage?`,
    reveal: t`Bacteria such as *Streptococcus mutans* turn sugar into acid that dissolves enamel, and into a sticky slime that holds them on the tooth.`,
  },
  explanation: {
    intuition: [
      t`**Bacteria** are tiny living cells; many cause disease.`,
      t`**Viruses** are far smaller and can multiply only inside the living cells of a host.`,
      t`An **antibiotic** is a drug, often made by a microbe, that kills bacteria or stops their growth.`,
      t`Knowing the germ tells us how a disease spreads and how to treat it.`,
    ],
    figure: germsIdea,
    formal: [
      {
        title: "Bacterial diseases",
        points: [
          t`**Tuberculosis (TB)**: *Mycobacterium tuberculosis*; spreads by droplets from coughs and mainly attacks the lungs.`,
          t`The **Mantoux test** detects TB, and the **BCG vaccine** protects against it.`,
          t`**Cholera**: *Vibrio cholerae*, through contaminated food and water; severe watery diarrhoea and dehydration.`,
          t`**Syphilis**: *Treponema pallidum*, a bacterium passed on by sexual contact.`,
          t`**Peptic ulcers** are sores in the stomach or duodenum; most are caused by *Helicobacter pylori*.`,
          t`**Tooth decay**: *Streptococcus mutans* turns sugar into acid that dissolves enamel.`,
        ],
        figure: bacterialTable,
      },
      {
        title: "Polio, rabies and measles",
        points: [
          t`**Polio**: the poliovirus enters by the mouth and can paralyse limbs by attacking nerves of the spinal cord.`,
          t`Oral polio drops, a vaccine, prevent polio.`,
          t`**Rabies**: the rabies virus enters by the bite of an infected animal, mostly a dog, and attacks the brain.`,
          t`Rabies is also called **hydrophobia** (fear of water), because swallowing becomes painful; it does not spread through water.`,
          t`**Measles**: the measles virus spreads by droplets; it causes fever and a red rash.`,
        ],
        figure: polioRabiesMeasles,
      },
      {
        title: "Dengue and smallpox",
        points: [
          t`**Dengue**: the dengue virus, spread by mosquito bites; high fever, rashes and body pain.`,
          t`Dengue lowers the count of **platelets**, cell fragments in the blood that help clotting, so the patient may bleed.`,
          t`**Smallpox** was caused by the **variola** virus; chicken pox is a different virus, varicella zoster.`,
          t`Worldwide vaccination wiped out smallpox; the WHO declared it eradicated in 1980.`,
        ],
        figure: dengueSmallpox,
      },
      {
        title: "Hepatitis A and B",
        points: [
          t`**Hepatitis** is inflammation of the liver; it often causes **jaundice**, a yellowing of the skin and eyes.`,
          t`The hepatitis A virus spreads through contaminated food and water.`,
          t`The hepatitis B virus spreads through blood, unsterilised needles, sexual contact and from mother to baby.`,
        ],
        figure: hepatitisFigure,
      },
      {
        title: "Antibiotics and viruses",
        points: [
          t`Antibiotics block parts and pathways only bacteria have, such as the bacterial cell wall.`,
          t`Viruses have no cell wall and no metabolism of their own, so antibiotics cannot act on them.`,
          t`So antibiotics treat TB, cholera and syphilis, but not colds, measles or dengue.`,
          t`Antibiotics are drugs; **antibodies** are proteins that our own white blood cells make.`,
          t`Vaccines prevent many viral diseases, such as polio, measles, rabies and hepatitis B.`,
        ],
        figure: antibioticVirus,
      },
      {
        title: "Waterborne diseases",
        points: [
          t`A **waterborne** disease spreads through water or food contaminated with the germ, often from faeces.`,
          t`Cholera, typhoid and hepatitis A are waterborne.`,
          t`Malaria is not: its germ is passed on by a mosquito's bite, not through water, though mosquitoes breed in water.`,
          t`Clean or boiled drinking water and good sanitation prevent waterborne diseases.`,
        ],
        figure: waterborneFigure,
      },
    ],
    worked: {
      prompt: t`Two people get jaundice. One drank water at a roadside stall; the other got a tattoo with an unsterilised needle. Which hepatitis does each most likely have?`,
      steps: [
        t`Jaundice here comes from hepatitis, a viral infection that inflames the liver.`,
        t`The hepatitis A virus spreads through contaminated food and water: the first person.`,
        t`The hepatitis B virus spreads through blood, as on a shared needle: the second person.`,
      ],
      answer: t`Hepatitis A for the first, hepatitis B for the second`,
      figure: hepatitisWorked,
    },
    visualSpec: t`Two columns, bacteria and viruses: the student drags each disease card to its germ, and an antibiotic pill acts only on the bacteria column.`,
  },
  misconceptions: [
    {
      id: "C09-M1",
      mistake: "Thinks tuberculosis is a viral disease because it spreads through the air like a cold.",
      remediation: "TB is bacterial: *Mycobacterium tuberculosis*. Spreading by droplets does not make a germ a virus.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M2",
      mistake: "Swaps the germs of tuberculosis and malaria.",
      remediation: "*Plasmodium*, a protozoan, causes malaria; *Mycobacterium tuberculosis*, a bacterium, causes TB.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M3",
      mistake: "Mixes up the bacteria of tuberculosis and cholera.",
      remediation: "*Vibrio cholerae* causes cholera, through contaminated water; *Mycobacterium tuberculosis* causes TB.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M4",
      mistake: "Confuses smallpox with chicken pox and names the varicella virus.",
      remediation: "The varicella zoster virus causes chicken pox; the variola virus caused smallpox.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M5",
      mistake: "Thinks smallpox is still common.",
      remediation: "Worldwide vaccination wiped out smallpox; the WHO declared it eradicated in 1980. Chicken pox is the pox still seen today.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M6",
      mistake: "Thinks antibiotics cure viral diseases.",
      remediation: "Antibiotics act only on bacteria: viruses lack the cell wall and pathways they block. Vaccines prevent many viral diseases.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M7",
      mistake: "Thinks the common cold is caused by a retrovirus, like HIV.",
      remediation: "Colds are caused by rhinoviruses, which are not retroviruses. Antibiotics fail against a cold simply because it is viral.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M8",
      mistake: "Confuses antibiotics with antibodies.",
      remediation: "Antibodies are proteins our white blood cells make; antibiotics are drugs, often made by microbes, that act on bacteria.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M9",
      mistake: "Thinks rabies spreads through water because it is called hydrophobia.",
      remediation: "Hydrophobia means fear of water, because swallowing hurts. Rabies spreads by the bite of an infected animal.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M10",
      mistake: "Counts malaria as waterborne because mosquitoes breed in water.",
      remediation: "The malaria germ is passed on by a mosquito's bite, not through water, so malaria is not waterborne; cholera spreads through contaminated water.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M11",
      mistake: "Thinks every kind of hepatitis spreads through water.",
      remediation: "Hepatitis A spreads through contaminated food and water; hepatitis B spreads through blood, needles and sexual contact.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C09-M12",
      mistake: "Thinks dengue is a bacterial disease.",
      remediation: "Dengue is caused by a virus, so antibiotics do not cure it.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M13",
      mistake: "Confuses dengue with malaria, in which red blood cells are destroyed.",
      remediation: "*Plasmodium* destroys red blood cells in malaria; the dengue virus lowers the platelet count, so the patient may bleed.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M14",
      mistake: "Confuses dengue with AIDS, in which helper T cells are destroyed.",
      remediation: "HIV destroys helper T cells; dengue lowers platelets, the cell fragments that help clotting.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M15",
      mistake: "Thinks syphilis is viral, like AIDS, because both are sexually transmitted.",
      remediation: "How a germ spreads does not tell its kind: syphilis is caused by the bacterium *Treponema pallidum*, and penicillin cures it.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M16",
      mistake: "Thinks polio is a bacterial disease.",
      remediation: "Polio is caused by the poliovirus; oral polio drops, a vaccine, prevent it.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M17",
      mistake: "Thinks peptic ulcers come only from acid, spicy food and stress, with no germ involved.",
      remediation: "Most peptic ulcers are caused by the bacterium *Helicobacter pylori*, which is why antibiotics help cure them.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C09-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/microbiology-and-disease/2025 Apr 8b39982f" },
      stem: t`Tuberculosis is caused by`,
      verify: { kind: "value", inputs: {  }, params: { q: "tb" } },
      options: [
        { key: "A", text: t`the protozoan *Plasmodium*`, correct: false, misconceptionId: "C09-M2", value: "plasmodium_p" },
        { key: "B", text: t`the bacterium *Vibrio cholerae*`, correct: false, misconceptionId: "C09-M3", value: "vibrio_b" },
        { key: "C", text: t`the bacterium *Mycobacterium tuberculosis*`, correct: true, value: "mycobacterium_b" },
        { key: "D", text: t`a virus that spreads through the air`, correct: false, misconceptionId: "C09-M1", value: "airborne_virus" },
      ],
      solution: {
        steps: [
          t`TB is a bacterial disease that mainly attacks the lungs.`,
          t`Its germ is the bacterium *Mycobacterium tuberculosis*, spread by droplets from coughs.`,
        ],
      },
    },
    {
      id: "C09-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/microbiology-and-disease/2021 Sep 84de8915" },
      stem: t`Smallpox was caused by`,
      verify: { kind: "value", inputs: {  }, params: { q: "smallpox" } },
      options: [
        { key: "A", text: t`the variola virus, and it was wiped out worldwide by vaccination`, correct: true, value: "variola_vaccination" },
        { key: "B", text: t`the varicella virus, and it was wiped out worldwide by vaccination`, correct: false, misconceptionId: "C09-M4", value: "varicella_vaccination" },
        { key: "C", text: t`the variola virus, and it is still common today`, correct: false, misconceptionId: "C09-M5", value: "variola_still_common" },
        { key: "D", text: t`the variola virus, and it was wiped out worldwide by antibiotics`, correct: false, misconceptionId: "C09-M6", value: "variola_antibiotics" },
      ],
      solution: {
        steps: [
          t`Smallpox was caused by the variola virus; varicella zoster causes chicken pox.`,
          t`Antibiotics do not act on viruses: worldwide vaccination wiped smallpox out, declared in 1980.`,
        ],
      },
    },
    {
      id: "C09-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/microbiology-and-disease/2020 Apr 35c87db5" },
      stem: t`Which statement about antibiotics is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "antibiotics" } },
      options: [
        { key: "A", text: t`They cure viral infections such as the common cold and measles.`, correct: false, misconceptionId: "C09-M6", value: "cure_viral" },
        { key: "B", text: t`They fail against the common cold because its virus is a retrovirus, like HIV.`, correct: false, misconceptionId: "C09-M7", value: "cold_retrovirus" },
        { key: "C", text: t`They are antibodies that our white blood cells make to fight germs.`, correct: false, misconceptionId: "C09-M8", value: "are_antibodies" },
        { key: "D", text: t`They act on bacteria but not on viruses.`, correct: true, value: "bacteria_not_viruses" },
      ],
      solution: {
        steps: [
          t`Antibiotics block parts and pathways of bacteria, such as the bacterial cell wall.`,
          t`Viruses lack these, so antibiotics act on bacteria, not viruses.`,
        ],
      },
    },
    {
      id: "C09-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/microbiology-and-disease/2018 Sep 8d6149f9" },
      stem: t`Which one of the following is a waterborne disease?`,
      verify: { kind: "value", inputs: {  }, params: { q: "waterborne" } },
      options: [
        { key: "A", text: t`Cholera`, correct: true, value: "cholera_d" },
        { key: "B", text: t`Rabies`, correct: false, misconceptionId: "C09-M9", value: "rabies_d" },
        { key: "C", text: t`Malaria`, correct: false, misconceptionId: "C09-M10", value: "malaria_d" },
        { key: "D", text: t`Hepatitis B`, correct: false, misconceptionId: "C09-M11", value: "hepatitis_b_d" },
      ],
      solution: {
        steps: [
          t`Cholera spreads through water and food contaminated with *Vibrio cholerae*.`,
          t`Rabies spreads by animal bites, malaria by mosquito bites, and hepatitis B through blood.`,
        ],
      },
    },
    {
      id: "C09-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/microbiology-and-disease/2017 Apr 1a523e91" },
      stem: t`Dengue fever is caused by`,
      verify: { kind: "value", inputs: {  }, params: { q: "dengue" } },
      options: [
        { key: "A", text: t`a virus, and it lowers the red blood cell count`, correct: false, misconceptionId: "C09-M13", value: "virus_rbc" },
        { key: "B", text: t`a virus, and it lowers the helper T cell count`, correct: false, misconceptionId: "C09-M14", value: "virus_helper_t" },
        { key: "C", text: t`a virus, and it lowers the platelet count`, correct: true, value: "virus_platelets" },
        { key: "D", text: t`a bacterium, and it lowers the platelet count`, correct: false, misconceptionId: "C09-M12", value: "bacterium_platelets" },
      ],
      solution: {
        steps: [
          t`Dengue is a viral disease.`,
          t`It lowers the platelet count, so the patient may bleed.`,
        ],
      },
    },
    {
      id: "C09-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/microbiology-and-disease/practice 14af16b2" },
      stem: t`Consider these statements. (1) Syphilis is caused by the bacterium *Treponema pallidum*. (2) Polio is caused by a bacterium. (3) Most peptic ulcers are caused by the bacterium *Helicobacter pylori*. Which are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "statements" } },
      options: [
        { key: "A", text: t`1 only`, correct: false, misconceptionId: "C09-M17", value: "one_only" },
        { key: "B", text: t`1 and 3 only`, correct: true, value: "one_and_three" },
        { key: "C", text: t`3 only`, correct: false, misconceptionId: "C09-M15", value: "three_only" },
        { key: "D", text: t`1, 2 and 3`, correct: false, misconceptionId: "C09-M16", value: "one_two_three" },
      ],
      solution: {
        steps: [
          t`(1) is true: *Treponema pallidum* is a bacterium.`,
          t`(2) is false: polio is caused by the poliovirus.`,
          t`(3) is true: *Helicobacter pylori* causes most peptic ulcers. So 1 and 3 only.`,
        ],
      },
    },
  ],
};
