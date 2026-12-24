import type { Concept, Figure } from "../../../types.ts";
import { t } from "../../../rawText.ts";

/** POP: a main program calls three functions (top-down), and all three reach one block of global data. */
const popFigure: Figure = {
  alt: "A box marked Main program at the top, joined to three boxes below it marked Function 1, Function 2 and Function 3. Each function is also joined to one box at the bottom marked Global data, which all three share.",
  axes: "none",
  view: { x: [-6.4, 6.4], y: [-2.7, 3.1] },
  elements: [
    { kind: "box", at: [0, 2.4], w: 4.4, h: 0.9, label: "Main program", step: 1 },
    { kind: "box", at: [-4.2, 0.5], w: 3.4, h: 0.9, label: "Function 1", step: 1 },
    { kind: "box", at: [0, 0.5], w: 3.4, h: 0.9, label: "Function 2", step: 1 },
    { kind: "box", at: [4.2, 0.5], w: 3.4, h: 0.9, label: "Function 3", step: 1 },
    { kind: "segment", from: [-0.8, 1.95], to: [-4.2, 0.95], step: 1 },
    { kind: "segment", from: [0, 1.95], to: [0, 0.95], step: 1 },
    { kind: "segment", from: [0.8, 1.95], to: [4.2, 0.95], step: 1 },
    { kind: "box", at: [0, -2], w: 4, h: 0.9, label: "Global data", tone: "bad", step: 3 },
    { kind: "segment", from: [-4.2, 0.05], to: [-1.2, -1.55], tone: "bad", step: 3 },
    { kind: "segment", from: [0, 0.05], to: [0, -1.55], tone: "bad", step: 3 },
    { kind: "segment", from: [4.2, 0.05], to: [1.2, -1.55], tone: "bad", step: 3 },
  ],
};

/** OOP: two objects, each a frame holding its own data and functions; the data is linked only to its own functions, and object A calls object B's functions. */
const oopFigure: Figure = {
  alt: "Two frames side by side, marked Object A and Object B. Each holds a box marked Data above a box marked Functions, joined to each other inside the frame. An arrow marked calls goes from Object A's functions to Object B's functions.",
  axes: "none",
  view: { x: [-6.4, 6.4], y: [-2.4, 3] },
  elements: [
    { kind: "box", at: [-3.6, 0], w: 4.4, h: 4, step: 1 },
    { kind: "label", at: [-3.6, 2], label: "Object A", labelAt: "n", step: 1 },
    { kind: "box", at: [-3.6, 0.9], w: 3.4, h: 0.9, label: "Data", tone: "good", step: 1 },
    { kind: "box", at: [-3.6, -0.9], w: 3.4, h: 0.9, label: "Functions", step: 1 },
    { kind: "box", at: [3.6, 0], w: 4.4, h: 4, step: 1 },
    { kind: "label", at: [3.6, 2], label: "Object B", labelAt: "n", step: 1 },
    { kind: "box", at: [3.6, 0.9], w: 3.4, h: 0.9, label: "Data", tone: "good", step: 1 },
    { kind: "box", at: [3.6, -0.9], w: 3.4, h: 0.9, label: "Functions", step: 1 },
    { kind: "segment", from: [-3.6, 0.45], to: [-3.6, -0.45], tone: "good", step: 3 },
    { kind: "segment", from: [3.6, 0.45], to: [3.6, -0.45], tone: "good", step: 3 },
    { kind: "vector", from: [-1.9, -0.9], to: [1.9, -0.9], step: 4 },
    { kind: "label", at: [0, -0.9], label: "calls", labelAt: "n", step: 4 },
  ],
};

