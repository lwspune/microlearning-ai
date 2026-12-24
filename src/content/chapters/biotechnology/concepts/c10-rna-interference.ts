import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c10: Concept = {
  id: "C10",
  status: "approved",
  hook: {
    prompt: t`A tobacco plant protects its roots from a worm without making any poison. How?`,
    reveal: t`It makes RNA that switches off one of the worm's own genes, and the worm cannot survive.`,
  },
  explanation: {
    intuition: [
      t`A nematode, *Meloidogyne incognita*, infects tobacco roots and cuts the yield.`,
      t`**RNA interference** (RNAi) silences one chosen mRNA, so its protein is never made.`,
      t`RNAi happens in all eukaryotes, as a way for cells to defend themselves.`,
    ],
    figure: F.rnaiIdea,
    formal: [
      {
        title: "How RNAi works",
        points: [
          t`A double-stranded RNA (dsRNA) matches a specific mRNA.`,
          t`It binds that mRNA and stops it being translated: the mRNA is **silenced**.`,
          t`Natural sources of dsRNA: RNA viruses, and transposons that copy themselves through RNA.`,
        ],
        figure: F.rnaiMechanism,
      },
      {
        title: "Pest-resistant tobacco",
        points: [
          t`Nematode-specific genes were put into tobacco with ***Agrobacterium*** vectors.`,
          t`The plant made both **sense** and **antisense** RNA from them.`,
          t`The two are complementary, so they paired into dsRNA.`,
          t`The dsRNA silenced a specific nematode mRNA, and the parasite could not survive in the plant.`,
        ],
        figure: F.pestTobacco,
      },
    ],
    worked: {
      prompt: t`Why do the sense and antisense RNAs made in the transgenic tobacco pair up?`,
      steps: [
        t`Antisense RNA has the bases complementary to the sense RNA.`,
        t`Complementary strands pair into double-stranded RNA.`,
      ],
      answer: t`They are complementary`,
      figure: F.senseAntisense,
    },
    visualSpec: t`A sense strand and an antisense strand zipping into dsRNA, which then sits on a matching mRNA and blocks a ribosome.`,
  },
  misconceptions: [
    {
      id: "C10-M1",
      mistake: "Takes Bt cotton's pest for RNAi tobacco's.",
      remediation: "Bt cotton resists the bollworm; RNAi tobacco resists the nematode *Meloidogyne incognita*.",
      fallback: { kind: "concept", id: "C05" },
    },
    {
      id: "C10-M2",
      mistake: "Mixes the Bt bacterium into the RNAi method.",
      remediation: "*Bacillus thuringiensis* gives Bt toxin genes; RNAi tobacco uses nematode genes carried by *Agrobacterium*.",
      fallback: { kind: "concept", id: "C05" },
    },
    {
      id: "C10-M3",
      mistake: "Takes the vector for the pest.",
      remediation: "*Agrobacterium* carried the genes into tobacco; the pest is the nematode.",
      fallback: { kind: "concept", id: "C02" },
    },
    {
      id: "C10-M4",
      mistake: "Thinks RNAi cuts the DNA of a gene.",
      remediation: "RNAi works on mRNA: dsRNA binds it and blocks translation; the gene's DNA is untouched.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M5",
      mistake: "Thinks RNAi plants poison the pest with a protein, as Bt plants do.",
      remediation: "RNAi plants make RNA, not a toxin; the RNA silences a vital mRNA of the pest.",
      fallback: { kind: "concept", id: "C05" },
    },
    {
      id: "C10-M6",
      mistake: "Thinks RNAi silences every mRNA.",
      remediation: "The dsRNA matches one specific mRNA, so only that mRNA is silenced.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M7",
      mistake: "Thinks a single strand of RNA does the silencing.",
      remediation: "Sense and antisense RNA must pair into dsRNA to start RNAi.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M8",
      mistake: "Thinks plants make antibodies.",
      remediation: "Antibodies are made by animals' immune cells; the tobacco makes RNA.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M9",
      mistake: "Thinks RNAi happens only in bacteria.",
      remediation: "RNAi happens in all eukaryotes; bacteria are prokaryotes.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M10",
      mistake: "Thinks RNAi is only a laboratory method.",
      remediation: "RNAi is natural: all eukaryotes use it to defend their cells.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M11",
      mistake: "Thinks RNAi happens only in viruses.",
      remediation: "RNA viruses are one source of dsRNA; RNAi itself happens in eukaryotic cells.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M12",
      mistake: "Takes the animal vector for the plant one.",
      remediation: "Retroviruses carry genes into animal cells; *Agrobacterium* carries them into plants.",
      fallback: { kind: "concept", id: "C02" },
    },
    {
      id: "C10-M13",
      mistake: "Takes a bacterial cloning vector for the plant vector.",
      remediation: "pBR322 is a cloning vector for *E. coli*; genes went into tobacco with *Agrobacterium*.",
      fallback: { kind: "concept", id: "C02" },
    },
  ],
  items: [
    {
      id: "C10-Q1",
      source: { kind: "authored" },
      stem: t`Transgenic tobacco that uses RNA interference resists`,
      verify: { kind: "value", inputs: {  }, params: { q: "pest" } },
      options: [
        { key: "A", text: t`the cotton bollworm`, correct: false, misconceptionId: "C10-M1", value: "bollworm" },
        { key: "B", text: t`*Bacillus thuringiensis*`, correct: false, misconceptionId: "C10-M2", value: "bacillus_t" },
        { key: "C", text: t`*Agrobacterium tumefaciens*`, correct: false, misconceptionId: "C10-M3", value: "agrobacterium_t" },
        { key: "D", text: t`the nematode *Meloidogyne incognita*`, correct: true, value: "meloidogyne" },
      ],
      solution: {
        steps: [
          t`RNAi tobacco was made against a root pest.`,
          t`The pest is the nematode *Meloidogyne incognita*.`,
        ],
      },
    },
    {
      id: "C10-Q2",
      source: { kind: "authored" },
      stem: t`RNA interference silences`,
      verify: { kind: "value", inputs: {  }, params: { q: "target" } },
      options: [
        { key: "A", text: t`one specific mRNA, so it is not translated`, correct: true, value: "specific_mrna" },
        { key: "B", text: t`one specific gene, by cutting its DNA`, correct: false, misconceptionId: "C10-M4", value: "gene_by_cutting_dna" },
        { key: "C", text: t`the pest, with a toxic protein`, correct: false, misconceptionId: "C10-M5", value: "pest_by_toxin" },
        { key: "D", text: t`every mRNA in the cell`, correct: false, misconceptionId: "C10-M6", value: "all_mrna" },
      ],
      solution: {
        steps: [
          t`dsRNA binds a matching mRNA.`,
          t`That one mRNA is not translated.`,
        ],
      },
    },
    {
      id: "C10-Q3",
      source: { kind: "authored" },
      stem: t`In the RNAi tobacco, the nematode-specific genes made`,
      verify: { kind: "value", inputs: {  }, params: { q: "made" } },
      options: [
        { key: "A", text: t`antibodies against the nematode`, correct: false, misconceptionId: "C10-M8", value: "antibodies" },
        { key: "B", text: t`sense and antisense RNA, which pair into double-stranded RNA`, correct: true, value: "sense_and_antisense" },
        { key: "C", text: t`sense RNA only`, correct: false, misconceptionId: "C10-M7", value: "sense_only" },
        { key: "D", text: t`a protein toxin`, correct: false, misconceptionId: "C10-M5", value: "toxic_protein" },
      ],
      solution: {
        steps: [
          t`The genes made sense and antisense RNA.`,
          t`Being complementary, they paired into dsRNA.`,
        ],
      },
    },
    {
      id: "C10-Q4",
      source: { kind: "authored" },
      stem: t`RNA interference happens naturally in`,
      verify: { kind: "value", inputs: {  }, params: { q: "natural" } },
      options: [
        { key: "A", text: t`only transgenic plants made in a laboratory`, correct: false, misconceptionId: "C10-M10", value: "transgenic_only" },
        { key: "B", text: t`viruses only`, correct: false, misconceptionId: "C10-M11", value: "viruses_only" },
        { key: "C", text: t`all eukaryotes, as a cellular defence`, correct: true, value: "all_eukaryotes" },
        { key: "D", text: t`bacteria only`, correct: false, misconceptionId: "C10-M9", value: "bacteria_only" },
      ],
      solution: {
        steps: [
          t`RNAi is a natural defence.`,
          t`It happens in all eukaryotic organisms.`,
        ],
      },
    },
    {
      id: "C10-Q5",
      source: { kind: "authored" },
      stem: t`The nematode-specific genes were carried into tobacco by`,
      verify: { kind: "value", inputs: {  }, params: { q: "vector" } },
      options: [
        { key: "A", text: t`*Agrobacterium* vectors`, correct: true, value: "agrobacterium_vectors" },
        { key: "B", text: t`disarmed retroviruses`, correct: false, misconceptionId: "C10-M12", value: "retroviruses" },
        { key: "C", text: t`*Bacillus thuringiensis*`, correct: false, misconceptionId: "C10-M2", value: "bacillus_v" },
        { key: "D", text: t`the plasmid pBR322`, correct: false, misconceptionId: "C10-M13", value: "pbr322_plasmid" },
      ],
      solution: {
        steps: [
          t`*Agrobacterium* carries genes into plant cells.`,
          t`It carried the nematode genes into tobacco.`,
        ],
      },
    },
  ],
};
