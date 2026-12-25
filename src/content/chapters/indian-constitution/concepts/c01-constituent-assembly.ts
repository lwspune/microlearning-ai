import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`India became independent on 15 August 1947, but its own Constitution came only in 1950. Under what law was India governed in between?`,
    reveal: t`Under the British-made Government of India Act, 1935, as changed by the Indian Independence Act, 1947. Meanwhile a Constituent Assembly of Indians was writing the new Constitution.`,
  },
  explanation: {
    intuition: [
      t`A **constitution** is the basic law that sets up a country's government and limits its power.`,
      t`India's Constitution was written by a **Constituent Assembly**: a body chosen to frame a constitution.`,
      t`The Assembly first met on 9 December 1946 and finished framing the Constitution on 26 November 1949.`,
      t`It built on earlier British laws for India, above all the Government of India Act, 1935.`,
      t`Different leaders had different jobs: one moved its aims, one presided, one chaired the drafting.`,
      t`Two dates matter most: 26 November 1949, when it was adopted, and 26 January 1950, when it came into force.`,
    ],
    figure: F.assemblyIdea,
    formal: [
      {
        title: "Company rule to Crown rule",
        figure: F.companyActs,
        points: [
          t`The **East India Company**, a British trading company, ruled much of India; Britain's Parliament passed Acts to control it.`,
          t`The **Regulating Act of 1773**, the first of these, set up a Supreme Court at Calcutta. It opened in 1774.`,
          t`**Pitt's India Act of 1784** set up a Board of Control in Britain to supervise the Company.`,
          t`The **Charter Act of 1813** ended the Company's monopoly of trade with India, except in tea and trade with China.`,
          t`The **Government of India Act, 1858** ended Company rule: the British Crown took over.`,
        ],
      },
      {
        title: "The 1935 Act and the Assembly",
        figure: F.assembly1946,
        points: [
          t`The **Government of India Act, 1935** planned an All-India Federation and gave the provinces **autonomy**: elected ministries ran their own subjects.`,
          t`The **Constituent Assembly** was formed in 1946 under the Cabinet Mission Plan.`,
          t`Members from the provinces were elected **indirectly**: by the provincial assemblies, not by the people.`,
          t`It first met on 9 December 1946, with Sachchidananda Sinha presiding as **temporary chairman**.`,
          t`After independence it also made ordinary laws, as India's legislature.`,
        ],
      },
      {
        title: "Who did what",
        figure: F.whoDidWhat,
        points: [
          t`**Rajendra Prasad** was elected the Assembly's permanent president on 11 December 1946.`,
          t`**Jawaharlal Nehru** moved the **Objectives Resolution**, a statement of the Constitution's aims, on 13 December 1946.`,
          t`The Assembly passed it on 22 January 1947; the Preamble was later based on it.`,
          t`**B. N. Rau**, the **constitutional adviser**, prepared the first draft of the Constitution.`,
          t`**B. R. Ambedkar** chaired the **Drafting Committee**, set up on 29 August 1947 to write the text.`,
          t`**S. N. Mukherjee**, the **chief draftsman**, put its provisions into clear legal language.`,
        ],
      },
      {
        title: "Flag, debate and signing",
        figure: F.flagDebateSigning,
        points: [
          t`On 22 July 1947, on a resolution moved by Nehru, the Assembly adopted the **national flag**.`,
          t`To frame the Constitution, the Assembly held 11 sessions (165 days of sittings) over about 2 years, 11 months and 18 days.`,
          t`Of that time, 114 days went on debating the Draft Constitution.`,
          t`On 26 November 1949 the Assembly **adopted** the Constitution: it passed the text as final.`,
          t`On 24 January 1950, at its last sitting, members signed it and elected Rajendra Prasad the first President.`,
        ],
      },
      {
        title: "Adopted, then in force",
        figure: F.adoptedInForce,
        points: [
          t`**Adopted** means passed as final; **in force** means it starts to work as law.`,
          t`Some provisions, such as those on citizenship and elections, took effect on 26 November 1949 itself.`,
          t`The Constitution as a whole came into force on **26 January 1950**, now Republic Day.`,
          t`That date was chosen because the Congress had marked 26 January 1930 as **Purna Swaraj** (complete independence) Day.`,
          t`The new Constitution replaced the Government of India Act, 1935 and the Indian Independence Act, 1947.`,
        ],
      },
    ],
    worked: {
      figure: F.assemblyDuration,
      prompt: t`The Constituent Assembly took about 2 years, 11 months and 18 days to frame the Constitution. Between which two events is this time counted?`,
      steps: [
        t`The work began when the Assembly first met, on 9 December 1946.`,
        t`It ended when the Assembly adopted the Constitution, on 26 November 1949.`,
        t`From 9 December 1946 to 9 November 1949 is 2 years and 11 months.`,
        t`From 9 November to 26 November is 17 days more, or 18 counting both end days.`,
      ],
      answer: t`From the Assembly's first sitting (9 December 1946) to the adoption of the Constitution (26 November 1949)`,
    },
    visualSpec: t`A timeline from 1773 to 1950; tapping each date shows the Act or event and the person behind it.`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Credits B. R. Ambedkar, chair of the Drafting Committee, with every big step of the Assembly (moving its aims, advising it).",
      remediation: "Ambedkar's job was to chair the Drafting Committee, set up in August 1947. Nehru moved the Objectives Resolution, and B. N. Rau was the constitutional adviser.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M2",
      mistake: "Thinks the Assembly's president, Rajendra Prasad, moved its resolutions and advised it.",
      remediation: "Rajendra Prasad presided over the Assembly's debates as its president. Nehru moved the Objectives Resolution, and B. N. Rau was the constitutional adviser.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M3",
      mistake: "Mixes up Sachchidananda Sinha, temporary chairman of the first sitting, with the leaders who moved the Assembly's aims.",
      remediation: "Sachchidananda Sinha was only the temporary chairman at the start, until a president was elected on 11 December 1946. Nehru moved the Objectives Resolution on 13 December.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M4",
      mistake: "Confuses the chief draftsman, S. N. Mukherjee, with the constitutional adviser, B. N. Rau.",
      remediation: "B. N. Rau was the constitutional adviser, who prepared the first draft. S. N. Mukherjee was the chief draftsman, who put the final text into legal language.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M5",
      mistake: "Takes the year the Objectives Resolution was passed (January 1947) for the year it was moved.",
      remediation: "Nehru moved the Objectives Resolution on 13 December 1946; the Assembly passed it on 22 January 1947.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M6",
      mistake: "Thinks the Objectives Resolution came with the Constitution's adoption in 1949.",
      remediation: "1949 is when the Constitution was adopted, on 26 November. The Objectives Resolution came at the very start of the work, in December 1946.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M7",
      mistake: "Thinks the Objectives Resolution came with the Constitution's coming into force in 1950.",
      remediation: "1950 is when the Constitution came into force, on 26 January. The Objectives Resolution came at the very start of the work, in December 1946.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M8",
      mistake: "Thinks the whole Constitution came into force on the day it was adopted, 26 November 1949.",
      remediation: "It was adopted on 26 November 1949, and only some provisions, such as citizenship, took effect then. The whole came into force on 26 January 1950.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M9",
      mistake: "Thinks the Constitution came into force with independence, on 15 August 1947.",
      remediation: "India became independent on 15 August 1947 while the Constitution was still being drafted. It came into force on 26 January 1950.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M10",
      mistake: "Takes the day the members signed the Constitution (24 January 1950) for the day it came into force.",
      remediation: "Members signed the Constitution on 24 January 1950, at the Assembly's last sitting. It came into force two days later, on 26 January 1950.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M11",
      mistake: "Thinks the national flag was adopted late, once the drafting was under way.",
      remediation: "The Assembly adopted the national flag on 22 July 1947, before independence. The Drafting Committee was set up after that, on 29 August 1947.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M12",
      mistake: "Thinks the Drafting Committee was set up before the Assembly had stated its aims.",
      remediation: "The aims came first: the Objectives Resolution was moved in December 1946, and the Drafting Committee was set up in August 1947.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M13",
      mistake: "Places the Objectives Resolution at the end, because the Preamble was based on it.",
      remediation: "The Objectives Resolution was moved at the start, on 13 December 1946. The Preamble was written from it later.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M14",
      mistake: "Credits Pitt's India Act of 1784, the next Act on the Company, with the Supreme Court at Calcutta.",
      remediation: "Pitt's India Act (1784) set up the Board of Control in Britain to supervise the Company. The Supreme Court at Calcutta came from the Regulating Act of 1773.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M15",
      mistake: "Thinks a Charter Act, which renewed the Company's charter, set up the Supreme Court at Calcutta.",
      remediation: "The Charter Act of 1813 renewed the Company's charter and ended its trade monopoly in India, except in tea. The Supreme Court at Calcutta came from the Regulating Act of 1773.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M16",
      mistake: "Thinks British courts in India came only after the Crown took over in 1858.",
      remediation: "The Government of India Act, 1858 moved rule from the Company to the Crown. The Supreme Court at Calcutta had been set up much earlier, under the Regulating Act of 1773.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/indian-constitution-making-foundation-and-amendments/2022 Sep 51ad46f7" },
      stem: t`Who moved the Objectives Resolution in the Constituent Assembly?`,
      verify: { kind: "value", inputs: {  }, params: { q: "mover" } },
      options: [
        { key: "A", text: t`Jawaharlal Nehru`, correct: true, value: "nehru_m" },
        { key: "B", text: t`B. R. Ambedkar`, correct: false, misconceptionId: "C01-M1", value: "ambedkar_m" },
        { key: "C", text: t`Rajendra Prasad`, correct: false, misconceptionId: "C01-M2", value: "prasad_m" },
        { key: "D", text: t`Sachchidananda Sinha`, correct: false, misconceptionId: "C01-M3", value: "sinha_m" },
      ],
      solution: {
        steps: [
          t`The Objectives Resolution set out the aims of the Constitution, at the start of the Assembly's work.`,
          t`Jawaharlal Nehru moved it on 13 December 1946.`,
          t`Rajendra Prasad was the president, Ambedkar chaired the Drafting Committee, and Sinha was only temporary chairman before a president was elected.`,
        ],
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/indian-constitution-making-foundation-and-amendments/practice 7b8af93d" },
      stem: t`In which year was the Objectives Resolution moved in the Constituent Assembly?`,
      verify: { kind: "value", inputs: {  }, params: { q: "year" } },
      options: [
        { key: "A", text: t`1946`, correct: true, value: "y1946" },
        { key: "B", text: t`1947`, correct: false, misconceptionId: "C01-M5", value: "y1947" },
        { key: "C", text: t`1949`, correct: false, misconceptionId: "C01-M6", value: "y1949" },
        { key: "D", text: t`1950`, correct: false, misconceptionId: "C01-M7", value: "y1950" },
      ],
      solution: {
        steps: [
          t`The Assembly first met on 9 December 1946.`,
          t`Four days later, on 13 December 1946, Nehru moved the Objectives Resolution; it was passed in January 1947.`,
          t`So it was moved in 1946.`,
        ],
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/indian-constitution-making-foundation-and-amendments/practice cfeb1647" },
      stem: t`Who was the constitutional adviser to the Constituent Assembly?`,
      verify: { kind: "value", inputs: {  }, params: { q: "adviser" } },
      options: [
        { key: "A", text: t`Rajendra Prasad`, correct: false, misconceptionId: "C01-M2", value: "prasad_a" },
        { key: "B", text: t`S. N. Mukherjee`, correct: false, misconceptionId: "C01-M4", value: "mukherjee_a" },
        { key: "C", text: t`B. N. Rau`, correct: true, value: "rau_a" },
        { key: "D", text: t`B. R. Ambedkar`, correct: false, misconceptionId: "C01-M1", value: "ambedkar_a" },
      ],
      solution: {
        steps: [
          t`Sir B. N. Rau was the constitutional adviser and prepared the first draft.`,
          t`Ambedkar chaired the Drafting Committee, Rajendra Prasad was the president, and S. N. Mukherjee was the chief draftsman.`,
        ],
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "authored" },
      stem: t`Arrange these events of the Constituent Assembly in the order they happened: (1) Nehru moves the Objectives Resolution; (2) the Drafting Committee is set up; (3) the Assembly adopts the national flag.`,
      verify: { kind: "value", inputs: {  }, params: { q: "order" } },
      options: [
        { key: "A", text: t`1, 3, 2`, correct: true, value: "order_132" },
        { key: "B", text: t`1, 2, 3`, correct: false, misconceptionId: "C01-M11", value: "order_123" },
        { key: "C", text: t`2, 1, 3`, correct: false, misconceptionId: "C01-M12", value: "order_213" },
        { key: "D", text: t`3, 2, 1`, correct: false, misconceptionId: "C01-M13", value: "order_321" },
      ],
      solution: {
        steps: [
          t`(1) The Objectives Resolution was moved on 13 December 1946.`,
          t`(3) The national flag was adopted on 22 July 1947.`,
          t`(2) The Drafting Committee was set up on 29 August 1947.`,
          t`So the order is 1, 3, 2.`,
        ],
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/indian-constitution-making-foundation-and-amendments/2025 Apr 0ee045bb" },
      stem: t`Which Act provided for a Supreme Court of Justice at Calcutta?`,
      verify: { kind: "value", inputs: {  }, params: { q: "court" } },
      options: [
        { key: "A", text: t`The Regulating Act of 1773`, correct: true, value: "regulating_1773" },
        { key: "B", text: t`Pitt's India Act of 1784`, correct: false, misconceptionId: "C01-M14", value: "pitt_1784" },
        { key: "C", text: t`The Charter Act of 1813`, correct: false, misconceptionId: "C01-M15", value: "charter_1813" },
        { key: "D", text: t`The Government of India Act, 1858`, correct: false, misconceptionId: "C01-M16", value: "goi_1858" },
      ],
      solution: {
        steps: [
          t`The Regulating Act of 1773 was Britain's Parliament's first step to control the East India Company's rule in India.`,
          t`It set up a Supreme Court at Calcutta, which opened in 1774.`,
        ],
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "authored" },
      stem: t`The Constitution of India as a whole came into force on`,
      verify: { kind: "value", inputs: {  }, params: { q: "force" } },
      options: [
        { key: "A", text: t`15 August 1947`, correct: false, misconceptionId: "C01-M9", value: "aug15_1947" },
        { key: "B", text: t`24 January 1950`, correct: false, misconceptionId: "C01-M10", value: "jan24_1950" },
        { key: "C", text: t`26 January 1950`, correct: true, value: "jan26_1950" },
        { key: "D", text: t`26 November 1949`, correct: false, misconceptionId: "C01-M8", value: "nov26_1949" },
      ],
      solution: {
        steps: [
          t`The Assembly adopted the Constitution on 26 November 1949; only some provisions, such as citizenship, took effect then.`,
          t`The Constitution as a whole came into force on 26 January 1950, Republic Day.`,
        ],
      },
    },
  ],
};
