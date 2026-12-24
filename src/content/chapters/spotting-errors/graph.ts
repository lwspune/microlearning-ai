import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * Spotting Errors prerequisite graph (Wren and Martin's High School English Grammar and Composition, with Oxford and Cambridge usage guides, for NDA's General Ability Test):
 * finding the one wrong part of a sentence, or choosing the better phrase, by checking it against the rules of grammar.
 * `sources`: PYQ Vault's NDA English subtopics (PLAN.md "NDA General Ability and Computer Science").
 */
const G = (sub: string) => `nda/spotting-errors#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "error-spotting-method", title: "How to Spot an Error", group: "Method", tier: "core",
    oneLiner: t`Read the whole sentence, then check each part in turn for the usual faults (agreement, tense, article, pronoun, preposition, word choice); choose No error only when every part passes`,
    prereqs: [], ext: [], sources: [G("No Error (Correct Sentence)"), G("Mixed Error Detection"), G("Correct Sentence Identification")],
  },
  {
    id: "C02", slug: "agreement-errors", title: "Errors of Agreement", group: "Errors", tier: "core",
    oneLiner: t`The commonest error is a verb that does not agree with its subject: one of the boys is, the quality of the mangoes is, each of them has; a pronoun must agree with the noun it stands for`,
    prereqs: ["C01"], ext: [], sources: [G("Subject-Verb Agreement")],
  },
  {
    id: "C03", slug: "tense-verb-errors", title: "Errors of Tense and Verb Form", group: "Errors", tier: "core",
    oneLiner: t`Watch for time words that fix the tense (since 2010 needs the present perfect, yesterday the simple past), the wrong past participle, and two past actions where the earlier one needs the past perfect`,
    prereqs: ["C01"], ext: [], sources: [G("Tense and Verb Form")],
  },
  {
    id: "C04", slug: "article-pronoun-errors", title: "Errors with Articles and Pronouns", group: "Errors", tier: "core",
    oneLiner: t`Errors hide in a missing or extra article (the Ganga, a European, an MLA), in a pronoun in the wrong case (between you and me) and in one-word quantifiers such as each other and one another`,
    prereqs: ["C01"], ext: [], sources: [G("Articles, Determiners and Pronouns")],
  },
  {
    id: "C05", slug: "word-choice-punctuation", title: "Errors of Word Choice and Prepositions", group: "Errors", tier: "core",
    oneLiner: t`Many errors are the wrong word for the meaning (lie and lay, fewer and less), the wrong preposition after a word (married to, senior to, discuss without about) or a needless extra word (return back)`,
    prereqs: ["C01"], ext: [], sources: [G("Word Choice, Prepositions and Punctuation")],
  },
  {
    id: "C06", slug: "sentence-improvement", title: "Sentence Improvement", group: "Errors", tier: "core",
    oneLiner: t`Replace the underlined part with the option that is correct and natural; keep it unchanged (No improvement) when it is already right, and reject options that change the meaning`,
    prereqs: ["C01"], ext: [], sources: [G("Sentence Improvement")],
  },
];
