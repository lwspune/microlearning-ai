import type { Concept, Figure, FigureElement } from "../../../types.ts";
import { t } from "../../../rawText.ts";

type Tok = [string, number, number, string, "a" | "b", number];
// token, centre x, box width, its kind, label row (a: upper, b: lower), the step its label appears at
const TOKENS: Tok[] = [
  ["int", 1, 2, "keyword", "a", 3],
  ["sum", 3.7, 2.2, "identifier", "b", 4],
  ["=", 6.1, 1.2, "operator", "a", 6],
  ["a", 8.4, 1.2, "identifier", "b", 4],
  ["+", 10.7, 1.2, "operator", "a", 6],
  ["10", 13.1, 1.6, "constant", "b", 5],
  [";", 15.5, 1.2, "punctuator", "a", 6],
];

/** The statement int sum = a + 10; split into its seven tokens, each named under it. */
const tokenFigure: Figure = {
  alt: "The statement int sum = a + 10; drawn as seven boxes in a row, one per token: int, sum, =, a, +, 10 and the semicolon. A line runs down from each box to its kind: int is a keyword; sum and a are identifiers; = and + are operators; 10 is a constant; the semicolon is a punctuator.",
  axes: "none",
  view: { x: [-1, 18], y: [-1.2, 4] },
  elements: [
    ...TOKENS.map(([tok, x, w]): FigureElement => ({ kind: "box", at: [x, 3], w, h: 1.2, label: tok, step: 1 })),
    ...TOKENS.flatMap(([, x, , kind, row, step]): FigureElement[] => [
      { kind: "segment", from: [x, 2.4], to: [x, row === "a" ? 1.6 : 0.2], tone: "muted", step },
      { kind: "label", at: [x, row === "a" ? 1.5 : 0.1], label: kind, labelAt: "s", tone: row === "a" ? "accent" : "good", step },
    ]),
  ],
};

const ROWS: [string, number, number, string, number][] = [
  ["char", 4.2, 1, "1 byte", 2],
  ["int", 3, 4, "4 bytes (Turbo C++: 2)", 3],
  ["float", 1.8, 4, "4 bytes", 4],
  ["double", 0.6, 8, "8 bytes", 5],
];

/** The bytes each basic type takes on a modern compiler: one cell per byte. */
const bytesFigure: Figure = {
  alt: "Four rows of cells, one cell per byte, on a modern 32- or 64-bit compiler. char has 1 cell, 1 byte. int has 4 cells, 4 bytes, with a note that it is 2 bytes on Turbo C++. float has 4 cells, 4 bytes. double has 8 cells, 8 bytes.",
  axes: "none",
  view: { x: [-3, 14], y: [-0.2, 5.9] },
  elements: [
    { kind: "label", at: [5, 5.1], label: "Bytes on a 32- or 64-bit compiler", labelAt: "n", tone: "muted" },
    ...ROWS.flatMap(([type, y, n, size, step]): FigureElement[] => [
      { kind: "label", at: [-0.2, y], label: type, labelAt: "w", step },
      ...Array.from({ length: n }, (_, i): FigureElement => ({ kind: "box", at: [0.5 + i, y], w: 1, h: 0.8, step })),
      { kind: "label", at: [n + 0.2, y], label: size, labelAt: "e", tone: "muted", step },
    ]),
  ],
};

const lane = (y: number, title: string, boxes: [string, string, string], arrows: [string, string], step: number): FigureElement[] => [
  { kind: "label", at: [0.2, y + 1], label: title, labelAt: "e", step },
  ...boxes.map((label, i): FigureElement => ({ kind: "box", at: [1.6 + 4.8 * i, y], w: 2.8, h: 0.9, label, tone: label.startsWith("y") ? "good" : "accent", step })),
  ...arrows.flatMap((label, i): FigureElement[] => [
    { kind: "vector", from: [3.1 + 4.8 * i, y], to: [4.9 + 4.8 * i, y], step },
    { kind: "label", at: [4 + 4.8 * i, y + 0.3], label, labelAt: "n", tone: "muted", step },
  ]),
];

