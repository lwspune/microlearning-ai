import type { Concept, Figure } from "../../../types.ts";
import { t } from "../../../rawText.ts";

/** The two kinds of polymorphism in C++: compile time (function and operator overloading) and run time (virtual functions). */
const kindsFigure: Figure = {
  alt: "A tree. At the top, polymorphism. It splits into compile time (early binding) and run time (late binding). Under compile time hang function overloading and operator overloading; under run time hang virtual functions.",
  axes: "none",
  view: { x: [0, 33], y: [0, 10] },
  elements: [
    { kind: "box", at: [16.5, 8.8], w: 12, h: 1.6, label: "polymorphism", tone: "accent", step: 1 },
    { kind: "box", at: [8.5, 5.8], w: 15, h: 1.6, label: "compile time (early)", step: 2 },
    { kind: "segment", from: [13.5, 8], to: [9.5, 6.6], step: 2 },
    { kind: "segment", from: [2.2, 5], to: [2.2, 3.4], step: 3 },
    { kind: "segment", from: [2.2, 3.4], to: [3.5, 3.4], step: 3 },
    { kind: "box", at: [11, 3.4], w: 15, h: 1.5, label: "function overloading", tone: "good", step: 3 },
    { kind: "segment", from: [2.2, 3.4], to: [2.2, 1.2], step: 4 },
    { kind: "segment", from: [2.2, 1.2], to: [3.5, 1.2], step: 4 },
    { kind: "box", at: [11, 1.2], w: 15, h: 1.5, label: "operator overloading", tone: "good", step: 4 },
    { kind: "box", at: [26.2, 5.8], w: 11.8, h: 1.6, label: "run time (late)", step: 5 },
    { kind: "segment", from: [19.5, 8], to: [25.2, 6.6], step: 5 },
    { kind: "segment", from: [26.2, 5], to: [26.2, 4.15], step: 6 },
    { kind: "box", at: [26.2, 3.4], w: 12.6, h: 1.5, label: "virtual functions", tone: "good", step: 6 },
  ],
};

/** How x + y and -x turn into calls: one argument fewer for a member than for a friend. */
const callFigure: Figure = {
  alt: "A small table. Columns: member and friend. Row x + y: x.operator+(y), with 1 argument, and operator+(x, y), with 2 arguments. Row -x: x.operator-(), with no argument, and operator-(x), with 1 argument.",
  axes: "none",
  view: { x: [0, 32], y: [0, 10] },
  elements: [
    { kind: "label", at: [13, 9.2], label: "member", labelAt: "n", tone: "muted", step: 1 },
    { kind: "label", at: [25.5, 9.2], label: "friend", labelAt: "n", tone: "muted", step: 1 },
    { kind: "label", at: [0.6, 7.4], label: "x + y", labelAt: "e", tone: "accent", step: 3 },
    { kind: "box", at: [13, 7.4], w: 11, h: 1.6, label: "x.operator+(y)", step: 3 },
    { kind: "label", at: [13, 6.3], label: "1 argument", labelAt: "s", tone: "muted", step: 3 },
    { kind: "box", at: [25.5, 7.4], w: 11.5, h: 1.6, label: "operator+(x, y)", step: 3 },
    { kind: "label", at: [25.5, 6.3], label: "2 arguments", labelAt: "s", tone: "muted", step: 3 },
    { kind: "label", at: [0.6, 3.1], label: "-x", labelAt: "e", tone: "accent", step: 4 },
    { kind: "box", at: [13, 3.1], w: 11, h: 1.6, label: "x.operator-()", step: 4 },
    { kind: "label", at: [13, 2.0], label: "no argument", labelAt: "s", tone: "muted", step: 4 },
    { kind: "box", at: [25.5, 3.1], w: 11.5, h: 1.6, label: "operator-(x)", step: 4 },
    { kind: "label", at: [25.5, 2.0], label: "1 argument", labelAt: "s", tone: "muted", step: 4 },
  ],
};