/** A class and its objects: two objects s1 and s2, each with its own roll number, made from class Student. */
const classFigure: Figure = {
  alt: "Two boxes marked Object s1 and Object s2, each with its own data box below it, roll = 1 and roll = 2. Above them a box marked class Student, with an arrow from it to each object.",
  axes: "none",
  view: { x: [-6, 6], y: [-2.1, 2.9] },
  elements: [
    { kind: "box", at: [-3.2, -0.2], w: 3.6, h: 0.9, label: "Object s1", step: 1 },
    { kind: "box", at: [3.2, -0.2], w: 3.6, h: 0.9, label: "Object s2", step: 1 },
    { kind: "box", at: [-3.2, -1.25], w: 3.6, h: 0.8, label: "roll = 1", tone: "muted", step: 2 },
    { kind: "box", at: [3.2, -1.25], w: 3.6, h: 0.8, label: "roll = 2", tone: "muted", step: 2 },
    { kind: "box", at: [0, 2.2], w: 5, h: 1, label: "class Student", tone: "good", step: 3 },
    { kind: "vector", from: [-1.2, 1.7], to: [-2.8, 0.3], step: 4 },
    { kind: "vector", from: [1.2, 1.7], to: [2.8, 0.3], step: 4 },
  ],
};

/** Encapsulation: class Account wraps balance with deposit() and withdraw(); other code calls deposit(), and a direct reach for the data is blocked at the class's wall. */
const capsuleFigure: Figure = {
  alt: "A frame marked class Account holding two function boxes, deposit() and withdraw(), each joined to a data box marked balance. Outside the frame, a box marked Other code has an arrow to deposit(), and a second arrow, marked Blocked, that stops at the frame's wall.",
  axes: "none",
  view: { x: [-6.6, 6.2], y: [-2.4, 2.7] },
  elements: [
    { kind: "box", at: [2.1, 0], w: 7.4, h: 3.6, step: 1 },
    { kind: "label", at: [2.1, 1.8], label: "class Account", labelAt: "n", step: 1 },
    { kind: "box", at: [0.3, 0.7], w: 3.3, h: 0.8, label: "deposit()", step: 1 },
    { kind: "box", at: [0.3, -0.7], w: 3.3, h: 0.8, label: "withdraw()", step: 1 },
    { kind: "box", at: [4.3, 0], w: 2.6, h: 0.9, label: "balance", tone: "good", step: 1 },
    { kind: "segment", from: [1.95, 0.7], to: [3, 0.2], tone: "good", step: 1 },
    { kind: "segment", from: [1.95, -0.7], to: [3, -0.2], tone: "good", step: 1 },
    { kind: "box", at: [-4.85, 0], w: 3.3, h: 1, label: "Other code", step: 2 },
    { kind: "vector", from: [-3.2, 0.3], to: [-1.35, 0.7], tone: "good", step: 2 },
    { kind: "vector", from: [-3.2, -0.35], to: [-1.95, -1.15], tone: "bad", step: 2 },
    { kind: "label", at: [-3.4, -1.0], label: "Blocked", labelAt: "s", tone: "bad", step: 2 },
  ],
};

/** Inheritance: Bird at the top; Flying bird and Non-flying bird below it; Robin under Flying bird and Penguin under Non-flying bird. */
const birdFigure: Figure = {
  alt: "A tree of classes. Bird is at the top, marked Base class on its left and Lays eggs on its right. Below it are Flying bird and Non-flying bird, each joined to Bird. Robin is below Flying bird and Penguin below Non-flying bird.",
  axes: "none",
  view: { x: [-6.4, 6.4], y: [-2.5, 2.6] },
  elements: [
    { kind: "box", at: [0, 1.8], w: 3, h: 0.8, label: "Bird", tone: "good", step: 1 },
    { kind: "box", at: [-3.2, 0], w: 3.8, h: 0.8, label: "Flying bird", step: 1 },
    { kind: "segment", from: [-0.6, 1.4], to: [-3.2, 0.4], step: 1 },
    { kind: "box", at: [3.2, 0], w: 4.6, h: 0.8, label: "Non-flying bird", step: 2 },
    { kind: "segment", from: [0.6, 1.4], to: [3.2, 0.4], step: 2 },
    { kind: "box", at: [-3.2, -1.8], w: 2.6, h: 0.8, label: "Robin", step: 2 },
    { kind: "segment", from: [-3.2, -0.4], to: [-3.2, -1.4], step: 2 },
    { kind: "box", at: [3.2, -1.8], w: 2.8, h: 0.8, label: "Penguin", step: 2 },
    { kind: "segment", from: [3.2, -0.4], to: [3.2, -1.4], step: 2 },
    { kind: "label", at: [1.7, 1.8], label: "Lays eggs", labelAt: "e", tone: "good", step: 3 },
    { kind: "label", at: [-1.7, 1.8], label: "Base class", labelAt: "w", tone: "muted", step: 4 },
  ],
};

