import type { Concept, Figure } from "../../../types.ts";
import { t } from "../../../rawText.ts";

/** Constructor overloading: each declaration is matched to the constructor whose parameters fit its arguments. */
const overloadFigure: Figure = {
  alt: "Two columns. On the right, the three constructors of class point: point(), point(int, int) and point(const point &). On the left, three declarations: point p1;, point p2(3, 4); and point p3(p2);. An arrow joins each declaration to the constructor it calls: no arguments to point(), two ints to point(int, int), an object to the copy constructor.",
  axes: "none",
  view: { x: [0, 30], y: [0, 9.9] },
  elements: [
    { kind: "label", at: [22.5, 8.65], label: "constructors", labelAt: "n", tone: "muted", step: 1 },
    { kind: "box", at: [22.5, 7.4], w: 14, h: 1.6, label: "point()", tone: "good", step: 1 },
    { kind: "box", at: [22.5, 4.6], w: 14, h: 1.6, label: "point(int, int)", tone: "good", step: 1 },
    { kind: "box", at: [22.5, 1.8], w: 14, h: 1.6, label: "point(const point &)", tone: "good", step: 1 },
    { kind: "label", at: [6, 8.65], label: "objects", labelAt: "n", tone: "muted", step: 2 },
    { kind: "box", at: [6, 7.4], w: 10.5, h: 1.6, label: "point p1;", step: 2 },
    { kind: "box", at: [6, 4.6], w: 10.5, h: 1.6, label: "point p2(3, 4);", step: 2 },
    { kind: "box", at: [6, 1.8], w: 10.5, h: 1.6, label: "point p3(p2);", step: 2 },
    { kind: "vector", from: [11.6, 7.4], to: [15.2, 7.4], tone: "accent", step: 2 },
    { kind: "vector", from: [11.6, 4.6], to: [15.2, 4.6], tone: "accent", step: 2 },
    { kind: "vector", from: [11.6, 1.8], to: [15.2, 1.8], tone: "accent", step: 2 },
  ],
};

/** Why the copy constructor takes a reference: by value, making the parameter needs the copy constructor again. */
const copyFigure: Figure = {
  alt: "At the top, A b(a);. To the right, the reference version: A(A &s): s names a, so s is another name for a, then the members are copied once; marked by reference: works. To the left, the value version: A(A s) needs a copy of a, and that copy calls A(A s) again; an arrow loops back from the second box to the first, marked by value: endless, rejected.",
  axes: "none",
  view: { x: [-1, 30], y: [0.8, 10.2] },
  elements: [
    { kind: "box", at: [15, 9.2], w: 9, h: 1.4, label: "A b(a);", tone: "accent", step: 1 },
    { kind: "vector", from: [17.5, 8.5], to: [21, 7.4], tone: "good", step: 2 },
    { kind: "box", at: [23, 6.6], w: 13, h: 1.5, label: "A(A &s): s names a", tone: "good", step: 2 },
    { kind: "vector", from: [23, 5.85], to: [23, 4.35], tone: "good", step: 2 },
    { kind: "box", at: [23, 3.6], w: 12, h: 1.5, label: "copy members once", tone: "good", step: 2 },
    { kind: "label", at: [23, 2.6], label: "by reference: works", labelAt: "s", tone: "good", step: 2 },
    { kind: "vector", from: [12.5, 8.5], to: [9, 7.4], tone: "bad", step: 5 },
    { kind: "box", at: [7.2, 6.6], w: 13.4, h: 1.5, label: "A(A s) needs a copy", tone: "bad", step: 5 },
    { kind: "vector", from: [7.2, 5.85], to: [7.2, 4.35], tone: "bad", step: 5 },
    { kind: "box", at: [7.2, 3.6], w: 13.4, h: 1.5, label: "copy calls A(A s)", tone: "bad", step: 5 },
    { kind: "segment", from: [0.5, 3.6], to: [-0.4, 3.6], tone: "bad", step: 5 },
    { kind: "segment", from: [-0.4, 3.6], to: [-0.4, 6.6], tone: "bad", step: 5 },
    { kind: "vector", from: [-0.4, 6.6], to: [0.5, 6.6], tone: "bad", step: 5 },
    { kind: "label", at: [7.2, 2.6], label: "by value: endless, rejected", labelAt: "s", tone: "bad", step: 5 },
  ],
};