/** A base-class pointer to a derived object: without virtual, p->show() runs A's version. */
const pointerFigure: Figure = {
  alt: "A box A *p with an arrow to object b of class B, drawn as a shaded block with two parts: an A part holding A::show() and a B part holding B::show(). A second arrow from p goes to the A part, and a note says p->show() runs A::show() when show is not virtual.",
  axes: "none",
  view: { x: [0, 30], y: [0, 10] },
  elements: [
    { kind: "box", at: [4, 5.5], w: 6, h: 1.6, label: "A *p", step: 1 },
    { kind: "area", points: [[12, 2.4], [28, 2.4], [28, 8.4], [12, 8.4]], tone: "muted", step: 1 },
    { kind: "label", at: [20, 8.6], label: "object b of class B", labelAt: "n", step: 1 },
    { kind: "vector", from: [7, 5.1], to: [11.9, 5.4], step: 1 },
    { kind: "box", at: [20, 6.9], w: 13, h: 1.6, label: "A part: A::show()", step: 2 },
    { kind: "box", at: [20, 3.9], w: 13, h: 1.6, label: "B part: B::show()", step: 4 },
    { kind: "vector", from: [7, 6.1], to: [13.4, 7.1], tone: "good", step: 5 },
    { kind: "label", at: [15, 1.6], label: "p->show() runs A::show() (show not virtual)", labelAt: "s", tone: "good", step: 5 },
  ],
};

/** A virtual function: one call through p runs the version of whichever object p points to. */
const virtualFigure: Figure = {
  alt: "At the top, A: virtual void show(). A box A *p on the left with arrows to three objects, of classes A, B and C. Beside each object, what p->show() runs for it: A::show(), B::show() and C::show().",
  axes: "none",
  view: { x: [0, 30], y: [0, 11] },
  elements: [
    { kind: "label", at: [15, 10.6], label: "in A: virtual void show();", labelAt: "s", tone: "muted", step: 1 },
    { kind: "box", at: [4, 5.2], w: 6, h: 1.6, label: "A *p", step: 2 },
    { kind: "box", at: [14, 5.2], w: 8, h: 1.6, label: "B object", step: 2 },
    { kind: "vector", from: [7, 5.2], to: [9.9, 5.2], tone: "accent", step: 2 },
    { kind: "label", at: [18.6, 5.2], label: "runs B::show()", labelAt: "e", tone: "accent", step: 2 },
    { kind: "box", at: [14, 8.0], w: 8, h: 1.6, label: "A object", step: 3 },
    { kind: "vector", from: [7, 5.8], to: [9.9, 7.8], dashed: true, step: 3 },
    { kind: "label", at: [18.6, 8.0], label: "runs A::show()", labelAt: "e", step: 3 },
    { kind: "box", at: [14, 2.4], w: 8, h: 1.6, label: "C object", step: 3 },
    { kind: "vector", from: [7, 4.6], to: [9.9, 2.6], dashed: true, step: 3 },
    { kind: "label", at: [18.6, 2.4], label: "runs C::show()", labelAt: "e", step: 3 },
  ],
};

/** An abstract class: shape has a pure virtual area(); no shape object, but circle and square objects and shape pointers. */
const abstractFigure: Figure = {
  alt: "A box shape: area() = 0, marked abstract class. Arrows lead down from it to two derived classes, circle: area() and square: area(). Beside shape, shape s; is marked error; between the classes, shape *p = &c; is marked OK.",
  axes: "none",
  view: { x: [0, 32], y: [0, 10.6] },
  elements: [
    { kind: "box", at: [9, 8.2], w: 14, h: 1.6, label: "shape: area() = 0", tone: "accent", step: 1 },
    { kind: "label", at: [9, 9.2], label: "abstract class", labelAt: "n", tone: "muted", step: 3 },
    { kind: "label", at: [25, 8.2], label: "error: shape s;", tone: "bad", step: 4 },
    { kind: "box", at: [6, 2.2], w: 11, h: 1.6, label: "circle: area()", tone: "good", step: 5 },
    { kind: "box", at: [18, 2.2], w: 11, h: 1.6, label: "square: area()", tone: "good", step: 5 },
    { kind: "vector", from: [7, 7.4], to: [6, 3.3], step: 5 },
    { kind: "vector", from: [12, 7.4], to: [17.6, 3.3], step: 5 },
    { kind: "label", at: [24, 5.2], label: "OK: shape *p = &c;", tone: "good", step: 5 },
  ],
};