/** Polymorphism: Shape's draw() is redefined in Circle, Box and Triangle; the same call draws a circle, a square or a triangle. */
const shapeFigure: Figure = {
  alt: "A box marked Shape: draw() at the top, joined to three boxes below it marked Circle, Box and Triangle. Under each is what its draw() gives: a circle, a square and a triangle.",
  axes: "none",
  view: { x: [-6.4, 6.4], y: [-2.6, 2.5] },
  elements: [
    { kind: "box", at: [0, 1.8], w: 4.6, h: 0.8, label: "Shape: draw()", tone: "good", step: 1 },
    { kind: "box", at: [-4, 0.2], w: 2.8, h: 0.8, label: "Circle", step: 1 },
    { kind: "box", at: [0, 0.2], w: 2.8, h: 0.8, label: "Box", step: 1 },
    { kind: "box", at: [4, 0.2], w: 2.8, h: 0.8, label: "Triangle", step: 1 },
    { kind: "segment", from: [-0.8, 1.4], to: [-4, 0.6], step: 1 },
    { kind: "segment", from: [0, 1.4], to: [0, 0.6], step: 1 },
    { kind: "segment", from: [0.8, 1.4], to: [4, 0.6], step: 1 },
    { kind: "circle", centre: [-4, -1.5], r: 0.6, tone: "good", step: 2 },
    { kind: "box", at: [0, -1.5], w: 1.2, h: 1.2, tone: "good", step: 2 },
    { kind: "area", points: [[3.3, -2.1], [4.7, -2.1], [4, -0.9]], tone: "good", step: 2 },
  ],
};

