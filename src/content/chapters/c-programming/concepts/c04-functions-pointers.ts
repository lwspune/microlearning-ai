import type { Concept, Figure } from "../../../types.ts";
import { t } from "../../../rawText.ts";

/** A call: main() calls area(5, 3), the values go into l and b, and 15 comes back. */
const callFigure: Figure = {
  alt: "A box marked main() on the left and a box marked area(l, b) on the right. An arrow from main() to area(l, b) is marked area(5, 3); under area(l, b) is written l = 5, b = 3. An arrow back from area(l, b) to main() is marked returns 15.",
  axes: "none",
  view: { x: [-6.4, 6.4], y: [-0.4, 2.6] },
  elements: [
    { kind: "box", at: [4, 1.2], w: 4.2, h: 1.1, label: "area(l, b)", step: 2 },
    { kind: "box", at: [-4.2, 1.2], w: 3, h: 1.1, label: "main()", step: 3 },
    { kind: "vector", from: [-2.6, 1.5], to: [1.8, 1.5], step: 3 },
    { kind: "label", at: [-0.4, 1.5], label: "area(5, 3)", labelAt: "n", step: 3 },
    { kind: "label", at: [4, 0.65], label: "l = 5, b = 3", labelAt: "s", step: 4 },
    { kind: "vector", from: [1.8, 0.9], to: [-2.6, 0.9], tone: "good", step: 5 },
    { kind: "label", at: [-0.4, 0.9], label: "returns 15", labelAt: "s", tone: "good", step: 5 },
  ],
};

/** Call by value: x in main() is copied into a new variable a; a changes, x does not. */
const valueFigure: Figure = {
  alt: "Two separate boxes: x = 8 under main() on the left, and a = 8 under addOne() on the right, with an arrow marked copy from x to a. Under a is written a becomes 9; under x, x stays 8.",
  axes: "none",
  view: { x: [-6.4, 6.4], y: [-0.6, 2.6] },
  elements: [
    { kind: "box", at: [-3.6, 1], w: 2.8, h: 1, label: "x = 8", step: 1 },
    { kind: "label", at: [-3.6, 1.6], label: "main()", labelAt: "n", step: 1 },
    { kind: "box", at: [3.6, 1], w: 2.8, h: 1, label: "a = 8", step: 3 },
    { kind: "label", at: [3.6, 1.6], label: "addOne()", labelAt: "n", step: 3 },
    { kind: "vector", from: [-2.1, 1], to: [2.1, 1], step: 3 },
    { kind: "label", at: [0, 1], label: "copy", labelAt: "n", step: 3 },
    { kind: "label", at: [3.6, 0.4], label: "a becomes 9", labelAt: "s", tone: "good", step: 4 },
    { kind: "label", at: [-3.6, 0.4], label: "x stays 8", labelAt: "s", step: 4 },
  ],
};

/** A reference: one memory box with two names, x and r. */
const refFigure: Figure = {
  alt: "One box holding 8, with the name x on its left and the name r on its right: both names belong to the same box. Under it is written r = 9 makes x 9.",
  axes: "none",
  view: { x: [-6.4, 6.4], y: [-0.6, 2] },
  elements: [
    { kind: "box", at: [0, 1], w: 2, h: 1, label: "8", step: 1 },
    { kind: "label", at: [-1.1, 1], label: "x", labelAt: "w", step: 1 },
    { kind: "label", at: [1.1, 1], label: "r", labelAt: "e", step: 1 },
    { kind: "label", at: [0, 0.4], label: "r = 9 makes x 9", labelAt: "s", tone: "good", step: 2 },
  ],
};

/** A pointer: x holds 7 at address 3000; p holds 3000 and points to x. */
const ptrFigure: Figure = {
  alt: "A box marked x holding 7, with address 3000 written under it, and a box marked p holding 3000. An arrow from p to x shows that p points to x; above the arrow is written *p is 7.",
  axes: "none",
  view: { x: [-6.4, 6.4], y: [-0.6, 2.2] },
  elements: [
    { kind: "box", at: [-3.4, 1], w: 2.4, h: 1, label: "7", step: 1 },
    { kind: "label", at: [-3.4, 1.55], label: "x", labelAt: "n", step: 1 },
    { kind: "label", at: [-3.4, 0.45], label: "address 3000", labelAt: "s", step: 1 },
    { kind: "box", at: [3.4, 1], w: 2.4, h: 1, label: "3000", step: 2 },
    { kind: "label", at: [3.4, 1.55], label: "p", labelAt: "n", step: 2 },
    { kind: "vector", from: [2.1, 1], to: [-2.1, 1], tone: "accent", step: 2 },
    { kind: "label", at: [0, 1], label: "*p is 7", labelAt: "n", step: 3 },
  ],
};

