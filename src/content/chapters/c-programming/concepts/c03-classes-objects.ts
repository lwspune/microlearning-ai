import type { Concept, Figure } from "../../../types.ts";
import { t } from "../../../rawText.ts";

/** Who may use what: main reaches the public part of an object, not its private part. */
const accessFigure: Figure = {
  alt: "A class student drawn as stacked boxes: a private part holding roll and marks, a public part holding getdata() and show(), and a protected part, like private to outside code. A box for main() sits outside. An arrow from main to the public part is marked s1.show(): OK; an arrow from main to the private part is marked s1.roll: error. A note says a class is private by default and a struct public.",
  axes: "none",
  view: { x: [0, 30], y: [-0.8, 10.4] },
  elements: [
    { kind: "label", at: [9, 8.9], label: "class student", labelAt: "n", tone: "muted", step: 1 },
    { kind: "box", at: [9, 7.8], w: 17, h: 1.6, label: "private: roll, marks", tone: "bad", step: 2 },
    { kind: "box", at: [27, 6.7], w: 5, h: 1.6, label: "main()", tone: "muted", step: 2 },
    { kind: "vector", from: [24.4, 7.3], to: [17.8, 7.8], tone: "bad", step: 2 },
    { kind: "label", at: [21.6, 8.7], label: "s1.roll: error", labelAt: "n", tone: "bad", step: 2 },
    { kind: "box", at: [9, 5.6], w: 17, h: 1.6, label: "public: getdata(), show()", tone: "good", step: 3 },
    { kind: "vector", from: [24.4, 6.1], to: [17.8, 5.6], tone: "good", step: 3 },
    { kind: "label", at: [21.6, 4.9], label: "s1.show(): OK", labelAt: "s", tone: "good", step: 3 },
    { kind: "box", at: [11.2, 2.3], w: 21.4, h: 1.6, label: "protected: like private outside", tone: "muted", step: 4 },
    { kind: "label", at: [15, 0.6], label: "class: private by default; struct: public", labelAt: "s", tone: "muted", step: 5 },
  ],
};

/** Data per object, member functions once: three objects of student and one shared copy of the functions. */
const memoryFigure: Figure = {
  alt: "Three objects, s1, s2 and s3, each with its own boxes for roll and marks. Below them one box holds getdata() and show(), stored once; lines join it to all three objects. An arrow from it to s2 is marked s2.show(), the one copy running on s2's data.",
  axes: "none",
  view: { x: [0, 24], y: [-0.6, 10.2] },
  elements: [
    { kind: "label", at: [4, 8.9], label: "s1", labelAt: "n", step: 1 },
    { kind: "box", at: [4, 8.1], w: 6, h: 1.4, label: "roll", step: 1 },
    { kind: "box", at: [4, 6.7], w: 6, h: 1.4, label: "marks", step: 1 },
    { kind: "label", at: [12, 8.9], label: "s2", labelAt: "n", step: 1 },
    { kind: "box", at: [12, 8.1], w: 6, h: 1.4, label: "roll", step: 1 },
    { kind: "box", at: [12, 6.7], w: 6, h: 1.4, label: "marks", step: 1 },
    { kind: "label", at: [20, 8.9], label: "s3", labelAt: "n", step: 1 },
    { kind: "box", at: [20, 8.1], w: 6, h: 1.4, label: "roll", step: 1 },
    { kind: "box", at: [20, 6.7], w: 6, h: 1.4, label: "marks", step: 1 },
    { kind: "box", at: [12, 1.8], w: 12, h: 1.6, label: "getdata(), show()", tone: "good", step: 2 },
    { kind: "label", at: [12, 0.9], label: "stored once, shared", labelAt: "s", tone: "good", step: 2 },
    { kind: "segment", from: [6, 2.6], to: [4, 6], dashed: true, step: 2 },
    { kind: "segment", from: [18, 2.6], to: [20, 6], dashed: true, step: 2 },
    { kind: "vector", from: [12, 2.6], to: [12, 6], tone: "accent", step: 3 },
    { kind: "label", at: [12.4, 4.3], label: "s2.show()", labelAt: "e", tone: "accent", step: 3 },
  ],
};

