import type { Concept } from "../../../types.ts";

const t = String.raw;

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`Many people write *The teacher asked Rohan and I to stay back.* It sounds polite. Is it right?`,
    reveal: t`No. Drop *Rohan and*: *The teacher asked I to stay back* is plainly wrong. A pronoun takes the same form with a partner as alone: *asked Rohan and me*.`,
  },
  explanation: {
    intuition: [
      t`A **noun** names a person, place, thing or idea: Meera, Pune, a rifle, courage.`,
      t`A **pronoun** stands in for a noun, so we need not repeat it: Meera said that she would come.`,
      t`Some nouns can be counted (one bag, two bags); others cannot (luggage, advice).`,
      t`A pronoun changes its form with its job: I as the subject of a verb, me as its object or after a preposition.`,
      t`A pronoun must match the noun it stands for: a pronoun for one boy is he; for two boys, they.`,
      t`Common slips here are a wrong plural, a wrong pronoun form and a misplaced apostrophe.`,
    ],
    formal: [
      {
        title: "Kinds of noun",
        points: [
          t`A **common noun** names any one of a kind: boy, city, river.`,
          t`A **proper noun** names one particular person, place or thing and starts with a capital: Arjun, Pune, the Ganga.`,
          t`A **collective noun** names a group as one whole: a team, a flock, a jury.`,
          t`An **abstract noun** names a quality, state or idea that cannot be touched: honesty, childhood, silence.`,
          t`A word's job in its sentence decides its class: in *knitting in silence*, silence names a state, so it is a noun.`,
          t`So in *The plane is ready for take-off*, take-off names an event: a noun, not a verb.`,
        ],
      },
      {
        title: "Countable and uncountable nouns",
        points: [
          t`A **countable noun** has a plural and can take a or an: a bag, two bags.`,
          t`An **uncountable noun** names a mass or an idea: in normal use it has no plural and takes no a or an.`,
          t`Learn these: information, advice, furniture, luggage, baggage, equipment, scenery, machinery, news, poetry.`,
          t`To count one, use a unit noun: a piece of advice, an item of news, two pieces of furniture.`,
          t`An uncountable noun takes a singular verb: the scenery is lovely; the news is good.`,
          t`Some nouns are both, with a change of sense: paper (the material), a paper (a newspaper or an exam).`,
        ],
      },
      {
        title: "Plurals that break the rule",
        points: [
          t`Most nouns add -s or -es: book, books; box, boxes.`,
          t`Some change their vowel or add -en: man, men; foot, feet; child, children; ox, oxen.`,
          t`Some Greek and Latin nouns keep their own plurals: criterion, criteria; phenomenon, phenomena; bacterium, bacteria.`,
          t`Many nouns from Greek in -is change it to -es: crisis, crises; analysis, analyses; basis, bases; thesis, theses.`,
          t`Criteria, phenomena and children are already plural, so criterias, phenomenas and childrens are wrong.`,
          t`A few nouns keep one form for both: one sheep, two sheep; a deer, many deer; an aircraft, ten aircraft.`,
        ],
      },
      {
        title: "The possessive",
        points: [
          t`The **possessive** shows whose something is: Ravi's bag, the cadet's rifle.`,
          t`For one owner, add 's: the girl's room (one girl).`,
          t`For a plural ending in s, add only the apostrophe: the girls' hostel (many girls).`,
          t`For a plural not ending in s, add 's: the children's park, the men's hostel.`,
          t`An apostrophe does not make an ordinary plural: two cadets, not two cadet's.`,
          t`Possessive pronouns take no apostrophe: its, yours, hers, ours, theirs. It's means it is or it has.`,
        ],
      },
      {
        title: "Pronoun case: subject or object",
        points: [
          t`A pronoun's **case** is the form its job needs.`,
          t`Subject forms are the subject of a verb, even a passive one (I was praised): I, we, he, she, they, who.`,
          t`Object forms are the object of a verb or follow a preposition: me, us, him, her, them, whom.`,
          t`**Drop test**: when a pronoun is joined to a noun by and, drop the noun and try the pronoun alone.`,
          t`*Arjun and me went* fails, since *me went* is wrong: write *Arjun and I went*.`,
          t`After a preposition, use the object form: between you and me, for him and her.`,
        ],
      },
      {
        title: "Who, whom and than",
        points: [
          t`Who is a subject form (Who has the key?); whom is an object form (Whom did you meet?).`,
          t`To choose, answer with he or him: he has the key, so who; you met him, so whom.`,
          t`As the object of a preposition, use whom (with whom, to whom); as its clause's subject, who: a debate about who should lead.`,
          t`In speech many people use who for whom; but whom as a subject, as in *whom has the key*, is an error.`,
          t`After than, the form every grammar accepts keeps the verb: Ravi is taller than I am; everyday English often says than me.`,
          t`So the form shows the meaning: she trusts you more than I (do) is not more than (she trusts) me.`,
        ],
      },
      {
        title: "Reflexive and emphatic pronouns",
        points: [
          t`The -self words are myself, yourself, himself, herself, itself, ourselves, yourselves, themselves; hisself and theirselves are not standard.`,
          t`A **reflexive** pronoun is the object when the doer acts on itself: Meena cut herself.`,
          t`Some verbs need an object, often a reflexive: we enjoyed ourselves; he absented himself from class.`,
          t`An **emphatic** pronoun only stresses a noun or pronoun, so it can be dropped: the principal herself came.`,
          t`A -self word does not stand in for I or me: Arjun and I (not myself) will go.`,
          t`Test: if the doer and the one acted on are the same, use the -self word; if not, the plain form.`,
        ],
      },
      {
        title: "One, each other and agreement",
        points: [
          t`**One** as a pronoun means any person; it keeps to one, one's and oneself: one must do one's duty.`,
          t`One's takes an apostrophe, unlike its, yours and theirs.`,
          t`American English often writes one ... his; the form every grammar accepts is one's.`,
          t`**Each other** shows a two-way action: Asha and Priya helped each other, so each helped the other.`,
          t`Older grammars keep each other for two and one another for more; today many writers use both freely.`,
          t`A pronoun agrees with its noun in number and person: bacteria multiply on their own; one keeps one's word.`,
        ],
      },
    ],
    worked: {
      prompt: t`Correct the sentence: *The guide gave Meera and I some informations about our luggages.*`,
      steps: [
        t`Drop test: *The guide gave I* fails, so the object form is needed: Meera and me.`,
        t`Information is uncountable: it takes no -s, so some information.`,
        t`Luggage is uncountable too: our luggage.`,
        t`Read the whole sentence again to check that each change fixes one rule.`,
      ],
      answer: t`The guide gave Meera and me some information about our luggage.`,
    },
    visualSpec: t`A sorting board: drag nouns into countable and uncountable bins, then drag I, me, who and whom into the subject or object slot of a sentence.`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Treats uncountable nouns such as furniture, advice, information, luggage and equipment as countable, giving them -s or a.",
      remediation: "Furniture, advice, information, luggage and equipment are uncountable: no -s and no a. Count them with a unit noun: two pieces of furniture.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M2",
      mistake: "Does not see that criteria, phenomena and children are already plural, so adds -s to them or uses them as singulars.",
      remediation: "Criteria, phenomena and children are plurals. Their singulars are criterion, phenomenon and child: this phenomenon, these phenomena.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M3",
      mistake: "Uses a subject form (I, he, who) where an object form is needed: after a preposition, as in between you and I.",
      remediation: "After a preposition or as an object, use me, him, her, us, them or whom: between you and me, to whom.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M4",
      mistake: "Uses an object form (me, him, whom) as a subject, or thinks the subject Ravi and I should be Ravi and me.",
      remediation: "A subject takes I, he, she, we, they or who, also when joined by and. Drop test: I visited, so Ravi and I visited; who has, not whom has.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M5",
      mistake: "Uses a -self word as if it were the plain pronoun: Neha and myself will go, or reads themselves as them.",
      remediation: "A reflexive -self word points back to its clause's subject; an emphatic one stresses the noun beside it. Neither replaces the plain pronoun: Neha and I will go.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M6",
      mistake: "Treats every -self word as mere stress: drops the reflexive a verb needs (we enjoyed very much) or reads a reflexive as they and no one else.",
      remediation: "A reflexive is the object: the doer acts on itself (blamed themselves, enjoyed ourselves). Only an emphatic -self word, which just adds stress, can be dropped.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M7",
      mistake: "Mixes up each other with a -self word: reads themselves as each other, so each acted on the other.",
      remediation: "Themselves points back to the doers: the blame fell on them, not on anyone else. Each other means a two-way action: each acted only on the other.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M8",
      mistake: "Mixes up apostrophes in pronouns: writes it's for its, or leaves out the apostrophe of one's.",
      remediation: "Its, yours, hers, ours and theirs take no apostrophe; it's means it is or it has. One's is the exception: it takes 's.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M9",
      mistake: "Places the apostrophe by habit: uses 's to make a plural (two cadet's), puts it after the s of one's (ones'), or takes cadets' (many cadets) to be wrong.",
      remediation: "An apostrophe shows ownership, not a plural. One owner takes 's (the cadet's, one's); a plural ending in s takes only the apostrophe (the cadets').",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M10",
      mistake: "Lets a pronoun change person or number from the noun it stands for: one ... your.",
      remediation: "A pronoun keeps the person and number of its noun. After one, keep to one's and oneself: one must not neglect one's health.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/grammar/2026 Apr 1a5d37b5" },
      stem: t`Which one of the following sentences is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "case" } },
      options: [
        { key: "A", text: t`Between you and I, the meeting was far too long.`, correct: false, misconceptionId: "C01-M3", value: "between_you_i" },
        { key: "B", text: t`The principal invited Neha and me to the meeting.`, correct: true, value: "invited_neha_me" },
        { key: "C", text: t`Whom among you has the notes of the meeting?`, correct: false, misconceptionId: "C01-M4", value: "whom_has" },
        { key: "D", text: t`Neha and myself will take notes at the meeting.`, correct: false, misconceptionId: "C01-M5", value: "myself_subject" },
      ],
      solution: {
        steps: [
          t`Drop test: the principal invited me, so Neha and me is right.`,
          t`Between is a preposition, so it takes me: between you and me.`,
          t`Who is the subject of has: who among you has. And Neha and I, not myself, will take notes.`,
        ],
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "authored" },
      stem: t`Which one of the following sentences is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "nouns" } },
      options: [
        { key: "A", text: t`The warden has ordered new furnitures for the hostel.`, correct: false, misconceptionId: "C01-M1", value: "furnitures" },
        { key: "B", text: t`This phenomena is seen every year during the monsoon.`, correct: false, misconceptionId: "C01-M2", value: "this_phenomena" },
        { key: "C", text: t`We enjoyed very much at the farewell party last night.`, correct: false, misconceptionId: "C01-M6", value: "enjoyed_no_object" },
        { key: "D", text: t`Kavita gave me some useful advice about the interview.`, correct: true, value: "some_advice" },
      ],
      solution: {
        steps: [
          t`Advice is uncountable, so some useful advice is right.`,
          t`Furniture is uncountable too: new furniture, with no -s.`,
          t`Phenomena is a plural: this phenomenon is seen. And enjoy needs an object: we enjoyed ourselves.`,
        ],
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/spotting-errors/2023 Apr 05013b57" },
      stem: t`Find the part of the sentence that has an error. If there is none, choose No error. (a) Ravi and I visited (b) the cadets' mess (c) and admired it's new furniture.`,
      verify: { kind: "value", inputs: {  }, params: { q: "its" } },
      options: [
        { key: "A", text: t`(a) Ravi and I visited`, correct: false, misconceptionId: "C01-M4", value: "part_a" },
        { key: "B", text: t`(b) the cadets' mess`, correct: false, misconceptionId: "C01-M9", value: "part_b" },
        { key: "C", text: t`(c) and admired it's new furniture.`, correct: true, value: "part_c" },
        { key: "D", text: t`No error`, correct: false, misconceptionId: "C01-M8", value: "no_error" },
      ],
      solution: {
        steps: [
          t`Its, the possessive of it, takes no apostrophe; it's means it is or it has. So the error is in it's new furniture.`,
          t`Ravi and I is the subject of visited, and the cadets' mess is a mess of many cadets: both are right.`,
        ],
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "authored" },
      stem: t`Which one of the following pairs gives a noun and its correct plural?`,
      verify: { kind: "value", inputs: {  }, params: { q: "plurals" } },
      options: [
        { key: "A", text: t`crisis – crises`, correct: true, value: "crisis_crises" },
        { key: "B", text: t`equipment – equipments`, correct: false, misconceptionId: "C01-M1", value: "equipment_equipments" },
        { key: "C", text: t`criterion – criterias`, correct: false, misconceptionId: "C01-M2", value: "criterion_criterias" },
        { key: "D", text: t`cadet – cadet's`, correct: false, misconceptionId: "C01-M9", value: "cadet_cadet_s" },
      ],
      solution: {
        steps: [
          t`Crisis changes -is to -es: crises.`,
          t`Equipment is uncountable and criteria is already plural, so equipments and criterias are wrong.`,
          t`Cadet makes its plural with -s alone: cadets. Cadet's is a possessive.`,
        ],
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/spotting-errors/practice 8d266b10" },
      stem: t`Choose the word that fills the blank correctly: One must not neglect ____ health.`,
      verify: { kind: "value", inputs: {  }, params: { q: "one" } },
      options: [
        { key: "A", text: t`ones`, correct: false, misconceptionId: "C01-M8", value: "ones_bare" },
        { key: "B", text: t`your`, correct: false, misconceptionId: "C01-M10", value: "your" },
        { key: "C", text: t`ones'`, correct: false, misconceptionId: "C01-M9", value: "ones_pl" },
        { key: "D", text: t`one's`, correct: true, value: "one_s" },
      ],
      solution: {
        steps: [
          t`After one, the pronoun keeps to one's; your changes the person.`,
          t`One's takes an apostrophe, so ones and ones' are wrong. The sentence: One must not neglect one's health.`,
        ],
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "authored" },
      stem: t`What does this sentence mean? Ravi and Kabir blamed **themselves** for the defeat.`,
      verify: { kind: "value", inputs: {  }, params: { q: "self" } },
      options: [
        { key: "A", text: t`Ravi blamed Kabir, and Kabir blamed Ravi.`, correct: false, misconceptionId: "C01-M7", value: "each_other" },
        { key: "B", text: t`Ravi blamed himself, and Kabir blamed himself.`, correct: true, value: "each_himself" },
        { key: "C", text: t`Ravi and Kabir, and not their coach, did the blaming.`, correct: false, misconceptionId: "C01-M6", value: "they_alone" },
        { key: "D", text: t`Ravi and Kabir blamed some of the other players.`, correct: false, misconceptionId: "C01-M5", value: "other_players" },
      ],
      solution: {
        steps: [
          t`Themselves is the object of blamed: the doers acted on themselves.`,
          t`So the blame fell on Ravi and Kabir themselves. Each other would mean that each blamed the other.`,
        ],
      },
    },
  ],
};
