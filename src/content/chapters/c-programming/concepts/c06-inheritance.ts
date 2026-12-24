import type { Concept, Figure } from "../../../types.ts";
import { t } from "../../../rawText.ts";

/** A derived class from its base: B above D, an arrow from base to derived, the class header, and one D object holding B's data and its own. */
const deriveFigure: Figure = {
  alt: "Box B, the base class, above box D, the derived class, with an arrow from B down to D. Under them the header class D : public B { … };. Beside D, a note that it adds its own members. On the right, one object of D drawn as two stacked parts: B's data members on top and D's own data below.",
  axes: "none",
  view: { x: [0, 24], y: [0.3, 10.6] },
  elements: [
    { kind: "box", at: [5, 8.6], w: 8, h: 1.6, label: "B (base)", step: 1 },
    { kind: "vector", from: [5, 7.8], to: [5, 5.2], step: 1 },
    { kind: "box", at: [5, 4.4], w: 8, h: 1.6, label: "D (derived)", tone: "good", step: 1 },
    { kind: "label", at: [12, 1], label: "class D : public B { … };", labelAt: "n", tone: "accent", step: 2 },
    { kind: "label", at: [9.4, 4.4], label: "adds its own members", labelAt: "e", tone: "muted", step: 3 },
    { kind: "label", at: [17.5, 9.2], label: "one object of D", labelAt: "n", step: 4 },
    { kind: "box", at: [17.5, 8], w: 10, h: 1.6, label: "B's data members", step: 4 },
    { kind: "box", at: [17.5, 6.4], w: 10, h: 1.6, label: "D's own data", tone: "good", step: 4 },
  ],
};

/** The access table: what each base member becomes under each visibility mode. */
const tableFigure: Figure = {
  alt: "A table. Rows are the base class's private, protected and public members; columns are the visibility modes public, protected and private. Private members: no access in every column. Protected members: protected, protected, private. Public members: public, protected, private.",
  axes: "none",
  view: { x: [0, 32], y: [1.4, 12] },
  elements: [
    { kind: "label", at: [20, 10.7], label: "visibility mode", labelAt: "n", tone: "muted", step: 1 },
    { kind: "box", at: [4, 9.2], w: 8, h: 1.8, label: "in B", tone: "muted", step: 1 },
    { kind: "box", at: [12, 9.2], w: 8, h: 1.8, label: "public", tone: "muted", step: 1 },
    { kind: "box", at: [20, 9.2], w: 8, h: 1.8, label: "protected", tone: "muted", step: 1 },
    { kind: "box", at: [28, 9.2], w: 8, h: 1.8, label: "private", tone: "muted", step: 1 },
    { kind: "box", at: [4, 7.4], w: 8, h: 1.8, label: "private", tone: "muted", step: 1 },
    { kind: "box", at: [4, 5.6], w: 8, h: 1.8, label: "protected", tone: "muted", step: 1 },
    { kind: "box", at: [4, 3.8], w: 8, h: 1.8, label: "public", tone: "muted", step: 1 },
    { kind: "box", at: [12, 7.4], w: 8, h: 1.8, label: "no access", tone: "bad", step: 2 },
    { kind: "box", at: [20, 7.4], w: 8, h: 1.8, label: "no access", tone: "bad", step: 2 },
    { kind: "box", at: [28, 7.4], w: 8, h: 1.8, label: "no access", tone: "bad", step: 2 },
    { kind: "box", at: [12, 5.6], w: 8, h: 1.8, label: "protected", step: 3 },
    { kind: "box", at: [12, 3.8], w: 8, h: 1.8, label: "public", tone: "good", step: 3 },
    { kind: "box", at: [20, 5.6], w: 8, h: 1.8, label: "protected", step: 4 },
    { kind: "box", at: [20, 3.8], w: 8, h: 1.8, label: "protected", step: 4 },
    { kind: "box", at: [28, 5.6], w: 8, h: 1.8, label: "private", step: 5 },
    { kind: "box", at: [28, 3.8], w: 8, h: 1.8, label: "private", step: 5 },
    { kind: "label", at: [16, 2.4], label: "the stricter of the two wins", labelAt: "s", tone: "accent", step: 6 },
  ],
};

