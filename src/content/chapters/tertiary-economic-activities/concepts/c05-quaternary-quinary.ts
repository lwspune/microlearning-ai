import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c05: Concept = {
  id: "C05",
  status: "approved",
  hook: {
    prompt: t`A bus driver, a scientist and a Supreme Court judge all give services. Should we put them in one group?`,
    reveal: t`Their work is very different. One carries people, one creates knowledge, one makes decisions for all. So geographers split off two higher levels.`,
  },
  explanation: {
    intuition: [
      t`Primary takes, secondary makes and tertiary serves.`,
      t`**Quaternary** activities work with knowledge: research, teaching, information.`,
      t`**Quinary** activities make the highest decisions and policies.`,
    ],
    formal: [
      {
        title: "Quaternary: work with knowledge",
        points: [
          t`The task is to think, study and develop ideas.`,
          t`Teachers, software developers, accountants and research workers belong here.`,
        ],
        figure: F.quaternary,
      },
      {
        title: "Quinary: the highest decisions",
        points: [
          t`Government officials, judges and senior business executives belong here.`,
          t`They make rules and policies.`,
          t`One decision of theirs touches a great many people.`,
        ],
        figure: F.quinary,
      },
      {
        title: "Telling the two apart",
        points: [
          t`Quaternary: finds out, teaches and advises.`,
          t`Quinary: decides, using that advice.`,
          t`The book places senior scientists who guide policy in the quinary group.`,
        ],
        figure: F.compare45,
      },
    ],
    worked: {
      prompt: t`Place these in tertiary, quaternary or quinary: an ambulance driver, a research worker testing a vaccine, the health minister.`,
      steps: [
        t`The driver carries patients: an ordinary service, tertiary.`,
        t`The research worker creates knowledge: quaternary.`,
        t`The minister decides health policy: quinary.`,
      ],
      answer: t`Tertiary, quaternary, quinary.`,
      figure: F.hospitalWorked,
    },
    figure: F.ladder,
    visualSpec: t`A pyramid of five levels; knowledge workers; one decision reaching many; a comparison table`,
  },
  misconceptions: [
    {
      id: "C05-M1",
      mistake: "Swaps quaternary and quinary activities.",
      remediation: "Quaternary is knowledge work. Quinary is top-level decision making.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M2",
      mistake: "Thinks quaternary and quinary work gives no service.",
      remediation: "Both are special services, split off from the tertiary sector.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M3",
      mistake: "Puts ordinary services in the quaternary group.",
      remediation: "Driving, selling and serving are tertiary. Quaternary work deals with knowledge and research.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M4",
      mistake: "Thinks any work in an office involves making policy.",
      remediation: "Most office work handles information. Only the highest decision makers are quinary.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C05-Q1",
      source: { kind: "authored" },
      stem: t`Research, training and teaching belong to which group of activities?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`Secondary, as they are not services`, correct: false, misconceptionId: "C05-M2", value: "secondary_not_services" },
        { key: "B", text: t`Quaternary`, correct: true, value: "quaternary_answer_3" },
        { key: "C", text: t`Quinary`, correct: false, misconceptionId: "C05-M1", value: "quinary_answer_3" },
        { key: "D", text: t`Tertiary, with bus driving`, correct: false, misconceptionId: "C05-M3", value: "tertiary_bus_driving" },
      ],
      solution: {
        steps: [
          t`These tasks deal with knowledge.`,
          t`They need special training.`,
          t`So they form the quaternary group.`,
        ],
        figure: whole(F.quaternary),
      },
    },
    {
      id: "C05-Q2",
      source: { kind: "authored" },
      stem: t`What marks out quinary activities?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`Research, and the teaching of new ideas`, correct: false, misconceptionId: "C05-M1", value: "research_teaching_new" },
        { key: "B", text: t`Any work that is done inside an office`, correct: false, misconceptionId: "C05-M4", value: "any_work_done" },
        { key: "C", text: t`Carrying and selling goods to customers`, correct: false, misconceptionId: "C05-M3", value: "carrying_selling_goods" },
        { key: "D", text: t`Highest-level decisions and policy making`, correct: true, value: "highest_level_decisions" },
      ],
      solution: {
        steps: [
          t`Quinary workers are at the top of the decision ladder.`,
          t`Examples are ministers, judges and chief executives.`,
          t`Research and teaching are quaternary.`,
        ],
        figure: whole(F.quinary),
      },
    },
    {
      id: "C05-Q3",
      source: { kind: "authored" },
      stem: t`Which of these does **not** belong with the others: research, training, hunting, teaching?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`Hunting, a primary activity`, correct: true, value: "hunting_primary_activity" },
        { key: "B", text: t`Research, as it is not a service`, correct: false, misconceptionId: "C05-M2", value: "research_not_service" },
        { key: "C", text: t`Teaching, as it makes policy`, correct: false, misconceptionId: "C05-M1", value: "teaching_makes_policy" },
        { key: "D", text: t`Training, as it is like driving a bus`, correct: false, misconceptionId: "C05-M3", value: "training_like_driving" },
      ],
      solution: {
        steps: [
          t`Research, training and teaching all deal with knowledge: quaternary.`,
          t`Hunting takes a product from nature: primary.`,
          t`So hunting is the odd one out.`,
        ],
        figure: whole(F.ladder),
      },
    },
    {
      id: "C05-Q4",
      source: { kind: "authored" },
      stem: t`A software developer writes programs for banks. Which group is this?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`Quinary, as it is office work`, correct: false, misconceptionId: "C05-M4", value: "quinary_office_work" },
        { key: "B", text: t`Secondary, as no service is given`, correct: false, misconceptionId: "C05-M2", value: "secondary_no_service" },
        { key: "C", text: t`Quaternary`, correct: true, value: "quaternary_answer_3" },
        { key: "D", text: t`Tertiary, like a bank's driver`, correct: false, misconceptionId: "C05-M3", value: "tertiary_like_bank" },
      ],
      solution: {
        steps: [
          t`The work needs special knowledge.`,
          t`It creates and handles information.`,
          t`So it is quaternary; no policy is being made.`,
        ],
        figure: whole(F.compare45),
      },
    },
    {
      id: "C05-Q5",
      source: { kind: "authored" },
      stem: t`How do quaternary and quinary activities relate to the tertiary sector?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`They are special services split off from it`, correct: true, value: "special_services_split" },
        { key: "B", text: t`They give no services, so they lie outside it`, correct: false, misconceptionId: "C05-M2", value: "give_no_services" },
        { key: "C", text: t`They are its ordinary services, such as shops`, correct: false, misconceptionId: "C05-M3", value: "ordinary_services_such" },
        { key: "D", text: t`They are offices, whatever work is done there`, correct: false, misconceptionId: "C05-M4", value: "offices_whatever_work" },
      ],
      solution: {
        steps: [
          t`Tertiary work covers a very wide range of services.`,
          t`Those based on knowledge and on top decisions were given names of their own.`,
          t`So both grew out of the tertiary sector.`,
        ],
        figure: whole(F.ladder),
      },
    },
    {
      id: "C05-Q6",
      source: { kind: "authored" },
      stem: t`A team studies air pollution and writes a report. The chief minister uses it to order cleaner buses. Which is right?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`The team is quaternary, the chief minister quinary`, correct: true, value: "team_quaternary_chief" },
        { key: "B", text: t`The team is quinary, the chief minister quaternary`, correct: false, misconceptionId: "C05-M1", value: "team_quinary_chief" },
        { key: "C", text: t`Both are quinary, as both work in offices`, correct: false, misconceptionId: "C05-M4", value: "both_quinary_both" },
        { key: "D", text: t`Both are tertiary, like the bus drivers`, correct: false, misconceptionId: "C05-M3", value: "both_tertiary_like" },
      ],
      solution: {
        steps: [
          t`The team finds out facts: knowledge work.`,
          t`The chief minister decides for the whole state: policy.`,
          t`So the two belong to the fourth and fifth groups.`,
        ],
        figure: whole(F.compare45),
      },
    },
  ],
};
