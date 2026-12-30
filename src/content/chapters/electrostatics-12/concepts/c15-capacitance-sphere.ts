import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c15: Concept = {
  id: "C15",
  status: "approved",
  hook: {
    prompt: t`The Earth is a conducting ball almost 13,000 km across. As a store of charge, how many farads is it?`,
    reveal: t`Less than a thousandth of one farad: about $711\ \mu\mathrm{F}$. A farad is a huge unit.`,
  },
  explanation: {
    intuition: [
      t`A single conductor can store charge too, with no second plate.`,
      t`Its potential $V$ rises in proportion to its charge $Q$.`,
      t`So its **capacitance** is $C = \dfrac{Q}{V}$, the charge that raises its potential by $1\ \mathrm{V}$.`,
      t`On a bigger sphere the same charge gives a lower potential, so a bigger sphere holds more.`,
    ],
    figure: F.loneSphereIdea,
    formal: [
      {
        title: "An isolated sphere",
        figure: F.loneSphere,
        points: [
          t`A sphere of radius $R$ with charge $Q$ has the potential $V = \dfrac{Q}{4\pi\varepsilon_0R}$.`,
          t`So $C = \dfrac{Q}{V}$ $= 4\pi\varepsilon_0R$.`,
          t`In numbers, $C = \dfrac{R}{9 \times 10^9}$ farad, with $R$ in metres.`,
          t`$C$ depends on the size of the sphere and the medium round it, not on $Q$.`,
        ],
      },
      {
        title: "Raising the capacitance",
        figure: F.raiseC,
        points: [
          t`Make the conductor bigger: $C$ grows with $R$.`,
          t`Put it in a dielectric: $C$ becomes $k$ times as large.`,
          t`Bring an earthed conductor near it. The opposite charge drawn there lowers $V$, so $C = \dfrac{Q}{V}$ rises.`,
          t`This is the idea behind the two plates of a capacitor.`,
        ],
      },
      {
        title: "Two concentric shells",
        figure: F.shellPair,
        points: [
          t`Everywhere inside a charged shell, the potential is the same as on its surface.`,
          t`So shells of radii $r$ and $R$ give $V = \dfrac{1}{4\pi\varepsilon_0}\left(\dfrac{q_1}{r} + \dfrac{q_2}{R}\right)$ at the common centre.`,
          t`With equal charge per area $\sigma$, $q_1 = 4\pi r^2\sigma$ and $q_2 = 4\pi R^2\sigma$.`,
          t`Then $V = \dfrac{\sigma}{\varepsilon_0}(r + R)$.`,
        ],
      },
      {
        title: "Joining two conductors",
        figure: F.joinPair,
        points: [
          t`Joined by a wire, two conductors share charge until their potentials are equal.`,
          t`No charge is lost, so $V = \dfrac{C_1V_1 + C_2V_2}{C_1 + C_2}$.`,
          t`Spheres end with charges in the ratio of their radii: $\dfrac{q_1}{q_2} = \dfrac{R_1}{R_2}$.`,
          t`Energy is lost as heat: $\dfrac{C_1C_2}{2(C_1 + C_2)}$ $\times\,(V_1 - V_2)^2$.`,
        ],
      },
    ],
    worked: {
      figure: F.earthWorked,
      prompt: t`Take the Earth as a conducting sphere of diameter $12800\ \mathrm{km}$. Find its capacitance.`,
      steps: [
        t`$R$ is half the diameter: $6400\ \mathrm{km}$ $= 6.4 \times 10^6\ \mathrm{m}$.`,
        t`$C = 4\pi\varepsilon_0R$ $= \dfrac{6.4 \times 10^6}{9 \times 10^9}$`,
        t`$C = 7.11 \times 10^{-4}\ \mathrm{F}$`,
      ],
      answer: t`About $711\ \mu\mathrm{F}$`,
    },
    visualSpec: t`Grow a charged sphere and watch its potential fall and its capacitance rise; then join it to another sphere and see the charge flow.`,
  },
  misconceptions: [
    {
      id: "C15-M1",
      mistake: "Uses the diameter in place of the radius.",
      remediation: t`$C = 4\pi\varepsilon_0R$ takes the radius, $0.18\ \mathrm{m}$.`,
      fallback: { kind: "none" },
    },
    {
      id: "C15-M2",
      mistake: "Leaves the radius in centimetres.",
      remediation: t`Change it first: $18\ \mathrm{cm} = 0.18\ \mathrm{m}$.`,
      fallback: { kind: "none" },
    },
    {
      id: "C15-M3",
      mistake: "Takes the capacitance as proportional to the square of the radius.",
      remediation: t`The potential goes as $\dfrac{1}{R}$, so $C$ goes as $R$, not $R^2$.`,
      fallback: { kind: "concept", id: "C05" },
    },
    {
      id: "C15-M4",
      mistake: t`Drops the 4 of $4\pi\varepsilon_0R$.`,
      remediation: t`The sphere has $C = 4\pi\varepsilon_0R$, so $d = \dfrac{r^2}{4R}$.`,
      fallback: { kind: "none" },
    },
    {
      id: "C15-M5",
      mistake: t`Takes the sphere's capacitance as $2\pi\varepsilon_0R$.`,
      remediation: t`A sphere's potential is $\dfrac{Q}{4\pi\varepsilon_0R}$, so $C = 4\pi\varepsilon_0R$.`,
      fallback: { kind: "concept", id: "C05" },
    },
    {
      id: "C15-M6",
      mistake: t`Leaves out $\pi$ in the area of the plates.`,
      remediation: t`A round plate has area $\pi r^2$, and this $\pi$ cancels the one in $4\pi\varepsilon_0R$.`,
      fallback: { kind: "concept", id: "C11" },
    },
    {
      id: "C15-M7",
      mistake: "Treats the two spheres as one, of the added radius.",
      remediation: t`Each sphere gives its own potential, $\dfrac{q}{4\pi\varepsilon_0 \times \text{radius}}$. Add those.`,
      fallback: { kind: "concept", id: "C05" },
    },
    {
      id: "C15-M8",
      mistake: "Gives half the charge to each sphere.",
      remediation: t`Equal charge per area means charges in the ratio $r^2 : R^2$, not equal charges.`,
      fallback: { kind: "none" },
    },
    {
      id: "C15-M9",
      mistake: "Thinks the potential is zero where the field is zero.",
      remediation: "Inside a shell the field is zero, but the potential stays at its surface value.",
      fallback: { kind: "concept", id: "C02" },
    },
    {
      id: "C15-M10",
      mistake: "Thinks a larger charge means a larger capacitance.",
      remediation: t`$V$ rises along with $Q$, so $\dfrac{Q}{V}$ stays the same.`,
      fallback: { kind: "concept", id: "C11" },
    },
    {
      id: "C15-M11",
      mistake: "Thinks crowding the charge raises the capacitance.",
      remediation: t`$C = 4\pi\varepsilon_0R$: a smaller sphere has less.`,
      fallback: { kind: "none" },
    },
    {
      id: "C15-M12",
      mistake: "Thinks nearby conductors lower the capacitance.",
      remediation: "Nearby conductors lower its potential, which raises the capacitance.",
      fallback: { kind: "none" },
    },
    {
      id: "C15-M13",
      mistake: "Shares the charge equally.",
      remediation: "The potentials become equal, not the charges. The larger sphere takes more.",
      fallback: { kind: "none" },
    },
    {
      id: "C15-M14",
      mistake: "Shares the charge by surface area.",
      remediation: t`Equal potential means $\dfrac{q_1}{R_1} = \dfrac{q_2}{R_2}$, so the charges go as the radii.`,
      fallback: { kind: "concept", id: "C05" },
    },
    {
      id: "C15-M15",
      mistake: "Gives the charge on the smaller sphere.",
      remediation: "The larger sphere has the larger capacitance, so it holds the larger share.",
      fallback: { kind: "none" },
    },
    {
      id: "C15-M16",
      mistake: "Thinks that saving the charge saves the energy.",
      remediation: "Charge is conserved, but moving it through the wire makes heat.",
      fallback: { kind: "concept", id: "C14" },
    },
    {
      id: "C15-M17",
      mistake: "Leaves out the half.",
      remediation: t`Energy is $\dfrac{1}{2}CV^2$, so the loss carries a half too.`,
      fallback: { kind: "concept", id: "C14" },
    },
    {
      id: "C15-M18",
      mistake: "Gives the whole energy stored at the start.",
      remediation: "Most of it is still stored after joining. Take away the energy left at the common potential.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C15-Q1",
      source: { kind: "pyqvault-practice", ref: "up-board-12/electrostatic-potential-and-capacitance/2026 9db42c4f" },
      stem: t`What is the capacitance of an isolated metal sphere of radius $18\ \mathrm{cm}$? (Take $\dfrac{1}{4\pi\varepsilon_0} = 9 \times 10^9\ \mathrm{N\,m^2/C^2}$.)`,
      verify: { kind: "value", inputs: { R_cm: "18" }, params: { q: "sphere" } },
      options: [
        { key: "A", text: t`$2000\ \mathrm{pF}$`, correct: false, misconceptionId: "C15-M2", value: "2000" },
        { key: "B", text: t`$3.6\ \mathrm{pF}$`, correct: false, misconceptionId: "C15-M3", value: "3.60000000000000" },
        { key: "C", text: t`$20\ \mathrm{pF}$`, correct: true, value: "20" },
        { key: "D", text: t`$40\ \mathrm{pF}$`, correct: false, misconceptionId: "C15-M1", value: "40" },
      ],
      solution: {
        steps: [
          t`$C = 4\pi\varepsilon_0R$ $= \dfrac{0.18}{9 \times 10^9}$`,
          t`$C = 2 \times 10^{-11}\ \mathrm{F}$ $= 20\ \mathrm{pF}$`,
        ],
      },
    },
    {
      id: "C15-Q2",
      source: { kind: "pyqvault-practice", ref: "up-board-12/electrostatic-potential-and-capacitance/2023 5b4ce190" },
      stem: t`A parallel plate capacitor in air has round plates of radius $4\ \mathrm{cm}$. Its capacitance equals that of an isolated sphere of radius $50\ \mathrm{cm}$. How far apart are the plates?`,
      verify: { kind: "value", inputs: { R_cm: "50", r_cm: "4" }, params: { q: "gap" } },
      options: [
        { key: "A", text: t`$3.2\ \mathrm{mm}$`, correct: false, misconceptionId: "C15-M4", value: "3.20000000000000" },
        { key: "B", text: t`$1.6\ \mathrm{mm}$`, correct: false, misconceptionId: "C15-M5", value: "1.60000000000000" },
        { key: "C", text: t`$0.255\ \mathrm{mm}$`, correct: false, misconceptionId: "C15-M6", value: "0.255000000000000" },
        { key: "D", text: t`$0.8\ \mathrm{mm}$`, correct: true, value: "0.800000000000000" },
      ],
      solution: {
        steps: [
          t`Set them equal: $\dfrac{\varepsilon_0\pi r^2}{d} = 4\pi\varepsilon_0R$, so $d = \dfrac{r^2}{4R}$.`,
          t`$d = \dfrac{0.04^2}{4 \times 0.5}$ $= 8 \times 10^{-4}\ \mathrm{m}$ $= 0.8\ \mathrm{mm}$`,
        ],
      },
    },
    {
      id: "C15-Q3",
      source: { kind: "pyqvault-practice", ref: "up-board-12/electrostatic-potential-and-capacitance/2025 4fa4f4d9" },
      stem: t`A charge $Q$ is spread over two concentric hollow spheres of radii $r$ and $R$ so that the charge per unit area is the same on both. What is the potential at their common centre?`,
      verify: { kind: "value", inputs: {  }, params: { q: "shells" } },
      options: [
        { key: "A", text: t`$\dfrac{Q(r + R)}{8\pi\varepsilon_0rR}$`, correct: false, misconceptionId: "C15-M8", value: "half_each" },
        { key: "B", text: t`$0$`, correct: false, misconceptionId: "C15-M9", value: "zero_v" },
        { key: "C", text: t`$\dfrac{Q(r + R)}{4\pi\varepsilon_0(r^2 + R^2)}$`, correct: true, value: "equal_sigma" },
        { key: "D", text: t`$\dfrac{Q}{4\pi\varepsilon_0(r + R)}$`, correct: false, misconceptionId: "C15-M7", value: "add_radii" },
      ],
      solution: {
        steps: [
          t`$Q = 4\pi\sigma(r^2 + R^2)$, so $\sigma = \dfrac{Q}{4\pi(r^2 + R^2)}$.`,
          t`At the centre $V = \dfrac{\sigma}{\varepsilon_0}(r + R)$.`,
          t`So $V = \dfrac{Q(r + R)}{4\pi\varepsilon_0(r^2 + R^2)}$.`,
        ],
      },
    },
    {
      id: "C15-Q4",
      source: { kind: "pyqvault-practice", ref: "up-board-12/electrostatic-potential-and-capacitance/2026 461bea9d" },
      stem: t`Which change raises the capacitance of a charged metal sphere?`,
      verify: { kind: "value", inputs: {  }, params: { q: "raise_c" } },
      options: [
        { key: "A", text: t`Making it smaller`, correct: false, misconceptionId: "C15-M11", value: "smaller" },
        { key: "B", text: t`Moving it far from other bodies`, correct: false, misconceptionId: "C15-M12", value: "moved_away" },
        { key: "C", text: t`Bringing an earthed plate near it`, correct: true, value: "earthed_near" },
        { key: "D", text: t`Giving it more charge`, correct: false, misconceptionId: "C15-M10", value: "more_charge" },
      ],
      solution: {
        steps: [
          t`The charged sphere draws opposite charge onto the earthed plate.`,
          t`This lowers the sphere's potential $V$ while $Q$ stays the same.`,
          t`So $C = \dfrac{Q}{V}$ rises.`,
        ],
      },
    },
    {
      id: "C15-Q5",
      source: { kind: "authored" },
      stem: t`Two metal spheres of radii $10\ \mathrm{cm}$ and $30\ \mathrm{cm}$ are far apart and joined by a thin wire. They hold $8\ \mu\mathrm{C}$ in all. How much is on the larger one?`,
      verify: { kind: "value", inputs: { Q_uC: "8", a_cm: "10", b_cm: "30" }, params: { q: "share" } },
      options: [
        { key: "A", text: t`$7.2\ \mathrm{\mu C}$`, correct: false, misconceptionId: "C15-M14", value: "7.20000000000000" },
        { key: "B", text: t`$2\ \mathrm{\mu C}$`, correct: false, misconceptionId: "C15-M15", value: "2" },
        { key: "C", text: t`$6\ \mathrm{\mu C}$`, correct: true, value: "6" },
        { key: "D", text: t`$4\ \mathrm{\mu C}$`, correct: false, misconceptionId: "C15-M13", value: "4" },
      ],
      solution: {
        steps: [
          t`At equal potential, charge goes as the radius: $10 : 30 = 1 : 3$.`,
          t`The larger sphere has $\dfrac{3}{4} \times 8 = 6\ \mu\mathrm{C}$.`,
        ],
      },
    },
    {
      id: "C15-Q6",
      source: { kind: "authored" },
      stem: t`Conductors of capacitance $2\ \mu\mathrm{F}$ at $100\ \mathrm{V}$ and $3\ \mu\mathrm{F}$ at $50\ \mathrm{V}$ are joined by a wire. How much energy is lost?`,
      verify: { kind: "value", inputs: { C1: "2", C2: "3", V1: "100", V2: "50" }, params: { q: "loss" } },
      options: [
        { key: "A", text: t`$0\ \mathrm{mJ}$`, correct: false, misconceptionId: "C15-M16", value: "0" },
        { key: "B", text: t`$3\ \mathrm{mJ}$`, correct: false, misconceptionId: "C15-M17", value: "3" },
        { key: "C", text: t`$13.8\ \mathrm{mJ}$`, correct: false, misconceptionId: "C15-M18", value: "13.8000000000000" },
        { key: "D", text: t`$1.5\ \mathrm{mJ}$`, correct: true, value: "1.50000000000000" },
      ],
      solution: {
        steps: [
          t`Loss $= \dfrac{C_1C_2}{2(C_1 + C_2)}(V_1 - V_2)^2$`,
          t`$= \dfrac{2 \times 3}{2 \times 5} \times 10^{-6} \times 50^2$`,
          t`$= 1.5 \times 10^{-3}\ \mathrm{J}$ $= 1.5\ \mathrm{mJ}$`,
        ],
      },
    },
  ],
};