/** A protected member: D's member function may use it, main may not. */
const protectedFigure: Figure = {
  alt: "Box B holding protected int y. Below it box D with the member function set() that assigns y = 5; a green arrow from D up to B is marked can use y. To the right a box main(); a red arrow from main to B is marked d.y: error.",
  axes: "none",
  view: { x: [0, 30], y: [2.4, 10.4] },
  elements: [
    { kind: "box", at: [8, 8.6], w: 14, h: 1.6, label: "B: protected int y;", step: 1 },
    { kind: "box", at: [8, 4.2], w: 14, h: 1.6, label: "D::set() { y = 5; }", tone: "good", step: 2 },
    { kind: "vector", from: [8, 5], to: [8, 7.8], tone: "good", step: 2 },
    { kind: "label", at: [8.5, 6.4], label: "can use y", labelAt: "e", tone: "good", step: 2 },
    { kind: "box", at: [26, 5.6], w: 6, h: 1.6, label: "main()", tone: "muted", step: 3 },
    { kind: "vector", from: [23, 6.4], to: [15.2, 8.4], tone: "bad", step: 3 },
    { kind: "label", at: [21, 7.6], label: "d.y: error", labelAt: "n", tone: "bad", step: 3 },
  ],
};

/** Single (A to B) and multiple (A and B to C) inheritance, arrows from base to derived. */
const singleMultipleFigure: Figure = {
  alt: "Two class diagrams, each arrow pointing from a base class to the class derived from it. On the left, single inheritance: A above B, one arrow from A to B. On the right, multiple inheritance: A and B side by side above C, an arrow from each down to C.",
  axes: "none",
  view: { x: [0, 24], y: [0, 9.4] },
  elements: [
    { kind: "box", at: [4, 8], w: 4, h: 1.6, label: "A", step: 1 },
    { kind: "box", at: [4, 3.2], w: 4, h: 1.6, label: "B", tone: "good", step: 1 },
    { kind: "vector", from: [4, 7.2], to: [4, 4], step: 1 },
    { kind: "label", at: [4, 0.5], label: "single", labelAt: "n", tone: "accent", step: 1 },
    { kind: "box", at: [13, 8], w: 4, h: 1.6, label: "A", step: 2 },
    { kind: "box", at: [21, 8], w: 4, h: 1.6, label: "B", step: 2 },
    { kind: "box", at: [17, 3.2], w: 4, h: 1.6, label: "C", tone: "good", step: 2 },
    { kind: "vector", from: [13.6, 7.2], to: [16.4, 4], step: 2 },
    { kind: "vector", from: [20.4, 7.2], to: [17.6, 4], step: 2 },
    { kind: "label", at: [17, 0.5], label: "multiple", labelAt: "n", tone: "accent", step: 2 },
  ],
};

/** Multilevel (A to B to C) and hierarchical (A to B and A to C) inheritance. */
const multilevelFigure: Figure = {
  alt: "Two class diagrams, arrows from base to derived. On the left, multilevel inheritance: a chain A to B to C, with B marked intermediate base. On the right, hierarchical inheritance: A at the top with arrows down to B and to C.",
  axes: "none",
  view: { x: [0, 24], y: [-0.6, 11] },
  elements: [
    { kind: "box", at: [4, 9.8], w: 4, h: 1.4, label: "A", step: 1 },
    { kind: "box", at: [4, 6], w: 4, h: 1.4, label: "B", step: 1 },
    { kind: "box", at: [4, 2.2], w: 4, h: 1.4, label: "C", tone: "good", step: 1 },
    { kind: "vector", from: [4, 9.1], to: [4, 6.7], step: 1 },
    { kind: "vector", from: [4, 5.3], to: [4, 2.9], step: 1 },
    { kind: "label", at: [4, -0.2], label: "multilevel", labelAt: "n", tone: "accent", step: 1 },
    { kind: "label", at: [6.4, 6], label: "intermediate base", labelAt: "e", tone: "muted", step: 2 },
    { kind: "box", at: [17.5, 9.8], w: 4, h: 1.4, label: "A", step: 4 },
    { kind: "box", at: [14, 3.4], w: 4, h: 1.4, label: "B", tone: "good", step: 4 },
    { kind: "box", at: [21, 3.4], w: 4, h: 1.4, label: "C", tone: "good", step: 4 },
    { kind: "vector", from: [17, 9.1], to: [14.5, 4.1], step: 4 },
    { kind: "vector", from: [18, 9.1], to: [20.5, 4.1], step: 4 },
    { kind: "label", at: [17.5, 0.8], label: "hierarchical", labelAt: "n", tone: "accent", step: 4 },
  ],
};