/** Message passing: another object sends employee the message salary with the information name, and employee sends back the salary. */
const messageFigure: Figure = {
  alt: "Two boxes, Other object on the left and employee on the right. An arrow from Other object to employee is marked salary(name); an arrow back from employee to Other object is marked the salary.",
  axes: "none",
  view: { x: [-6.4, 6.4], y: [-1.2, 2] },
  elements: [
    { kind: "box", at: [-4.3, 0.5], w: 3.8, h: 1.4, label: "Other object", step: 3 },
    { kind: "box", at: [4.5, 0.5], w: 3.4, h: 1.4, label: "employee", tone: "good", step: 3 },
    { kind: "vector", from: [-2.4, 0.8], to: [2.8, 0.8], step: 4 },
    { kind: "label", at: [0.2, 0.8], label: "salary(name)", labelAt: "n", step: 4 },
    { kind: "vector", from: [2.8, 0.2], to: [-2.4, 0.2], tone: "good", step: 5 },
    { kind: "label", at: [0.2, 0.2], label: "the salary", labelAt: "s", tone: "good", step: 5 },
  ],
};

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`A bank's program keeps every account's balance in data that all 200 of its functions can change. One balance suddenly reads −5,000 rupees. How many functions might have done it? And how could the program be built so that you need to check only two?`,
    reveal: t`Any of the 200 might have done it, because the data is open to every function. Built the object-oriented way, each balance sits inside an account object, and only that object's two functions, \`deposit()\` and \`withdraw()\`, can change it. So those two are the only ones to check.`,
  },
  explanation: {
    intuition: [
      t`Every program has two parts: its data, and the work done on that data.`,
      t`**Procedure-oriented programming** writes the work as functions, which share the data between them.`,
      t`**Object-oriented programming** (OOP) builds the program from **objects**, each holding its data with the functions that use it.`,
      t`An object is like a real thing: a student has a roll number and marks, and can show its result.`,
      t`Other parts of the program ask an object to do a job; they do not reach in and change its data.`,
      t`C is procedure-oriented; C++ adds classes and objects to C, so it supports both styles.`,
    ],
    formal: [
      {
        title: "Procedure-oriented programming",
        points: [
          t`**Procedure-oriented programming** (POP) writes a program as a sequence of tasks, each done by a **function**, a named block of code.`,
          t`A large program is split into functions and designed **top-down**: the main task first, then its smaller parts.`,
          t`Most functions share **global data**, data that every function in the program can read and change.`,
          t`The stress is on the procedures, the steps of doing things, rather than on the data.`,
          t`A slip in any one function can spoil the global data, and finding which function did it is hard.`,
          t`C, Pascal and FORTRAN are procedure-oriented languages.`,
        ],
        figure: popFigure,
      },
      {
        title: "Object-oriented programming",
        points: [
          t`**Object-oriented programming** (OOP) divides a program into **objects**, each holding its own data and the functions that work on it.`,
          t`The stress is on the data rather than on the procedures.`,
          t`An object's data is **hidden**: normally only its own functions can reach it.`,
          t`Objects work together by calling each other's functions.`,
          t`The program is built **bottom-up**: the objects first, then joined into the whole program.`,
          t`New data and functions are easily added when they are needed.`,
        ],
        figure: oopFigure,
      },
      {
        title: "Objects and classes",
        points: [
          t`An **object** is a thing the program works with while it runs, such as a student or a bank account.`,
          t`Each object has data, its **state**, and functions, its **behaviour**.`,
          t`A **class** is a user-defined data type: the plan that lists the data and functions its objects will have.`,
          t`Once a class is defined, any number of objects of it can be created.`,
          t`Each object holds its own data: \`s1\` and \`s2\` of class \`Student\` have their own roll numbers.`,
          t`\`Student s1;\` declares an object of a class, much as \`int n;\` declares a variable of type \`int\`.`,
        ],
        figure: classFigure,
      },
      {
        title: "Encapsulation and data abstraction",
        points: [
          t`**Encapsulation** is the wrapping of data and functions into a single unit, the **class**.`,
          t`Outside code reaches the data through those functions, not directly: keeping it out of direct reach is **data hiding**.`,
          t`**Data abstraction** is showing the essential features and leaving out the background details.`,
          t`A driver uses the steering and pedals without knowing how the engine works: that is abstraction.`,
          t`A class lists the data, its **attributes**, and the functions, its **member functions**, that its objects need.`,
          t`Classes use data abstraction, so they are known as **abstract data types** (ADTs).`,
        ],
        figure: capsuleFigure,
      },
      {
        title: "Inheritance",
        points: [
          t`**Inheritance** is the process by which objects of one class acquire the properties of objects of another class.`,
          t`It builds a **hierarchy** of classes: a robin is a flying bird, and a flying bird is a bird.`,
          t`Each class has its own features plus those of the classes above it: every bird lays eggs.`,
          t`The class inherited from is the **base class**; the new class built from it is the **derived class**.`,
          t`Inheritance gives **reusability**: a new class adds features to an existing class without changing it.`,
          t`The derived class then has the features of both classes.`,
        ],
        figure: birdFigure,
      },
      {
        title: "Polymorphism",
        points: [
          t`**Polymorphism** means 'many forms': one name can act differently on different kinds of data.`,
          t`Here \`Circle\`, \`Box\` and \`Triangle\` each have their own \`draw()\`: the one name draws a circle, a box or a triangle.`,
          t`An operator can be polymorphic too: \`+\` adds two numbers, and C++'s \`string\` class overloads it to join two strings.`,
          t`Making one operator do different jobs is **operator overloading**.`,
          t`Using one function name for different jobs, told apart by their arguments, is **function overloading**.`,
          t`Polymorphism lets objects that differ inside share the same outside interface.`,
        ],
        figure: shapeFigure,
      },
      {
        title: "Dynamic binding",
        points: [
          t`**Binding** is linking a function call to the code that will run for it.`,
          t`In **dynamic binding**, or late binding, that code is not known until the call is made, while the program runs.`,
          t`It goes with polymorphism and inheritance: a call to \`draw()\` on some \`Shape\` runs the right shape's \`draw()\`, chosen while the program runs.`,
          t`In C++ this needs a pointer to \`Shape\` and \`draw()\` declared \`virtual\` (taught later, with polymorphism).`,
          t`Without \`virtual\`, C++ binds the call early, at compile time, to \`Shape\`'s own \`draw()\`.`,
          t`When the link is made while the program is compiled, it is **static**, or early, binding.`,
        ],
      },
      {
        title: "Message passing",
        points: [
          t`Objects talk to one another by sending and receiving **messages**, much as people pass messages.`,
          t`A message to an object is a request to run one of its functions.`,
          t`In \`employee.salary(name);\` the object that receives the message is \`employee\`.`,
          t`The message is \`salary\`, and the information sent with it is \`name\`.`,
          t`The object runs that function and may send back a result, here the salary.`,
          t`An object can be sent messages while it exists, from when it is created until it is destroyed.`,
        ],
        figure: messageFigure,
      },
      {
        title: "Benefits and applications",
        points: [
          t`Inheritance removes repeated code and extends classes that already work.`,
          t`Programs are built from standard working modules, which saves time and raises productivity.`,
          t`Data hiding helps build secure programs whose data code elsewhere cannot change.`,
          t`Many objects of one class can exist together without disturbing each other.`,
          t`Things in the problem, such as a student or an account, map easily onto objects, and the work divides easily by objects.`,
          t`OOP is used in real-time systems, simulation, object-oriented databases, AI and expert systems, and CAD/CAM.`,
        ],
      },
    ],
    worked: {
      prompt: t`A school's program must store each student's roll number and marks, let the marks change only through a function that checks them, and treat a class monitor as a student with one extra duty. Plan it the object-oriented way, and name the OOP idea behind each choice.`,
      steps: [
        t`Make a class \`Student\` holding the data \`roll\` and \`marks\` with the functions \`setMarks()\` and \`show()\`: this wrapping is **encapsulation**.`,
        t`Let outside code change \`marks\` only through \`setMarks()\`, which can refuse a value outside 0 to 100: this is **data hiding**.`,
        t`Create objects such as \`s1\` and \`s2\` of class \`Student\`; each holds its own roll number and marks.`,
        t`Derive a class \`Monitor\` from \`Student\` and add only the duty; the rest is **inherited**, so no code is written twice.`,
        t`Writing \`s1.show();\` sends the message \`show\` to the object \`s1\`: this is **message passing**.`,
      ],
      answer: t`A class \`Student\` wraps \`roll\` and \`marks\` with \`setMarks()\` and \`show()\` (encapsulation); \`marks\` changes only through \`setMarks()\` (data hiding); \`s1\` and \`s2\` are objects with their own data; \`Monitor\` is derived from \`Student\` (inheritance); and \`s1.show();\` is message passing.`,
    },
    visualSpec: t`Build a class, make objects from it, then try to change an object's data from outside: a call through a member function goes in, while a direct reach is stopped at the class's wall.`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Swaps the traits of the two styles: thinks OOP is designed top-down from the main task, with the stress on procedures, and POP bottom-up; so takes bottom-up design for something OOP does not do.",
      remediation: "POP is designed top-down: the main task is split into smaller functions. OOP is built bottom-up: the objects are made first and joined into the program. OOP stresses the data; POP stresses the procedures.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M2",
      mistake: "Mixes up class and object: takes an object for the template or type that classes are made from, or thinks that declaring objects of a class makes new classes.",
      remediation: t`A class is the user-defined type, the plan; an object is one variable of that type. \`Box b1;\` makes \`b1\` an object of class \`Box\`, just as \`int n;\` makes \`n\` a variable of type \`int\`.`,
      fallback: { kind: "none" },
    },
    {
      id: "C01-M3",
      mistake: "Swaps encapsulation and data abstraction: calls showing the essential features without the background details encapsulation, and wrapping data with its functions abstraction.",
      remediation: "Encapsulation is wrapping data and its functions into one unit, the class. Data abstraction is showing the essential features and leaving out the background details.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M4",
      mistake: "Swaps inheritance and polymorphism: thinks polymorphism is one class taking on the properties of another, and inheritance is one name in many forms; so doubts that inheritance gives reuse.",
      remediation: "Inheritance is objects of one class acquiring the properties of another class: it lets a new class reuse an existing one. Polymorphism is one name taking many forms, as when each shape has its own draw().",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M5",
      mistake: "Thinks dynamic binding links a call to its code when the program is compiled, so denies that OOP can choose the code for a call while the program runs.",
      remediation: "Dynamic, or late, binding links a call to its code only when the call is made, while the program runs. Linking it when the program is compiled is static, or early, binding.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M6",
      mistake: "Thinks an object's data is open: that any function may read or change it directly, as with global data, and that objects work together by reaching into each other's data rather than by calling each other's functions.",
      remediation: "In OOP an object's data is hidden: outside code reaches it through the object's own functions, not directly. Objects work together by calling each other's functions, which is message passing.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M7",
      mistake: "Mixes up which languages are object-oriented: takes C or Pascal for object-oriented languages because their programs are built from functions, or puts C++ and Java among the procedure-oriented ones.",
      remediation: "C, Pascal and FORTRAN are procedure-oriented: a program built from functions is not object-oriented. C++ and Java support classes and objects, so they are object-oriented languages.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M8",
      mistake: "Thinks all the objects of a class share one copy of its data, held by the class, so a change made through one object shows in every other.",
      remediation: "Each object gets its own copy of the class's ordinary data, so many objects of one class can exist together without disturbing each other. Changing one object's data leaves the others as they were.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/c-programming/2024 March e5e39108" },
      stem: t`Which statement correctly contrasts procedure-oriented programming (POP) with object-oriented programming (OOP)?`,
      verify: { kind: "value", inputs: {}, params: { q: "compare" } },
      options: [
        { key: "A", text: t`POP builds a program bottom-up; OOP designs it top-down`, correct: false, misconceptionId: "C01-M1", value: "pop_bottom_up" },
        { key: "B", text: t`POP splits a program into functions, OOP into objects`, correct: true, value: "split_functions_objects" },
        { key: "C", text: t`POP and OOP both keep data global, open to every function`, correct: false, misconceptionId: "C01-M6", value: "both_global_data" },
        { key: "D", text: t`POP is the style of C++ and Java; OOP is that of C and Pascal`, correct: false, misconceptionId: "C01-M7", value: "pop_cpp_java" },
      ],
      solution: {
        steps: [
          t`POP splits a large program into functions; OOP splits it into objects, each holding data with its functions.`,
          t`In short: $$\begin{array}{l|l|l} & \text{POP} & \text{OOP} \\ \hline \text{Split into} & \text{functions} & \text{objects} \\ \text{Design} & \text{top-down} & \text{bottom-up} \\ \text{Data} & \text{global} & \text{hidden} \\ \text{Languages} & \text{C, Pascal} & \text{C++, Java} \end{array}$$`,
          t`So POP is the top-down style of C and Pascal, and OOP keeps data hidden in objects, not global.`,
        ],
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/c-programming/2026 March f052e17c" },
      stem: t`Which one of the following is NOT a feature of object-oriented programming?`,
      verify: { kind: "value", inputs: {}, params: { q: "not_feature" } },
      options: [
        { key: "A", text: t`A program is designed bottom-up, from the objects to the whole`, correct: false, misconceptionId: "C01-M1", value: "bottom_up_design" },
        { key: "B", text: t`Objects work together by calling each other's functions`, correct: false, misconceptionId: "C01-M6", value: "message_calls" },
        { key: "C", text: t`The code a call runs can be chosen while the program runs`, correct: false, misconceptionId: "C01-M5", value: "run_time_choice" },
        { key: "D", text: t`The stress is on the procedures, the steps, more than the data`, correct: true, value: "procedure_emphasis" },
      ],
      solution: {
        steps: [
          t`OOP puts the stress on the data; the stress on procedures belongs to procedure-oriented programming.`,
          t`OOP is designed bottom-up, its objects work together by calling each other's functions (message passing), and dynamic binding chooses a call's code while the program runs.`,
          t`So the stress on procedures is the one that is not a feature of OOP.`,
        ],
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "authored" },
      stem: t`Which pairing of an OOP idea with its meaning is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "pairing" } },
      options: [
        { key: "A", text: t`Encapsulation: showing the essential features and leaving out the background details`, correct: false, misconceptionId: "C01-M3", value: "encapsulation_essentials" },
        { key: "B", text: t`Object: the user-defined type that lists the data and functions to be held`, correct: false, misconceptionId: "C01-M2", value: "object_template" },
        { key: "C", text: t`Inheritance: objects of one class acquire the properties of objects of another`, correct: true, value: "inheritance_acquire" },
        { key: "D", text: t`Polymorphism: a new class takes on the data and functions of an existing class`, correct: false, misconceptionId: "C01-M4", value: "polymorphism_acquire" },
      ],
      solution: {
        steps: [
          t`Inheritance is the process by which objects of one class acquire the properties of objects of another class.`,
          t`Polymorphism is one name in many forms, and showing only the essentials is data abstraction; encapsulation is wrapping data and functions into a class.`,
          t`The user-defined type is the class; an object is one variable of it.`,
        ],
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/c-programming/2023 March b944a7b8" },
      stem: t`Which one of the following is NOT a benefit of object-oriented programming?`,
      verify: { kind: "value", inputs: {}, params: { q: "not_benefit" } },
      options: [
        { key: "A", text: t`Any function can change the global data, so data need not be passed around`, correct: true, value: "global_data_free" },
        { key: "B", text: t`Many objects of one class can exist together without disturbing each other's data`, correct: false, misconceptionId: "C01-M8", value: "objects_coexist" },
        { key: "C", text: t`Data hiding keeps an object's data safe from code outside its class`, correct: false, misconceptionId: "C01-M6", value: "data_hiding_safe" },
        { key: "D", text: t`Inheritance lets a new class reuse an existing class, removing repeated code`, correct: false, misconceptionId: "C01-M4", value: "inheritance_reuse" },
      ],
      solution: {
        steps: [
          t`Inheritance reuses classes that already work, data hiding protects data, and objects of one class each keep their own data: all three are benefits of OOP.`,
          t`Global data that any function can change belongs to procedure-oriented programming, and OOP avoids it: a slip in one function can spoil it for all.`,
        ],
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "authored" },
      stem: t`A program has this class, and \`set()\` stores its argument in \`length\`:
\`\`\`cpp
class Box {
  private:
    int length;
  public:
    void set(int l);
};
Box b1, b2;
\`\`\`
Which statement is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "box_objects" } },
      options: [
        { key: "A", text: t`\`b1\` and \`b2\` are two more classes, copies of \`Box\``, correct: false, misconceptionId: "C01-M2", value: "objects_new_classes" },
        { key: "B", text: t`\`Box\` is a class, and \`b1\` and \`b2\` are objects of it`, correct: true, value: "box_class_objects" },
        { key: "C", text: t`\`main()\` may write \`b1.length = 5;\` to set the length`, correct: false, misconceptionId: "C01-M6", value: "outside_sets_length" },
        { key: "D", text: t`\`b1.set(5);\` sets the length of \`b2\` as well`, correct: false, misconceptionId: "C01-M8", value: "shared_length" },
      ],
      solution: {
        steps: [
          t`\`Box\` is a class, a user-defined type; \`Box b1, b2;\` creates two objects of it, not new classes.`,
          t`\`length\` is under \`private:\`, so \`main()\` cannot write \`b1.length = 5;\`; the class's own functions, such as \`set()\`, reach it.`,
          t`Each object holds its own \`length\`, so \`b1.set(5);\` changes the length of \`b1\` alone.`,
        ],
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following statements is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "statement" } },
      options: [
        { key: "A", text: t`Dynamic binding links each call to its code when the program is compiled`, correct: false, misconceptionId: "C01-M5", value: "binding_compile_time" },
        { key: "B", text: t`OOP design starts from the main task and splits it into smaller functions`, correct: false, misconceptionId: "C01-M1", value: "oop_top_down" },
        { key: "C", text: t`C is object-oriented, because its programs are built from functions`, correct: false, misconceptionId: "C01-M7", value: "c_object_oriented" },
        { key: "D", text: t`A class is called an abstract data type, since it uses data abstraction`, correct: true, value: "class_adt" },
      ],
      solution: {
        steps: [
          t`Classes use data abstraction, showing the essentials and leaving out the details, so they are called abstract data types.`,
          t`Dynamic binding links a call to its code while the program runs; linking it at compile time is static binding.`,
          t`C is procedure-oriented although its programs are built from functions, and OOP design is bottom-up, not from the main task down.`,
        ],
      },
    },
  ],
  engineNotes: [
    "C01-M8 is tested on ordinary data members; static data members, which all objects of a class do share, come with classes (C03).",
  ],
};