/** A static data member: one count for every object, defined outside the class, starting at zero. */
const staticFigure: Figure = {
  alt: "Three objects p, q and r of class item, each joined by a line to one shared box, count. Under it, its definition outside the class, int item::count;. Beside it, starts at 0. At the bottom, after p.add() and q.add(), count is 2 for every object.",
  axes: "none",
  view: { x: [0, 24], y: [-1, 10] },
  elements: [
    { kind: "box", at: [4, 8.4], w: 5, h: 1.6, label: "p", step: 1 },
    { kind: "box", at: [12, 8.4], w: 5, h: 1.6, label: "q", step: 1 },
    { kind: "box", at: [20, 8.4], w: 5, h: 1.6, label: "r", step: 1 },
    { kind: "box", at: [12, 3.8], w: 8, h: 1.8, label: "count", tone: "good", step: 1 },
    { kind: "segment", from: [4, 7.6], to: [9, 4.7], step: 1 },
    { kind: "segment", from: [12, 7.6], to: [12, 4.7], step: 1 },
    { kind: "segment", from: [20, 7.6], to: [15, 4.7], step: 1 },
    { kind: "label", at: [12, 2.4], label: "int item::count;", labelAt: "s", tone: "muted", step: 2 },
    { kind: "label", at: [7.6, 3.8], label: "starts at 0", labelAt: "w", tone: "muted", step: 3 },
    { kind: "label", at: [12, 0.6], label: "after p.add(), q.add(): count is 2", labelAt: "s", tone: "accent", step: 4 },
  ],
};