/** Hybrid inheritance: student to test to result (multilevel), and sports to result (with test, multiple). */
const hybridFigure: Figure = {
  alt: "A class diagram, arrows from base to derived. student points to test, and test points to result: a multilevel chain. sports also points to result, so result has two bases, test and sports: multiple inheritance. A note says hybrid = multilevel + multiple.",
  axes: "none",
  view: { x: [0, 24], y: [-0.6, 10.4] },
  elements: [
    { kind: "box", at: [6, 9.2], w: 7, h: 1.4, label: "student", step: 1 },
    { kind: "box", at: [6, 5.6], w: 7, h: 1.4, label: "test", step: 1 },
    { kind: "vector", from: [6, 8.5], to: [6, 6.3], step: 1 },
    { kind: "box", at: [12, 2.4], w: 7, h: 1.4, label: "result", tone: "good", step: 2 },
    { kind: "vector", from: [7, 4.9], to: [10.6, 3.1], step: 2 },
    { kind: "box", at: [18, 5.6], w: 7, h: 1.4, label: "sports", step: 3 },
    { kind: "vector", from: [17, 4.9], to: [13.4, 3.1], step: 3 },
    { kind: "label", at: [12, -0.2], label: "hybrid = multilevel + multiple", labelAt: "n", tone: "accent", step: 4 },
  ],
};

/** The diamond: A to B and C, both to D; without virtual two copies of A in D, with virtual one. */
const diamondFigure: Figure = {
  alt: "A diamond of classes, arrows from base to derived: A at the top, B and C below it, D at the bottom derived from both B and C. The arrows from A to B and to C are marked virtual. Under D, in red, without virtual: 2 copies of A; in green, with virtual: 1 copy of A.",
  axes: "none",
  view: { x: [0, 24], y: [-1.6, 10.8] },
  elements: [
    { kind: "box", at: [12, 9.6], w: 4, h: 1.4, label: "A", step: 1 },
    { kind: "box", at: [5, 6], w: 4, h: 1.4, label: "B", step: 1 },
    { kind: "box", at: [19, 6], w: 4, h: 1.4, label: "C", step: 1 },
    { kind: "box", at: [12, 2.4], w: 4, h: 1.4, label: "D", tone: "good", step: 1 },
    { kind: "vector", from: [10.6, 8.9], to: [6.4, 6.7], step: 1 },
    { kind: "vector", from: [13.4, 8.9], to: [17.6, 6.7], step: 1 },
    { kind: "vector", from: [6.4, 5.3], to: [10.6, 3.1], step: 1 },
    { kind: "vector", from: [17.6, 5.3], to: [13.4, 3.1], step: 1 },
    { kind: "label", at: [12, 1.2], label: "without virtual: 2 copies of A", labelAt: "s", tone: "bad", step: 2 },
    { kind: "label", at: [8.2, 8], label: "virtual", labelAt: "nw", tone: "accent", step: 3 },
    { kind: "label", at: [15.8, 8], label: "virtual", labelAt: "ne", tone: "accent", step: 3 },
    { kind: "label", at: [12, -0.2], label: "with virtual: 1 copy of A", labelAt: "s", tone: "good", step: 4 },
  ],
};

/** The order of calls for C obj; with class B : public A and class C : public B. */
const orderFigure: Figure = {
  alt: "Two rows of boxes with arrows between them. The first row, marked created, base first, reads A() then B() then C(). The second row, marked destroyed, in reverse, reads ~C() then ~B() then ~A().",
  axes: "none",
  view: { x: [0, 24], y: [1.4, 10] },
  elements: [
    { kind: "label", at: [12, 8.8], label: "C obj; created: base first", labelAt: "n", tone: "muted", step: 1 },
    { kind: "box", at: [4, 7.4], w: 5, h: 1.6, label: "A()", step: 1 },
    { kind: "vector", from: [6.6, 7.4], to: [9.4, 7.4], step: 1 },
    { kind: "box", at: [12, 7.4], w: 5, h: 1.6, label: "B()", step: 1 },
    { kind: "vector", from: [14.6, 7.4], to: [17.4, 7.4], step: 1 },
    { kind: "box", at: [20, 7.4], w: 5, h: 1.6, label: "C()", tone: "good", step: 1 },
    { kind: "label", at: [12, 4.4], label: "destroyed: in reverse", labelAt: "n", tone: "muted", step: 5 },
    { kind: "box", at: [4, 3], w: 5, h: 1.6, label: "~C()", tone: "good", step: 5 },
    { kind: "vector", from: [6.6, 3], to: [9.4, 3], step: 5 },
    { kind: "box", at: [12, 3], w: 5, h: 1.6, label: "~B()", step: 5 },
    { kind: "vector", from: [14.6, 3], to: [17.4, 3], step: 5 },
    { kind: "box", at: [20, 3], w: 5, h: 1.6, label: "~A()", step: 5 },
  ],
};