/** Prefix and postfix side by side, starting from x = 5: y = ++x adds first then copies; y = x++ copies first then adds. */
const incFigure: Figure = {
  alt: "Two rows, both starting from x = 5. Top row, y = ++x: the box x = 5, an arrow labelled add 1 to x = 6, then an arrow labelled copy to y = 6. Bottom row, y = x++: the box x = 5, an arrow labelled copy to y = 5, then an arrow labelled add 1 to x = 6.",
  axes: "none",
  view: { x: [-0.4, 13.2], y: [-0.2, 5.3] },
  elements: [
    ...lane(3.6, "y = ++x;", ["x = 5", "x = 6", "y = 6"], ["add 1", "copy"], 1),
    ...lane(0.8, "y = x++;", ["x = 5", "y = 5", "x = 6"], ["copy", "add 1"], 3),
  ],
};

const tokRow = (y: number, toks: string[], step: number, hot: string[] = [], note?: string): FigureElement[] => [
  ...toks.map((label, i): FigureElement => ({ kind: "box", at: [0.6 + 1.4 * i, y], w: 1.1, h: 0.9, label, tone: hot.includes(label) ? "good" : "accent", step })),
  ...(note ? [{ kind: "label", at: [7.6, y], label: note, labelAt: "e", tone: "muted", step } as FigureElement] : []),
];