/** Default arguments: amount(5000, 7) fills p and t from the left; r keeps its default 0.15. */
const defaultFigure: Figure = {
  alt: "Three boxes for the parameters p, t and r = 0.15, the last shaded as a default. Above, the call amount(5000, 7): an arrow brings 5000 down into p and another brings 7 into t. Under r is written default used.",
  axes: "none",
  view: { x: [-6.4, 6.4], y: [-0.4, 3.7] },
  elements: [
    { kind: "box", at: [-4.2, 0.9], w: 3, h: 0.9, label: "p", step: 2 },
    { kind: "box", at: [0, 0.9], w: 3, h: 0.9, label: "t", step: 2 },
    { kind: "box", at: [4.2, 0.9], w: 3, h: 0.9, label: "r = 0.15", tone: "good", step: 2 },
    { kind: "label", at: [-6.2, 3.25], label: "amount(5000, 7)", labelAt: "e", step: 3 },
    { kind: "label", at: [-4.2, 1.95], label: "5000", labelAt: "n", step: 3 },
    { kind: "vector", from: [-4.2, 1.9], to: [-4.2, 1.4], step: 3 },
    { kind: "label", at: [0, 1.95], label: "7", labelAt: "n", step: 3 },
    { kind: "vector", from: [0, 1.9], to: [0, 1.4], step: 3 },
    { kind: "label", at: [4.2, 0.4], label: "default used", labelAt: "s", tone: "good", step: 4 },
  ],
};

/** Overloading: three calls, each sent to the version of add() whose argument list matches it. */
const overloadFigure: Figure = {
  alt: "On the right, three boxes under the heading versions of add(): int, int; int, int, int; and double, double. On the left, three calls with arrows to their versions: add(2, 3) to int, int; add(2, 3, 4) to int, int, int; and add(1.5, 2.5) to double, double.",
  axes: "none",
  view: { x: [-6.4, 6.4], y: [-0.1, 3.6] },
  elements: [
    { kind: "label", at: [3.3, 3.05], label: "versions of add()", labelAt: "n", step: 2 },
    { kind: "box", at: [3.3, 2.4], w: 4.8, h: 0.75, label: "int, int", step: 2 },
    { kind: "box", at: [3.3, 1.4], w: 4.8, h: 0.75, label: "int, int, int", step: 2 },
    { kind: "box", at: [3.3, 0.4], w: 4.8, h: 0.75, label: "double, double", step: 2 },
    { kind: "label", at: [-1.3, 2.4], label: "add(2, 3)", labelAt: "w", step: 4 },
    { kind: "vector", from: [-1.1, 2.4], to: [0.8, 2.4], step: 4 },
    { kind: "label", at: [-1.3, 1.4], label: "add(2, 3, 4)", labelAt: "w", step: 4 },
    { kind: "vector", from: [-1.1, 1.4], to: [0.8, 1.4], step: 4 },
    { kind: "label", at: [-1.3, 0.4], label: "add(1.5, 2.5)", labelAt: "w", step: 4 },
    { kind: "vector", from: [-1.1, 0.4], to: [0.8, 0.4], step: 4 },
  ],
};