/** The worked program: student (roll) to test (m1, m2) to result (show), every data member protected. */
const workedFigure: Figure = {
  alt: "Three boxes in a chain, arrows from base to derived: student holding protected roll, test holding protected m1 and m2, and result holding show(). Beside result, the output 7 132.",
  axes: "none",
  view: { x: [0, 24], y: [0.8, 10.2] },
  elements: [
    { kind: "box", at: [8, 9], w: 13, h: 1.4, label: "student: roll", step: 1 },
    { kind: "box", at: [8, 5.6], w: 13, h: 1.4, label: "test: m1, m2", step: 2 },
    { kind: "vector", from: [8, 8.3], to: [8, 6.3], step: 2 },
    { kind: "box", at: [8, 2.2], w: 13, h: 1.4, label: "result: show()", tone: "good", step: 3 },
    { kind: "vector", from: [8, 4.9], to: [8, 2.9], step: 3 },
    { kind: "label", at: [14.8, 2.2], label: "prints 7 132", labelAt: "e", tone: "accent", step: 5 },
  ],
};

/** Item C06-Q2: A with arrows to B and to C. Shown whole with the stem. */
const q2Figure: Figure = {
  alt: "A class diagram: A at the top, with one arrow from A down to B and another from A down to C.",
  axes: "none",
  view: { x: [0, 20], y: [1, 9] },
  elements: [
    { kind: "box", at: [10, 7.6], w: 4, h: 1.6, label: "A" },
    { kind: "box", at: [5, 2.6], w: 4, h: 1.6, label: "B" },
    { kind: "box", at: [15, 2.6], w: 4, h: 1.6, label: "C" },
    { kind: "vector", from: [9.4, 6.8], to: [5.6, 3.4] },
    { kind: "vector", from: [10.6, 6.8], to: [14.4, 3.4] },
  ],
};