/** 2 + 9 % 4 * 5 worked one operator at a time: % and * first, left to right, then +. */
const precFigure: Figure = {
  alt: "The expression 2 + 9 % 4 * 5 as a row of boxes, with the * drawn as × and a note saying so; % and × are marked as acting first. Below it, row by row: 2 + 1 × 5, noted 9 % 4 = 1; then 2 + 5, noted 1 × 5 = 5; then 7, noted 2 + 5 = 7.",
  axes: "none",
  view: { x: [-0.4, 12.6], y: [-0.6, 5.2] },
  elements: [
    ...tokRow(4.4, ["2", "+", "9", "%", "4", "×", "5"], 1, ["%", "×"]),
    ...tokRow(3, ["2", "+", "1", "×", "5"], 3, [], "9 % 4 = 1"),
    ...tokRow(1.6, ["2", "+", "5"], 4, [], "1 × 5 = 5"),
    ...tokRow(0.2, ["7"], 4, ["7"], "2 + 5 = 7"),
    { kind: "label", at: [1.8, 0.2], label: "(× is C++'s * operator)", labelAt: "e", tone: "muted", step: 1 },
  ],
};

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`Riya's four test scores add up to 15. To find their average, she writes:

\`\`\`cpp
int total = 15, count = 4;
float avg = total / count;
cout << avg;
\`\`\`

She expects \`3.75\`. What does it print?`,
    reveal: t`It prints \`3\`. Both \`total\` and \`count\` are \`int\`, so \`total / count\` is **integer division**: \`15 / 4\` gives \`3\`, and the fraction is dropped. Only then is \`3\` stored in the \`float\`. Writing \`float(total) / count\` turns \`total\` into a \`float\` first, and the division gives \`3.75\`.`,
  },
  explanation: {
    intuition: [
      t`A C++ program is a set of statements, and the compiler reads each one as small pieces called tokens.`,
      t`\`cout\` shows output on the screen, and \`cin\` reads what the user types.`,
      t`A **variable** is a named place in memory; its **data type** says what it holds and how many bytes it takes.`,
      t`**Operators** such as \`+\`, \`%\` and \`<\` work on values to give new values.`,
      t`When an expression has several operators, fixed precedence rules decide which acts first.`,
      t`Types change results: \`7 / 2\` is \`3\`, but \`7 / 2.0\` is \`3.5\`.`,
    ],
    formal: [
      {
        title: "The structure of a C++ program",
        points: [
          t`\`#include <iostream>\` brings in \`cin\` and \`cout\`; a line starting with \`#\` is a **preprocessor directive**.`,
          t`\`using namespace std;\` lets the program write \`cout\` for \`std::cout\`.`,
          t`Every program starts running at \`int main()\`; its statements sit between \`{\` and \`}\`, and each simple statement ends with \`;\`.`,
          t`\`cout << "Sum = " << a + b;\` sends output to the screen: \`<<\` is the **insertion** (put to) operator.`,
          t`\`cin >> a >> b;\` reads two values from the keyboard: \`>>\` is the **extraction** (get from) operator.`,
          t`\`return 0;\` ends \`main()\`. Turbo C++, as in the HSC papers, writes \`#include <iostream.h>\` and \`void main()\` instead.`,
        ],
      },
      {
        title: "Tokens",
        points: [
          t`A **token** is the smallest unit of a program that the compiler recognises, as a word is in a sentence.`,
          t`Balagurusamy lists five kinds: keywords, identifiers, constants, strings and operators; many books also count punctuators, such as \`;\` and \`{ }\`.`,
          t`A **keyword** is a word reserved by C++ with a fixed meaning, such as \`int\`, \`if\`, \`while\` or \`return\`.`,
          t`An **identifier** is a name the programmer gives to a variable, a function, an array or a class.`,
          t`A **constant**, or **literal**, is a fixed value written in the program, such as \`10\` or \`3.14\`.`,
          t`An **operator** acts on values, as \`=\` and \`+\` do; a **punctuator** such as \`;\`, \`,\` or \`{ }\` separates and groups.`,
        ],
        figure: tokenFigure,
      },
      {
        title: "Identifiers, constants and strings",
        points: [
          t`An identifier is made of letters, digits and the underscore \`_\`, and must not begin with a digit.`,
          t`It cannot be a keyword, and it has no spaces or other symbols, such as \`-\` or \`.\`.`,
          t`C++ is **case-sensitive**: \`total\`, \`Total\` and \`TOTAL\` are three different names.`,
          t`So \`total_marks\` and \`m1\` are valid names; \`1st\`, \`my marks\`, \`net-pay\` and \`float\` are not.`,
          t`Constants may be integers (\`25\`), floating-point (\`3.14\`, or \`2.5e3\` for 2500) or a single character in single quotes (\`'A'\`).`,
          t`A **string** constant is characters in double quotes, such as \`"Sum = "\`; C++ ends it with a hidden \`'\0'\` character.`,
        ],
      },
      {
        title: "Basic data types",
        points: [
          t`A **data type** tells the compiler what a variable holds and how many bytes of memory it gets.`,
          t`\`char\` holds one character, such as \`'A'\`, kept as its code (65); it takes 1 byte on every compiler.`,
          t`\`int\` holds a whole number: 2 bytes on 16-bit Turbo C++, 4 bytes on modern 32- and 64-bit compilers.`,
          t`\`float\` holds a number with a fraction, to about 7 significant digits, usually in 4 bytes.`,
          t`\`double\` holds a fraction to about 15 significant digits, usually in 8 bytes, Turbo C++ included.`,
          t`\`void\` means no value: a function of type \`void\` returns nothing.`,
        ],
        figure: bytesFigure,
      },
      {
        title: "Type modifiers",
        points: [
          t`The **modifiers** \`signed\`, \`unsigned\`, \`short\` and \`long\` change the range of a basic type.`,
          t`An \`int\` is \`signed\` unless told otherwise: a 2-byte one, as on Turbo C++, holds −32768 to 32767.`,
          t`\`unsigned\` gives up negative values, so the same 2 bytes hold 0 to 65535.`,
          t`A \`short int\` takes at least 2 bytes, and a \`long int\` at least 4 (exactly 4 on Turbo C++).`,
          t`On Turbo C++, 8! = 40320 is already too big for an \`int\`, so the HSC factorial programs use \`long\`.`,
          t`Standard C++ also has \`bool\`, which holds \`true\` or \`false\`; \`cout\` shows them as 1 and 0.`,
        ],
      },
      {
        title: "Arithmetic operators",
        points: [
          t`The arithmetic operators are \`+\`, \`-\`, \`*\`, \`/\` and \`%\`, the **modulus**, which gives a remainder.`,
          t`When both operands are integers, \`/\` gives only the whole part: \`17 / 5\` is \`3\`, and the fraction is dropped.`,
          t`\`%\` needs two integers: \`17 % 5\` is \`2\`; with a \`float\` operand it is an error.`,
          t`With negatives, \`/\` cuts toward zero and \`%\` takes the left operand's sign: \`-17 / 5\` is \`-3\`, \`-17 % 5\` is \`-2\`.`,
          t`A check that holds for any \`b\` other than 0: \`(a / b) * b + a % b\` equals \`a\`.`,
          t`So for a positive \`n\`, \`n % 10\` is its last digit and \`n / 10\` drops that digit.`,
        ],
      },
      {
        title: "Relational, logical and assignment operators",
        points: [
          t`The relational operators \`<\`, \`<=\`, \`>\`, \`>=\`, \`==\` (equal to) and \`!=\` (not equal to) give true (1) or false (0).`,
          t`\`=\` assigns and \`==\` compares: \`if (x = 5)\` stores 5 in \`x\` and is always true.`,
          t`Logical \`&&\` (AND) is true only when both sides are, \`||\` (OR) when at least one is, and \`!\` (NOT) reverses.`,
          t`\`&&\` and \`||\` stop early: in \`a > 0 && b > 0\`, if \`a > 0\` is false, \`b > 0\` is not checked.`,
          t`Compound assignment: \`x += 3\` means \`x = x + 3\`, and likewise \`-=\`, \`*=\`, \`/=\` and \`%=\`.`,
          t`The right side is worked out first: \`x *= y + 1\` means \`x = x * (y + 1)\`.`,
        ],
      },
      {
        title: "Increment and decrement",
        points: [
          t`\`++\` adds 1 to a variable, and \`--\` takes 1 away.`,
          t`**Prefix** \`++x\` adds 1 first; the expression then uses the new value.`,
          t`**Postfix** \`x++\` hands the old value to the expression, then adds 1.`,
          t`With \`x = 5\`, \`y = ++x;\` gives \`y\` the value 6, while \`y = x++;\` gives it 5; both leave \`x\` at 6.`,
          t`On a line of its own, \`x++;\` does the same as \`++x;\`: each adds 1.`,
          t`Reusing a variable that \`++\` or \`--\` changes in one expression, as in \`i++ + ++i\` or \`i + i++\`, can be undefined: avoid it.`,
        ],
        figure: incFigure,
      },
      {
        title: "Conditional, sizeof and scope operators",
        points: [
          t`The **conditional operator** \`?:\` takes three operands: \`c ? p : q\` gives \`p\` if \`c\` is true, else \`q\`.`,
          t`So \`small = (a < b) ? a : b;\` stores the smaller of \`a\` and \`b\`.`,
          t`\`sizeof\` gives the size in bytes of a type or a variable: \`sizeof(char)\` is 1 on every compiler.`,
          t`\`sizeof(int)\` is 2 on Turbo C++ and 4 on modern compilers, so a program asks rather than assumes.`,
          t`The **scope resolution operator** \`::\` reaches a global variable hidden by a local one of the same name, as \`::x\`.`,
        ],
      },
      {
        title: "Precedence and associativity",
        points: [
          t`**Precedence** decides which operator acts first when one expression has several.`,
          t`\`*\`, \`/\` and \`%\` come before \`+\` and \`-\`: in \`2 + 9 % 4 * 5\`, the \`%\` and \`*\` act first.`,
          t`**Associativity** settles operators of one level: \`* / %\` go left to right, so \`9 % 4\` comes first, giving \`1\`.`,
          t`Then \`1 * 5\` gives \`5\`, and last \`2 + 5\` gives \`7\`.`,
          t`Assignment goes right to left: \`a = b = 5\` sets \`b\` to 5 first, then \`a\`.`,
          t`Brackets come before both rules: \`(2 + 9) % 4\` is \`3\`.`,
        ],
        figure: precFigure,
      },
      {
        title: "The order of the operators",
        points: [
          t`Highest is \`::\`, then the postfix \`x++\` and \`x--\`.`,
          t`Next the unary operators: prefix \`++x\` and \`--x\`, \`!\`, unary \`-\` and \`sizeof\`.`,
          t`Then \`* / %\`, then \`+ -\`, then \`<<\` and \`>>\`.`,
          t`Then \`< <= > >=\`, then \`== !=\`; below them \`&&\`, and then \`||\`.`,
          t`Lowest of these: \`?:\` and the assignments \`=\`, \`+=\` and the like, which go right to left.`,
          t`So \`a + b > c && d\` means \`((a + b) > c) && d\`, and \`cout << a + b\` adds first.`,
        ],
      },
      {
        title: "Implicit type conversion",
        points: [
          t`When an operator joins two different types, C++ first converts the narrower one to the wider type.`,
          t`The usual order, narrowest first: \`char\` and \`short\` become \`int\`, then \`int\` → \`long\` → \`float\` → \`double\`.`,
          t`So in \`9 / 2.0\`, the \`9\` becomes \`9.0\`, and the result is \`4.5\`.`,
          t`The operands decide the type, not the variable the result goes into: \`float f = 9 / 2;\` stores \`4\`.`,
          t`Storing a decimal value in an \`int\` drops the fraction, without rounding: \`int k = 9.8;\` stores \`9\`.`,
          t`A **cast** asks for a conversion: \`float(a) / b\` makes \`a\` a \`float\` before dividing, so the fraction stays.`,
        ],
      },
    ],
    worked: {
      prompt: t`Write a C++ program that reads two integers and prints the larger, using the conditional operator. Trace it when the user types 47 and 82.`,
      steps: [
        t`\`#include <iostream>\` and \`using namespace std;\` make \`cin\` and \`cout\` available.`,
        t`\`int main()\` begins the program, and \`int a, b, big;\` declares three integer variables.`,
        t`\`cin >> a >> b;\` reads the two numbers typed: \`a\` gets 47 and \`b\` gets 82.`,
        t`\`big = (a > b) ? a : b;\`: \`47 > 82\` is false, so \`big\` takes \`b\`, that is 82.`,
        t`\`cout << "Larger = " << big;\` prints Larger = 82, and \`return 0;\` ends \`main()\`.`,
      ],
      answer: t`The program prints Larger = 82.`,
    },
    visualSpec: t`Type an expression and step through it: each operator lights up in precedence order, an integer division drops its fraction, and a variable's memory box changes when ++ or -- acts on it.`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Thinks dividing one int by another keeps the fraction, as on a calculator.",
      remediation: t`When both operands are integers, \`/\` gives only the whole part of the quotient: \`17 / 5\` is \`3\`. Make one operand a \`float\` or \`double\` to keep the fraction.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M2",
      mistake: "Rounds a negative integer quotient down and makes the remainder positive, as in mathematics (or Python).",
      remediation: t`C++ cuts an integer quotient toward zero: \`-17 / 5\` is \`-3\`, not \`-4\`. The remainder then takes the sign of the left operand, the dividend: \`-17 % 5\` is \`-2\`, since \`(-3) * 5 + (-2)\` is \`-17\`.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M3",
      mistake: "Thinks % always gives a positive remainder, whatever the signs.",
      remediation: t`In C++ the remainder takes the sign of the dividend, the left operand: \`-17 % 5\` is \`-2\`, and \`17 % -5\` is \`2\`.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M4",
      mistake: "Works an expression strictly from left to right, ignoring precedence.",
      remediation: t`\`*\`, \`/\` and \`%\` act before \`+\` and \`-\`; only operators of the same level go left to right. In \`2 + 9 % 4 * 5\`, \`9 % 4\` and then \`* 5\` come before the \`+\`.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M5",
      mistake: "Thinks `*` has higher precedence than `%`, so works the multiplication first.",
      remediation: t`\`*\`, \`/\` and \`%\` share one precedence level and go left to right, so \`9 % 4 * 5\` is \`(9 % 4) * 5\`, which is 5, not \`9 % 20\`.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M6",
      mistake: "Thinks a postfix x++ or x-- changes the variable before its value is used, as the prefix form does.",
      remediation: t`A postfix \`x++\` or \`x--\` hands the old value to the expression and changes the variable afterwards. Only the prefix forms, \`++x\` and \`--x\`, change it first.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M7",
      mistake: "Thinks a prefix ++x uses the old value first, as the postfix form does.",
      remediation: t`A prefix \`++x\` adds 1 first, and the expression uses the new value. With \`x = 3\`, \`y = ++x * 2\` makes \`x\` 4 and \`y\` 8.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M8",
      mistake: "Thinks a postfix ++ or -- whose old value has been used never changes the variable.",
      remediation: t`A postfix \`m--\` always changes the variable: the expression gets the old value, and then \`m\` is 1 less. By the next statement, the change has happened.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M9",
      mistake: "Thinks storing a result in a float variable makes the division on the right a decimal division.",
      remediation: t`The operands decide the division, not the variable it is stored in. With \`int\` operands, \`17 / 3\` is 5, and the \`float\` then holds 5. Write \`3.0\`, or cast an operand, to divide as decimals.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M10",
      mistake: "Thinks a / written after a sum divides the whole sum, without brackets.",
      remediation: t`\`/\` acts before \`+\`, so \`a + b + c / 3.0\` divides only \`c\`. Brackets, as in \`(a + b + c) / 3.0\`, make the sum come first.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M11",
      mistake: "Thinks a cast put around a finished int division brings back the fraction.",
      remediation: t`\`float((a + b + c) / 3)\` casts only after the integer division has dropped the fraction, so it still gives 5. Cast an operand before dividing, as in \`float(a + b + c) / 3\`.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M12",
      mistake: "Thinks a double takes 4 bytes, like a float.",
      remediation: t`A \`double\` keeps about 15 significant digits and usually takes 8 bytes, Turbo C++ included; a \`float\` usually takes 4.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M13",
      mistake: "Thinks a char takes 2 bytes.",
      remediation: t`A \`char\` takes exactly 1 byte in C++: \`sizeof(char)\` is 1 on every compiler. (Java's \`char\` takes 2 bytes, but C++'s does not.)`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M14",
      mistake: "Thinks sizeof gives a size in bits.",
      remediation: t`\`sizeof\` gives the size in bytes. A byte is 8 bits, so a 2-byte \`int\` has 16 bits, but \`sizeof\` reports 2.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M15",
      mistake: "Thinks an identifier may begin with a digit.",
      remediation: t`An identifier may hold digits but must begin with a letter or \`_\`: \`mark2\` is valid, \`2mark\` is not.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M16",
      mistake: "Thinks a hyphen may join the words of an identifier.",
      remediation: t`A \`-\` is the minus operator, so \`net-pay\` reads as \`net\` minus \`pay\`. Join words with an underscore, as in \`net_pay\`.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M17",
      mistake: "Thinks a keyword may be used as a variable's name.",
      remediation: t`Keywords such as \`class\`, \`int\` and \`float\` are reserved for C++ itself and cannot name a variable. Choose another name, such as \`class_no\`.`,
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "authored" },
      stem: t`What does this code print?

\`\`\`cpp
int p = -29, q = 6;
cout << p / q << " " << p % q;
\`\`\``,
      verify: { kind: "value", inputs: {}, params: { q: "negdiv" } },
      options: [
        { key: "A", text: t`\`-4.83333 -5\``, correct: false, misconceptionId: "C02-M1", value: "out_m4p83333_m5" },
        { key: "B", text: t`\`-5 1\``, correct: false, misconceptionId: "C02-M2", value: "out_m5_1" },
        { key: "C", text: t`\`-4 -5\``, correct: true, value: "out_m4_m5" },
        { key: "D", text: t`\`-4 5\``, correct: false, misconceptionId: "C02-M3", value: "out_m4_5" },
      ],
      solution: {
        steps: [
          t`\`p / q\` divides two integers: −29 ÷ 6 is −4.83…, which C++ cuts toward zero to \`-4\`, not down to \`-5\`.`,
          t`\`p % q\` is \`p - (p / q) * q\`, that is −29 − (−24) = −5: the remainder takes the sign of −29, the left operand.`,
          t`So the code prints \`-4 -5\`.`,
        ],
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "authored" },
      stem: t`What does this statement print?

\`\`\`cpp
cout << 7 + 12 % 5 * 3 - 8 / 3;
\`\`\``,
      verify: { kind: "value", inputs: {}, params: { q: "prec" } },
      options: [
        { key: "A", text: t`\`11\``, correct: true, value: "out_11" },
        { key: "B", text: t`\`1\``, correct: false, misconceptionId: "C02-M4", value: "out_1" },
        { key: "C", text: t`\`17\``, correct: false, misconceptionId: "C02-M5", value: "out_17" },
        { key: "D", text: t`\`10.3333\``, correct: false, misconceptionId: "C02-M1", value: "out_10p3333" },
      ],
      solution: {
        steps: [
          t`\`%\`, \`*\` and \`/\` act before \`+\` and \`-\`; \`%\` and \`*\` share a level, so left to right: \`12 % 5\` is 2, then 2 × 3 is 6.`,
          t`\`8 / 3\` divides two integers, so it gives 2.`,
          t`Last, left to right: 7 + 6 − 2 is 11, so it prints \`11\`.`,
        ],
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "authored" },
      stem: t`On a 16-bit compiler such as Turbo C++, what does this code print?

\`\`\`cpp
char grade = 'B';
int marks = 75;
double avg = 75.5;
int s = sizeof(grade)
      + sizeof(marks);
cout << s + sizeof(avg);
\`\`\``,
      verify: { kind: "value", inputs: {}, params: { q: "sizeof" } },
      options: [
        { key: "A", text: t`\`7\``, correct: false, misconceptionId: "C02-M12", value: "7" },
        { key: "B", text: t`\`88\``, correct: false, misconceptionId: "C02-M14", value: "88" },
        { key: "C", text: t`\`12\``, correct: false, misconceptionId: "C02-M13", value: "12" },
        { key: "D", text: t`\`11\``, correct: true, value: "11" },
      ],
      solution: {
        steps: [
          t`\`sizeof\` counts bytes. On Turbo C++ a \`char\` takes 1 byte, an \`int\` 2 bytes and a \`double\` 8 bytes.`,
          t`So \`s\` is 1 + 2 = 3, and \`s + sizeof(avg)\` is 3 + 8 = 11: it prints 11.`,
        ],
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "authored" },
      stem: t`What does this code print?

\`\`\`cpp
int m = 5, n;
n = ++m * 2;
n = n - m--;
n = n + m;
cout << m << " " << n;
\`\`\``,
      verify: { kind: "value", inputs: {}, params: { q: "incdec" } },
      options: [
        { key: "A", text: t`\`5 12\``, correct: false, misconceptionId: "C02-M6", value: "out_5_12" },
        { key: "B", text: t`\`5 11\``, correct: true, value: "out_5_11" },
        { key: "C", text: t`\`6 12\``, correct: false, misconceptionId: "C02-M8", value: "out_6_12" },
        { key: "D", text: t`\`5 9\``, correct: false, misconceptionId: "C02-M7", value: "out_5_9" },
      ],
      solution: {
        steps: [
          t`\`n = ++m * 2;\`: prefix, so \`m\` becomes 6 first, and \`n\` is 6 × 2 = 12.`,
          t`\`n = n - m--;\`: postfix, so the old value 6 is used: \`n\` is 12 − 6 = 6, and then \`m\` drops to 5.`,
          t`Last, \`n = n + m;\` makes \`n\` 6 + 5 = 11, so it prints \`5 11\`.`,
        ],
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/c-programming/2023 March 9e532339" },
      stem: t`In the HSC program for the average of three numbers, suppose \`a\`, \`b\` and \`c\` are declared \`int\`, not \`float\`, and hold 4, 6 and 7. Which statement stores their true average, 17 ÷ 3 (printed as 5.66667), in \`float avg\`?`,
      verify: { kind: "value", inputs: {}, params: { q: "average" } },
      options: [
        { key: "A", text: t`\`avg = (a + b + c) / 3;\``, correct: false, misconceptionId: "C02-M9", value: "int_division" },
        { key: "B", text: t`\`avg = float((a + b + c) / 3);\``, correct: false, misconceptionId: "C02-M11", value: "cast_after" },
        { key: "C", text: t`\`avg = (a + b + c) / 3.0;\``, correct: true, value: "divide_by_3_0" },
        { key: "D", text: t`\`avg = a + b + c / 3.0;\``, correct: false, misconceptionId: "C02-M10", value: "no_brackets" },
      ],
      solution: {
        steps: [
          t`\`a + b + c\` is the \`int\` 17, and \`17 / 3\` with two integers gives 5, whatever type \`avg\` has.`,
          t`\`float((a + b + c) / 3)\` casts only after that division, so it is still 5; \`a + b + c / 3.0\` divides only \`c\`, giving 12.3333.`,
          t`In \`(a + b + c) / 3.0\`, the \`3.0\` makes the division decimal: 17 ÷ 3.0 is 5.66667, the true average.`,
        ],
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following can be used as a variable's name in C++?`,
      verify: { kind: "value", inputs: {}, params: { q: "ident" } },
      options: [
        { key: "A", text: t`\`2nd_roll\``, correct: false, misconceptionId: "C02-M15", value: "id_2nd_roll" },
        { key: "B", text: t`\`roll-no\``, correct: false, misconceptionId: "C02-M16", value: "id_roll_no" },
        { key: "C", text: t`\`class\``, correct: false, misconceptionId: "C02-M17", value: "id_class" },
        { key: "D", text: t`\`roll_no2\``, correct: true, value: "id_roll_no2" },
      ],
      solution: {
        steps: [
          t`A name uses only letters, digits and \`_\`, does not begin with a digit, and is not a keyword.`,
          t`\`2nd_roll\` begins with a digit, \`roll-no\` holds a \`-\` (read as minus), and \`class\` is a keyword.`,
          t`\`roll_no2\` keeps every rule, so it is the valid name.`,
        ],
      },
    },
  ],
};