/** An int array in memory: a[0] to a[3] at 1000, 1004, 1008, 1012 (4-byte int); p, p + 1, p + 2, p + 3 point one element apart. */
const arrayFigure: Figure = {
  alt: "Four boxes in a row holding 2, 4, 6 and 8, marked a[0], a[1], a[2] and a[3]. Arrows from above mark p at a[0], p + 1 at a[1], p + 2 at a[2] and p + 3 at a[3]. Under the boxes are their addresses, marked (4-byte int): 1000, 1004, 1008 and 1012.",
  axes: "none",
  view: { x: [-6.4, 6.4], y: [-2.1, 3.4] },
  elements: [
    { kind: "box", at: [-4.5, 1], w: 3, h: 1, label: "2", step: 1 },
    { kind: "box", at: [-1.5, 1], w: 3, h: 1, label: "4", step: 1 },
    { kind: "box", at: [1.5, 1], w: 3, h: 1, label: "6", step: 1 },
    { kind: "box", at: [4.5, 1], w: 3, h: 1, label: "8", step: 1 },
    { kind: "label", at: [-4.5, 0.45], label: "a[0]", labelAt: "s", step: 1 },
    { kind: "label", at: [-1.5, 0.45], label: "a[1]", labelAt: "s", step: 1 },
    { kind: "label", at: [1.5, 0.45], label: "a[2]", labelAt: "s", step: 1 },
    { kind: "label", at: [4.5, 0.45], label: "a[3]", labelAt: "s", step: 1 },
    { kind: "label", at: [-4.5, 2.5], label: "p", labelAt: "n", step: 2 },
    { kind: "vector", from: [-4.5, 2.45], to: [-4.5, 1.55], tone: "accent", step: 2 },
    { kind: "label", at: [-1.5, 2.5], label: "p + 1", labelAt: "n", step: 2 },
    { kind: "vector", from: [-1.5, 2.45], to: [-1.5, 1.55], tone: "accent", step: 2 },
    { kind: "label", at: [1.5, 2.5], label: "p + 2", labelAt: "n", step: 2 },
    { kind: "vector", from: [1.5, 2.45], to: [1.5, 1.55], tone: "accent", step: 2 },
    { kind: "label", at: [4.5, 2.5], label: "p + 3", labelAt: "n", step: 2 },
    { kind: "vector", from: [4.5, 2.45], to: [4.5, 1.55], tone: "accent", step: 2 },
    { kind: "label", at: [-4.5, -0.3], label: "1000", labelAt: "s", tone: "muted", step: 3 },
    { kind: "label", at: [-1.5, -0.3], label: "1004", labelAt: "s", tone: "muted", step: 3 },
    { kind: "label", at: [1.5, -0.3], label: "1008", labelAt: "s", tone: "muted", step: 3 },
    { kind: "label", at: [4.5, -0.3], label: "1012", labelAt: "s", tone: "muted", step: 3 },
    { kind: "label", at: [0, -1.05], label: "(4-byte int)", labelAt: "s", tone: "muted", step: 3 },
  ],
};

/** A string: char name[] = "Ravi" as five chars ending in \0; s points at R, and s + 1 at a. */
const stringFigure: Figure = {
  alt: "Five boxes in a row holding R, a, v, i and the null character \\0. An arrow marked s points at R and an arrow marked s + 1 points at a. Under the boxes is written cout << s + 1 prints avi.",
  axes: "none",
  view: { x: [-6.4, 6.4], y: [-0.4, 3.4] },
  elements: [
    { kind: "box", at: [-4.8, 1], w: 2.2, h: 1, label: "R", step: 1 },
    { kind: "box", at: [-2.4, 1], w: 2.2, h: 1, label: "a", step: 1 },
    { kind: "box", at: [0, 1], w: 2.2, h: 1, label: "v", step: 1 },
    { kind: "box", at: [2.4, 1], w: 2.2, h: 1, label: "i", step: 1 },
    { kind: "box", at: [4.8, 1], w: 2.2, h: 1, label: "\\0", tone: "good", step: 1 },
    { kind: "label", at: [-4.8, 2.5], label: "s", labelAt: "n", step: 2 },
    { kind: "vector", from: [-4.8, 2.45], to: [-4.8, 1.55], tone: "accent", step: 2 },
    { kind: "label", at: [-2.4, 2.5], label: "s + 1", labelAt: "n", step: 3 },
    { kind: "vector", from: [-2.4, 2.45], to: [-2.4, 1.55], tone: "accent", step: 3 },
    { kind: "label", at: [0, 0.4], label: "cout << s + 1 prints avi", labelAt: "s", step: 3 },
  ],
};