export const c06: Concept = {
  id: "C06",
  status: "approved",
  hook: {
    prompt: t`Class \`vehicle\` has a public member \`speed\` and a private member \`chassis\`. Class \`car\` is declared as \`class car : public vehicle\` and declares neither. In \`main\`, with \`car c;\`, the line \`c.speed = 60;\` compiles but \`c.chassis = 7;\` does not. Does \`car\` inherit \`chassis\` at all?`,
    reveal: t`Yes. Every \`car\` object holds both \`speed\` and \`chassis\`. Public derivation keeps \`speed\` public, so \`main\` may use it. A private member is inherited but **not accessible** outside \`vehicle\`'s own member functions: not to \`main\`, and not even to \`car\`'s member functions. \`main\` reaches it only through \`vehicle\`'s public functions; \`car\`'s member functions may also use \`vehicle\`'s protected ones.`,
  },
  explanation: {
    intuition: [
      t`**Inheritance** lets a new class reuse the members of an existing class instead of writing them again.`,
      t`The existing class is the **base class**; the new class built from it is the **derived class**.`,
      t`The derived class gets the base's members and adds its own, as a child has its parents' traits and some new ones.`,
      t`The base still decides access: some inherited members the derived class may use, some it may not.`,
      t`Classes can be linked in five ways: single, multiple, multilevel, hierarchical and hybrid inheritance.`,
      t`When an object of a derived class is created, its base part is built first.`,
    ],
    formal: [
      {
        title: "Base and derived classes",
        points: [
          t`A **derived class** is built from an existing **base class** and gets the base's members.`,
          t`Its header is \`class D : public B\`: the colon, a **visibility mode**, then the base class's name.`,
          t`The derived class adds members of its own and may redefine the base's member functions.`,
          t`Every object of \`D\` holds all of \`B\`'s data members, the private ones too, and then \`D\`'s own.`,
          t`With no mode written, as in \`class D : B\`, a \`class\` is derived in **private** mode, and a \`struct\` in public mode.`,
        ],
        figure: deriveFigure,
      },
      {
        title: "Visibility modes",
        points: [
          t`The **visibility mode** (\`public\`, \`protected\` or \`private\`) sets what inherited members become in the derived class.`,
          t`A **private** member of the base is inherited but **not accessible** in the derived class, in every mode.`,
          t`In **public** mode, protected members stay protected and public members stay public.`,
          t`In **protected** mode, the base's protected and public members both become protected.`,
          t`In **private** mode, the base's protected and public members both become private.`,
          t`So each protected or public member gets the stricter of its own access and the mode.`,
        ],
        figure: tableFigure,
      },
      {
        title: "Protected members",
        points: [
          t`A **protected** member, declared after \`protected:\`, can be used by its own class's member functions.`,
          t`Unlike a private member, it can also be used by the member functions of a derived class.`,
          t`Code outside the classes, such as \`main\`, cannot use it through an object: \`d.y = 5;\` is an error.`,
          t`So data that derived classes need, but outside code must not touch, is made protected.`,
          t`Data no other class should touch stays private; a derived class reaches it through the base's public functions.`,
        ],
        figure: protectedFigure,
      },
      {
        title: "Single and multiple inheritance",
        points: [
          t`**Single inheritance**: one derived class from one base class. Each arrow here points from a base to its derived class.`,
          t`**Multiple inheritance**: one derived class from two or more base classes.`,
          t`Its header lists the bases with commas: \`class C : public A, public B\`.`,
          t`Each base in the list has its own visibility mode; a base written without one is private (public in a \`struct\`).`,
        ],
        figure: singleMultipleFigure,
      },
      {
        title: "Multilevel and hierarchical inheritance",
        points: [
          t`**Multilevel inheritance**: a class is derived from a class that is itself derived, as in a chain A → B → C.`,
          t`\`B\` is an **intermediate base class**: derived from \`A\`, and the base of \`C\`.`,
          t`So \`C\` gets the members of \`B\` and, through \`B\`, those of \`A\`.`,
          t`**Hierarchical inheritance**: two or more classes are derived from one base class.`,
          t`Do not mix up multilevel (a chain of classes) with multiple (one class with several bases).`,
        ],
        figure: multilevelFigure,
      },
      {
        title: "Hybrid inheritance",
        points: [
          t`**Hybrid inheritance** combines two or more kinds of inheritance in one design.`,
          t`Here \`test\` is derived from \`student\`, and \`result\` from \`test\`: a multilevel chain.`,
          t`\`result\` is also derived from \`sports\`, so with \`test\` it has two bases: multiple inheritance.`,
          t`A multilevel chain and multiple inheritance in one design make it hybrid.`,
        ],
        figure: hybridFigure,
      },
      {
        title: "Virtual base classes",
        points: [
          t`If \`B\` and \`C\` are both derived from \`A\`, and \`D\` from both, \`D\` reaches \`A\` by two paths.`,
          t`Then each \`D\` object holds two copies of \`A\`'s members, and using one by name in \`D\` is ambiguous.`,
          t`Making \`A\` a **virtual base class** fixes this: \`class B : virtual public A\`, and the same for \`C\`.`,
          t`Now a \`D\` object holds one shared copy of \`A\`'s members.`,
          t`This diamond is called **multipath inheritance**, a kind of hybrid inheritance.`,
        ],
        figure: diamondFigure,
      },
      {
        title: "Constructors in derived classes",
        points: [
          t`A **constructor**, a member function with its class's name, runs when an object is created; the base's runs first.`,
          t`So for \`class B : public A\` and \`class C : public B\`, \`C obj;\` runs \`A()\`, \`B()\`, then \`C()\`.`,
          t`With multiple inheritance, base constructors run in the order of the header's base list (a virtual base is built before the others).`,
          t`That order holds even if the list after the derived constructor's colon names them in another order.`,
          t`A **destructor**, \`~\` and the class's name, runs when an object is destroyed; destructors run in reverse order.`,
          t`A base's default constructor runs even if not named; one taking arguments gets them after the derived constructor's colon: \`C(int x) : B(x) { }\`.`,
        ],
        figure: orderFigure,
      },
    ],
    worked: {
      prompt: t`Write a C++ program with multilevel inheritance: class \`student\` holds a roll number, class \`test\` derived from it holds the marks of two subjects, and class \`result\` derived from \`test\` displays the roll number and the total marks.

The program uses standard C++ (\`#include <iostream>\`, \`using namespace std;\`, \`int main()\`). Older Turbo C++ papers write \`#include <iostream.h>\` and \`void main()\` instead.`,
      steps: [
        t`Start the base: \`class student {\`, then \`protected: int roll;\` so derived classes may use it, and \`public: void getroll(int r) { roll = r; }\`, then \`};\`.`,
        t`Derive \`class test : public student {\` with \`protected: int m1, m2;\` and \`public: void getmarks(int a, int b) { m1 = a; m2 = b; }\`, then \`};\`.`,
        t`\`roll\`, \`m1\`, \`m2\` are protected, so \`result\` may use them: derive \`class result : public test {\` with \`public: void show() { cout << roll << " " << m1 + m2; }\`, then \`};\`.`,
        t`In \`main\`, create \`result r;\` and call \`r.getroll(7);\` and \`r.getmarks(60, 72);\`: both are inherited public functions.`,
        t`Then \`r.show();\` prints the roll number and 60 + 72 = 132, so the output is \`7 132\`.`,
      ],
      answer: t`\`student\` holds \`roll\`, \`test : public student\` adds \`m1\` and \`m2\`, and \`result : public test\` adds \`show()\`, which uses all three because they are protected. \`main\` calls the inherited \`getroll\` and \`getmarks\` through one \`result\` object.`,
      figure: workedFigure,
    },
    visualSpec: t`Build a class diagram: drag classes onto the canvas and draw arrows from base to derived; the diagram names its kind of inheritance as you go, and pressing "create object" lights each constructor in the order it runs, then each destructor in reverse.`,
  },
  misconceptions: [
    {
      id: "C06-M1",
      mistake: "Thinks the private members of a base class are not inherited at all.",
      remediation: t`Private members **are** inherited: every derived object holds them. They are only not accessible in the derived class; the base's own public functions still use them.`,
      fallback: { kind: "none" },
    },
    {
      id: "C06-M2",
      mistake: "Thinks a derived class's member functions may use the base's private members.",
      remediation: t`A private member can be used only by its own class's member functions (and friends). A derived class is a different class, so it cannot use it by name; it goes through the base's public or protected functions.`,
      fallback: { kind: "concept", id: "C03" },
    },
    {
      id: "C06-M3",
      mistake: "Thinks the visibility mode becomes the access of every inherited member, private ones included.",
      remediation: t`The mode never makes a member more open than it was. Private members stay not accessible in every mode, and each other member gets the stricter of its own access and the mode.`,
      fallback: { kind: "none" },
    },
    {
      id: "C06-M4",
      mistake: "Thinks inherited members keep their own access whatever the visibility mode.",
      remediation: t`The mode does change access: in **protected** mode the base's public members become protected, and in **private** mode they become private. Only public mode leaves them public. And a private base member is not private in the derived class: it is not accessible there at all.`,
      fallback: { kind: "none" },
    },
    {
      id: "C06-M5",
      mistake: "Thinks a protected member acts like a private one in inheritance, so a derived class cannot use it.",
      remediation: t`That is the one difference between protected and private: a protected member **can** be used by a derived class's member functions. Only outside code, such as \`main\`, is kept out.`,
      fallback: { kind: "none" },
    },
    {
      id: "C06-M6",
      mistake: "Thinks the derived class's constructor runs first, then its base classes' constructors.",
      remediation: t`The base part is built first: base constructors run before the derived constructor's body. In a chain, the topmost base's constructor runs first.`,
      fallback: { kind: "none" },
    },
    {
      id: "C06-M7",
      mistake: "Thinks destructors run in the same order as the constructors.",
      remediation: t`Destructors run in the **reverse** order of the constructors: the derived part is destroyed first and the base part last.`,
      fallback: { kind: "none" },
    },
    {
      id: "C06-M8",
      mistake: "Thinks base constructors run in the order the derived constructor's initialiser list names them.",
      remediation: t`Base constructors run in the order the bases are **listed in the class header**, as in \`class R : public Q, public P\`. The order in the constructor's \`:\` list does not change it.`,
      fallback: { kind: "none" },
    },
    {
      id: "C06-M9",
      mistake: "Reverses base and derived, so mixes up multiple inheritance (one class, several bases) and hierarchical (one base, several derived).",
      remediation: t`Find the base classes first. One derived class with several bases is **multiple**; one base class with several derived classes is **hierarchical**. Check which way the arrows point.`,
      fallback: { kind: "none" },
    },
    {
      id: "C06-M10",
      mistake: "Mixes up multiple and multilevel inheritance.",
      remediation: t`**Multiple**: one class has two or more base classes side by side. **Multilevel**: a chain, where a derived class is itself the base of another, as A → B → C.`,
      fallback: { kind: "none" },
    },
    {
      id: "C06-M11",
      mistake: "Thinks inheritance is single whenever only one class sits on one side: one base with many derived classes, or one derived class with many bases.",
      remediation: t`**Single** inheritance is exactly one base class and one derived class. One base with several derived classes is hierarchical; one derived class with several bases is multiple.`,
      fallback: { kind: "none" },
    },
    {
      id: "C06-M12",
      mistake: "Thinks any diagram with more than two classes shows hybrid inheritance.",
      remediation: t`Hybrid means two or more **kinds** combined, such as a multilevel chain plus multiple inheritance. A diagram of three or more classes of one kind is just that kind.`,
      fallback: { kind: "none" },
    },
    {
      id: "C06-M13",
      mistake: "Thinks a base constructor runs only when the derived constructor calls it.",
      remediation: t`Every base part must be built, so each base constructor runs, named or not. When the derived constructor names none, the base's default constructor runs by itself.`,
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C06-Q1",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/c-programming/2026 March 2f36f225" },
      stem: t`A derived class with several base classes is ________ inheritance.`,
      verify: { kind: "value", inputs: {}, params: { q: "kind_desc" } },
      options: [
        { key: "A", text: t`single`, correct: false, misconceptionId: "C06-M11", value: "single" },
        { key: "B", text: t`multiple`, correct: true, value: "multiple" },
        { key: "C", text: t`multilevel`, correct: false, misconceptionId: "C06-M10", value: "multilevel" },
        { key: "D", text: t`hierarchical`, correct: false, misconceptionId: "C06-M9", value: "hierarchical" },
      ],
      solution: {
        steps: [
          t`Here one derived class has two or more base classes side by side.`,
          t`Not single (one base, one derived), not multilevel (a chain), not hierarchical (one base, several derived).`,
          t`So it is multiple inheritance.`,
        ],
      },
    },
    {
      id: "C06-Q2",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/c-programming/2026 March d80743af" },
      stem: t`In this class diagram each arrow points from a base class to the class derived from it. Which kind of inheritance does it show?`,
      figure: q2Figure,
      verify: { kind: "value", inputs: {}, params: { q: "kind_diagram" } },
      options: [
        { key: "A", text: t`single`, correct: false, misconceptionId: "C06-M11", value: "single" },
        { key: "B", text: t`multiple`, correct: false, misconceptionId: "C06-M9", value: "multiple" },
        { key: "C", text: t`hierarchical`, correct: true, value: "hierarchical" },
        { key: "D", text: t`hybrid`, correct: false, misconceptionId: "C06-M12", value: "hybrid" },
      ],
      solution: {
        steps: [
          t`Both arrows start at \`A\`, so \`A\` is the base class; \`B\` and \`C\` are derived from it.`,
          t`One base with two derived classes is not single, and \`B\`, \`C\` each have one base, so not multiple.`,
          t`It is one kind only, not a mix, so it is hierarchical inheritance.`,
        ],
      },
    },
    {
      id: "C06-Q3",
      source: { kind: "authored" },
      stem: t`What do \`B\`'s members \`a\`, \`b\` and \`c\` become in class \`D\`?

\`\`\`cpp
class B {
  int a;
protected:
  int b;
public:
  int c;
};
class D : protected B { };
\`\`\``,
      verify: { kind: "value", inputs: {}, params: { q: "table" } },
      options: [
        { key: "A", text: t`\`a\` private, \`b\` protected, \`c\` public`, correct: false, misconceptionId: "C06-M4", value: "acc_priv_prot_pub" },
        { key: "B", text: t`\`a\` private, \`b\` protected, \`c\` protected`, correct: false, misconceptionId: "C06-M2", value: "acc_priv_prot_prot" },
        { key: "C", text: t`\`a\` not accessible, \`b\` not accessible, \`c\` protected`, correct: false, misconceptionId: "C06-M5", value: "acc_none_none_prot" },
        { key: "D", text: t`\`a\` not accessible, \`b\` protected, \`c\` protected`, correct: true, value: "acc_none_prot_prot" },
      ],
      solution: {
        steps: [
          t`\`a\` comes before any label, so it is private in \`B\`: inherited, but not accessible in \`D\`.`,
          t`In protected mode a protected member stays protected, so \`b\` is protected in \`D\`.`,
          t`A public member becomes protected too, so \`c\` is protected in \`D\`.`,
        ],
      },
    },
    {
      id: "C06-Q4",
      source: { kind: "authored" },
      stem: t`Class \`B\` has a private data member \`a\` and public member functions. Class \`D\` is declared as \`class D : public B\`. Which statement about \`a\` is true?`,
      verify: { kind: "value", inputs: {}, params: { q: "private" } },
      options: [
        { key: "A", text: t`Each \`D\` object holds \`a\`, but \`D\`'s member functions cannot use it by name`, correct: true, value: "a_inherited_hidden" },
        { key: "B", text: t`\`D\` objects do not hold \`a\` at all, because private members are not inherited`, correct: false, misconceptionId: "C06-M1", value: "a_not_inherited" },
        { key: "C", text: t`\`D\`'s member functions can use \`a\` by name, but \`main\` cannot`, correct: false, misconceptionId: "C06-M2", value: "a_derived_only" },
        { key: "D", text: t`\`D\`'s member functions and \`main\` can both use \`a\` by name`, correct: false, misconceptionId: "C06-M3", value: "a_everyone" },
      ],
      solution: {
        steps: [
          t`Every member of \`B\`, private ones too, is inherited: each \`D\` object holds \`a\`.`,
          t`A private member can be used only by \`B\`'s own member functions, and public mode does not open it.`,
          t`So \`D\`'s functions and \`main\` cannot use \`a\` by name; they reach it through \`B\`'s public functions.`,
        ],
      },
    },
    {
      id: "C06-Q5",
      source: { kind: "authored" },
      stem: t`With \`#include <iostream>\` and \`using namespace std;\` at the top, what does this program print?

\`\`\`cpp
class A { public:
  A() { cout << "A"; }
  ~A() { cout << "a"; } };
class B : public A { public:
  B() { cout << "B"; }
  ~B() { cout << "b"; } };
class C : public B { public:
  C() { cout << "C"; }
  ~C() { cout << "c"; } };
int main() { C obj; }
\`\`\``,
      verify: { kind: "value", inputs: {}, params: { q: "ctor_chain" } },
      options: [
        { key: "A", text: t`\`ABCabc\``, correct: false, misconceptionId: "C06-M7", value: "out_ABCabc" },
        { key: "B", text: t`\`ABCcba\``, correct: true, value: "out_ABCcba" },
        { key: "C", text: t`\`Cc\``, correct: false, misconceptionId: "C06-M13", value: "out_Cc" },
        { key: "D", text: t`\`CBAabc\``, correct: false, misconceptionId: "C06-M6", value: "out_CBAabc" },
      ],
      solution: {
        steps: [
          t`This is multilevel: \`C\` from \`B\`, \`B\` from \`A\`. Creating \`obj\` builds the base parts first: \`A\`, \`B\`, \`C\`.`,
          t`\`obj\` is destroyed when \`main\` ends, and destructors run in reverse: \`c\`, \`b\`, \`a\`.`,
          t`So the program prints \`ABCcba\`.`,
        ],
      },
    },
    {
      id: "C06-Q6",
      source: { kind: "authored" },
      stem: t`With \`#include <iostream>\` and \`using namespace std;\` at the top, what does this program print?

\`\`\`cpp
class P { public:
  P() { cout << 1; } };
class Q { public:
  Q() { cout << 2; } };
class R : public Q, public P {
public:
  R() : P() { cout << 3; }
};
int main() { R r; }
\`\`\``,
      verify: { kind: "value", inputs: {}, params: { q: "ctor_multiple" } },
      options: [
        { key: "A", text: t`123`, correct: false, misconceptionId: "C06-M8", value: "123" },
        { key: "B", text: t`13`, correct: false, misconceptionId: "C06-M13", value: "13" },
        { key: "C", text: t`321`, correct: false, misconceptionId: "C06-M6", value: "321" },
        { key: "D", text: t`213`, correct: true, value: "213" },
      ],
      solution: {
        steps: [
          t`\`R\` has two bases, listed as \`public Q, public P\`, so their constructors run in that order: \`Q()\`, then \`P()\`.`,
          t`\`Q()\` runs even though \`R()\` does not name it, and naming \`P()\` in \`R()\`'s list does not move it first.`,
          t`Then the body of \`R()\` runs, so the program prints 213.`,
        ],
      },
    },
  ],
};
