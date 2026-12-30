import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c05: Concept = {
  id: "C05",
  status: "approved",
  hook: {
    prompt: t`A delivery app finds your door, picks the quickest road and tells you the minute. Which school subject is hidden inside it?`,
    reveal: t`Geography. The app uses GPS to find places, and GIS to handle maps and roads.`,
  },
  explanation: {
    intuition: [
      t`Maps were once drawn by hand on paper.`,
      t`Now they are made and studied on computers, with **GIS** and **GPS**.`,
      t`These skills open many careers.`,
    ],
    formal: [
      {
        title: "GIS: layers of maps",
        points: [
          t`A **Geographic Information System (GIS)** stores each kind of data as a layer.`,
          t`Laid over one place, the layers answer questions that no single map can.`,
        ],
        figure: F.gisLayers,
      },
      {
        title: "GPS: where am I?",
        points: [
          t`The **Global Positioning System (GPS)** uses signals from satellites. A receiver needs at least four to fix its place.`,
          t`It gives the latitude and longitude of the receiver.`,
        ],
        figure: F.gps,
      },
      {
        title: "Models that forecast",
        points: [
          t`Data of past years is put into a computer model.`,
          t`It can forecast weather, sea level, soil erosion, population or the growth of cities.`,
        ],
        figure: F.models,
      },
      {
        title: "Careers",
        points: [
          t`Cartographer: makes maps.`,
          t`Climatologist: studies climate change.`,
          t`Urban planner: plans towns.`,
          t`Census officer or demographer: studies population.`,
          t`Tour operator, surveyor, teacher, writer: many more.`,
        ],
        figure: F.careers,
      },
      {
        title: "Geography for the future",
        points: [
          t`People use resources faster and faster.`,
          t`Geography helps to use them with care: **sustainable development**.`,
        ],
        figure: F.sustainable,
      },
    ],
    worked: {
      prompt: t`A town wants one new bus stop. How can GIS help to choose the place?`,
      steps: [
        t`Put in a layer of homes: where do people live?`,
        t`Add a layer of roads: where can a bus stop?`,
        t`Add a layer of schools and offices: where do people go?`,
        t`Pick the spot where all the layers fit best.`,
      ],
      answer: t`Lay the maps over each other and pick the best place.`,
      figure: F.busWorked,
    },
    figure: F.trendsIdea,
    visualSpec: t`From paper map to GIS; sheets of map laid over one place; three satellites and a phone; from data to forecast; a table of careers`,
  },
  misconceptions: [
    {
      id: "C05-M1",
      mistake: "Swaps GIS and GPS.",
      remediation: "GPS finds a position. GIS stores and studies maps in layers.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M2",
      mistake: "Thinks a geographer can only become a teacher.",
      remediation: "Map making, planning, climate work, census, tourism and disaster management also need geography.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M3",
      mistake: "Thinks computers have made geography useless.",
      remediation: "Computers are tools. Someone must still ask where and why, and judge the result.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M4",
      mistake: "Thinks a model's forecast is certain.",
      remediation: "A model gives the likely result from its data. Poor data gives a poor forecast.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C05-Q1",
      source: { kind: "authored" },
      stem: t`Which tool gives the latitude and longitude of the place where you stand?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`None, since computers took over`, correct: false, misconceptionId: "C05-M3", value: "none_since_computers" },
        { key: "B", text: t`GPS`, correct: true, value: "gps_answer_3" },
        { key: "C", text: t`GIS`, correct: false, misconceptionId: "C05-M1", value: "gis_answer_3" },
        { key: "D", text: t`A model that is always right`, correct: false, misconceptionId: "C05-M4", value: "model_always_right" },
      ],
      solution: {
        steps: [
          t`GPS means Global Positioning System.`,
          t`The receiver uses satellite signals to fix its position.`,
          t`GIS stores and studies map data.`,
        ],
        figure: whole(F.gps),
      },
    },
    {
      id: "C05-Q2",
      source: { kind: "authored" },
      stem: t`What does a GIS do?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`It sends signals from space to find a phone`, correct: false, misconceptionId: "C05-M1", value: "sends_signals_space" },
        { key: "B", text: t`It removes the need for anyone to study maps`, correct: false, misconceptionId: "C05-M3", value: "removes_need_anyone" },
        { key: "C", text: t`It shows exactly what will happen next year`, correct: false, misconceptionId: "C05-M4", value: "shows_exactly_what" },
        { key: "D", text: t`It stores and compares layers of map data`, correct: true, value: "stores_compares_layers" },
      ],
      solution: {
        steps: [
          t`GIS means Geographic Information System.`,
          t`Roads, rivers, soil and people can each be a layer.`,
          t`Placed together, they show how things are related.`,
        ],
        figure: whole(F.gisLayers),
      },
    },
    {
      id: "C05-Q3",
      source: { kind: "authored" },
      stem: t`Which career uses cartography and GIS most directly?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`Map maker`, correct: true, value: "map_maker_3" },
        { key: "B", text: t`Teacher, as there is no other career`, correct: false, misconceptionId: "C05-M2", value: "teacher_there_no" },
        { key: "C", text: t`Satellite, used to find a position`, correct: false, misconceptionId: "C05-M1", value: "satellite_used_find" },
        { key: "D", text: t`None, as computers draw all maps`, correct: false, misconceptionId: "C05-M3", value: "none_computers_draw" },
      ],
      solution: {
        steps: [
          t`Cartography is the making of maps.`,
          t`Today it is done mostly with GIS software.`,
          t`A person trained in it is a cartographer.`,
        ],
        figure: whole(F.careers),
      },
    },
    {
      id: "C05-Q4",
      source: { kind: "authored" },
      stem: t`A model forecasts that a city will double in thirty years. How should planners treat this?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`As useless, since a computer produced it`, correct: false, misconceptionId: "C05-M3", value: "useless_since_computer" },
        { key: "B", text: t`As a matter for geography teachers alone`, correct: false, misconceptionId: "C05-M2", value: "matter_geography_teachers" },
        { key: "C", text: t`As a likely result that depends on its data`, correct: true, value: "likely_result_depends" },
        { key: "D", text: t`As a fact that cannot turn out otherwise`, correct: false, misconceptionId: "C05-M4", value: "fact_cannot_turn" },
      ],
      solution: {
        steps: [
          t`A model works from past data and assumptions.`,
          t`If these change, the growth may differ.`,
          t`So it is a guide for planning, not a certainty.`,
        ],
        figure: whole(F.models),
      },
    },
    {
      id: "C05-Q5",
      source: { kind: "authored" },
      stem: t`Officials must find homes that lie on low land, near a river and far from a road. What is the best tool?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`GIS, by laying three map layers together`, correct: true, value: "gis_laying_three" },
        { key: "B", text: t`GPS, by finding their own position`, correct: false, misconceptionId: "C05-M1", value: "gps_finding_own" },
        { key: "C", text: t`None, as a computer cannot help here`, correct: false, misconceptionId: "C05-M3", value: "none_computer_cannot" },
        { key: "D", text: t`A model that knows the next flood date`, correct: false, misconceptionId: "C05-M4", value: "model_knows_next" },
      ],
      solution: {
        steps: [
          t`Three conditions must be true of the same place.`,
          t`Each condition is a map layer.`,
          t`GIS picks out the places where all three meet.`,
        ],
        figure: whole(F.gisLayers),
      },
    },
    {
      id: "C05-Q6",
      source: { kind: "authored" },
      stem: t`Besides teaching, where can a student of geography work?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`In town planning, census, tourism and disaster work`, correct: true, value: "town_planning_census" },
        { key: "B", text: t`Nowhere else, as geography is only a school subject`, correct: false, misconceptionId: "C05-M2", value: "nowhere_else_geography" },
        { key: "C", text: t`Nowhere else, as machines now do all such work`, correct: false, misconceptionId: "C05-M3", value: "nowhere_else_machines" },
        { key: "D", text: t`In making GPS satellites that store map layers`, correct: false, misconceptionId: "C05-M1", value: "making_gps_satellites" },
      ],
      solution: {
        steps: [
          t`Many jobs need a knowledge of places, people and maps.`,
          t`Planning, census, tourism and disaster management are among them.`,
          t`So geography opens many careers.`,
        ],
        figure: whole(F.careers),
      },
    },
  ],
};