/** Lifetimes of x, y and z declared in that order: each life nests inside the one before it. */
const lifetimeFigure: Figure = {
  alt: "Three bars over a time arrow. Bar x is the longest; bar y starts later and ends earlier; bar z starts last and ends first, so the bars nest. Under the left ends: built x, y, z. Under the right ends: destroyed z, y, x.",
  axes: "none",
  view: { x: [0, 30], y: [-1, 8.4] },
  elements: [
    { kind: "box", at: [15, 7.2], w: 24, h: 1.2, label: "x", tone: "accent", step: 1 },
    { kind: "box", at: [15, 5.4], w: 18, h: 1.2, label: "y", tone: "accent", step: 1 },
    { kind: "box", at: [15, 3.6], w: 12, h: 1.2, label: "z", tone: "accent", step: 1 },
    { kind: "vector", from: [1, 1.8], to: [29, 1.8], tone: "muted", step: 1 },
    { kind: "label", at: [28, 2], label: "time", labelAt: "n", tone: "muted", step: 1 },
    { kind: "label", at: [7, 1.2], label: "built: x, y, z", labelAt: "s", tone: "good", step: 1 },
    { kind: "label", at: [23, 1.2], label: "destroyed: z, y, x", labelAt: "s", tone: "bad", step: 2 },
  ],
};

