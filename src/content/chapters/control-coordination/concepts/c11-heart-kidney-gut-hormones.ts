import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c11: Concept = {
  id: "C11",
  status: "approved",
  hook: {
    prompt: t`Patients with failing kidneys often become anaemic, and doctors treat it with hormone injections. Why would a kidney problem cut red blood cells?`,
    reveal: t`The kidney makes erythropoietin, the hormone that drives red blood cell formation; failing kidneys make too little of it.`,
  },
  explanation: {
    intuition: [
      t`Hormones do not come only from endocrine glands; some organs with other main jobs make them too.`,
      t`The heart pumps blood, yet its atria also release a hormone that lowers blood pressure.`,
      t`The kidney makes urine, yet it also releases a hormone that drives red blood cell formation.`,
      t`Endocrine cells scattered in the gut lining release hormones that control the digestive juices.`,
      t`All of these are **peptide hormones**, so they bind receptors on the surface of their target cells.`,
    ],
    figure: F.otherOrgans,
    formal: [
      {
        title: "Hormones beyond endocrine glands",
        points: [
          t`The heart, kidney and gastrointestinal tract are not endocrine glands, yet they secrete hormones.`,
          t`Several other non-endocrine tissues secrete hormones called **growth factors**.`,
          t`Growth factors are needed for normal growth of tissues and for their repair and regeneration.`,
        ],
      },
      {
        title: "Heart and kidney hormones",
        figure: F.heartKidneyHormones,
        points: [
          t`The atrial wall of the heart secretes **atrial natriuretic factor** (ANF).`,
          t`ANF is secreted when blood pressure rises.`,
          t`ANF dilates (widens) the blood vessels, and this lowers blood pressure.`,
          t`The **juxtaglomerular cells** of the kidney secrete **erythropoietin**.`,
          t`Erythropoietin stimulates **erythropoiesis**, the formation of red blood cells, in the bone marrow.`,
        ],
      },
      {
        title: "Hormones of the gut",
        figure: F.gutHormones,
        points: [
          t`Endocrine cells of the gastrointestinal tract secrete four major peptide hormones.`,
          t`**Gastrin** acts on the gastric glands: they secrete hydrochloric acid and pepsinogen.`,
          t`**Secretin** acts on the exocrine pancreas: it secretes water and bicarbonate ions.`,
          t`**Cholecystokinin** (CCK) acts on the pancreas and gall bladder: pancreatic enzymes and bile juice.`,
          t`**Gastric inhibitory peptide** (GIP) inhibits gastric secretion and motility.`,
        ],
      },
    ],
    worked: {
      prompt: t`Food has reached the duodenum. The gall bladder must now release bile. Which hormone causes this, and what else does it do?`,
      steps: [
        t`Endocrine cells in the gut wall release hormones as food moves along.`,
        t`The hormone that acts on the gall bladder is cholecystokinin (CCK); it makes it release bile juice.`,
        t`CCK also acts on the pancreas, which then secretes its digestive enzymes.`,
      ],
      answer: t`Cholecystokinin (CCK); it also makes the pancreas secrete its enzymes`,
    },
    visualSpec: t`A body outline with the heart, kidney and gut lit up; tapping each shows its hormone, its target and what it does.`,
  },
  misconceptions: [
    {
      id: "C11-M1",
      mistake: "Takes the bone marrow, where erythropoietin acts, for the place that makes it.",
      remediation: "The bone marrow is erythropoietin's target, where red cells form; the hormone comes from the kidney's juxtaglomerular cells.",
      fallback: { kind: "concept", id: "C08" },
    },
    {
      id: "C11-M2",
      mistake: "Thinks erythropoietin comes from the pancreatic islets.",
      remediation: "Alpha cells of the islets make glucagon; erythropoietin comes from the juxtaglomerular cells of the kidney.",
      fallback: { kind: "none" },
    },
    {
      id: "C11-M3",
      mistake: "Thinks only a true endocrine gland, such as the pituitary, can make a hormone.",
      remediation: "Organs that are not endocrine glands also make hormones: the kidney's juxtaglomerular cells make erythropoietin.",
      fallback: { kind: "concept", id: "C08" },
    },
    {
      id: "C11-M4",
      mistake: "Reverses ANF's action: thinks it narrows blood vessels and raises blood pressure.",
      remediation: "ANF dilates blood vessels, so blood pressure falls; it is released when pressure rises.",
      fallback: { kind: "none" },
    },
    {
      id: "C11-M5",
      mistake: "Swaps ANF with erythropoietin.",
      remediation: "Erythropoietin, from the kidney, drives red cell formation; ANF, from the atria, dilates blood vessels.",
      fallback: { kind: "none" },
    },
    {
      id: "C11-M6",
      mistake: "Thinks a heart hormone must speed up the heart, as adrenaline does.",
      remediation: "Adrenaline, from the adrenal medulla, speeds the heart; ANF from the atria dilates vessels and lowers blood pressure.",
      fallback: { kind: "none" },
    },
    {
      id: "C11-M7",
      mistake: "Thinks gastrin acts on the intestinal wall.",
      remediation: "Gastrin acts on the gastric glands of the stomach, which secrete hydrochloric acid and pepsinogen.",
      fallback: { kind: "none" },
    },
    {
      id: "C11-M8",
      mistake: "Swaps gastrin with secretin.",
      remediation: "Secretin acts on the exocrine pancreas; gastrin acts on the gastric glands.",
      fallback: { kind: "none" },
    },
    {
      id: "C11-M9",
      mistake: "Swaps gastrin with cholecystokinin.",
      remediation: "Cholecystokinin acts on the gall bladder and pancreas; gastrin acts on the gastric glands.",
      fallback: { kind: "none" },
    },
    {
      id: "C11-M10",
      mistake: "Gives secretin the action of cholecystokinin.",
      remediation: "Cholecystokinin brings out pancreatic enzymes; secretin brings out water and bicarbonate ions.",
      fallback: { kind: "none" },
    },
    {
      id: "C11-M11",
      mistake: "Confuses the exocrine pancreas with its endocrine islets.",
      remediation: "Insulin and glucagon come from the islets, the endocrine part; secretin acts on the exocrine part: water and bicarbonate.",
      fallback: { kind: "concept", id: "C08" },
    },
    {
      id: "C11-M12",
      mistake: "Gives secretin the action of gastrin.",
      remediation: "Gastrin makes the gastric glands secrete hydrochloric acid and pepsinogen; secretin brings out water and bicarbonate ions.",
      fallback: { kind: "none" },
    },
    {
      id: "C11-M13",
      mistake: "Swaps the heart and kidney hormones.",
      remediation: "The heart's atria make ANF; the kidney's juxtaglomerular cells make erythropoietin.",
      fallback: { kind: "none" },
    },
    {
      id: "C11-M14",
      mistake: "Credits the kidney with aldosterone because aldosterone acts on the kidney.",
      remediation: "Aldosterone acts on the kidney but is made by the adrenal cortex; the kidney itself makes erythropoietin.",
      fallback: { kind: "concept", id: "C08" },
    },
    {
      id: "C11-M15",
      mistake: "Credits the heart with aldosterone, as both it and ANF act on blood pressure.",
      remediation: "The heart makes ANF, which lowers blood pressure; the adrenal cortex makes aldosterone.",
      fallback: { kind: "none" },
    },
    {
      id: "C11-M16",
      mistake: "Reads gastric in GIP's name as making gastric juice, as gastrin does.",
      remediation: "GIP is gastric inhibitory: it inhibits gastric secretion and motility; gastrin is the one that stimulates acid.",
      fallback: { kind: "none" },
    },
    {
      id: "C11-M17",
      mistake: "Gives GIP the action of cholecystokinin.",
      remediation: "Cholecystokinin brings out pancreatic enzymes and bile; GIP inhibits gastric secretion and motility.",
      fallback: { kind: "none" },
    },
    {
      id: "C11-M18",
      mistake: "Gives GIP the action of secretin.",
      remediation: "Secretin brings out water and bicarbonate from the pancreas; GIP inhibits gastric secretion and motility.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C11-Q1",
      source: { kind: "pyqvault-practice", ref: "neet/chemical-coordination-and-integration/2021 1865f8e5" },
      stem: t`Erythropoietin, the hormone that stimulates red blood cell formation, is produced by the`,
      verify: { kind: "value", inputs: {  }, params: { q: "epo" } },
      options: [
        { key: "A", text: t`juxtaglomerular cells of the kidney`, correct: true, value: "jg_cells" },
        { key: "B", text: t`cells of the bone marrow`, correct: false, misconceptionId: "C11-M1", value: "marrow_cells" },
        { key: "C", text: t`alpha cells of the islets of Langerhans`, correct: false, misconceptionId: "C11-M2", value: "alpha_islet" },
        { key: "D", text: t`cells of the anterior lobe of the pituitary`, correct: false, misconceptionId: "C11-M3", value: "pituitary_ant" },
      ],
      solution: {
        steps: [
          t`Erythropoietin is made by the juxtaglomerular cells of the kidney.`,
          t`It acts on the bone marrow, where red blood cells form; the marrow is the target, not the source.`,
          t`So it is produced by the juxtaglomerular cells of the kidney.`,
        ],
      },
    },
    {
      id: "C11-Q2",
      source: { kind: "pyqvault-practice", ref: "cbse-11/chemical-coordination-and-integration/practice a3e745f7" },
      stem: t`Atrial natriuretic factor (ANF), secreted by the atrial wall of the heart,`,
      verify: { kind: "value", inputs: {  }, params: { q: "anf" } },
      options: [
        { key: "A", text: t`stimulates red blood cell formation`, correct: false, misconceptionId: "C11-M5", value: "rbc_formation" },
        { key: "B", text: t`makes the heart beat faster`, correct: false, misconceptionId: "C11-M6", value: "faster_heart" },
        { key: "C", text: t`dilates blood vessels and lowers blood pressure`, correct: true, value: "dilates_lowers" },
        { key: "D", text: t`constricts blood vessels and raises blood pressure`, correct: false, misconceptionId: "C11-M4", value: "constricts_raises" },
      ],
      solution: {
        steps: [
          t`ANF is released from the atrial wall when blood pressure rises.`,
          t`It dilates the blood vessels, so blood pressure falls.`,
          t`So ANF dilates blood vessels and lowers blood pressure.`,
        ],
      },
    },
    {
      id: "C11-Q3",
      source: { kind: "pyqvault-practice", ref: "neet/chemical-coordination-and-integration/2024 4f2be8ae" },
      stem: t`The hormone gastrin acts mainly on`,
      verify: { kind: "value", inputs: {  }, params: { q: "gastrin" } },
      options: [
        { key: "A", text: t`the intestinal wall`, correct: false, misconceptionId: "C11-M7", value: "intestinal_wall" },
        { key: "B", text: t`the exocrine pancreas`, correct: false, misconceptionId: "C11-M8", value: "exocrine_pancreas" },
        { key: "C", text: t`the gall bladder`, correct: false, misconceptionId: "C11-M9", value: "gall_bladder" },
        { key: "D", text: t`the gastric glands`, correct: true, value: "gastric_glands" },
      ],
      solution: {
        steps: [
          t`Gastrin acts on the gastric glands of the stomach.`,
          t`They respond by secreting hydrochloric acid and pepsinogen.`,
          t`So gastrin acts mainly on the gastric glands.`,
        ],
      },
    },
    {
      id: "C11-Q4",
      source: { kind: "authored" },
      stem: t`Secretin, a hormone of the gastrointestinal tract, stimulates the secretion of`,
      verify: { kind: "value", inputs: {  }, params: { q: "secretin" } },
      options: [
        { key: "A", text: t`insulin and glucagon`, correct: false, misconceptionId: "C11-M11", value: "insulin_glucagon" },
        { key: "B", text: t`hydrochloric acid and pepsinogen`, correct: false, misconceptionId: "C11-M12", value: "hcl_pepsinogen" },
        { key: "C", text: t`water and bicarbonate ions`, correct: true, value: "water_bicarb" },
        { key: "D", text: t`pancreatic enzymes`, correct: false, misconceptionId: "C11-M10", value: "pancreatic_enzymes" },
      ],
      solution: {
        steps: [
          t`Secretin acts on the exocrine pancreas.`,
          t`Pancreatic enzymes need cholecystokinin; acid and pepsinogen need gastrin.`,
          t`So secretin stimulates the secretion of water and bicarbonate ions.`,
        ],
      },
    },
    {
      id: "C11-Q5",
      source: { kind: "pyqvault-practice", ref: "neet/chemical-coordination-and-integration/2025 076899ee" },
      stem: t`Match each organ with the hormone it secretes: (i) heart, (ii) kidney, (iii) gastrointestinal tract, (iv) adrenal cortex.`,
      verify: { kind: "value", inputs: {  }, params: { q: "organs" } },
      options: [
        { key: "A", text: t`(i) erythropoietin, (ii) ANF, (iii) secretin, (iv) aldosterone`, correct: false, misconceptionId: "C11-M13", value: "epo_anf_sec_ald" },
        { key: "B", text: t`(i) erythropoietin, (ii) aldosterone, (iii) secretin, (iv) ANF`, correct: false, misconceptionId: "C11-M14", value: "epo_ald_sec_anf" },
        { key: "C", text: t`(i) aldosterone, (ii) ANF, (iii) secretin, (iv) erythropoietin`, correct: false, misconceptionId: "C11-M15", value: "ald_anf_sec_epo" },
        { key: "D", text: t`(i) ANF, (ii) erythropoietin, (iii) secretin, (iv) aldosterone`, correct: true, value: "anf_epo_sec_ald" },
      ],
      solution: {
        steps: [
          t`(i) The heart's atrial wall makes ANF. (ii) The kidney's juxtaglomerular cells make erythropoietin.`,
          t`(iii) The gut makes secretin. (iv) The adrenal cortex makes aldosterone.`,
          t`So (i) ANF, (ii) erythropoietin, (iii) secretin, (iv) aldosterone.`,
        ],
      },
    },
    {
      id: "C11-Q6",
      source: { kind: "pyqvault-practice", ref: "neet/chemical-coordination-and-integration/2023 cec70fdb" },
      stem: t`What does the gut hormone GIP do?`,
      verify: { kind: "value", inputs: {  }, params: { q: "gip" } },
      options: [
        { key: "A", text: t`Raises water and bicarbonate output`, correct: false, misconceptionId: "C11-M18", value: "bicarb_release" },
        { key: "B", text: t`Inhibits gastric secretion and motility`, correct: true, value: "inhibits_stomach" },
        { key: "C", text: t`Stimulates HCl and pepsinogen secretion`, correct: false, misconceptionId: "C11-M16", value: "stimulates_acid" },
        { key: "D", text: t`Causes bile and pancreatic enzyme release`, correct: false, misconceptionId: "C11-M17", value: "enzymes_bile" },
      ],
      solution: {
        steps: [
          t`GIP stands for gastric inhibitory peptide, a hormone of the gastrointestinal tract.`,
          t`As its NCERT name (gastric inhibitory peptide) says, it inhibits the stomach: it does not stimulate acid, bile or pancreatic enzymes.`,
          t`So GIP inhibits gastric secretion and motility.`,
        ],
      },
    },
  ],
};
