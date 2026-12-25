import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c03: Concept = {
  id: "C03",
  status: "approved",
  hook: {
    prompt: t`In July 1979, with no party holding a majority in the Lok Sabha, Charan Singh was appointed Prime Minister. He resigned in August without ever facing a vote in the Lok Sabha. Why did he have to go?`,
    reveal: t`Article 75(3) makes the Council of Ministers collectively responsible to the Lok Sabha, so a Prime Minister must keep its confidence. Indira Gandhi's Congress (I), whose support he needed, withdrew it. He could not win a confidence vote, so he resigned before facing one.`,
  },
  explanation: {
    intuition: [
      t`The **Prime Minister** (PM) heads the government; the **Council of Ministers** is the PM's team of ministers.`,
      t`The President appoints the PM, and the other ministers on the PM's advice.`,
      t`The government lasts only as long as the Lok Sabha supports it.`,
      t`If the Lok Sabha votes it out, the whole team goes together: this is **collective responsibility**.`,
      t`A minister must be a member of Parliament, or become one within six months.`,
      t`India took this **parliamentary system** from Britain: the government comes from Parliament and answers to it.`,
    ],
    figure: F.pmCouncil,
    formal: [
      {
        title: "Appointing the Prime Minister",
        figure: F.pmChoice,
        points: [
          t`Article 75(1): the President appoints the Prime Minister.`,
          t`By convention, the President appoints the leader of the party or group with a majority in the Lok Sabha.`,
          t`The President's own judgement comes in mainly when no party or group has a clear majority.`,
          t`Then the President picks the leader likeliest to win the Lok Sabha's confidence, and may ask for a vote to prove it.`,
          t`So the Lok Sabha does not elect the PM, and the largest party's leader is not chosen automatically.`,
        ],
      },
      {
        title: "Appointing and dropping ministers",
        points: [
          t`Article 75(1): the President appoints the other ministers on the Prime Minister's advice.`,
          t`Article 75(2): ministers hold office **during the pleasure of the President**, that is, as long as the President wishes.`,
          t`In practice this means the PM's wishes, since the President acts on the Council's advice (Article 74).`,
          t`A PM drops a minister by asking for a resignation, or by advising the President to dismiss the minister.`,
          t`This is a minister's **individual responsibility**: each minister answers for their own work, and can be dropped alone.`,
        ],
      },
      {
        title: "Collective responsibility: Article 75(3)",
        figure: F.noConfidence,
        points: [
          t`Article 75(3): the Council of Ministers is **collectively responsible** to the Lok Sabha: it stands or falls as one team.`,
          t`The Lok Sabha can bring it down with a **no-confidence motion**: a vote that the Council has lost the House's trust.`,
          t`Under the Lok Sabha's rules, at least 50 members must support such a motion before it is admitted.`,
          t`If it passes, it defeats every minister together, including those who sit in the Rajya Sabha.`,
          t`The Council then resigns, or the PM may advise the President to dissolve the Lok Sabha for a fresh election.`,
          t`The Rajya Sabha can question and criticise ministers, but it cannot remove the Council.`,
        ],
      },
      {
        title: "Ministers and the two Houses",
        figure: F.ministerSixMonths,
        points: [
          t`A minister, the PM included, may be a member of either House.`,
          t`If the PM sits in the Rajya Sabha, the Council is still responsible to the Lok Sabha alone.`,
          t`Manmohan Singh was Prime Minister from 2004 to 2014 as a member of the Rajya Sabha.`,
          t`Article 88: every minister may speak in either House, but votes only in the House they belong to (and in a joint sitting).`,
          t`Article 75(5): a non-member may be appointed a minister, but must become a member of either House within six months.`,
          t`One who is not a member for six months in a row then ceases to be a minister.`,
        ],
      },
      {
        title: "Size and ranks of the Council",
        figure: F.councilRanks,
        points: [
          t`Article 75(1A): the ministers, the PM included, may number at most 15% of the Lok Sabha's total members.`,
          t`The 91st Amendment (2003) added this cap; before it, the Constitution set no limit.`,
          t`The Council of Ministers has three ranks: **Cabinet ministers**, **ministers of state** and **deputy ministers**.`,
          t`The **Cabinet** is the PM and the Cabinet ministers: the inner group that takes the main decisions.`,
          t`So the Council is the larger body, and the Cabinet is a smaller group inside it.`,
          t`The word Cabinet entered the Constitution by the 44th Amendment (1978), in Article 352 on emergencies.`,
        ],
      },
      {
        title: "The PM as the link",
        figure: F.pmLink,
        points: [
          t`Article 78: the PM must pass on to the President the Council's decisions on running the Union and on proposed laws.`,
          t`The PM must also give the President any information about these that the President asks for.`,
          t`The President may ask the PM to put before the Council a matter that one minister decided alone.`,
          t`So the PM is the main channel between the President and the Council.`,
          t`Article 87: the President addresses both Houses together at the start of each year's first session, and after each general election.`,
          t`The government writes that address, setting out its own policies; the President reads it out.`,
        ],
      },
    ],
    worked: {
      prompt: t`A party wins a clear majority in a Lok Sabha of 540 members. Its leader, a member of the Rajya Sabha, is appointed Prime Minister. At most how many ministers can the Council have, and can the PM vote on a no-confidence motion in the Lok Sabha?`,
      steps: [
        t`With a clear majority, the President by convention appoints the majority's leader; a Rajya Sabha seat is enough.`,
        t`Article 75(1A): the ministers, the PM included, may number at most 15% of the Lok Sabha's total members.`,
        t`15% of 540 is 81, so the Council can have at most 81 ministers.`,
        t`Article 88: the PM may speak in the Lok Sabha but votes only in the Rajya Sabha (or at a joint sitting).`,
        t`So the PM cannot vote on the motion, though if it passes it brings down the whole Council, PM included.`,
      ],
      answer: t`At most 81 ministers; the PM may speak in the Lok Sabha but cannot vote on the motion.`,
    },
    visualSpec: t`A ladder of the Council of Ministers, the PM at the top, then the Cabinet, ministers of state and deputy ministers; a Lok Sabha vote that passes no confidence brings the whole ladder down at once.`,
  },
  misconceptions: [
    {
      id: "C03-M1",
      mistake: "Thinks the Lok Sabha elects the Prime Minister by a vote, because the PM needs its support.",
      remediation: "The President appoints the Prime Minister (Article 75(1)); the Lok Sabha does not elect one. It shows its support, or withdraws it, through confidence and no-confidence votes.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M2",
      mistake: "Treats both Houses together as the body the government answers to: a no-confidence vote needs both, and the Council is tied to both.",
      remediation: "Only the Lok Sabha can bring down the government: the Council answers to it alone (Article 75(3)), and the 15% cap is worked out on the Lok Sabha's total membership alone.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M3",
      mistake: "Thinks the President must always appoint the leader of the largest party, majority or not.",
      remediation: "The President appoints the leader of the Lok Sabha majority. With no majority, the President picks the leader likeliest to win the House's confidence, who need not lead the largest party.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M4",
      mistake: "Takes the President's powers in Article 75 at face value: thinks the President picks the PM freely and decides how long ministers stay.",
      remediation: "The President's own judgement in choosing a PM comes in mainly when no one has a clear majority. After that the Council stands or falls by the Lok Sabha's confidence, and a non-member must become an MP within six months.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C03-M5",
      mistake: "Thinks the Prime Minister or a minister must sit in the Lok Sabha, the House the Council answers to.",
      remediation: "A minister, the PM included, may belong to either House: a Rajya Sabha seat is enough. A non-member must join either House within six months.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M6",
      mistake: "Thinks responsibility is only individual: each minister answers to the House they sit in, so a no-confidence vote unseats only some.",
      remediation: "Responsibility is collective (Article 75(3)): the whole Council answers to the Lok Sabha, whichever House each minister sits in, and a no-confidence vote brings down all of them.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M7",
      mistake: "Thinks only a sitting member of Parliament can be appointed a minister.",
      remediation: "A non-member can be appointed a minister, the PM included. Article 75(5) gives six months to become a member of either House; after that the person ceases to be a minister.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M8",
      mistake: "Thinks the Constitution sets no limit on the Council's size, as before 2003.",
      remediation: "Article 75(1A), added by the 91st Amendment (2003), caps the ministers, the PM included, at 15% of the Lok Sabha's total members.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M9",
      mistake: "Thinks the Cabinet is the whole Council of Ministers, with ministers of state outside it.",
      remediation: "The Council of Ministers is the larger body: Cabinet ministers, ministers of state and deputy ministers, and the 15% cap counts them all. The Cabinet is its inner group.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M10",
      mistake: "Thinks the President writes the yearly address to Parliament to give the President's own views.",
      remediation: "The address states the government's policies: the Council of Ministers prepares it, and the President reads it out.",
      fallback: { kind: "concept", id: "C01" },
    },
  ],
  items: [
    {
      id: "C03-Q1",
      source: { kind: "authored" },
      stem: t`When the Lok Sabha passes a motion of no confidence in the Council of Ministers, whom does the vote bring down?`,
      verify: { kind: "value", inputs: {  }, params: { q: "noconf" } },
      options: [
        { key: "A", text: t`no one, unless the Rajya Sabha passes the motion too`, correct: false, misconceptionId: "C03-M2", value: "needs_rs_too" },
        { key: "B", text: t`no one, unless the President then decides to dismiss them`, correct: false, misconceptionId: "C03-M4", value: "president_dismisses" },
        { key: "C", text: t`the whole Council, ministers from the Rajya Sabha included`, correct: true, value: "whole_council" },
        { key: "D", text: t`only the ministers who are members of the Lok Sabha`, correct: false, misconceptionId: "C03-M6", value: "ls_ministers_only" },
      ],
      solution: {
        steps: [
          t`Article 75(3): the Council of Ministers is collectively responsible to the Lok Sabha, so it stands or falls as one.`,
          t`A no-confidence motion is passed by the Lok Sabha alone; the Rajya Sabha has no part in it.`,
          t`It brings down the whole Council, ministers from the Rajya Sabha included; no dismissal by the President is needed.`,
        ],
      },
    },
    {
      id: "C03-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice 7fb03806" },
      stem: t`Under Article 75 the President appoints the Prime Minister. Going by the conventions that guide that choice, which one of the following is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "appoint" } },
      options: [
        { key: "A", text: t`With no clear majority, the President must appoint the leader of the largest party.`, correct: false, misconceptionId: "C03-M3", value: "largest_party" },
        { key: "B", text: t`With one party holding a clear majority, the President may still pick someone else.`, correct: false, misconceptionId: "C03-M4", value: "president_free" },
        { key: "C", text: t`With no clear majority, the President picks the leader likeliest to win a confidence vote.`, correct: true, value: "likely_confidence" },
        { key: "D", text: t`With no clear majority, the Lok Sabha elects the Prime Minister by a vote of its members.`, correct: false, misconceptionId: "C03-M1", value: "ls_elects" },
      ],
      solution: {
        steps: [
          t`Article 75(1): the President appoints the PM; the Lok Sabha does not elect one.`,
          t`With a clear majority, the President by convention appoints the majority's leader.`,
          t`With no clear majority, the President picks the leader likeliest to win a confidence vote, who need not lead the largest party.`,
        ],
      },
    },
    {
      id: "C03-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice a88b4813" },
      stem: t`The Prime Minister is a member of the Rajya Sabha. Which one of the following is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "rs_pm" } },
      options: [
        { key: "A", text: t`The Rajya Sabha can remove the Council by passing a no-confidence motion.`, correct: false, misconceptionId: "C03-M2", value: "both_houses" },
        { key: "B", text: t`The Prime Minister must win a seat in the Lok Sabha within six months.`, correct: false, misconceptionId: "C03-M5", value: "must_join_ls" },
        { key: "C", text: t`The Prime Minister is responsible to the Rajya Sabha, the House the PM sits in.`, correct: false, misconceptionId: "C03-M6", value: "pm_to_rs" },
        { key: "D", text: t`The Council of Ministers is collectively responsible to the Lok Sabha alone.`, correct: true, value: "ls_alone" },
      ],
      solution: {
        steps: [
          t`A Prime Minister may be a member of either House, so a Rajya Sabha seat is enough.`,
          t`Article 75(3): the Council, the PM included, is collectively responsible to the Lok Sabha alone.`,
          t`The Rajya Sabha can criticise ministers but cannot remove the Council.`,
        ],
      },
    },
    {
      id: "C03-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice c73bcba8" },
      stem: t`A person who is a member of neither House of Parliament is appointed Prime Minister. Which one of the following is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "non_member" } },
      options: [
        { key: "A", text: t`The person must win a Lok Sabha seat before taking the oath of office.`, correct: false, misconceptionId: "C03-M5", value: "ls_seat_six" },
        { key: "B", text: t`The appointment is void: only a sitting member of Parliament can be appointed.`, correct: false, misconceptionId: "C03-M7", value: "void_appointment" },
        { key: "C", text: t`The person must become a member of either House within six months.`, correct: true, value: "either_house_six" },
        { key: "D", text: t`The person may stay in office without a seat for as long as the President wishes.`, correct: false, misconceptionId: "C03-M4", value: "president_wishes" },
      ],
      solution: {
        steps: [
          t`A non-member can be appointed Prime Minister or minister.`,
          t`Article 75(5): the person must become a member of either House within six months, or cease to be a minister.`,
          t`Either House will do; the Lok Sabha is not required.`,
        ],
      },
    },
    {
      id: "C03-Q5",
      source: { kind: "authored" },
      stem: t`What does the Constitution say about the size of the Council of Ministers?`,
      verify: { kind: "value", inputs: {  }, params: { q: "size" } },
      options: [
        { key: "A", text: t`Its ministers may number at most 15% of the Lok Sabha's total members.`, correct: true, value: "all_15_ls" },
        { key: "B", text: t`The cap is 15% of all members of Parliament, both Houses together.`, correct: false, misconceptionId: "C03-M2", value: "all_15_both" },
        { key: "C", text: t`None: the Prime Minister decides how many ministers to appoint.`, correct: false, misconceptionId: "C03-M8", value: "no_limit" },
        { key: "D", text: t`Its Cabinet ministers may number at most 15% of the Lok Sabha's total members; ministers of state are not counted.`, correct: false, misconceptionId: "C03-M9", value: "cabinet_15_ls" },
      ],
      solution: {
        steps: [
          t`Article 75(1A), added by the 91st Amendment (2003), sets the limit.`,
          t`The ministers of every rank, the PM included, may number at most 15% of the Lok Sabha's total members.`,
          t`The 15% is of the Lok Sabha's members only, and ministers of state count towards it.`,
        ],
      },
    },
    {
      id: "C03-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice 37239c52" },
      stem: t`Which one of the following statements about the Union government is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "link" } },
      options: [
        { key: "A", text: t`The Prime Minister must pass on the Council's decisions to the President.`, correct: true, value: "pm_informs" },
        { key: "B", text: t`A Union minister must be a member of the Lok Sabha, the House the Council answers to.`, correct: false, misconceptionId: "C03-M5", value: "minister_in_ls" },
        { key: "C", text: t`Ministers of state are not members of the Council of Ministers.`, correct: false, misconceptionId: "C03-M9", value: "mos_outside" },
        { key: "D", text: t`The President's yearly address to Parliament sets out the President's own views.`, correct: false, misconceptionId: "C03-M10", value: "own_address" },
      ],
      solution: {
        steps: [
          t`Article 78: the PM passes on to the President the Council's decisions on running the Union and on proposed laws.`,
          t`Ministers of state are members of the Council, and a minister may sit in either House.`,
          t`The President's address is prepared by the government and states its policies.`,
        ],
      },
    },
  ],
};