export const c03: Concept = {
  id: "C03",
  status: "approved",
  hook: {
    prompt: t`\`struct P { int x; };\` and \`class Q { int x; };\` look alike. After \`P p; Q q;\`, one of \`p.x = 1;\` and \`q.x = 1;\` does not compile. Which one, and why?`,
    reveal: t`\`q.x = 1;\`. The members of a class are private until a label says otherwise, so only \`Q\`'s own member functions may use \`x\`. The members of a struct are public by default, so \`p.x = 1;\` is fine.`,
  },
  explanation: {
    intuition: [
      t`A **class** is a user-defined type that binds data together with the functions that work on that data.`,
      t`An **object** is a variable of a class: \`student s1;\` makes \`s1\` one student.`,
      t`The class is the plan; each object is one thing built from it, with its own values.`,
      t`A class can hide its data, so only its own functions (and friends it names) may change it and outside code cannot spoil it.`,
      t`Outside code works through the class's public functions, reached with a dot: \`s1.show();\`.`,
    ],
    formal: [
      {
        title: "Class specification",
        points: [
          t`A class specification is the keyword \`class\`, the class name, then the body in braces.`,
          t`**Data members** are the variables declared in the body, such as \`int roll;\`.`,
          t`**Member functions** are the functions declared in the body; they work on the data members.`,
          t`The body ends with a brace and a semicolon, \`};\`; leaving out the semicolon is an error.`,
          t`Declaring a class makes a new type only; no memory is set aside for its ordinary data members until an object is created.`,
        ],
      },
      {
        title: "Private, public and protected",
        points: [
          t`An **access specifier** (\`private:\`, \`public:\` or \`protected:\`) says which code may use the members after it.`,
          t`A **private** member can be used only by the class's own member functions (and its friends).`,
          t`A **public** member can be used anywhere through an object, as in \`s1.show();\`.`,
          t`A **protected** member is private to outside code; it differs only in inheritance, taught later.`,
          t`In a \`class\`, members are private until a label says otherwise; in a \`struct\` they are public.`,
          t`So data is usually private and the functions that use it public: this is **data hiding**.`,
        ],
        figure: accessFigure,
      },
      {
        title: "Objects and the dot operator",
        points: [
          t`\`student s1, s2;\` creates two objects of class \`student\`, each with its own data.`,
          t`The **dot operator** (\`.\`) picks a member of one object: \`s1.getdata();\` runs \`getdata\` for \`s1\`.`,
          t`Inside a member function, a bare member name means the calling object's own member.`,
          t`So in \`s2.getdata()\`, the name \`roll\` means \`s2\`'s roll.`,
          t`From outside the class, \`s1.roll = 5;\` is an error when \`roll\` is private.`,
        ],
      },
      {
        title: "Defining member functions",
        points: [
          t`**Inside the class**: the body is written in the class itself, and the function is treated as **inline**.`,
          t`An **inline** function's code may be put in place of each call, saving the time a call takes.`,
          t`**Outside the class**: the class declares the function, and its definition names the class with \`::\`.`,
          t`\`void student::show()\` says \`show\` belongs to \`student\`; \`::\` is the **scope resolution operator**.`,
          t`Either way it is a member function, so it may use the class's private data.`,
          t`Without \`student::\`, \`void show()\` defines a separate ordinary function, not the member.`,
        ],
      },
      {
        title: "Memory for objects",
        points: [
          t`Each object gets its own memory for the data members when it is created.`,
          t`The member functions are stored once, when they are defined, and shared by every object.`,
          t`A call such as \`s2.show()\` runs that one copy of \`show\` on \`s2\`'s data.`,
          t`So the class declaration itself holds no data; each object holds its own ordinary data members, and a static member is defined once, outside.`,
        ],
        figure: memoryFigure,
      },
      {
        title: "Static members",
        points: [
          t`A **static data member**, such as \`static int count;\`, has one copy shared by every object of the class.`,
          t`In the C++ of the syllabus, it must also be defined outside the class, as \`int item::count;\`, which sets aside its memory.`,
          t`It starts at 0 unless its definition gives another value, as \`int item::count = 10;\` does.`,
          t`When any object changes it, every object sees the change: \`p.add()\` and \`q.add()\` raise one \`count\`.`,
          t`A **static member function** has no object of its own, so it can use only static members directly.`,
          t`It is usually called with the class name, as \`item::showcount();\`.`,
        ],
        figure: staticFigure,
      },
      {
        title: "Arrays and objects as arguments",
        points: [
          t`An **array of objects** holds many objects of one class: \`student s[3];\`.`,
          t`\`s[i].show()\` calls \`show\` for the element at index \`i\`; the first index is 0.`,
          t`An object can be passed to a function like any variable; passed by value, the function gets a copy.`,
          t`A member function given another object of its own class may use that object's private members.`,
          t`In \`x.join(y)\`, \`join\` works on \`x\`, the object before the dot; \`y\` is the argument.`,
        ],
      },
      {
        title: "Friend functions",
        points: [
          t`A **friend function** is a function that is not a member, yet the class lets it use its private members.`,
          t`The class names it in its body with the keyword \`friend\`: \`friend int total(marks k);\`.`,
          t`The friend line may sit in the private or the public section; it means the same either way.`,
          t`It is defined like an ordinary function, without \`marks::\`, and called without a dot: \`total(x)\`.`,
          t`Not being a member, it reaches the data through an object: \`k.m1\`, not \`m1\` alone.`,
          t`Each friend weakens data hiding a little, so friends are used only where needed.`,
        ],
      },
    ],
    worked: {
      prompt: t`Write a C++ program with a class \`test\`: its member function \`getmarks()\` reads the marks of two subjects, and \`showsum()\` displays their total. Define \`showsum()\` outside the class.

The program uses standard C++ (\`#include <iostream>\`, \`using namespace std;\`, \`int main()\`). Older Turbo C++ papers write \`#include <iostream.h>\` and \`void main()\` instead.`,
      steps: [
        t`Start the class with its data, private by default: \`class test {\` then \`int m1, m2;\`.`,
        t`Write \`public:\`, then \`void getmarks()\` with its body \`{ cin >> m1 >> m2; }\` inside the class, so it is inline.`,
        t`Declare the other function, \`void showsum();\`, and close the class with \`};\`.`,
        t`Outside the class, define \`void test::showsum()\` with the body \`{ cout << m1 + m2; }\`; \`test::\` makes it the member.`,
        t`In \`main\`, create \`test t;\`, then call \`t.getmarks();\` and \`t.showsum();\`: marks 64 and 71 print 135.`,
      ],
      answer: t`The class \`test\` keeps \`m1\` and \`m2\` private, defines \`getmarks()\` inside and \`showsum()\` outside as \`void test::showsum()\`, and \`main\` calls both through the object \`t\`.`,
    },
    visualSpec: t`Create objects from a class: each new object drops in with its own data boxes, joined to the one shared box of member functions and the one static box, and a red arrow marks any access from main to a private member.`,
  },
  misconceptions: [
    {
      id: "C03-M1",
      mistake: "Thinks the members of a class are public by default, as in a struct.",
      remediation: t`In a \`class\`, every member before the first label is **private**. Only a \`struct\` starts public. So \`b.len\` from \`main\` is an error unless \`len\` comes after \`public:\`.`,
      fallback: { kind: "none" },
    },
    {
      id: "C03-M2",
      mistake: "Thinks every data member is private, even one declared after public:.",
      remediation: t`The label decides, not the kind of member: a data member declared after \`public:\` is public, and \`main\` may use it through an object. Data is usually kept private, but the language does not force it.`,
      fallback: { kind: "none" },
    },
    {
      id: "C03-M3",
      mistake: "Thinks private members are hidden even from the class's own member functions.",
      remediation: t`Private means private to the class, not to its functions: every member function may use the private data. Only code outside the class, such as \`main\`, is kept out.`,
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C03-M4",
      mistake: "Thinks each object has its own copy of a static data member.",
      remediation: t`A static data member has **one** copy for the whole class. Every object that changes it changes that one copy, so all objects read the same value.`,
      fallback: { kind: "none" },
    },
    {
      id: "C03-M5",
      mistake: "Thinks a static data member defined without a value holds garbage, like an uninitialised local variable.",
      remediation: t`A static data member is set to 0 when its definition, such as \`int item::count;\`, gives no value. A local variable, or an ordinary data member of a local object, starts with garbage; a static member never does.`,
      fallback: { kind: "none" },
    },
    {
      id: "C03-M6",
      mistake: "Thinks a static data member counts the objects of the class by itself.",
      remediation: t`A static member changes only when code changes it. Here \`count\` rises once per call to \`add()\`, however many objects there are.`,
      fallback: { kind: "none" },
    },
    {
      id: "C03-M7",
      mistake: "Thinks a member function defined outside the class needs no class name.",
      remediation: t`Outside the class, the header must name the class: \`void student::display()\`. Plain \`void display()\` defines a separate ordinary function, and the member stays undefined.`,
      fallback: { kind: "none" },
    },
    {
      id: "C03-M8",
      mistake: "Writes the function name before the class name around the :: operator.",
      remediation: t`The class comes first: \`class_name::function_name\`, as in \`void student::display()\`. Read \`::\` as "the member of".`,
      fallback: { kind: "none" },
    },
    {
      id: "C03-M9",
      mistake: "Uses the dot operator instead of :: to define a member function outside the class.",
      remediation: t`The dot joins an **object** to a member when calling it: \`s1.display();\`. A definition names the **class**, with the scope resolution operator: \`void student::display()\`.`,
      fallback: { kind: "none" },
    },
    {
      id: "C03-M10",
      mistake: "Thinks every object gets its own copy of the member functions.",
      remediation: t`Member functions are stored once, when they are defined, and all objects share them. Only the data members get fresh memory for each object.`,
      fallback: { kind: "none" },
    },
    {
      id: "C03-M11",
      mistake: "Thinks all objects of a class share one copy of the ordinary data members.",
      remediation: t`Each object has its own data members, so two objects can hold different values. Only a member declared \`static\` is shared.`,
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C03-M12",
      mistake: "Thinks the class declaration itself reserves memory for a set of data members.",
      remediation: t`A class is only a type, a plan: declaring it sets aside no memory for data. Memory for the data members comes with each object created.`,
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C03-M13",
      mistake: "Thinks a friend function is a member function of the class, called through an object.",
      remediation: t`A friend is **not** a member: it is defined without \`marks::\` and called like an ordinary function, \`total(x)\`, with the object passed as an argument.`,
      fallback: { kind: "none" },
    },
    {
      id: "C03-M14",
      mistake: "Thinks a friend function, not being a member, can use only the public members.",
      remediation: t`That is what \`friend\` is for: the class lets this non-member function use its private members too, through an object such as \`k.m1\`.`,
      fallback: { kind: "none" },
    },
    {
      id: "C03-M15",
      mistake: "Thinks a friend declaration must be in the public section, or the function cannot be called.",
      remediation: t`A friend is not a member, so \`private:\` and \`public:\` do not apply to it. The friend line means the same in either section.`,
      fallback: { kind: "none" },
    },
    {
      id: "C03-M16",
      mistake: "Thinks a call such as s[0].add(s[2]) changes the argument object rather than the object before the dot.",
      remediation: t`A member function works on the object before the dot: in \`s[0].add(s[2])\`, \`bal\` means \`s[0]\`'s balance. The argument is only read, and it is a copy.`,
      fallback: { kind: "none" },
    },
    {
      id: "C03-M17",
      mistake: "Thinks a member function may use only its own object's private data, not that of another object of the class.",
      remediation: t`Access is granted to the class, not to one object: a member function may use the private members of any object of its class, such as \`a.bal\` for an argument \`a\`.`,
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C03-Q1",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/c-programming/2023 March eb6d211d" },
      stem: t`Which lines of this program does the compiler reject?

\`\`\`cpp
class box {
  int len;
public:
  int wid;
  void set(int a) { len = a; }
};
int main() {
  box b;
  b.wid = 4;
  b.set(5);
  b.len = 6;
}
\`\`\``,
      verify: { kind: "value", inputs: {}, params: { q: "access" } },
      options: [
        { key: "A", text: t`\`len = a;\` and \`b.len = 6;\``, correct: false, misconceptionId: "C03-M3", value: "rejects_inset_len_len" },
        { key: "B", text: t`Only \`b.len = 6;\``, correct: true, value: "rejects_len" },
        { key: "C", text: t`\`b.wid = 4;\` and \`b.len = 6;\``, correct: false, misconceptionId: "C03-M2", value: "rejects_wid_len" },
        { key: "D", text: t`None: the program compiles`, correct: false, misconceptionId: "C03-M1", value: "rejects_none" },
      ],
      solution: {
        steps: [
          t`\`len\` comes before any label, so it is private; \`wid\` and \`set\` come after \`public:\`.`,
          t`\`len = a;\` is inside the member function \`set\`, which may use private data.`,
          t`In \`main\`, \`b.wid = 4;\` and \`b.set(5);\` use public members: allowed.`,
          t`\`b.len = 6;\` uses the private \`len\` from outside the class, so only that line is rejected.`,
        ],
      },
    },
    {
      id: "C03-Q2",
      source: { kind: "authored" },
      stem: t`With \`#include <iostream>\` and \`using namespace std;\` at the top, what does this program print?

\`\`\`cpp
class item {
  static int count;
public:
  void add() { count++; }
  int get() { return count; }
};
int item::count;
int main() {
  item a, b, c;
  a.add(); b.add();
  c.add(); a.add();
  cout << b.get();
}
\`\`\``,
      verify: { kind: "value", inputs: {}, params: { q: "static" } },
      options: [
        { key: "A", text: t`1`, correct: false, misconceptionId: "C03-M4", value: "1" },
        { key: "B", text: t`3`, correct: false, misconceptionId: "C03-M6", value: "3" },
        { key: "C", text: t`4`, correct: true, value: "4" },
        { key: "D", text: t`An unpredictable (garbage) value`, correct: false, misconceptionId: "C03-M5", value: "unpredictable" },
      ],
      solution: {
        steps: [
          t`\`count\` is static: one copy for all of \`a\`, \`b\` and \`c\`, and \`int item::count;\` starts it at 0.`,
          t`Each of the four calls to \`add()\` raises that one \`count\`: 1, 2, 3, 4.`,
          t`\`b.get()\` reads the shared \`count\`, so the program prints 4.`,
        ],
      },
    },
    {
      id: "C03-Q3",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/c-programming/2026 March 93314c4d" },
      stem: t`Class \`student\` declares \`void display();\` among its public members. Which header begins the definition of this member function outside the class?`,
      verify: { kind: "value", inputs: {}, params: { q: "outside" } },
      options: [
        { key: "A", text: t`\`void display::student()\``, correct: false, misconceptionId: "C03-M8", value: "hdr_reversed" },
        { key: "B", text: t`\`void student.display()\``, correct: false, misconceptionId: "C03-M9", value: "hdr_dot" },
        { key: "C", text: t`\`void display()\``, correct: false, misconceptionId: "C03-M7", value: "hdr_plain" },
        { key: "D", text: t`\`void student::display()\``, correct: true, value: "hdr_scope" },
      ],
      solution: {
        steps: [
          t`Outside the class, the header must say which class the function belongs to.`,
          t`That is the class name, the scope resolution operator \`::\`, then the function name.`,
          t`So the header is \`void student::display()\`.`,
        ],
      },
    },
    {
      id: "C03-Q4",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/c-programming/2023 March 5ee75899" },
      stem: t`Class \`book\` has two data members, \`price\` and \`pages\`, and two member functions, \`getdata()\` and \`show()\`. A program creates four objects, \`book b1, b2, b3, b4;\`. How many copies of \`price\`, and how many of \`show()\`, are in memory?`,
      verify: { kind: "value", inputs: {}, params: { q: "memory" } },
      options: [
        { key: "A", text: t`4 of \`price\`, 4 of \`show()\``, correct: false, misconceptionId: "C03-M10", value: "copies_4_4" },
        { key: "B", text: t`4 of \`price\`, 1 of \`show()\``, correct: true, value: "copies_4_1" },
        { key: "C", text: t`5 of \`price\`, 1 of \`show()\``, correct: false, misconceptionId: "C03-M12", value: "copies_5_1" },
        { key: "D", text: t`1 of \`price\`, 1 of \`show()\``, correct: false, misconceptionId: "C03-M11", value: "copies_1_1" },
      ],
      solution: {
        steps: [
          t`Each object gets its own data members when it is created: four objects, four copies of \`price\`.`,
          t`The class declaration itself holds no data, so there is no extra copy.`,
          t`Member functions are stored once and shared: one copy of \`show()\`.`,
        ],
      },
    },
    {
      id: "C03-Q5",
      source: { kind: "authored" },
      stem: t`Class \`marks\` has private data \`m1\` and \`m2\`, and its private section contains the line \`friend int total(marks k);\`. Which statement about \`total\` is true?`,
      verify: { kind: "value", inputs: {}, params: { q: "friend" } },
      options: [
        { key: "A", text: t`It is not a member of \`marks\`, so it can use only the public members of \`k\`.`, correct: false, misconceptionId: "C03-M14", value: "friend_nonmember_public" },
        { key: "B", text: t`It is a member of \`marks\`, so \`main\` calls it through an object, as \`x.total(x)\`.`, correct: false, misconceptionId: "C03-M13", value: "friend_member_private" },
        { key: "C", text: t`It is not a member of \`marks\`, and being in the private section, \`main\` cannot call it at all.`, correct: false, misconceptionId: "C03-M15", value: "friend_public_section" },
        { key: "D", text: t`It is not a member of \`marks\`, yet it can use the private members of \`k\`.`, correct: true, value: "friend_nonmember_private" },
      ],
      solution: {
        steps: [
          t`The keyword \`friend\` makes \`total\` a non-member function that \`marks\` lets use its private members.`,
          t`So \`total\` may read \`k.m1\` and \`k.m2\`, and \`main\` calls it as \`total(x)\`.`,
          t`Access labels do not apply to a friend line, so its place in the private section changes nothing.`,
        ],
      },
    },
    {
      id: "C03-Q6",
      source: { kind: "authored" },
      stem: t`With \`#include <iostream>\` and \`using namespace std;\` at the top, what does this program print?

\`\`\`cpp
class acct {
  int bal;
public:
  void put(int x) { bal = x; }
  void add(acct a)
    { bal += a.bal; }
  int get() { return bal; }
};
int main() {
  acct s[3];
  for (int i = 0; i < 3; i++)
    s[i].put(2 * i + 1);
  s[0].add(s[2]);
  cout << s[0].get() + s[2].get();
}
\`\`\``,
      verify: { kind: "value", inputs: {}, params: { q: "array" } },
      options: [
        { key: "A", text: t`20`, correct: false, misconceptionId: "C03-M11", value: "20" },
        { key: "B", text: t`7`, correct: false, misconceptionId: "C03-M16", value: "7" },
        { key: "C", text: t`It does not compile: \`add\` cannot read \`a.bal\`, another object's private data`, correct: false, misconceptionId: "C03-M17", value: "error_private_other" },
        { key: "D", text: t`11`, correct: true, value: "11" },
      ],
      solution: {
        steps: [
          t`The loop gives \`s[0]\`, \`s[1]\`, \`s[2]\` the balances 1, 3 and 5, each object its own.`,
          t`\`s[0].add(s[2])\` gets a copy of \`s[2]\`; \`add\` is a member, so it may read \`a.bal\`.`,
          t`It changes \`s[0]\`, the object before the dot: 1 + 5 = 6, while \`s[2]\` stays 5.`,
          t`So the program prints 6 + 5 = 11.`,
        ],
      },
    },
  ],
};
