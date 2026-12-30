import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`Your village lies in one district. Your milk goes to a dairy in the next district, and your mobile signal comes from a tower in a third. Which region are you in?`,
    reveal: t`In several at once. The district is a formal region; the dairy's and the tower's areas are functional regions, and they cross district lines.`,
  },
  explanation: {
    intuition: [
      t`A **formal** region has one or more features in common all through it.`,
      t`A **functional** region is tied to a centre by a service or a link.`,
    ],
    formal: [
      {
        title: "They overlap",
        points: [
          t`Black lines bound formal regions. Red dashed lines bound functional ones.`,
          t`The area served by a TV tower or a dairy crosses the formal boundaries.`,
        ],
        figure: F.formalBook,
      },
      {
        title: "Centres and the areas they serve",
        points: [
          t`Each centre has a region where its service reaches.`,
        ],
        figure: F.functionalExamples,
      },
      {
        title: "The Pune Metropolitan Region",
        points: [
          t`The city is the core, with villages and towns around it.`,
          t`The villages send in milk, vegetables and flowers.`,
          t`The city pays for them and gives jobs. These links make one functional region.`,
        ],
        figure: F.pmr,
      },
      {
        title: "Telling the two apart",
        points: [
          t`Formal: what is **alike** here?`,
          t`Functional: how far does the service **reach**?`,
          t`A formal region has a fairly fixed edge. A functional one grows or shrinks with its service.`,
        ],
        figure: F.compareRegions,
      },
    ],
    worked: {
      prompt: t`Formal or functional? Kolhapur district; the black cotton soil region; the area served by Mumbai's local trains; a Wi-Fi hotspot.`,
      steps: [
        t`Kolhapur district has one administration: formal.`,
        t`The soil region has the same soil all through: formal.`,
        t`The trains tie the area to Mumbai: functional.`,
        t`The signal ties the spot to a router: functional.`,
      ],
      answer: t`First two formal, last two functional.`,
      figure: F.sortRegions,
    },
    figure: F.twoKinds,
    visualSpec: t`Two sketches side by side; the book's figure; Pune and its villages; centres and what they serve; a table`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Swaps formal and functional regions.",
      remediation: "Formal: alike all through. Functional: tied to a centre by a service.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C02-M2",
      mistake: "Thinks a functional region must stop at a district or State boundary.",
      remediation: "A service spreads as far as it is useful, across any formal boundary.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M3",
      mistake: "Thinks the edge of a functional region never changes.",
      remediation: "A new tower or a new bus route changes the area served.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M4",
      mistake: "Thinks a place can belong to only one region.",
      remediation: "One village lies in a district, a dairy's area and a signal area at the same time.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "authored" },
      stem: t`The area that receives the signal of a TV tower is`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`a functional region`, correct: true, value: "functional_region_3" },
        { key: "B", text: t`a formal region`, correct: false, misconceptionId: "C02-M1", value: "formal_region_3" },
        { key: "C", text: t`a region whose edge can never change`, correct: false, misconceptionId: "C02-M3", value: "region_whose_edge" },
        { key: "D", text: t`a region that ends at the district border`, correct: false, misconceptionId: "C02-M2", value: "region_ends_district" },
      ],
      solution: {
        steps: [
          t`The tower is the centre and the signal is the link.`,
          t`The land inside may be of many kinds.`,
          t`So the area is a functional region.`,
        ],
        figure: whole(F.twoKinds),
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "authored" },
      stem: t`Why is the Pune Metropolitan Region called a functional region?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`Its land, soil and crops are alike all through`, correct: false, misconceptionId: "C02-M1", value: "land_soil_crops" },
        { key: "B", text: t`It ends exactly where Pune district ends`, correct: false, misconceptionId: "C02-M2", value: "ends_exactly_where" },
        { key: "C", text: t`Its villages belong to no other region`, correct: false, misconceptionId: "C02-M4", value: "villages_belong_no" },
        { key: "D", text: t`City and villages are linked by goods and jobs`, correct: true, value: "city_villages_linked" },
      ],
      solution: {
        steps: [
          t`The region has hills, plains, villages and towns, so it is not alike all through.`,
          t`Vegetables and milk flow in; money and jobs flow out.`,
          t`These links make it one functional unit.`,
        ],
        figure: whole(F.pmr),
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "authored" },
      stem: t`Which of these is a formal region?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`The part of a district reached by one bus depot`, correct: false, misconceptionId: "C02-M2", value: "part_district_reached" },
        { key: "B", text: t`The rice-producing area of Konkan`, correct: true, value: "rice_producing_area" },
        { key: "C", text: t`The area where a pizza shop delivers`, correct: false, misconceptionId: "C02-M1", value: "area_where_pizza" },
        { key: "D", text: t`The villages that send milk to one dairy`, correct: false, misconceptionId: "C02-M4", value: "villages_send_milk" },
      ],
      solution: {
        steps: [
          t`The same crop is grown all through the area.`,
          t`One shared feature makes it a formal region.`,
          t`The other three are areas served by a centre.`,
        ],
        figure: whole(F.compareRegions),
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "authored" },
      stem: t`A milk centre collects from villages in two districts. What does this show?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`The two districts now form one formal region`, correct: false, misconceptionId: "C02-M1", value: "two_districts_now" },
        { key: "B", text: t`A functional region can cross formal boundaries`, correct: true, value: "functional_region_can" },
        { key: "C", text: t`The centre must be shifted, as regions end at borders`, correct: false, misconceptionId: "C02-M2", value: "centre_must_shifted" },
        { key: "D", text: t`Those villages have left their own district`, correct: false, misconceptionId: "C02-M4", value: "those_villages_have" },
      ],
      solution: {
        steps: [
          t`The milk centre serves whoever is near enough.`,
          t`District borders do not stop the milk van.`,
          t`So functional regions overlap formal ones.`,
        ],
        figure: whole(F.formalBook),
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "authored" },
      stem: t`A bus company adds twenty new villages to its routes. What happens to its functional region?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`It stops at the taluka border`, correct: false, misconceptionId: "C02-M2", value: "stops_taluka_border" },
        { key: "B", text: t`It grows`, correct: true, value: "grows_answer_3" },
        { key: "C", text: t`Nothing, as the edge of a region is fixed`, correct: false, misconceptionId: "C02-M3", value: "nothing_edge_region" },
        { key: "D", text: t`It turns into a formal region`, correct: false, misconceptionId: "C02-M1", value: "turns_into_formal" },
      ],
      solution: {
        steps: [
          t`The region is the area the buses serve.`,
          t`New routes mean more area served.`,
          t`So the edge moves outward.`,
        ],
        figure: whole(F.functionalExamples),
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "authored" },
      stem: t`A village can be in Haveli taluka, in a TV signal area and in a dairy's area. Is this possible?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`Yes: a place can lie in many regions at once`, correct: true, value: "yes_place_can" },
        { key: "B", text: t`No: a place can lie in only one region`, correct: false, misconceptionId: "C02-M4", value: "no_place_can" },
        { key: "C", text: t`Only if all three have the same boundary`, correct: false, misconceptionId: "C02-M2", value: "only_if_all" },
        { key: "D", text: t`Yes, as all three are formal regions`, correct: false, misconceptionId: "C02-M1", value: "yes_all_three" },
      ],
      solution: {
        steps: [
          t`The taluka is a formal region.`,
          t`The signal area and the dairy's area are functional regions.`,
          t`Regions of different kinds overlap.`,
        ],
        figure: whole(F.formalBook),
      },
    },
  ],
};
