import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`Fourteen of the fifteen members of the UN Security Council vote yes on a resolution about a war. Only one member votes no. Can the resolution still fail?`,
    reveal: t`Yes, if that one no comes from a permanent member: its veto blocks any substantive decision. A no from a non-permanent member would not stop it.`,
  },
  explanation: {
    intuition: [
      t`The **United Nations** (UN) is an organisation of the world's states, set up in 1945 to keep peace and build cooperation.`,
      t`Every member state sits in the **General Assembly**, where each state has one vote.`,
      t`The **Security Council** is a smaller body of 15 members that acts on threats to peace.`,
      t`Five of its members are permanent, and each of them can block the Council's main decisions with a **veto**.`,
      t`Separate **specialised agencies** deal with health, food, labour, shipping and money, each from its own headquarters.`,
      t`So the UN is based in New York, but its family of bodies is spread across many cities.`,
    ],
    figure: F.unFamily,
    formal: [
      {
        title: "How the UN began",
        figure: F.unBegins,
        points: [
          t`The **League of Nations**, set up after the First World War, came before the UN; it failed to prevent the Second World War.`,
          t`The **UN Charter**, the treaty that founds the UN, was signed at San Francisco on 26 June 1945.`,
          t`It came into force on 24 October 1945; that date is kept every year as **UN Day**.`,
          t`India signed the Charter in 1945 as a founding member, two years before its independence.`,
          t`The UN's headquarters is in New York; it also has main offices in Geneva, Vienna and Nairobi.`,
          t`It has six official languages: Arabic, Chinese, English, French, Russian and Spanish.`,
        ],
      },
      {
        title: "The six principal organs",
        figure: F.sixOrgans,
        points: [
          t`A **principal organ** is one of the six main bodies that the Charter sets up.`,
          t`The **General Assembly**: all the member states, with one vote each.`,
          t`The **Security Council**: 15 members, with the main responsibility for international peace and security.`,
          t`The **Economic and Social Council** (ECOSOC): coordinates the UN's economic and social work.`,
          t`The **Trusteeship Council** oversaw trust territories; it suspended its work in 1994, after Palau, the last one, became independent.`,
          t`The **International Court of Justice** and the **Secretariat** complete the six.`,
        ],
      },
      {
        title: "The General Assembly",
        figure: F.gaVoting,
        points: [
          t`Every member state has one vote in it, however large or small the state is.`,
          t`**Important questions**, such as peace and security, new members and the budget, need a two-thirds majority of those present and voting.`,
          t`Other questions need a simple majority of those present and voting.`,
          t`It elects the non-permanent members of the Security Council.`,
          t`It appoints the Secretary-General on the Security Council's recommendation.`,
        ],
      },
      {
        title: "The Security Council",
        figure: F.securityCouncilSeats,
        points: [
          t`It has five **permanent members** (the **P5**): China, France, Russia, the United Kingdom and the United States.`,
          t`It has ten **non-permanent members**, elected by the General Assembly for two-year terms.`,
          t`Five of them are elected each year, so only half the elected seats change at a time.`,
          t`A member whose term ends cannot be re-elected straight away.`,
          t`At first the Council had six non-permanent members; a Charter amendment, in force from 1965, raised the number to ten.`,
        ],
      },
      {
        title: "Voting and the veto",
        figure: F.vetoRules,
        points: [
          t`A **procedural** decision, about how the Council runs its meetings, needs any nine yes votes of the 15.`,
          t`A **substantive** decision (any other decision) needs nine yes votes, with no permanent member voting no.`,
          t`A **veto** is a permanent member's no vote: on its own it blocks a substantive decision.`,
          t`By practice since 1946, upheld by the ICJ in 1971, a permanent member that abstains does not veto the decision.`,
          t`A non-permanent member has no veto: its no is one vote among fifteen.`,
          t`The League's Council had generally needed every member to agree; the UN Charter dropped that rule.`,
        ],
      },
      {
        title: "The Court and the Secretariat",
        figure: F.courtSecretariat,
        points: [
          t`The **International Court of Justice** (ICJ) settles legal disputes between states.`,
          t`It sits at The Hague in the Netherlands, the only principal organ based outside New York.`,
          t`Its 15 judges serve nine-year terms.`,
          t`The General Assembly and the Security Council, voting separately, elect the judges.`,
          t`The **Secretariat** is the UN's staff, headed by the **Secretary-General**.`,
          t`The Security Council recommends a Secretary-General, and the General Assembly makes the appointment.`,
        ],
      },
      {
        title: "Specialised agencies",
        figure: F.agencyCities,
        points: [
          t`A **specialised agency** is a separate world body, with its own members and budget, linked to the UN by an agreement.`,
          t`The International Labour Organization (ILO), set up in 1919, is older than the UN; it is in Geneva.`,
          t`The World Health Organization (WHO) is in Geneva too; UNESCO (education, science and culture) is in Paris.`,
          t`The Food and Agriculture Organization (FAO) is in Rome; the International Maritime Organization (IMO), for shipping, is in London.`,
          t`The International Civil Aviation Organization (ICAO) is in Montreal.`,
          t`The International Monetary Fund (IMF) and the World Bank are in Washington, D.C.`,
        ],
      },
      {
        title: "Other bodies and reform",
        figure: F.otherBodies,
        points: [
          t`UNICEF, the UN's fund for children, is not a specialised agency; it is based in New York.`,
          t`The UN Environment Programme (UNEP) is based in Nairobi.`,
          t`The International Atomic Energy Agency (IAEA), in Vienna, works with the UN under its own agreement.`,
          t`The World Trade Organization (WTO), set up in 1995 and based in Geneva, is not a UN specialised agency.`,
          t`The **G4**, India, Brazil, Germany and Japan, back each other's bids for permanent Security Council seats; no new seat has been agreed.`,
        ],
      },
    ],
    worked: {
      prompt: t`On a substantive resolution in the Security Council, 11 members vote yes and 2 non-permanent members vote no. China and France abstain. Is the resolution adopted? What if France had voted no instead?`,
      steps: [
        t`A substantive decision needs at least nine yes votes; here there are 11.`,
        t`The two no votes come from non-permanent members, which have no veto.`,
        t`By long practice, the abstentions of China and France are not vetoes.`,
        t`So the resolution is adopted. A no from France, a permanent member, would have been a veto.`,
      ],
      answer: t`It is adopted. Had France voted no, its veto would have blocked it.`,
      figure: F.vetoWorked,
    },
    visualSpec: t`A world map with a pin at each UN body's headquarters; tapping a pin shows the body, what it does, and whether it is a principal organ, an agency or a fund.`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Thinks every Security Council member can block a decision, as if the Council needed everyone to agree, like the League's.",
      remediation: "Only the five permanent members have a veto. A substantive decision needs nine of the fifteen votes, with no permanent member voting no.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M2",
      mistake: "Thinks all ten non-permanent seats are filled together at one election every two years.",
      remediation: "Each non-permanent member serves two years, but five are elected each year, so only half the seats change at a time.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M3",
      mistake: "Thinks a permanent member's abstention counts as a veto, so all five must vote yes.",
      remediation: "By long practice, an abstaining permanent member does not veto. Only a no vote from a permanent member blocks a substantive decision.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M4",
      mistake: "Carries the General Assembly's two-thirds rule over to the Security Council.",
      remediation: "Two-thirds is the General Assembly's rule for important questions. The Security Council needs nine of its fifteen votes.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M5",
      mistake: "Thinks UN bodies all sit at the UN's headquarters in New York.",
      remediation: "New York is the UN's headquarters, but the ICJ sits at The Hague and each specialised agency has its own headquarters, such as the IMO in London and the FAO in Rome.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M6",
      mistake: "Thinks UN bodies sit in Geneva, where the League of Nations sat and the UN has its main European office.",
      remediation: "Geneva hosts the WHO and the ILO, but the UN's headquarters is in New York, the IMO is in London and UNESCO is in Paris.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M7",
      mistake: "Swaps the two transport agencies: the IMO (shipping) and the ICAO (civil aviation).",
      remediation: "The IMO, for shipping, is in London. The ICAO, for civil aviation, is in Montreal.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M8",
      mistake: "Thinks the WTO is a UN specialised agency because it is a world body.",
      remediation: "The WTO, set up in 1995, is outside the UN system of specialised agencies, though it works with the UN.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M9",
      mistake: "Thinks the Trusteeship Council is still at work.",
      remediation: "The Trusteeship Council suspended its work in 1994, after Palau, the last trust territory, became independent.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M10",
      mistake: "Thinks the Security Council appoints the Secretary-General by itself.",
      remediation: "The Security Council only recommends a candidate. The General Assembly appoints the Secretary-General.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/world-polity-democracy-and-international-relations/2023 Sep 06468a83" },
      stem: t`Which one of the following statements about the UN Security Council is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "sc_members" } },
      options: [
        { key: "A", text: t`The General Assembly elects its non-permanent members.`, correct: true, value: "ga_elects" },
        { key: "B", text: t`Any one of its fifteen members can block a substantive decision.`, correct: false, misconceptionId: "C02-M1", value: "any_member_blocks" },
        { key: "C", text: t`All its elected seats fall vacant at once, every two years.`, correct: false, misconceptionId: "C02-M2", value: "all_seats_together" },
        { key: "D", text: t`It appoints the UN Secretary-General on its own.`, correct: false, misconceptionId: "C02-M10", value: "sc_appoints_sg" },
      ],
      solution: {
        steps: [
          t`The General Assembly elects the ten non-permanent members, five each year, for two-year terms.`,
          t`So the elected seats do not all fall vacant at once.`,
          t`Only the five permanent members have a veto, and the General Assembly appoints the Secretary-General on the Council's recommendation.`,
        ],
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "authored" },
      stem: t`Under the Security Council's settled practice, a substantive (non-procedural) decision needs`,
      verify: { kind: "value", inputs: {  }, params: { q: "sc_vote" } },
      options: [
        { key: "A", text: t`a yes from all fifteen members`, correct: false, misconceptionId: "C02-M1", value: "all_fifteen_yes" },
        { key: "B", text: t`a yes from all five permanent members and from four others`, correct: false, misconceptionId: "C02-M3", value: "all_p5_yes" },
        { key: "C", text: t`ten or more yes votes, a two-thirds majority of the fifteen`, correct: false, misconceptionId: "C02-M4", value: "two_thirds" },
        { key: "D", text: t`nine or more yes votes, with no permanent member voting no`, correct: true, value: "nine_no_p5_no" },
      ],
      solution: {
        steps: [
          t`A substantive decision needs nine of the fifteen votes.`,
          t`It also needs no permanent member to vote no; by practice since 1946, upheld by the ICJ in 1971, an abstention is not a veto.`,
          t`Two-thirds is the General Assembly's rule, and unanimity was the League's.`,
        ],
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/world-polity-democracy-and-international-relations/practice a460cc31" },
      stem: t`The International Maritime Organization (IMO), the UN agency for the safety of shipping, has its headquarters in`,
      verify: { kind: "value", inputs: {  }, params: { q: "imo_hq" } },
      options: [
        { key: "A", text: t`Montreal`, correct: false, misconceptionId: "C02-M7", value: "montreal" },
        { key: "B", text: t`London`, correct: true, value: "london" },
        { key: "C", text: t`New York`, correct: false, misconceptionId: "C02-M5", value: "new_york" },
        { key: "D", text: t`Geneva`, correct: false, misconceptionId: "C02-M6", value: "geneva" },
      ],
      solution: {
        steps: [
          t`The IMO, the UN agency for shipping, has its headquarters in London.`,
          t`Montreal hosts the ICAO, for civil aviation; Geneva and New York host other UN bodies.`,
        ],
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/indian-economy/practice 451f9eb0" },
      stem: t`Which one of the following pairs of a UN specialised agency and its headquarters is correctly matched?`,
      verify: { kind: "value", inputs: {  }, params: { q: "hq_pair" } },
      options: [
        { key: "A", text: t`ICAO : London`, correct: false, misconceptionId: "C02-M7", value: "icao_london" },
        { key: "B", text: t`IMF : Washington, D.C.`, correct: true, value: "imf_washington" },
        { key: "C", text: t`FAO : New York`, correct: false, misconceptionId: "C02-M5", value: "fao_new_york" },
        { key: "D", text: t`UNESCO : Geneva`, correct: false, misconceptionId: "C02-M6", value: "unesco_geneva" },
      ],
      solution: {
        steps: [
          t`The IMF, like the World Bank, has its headquarters in Washington, D.C.`,
          t`The FAO is in Rome, UNESCO is in Paris and the ICAO is in Montreal.`,
        ],
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about the UN's organs and agencies is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "un_bodies" } },
      options: [
        { key: "A", text: t`The Security Council alone appoints the Secretary-General.`, correct: false, misconceptionId: "C02-M10", value: "sc_alone_sg" },
        { key: "B", text: t`The ILO, set up in 1919, is older than the UN itself.`, correct: true, value: "ilo_older" },
        { key: "C", text: t`The WTO, set up in 1995, is a UN specialised agency.`, correct: false, misconceptionId: "C02-M8", value: "wto_agency" },
        { key: "D", text: t`The Trusteeship Council still oversees trust territories.`, correct: false, misconceptionId: "C02-M9", value: "trusteeship_active" },
      ],
      solution: {
        steps: [
          t`The ILO was set up in 1919, so it is older than the UN of 1945.`,
          t`The WTO is not a UN specialised agency, and the Trusteeship Council suspended its work in 1994.`,
          t`The General Assembly appoints the Secretary-General on the Security Council's recommendation.`,
        ],
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about where UN bodies are based is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "un_seats" } },
      options: [
        { key: "A", text: t`UNICEF, the UN's fund for children, is based in New York.`, correct: true, value: "unicef_new_york" },
        { key: "B", text: t`The International Court of Justice sits in New York.`, correct: false, misconceptionId: "C02-M5", value: "icj_new_york" },
        { key: "C", text: t`The UN's headquarters is at Geneva, the League's old seat.`, correct: false, misconceptionId: "C02-M6", value: "un_hq_geneva" },
        { key: "D", text: t`The IMO, the UN's shipping agency, is based in Montreal.`, correct: false, misconceptionId: "C02-M7", value: "imo_montreal" },
      ],
      solution: {
        steps: [
          t`UNICEF, a UN fund rather than a specialised agency, is based in New York.`,
          t`The ICJ sits at The Hague, and the UN's own headquarters is in New York, not Geneva.`,
          t`The IMO is in London; Montreal hosts the ICAO.`,
        ],
      },
    },
  ],
};