export const c07: Concept = {
  id: "C07",
  status: "approved",
  hook: {
    prompt: t`Class \`dog\` is derived from class \`animal\`, and both have a \`sound()\` function. The pointer \`p\` points to a \`dog\`. What does \`p->sound();\` print? (\`<iostream>\` is included, with \`using namespace std;\`.)

\`\`\`cpp
class animal {
public:
  void sound() { cout << "Sound"; }
};
class dog : public animal {
public:
  void sound() { cout << "Woof"; }
};
int main() {
  dog d;
  animal *p = &d;
  p->sound();
}
\`\`\``,
    reveal: t`It prints \`Sound\`. \`sound()\` is not virtual, so the compiler links the call by the pointer's type, \`animal *\`, before the program runs. Write \`virtual void sound()\` in \`animal\`, and the same call prints \`Woof\`: the function is then chosen while the program runs, from the object \`p\` points to.`,
  },
  explanation: {
    intuition: [
      t`**Polymorphism** means one name with many forms; in C++ the question is when the right form is picked.`,
      t`When the compiler picks it from the types it sees, it is compile-time polymorphism: **overloading**.`,
      t`**Operator overloading** lets an operator such as \`+\` work on objects of your own class, as it does on numbers.`,
      t`When it is picked while the program runs, from the object a pointer reaches, it is run-time polymorphism.`,
      t`C++ gets that from a pointer to the base class and a **virtual function**.`,
      t`So one line, \`p->show();\`, can run a different \`show()\` each time it is reached.`,
    ],
    formal: [
      {
        title: "Compile time and run time",
        points: [
          t`C++ has two kinds of polymorphism, told apart by when a call is matched to the function that runs.`,
          t`In **compile-time polymorphism** the compiler makes the match: this is early, or static, binding.`,
          t`**Function overloading**, several functions with one name and different arguments, is compile-time.`,
          t`**Operator overloading**, an operator given a meaning for a class's objects, is compile-time too.`,
          t`In **run-time polymorphism** the match is made while the program runs: late, or dynamic, binding.`,
          t`C++ does it with **virtual functions**, called through a pointer (or reference) to the base class.`,
        ],
        figure: kindsFigure,
      },
      {
        title: "The operator function",
        points: [
          t`**Operator overloading** gives an existing operator an extra meaning for the objects of a class.`,
          t`Its meaning for basic types such as \`int\` stays as it was.`,
          t`The new meaning is written in an **operator function**, named by the keyword \`operator\` and the symbol, as \`operator+\`.`,
          t`For a member, the general form is \`type name::operator op(args)\`, defined like any other member function.`,
          t`Once it exists, writing \`a + b\` with two objects of the class calls it.`,
        ],
      },
      {
        title: "Member or friend",
        points: [
          t`An operator function is either a member function of the class or a **friend** function of it.`,
          t`A member is called through its left operand, so it takes one argument fewer than a friend.`,
          t`Binary: \`x + y\` means \`x.operator+(y)\` for a member and \`operator+(x, y)\` for a friend.`,
          t`Unary: \`-x\` means \`x.operator-()\` for a member and \`operator-(x)\` for a friend.`,
          t`A friend allows a basic-type left operand, as in \`2 * v\`; a member needs an object on the left.`,
          t`\`=\`, \`()\`, \`[]\` and \`->\` can be overloaded only by member functions, never by friends.`,
        ],
        figure: callFigure,
      },
      {
        title: "Unary operators",
        points: [
          t`A **unary** operator has one operand, as in \`-x\` or \`++x\`.`,
          t`As a member, \`void operator-()\` takes no argument and works on the calling object's own data.`,
          t`So \`-s;\` calls \`s.operator-()\`, which may change the sign of each of \`s\`'s members.`,
          t`Prefix \`++x\` calls \`operator++()\`; postfix \`x++\` calls \`operator++(int)\`.`,
          t`That \`int\` is a **dummy argument**: the compiler passes 0, it is normally left unused, and it only tells the compiler which form is meant.`,
          t`Written as usual, prefix returns the object after the change, and postfix a copy saved before it.`,
        ],
      },
      {
        title: "Binary operators",
        points: [
          t`A **binary** operator has two operands, as in \`p1 + p2\`.`,
          t`As a member, \`point operator+(point q);\` takes one argument: the right operand.`,
          t`In \`p3 = p1 + p2;\`, \`p1\` calls the function and \`p2\` is passed as \`q\`.`,
          t`Inside it, \`x\` means \`p1.x\` and \`q.x\` means \`p2.x\`.`,
          t`It builds a new object holding the sum and returns it, so \`p1\` and \`p2\` stay as they were.`,
        ],
      },
      {
        title: "Rules of operator overloading",
        points: [
          t`Only existing operators can be overloaded; a new symbol such as \`**\` cannot be made.`,
          t`At least one operand must be of a user-defined type, such as a class, so \`+\` on two \`int\` values cannot be redefined.`,
          t`An overloaded operator keeps its precedence, its associativity and its number of operands: \`*\` still goes before \`+\`.`,
          t`These cannot be overloaded at all: \`::\` (scope resolution), \`.\` (member access) and \`.*\` (pointer to member).`,
          t`Nor can \`?:\` (the conditional operator) or \`sizeof\`.`,
          t`Most others can, including \`[]\`, \`()\`, \`<<\` and \`++\`; \`cout <<\` itself uses an overloaded \`<<\`.`,
        ],
      },
      {
        title: "The this pointer",
        points: [
          t`Every ordinary (non-static) member function gets a hidden pointer, \`this\`, holding the address of the object that called it.`,
          t`In \`a.show()\`, \`this\` points to \`a\`; in \`b.show()\`, it points to \`b\`.`,
          t`So inside a member function, \`x = 5;\` means the same as \`this->x = 5;\`.`,
          t`\`this->\` reaches a member hidden by an argument of the same name: \`this->a = a;\`.`,
          t`\`*this\` is the calling object itself, so \`return *this;\` returns it, as a prefix \`++\` usually does.`,
          t`A friend function or a static member function is not called through an object, so it has no \`this\`.`,
        ],
      },
      {
        title: "Base-class pointers",
        points: [
          t`A pointer to a base class may hold the address of a derived-class object: \`A *p = &b;\`, with \`B\` derived publicly from \`A\`.`,
          t`This is safe because a \`B\` object contains everything an \`A\` object has.`,
          t`Through \`p\`, only the members that \`A\` declares can be used.`,
          t`Say \`B\` redefines \`A\`'s \`show()\`, and \`show()\` is not virtual.`,
          t`Then \`p->show()\` runs \`A::show()\`: the compiler goes by the pointer's type, not the object (early binding).`,
          t`The reverse fails: a \`B *\` pointer cannot hold the address of an \`A\` object without a cast.`,
        ],
        figure: pointerFigure,
      },
      {
        title: "Virtual functions",
        points: [
          t`A **virtual function** is a base-class member function declared with the keyword \`virtual\`, as \`virtual void show();\`.`,
          t`A call through a base-class pointer then runs the version belonging to the object pointed to.`,
          t`The choice is made while the program runs, so one line \`p->show();\` can run \`A\`'s, \`B\`'s or \`C\`'s version.`,
          t`A derived class's version must have the same name and argument types; with other arguments it is a separate function.`,
          t`\`virtual\` is needed in the base class only; the function stays virtual in every derived class.`,
          t`Called through an object, as \`b.show()\`, the object's own class decides anyway; \`virtual\` matters for pointers and references.`,
        ],
        figure: virtualFigure,
      },
      {
        title: "Pure virtual and abstract classes",
        points: [
          t`A **pure virtual function** has \`= 0\` in place of a body: \`virtual float area() = 0;\`.`,
          t`The \`= 0\` is not a value: it says this class need not give the function a body, and derived classes supply one.`,
          t`A class with at least one pure virtual function is an **abstract class**.`,
          t`No object of an abstract class can be created: \`shape s;\` is an error.`,
          t`Pointers to it are allowed; they point to objects of derived classes that define \`area()\`.`,
          t`A derived class that leaves any pure virtual function undefined is abstract too.`,
        ],
        figure: abstractFigure,
      },
      {
        title: "Virtual destructors",
        points: [
          t`A **destructor**, such as \`~A()\`, is the member function that runs when an object is destroyed.`,
          t`Say \`p\` is an \`A *\` pointing to a \`B\` object made with \`new\` while the program runs.`,
          t`For \`delete p;\` to destroy it properly, \`A\` needs a virtual destructor: \`virtual ~A()\`.`,
          t`Then \`~B()\` runs first and \`~A()\` after it, so the derived part is cleaned up too.`,
          t`A destructor can be virtual; a constructor cannot.`,
        ],
      },
    ],
    worked: {
      prompt: t`Write a C++ program with a class \`point\` holding \`x\` and \`y\`, and a member function that overloads \`+\`, so that \`p3 = p1 + p2;\` adds two points. Show \`p3\` for \`p1\` = (3, 2) and \`p2\` = (1, 4).

The program uses standard C++ (\`#include <iostream>\`, \`using namespace std;\`, \`int main()\`). Older Turbo C++ papers write \`#include <iostream.h>\` and \`void main()\` instead.`,
      steps: [
        t`Start the class with its private data and a setter: \`class point {\`, \`int x, y;\`, \`public:\`, then \`void set(int a, int b) { x = a; y = b; }\`.`,
        t`Declare the operator function as a member, with one argument for the right operand: \`point operator+(point q);\`.`,
        t`Add \`void show() { cout << x << ", " << y; }\` and close the class with \`};\`.`,
        t`Outside the class, define \`point point::operator+(point q)\` with the body \`{ point r; r.x = x + q.x;\` then \`r.y = y + q.y; return r; }\`.`,
        t`In \`main\`, make \`point p1, p2, p3;\`, call \`p1.set(3, 2);\` and \`p2.set(1, 4);\`, then \`p3 = p1 + p2; p3.show();\` prints \`4, 6\`.`,
      ],
      answer: t`\`operator+\` is a member taking one \`point\`: in \`p1 + p2\`, \`p1\` calls it and \`p2\` is \`q\`, and the new point \`r\`, (4, 6), is returned into \`p3\`.`,
    },
    visualSpec: t`Point a base-class pointer at objects of different classes: drag the arrow from object to object and toggle virtual on the base function, and the line p->show() lights the version that runs, the pointer's class without virtual, the object's class with it.`,
  },
  misconceptions: [
    {
      id: "C07-M1",
      mistake: "Thinks operator overloading is run-time polymorphism, the operator's meaning being picked while the program runs.",
      remediation: t`Operator overloading is compile-time: the compiler sees the operands' types and picks the operator function then. A choice made while the program runs needs a virtual function called through a base-class pointer.`,
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C07-M2",
      mistake: "Thinks a base-class pointer to a derived object runs the derived version of a redefined function even without virtual.",
      remediation: t`Without \`virtual\`, the compiler links \`p->f()\` by the pointer's type, so a base-class pointer runs the base version even when it points to a derived object. Only a virtual function is chosen by the object.`,
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C07-M3",
      mistake: "Thinks the pointer's type decides every call, even for a virtual function.",
      remediation: t`When the function is \`virtual\`, a call through a base-class pointer runs the version of the object pointed to, chosen while the program runs. The pointer's type decides only for a function that is not virtual.`,
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C07-M4",
      mistake: "Swaps the two rules: thinks a virtual function is linked by the pointer's type and a plain one by the object.",
      remediation: t`It is the other way round: a call through a base-class pointer to a function that is not virtual is linked by the pointer's type, and a virtual function is chosen by the object pointed to.`,
      fallback: { kind: "none" },
    },
    {
      id: "C07-M5",
      mistake: "Thinks a new operator symbol, such as **, can be created by overloading.",
      remediation: t`Only operators C++ already has can be overloaded; a new symbol such as \`**\` cannot be made. A power needs a named function, such as \`power()\`.`,
      fallback: { kind: "none" },
    },
    {
      id: "C07-M6",
      mistake: "Thinks overloading can change what an operator does to basic types such as int.",
      remediation: t`An overloaded operator needs at least one operand that is an object of a class. \`+\` on two \`int\` values keeps its built-in meaning and cannot be redefined.`,
      fallback: { kind: "none" },
    },
    {
      id: "C07-M7",
      mistake: "Thinks a member function that overloads a binary operator takes two arguments, one per operand.",
      remediation: t`A member operator function is called through its left operand, so for a binary operator it takes one argument, the right operand. Only a friend takes two.`,
      fallback: { kind: "none" },
    },
    {
      id: "C07-M8",
      mistake: "Confuses the operators a friend cannot overload (=, (), [], ->) with those that cannot be overloaded at all.",
      remediation: t`\`=\`, \`()\`, \`[]\` and \`->\` can be overloaded, but only by member functions, not by friends. The operators that cannot be overloaded at all include \`::\`, \`.\`, \`.*\`, \`?:\` and \`sizeof\`.`,
      fallback: { kind: "none" },
    },
    {
      id: "C07-M9",
      mistake: "Thinks << cannot be overloaded because cout already uses it.",
      remediation: t`\`<<\` can be overloaded: \`cout << x\` is itself a call to an overloaded \`<<\`, and a class may add its own.`,
      fallback: { kind: "none" },
    },
    {
      id: "C07-M10",
      mistake: "Thinks ++ cannot be overloaded because its prefix and postfix forms share one symbol.",
      remediation: t`Both forms of \`++\` can be overloaded: prefix is \`operator++()\` and postfix is \`operator++(int)\`, the dummy \`int\` telling them apart.`,
      fallback: { kind: "none" },
    },
    {
      id: "C07-M11",
      mistake: "Thinks c++ calls operator++(), the function without the int, because no int is written in the call.",
      remediation: t`The compiler supplies the dummy \`int\` itself: \`c++\` calls \`operator++(int)\`, the function that returns the saved copy, though no \`int\` appears in the call.`,
      fallback: { kind: "none" },
    },
    {
      id: "C07-M12",
      mistake: "Swaps the two forms: takes operator++(int) for prefix ++c and operator++() for postfix c++.",
      remediation: t`The dummy \`int\` marks the **postfix** form: \`operator++(int)\` runs for \`c++\`, and \`operator++()\` runs for \`++c\`.`,
      fallback: { kind: "none" },
    },
    {
      id: "C07-M13",
      mistake: "Thinks d = c++ copies the old value and the increment is then lost.",
      remediation: t`Postfix still changes the object: \`d = c++;\` gives \`d\` the old value, and \`c\` goes up by 1 as well.`,
      fallback: { kind: "concept", id: "C02" },
    },
    {
      id: "C07-M14",
      mistake: "Thinks no pointer to an abstract class can be declared.",
      remediation: t`No object of an abstract class can be made, but a pointer to it can: \`shape *p;\` is fine, and it may point to a \`circle\`.`,
      fallback: { kind: "none" },
    },
    {
      id: "C07-M15",
      mistake: "Thinks every class derived from an abstract class is abstract, even one that defines the pure virtual function.",
      remediation: t`A derived class stays abstract only while some pure virtual function is left undefined. Once \`circle\` defines \`area()\`, \`circle c;\` is fine.`,
      fallback: { kind: "none" },
    },
    {
      id: "C07-M16",
      mistake: "Reads = 0 as a default value, so thinks area() returns 0 and shape objects are allowed.",
      remediation: t`\`= 0\` is not a value: it marks \`area()\` as pure virtual, with no body. That makes \`shape\` an abstract class, so \`shape s;\` is an error.`,
      fallback: { kind: "none" },
    },
    {
      id: "C07-M17",
      mistake: "Confuses function overloading with overriding, so thinks function overloading is chosen at run time.",
      remediation: t`Function overloading (one name, different arguments) is matched by the compiler, so it is compile-time. Overriding a virtual function in a derived class is what is matched at run time.`,
      fallback: { kind: "concept", id: "C04" },
    },
  ],
  items: [
    {
      id: "C07-Q1",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/c-programming/2024 March b0ff7b92" },
      stem: t`________ is a mechanism to achieve run time polymorphism.`,
      verify: { kind: "value", inputs: {}, params: { q: "runtime" } },
      options: [
        { key: "A", text: t`Operator overloading`, correct: false, misconceptionId: "C07-M1", value: "operator_overloading" },
        { key: "B", text: t`Virtual function`, correct: true, value: "virtual_function" },
        { key: "C", text: t`Redefining a base-class function in a derived class, without \`virtual\``, correct: false, misconceptionId: "C07-M2", value: "redefine_no_virtual" },
        { key: "D", text: t`Function overloading`, correct: false, misconceptionId: "C07-M17", value: "function_overloading" },
      ],
      solution: {
        steps: [
          t`Function overloading and operator overloading are matched by the compiler from the argument types: compile time.`,
          t`A redefined function that is not virtual is still linked by the pointer's type, also at compile time.`,
          t`A virtual function called through a base-class pointer is matched while the program runs, so the answer is virtual function.`,
        ],
      },
    },
    {
      id: "C07-Q2",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/c-programming/2026 March c6d93dbd" },
      stem: t`Which statement about operator overloading in C++ is true?`,
      verify: { kind: "value", inputs: {}, params: { q: "rules" } },
      options: [
        { key: "A", text: t`A new operator such as \`**\` can be overloaded to raise a class's objects to a power.`, correct: false, misconceptionId: "C07-M5", value: "new_power_symbol" },
        { key: "B", text: t`\`+\` can be overloaded so that it subtracts two \`int\` values.`, correct: false, misconceptionId: "C07-M6", value: "int_plus_redefined" },
        { key: "C", text: t`A member function that overloads binary \`+\` takes two arguments, one per operand.`, correct: false, misconceptionId: "C07-M7", value: "member_two_args" },
        { key: "D", text: t`In \`a + b * c\` on objects, an overloaded \`*\` is still done before an overloaded \`+\`.`, correct: true, value: "precedence_kept" },
      ],
      solution: {
        steps: [
          t`Only existing operators can be overloaded, so there is no \`**\`; and one operand must be a class object, so \`int + int\` keeps its meaning.`,
          t`A member \`operator+\` is called through its left operand, so it takes one argument.`,
          t`Overloading never changes precedence: \`*\` is still done before \`+\`, so that statement is true.`,
        ],
      },
    },
    {
      id: "C07-Q3",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/c-programming/2023 March 45b3e12f" },
      stem: t`Which of these operators cannot be overloaded in C++?`,
      verify: { kind: "value", inputs: {}, params: { q: "cannot" } },
      options: [
        { key: "A", text: t`\`?:\` (conditional)`, correct: true, value: "op_conditional" },
        { key: "B", text: t`\`[]\` (subscript)`, correct: false, misconceptionId: "C07-M8", value: "op_subscript" },
        { key: "C", text: t`\`<<\` (left shift)`, correct: false, misconceptionId: "C07-M9", value: "op_shift_left" },
        { key: "D", text: t`\`++\` (increment)`, correct: false, misconceptionId: "C07-M10", value: "op_increment" },
      ],
      solution: {
        steps: [
          t`\`[]\` can be overloaded, though only by a member function.`,
          t`\`<<\` can be overloaded; \`cout <<\` itself uses an overloaded \`<<\`.`,
          t`\`++\` can be overloaded in both forms; postfix takes a dummy \`int\`.`,
          t`\`?:\` cannot be overloaded, and neither can \`::\`, \`.\`, \`.*\` or \`sizeof\`.`,
        ],
      },
    },
    {
      id: "C07-Q4",
      source: { kind: "authored" },
      stem: t`Class \`counter\` has a private \`int n\`, \`set()\` and \`get()\`, and these two member functions:

\`\`\`cpp
counter operator++() {
  n = n + 1;
  return *this;
}
counter operator++(int) {
  counter old = *this;
  n = n + 1;
  return old;
}
\`\`\`

What does this part of \`main\` print?

\`\`\`cpp
counter c, d;
c.set(5);
d = c++;
cout << d.get() << " ";
d = ++c;
cout << d.get() << " " << c.get();
\`\`\``,
      verify: { kind: "value", inputs: {}, params: { q: "incr" } },
      options: [
        { key: "A", text: t`\`6 7 7\``, correct: false, misconceptionId: "C07-M11", value: "out_6_7_7" },
        { key: "B", text: t`\`5 6 6\``, correct: false, misconceptionId: "C07-M13", value: "out_5_6_6" },
        { key: "C", text: t`\`5 7 7\``, correct: true, value: "out_5_7_7" },
        { key: "D", text: t`\`6 6 7\``, correct: false, misconceptionId: "C07-M12", value: "out_6_6_7" },
      ],
      solution: {
        steps: [
          t`\`c++\` is postfix, so it calls \`operator++(int)\`: it saves a copy with \`n\` = 5, makes \`c\`'s \`n\` 6, and returns the copy, so \`d\` gets 5.`,
          t`\`++c\` is prefix, so it calls \`operator++()\`: \`c\`'s \`n\` becomes 7 and \`*this\` is returned, so \`d\` gets 7.`,
          t`So the program prints \`5 7 7\`.`,
        ],
      },
    },
    {
      id: "C07-Q5",
      source: { kind: "authored" },
      stem: t`With \`#include <iostream>\` and \`using namespace std;\` at the top, what does this program print?

\`\`\`cpp
class base {
public:
  void who() { cout << "B"; }
  virtual void say() { cout << "b"; }
};
class kid : public base {
public:
  void who() { cout << "K"; }
  void say() { cout << "k"; }
};
int main() {
  kid k; base *p = &k;
  p->who(); p->say(); k.who();
}
\`\`\``,
      verify: { kind: "value", inputs: {}, params: { q: "virtual" } },
      options: [
        { key: "A", text: t`\`KkK\``, correct: false, misconceptionId: "C07-M2", value: "out_KkK" },
        { key: "B", text: t`\`BkK\``, correct: true, value: "out_BkK" },
        { key: "C", text: t`\`BbK\``, correct: false, misconceptionId: "C07-M3", value: "out_BbK" },
        { key: "D", text: t`\`KbK\``, correct: false, misconceptionId: "C07-M4", value: "out_KbK" },
      ],
      solution: {
        steps: [
          t`\`base *p = &k;\` is allowed: a base-class pointer may hold a derived object's address.`,
          t`\`who()\` is not virtual, so \`p->who()\` is linked by the pointer's type: \`base::who()\` prints B.`,
          t`\`say()\` is virtual, so \`p->say()\` runs the object's version, \`kid::say()\`: it prints k.`,
          t`\`k.who()\` is called through a \`kid\` object, so it prints K, and the output is \`BkK\`.`,
        ],
      },
    },
    {
      id: "C07-Q6",
      source: { kind: "authored" },
      stem: t`Class \`shape\` declares \`virtual float area() = 0;\`. Class \`circle\` is derived publicly from \`shape\` and defines \`float area()\`. Which line of this \`main\` does the compiler reject?

\`\`\`cpp
int main() {
  shape *p;
  circle c;
  shape s;
  p = &c;
}
\`\`\``,
      verify: { kind: "value", inputs: {}, params: { q: "abstract" } },
      options: [
        { key: "A", text: t`\`shape *p;\`, as no pointer to \`shape\` can be declared`, correct: false, misconceptionId: "C07-M14", value: "error_shape_pointer" },
        { key: "B", text: t`\`circle c;\`, as a class derived from \`shape\` is abstract too`, correct: false, misconceptionId: "C07-M15", value: "error_circle_object" },
        { key: "C", text: t`None: \`= 0\` makes \`area()\` return 0 by default, so every line compiles`, correct: false, misconceptionId: "C07-M16", value: "compiles_all" },
        { key: "D", text: t`\`shape s;\`, as no object of \`shape\` can be created`, correct: true, value: "error_shape_object" },
      ],
      solution: {
        steps: [
          t`\`area()\` is pure virtual, so \`shape\` is an abstract class, and no object of it can be made: \`shape s;\` is rejected.`,
          t`A pointer to an abstract class is allowed, so \`shape *p;\` and \`p = &c;\` compile.`,
          t`\`circle\` defines \`area()\`, so it is not abstract, and \`circle c;\` compiles.`,
        ],
      },
    },
  ],
};