export const c04: Concept = {
  id: "C04",
  status: "approved",
  hook: {
    prompt: t`This program is meant to double \`n\`, but it prints 45. Which one character, added to the first line of \`twice()\`, makes it print 90?

\`\`\`cpp
#include <iostream>
using namespace std;
void twice(int k) {
  k = k * 2;
}
int main() {
  int n = 45;
  twice(n);
  cout << n;
}
\`\`\``,
    reveal: t`An \`&\`: \`void twice(int &k)\`. Without it, \`k\` is a copy of \`n\`, so doubling \`k\` leaves \`n\` at 45. With it, \`k\` is another name for \`n\`, so \`n\` itself becomes 90.`,
  },
  explanation: {
    intuition: [
      t`A **function** is a named block of code that does one job; the program calls it whenever that job is needed.`,
      t`The values sent into a function are its **arguments**, and it can send one value back.`,
      t`An argument can go in as a copy (**by value**), as another name for the caller's variable (**by reference**), or as its address.`,
      t`A **pointer** is a variable that holds the address of another variable.`,
      t`A **reference** is a second name for a variable that already exists.`,
      t`C++ adds **inline functions**, **default arguments** and **function overloading** to the functions of C (C99 later added inline to C too).`,
    ],
    formal: [
      {
        title: "Prototype, definition and call",
        points: [
          t`A **function prototype** such as \`int area(int l, int b);\` declares the name, argument types and return type before use.`,
          t`The **definition** gives the body: \`int area(int l, int b) { return l * b; }\`.`,
          t`A **call** such as \`area(5, 3)\` runs the body; 5 and 3 are the **actual arguments**.`,
          t`\`l\` and \`b\` in the definition are the **formal arguments**: they receive the values passed.`,
          t`\`return l * b;\` ends the function and sends the value, 15, back to the caller.`,
          t`A function that sends nothing back has the return type \`void\`.`,
        ],
        figure: callFigure,
      },
      {
        title: "Call by value",
        points: [
          t`In **call by value** the function gets a copy of each actual argument.`,
          t`Take \`void addOne(int a) { a = a + 1; }\`, called as \`addOne(x)\` with \`x\` equal to 8.`,
          t`\`a\` is a new variable, and the value 8 is copied into it.`,
          t`\`a = a + 1\` makes \`a\` 9, but \`x\` is a separate variable and stays 8.`,
          t`So in call by value, changes to a formal argument never reach the caller's variable.`,
          t`Use call by value when the function must not change the caller's data.`,
        ],
        figure: valueFigure,
      },
      {
        title: "References and call by reference",
        points: [
          t`A **reference** is another name, an **alias**, for a variable that already exists: \`int &r = x;\`.`,
          t`\`r\` and \`x\` name the same memory, so \`r = 9;\` makes \`x\` 9 as well.`,
          t`A reference must be tied to a variable when it is declared, and it stays tied to that variable.`,
          t`In **call by reference** each formal argument is a reference: \`void addOne(int &a)\`.`,
          t`\`addOne(x)\` then makes \`a\` another name for \`x\`: no copy is made, which saves time and memory.`,
          t`So \`a = a + 1\` changes \`x\` itself: the change reaches the caller.`,
        ],
        figure: refFigure,
      },
      {
        title: "Pointers",
        points: [
          t`Every variable sits at an **address**, a numbered place in memory: after \`int x = 7;\`, \`&x\` gives the address of \`x\`.`,
          t`\`int *p = &x;\` declares \`p\` as a pointer to an \`int\` and stores the address of \`x\` in it.`,
          t`\`*p\` is the value at the address held in \`p\`: here \`*p\` is 7.`,
          t`So \`*p = 10;\` changes \`x\` itself to 10.`,
          t`\`&\` is the **address-of** operator; \`*\` is the **value-at** (indirection) operator.`,
          t`A pointer's type matches what it points to: a \`float *\` holds the address of a \`float\` (only the generic \`void *\` takes any address).`,
        ],
        figure: ptrFigure,
      },
      {
        title: "Call by address",
        points: [
          t`In **call by address** the caller passes addresses, and the formal arguments are pointers.`,
          t`Take \`void addOne(int *c) { *c = *c + 1; }\`, called as \`addOne(&x)\`.`,
          t`\`c\` gets a copy of the address of \`x\`, so \`*c\` is \`x\` itself.`,
          t`So \`*c = *c + 1\` changes \`x\`: a pointer, like a reference, lets a function change the caller's variable.`,
          t`The call must pass an address: \`addOne(x)\`, with a plain \`int\`, does not compile.`,
          t`C has no references and uses pointers for this; references are new in C++.`,
        ],
      },
      {
        title: "Inline functions",
        points: [
          t`Each call jumps to the function's code and back, which costs time for a very small function.`,
          t`An **inline function** has the keyword \`inline\` before its header: \`inline int sq(int n)\`.`,
          t`The compiler may then put the function's body in place of each call, saving the jump.`,
          t`\`inline\` is a request, not a command: the compiler may ignore it, as for a recursive function or one with a loop.`,
          t`A member function defined inside its class is treated as inline automatically.`,
          t`Keep inline functions small: copying a big body into every call makes the program larger.`,
        ],
      },
      {
        title: "Default arguments",
        points: [
          t`A **default argument** is a value the function uses when the call leaves that argument out.`,
          t`Take the prototype \`float amount(float p, int t, float r = 0.15);\`.`,
          t`\`amount(5000, 7)\` uses \`r = 0.15\`; \`amount(5000, 5, 0.12)\` uses 0.12 in its place.`,
          t`Arguments fill the parameters from the left; only the missing ones at the end take their defaults.`,
          t`So defaults may go only on the trailing parameters: \`int f(int a = 1, int b);\` is an error.`,
          t`A default is given once, usually in the prototype.`,
        ],
        figure: defaultFigure,
      },
      {
        title: "Function overloading",
        points: [
          t`**Function overloading** means several functions share one name but differ in their argument lists.`,
          t`For example: \`add(int, int)\`, \`add(int, int, int)\` and \`add(double, double)\`.`,
          t`For each call the compiler picks the version whose arguments match in number and type.`,
          t`So \`add(2, 3)\` calls the first, \`add(2, 3, 4)\` the second and \`add(1.5, 2.5)\` the third.`,
          t`With no exact match it tries promotions, such as \`char\` to \`int\`, then standard conversions.`,
          t`The return type alone cannot tell versions apart: \`int f(int)\` and \`double f(int)\` cannot both exist.`,
        ],
        figure: overloadFigure,
      },
      {
        title: "Pointer arithmetic and arrays",
        points: [
          t`An array's name gives the address of its first element: \`a\` is the same as \`&a[0]\`.`,
          t`After \`int *p = a;\`, adding 1 to \`p\` moves it to the next element, not the next byte.`,
          t`So \`p + 1\` adds the size of one element to the address: 4, if an \`int\` takes 4 bytes.`,
          t`\`a[i]\` and \`*(a + i)\` are the same element, with \`i\` counted from 0.`,
          t`\`p + 1\` alone leaves \`p\` where it is; \`p++\` or \`p = p + 1\` moves \`p\` itself.`,
          t`\`*p + 1\` adds 1 to the value at \`p\`, as unary \`*\` acts before \`+\`; \`*(p + 1)\` is the next element's value.`,
        ],
        figure: arrayFigure,
      },
      {
        title: "Strings and the null pointer",
        points: [
          t`A string is a \`char\` array ending in the null character \`'\0'\`: \`char name[] = "Ravi";\` stores 5 characters.`,
          t`\`char *s = name;\` points \`s\` at the first character, so \`*s\` is \`'R'\`.`,
          t`\`cout << s;\` prints from \`s\` up to the \`'\0'\`, Ravi; \`cout << s + 1;\` prints avi.`,
          t`A pointer can point at a string constant: \`const char *m = "Hi";\` (older compilers also took \`char *\`).`,
          t`A **null pointer** points at nothing: \`int *q = nullptr;\`, written \`NULL\` or 0 on older compilers.`,
          t`Never use \`*q\` while \`q\` is null: there is no value there, and the program may crash.`,
        ],
        figure: stringFigure,
      },
    ],
    worked: {
      prompt: t`Write a C++ function \`swapPtr()\` that exchanges two integers through pointers, and use it in \`main()\` to swap \`x = 12\` and \`y = 30\`. What does the program print?`,
      steps: [
        t`The function must change the caller's variables, so it takes their addresses: \`void swapPtr(int *a, int *b)\`.`,
        t`Inside, keep the first value: \`int t = *a;\`.`,
        t`Copy the second value into the first, then the kept value into the second: \`*a = *b;\` and \`*b = t;\`.`,
        t`In \`main()\`, declare \`int x = 12, y = 30;\` and pass the addresses: \`swapPtr(&x, &y);\`.`,
        t`Then \`cout << x << " " << y;\` prints 30 12: the values have changed places.`,
      ],
      answer: t`\`swapPtr(int *a, int *b)\` swaps \`*a\` and \`*b\` through a spare variable \`t\`; the call \`swapPtr(&x, &y);\` makes the program print 30 12.`,
    },
    visualSpec: t`Step through a call: watch a value parameter get a box of its own, a reference parameter share the caller's box, and a pointer parameter hold an arrow to it, then change each and see which of the caller's boxes changes.`,
  },
  misconceptions: [
    {
      id: "C04-M1",
      mistake: "Thinks a function called by value works on the caller's own variable, so changing a formal argument changes the actual argument.",
      remediation: "In call by value the formal argument is a new variable holding a copy of the actual argument. Changing it inside the function leaves the caller's variable as it was.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M2",
      mistake: t`Thinks a reference parameter such as \`int &b\` gets a copy, like a value parameter, so the caller's variable stays the same.`,
      remediation: t`A reference parameter such as \`int &b\` is another name for the caller's variable; no copy is made. So \`b = b + 1\` changes the caller's variable itself.`,
      fallback: { kind: "none" },
    },
    {
      id: "C04-M3",
      mistake: "Thinks adding 1 to a pointer adds 1 to the address, moving it one byte.",
      remediation: t`Adding 1 to a pointer moves it one element on, not one byte: the address grows by the size of the element, such as 4 for a 4-byte \`int\`.`,
      fallback: { kind: "none" },
    },
    {
      id: "C04-M4",
      mistake: t`Mixes up the address-of and value-at operators: takes \`*x\` for the address of \`x\`, or thinks a pointer holds the value it points to.`,
      remediation: t`\`&x\` is the address of \`x\`. A pointer \`p\` holds an address, and \`*p\` is the value stored at that address.`,
      fallback: { kind: "none" },
    },
    {
      id: "C04-M5",
      mistake: t`Counts an array's elements from 1: takes \`a + k\` for the k-th element, so \`a + 1\` for the first.`,
      remediation: t`Array indices start at 0: \`a\` points at \`a[0]\`, the first element, so \`a + k\` points at \`a[k]\`, k elements after the first.`,
      fallback: { kind: "none" },
    },
    {
      id: "C04-M6",
      mistake: "Thinks every parameter receives a copy, so a function can never change the caller's variables, whatever the parameter.",
      remediation: "A reference parameter is another name for the caller's variable, and a pointer parameter holds its address: through either, the function changes the caller's variable.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M7",
      mistake: t`Reads \`*p + 2\` as \`*(p + 2)\`: thinks the addition is done before the \`*\`.`,
      remediation: t`The unary \`*\` binds tighter than \`+\`: \`*p + 2\` takes the value at \`p\` and adds 2. To reach the element two places on, write \`*(p + 2)\`.`,
      fallback: { kind: "none" },
    },
    {
      id: "C04-M8",
      mistake: t`Thinks an expression such as \`*(p + 2)\` moves \`p\` itself two places on.`,
      remediation: t`\`p + 2\` works out a new address and leaves \`p\` where it was. Only an assignment such as \`p = p + 2\`, or \`p++\`, moves \`p\`.`,
      fallback: { kind: "none" },
    },
    {
      id: "C04-M9",
      mistake: t`Takes \`float &p = x;\` for a pointer declaration, because it has an \`&\` in it.`,
      remediation: t`In a declaration, \`&\` makes a reference: \`float &p = x;\` makes \`p\` another name for \`x\`. A pointer is declared with \`*\`: \`float *p = &x;\`.`,
      fallback: { kind: "none" },
    },
    {
      id: "C04-M10",
      mistake: t`Thinks any pointer can be declared \`int *\`, since an address is a whole number.`,
      remediation: t`A pointer's type must match the type it points to, so the address of a \`float\` goes in a \`float *\`. The type tells \`*p\` how many bytes to read and how to read them.`,
      fallback: { kind: "none" },
    },
    {
      id: "C04-M11",
      mistake: "Thinks the version declared first is called for every call with that many arguments, the argument being converted to fit.",
      remediation: t`The compiler calls the version whose parameter types match the arguments, an exact match first. So \`f(2.5)\` calls \`f(double)\`, in whatever order the versions are written.`,
      fallback: { kind: "none" },
    },
    {
      id: "C04-M12",
      mistake: t`Thinks the \`double\` version takes every number, since an \`int\` fits in a \`double\`.`,
      remediation: t`An exact match comes first: \`f(7)\` has an \`int\` argument, so it calls \`f(int)\`. A conversion is used only when no version matches exactly.`,
      fallback: { kind: "none" },
    },
    {
      id: "C04-M13",
      mistake: "Thinks overloaded functions must differ in the number of arguments, so two one-argument versions cannot both exist.",
      remediation: t`Overloaded versions may differ in the number or in the types of their arguments, so \`f(int)\` and \`f(double)\` are valid overloads. A difference in return type alone is not enough.`,
      fallback: { kind: "none" },
    },
    {
      id: "C04-M14",
      mistake: t`Thinks the arguments after the first replace the last defaults, so in \`vol(5, 4)\` the 4 goes to \`h\`.`,
      remediation: t`Arguments fill the parameters from the left: in \`vol(5, 4)\`, 5 goes to \`l\` and 4 to \`b\`. Only the parameters left over at the end take their defaults.`,
      fallback: { kind: "none" },
    },
    {
      id: "C04-M15",
      mistake: "Thinks a parameter with a default always uses its default, even when the call passes a value for it.",
      remediation: "A default is used only when the call leaves that argument out. A value passed in the call takes the default's place.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M16",
      mistake: "Thinks, as in C, that every call must pass every argument, so a call that leaves some out does not compile.",
      remediation: t`In C++ a call may leave out trailing arguments that have defaults: \`vol(5)\` is valid, and \`b\` and \`h\` take their default values.`,
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C04-Q1",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/c-programming/2026 March bb326997" },
      stem: t`\`f\` takes \`a\` by value, \`b\` by reference and \`c\` by address. What does this program print?

\`\`\`cpp
#include <iostream>
using namespace std;
void f(int a, int &b, int *c) {
  a = a + 1;
  b = b + 1;
  *c = *c + 1;
}
int main() {
  int x = 5, y = 5, z = 5;
  f(x, y, &z);
  cout << x << " " << y
       << " " << z;
}
\`\`\``,
      verify: { kind: "value", inputs: {}, params: { q: "three_ways" } },
      options: [
        { key: "A", text: t`\`6 6 6\``, correct: false, misconceptionId: "C04-M1", value: "out_6_6_6" },
        { key: "B", text: t`\`5 6 6\``, correct: true, value: "out_5_6_6" },
        { key: "C", text: t`\`5 5 6\``, correct: false, misconceptionId: "C04-M2", value: "out_5_5_6" },
        { key: "D", text: t`\`5 5 5\``, correct: false, misconceptionId: "C04-M6", value: "out_5_5_5" },
      ],
      solution: {
        steps: [
          t`\`a\` is passed by value, so it is a copy: \`a = a + 1\` leaves \`x\` at 5.`,
          t`\`b\` is a reference, another name for \`y\`, so \`b = b + 1\` makes \`y\` 6.`,
          t`\`c\` holds the address of \`z\`, so \`*c = *c + 1\` makes \`z\` 6. The program prints 5 6 6.`,
        ],
      },
    },
    {
      id: "C04-Q2",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/c-programming/2024 March 11b81fb8" },
      stem: t`After \`float x = 1.5;\`, which statement declares \`p\` as a pointer to \`float\` and makes it point to \`x\`?`,
      verify: { kind: "value", inputs: {}, params: { q: "declare" } },
      options: [
        { key: "A", text: t`\`int *p = &x;\``, correct: false, misconceptionId: "C04-M10", value: "int_ptr_addr" },
        { key: "B", text: t`\`float &p = x;\``, correct: false, misconceptionId: "C04-M9", value: "float_ref" },
        { key: "C", text: t`\`float *p = *x;\``, correct: false, misconceptionId: "C04-M4", value: "float_ptr_star" },
        { key: "D", text: t`\`float *p = &x;\``, correct: true, value: "float_ptr_addr" },
      ],
      solution: {
        steps: [
          t`A pointer to \`float\` is declared as \`float *p\`: the \`*\` marks \`p\` as a pointer, and \`float\` is the type it points to.`,
          t`It must hold the address of \`x\`, which \`&x\` gives; an \`int *\` cannot hold the address of a \`float\`.`,
          t`So the statement is \`float *p = &x;\`. \`float &p = x;\` would make \`p\` a reference, another name for \`x\`.`,
        ],
      },
    },
    {
      id: "C04-Q3",
      source: { kind: "authored" },
      stem: t`On a compiler where an \`int\` takes 4 bytes, the array \`int a[6] = {5, 10, 15, 20, 25, 30};\` starts at address 2000. After \`int *p = a;\` and then \`p = p + 3;\`, what address does \`p\` hold?`,
      verify: { kind: "value", inputs: {}, params: { q: "address" } },
      options: [
        { key: "A", text: t`2003`, correct: false, misconceptionId: "C04-M3", value: "2003" },
        { key: "B", text: t`2008`, correct: false, misconceptionId: "C04-M5", value: "2008" },
        { key: "C", text: t`2012`, correct: true, value: "2012" },
        { key: "D", text: t`20`, correct: false, misconceptionId: "C04-M4", value: "20" },
      ],
      solution: {
        steps: [
          t`\`p = a\` points \`p\` at \`a[0]\`, at address 2000.`,
          t`Adding 3 moves \`p\` three elements on, to \`a[3]\`; each element step adds 4 bytes, the size of an \`int\`.`,
          t`So \`p\` holds 2000 + 3 × 4 = 2012. The value stored there, \`*p\`, is 20.`,
        ],
      },
    },
    {
      id: "C04-Q4",
      source: { kind: "authored" },
      stem: t`What does this program print?

\`\`\`cpp
#include <iostream>
using namespace std;
int main() {
  int a[5] = {10, 20, 30, 40, 50};
  int *p = a + 1;
  cout << *(p + 2) << " ";
  cout << *p + 2;
}
\`\`\``,
      verify: { kind: "value", inputs: {}, params: { q: "array" } },
      options: [
        { key: "A", text: t`\`40 22\``, correct: true, value: "out_40_22" },
        { key: "B", text: t`\`40 40\``, correct: false, misconceptionId: "C04-M7", value: "out_40_40" },
        { key: "C", text: t`\`30 12\``, correct: false, misconceptionId: "C04-M5", value: "out_30_12" },
        { key: "D", text: t`\`40 42\``, correct: false, misconceptionId: "C04-M8", value: "out_40_42" },
      ],
      solution: {
        steps: [
          t`\`a + 1\` is the address of \`a[1]\`, so \`p\` points at 20.`,
          t`\`*(p + 2)\` is the element two places after \`p\`, \`a[3]\`, which is 40; \`p\` itself does not move.`,
          t`\`*p + 2\` takes the value at \`p\`, 20, then adds 2, giving 22. The program prints 40 22.`,
        ],
      },
    },
    {
      id: "C04-Q5",
      source: { kind: "authored" },
      stem: t`What does this program print?

\`\`\`cpp
#include <iostream>
using namespace std;
void f(int n) {
  cout << n + 1 << " ";
}
void f(double d) {
  cout << d * 2 << " ";
}
int main() {
  f(2.5);
  f(7);
}
\`\`\``,
      verify: { kind: "value", inputs: {}, params: { q: "overload" } },
      options: [
        { key: "A", text: t`\`3 8\``, correct: false, misconceptionId: "C04-M11", value: "out_3_8" },
        { key: "B", text: t`\`5 14\``, correct: false, misconceptionId: "C04-M12", value: "out_5_14" },
        { key: "C", text: t`\`5 8\``, correct: true, value: "out_5_8" },
        { key: "D", text: t`Nothing: two versions of \`f\` with one argument each do not compile`, correct: false, misconceptionId: "C04-M13", value: "no_compile_overload" },
      ],
      solution: {
        steps: [
          t`The two functions share the name \`f\` but take different types, so they are valid overloads.`,
          t`\`2.5\` is a \`double\`, so \`f(2.5)\` calls \`f(double)\` and prints 2.5 × 2 = 5.`,
          t`\`7\` is an \`int\`, so \`f(7)\` calls \`f(int)\` and prints 8. The output is 5 8.`,
        ],
      },
    },
    {
      id: "C04-Q6",
      source: { kind: "authored" },
      stem: t`What does this program print?

\`\`\`cpp
#include <iostream>
using namespace std;
int vol(int l, int b = 2,
        int h = 3) {
  return l * b * h;
}
int main() {
  cout << vol(5) << " "
       << vol(5, 4);
}
\`\`\``,
      verify: { kind: "value", inputs: {}, params: { q: "defaults" } },
      options: [
        { key: "A", text: t`\`30 40\``, correct: false, misconceptionId: "C04-M14", value: "out_30_40" },
        { key: "B", text: t`\`30 60\``, correct: true, value: "out_30_60" },
        { key: "C", text: t`Nothing: \`vol(5)\` passes one argument where three are needed`, correct: false, misconceptionId: "C04-M16", value: "no_compile_args" },
        { key: "D", text: t`\`30 30\``, correct: false, misconceptionId: "C04-M15", value: "out_30_30" },
      ],
      solution: {
        steps: [
          t`\`vol(5)\` sets \`l\` to 5, and \`b\` and \`h\` take their defaults 2 and 3: 5 × 2 × 3 = 30.`,
          t`\`vol(5, 4)\` fills from the left: \`l\` is 5, \`b\` is 4, and only \`h\` takes its default 3.`,
          t`That gives 5 × 4 × 3 = 60, so the program prints 30 60.`,
        ],
      },
    },
  ],
};
