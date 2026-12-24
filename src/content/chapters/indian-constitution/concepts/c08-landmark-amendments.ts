import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c08: Concept = {
  id: "C08",
  status: "approved",
  hook: {
    prompt: t`One amendment, passed during the Emergency of 1975 to 1977, changed so much of the Constitution that it is nicknamed the “mini-Constitution”. Which one?`,
    reveal: t`The 42nd Amendment (1976). It added words to the Preamble, the Fundamental Duties (Part IVA) and tribunals (Part XIVA), and moved five subjects, education and forests among them, to the Concurrent List. After the Emergency, the 44th Amendment (1978) undid many of its other changes.`,
  },
  explanation: {
    intuition: [
      t`An **amendment** is a formal change to the Constitution's text, made by Parliament under Article 368; some also need ratification by half the states.`,
      t`Each amending Act is numbered, and is known by its number and year: “the 42nd Amendment (1976)”.`,
      t`Most amendments change small details; a handful reshaped how India is governed.`,
      t`Learn each landmark as a pair: the amendment, and the one big change it made.`,
      t`Group them by era: the early years, the Emergency years, the 1980s and 1990s, and after 2000.`,
      t`Several of these changes have lessons of their own; here we tie each one to its amendment.`,
    ],
    figure: F.landmarkIdea,
    formal: [
      {
        title: "The first years: 1951 and 1956",
        figure: F.amend1951,
        points: [
          t`The 1st Amendment (1951) added the **Ninth Schedule**, to protect land-reform laws from challenge under the Fundamental Rights.`,
          t`It widened the limits on free speech in Article 19(2), adding grounds such as public order and friendly relations with foreign states.`,
          t`It added Article 15(4): the State may make special provisions for socially and educationally backward classes, Scheduled Castes and Scheduled Tribes.`,
          t`The right to property stayed a Fundamental Right after the 1st Amendment.`,
          t`The 7th Amendment (1956) reorganised the states, ending the Part A, B and C classes of states and the Part D territories.`,
          t`After it, India had 14 states and 6 Union Territories.`,
        ],
      },
      {
        title: "1971 to 1976: the 42nd",
        figure: F.amend1971to1976,
        points: [
          t`The 24th Amendment (1971) made it compulsory for the President to assent to an amendment bill.`,
          t`The 36th Amendment (1975) made Sikkim a full state of India.`,
          t`The 42nd Amendment (1976), passed during the Emergency, changed so much that it is called a **mini-Constitution**.`,
          t`It added “socialist”, “secular” and “integrity” to the Preamble, and the Fundamental Duties as Part IVA.`,
          t`It moved five subjects, such as education and forests, from the State List to the **Concurrent List**, shared by Parliament and the states.`,
          t`It added Part XIVA on **tribunals**: bodies set up by law to settle certain disputes outside the ordinary courts.`,
        ],
      },
      {
        title: "1978: the 44th",
        figure: F.amend44,
        points: [
          t`The 44th Amendment (1978) was passed after the Emergency, by the Janata government of Prime Minister Morarji Desai.`,
          t`It undid many of the 42nd's changes, but kept the three new words in the Preamble.`,
          t`It took the right to property out of Part III by deleting Articles 19(1)(f) and 31.`,
          t`Property is now a constitutional right in Article 300A, in Part XII: no one may be deprived of it except by authority of law.`,
          t`In Article 352 it put “armed rebellion” in place of “internal disturbance” as a ground for a national emergency.`,
          t`It also barred suspending the enforcement of Articles 20 and 21 during an emergency.`,
        ],
      },
      {
        title: "The 1980s and 1990s",
        figure: F.amend1980s90s,
        points: [
          t`The 52nd Amendment (1985) added the **Tenth Schedule**, the anti-defection law.`,
          t`Under it, a member who **defects**, by giving up their party or defying its direction in a vote, can be disqualified.`,
          t`The 61st Amendment Act (1988) lowered the voting age from 21 to 18, in Article 326; it came into force on 28 March 1989.`,
          t`The 69th Amendment (1991) made Delhi the National Capital Territory, with its own Legislative Assembly, under Article 239AA.`,
          t`The 73rd and 74th Amendments (1992) gave panchayats (Part IX) and municipalities (Part IXA) constitutional status.`,
        ],
      },
      {
        title: "2002 and 2003",
        figure: F.amend2002,
        points: [
          t`The 86th Amendment (2002) added Article 21A: free and compulsory education for children of 6 to 14 became a Fundamental Right.`,
          t`It also rewrote Article 45 to cover children below 6, and added duty (k) to Article 51A.`,
          t`The 91st Amendment (2003) capped the Union council of ministers, the Prime Minister included, at 15% of the Lok Sabha's members.`,
          t`A state's council of ministers is capped at 15% of its Legislative Assembly, but must have at least 12 ministers.`,
          t`The 91st also tightened the anti-defection law, dropping the old exception for a “split” in a party.`,
        ],
      },
      {
        title: "2016 and 2019",
        figure: F.amend2016to2019,
        points: [
          t`The 101st Amendment (2016) brought in the **Goods and Services Tax** (GST), a tax on supplies of goods and services that replaced many older taxes.`,
          t`It needed an amendment because the Constitution itself divides taxing powers between the Union and the states.`,
          t`Article 246A lets both Parliament and the states make GST laws, and Article 279A provides for the **GST Council**.`,
          t`The 103rd Amendment (2019) let the State reserve up to 10% of seats and posts for the **economically weaker sections**, in Articles 15(6) and 16(6).`,
          t`These are poorer citizens outside the groups that already have reservation: SCs, STs and other backward classes.`,
          t`The 104th Amendment (2019) extended SC and ST seat reservation in the Lok Sabha and state assemblies by ten years, and ended Anglo-Indian nomination.`,
        ],
      },
    ],
    worked: {
      figure: F.whichAmendment,
      prompt: t`Which amendment made each change? (a) Panchayats got a Part of the Constitution of their own. (b) Delhi became the National Capital Territory. (c) The nomination of Anglo-Indians to the Lok Sabha ended. (d) Sikkim became a full state.`,
      steps: [
        t`(a) Part IX, on panchayats, came with the 73rd Amendment (1992); the 74th added Part IXA, on municipalities.`,
        t`(b) The 69th Amendment (1991) inserted Article 239AA, for the National Capital Territory of Delhi.`,
        t`(c) The 104th Amendment (2019) ended Anglo-Indian nomination, and extended the SC and ST seats.`,
        t`(d) The 36th Amendment (1975) made Sikkim a full state.`,
      ],
      answer: t`(a) the 73rd; (b) the 69th; (c) the 104th; (d) the 36th.`,
    },
    visualSpec: t`A timeline from 1951 to 2019 with a pin for each landmark amendment; tapping a pin shows its one big change, and a drill asks the student to drag each change to its pin.`,
  },
  misconceptions: [
    {
      id: "C08-M1",
      mistake: "Credits the 42nd Amendment (1976), the “mini-Constitution”, with big changes that other amendments made.",
      remediation: "The 42nd changed a great deal, but not everything: the anti-defection law came with the 52nd (1985), the 15% cap on ministries with the 91st (2003), and GST with the 101st (2016).",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M2",
      mistake: "Swaps the 42nd Amendment (1976) and the 44th (1978): credits one with the other's changes.",
      remediation: "The 42nd (1976) added the Fundamental Duties and moved education to the Concurrent List. The 44th (1978), after the Emergency, took the right to property out of Part III.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M3",
      mistake: "Mixes up the 52nd Amendment (1985) and the 61st (1988).",
      remediation: "The 52nd Amendment (1985) brought in the anti-defection law, the Tenth Schedule. The 61st (1988) lowered the voting age from 21 to 18.",
      fallback: { kind: "concept", id: "C04" },
    },
    {
      id: "C08-M4",
      mistake: "Mixes up the 101st Amendment (2016) and the 103rd (2019).",
      remediation: "The 101st Amendment (2016) brought in GST and the GST Council. The 103rd (2019) allowed up to 10% reservation for the economically weaker sections.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M5",
      mistake: "Mixes up the 1st Amendment (1951) and the 7th (1956): thinks the Ninth Schedule came with the reorganisation of the states.",
      remediation: "The 1st Amendment (1951) added the Ninth Schedule, to protect land-reform laws. The 7th (1956) reorganised the states and ended the Part A to D classes.",
      fallback: { kind: "concept", id: "C04" },
    },
    {
      id: "C08-M6",
      mistake: "Takes the two education changes for one: thinks moving education to the Concurrent List made it a Fundamental Right, or that the 86th made both changes.",
      remediation: "The 42nd Amendment (1976) moved education to the Concurrent List. The 86th (2002) added Article 21A, making education for children of 6 to 14 a Fundamental Right.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M7",
      mistake: "Mixes up the 52nd Amendment (1985) and the 91st (2003): thinks the 91st brought in the anti-defection law, or the 52nd capped ministries.",
      remediation: "The 52nd Amendment (1985) brought in the anti-defection law. The 91st (2003) tightened it, and capped the Union council of ministers at 15% of the Lok Sabha.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M8",
      mistake: "Thinks a new tax system such as GST can come in by an ordinary law of Parliament alone.",
      remediation: "The Constitution itself divides taxing powers between the Union and the states, so GST needed an amendment: the 101st (2016), which added Articles 246A and 279A.",
      fallback: { kind: "ext", topic: "the division of powers between the Union and the states" },
    },
    {
      id: "C08-M9",
      mistake: "Thinks the 1st Amendment (1951), which protected land-reform laws, took the right to property out of the Fundamental Rights.",
      remediation: "The 1st Amendment (1951) added the Ninth Schedule to protect land-reform laws, and property stayed a Fundamental Right. The 44th (1978) took it out of Part III.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M10",
      mistake: "Takes today's text for the Constitution as adopted in 1950, and so misses that an amendment made the change.",
      remediation: "Many provisions of today's text were added later: property was a Fundamental Right until the 44th Amendment (1978), and the 15% cap on ministries came with the 91st (2003).",
      fallback: { kind: "concept", id: "C07" },
    },
  ],
  items: [
    {
      id: "C08-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/indian-constitution-making-foundation-and-amendments/2026 Sep 0b80edd8" },
      stem: t`The anti-defection provisions were brought into the Constitution of India by which one of the following amendments?`,
      verify: { kind: "value", inputs: {  }, params: { q: "defection" } },
      options: [
        { key: "A", text: t`The 52nd Amendment`, correct: true, value: "amend_52" },
        { key: "B", text: t`The 42nd Amendment`, correct: false, misconceptionId: "C08-M1", value: "amend_42" },
        { key: "C", text: t`The 61st Amendment`, correct: false, misconceptionId: "C08-M3", value: "amend_61" },
        { key: "D", text: t`The 91st Amendment`, correct: false, misconceptionId: "C08-M7", value: "amend_91" },
      ],
      solution: {
        steps: [
          t`The 52nd Amendment (1985) added the Tenth Schedule, the anti-defection law.`,
          t`The 91st (2003) did not bring in that law but tightened it; the 61st (1988) lowered the voting age.`,
          t`So the anti-defection provisions came with the 52nd Amendment.`,
        ],
      },
    },
    {
      id: "C08-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/indian-constitution-making-foundation-and-amendments/practice 7a6eee60" },
      stem: t`The Goods and Services Tax (GST) and the GST Council came into the Constitution of India through which one of the following?`,
      verify: { kind: "value", inputs: {  }, params: { q: "gst" } },
      options: [
        { key: "A", text: t`The 42nd Amendment`, correct: false, misconceptionId: "C08-M1", value: "amend_42" },
        { key: "B", text: t`The 103rd Amendment`, correct: false, misconceptionId: "C08-M4", value: "amend_103" },
        { key: "C", text: t`No amendment: an ordinary law of Parliament was enough`, correct: false, misconceptionId: "C08-M8", value: "no_amend_law" },
        { key: "D", text: t`The 101st Amendment`, correct: true, value: "amend_101" },
      ],
      solution: {
        steps: [
          t`The Constitution divides taxing powers between the Union and the states, so GST needed an amendment.`,
          t`The 101st Amendment (2016) added Article 246A, for GST laws, and Article 279A, for the GST Council.`,
          t`The 103rd (2019) was on reservation for the economically weaker sections, not on tax.`,
        ],
      },
    },
    {
      id: "C08-Q3",
      source: { kind: "authored" },
      stem: t`Which one of the following pairs of an amendment and the change it made is correctly matched?`,
      verify: { kind: "value", inputs: {  }, params: { q: "pair_right" } },
      options: [
        { key: "A", text: t`The 44th Amendment: the Fundamental Duties added as Part IVA`, correct: false, misconceptionId: "C08-M2", value: "fortyfourth_duties" },
        { key: "B", text: t`The 52nd Amendment: the voting age lowered from 21 to 18`, correct: false, misconceptionId: "C08-M3", value: "fiftysecond_vote" },
        { key: "C", text: t`The 86th Amendment: education moved from the State List to the Concurrent List`, correct: false, misconceptionId: "C08-M6", value: "eightysixth_concurrent" },
        { key: "D", text: t`The 7th Amendment: the states reorganised, ending the Part A, B, C and D classes`, correct: true, value: "seventh_states" },
      ],
      solution: {
        steps: [
          t`The Fundamental Duties came with the 42nd Amendment (1976), not the 44th.`,
          t`The voting age was lowered by the 61st (1988); the 52nd brought in the anti-defection law.`,
          t`The 42nd moved education to the Concurrent List; the 86th made it a Fundamental Right.`,
          t`The 7th (1956) did reorganise the states and end the Part A to D classes, so that pair is matched.`,
        ],
      },
    },
    {
      id: "C08-Q4",
      source: { kind: "authored" },
      stem: t`Which one of the following pairs of an amendment and the change it made is **not** correctly matched?`,
      verify: { kind: "value", inputs: {  }, params: { q: "pair_wrong" } },
      options: [
        { key: "A", text: t`The 1st Amendment: the Ninth Schedule added, to protect land-reform laws`, correct: false, misconceptionId: "C08-M5", value: "first_ninth" },
        { key: "B", text: t`The 91st Amendment: the Union council of ministers capped at 15% of the Lok Sabha`, correct: false, misconceptionId: "C08-M7", value: "ninetyfirst_cap" },
        { key: "C", text: t`The 42nd Amendment: education for children of 6 to 14 made a Fundamental Right`, correct: true, value: "fortysecond_rte" },
        { key: "D", text: t`The 103rd Amendment: up to 10% reservation for the economically weaker sections`, correct: false, misconceptionId: "C08-M4", value: "hundredthird_ews" },
      ],
      solution: {
        steps: [
          t`The 1st (1951) did add the Ninth Schedule, and the 91st (2003) did cap the Union council of ministers at 15%.`,
          t`The 103rd (2019) did allow up to 10% reservation for the economically weaker sections.`,
          t`But education for children of 6 to 14 became a Fundamental Right through the 86th (2002), Article 21A.`,
          t`For education, the 42nd moved it to the Concurrent List, so the 42nd's pair is not correctly matched.`,
        ],
      },
    },
    {
      id: "C08-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/indian-constitution-making-foundation-and-amendments/practice 33320aab" },
      stem: t`The right to property was taken out of the list of Fundamental Rights by which one of the following?`,
      verify: { kind: "value", inputs: {  }, params: { q: "property" } },
      options: [
        { key: "A", text: t`None: it was not a Fundamental Right in 1950 either`, correct: false, misconceptionId: "C08-M10", value: "never_right" },
        { key: "B", text: t`The 44th Amendment`, correct: true, value: "amend_44" },
        { key: "C", text: t`The 42nd Amendment`, correct: false, misconceptionId: "C08-M2", value: "amend_42" },
        { key: "D", text: t`The 1st Amendment`, correct: false, misconceptionId: "C08-M9", value: "amend_1" },
      ],
      solution: {
        steps: [
          t`In 1950, Articles 19(1)(f) and 31 made property a Fundamental Right.`,
          t`The 1st Amendment (1951) protected land-reform laws through the Ninth Schedule, but kept that right.`,
          t`The 44th Amendment (1978) deleted both articles; property is now a constitutional right in Article 300A.`,
        ],
      },
    },
    {
      id: "C08-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following capped the Union council of ministers, the Prime Minister included, at 15% of the total members of the Lok Sabha?`,
      verify: { kind: "value", inputs: {  }, params: { q: "cap" } },
      options: [
        { key: "A", text: t`The 52nd Amendment`, correct: false, misconceptionId: "C08-M7", value: "amend_52" },
        { key: "B", text: t`None: Article 75 has set this limit since 1950`, correct: false, misconceptionId: "C08-M10", value: "since_1950" },
        { key: "C", text: t`The 91st Amendment`, correct: true, value: "amend_91" },
        { key: "D", text: t`The 42nd Amendment`, correct: false, misconceptionId: "C08-M1", value: "amend_42" },
      ],
      solution: {
        steps: [
          t`The Constitution of 1950 set no limit on the number of ministers.`,
          t`The 91st Amendment (2003) inserted the 15% cap in Article 75(1A), and a similar cap for the states.`,
          t`The 52nd (1985) brought in the anti-defection law, which the 91st also tightened.`,
        ],
      },
    },
  ],
};
