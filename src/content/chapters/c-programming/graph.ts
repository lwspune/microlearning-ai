import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * C++ Programming prerequisite graph (MSBSHSE Std XII Computer Science syllabus, taught from Balagurusamy's Object-Oriented Programming with C++):
 * object-oriented programming in C++: classes, constructors, inheritance, polymorphism and files.
 * `sources`: PYQ Vault's Maharashtra HSC Computer Science subtopics (PLAN.md "NDA General Ability and Computer Science").
 */
const S = (sub: string) => `mh-hsc-12/c-programming#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "oop-concepts", title: "Object-Oriented Programming", group: "Ideas", tier: "core",
    oneLiner: t`Object-oriented programming builds a program from objects that bundle data with the functions that work on it, using encapsulation, inheritance and polymorphism`,
    prereqs: [], ext: [], sources: [S("Object Oriented Programming")],
  },
  {
    id: "C02", slug: "cpp-basics", title: "C++ Tokens, Data Types and Operators", group: "Ideas", tier: "core",
    oneLiner: t`A C++ program is built from tokens (keywords, identifiers, constants, operators); its basic data types have fixed sizes and its operators follow precedence rules`,
    prereqs: [], ext: [], sources: [S("C++ Programs")],
  },
  {
    id: "C03", slug: "classes-objects", title: "Classes and Objects", group: "Classes", tier: "core",
    oneLiner: t`A class declares private data and public member functions; an object is a variable of that class, and its members are reached with the dot operator`,
    prereqs: ["C01", "C02"], ext: [], sources: [S("Classes and Objects"), S("C++ Programs")],
  },
  {
    id: "C04", slug: "functions-pointers", title: "Functions, Pointers and References", group: "Functions", tier: "core",
    oneLiner: t`Functions take arguments by value, by reference or through pointers; C++ adds inline functions, default arguments and function overloading`,
    prereqs: ["C02"], ext: [], sources: [S("Functions and Pointers"), S("C++ Programs")],
  },
  {
    id: "C05", slug: "constructors-destructors", title: "Constructors and Destructors", group: "Classes", tier: "core",
    oneLiner: t`A constructor has the class's name and runs when an object is created; a destructor (~name) runs when it is destroyed, in the reverse order`,
    prereqs: ["C03"], ext: [], sources: [S("Constructors and Destructors"), S("C++ Programs")],
  },
  {
    id: "C06", slug: "inheritance", title: "Inheritance", group: "Reuse", tier: "core",
    oneLiner: t`A derived class inherits the members of a base class; single, multiple, multilevel, hierarchical and hybrid inheritance differ in how the classes are linked`,
    prereqs: ["C03"], ext: [], sources: [S("Inheritance"), S("C++ Programs")],
  },
  {
    id: "C07", slug: "polymorphism-operator-overloading", title: "Polymorphism and Operator Overloading", group: "Reuse", tier: "core",
    oneLiner: t`Overloaded functions and operators are chosen when the program is compiled; virtual functions are chosen while it runs, through a base-class pointer`,
    prereqs: ["C04", "C06"], ext: [], sources: [S("Polymorphism and Operator Overloading"), S("C++ Programs")],
  },
  {
    id: "C08", slug: "files-streams", title: "Files and Streams", group: "Files", tier: "core",
    oneLiner: t`C++ reads and writes files through stream objects of ifstream, ofstream and fstream, opened in modes such as ios::in, ios::out and ios::app`,
    prereqs: ["C03"], ext: [], sources: [S("Files and Streams")],
  },
];
