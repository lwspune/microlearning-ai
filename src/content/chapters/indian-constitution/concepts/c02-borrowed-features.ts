import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`Article 21 says no one shall lose life or personal liberty “except according to procedure established by law”. The US Constitution speaks of “due process of law” instead. Where did India's phrase come from?`,
    reveal: t`From the Constitution of Japan. Under “due process”, American courts may ask whether a law itself is fair; India's framers chose the narrower Japanese phrase.`,
  },
  explanation: {
    intuition: [
      t`The framers did not start from nothing: they studied the constitutions of many countries.`,
      t`They took the ideas that suited India and changed them to fit Indian needs.`,
      t`The largest single source was a British law for India: the Government of India Act, 1935.`,
      t`Britain gave the system of government; the USA gave the Fundamental Rights and the courts' power over laws.`,
      t`Ireland gave the Directive Principles; the USSR gave the Fundamental Duties.`,
      t`Knowing where a feature came from helps you see how it works.`,
    ],
    figure: F.borrowedIdea,
    formal: [
      {
        title: "From Britain",
        figure: F.parliamentarySystem,
        points: [
          t`The **parliamentary system**: a nominal head of state, with real power in a Cabinet answerable to the legislature.`,
          t`The **rule of law**: no one is above the law, and all are equal before it.`,
          t`**Single citizenship**: one citizenship for the whole country, not a separate one for each state.`,
          t`The **law-making procedure**: a bill passes through readings and debate in Parliament before it becomes law.`,
          t`A **bicameral** Parliament, one with two Houses: here the Lok Sabha and the Rajya Sabha.`,
          t`The office of the **Speaker**, who presides over the lower House.`,
        ],
      },
      {
        title: "From the USA",
        figure: F.usaFeatures,
        points: [
          t`The **Fundamental Rights** of Part III follow the US Bill of Rights.`,
          t`**Judicial review**: courts can strike down a law that breaks the Constitution.`,
          t`An **independent judiciary**: judges who do not answer to the government.`,
          t`**Impeachment** of the President: removal by Parliament for violating the Constitution.`,
          t`A **Vice-President** who chairs the upper House, here the Rajya Sabha.`,
        ],
      },
      {
        title: "Ireland, Canada and Australia",
        figure: F.irelandCanadaAustralia,
        points: [
          t`Ireland: the **Directive Principles of State Policy** (Part IV), goals the State must follow in making laws.`,
          t`Ireland also gave the method of electing the President and the nomination of members to the Rajya Sabha.`,
          t`Canada: a **federation with a strong Centre**. A **federation** shares power between a central government and states.`,
          t`Canada also gave the **residuary powers** (over subjects no list names) to the Centre, not to the states.`,
          t`Australia: the idea of a **Concurrent List**, subjects on which both the Centre and the states can make laws.`,
          t`Australia also gave the **joint sitting** of the two Houses of Parliament.`,
        ],
      },
      {
        title: "USSR, France and others",
        figure: F.ussrFranceOthers,
        points: [
          t`The USSR: the **Fundamental Duties** of citizens, added by the 42nd Amendment (1976).`,
          t`India's Five-Year Plans, though not part of the Constitution, also followed the Soviet model.`,
          t`France: the idea of a **republic**, and the Preamble's ideals of liberty, equality and fraternity.`,
          t`Weimar Germany: the **suspension of Fundamental Rights** during an emergency.`,
          t`South Africa: the **procedure for amending** the Constitution and the election of Rajya Sabha members.`,
          t`Japan: “procedure established by law”, the phrase in Article 21.`,
        ],
      },
      {
        title: "The Government of India Act, 1935",
        figure: F.act1935Legacy,
        points: [
          t`Much of the Constitution's structure, and some of its wording, comes from this British Act.`,
          t`The **federal scheme**: law-making powers divided between the Centre and the provinces in lists.`,
          t`The office of **Governor** at the head of each province, now each state.`,
          t`The **emergency provisions**, which let the Centre take over more power in a crisis.`,
          t`The **public service commissions**, which select government officers.`,
        ],
      },
      {
        title: "Salient features",
        figure: F.salientFeatures,
        points: [
          t`It is a **written** constitution, the longest of any country's in the world.`,
          t`It is **partly rigid and partly flexible**: some parts change easily, others need much more.`,
          t`Some provisions change by a simple majority of Parliament; most need a special majority.`,
          t`A few, mainly on the federal scheme, also need the approval of half the state legislatures.`,
          t`It is **federal with a unitary bias**: power is shared, but the Centre is the stronger partner.`,
          t`The Constitution is the **supreme law**: courts can strike down a law that breaks it.`,
        ],
      },
      {
        title: "Who holds real power",
        figure: F.realPowerFormal,
        points: [
          t`Article 53 vests the executive power of the Union in the **President**.`,
          t`Article 74 provides a **Council of Ministers**, headed by the Prime Minister, to aid and advise the President.`,
          t`The President must act on that advice, after sending it back at most once for reconsideration.`,
          t`Article 75(3) makes the Council collectively responsible to the Lok Sabha.`,
          t`So the President is a **nominal head**; real executive power lies with the Council of Ministers.`,
        ],
      },
    ],
    worked: {
      figure: F.realPowerWorked,
      prompt: t`Which feature of the Constitution of India shows that real executive power lies with the Council of Ministers headed by the Prime Minister: federalism, universal adult franchise, a representative legislature, or parliamentary democracy?`,
      steps: [
        t`Formally, Article 53 vests executive power in the President.`,
        t`But the President acts on the advice of the Council of Ministers (Article 74), and the Council answers to the Lok Sabha (Article 75(3)).`,
        t`A nominal head acting on a Cabinet that answers to the legislature is the mark of parliamentary democracy.`,
        t`Federalism divides power between the Centre and the states; adult franchise and an elected legislature exist in presidential systems too.`,
      ],
      answer: t`Parliamentary democracy`,
    },
    visualSpec: t`A world map: tapping each country lights up the features India took from it.`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Takes the 1919 Act, which first split subjects between the Centre and the provinces, for the scheme the Constitution follows.",
      remediation: "The Government of India Act, 1919 separated central and provincial subjects and brought dyarchy to the provinces. The Constitution's lists follow the fuller federal scheme of the 1935 Act.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C02-M2",
      mistake: "Thinks the Indian Independence Act, 1947, the last British Act for India, set up the division of powers.",
      remediation: "The Indian Independence Act, 1947 divided British India into two dominions and handed over power. The division of powers between the Centre and the states follows the Government of India Act, 1935.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C02-M3",
      mistake: "Thinks India's government copies the USA's: its federal scheme and a President who holds real power.",
      remediation: "The USA has a presidential system and leaves the residuary powers with its states. India has Britain's parliamentary system, with the President a nominal head, and a strong-Centre federation built on the 1935 Act and Canada.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M4",
      mistake: "Thinks India took almost everything from Britain, the former ruler, including features Britain does not have.",
      remediation: "Britain gave the parliamentary system and the rule of law, but it has no single written constitution, no federation, and a Parliament whose laws courts cannot strike down. India's rights, directives and duties came from other countries, its federal scheme from the 1935 Act and Canada, and its Constitution is supreme.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M5",
      mistake: "Thinks the Fundamental Rights and the Directive Principles came from the same constitution.",
      remediation: "They came from two sources: the Fundamental Rights (Part III) from the US Bill of Rights, and the Directive Principles (Part IV) from Ireland's Constitution.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M6",
      mistake: "Swaps the sources of the Directive Principles and the Fundamental Duties (Ireland and the USSR).",
      remediation: "The Directive Principles came from Ireland's Constitution. The Fundamental Duties, added by the 42nd Amendment (1976), follow the Constitution of the USSR.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M7",
      mistake: "Thinks France, which gave the Preamble's liberty, equality and fraternity, also gave the Fundamental Rights.",
      remediation: "From France India took the idea of a republic and the Preamble's ideals of liberty, equality and fraternity. The Fundamental Rights and judicial review came from the USA.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M8",
      mistake: "Thinks the Fundamental Duties came from the USA along with the Fundamental Rights.",
      remediation: "The US Constitution has a Bill of Rights but no list of citizens' duties. India's Fundamental Duties follow the Constitution of the USSR.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M9",
      mistake: "Takes Australia, the source of the Concurrent List and the joint sitting, for the source of the strong Centre.",
      remediation: "From Australia India took the Concurrent List and the joint sitting of the two Houses. The federation with a strong Centre, and residuary powers with the Centre, follow Canada.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M10",
      mistake: "Thinks the Constitution is rigid: most or all amendments need the states' approval.",
      remediation: "Some provisions change by a simple majority of Parliament and most by a special majority; only a few, mainly on the federal scheme, also need half the state legislatures. So it is partly rigid and partly flexible.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/indian-constitution-making-foundation-and-amendments/practice 5cea6e7b" },
      stem: t`The distribution of powers between the Centre and the States in the Indian Constitution is based on the scheme provided in`,
      verify: { kind: "value", inputs: {  }, params: { q: "scheme" } },
      options: [
        { key: "A", text: t`The Government of India Act, 1935`, correct: true, value: "goi_1935" },
        { key: "B", text: t`The Government of India Act, 1919`, correct: false, misconceptionId: "C02-M1", value: "goi_1919" },
        { key: "C", text: t`The Indian Independence Act, 1947`, correct: false, misconceptionId: "C02-M2", value: "iia_1947" },
        { key: "D", text: t`The Constitution of the USA`, correct: false, misconceptionId: "C02-M3", value: "us_constitution_s" },
      ],
      solution: {
        steps: [
          t`The Government of India Act, 1935 divided law-making powers between the Centre and the provinces in three lists.`,
          t`The Constitution kept this scheme: the Union, State and Concurrent Lists.`,
          t`The 1919 Act had only separated central and provincial subjects; the 1947 Act transferred power.`,
        ],
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "authored" },
      stem: t`The Directive Principles of State Policy (Part IV), the goals the State must keep in mind when it makes laws, were borrowed from the Constitution of`,
      verify: { kind: "value", inputs: {  }, params: { q: "dpsp" } },
      options: [
        { key: "A", text: t`Britain`, correct: false, misconceptionId: "C02-M4", value: "britain_d" },
        { key: "B", text: t`the USA`, correct: false, misconceptionId: "C02-M5", value: "usa_d" },
        { key: "C", text: t`the USSR`, correct: false, misconceptionId: "C02-M6", value: "ussr_d" },
        { key: "D", text: t`Ireland`, correct: true, value: "ireland_d" },
      ],
      solution: {
        steps: [
          t`The Directive Principles are goals for the State that no court can enforce.`,
          t`India took them from the Constitution of Ireland.`,
          t`Britain has no single written constitution to hold them, and the USSR gave the Fundamental Duties instead.`,
        ],
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "authored" },
      stem: t`India's Fundamental Rights, together with the power of the courts to strike down laws that break them (**judicial review**), were borrowed from the Constitution of`,
      verify: { kind: "value", inputs: {  }, params: { q: "rights" } },
      options: [
        { key: "A", text: t`France`, correct: false, misconceptionId: "C02-M7", value: "france_r" },
        { key: "B", text: t`the USA`, correct: true, value: "usa_r" },
        { key: "C", text: t`Britain`, correct: false, misconceptionId: "C02-M4", value: "britain_r" },
        { key: "D", text: t`Ireland`, correct: false, misconceptionId: "C02-M5", value: "ireland_r" },
      ],
      solution: {
        steps: [
          t`The Fundamental Rights of Part III follow the US Bill of Rights.`,
          t`Judicial review, the courts' power to strike down laws, also came from the USA.`,
          t`Britain's courts cannot strike down Acts of its Parliament, so it could not be the source.`,
        ],
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "authored" },
      stem: t`The Fundamental Duties of citizens, added to the Constitution by the 42nd Amendment (1976), follow the Constitution of`,
      verify: { kind: "value", inputs: {  }, params: { q: "duties" } },
      options: [
        { key: "A", text: t`the USA`, correct: false, misconceptionId: "C02-M8", value: "usa_f" },
        { key: "B", text: t`the USSR`, correct: true, value: "ussr_f" },
        { key: "C", text: t`Britain`, correct: false, misconceptionId: "C02-M4", value: "britain_f" },
        { key: "D", text: t`Ireland`, correct: false, misconceptionId: "C02-M6", value: "ireland_f" },
      ],
      solution: {
        steps: [
          t`The 42nd Amendment (1976) added the Fundamental Duties as Part IVA.`,
          t`They follow the Constitution of the USSR, which listed duties of citizens.`,
          t`Ireland gave the Directive Principles, and the US Constitution lists rights but no duties.`,
        ],
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "authored" },
      stem: t`India is a federation with a strong Centre, and the **residuary powers** (over subjects that no list of law-making powers names) lie with the Centre. This idea was borrowed from the Constitution of`,
      verify: { kind: "value", inputs: {  }, params: { q: "federation" } },
      options: [
        { key: "A", text: t`Australia`, correct: false, misconceptionId: "C02-M9", value: "australia_c" },
        { key: "B", text: t`Canada`, correct: true, value: "canada_c" },
        { key: "C", text: t`the USA`, correct: false, misconceptionId: "C02-M3", value: "usa_c" },
        { key: "D", text: t`Britain`, correct: false, misconceptionId: "C02-M4", value: "britain_c" },
      ],
      solution: {
        steps: [
          t`Canada's Constitution set up a federation with a strong Centre and gave the residuary powers to it.`,
          t`India borrowed both ideas from Canada.`,
          t`The USA and Australia leave residuary powers with their states, and Britain is not a federation.`,
        ],
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following is a feature of the Constitution of India?`,
      verify: { kind: "value", inputs: {  }, params: { q: "feature" } },
      options: [
        { key: "A", text: t`It is partly rigid and partly flexible.`, correct: true, value: "rigid_flexible" },
        { key: "B", text: t`The President holds the real executive power.`, correct: false, misconceptionId: "C02-M3", value: "president_real" },
        { key: "C", text: t`Parliament is sovereign: courts cannot strike down its laws.`, correct: false, misconceptionId: "C02-M4", value: "parliament_sovereign" },
        { key: "D", text: t`Most amendments need the approval of half the state legislatures.`, correct: false, misconceptionId: "C02-M10", value: "wholly_rigid" },
      ],
      solution: {
        steps: [
          t`Some provisions change by a simple majority of Parliament, most by a special majority, and a few also need half the state legislatures.`,
          t`So the Constitution is partly rigid and partly flexible.`,
          t`The President is a nominal head, and courts can strike down laws that break the Constitution.`,
        ],
      },
    },
  ],
};