export const c05: Concept = {
  id: "C05",
  status: "approved",
  hook: {
    prompt: t`With \`#include <iostream>\` and \`using namespace std;\` at the top, the only output statement in \`main\` prints a star. What does this program print?

\`\`\`cpp
class P {
public:
  P() { cout << "("; }
  ~P() { cout << ")"; }
};
int main() {
  P a, b;
  cout << "*";
}
\`\`\``,
    reveal: t`It prints \`((*))\`. Creating \`a\` and \`b\` runs the constructor \`P()\` for each, printing \`((\`. Then \`main\` prints \`*\`. When \`main\` ends, the destructor \`~P()\` runs for \`b\`, then for \`a\`, printing \`))\`. Nobody called either function: they run by themselves.`,
  },
  explanation: {
    intuition: [
      t`A **constructor** is a member function that sets up a new object; a **destructor** clears it away.`,
      t`The constructor has the class's name and runs by itself each time an object is created.`,
      t`So an object can start life with proper values instead of garbage.`,
      t`The destructor is the class's name after a tilde, \`~\`, and runs by itself when the object's life ends.`,
      t`Objects in one block end in the reverse order of their creation: the last one made is the first destroyed.`,
    ],
    formal: [
      {
        title: "What a constructor is",
        points: [
          t`A **constructor** is a member function that gives an object's data its first values when the object is created.`,
          t`It has the same name as its class: class \`A\`'s constructors are named \`A\`, as in \`A()\` or \`A(int x)\`.`,
          t`It has no return type, not even \`void\`, and returns no value.`,
          t`It runs automatically each time an object is created; no call such as \`a.A();\` is written.`,
          t`It is usually declared in the public section, so objects can be created anywhere in the program.`,
          t`It cannot be virtual, and a derived class does not inherit it automatically; inheritance comes later.`,
        ],
      },
      {
        title: "Default and parameterized constructors",
        points: [
          t`A **default constructor** takes no arguments, as \`A()\`; the declaration \`A a;\` calls it.`,
          t`A **parameterized constructor** takes arguments, as \`A(int x)\`, so each object can start with its own values.`,
          t`It is called implicitly, \`A a(5);\`, or explicitly, \`A a = A(5);\`; both create \`a\` from 5.`,
          t`With no constructor declared, the compiler supplies a default one; it does not set \`int\` members, so local objects hold garbage.`,
          t`Once the class declares any constructor, that supplied one is gone: with only \`A(int x)\`, \`A a;\` is an error.`,
          t`Write \`A a;\`, not \`A a();\`: with the brackets, the line declares a function that returns an \`A\`.`,
        ],
      },
      {
        title: "Overloading and default arguments",
        points: [
          t`**Constructor overloading**: a class may declare several constructors, each with a different list of parameters.`,
          t`When an object is created, the compiler calls the one whose parameters match the arguments given.`,
          t`A constructor may have **default arguments**: with \`A(int x, int y = 0)\`, \`A a(4);\` sets \`y\` to 0.`,
          t`Arguments fill the parameters from the left; only the ones left out at the end take their defaults.`,
          t`A constructor whose parameters all have defaults, such as \`A(int x = 0)\`, also serves as the default constructor.`,
          t`Declaring both \`A()\` and \`A(int x = 0)\` makes \`A a;\` ambiguous, so the compiler rejects it.`,
        ],
        figure: overloadFigure,
      },
      {
        title: "The copy constructor",
        points: [
          t`A **copy constructor** creates a new object as a copy of an existing object of the same class.`,
          t`Its parameter is a reference to its own class: \`A(A &s)\`, often \`A(const A &s)\`, which can also copy a temporary or a \`const\` object.`,
          t`It runs for \`A b(a);\` and \`A b = a;\`, and when an object is passed to a function by value.`,
          t`\`b = a;\` between two existing objects is an assignment: no object is created, so no constructor runs.`,
          t`By value, \`A(A s)\` would need a copy of \`a\` for \`s\`, and that copy calls \`A(A s)\` again, without end.`,
          t`So the compiler rejects \`A(A s)\`; if a class declares no copy constructor, it supplies one that copies every member.`,
        ],
        figure: copyFigure,
      },
      {
        title: "Dynamic initialization",
        points: [
          t`**Dynamic initialization** gives an object its first values while the program runs, from values not known when it is compiled.`,
          t`A constructor's arguments may be variables or expressions, such as a value just read by \`cin\`.`,
          t`So \`int r; cin >> r;\` then \`circle c(r);\` builds \`c\` from whatever the user types.`,
          t`With overloaded constructors, the same class can be started from values in different forms.`,
        ],
      },
      {
        title: "Destructors",
        points: [
          t`A **destructor** destroys an object; its name is the class name after a tilde: \`~A()\`.`,
          t`It takes no arguments and has no return type, not even \`void\`.`,
          t`Having no arguments, it cannot be overloaded, so a class has only one destructor.`,
          t`A local object's destructor runs automatically at its block's closing brace, when it goes out of scope; one made with \`new\` is destroyed by \`delete\`.`,
          t`It releases what the constructor took: memory got with \`new\` is given back with \`delete\`.`,
          t`A class that declares no destructor gets one supplied by the compiler.`,
        ],
      },
      {
        title: "Order of creation and destruction",
        points: [
          t`Objects are created, and their constructors run, in the order they are declared: \`x\`, \`y\`, then \`z\`.`,
          t`At the end of their block they are destroyed in the reverse order: \`z\`, \`y\`, then \`x\`.`,
          t`The last object created is the first destroyed, so each life sits inside the one before it.`,
          t`An object declared in an inner block \`{ }\` is destroyed at that block's \`}\`, before the lines after it run.`,
          t`Objects declared in \`main\` are destroyed when \`main\` ends, after its last statement.`,
        ],
        figure: lifetimeFigure,
      },
    ],
    worked: {
      prompt: t`Write a C++ program that reads a number while it runs and finds its factorial through a constructor.

The program uses standard C++ (\`#include <iostream>\`, \`using namespace std;\`, \`int main()\`). Older Turbo C++ papers write \`#include <iostream.h>\` and \`void main()\` instead.`,
      steps: [
        t`Start the class with its private data: \`class factorial {\` then \`int n; long fact;\`.`,
        t`After \`public:\`, write the constructor \`factorial(int x)\`: the class's name, no return type. Its body starts \`n = x; fact = 1;\`.`,
        t`Still in the constructor, multiply: \`for (int i = 1; i <= n; i++)\` with the body \`fact = fact * i;\`.`,
        t`Add \`void display() { cout << fact; }\` and close the class with \`};\`.`,
        t`In \`main\`, read \`int num; cin >> num;\`, then create \`factorial f(num);\` and call \`f.display();\`: for 6 it prints 720.`,
      ],
      answer: t`The constructor \`factorial(int x)\` computes the factorial when \`f\` is created. Its argument \`num\` is known only at run time, so this is dynamic initialization.`,
    },
    visualSpec: t`Step through a short program: each declaration lights up the constructor it calls and starts a bar on an object timeline, and each closing brace ends the open bars in reverse order, showing the destructor's message.`,
  },
  misconceptions: [
    {
      id: "C05-M1",
      mistake: "Thinks a constructor's return type is void, since it returns no value.",
      remediation: t`A constructor has **no** return type, not even \`void\`: it is written \`A()\`, never \`void A()\`. Writing \`void A()\` inside class \`A\` is an error, because a constructor may not have a return type.`,
      fallback: { kind: "none" },
    },
    {
      id: "C05-M2",
      mistake: "Thinks a constructor must be called by the program after the object is created, like other member functions.",
      remediation: t`A constructor runs **automatically** at the moment an object is created: \`A a;\` or \`A a(5);\` calls it. You never write a call such as \`a.A();\`.`,
      fallback: { kind: "concept", id: "C03" },
    },
    {
      id: "C05-M3",
      mistake: "Thinks a destructor can be overloaded like a constructor, one for each constructor.",
      remediation: t`A destructor takes no arguments, so there is no parameter list to vary: a class has exactly **one** destructor, \`~A()\`, whichever constructor made the object.`,
      fallback: { kind: "none" },
    },
    {
      id: "C05-M4",
      mistake: "Thinks objects are destroyed in the same order in which they were created.",
      remediation: t`Destruction runs in the **reverse** order of creation: the last object created is the first destroyed. So after \`T a, b;\`, \`b\`'s destructor runs before \`a\`'s.`,
      fallback: { kind: "none" },
    },
    {
      id: "C05-M5",
      mistake: "Thinks every object lives until the end of main, even one created inside an inner block.",
      remediation: t`An object lives only until the end of the block it is declared in. One made inside \`{ }\` is destroyed at that \`}\`, before the lines after the block run.`,
      fallback: { kind: "ext", topic: "scope of a variable in a block" },
    },
    {
      id: "C05-M6",
      mistake: "Thinks a destructor runs only when the program calls it.",
      remediation: t`Like a constructor, a destructor runs **automatically**: when an object goes out of scope, its destructor is called without any line asking for it.`,
      fallback: { kind: "none" },
    },
    {
      id: "C05-M7",
      mistake: "Thinks an object declared without arguments, as A p;, gets no constructor call.",
      remediation: t`Every object creation calls a constructor. \`A p;\` passes no arguments, so it calls the **default constructor** \`A()\`.`,
      fallback: { kind: "none" },
    },
    {
      id: "C05-M8",
      mistake: "Thinks A s = q; is an assignment, so no constructor runs.",
      remediation: t`\`A s = q;\` creates the new object \`s\` from \`q\`: that is initialization, so the **copy constructor** runs. The \`=\` here is not the assignment operator.`,
      fallback: { kind: "none" },
    },
    {
      id: "C05-M9",
      mistake: "Thinks assigning one existing object to another, as p = r;, calls the copy constructor.",
      remediation: t`\`p = r;\` copies values into \`p\`, which already exists: no object is created, so no constructor runs. The copy constructor runs only when a new object is made from another.`,
      fallback: { kind: "none" },
    },
    {
      id: "C05-M10",
      mistake: "Thinks a copy constructor could take its argument by value; the reference only saves time.",
      remediation: t`\`A(A s)\` is rejected, not just slow: passing \`s\` by value needs a copy, and making that copy calls the copy constructor again, without end. The reference passes the object itself, with no copy.`,
      fallback: { kind: "ext", topic: "pass by value and pass by reference" },
    },
    {
      id: "C05-M11",
      mistake: "Thinks the copy constructor's parameter is a reference so that it can change the original object.",
      remediation: t`The reference is there to avoid copying the argument, which would call the copy constructor again without end. A copy constructor should not change the original; \`const A &s\` even forbids it.`,
      fallback: { kind: "ext", topic: "pass by value and pass by reference" },
    },
    {
      id: "C05-M12",
      mistake: "Thinks destroying a copy passed by value would also destroy the original object.",
      remediation: t`A copy is a separate object: destroying it leaves the original alone. The real problem with \`A(A s)\` is that making the copy \`s\` calls the copy constructor again, without end.`,
      fallback: { kind: "ext", topic: "pass by value and pass by reference" },
    },
    {
      id: "C05-M13",
      mistake: "Thinks the compiler supplies a default constructor even when the class declares a constructor of its own.",
      remediation: t`The compiler supplies a default constructor **only** when the class declares no constructor at all. Once \`B(int x)\` is declared, \`B b3;\` has no constructor to call and is an error.`,
      fallback: { kind: "none" },
    },
    {
      id: "C05-M14",
      mistake: "Thinks the compiler always supplies a default constructor, one that sets every data member to 0.",
      remediation: t`A supplied default constructor exists only if the class declares no constructor, and even then it does not set \`int\` members. Here \`B(int x)\` is declared, so \`B b3;\` is an error.`,
      fallback: { kind: "none" },
    },
    {
      id: "C05-M15",
      mistake: "Thinks a class must declare its own copy constructor before an object can be made from another.",
      remediation: t`If a class declares no copy constructor, the compiler supplies one that copies every member, even when other constructors are declared. So \`B b2(b1);\` compiles.`,
      fallback: { kind: "none" },
    },
    {
      id: "C05-M16",
      mistake: "Thinks a parameter with a default value always takes the default, even when an argument is passed.",
      remediation: t`A default value is used only when the argument is left out. In \`R p(3)\`, the 3 is passed, so \`a\` is 3; only \`b\`, left out, takes its default 2.`,
      fallback: { kind: "none" },
    },
    {
      id: "C05-M17",
      mistake: "Thinks a single argument fills the last parameter, leaving the first one to its default.",
      remediation: t`Arguments fill the parameters **from the left**. In \`R p(3)\`, 3 goes to the first parameter, \`a\`; the parameters left out at the end take their defaults.`,
      fallback: { kind: "none" },
    },
    {
      id: "C05-M18",
      mistake: "Thinks a constructor whose parameters all have default values cannot serve as the default constructor.",
      remediation: t`When every parameter has a default, the constructor can be called with no arguments at all, so it serves as the default constructor: \`R q;\` gets \`a = 1\` and \`b = 2\`.`,
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C05-Q1",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/c-programming/2024 March 5dc6321d" },
      stem: t`Which statement about constructors and destructors in C++ is true?`,
      verify: { kind: "value", inputs: {}, params: { q: "rules" } },
      options: [
        { key: "A", text: t`A constructor must have the return type \`void\`, since it returns no value.`, correct: false, misconceptionId: "C05-M1", value: "ctor_void" },
        { key: "B", text: t`A constructor has the same name as its class and may take arguments.`, correct: true, value: "ctor_name_args" },
        { key: "C", text: t`A constructor runs only when the program calls it, as in \`a.A();\`.`, correct: false, misconceptionId: "C05-M2", value: "ctor_called" },
        { key: "D", text: t`A class may have several destructors, one for each of its constructors.`, correct: false, misconceptionId: "C05-M3", value: "dtor_overloaded" },
      ],
      solution: {
        steps: [
          t`A constructor has the class's name, may take arguments, and has no return type, not even \`void\`.`,
          t`It runs automatically when an object is created; no call such as \`a.A();\` is written.`,
          t`A destructor takes no arguments, so it cannot be overloaded: a class has only one.`,
        ],
      },
    },
    {
      id: "C05-Q2",
      source: { kind: "authored" },
      stem: t`With \`#include <iostream>\` and \`using namespace std;\` at the top, what does this program print?

\`\`\`cpp
class T {
  int n;
public:
  T(int x) {
    n = x;
    cout << "C" << n << " ";
  }
  ~T()
    { cout << "D" << n << " "; }
};
int main() {
  T a(1), b(2);
  { T c(3); }
  T d(4);
}
\`\`\``,
      verify: { kind: "value", inputs: {}, params: { q: "order" } },
      options: [
        { key: "A", text: t`\`C1 C2 C3 D3 C4 D1 D2 D4\``, correct: false, misconceptionId: "C05-M4", value: "out_c1c2c3d3c4d1d2d4" },
        { key: "B", text: t`\`C1 C2 C3 C4\``, correct: false, misconceptionId: "C05-M6", value: "out_c1c2c3c4" },
        { key: "C", text: t`\`C1 C2 C3 C4 D4 D3 D2 D1\``, correct: false, misconceptionId: "C05-M5", value: "out_c1c2c3c4d4d3d2d1" },
        { key: "D", text: t`\`C1 C2 C3 D3 C4 D4 D2 D1\``, correct: true, value: "out_c1c2c3d3c4d4d2d1" },
      ],
      solution: {
        steps: [
          t`\`a\`, \`b\` and then \`c\` are created in order, printing \`C1 C2 C3\`.`,
          t`\`c\` lives only in the inner block, so it is destroyed at its \`}\`: \`D3\`. Then \`d\` is created: \`C4\`.`,
          t`When \`main\` ends, \`d\`, \`b\`, \`a\` are destroyed in reverse order: \`D4 D2 D1\`.`,
          t`So the output is \`C1 C2 C3 D3 C4 D4 D2 D1\`.`,
        ],
      },
    },
    {
      id: "C05-Q3",
      source: { kind: "authored" },
      stem: t`With \`#include <iostream>\` and \`using namespace std;\` at the top, what does this program print?

\`\`\`cpp
class A {
public:
  A() { cout << "D"; }
  A(int) { cout << "P"; }
  A(const A &) { cout << "C"; }
};
int main() {
  A p, q(5);
  A r(q);
  A s = q;
  p = r;
}
\`\`\``,
      verify: { kind: "value", inputs: {}, params: { q: "which" } },
      options: [
        { key: "A", text: t`\`DPCC\``, correct: true, value: "out_dpcc" },
        { key: "B", text: t`\`DPC\``, correct: false, misconceptionId: "C05-M8", value: "out_dpc" },
        { key: "C", text: t`\`PCC\``, correct: false, misconceptionId: "C05-M7", value: "out_pcc" },
        { key: "D", text: t`\`DPCCC\``, correct: false, misconceptionId: "C05-M9", value: "out_dpccc" },
      ],
      solution: {
        steps: [
          t`\`A p\` has no arguments, so the default constructor prints \`D\`; \`q(5)\` passes an \`int\`: \`P\`.`,
          t`\`A r(q);\` and \`A s = q;\` each create a new object from \`q\`, so the copy constructor prints \`C\` twice.`,
          t`\`p = r;\` assigns to an object that already exists: no constructor runs.`,
          t`So the program prints \`DPCC\`.`,
        ],
      },
    },
    {
      id: "C05-Q4",
      source: { kind: "authored" },
      stem: t`Class \`A\` declares its copy constructor as \`A(A &s)\`. Why must the parameter be a reference, and not \`A(A s)\`?`,
      verify: { kind: "value", inputs: {}, params: { q: "copyref" } },
      options: [
        { key: "A", text: t`A reference only saves time; \`A(A s)\` would work the same, just more slowly.`, correct: false, misconceptionId: "C05-M10", value: "ref_speed_only" },
        { key: "B", text: t`The reference lets the constructor change the original object while it copies it.`, correct: false, misconceptionId: "C05-M11", value: "ref_change_original" },
        { key: "C", text: t`Passing \`s\` by value would need a copy, which calls the copy constructor again, without end.`, correct: true, value: "ref_endless_copy" },
        { key: "D", text: t`A copy passed by value is destroyed when the constructor ends, which would destroy the original too.`, correct: false, misconceptionId: "C05-M12", value: "ref_destroy_original" },
      ],
      solution: {
        steps: [
          t`An argument passed by value is copied into the parameter, and copying an \`A\` is the copy constructor's job.`,
          t`So \`A(A s)\` would call itself to make \`s\`, and that call needs another copy, without end.`,
          t`The compiler rejects it; the reference \`A &s\` passes the object itself, with no copy.`,
        ],
      },
    },
    {
      id: "C05-Q5",
      source: { kind: "authored" },
      stem: t`What happens when this program is compiled?

\`\`\`cpp
class B {
  int k;
public:
  B(int x) { k = x; }
};
int main() {
  B b1(4);
  B b2(b1);
  B b3;
}
\`\`\``,
      verify: { kind: "value", inputs: {}, params: { q: "supplied" } },
      options: [
        { key: "A", text: t`It compiles; the compiler's default constructor leaves \`b3.k\` unpredictable.`, correct: false, misconceptionId: "C05-M13", value: "runs_garbage" },
        { key: "B", text: t`It does not compile: \`B b3;\` needs a default constructor, and \`B\` has none.`, correct: true, value: "rejects_b3" },
        { key: "C", text: t`It compiles; the compiler's default constructor sets \`b3.k\` to 0.`, correct: false, misconceptionId: "C05-M14", value: "runs_zero" },
        { key: "D", text: t`It does not compile: \`B b2(b1);\` and \`B b3;\` both need a constructor \`B\` lacks.`, correct: false, misconceptionId: "C05-M15", value: "rejects_b2_b3" },
      ],
      solution: {
        steps: [
          t`\`B b1(4);\` calls the declared constructor \`B(int x)\`.`,
          t`\`B\` declares no copy constructor, so the compiler supplies one, and \`B b2(b1);\` compiles.`,
          t`\`B\` does declare a constructor, so the compiler supplies no default one: \`B b3;\` is the one error.`,
        ],
      },
    },
    {
      id: "C05-Q6",
      source: { kind: "authored" },
      stem: t`With \`#include <iostream>\` and \`using namespace std;\` at the top, what does this program print?

\`\`\`cpp
class R {
  int l, w;
public:
  R(int a = 1, int b = 2) {
    l = a; w = b;
  }
  int area() { return l * w; }
};
int main() {
  R p(3), q;
  cout << p.area() + q.area();
}
\`\`\``,
      verify: { kind: "value", inputs: {}, params: { q: "defaults" } },
      options: [
        { key: "A", text: t`5`, correct: false, misconceptionId: "C05-M17", value: "5" },
        { key: "B", text: t`4`, correct: false, misconceptionId: "C05-M16", value: "4" },
        { key: "C", text: t`It does not compile: \`R q;\` needs a constructor with no parameters.`, correct: false, misconceptionId: "C05-M18", value: "error_no_default" },
        { key: "D", text: t`8`, correct: true, value: "8" },
      ],
      solution: {
        steps: [
          t`\`R p(3)\`: the 3 fills the first parameter, \`a\`; \`b\` is left out and takes 2. Its area is 3 × 2 = 6.`,
          t`\`R q;\` passes nothing; every parameter has a default, so the constructor runs with 1 and 2. Area 1 × 2 = 2.`,
          t`So the program prints 6 + 2 = 8.`,
        ],
      },
    },
  ],
};
