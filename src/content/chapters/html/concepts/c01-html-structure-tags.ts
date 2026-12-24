import type { Concept, Figure, FigureElement } from "../../../types.ts";
import { t } from "../../../rawText.ts";

/** The page skeleton as nested boxes: html holds head (with title) and body (with an h1 and a p). */
const skeletonFigure: Figure = {
  alt: "Nested boxes showing a page's structure. The outer box is labelled html. Inside it, at the top, a box labelled head holds a box reading title My Page title. Below it, a box labelled body holds two boxes, one reading h1 Pune h1 and one reading p A city in Maharashtra p.",
  axes: "none",
  view: { x: [-10, 10], y: [-5.9, 6.9] },
  elements: [
    { kind: "box", at: [0, 0.5], w: 19, h: 12.2, tone: "muted", step: 1 },
    { kind: "label", at: [-9.3, 5.95], label: "<html>", labelAt: "e", tone: "muted", step: 1 },
    { kind: "box", at: [0, 3.2], w: 17, h: 4, step: 2 },
    { kind: "label", at: [-8.3, 4.5], label: "<head>", labelAt: "e", step: 2 },
    { kind: "box", at: [0, 2.5], w: 13, h: 1.6, tone: "good", label: "<title>My Page</title>", step: 3 },
    { kind: "box", at: [0, -2.3], w: 17, h: 6, step: 4 },
    { kind: "label", at: [-8.3, 0], label: "<body>", labelAt: "e", step: 4 },
    { kind: "box", at: [0, -1.7], w: 14, h: 1.4, tone: "good", label: "<h1>Pune</h1>", step: 5 },
    { kind: "box", at: [0, -3.8], w: 14, h: 1.4, tone: "good", label: "<p>A city in Maharashtra.</p>", step: 5 },
  ],
};

const HEADS: [number, number][] = [[-5.25, 4.6], [-3.15, 3.45], [-1.05, 2.69], [1.05, 2.3], [3.15, 1.91], [5.25, 1.54]];

/** The six heading levels as bars whose heights follow the sizes most browsers give them (h1 twice body text, h6 two-thirds). */
const headingsFigure: Figure = {
  alt: "Six bars side by side, labelled h1 to h6, standing for the six heading sizes. Their heights fall from left to right, in proportion to the sizes most browsers use. The h1 bar, the tallest, is marked largest; the h6 bar, the shortest, is marked smallest.",
  axes: "none",
  view: { x: [-6.6, 6.6], y: [-0.4, 5.6] },
  elements: [
    ...HEADS.map(([x, h], i): FigureElement => ({ kind: "box", at: [x, h / 2], w: 1.8, h, label: `h${i + 1}`, step: 1 })),
    { kind: "label", at: [-5.25, 4.7], label: "largest", labelAt: "n", tone: "good", step: 2 },
    { kind: "label", at: [5.25, 1.64], label: "smallest", labelAt: "n", tone: "good", step: 2 },
  ],
};

const rule = (x0: number, x1: number, y: number, h: number, step: number): FigureElement => (
  { kind: "area", points: [[x0, y - h / 2], [x1, y - h / 2], [x1, y + h / 2], [x0, y + h / 2]], step }
);
const ruleLabel = (y: number, label: string, step: number): FigureElement => (
  { kind: "label", at: [-8.95, y], label, labelAt: "e", tone: "muted", step }
);

/** Four horizontal rules in a page: the default, a thicker one, a half-width one (centred) and a half-width one set left. */
const hrFigure: Figure = {
  alt: "A page with four horizontal rules, each under its tag. hr: a thin line across the whole page. hr size 6: a thicker line across the whole page. hr width 50%: a thin line half the page wide, in the centre. hr width 50% align left: a thin line half the page wide, starting at the left edge.",
  axes: "none",
  view: { x: [-10, 10], y: [-2.4, 6.3] },
  elements: [
    { kind: "box", at: [0, 1.95], w: 18, h: 7.9, tone: "muted" },
    ruleLabel(5.0, "<hr>", 1),
    rule(-8.5, 8.5, 4.2, 0.12, 1),
    ruleLabel(3.2, "<hr size=\"6\">", 2),
    rule(-8.5, 8.5, 2.4, 0.3, 2),
    ruleLabel(1.4, "<hr width=\"50%\">", 3),
    rule(-4.25, 4.25, 0.6, 0.12, 3),
    ruleLabel(-0.4, "<hr width=\"50%\" align=\"left\">", 4),
    rule(-8.5, 0, -1.2, 0.12, 4),
  ],
};

/** The worked example's page as a browser shows it: Science Day in the tab, Water centred, a half-width rule centred, a red line Formula: H₂O at the left. */
const scienceDayFigure: Figure = {
  alt: "A browser window. Its tab at the top left reads Science Day. In the page area below, the heading Water is centred, with a note beside it: big, bold. Under it, a thin rule half the page wide sits in the centre. Below that, at the left, the line Formula: H₂O is in red, the 2 written low.",
  axes: "none",
  view: { x: [-10, 10], y: [-1.9, 5.4] },
  elements: [
    { kind: "box", at: [0, 1.75], w: 19, h: 6.5, tone: "muted" },
    { kind: "segment", from: [-9.5, 3.55], to: [9.5, 3.55], tone: "muted" },
    { kind: "box", at: [-5.6, 4.25], w: 7, h: 1.1, label: "Science Day", step: 1 },
    { kind: "label", at: [0, 1.75], label: "Water", labelAt: "n", step: 3 },
    { kind: "label", at: [4.6, 2.4], label: "big, bold", labelAt: "e", tone: "muted", step: 3 },
    { kind: "area", points: [[-4.75, 0.94], [4.75, 0.94], [4.75, 1.06], [-4.75, 1.06]], step: 4 },
    { kind: "label", at: [-9.4, -0.3], label: "Formula: H₂O", labelAt: "e", tone: "bad", step: 5 },
  ],
};

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`Asha typed her address on three lines and saved the file as \`address.html\`:

\`\`\`html
<html>
<head>
<title>Address</title>
</head>
<body>
Asha Patil
12 MG Road
Pune
</body>
</html>
\`\`\`

Her browser shows it all on one line. Why?`,
    reveal: t`A browser does not copy the file's layout: it reads the tags and lays out the text itself. A line break or a run of spaces in the text counts as one space, so the three lines join: Asha Patil 12 MG Road Pune. To start a new line, she puts the tag \`<br>\` after Asha Patil and after 12 MG Road.`,
  },
  explanation: {
    intuition: [
      t`A web page is a plain text file that a browser reads and shows.`,
      t`**HTML** marks parts of that text with **tags**, names in angle brackets such as \`<b>\`, saying how each part should show.`,
      t`The browser never shows the tags themselves; it shows the text the way they ask.`,
      t`Most tags come in pairs around some text; a few, such as \`<br>\`, stand alone.`,
      t`Every page has a head, which describes the page, and a body, which shows in the window.`,
      t`The browser lays out the text itself, so line breaks typed in the file don't carry over.`,
    ],
    formal: [
      {
        title: "What HTML is",
        points: [
          t`**HTML**, HyperText Markup Language, is the language web pages are written in.`,
          t`**Hypertext** is text with links that open other pages; **markup** means marking parts of a text to say how they show.`,
          t`HTML is a markup language, not a programming language: it cannot calculate or make decisions by itself.`,
          t`A page is plain text, typed in any text editor such as Notepad and saved as a file ending \`.html\` or \`.htm\`.`,
          t`A **web browser**, such as Chrome, Edge or Firefox, reads the tags and shows the page; nothing is compiled first.`,
          t`HTML is simple, needs no special software, and works in browsers on any operating system, though a page may look a little different in each.`,
        ],
      },
      {
        title: "Container and empty tags",
        points: [
          t`A **tag** is a name in angle brackets, such as \`<b>\`, that tells the browser what to do with some text.`,
          t`A **container tag** comes in a pair: an opening tag and a closing tag with a slash, \`<b>\` and \`</b>\`.`,
          t`It acts on everything between the pair: \`<b>Pune</b>\` shows **Pune** in bold.`,
          t`An **empty tag** stands alone, with no closing tag: \`<br>\` and \`<hr>\` are empty tags.`,
          t`Tags may be nested, one inside another; close the inner one first, as in \`<b><i>Hi</i></b>\`.`,
          t`Tag names may be typed in capitals or small letters: \`<BODY>\` and \`<body>\` are the same tag.`,
        ],
      },
      {
        title: "Attributes and their values",
        points: [
          t`An **attribute** gives a tag extra information; it is written inside the opening tag, after the tag's name.`,
          t`It is written as name, equals sign, value: in \`<p align="center">\` the attribute is \`align\` and its value \`center\`.`,
          t`A tag may take several attributes, separated by spaces, in any order.`,
          t`A closing tag never carries attributes: \`</p>\` stays plain.`,
          t`Values are usually written in double quotes, such as \`"red"\` or \`"50%"\`.`,
        ],
      },
      {
        title: "The page skeleton",
        points: [
          t`Every page sits between \`<html>\` and \`</html>\`, which hold its two parts.`,
          t`\`<head>\` comes first; it holds facts about the page, which are not shown in the page area.`,
          t`\`<title>\`, inside the head, names the page; the browser shows it in the title bar or tab.`,
          t`\`<body>\` comes after the head and holds everything that shows in the window.`,
          t`Headings, paragraphs, lines and pictures all go inside the body.`,
          t`Each part closes before the next opens: \`</head>\` comes before \`<body>\`.`,
        ],
        figure: skeletonFigure,
      },
      {
        title: "Colours of the body",
        points: [
          t`\`<body>\` takes attributes that set the look of the whole page.`,
          t`\`bgcolor\` sets the page's background colour: \`<body bgcolor="aqua">\` gives an aqua page.`,
          t`\`text\` sets the colour of the page's text: \`<body text="navy">\` gives navy blue text.`,
          t`\`background\` names a picture file shown behind the text, repeated like tiles: \`background="sky.jpg"\`.`,
          t`A colour is a name, such as \`red\`, or a code \`#RRGGBB\`: red, green and blue amounts in hexadecimal.`,
          t`So \`#FF0000\` is full red with no green or blue, and \`#000000\` is black.`,
        ],
      },
      {
        title: "Headings",
        points: [
          t`\`<h1>\` to \`<h6>\` are the six **heading** tags, for the titles of a page's parts.`,
          t`\`<h1>\` makes the largest heading and \`<h6>\` the smallest: the size falls as the number rises.`,
          t`A heading shows in bold, on a line of its own, with space above and below it.`,
          t`\`align\` places it on its line: \`<h2 align="center">\` centres the heading.`,
        ],
        figure: headingsFigure,
      },
      {
        title: "Paragraphs and line breaks",
        points: [
          t`\`<p>\` starts a **paragraph**: it begins on a new line, with a blank line between it and the text before.`,
          t`\`align\` with \`left\`, \`right\`, \`center\` or \`justify\` places the paragraph's lines; left is the default.`,
          t`\`<br>\`, the **line break**, is an empty tag: the text after it starts on the next line.`,
          t`\`<br>\` leaves no blank line, so \`Pune<br>Nashik\` shows Nashik just under Pune.`,
          t`\`<center>\` and \`</center>\` centre everything between them, as \`align="center"\` does for one tag.`,
        ],
      },
      {
        title: "The horizontal rule",
        points: [
          t`\`<hr>\` draws a horizontal line, a **rule**, across the page to separate its parts; it is an empty tag.`,
          t`\`size\` sets the rule's thickness in pixels: \`<hr size="6">\` is thicker than the plain rule.`,
          t`\`width\` sets its length, in pixels or as a percentage of the page's width: \`width="50%"\` is half.`,
          t`A shorter rule sits in the centre unless \`align\` says \`left\` or \`right\`.`,
          t`\`noshade\` draws the rule as a solid line, without its shaded 3-D look; it takes no value.`,
        ],
        figure: hrFigure,
      },
      {
        title: "Bold, italic and more",
        points: [
          t`\`<b>\` shows text in **bold**, \`<i>\` in italics and \`<u>\` underlined.`,
          t`\`<sub>\` writes **subscript**, below the line: \`H<sub>2</sub>O\` shows H₂O.`,
          t`\`<sup>\` writes **superscript**, above the line: \`x<sup>2</sup>\` shows x².`,
          t`\`<big>\` shows text a size larger than the text around it, and \`<small>\` a size smaller.`,
          t`All of these are container tags: each needs its closing tag, such as \`</sub>\`.`,
        ],
      },
      {
        title: "The font tag",
        points: [
          t`\`<font>\` changes the size, colour and typeface of the text it encloses.`,
          t`\`size\` runs from 1, the smallest, to 7, the largest; text with no size set is size 3.`,
          t`This runs opposite to headings, where 1 is the largest.`,
          t`\`color\` sets the text's colour, by name or code: \`<font color="red">\`.`,
          t`\`face\` names a typeface, such as \`face="Arial"\`; if the computer lacks it, the browser uses its default font.`,
          t`HTML5, the current version, leaves looks to style sheets (CSS): \`<font>\`, \`<center>\` and \`bgcolor\` are obsolete there, though browsers still show them.`,
        ],
      },
      {
        title: "Comments and white space",
        points: [
          t`A **comment**, written \`<!-- like this -->\`, is a note for people reading the file; the browser does not show it.`,
          t`**White space** means spaces, tabs and line breaks typed in the file.`,
          t`The browser shows any run of white space between two words as a single space.`,
          t`So pressing Enter in the file does not start a new line on screen: \`<br>\` or \`<p>\` does.`,
          t`\`<pre>\` is the exception: it shows text exactly as typed, keeping its spaces and line breaks, in a fixed-width font.`,
        ],
      },
    ],
    worked: {
      prompt: t`Write an HTML page for Science Day. The browser's tab should read Science Day. The page shows the main heading Water, centred; under it, a rule half the page wide; then the line Formula: H₂O, in red.`,
      steps: [
        t`Start the skeleton: \`<html>\`, then \`<head>\` holding \`<title>Science Day</title>\`, then \`</head>\`; the title shows in the tab.`,
        t`Open the part that shows with \`<body>\`; everything from here appears in the page area.`,
        t`The main heading, centred, is the largest heading: \`<h1 align="center">Water</h1>\`.`,
        t`The rule: \`<hr width="50%">\`; with no \`align\`, a shorter rule sits in the centre.`,
        t`The red line with a subscript: \`<p><font color="red">Formula: H<sub>2</sub>O</font></p>\`, then \`</body>\` and \`</html>\`.`,
      ],
      answer: t`The page is \`<html>\`, a \`<head>\` with \`<title>Science Day</title>\`, then a \`<body>\` holding the \`<h1>\`, \`<hr>\` and \`<p>\` lines, closed by \`</body>\` and \`</html>\`.`,
      figure: scienceDayFigure,
    },
    visualSpec: t`Type tags into a source pane and watch a browser pane beside it redraw the page: the title moving to the tab, extra spaces shrinking to one, and headings and font sizes growing or shrinking with their numbers.`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Thinks HTML is a programming language whose statements make the computer calculate and decide.",
      remediation: t`HTML is a markup language: its tags only say how text should show. It cannot calculate or make decisions by itself.`,
      fallback: { kind: "none" },
    },
    {
      id: "C01-M2",
      mistake: "Thinks an HTML file must be compiled into a program before a browser can open it.",
      remediation: t`An HTML page is a plain text file. The browser reads its tags directly and shows the page; nothing is compiled first.`,
      fallback: { kind: "none" },
    },
    {
      id: "C01-M3",
      mistake: "Thinks HTML tag names work only in capitals, as the old papers print them.",
      remediation: t`HTML tag names may be typed in capitals or small letters: \`<BODY>\` and \`<body>\` are the same tag.`,
      fallback: { kind: "none" },
    },
    {
      id: "C01-M4",
      mistake: "Thinks the title, written in the head, shows at the top of the page as its heading.",
      remediation: t`The title shows in the browser's title bar or tab, not in the page area. A heading on the page needs a heading tag in the body, such as \`<h1>\`.`,
      fallback: { kind: "none" },
    },
    {
      id: "C01-M5",
      mistake: "Thinks a comment's text shows on the page, as a small note.",
      remediation: t`Anything between \`<!--\` and \`-->\` is a comment, a note for people reading the file. The browser does not show it.`,
      fallback: { kind: "none" },
    },
    {
      id: "C01-M6",
      mistake: "Thinks the browser shows every word in the file on the page, the title and comments included.",
      remediation: t`Only the body's content shows in the page area. The title shows in the title bar or tab, and comments are not shown at all.`,
      fallback: { kind: "none" },
    },
    {
      id: "C01-M7",
      mistake: "Thinks heading size grows with the number, so h6 is the largest heading.",
      remediation: t`Heading size falls as the number rises: \`<h1>\` is the largest heading and \`<h6>\` the smallest.`,
      fallback: { kind: "none" },
    },
    {
      id: "C01-M8",
      mistake: "Carries the heading rule over to font: thinks font size 1 is the largest, as h1 is.",
      remediation: t`Font sizes run the other way: \`size="1"\` is the smallest and \`size="7"\` the largest, with 3 as the default.`,
      fallback: { kind: "none" },
    },
    {
      id: "C01-M9",
      mistake: "Knows the two scales run opposite ways but swaps them: thinks a heading grows with its number and a font size shrinks with it.",
      remediation: t`Headings shrink as the number rises (\`<h1>\` is the largest); font sizes grow with it (\`size="7"\` is the largest).`,
      fallback: { kind: "none" },
    },
    {
      id: "C01-M10",
      mistake: "Thinks br leaves a blank line, as a new paragraph does.",
      remediation: t`\`<br>\` only moves the text after it to the next line, with no blank line. A new paragraph, \`<p>\`, is what leaves a blank line.`,
      fallback: { kind: "none" },
    },
    {
      id: "C01-M11",
      mistake: "Thinks a new paragraph only starts a new line, with no blank line, as br does.",
      remediation: t`\`<p>\` starts a new line with a blank line between it and the text before. \`<br>\` starts a new line without one.`,
      fallback: { kind: "none" },
    },
    {
      id: "C01-M12",
      mistake: "Swaps br and p: thinks br leaves a blank line and a new paragraph starts just on the next line.",
      remediation: t`It is the other way round: \`<br>\` starts the next line with no gap, and \`<p>\` starts a paragraph after a blank line.`,
      fallback: { kind: "none" },
    },
    {
      id: "C01-M13",
      mistake: "Thinks the browser shows text exactly as typed, keeping extra spaces and line breaks.",
      remediation: t`The browser shows any run of spaces and line breaks between words as a single space. Only \`<pre>\` keeps text exactly as typed.`,
      fallback: { kind: "none" },
    },
    {
      id: "C01-M14",
      mistake: "Thinks a line break typed in the file starts a new line in the browser, though extra spaces shrink to one.",
      remediation: t`A line break typed in the file is white space like any space: the browser shows it as one space. A new line on screen needs \`<br>\` or \`<p>\`.`,
      fallback: { kind: "none" },
    },
    {
      id: "C01-M15",
      mistake: "Thinks the browser drops a typed line break altogether, so the words on either side run together.",
      remediation: t`A line break between two words is not dropped: like a space, it shows as one space, so the words on either side stay apart.`,
      fallback: { kind: "none" },
    },
    {
      id: "C01-M16",
      mistake: "Thinks body's background attribute takes a colour, as bgcolor does.",
      remediation: t`\`background\` names a picture file to show behind the text, such as \`background="sky.jpg"\`. A plain colour for the page is \`bgcolor\`.`,
      fallback: { kind: "none" },
    },
    {
      id: "C01-M17",
      mistake: "Thinks the text colour on body is set with color, as on the font tag.",
      remediation: t`On \`<body>\`, the text colour is the \`text\` attribute: \`<body text="blue">\`. \`color\` is the attribute of \`<font>\`.`,
      fallback: { kind: "none" },
    },
    {
      id: "C01-M18",
      mistake: "Uses the style-sheet (CSS) names on body: background for the page colour and color for the text colour.",
      remediation: t`The \`<body>\` tag's own attributes are \`bgcolor\` for the page colour and \`text\` for the text colour. \`background\` names a picture file there.`,
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/html/2023 March 47502dc5" },
      stem: t`Which one of the following describes HTML?`,
      verify: { kind: "value", inputs: {}, params: { q: "what_is" } },
      options: [
        { key: "A", text: t`A programming language: its statements make the computer calculate and decide`, correct: false, misconceptionId: "C01-M1", value: "programming_language" },
        { key: "B", text: t`A language that must be compiled into a program before a browser opens it`, correct: false, misconceptionId: "C01-M2", value: "compiled_first" },
        { key: "C", text: t`A markup language: its tags tell a web browser how to show a page's content`, correct: true, value: "markup_language" },
        { key: "D", text: t`A language whose tags work only in capitals, such as \`<BODY>\`, not \`<body>\``, correct: false, misconceptionId: "C01-M3", value: "capitals_only" },
      ],
      solution: {
        steps: [
          t`HTML, HyperText Markup Language, marks text with tags that tell a browser how to show it: it is a markup language.`,
          t`It cannot calculate or decide, and nothing is compiled: the browser reads the text file directly.`,
          t`Its tag names work in capitals or small letters alike.`,
        ],
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "authored" },
      stem: t`A student writes this page:

\`\`\`html
<html>
<head>
<title>My School</title>
</head>
<body>
<!-- school name -->
<h1>Welcome</h1>
</body>
</html>
\`\`\`

Which words does the browser show in the page area of its window?`,
      verify: { kind: "value", inputs: {}, params: { q: "page_words" } },
      options: [
        { key: "A", text: t`Only Welcome`, correct: true, value: "welcome_only" },
        { key: "B", text: t`My School, then Welcome`, correct: false, misconceptionId: "C01-M4", value: "title_and_welcome" },
        { key: "C", text: t`school name, then Welcome`, correct: false, misconceptionId: "C01-M5", value: "comment_and_welcome" },
        { key: "D", text: t`My School, school name, then Welcome`, correct: false, misconceptionId: "C01-M6", value: "all_three_words" },
      ],
      solution: {
        steps: [
          t`The title, inside \`<head>\`, shows in the browser's title bar or tab, not in the page area.`,
          t`The words between \`<!--\` and \`-->\` are a comment, which the browser does not show.`,
          t`So the page area shows only Welcome, as a large heading.`,
        ],
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/html/2026 March 42d19e22" },
      stem: t`Which one of the following statements is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "sizes" } },
      options: [
        { key: "A", text: t`\`<h6>\` gives the largest heading, and \`<font size="7">\` the largest font size`, correct: false, misconceptionId: "C01-M7", value: "h6_size7" },
        { key: "B", text: t`\`<h1>\` gives the largest heading, and \`<font size="1">\` the largest font size`, correct: false, misconceptionId: "C01-M8", value: "h1_size1" },
        { key: "C", text: t`\`<h6>\` gives the largest heading, and \`<font size="1">\` the largest font size`, correct: false, misconceptionId: "C01-M9", value: "h6_size1" },
        { key: "D", text: t`\`<h1>\` gives the largest heading, and \`<font size="7">\` the largest font size`, correct: true, value: "h1_size7" },
      ],
      solution: {
        steps: [
          t`Headings shrink as the number rises: \`<h1>\` is the largest and \`<h6>\` the smallest.`,
          t`Font sizes grow with the number, from 1 to 7, with 3 as the default: \`size="7"\` is the largest.`,
          t`So the largest heading is \`<h1>\` and the largest font size is 7.`,
        ],
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/html/2024 March 0e39cd00" },
      stem: t`How does a browser show these lines?

\`\`\`html
<p>Pune<br>Nashik</p>
<p>Nagpur</p>
\`\`\``,
      verify: { kind: "value", inputs: {}, params: { q: "br_p" } },
      options: [
        { key: "A", text: t`A blank line between Pune and Nashik, and another before Nagpur`, correct: false, misconceptionId: "C01-M10", value: "gaps_everywhere" },
        { key: "B", text: t`Nashik on the line just below Pune, then a blank line before Nagpur`, correct: true, value: "br_line_p_gap" },
        { key: "C", text: t`Each name on the line just below the one before, with no blank line`, correct: false, misconceptionId: "C01-M11", value: "no_gaps" },
        { key: "D", text: t`A blank line between Pune and Nashik, then Nagpur just below Nashik`, correct: false, misconceptionId: "C01-M12", value: "br_gap_p_line" },
      ],
      solution: {
        steps: [
          t`\`<br>\` only starts a new line, so Nashik shows just below Pune, with no blank line.`,
          t`\`</p>\` ends the first paragraph, and the next \`<p>\` starts Nagpur after a blank line.`,
        ],
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "authored" },
      stem: t`A page's body holds this paragraph, with four spaces after Ravi and the Enter key pressed after Kale:

\`\`\`html
<p>Ravi    Kale
Satara</p>
\`\`\`

How does the browser show it?`,
      verify: { kind: "value", inputs: {}, params: { q: "spaces" } },
      options: [
        { key: "A", text: t`On two lines, exactly as typed: Ravi, four spaces, Kale, then Satara below`, correct: false, misconceptionId: "C01-M13", value: "as_typed" },
        { key: "B", text: t`On two lines: Ravi Kale with one space, then Satara below`, correct: false, misconceptionId: "C01-M14", value: "two_lines_single_spaces" },
        { key: "C", text: t`On one line: Ravi KaleSatara, with no space before Satara`, correct: false, misconceptionId: "C01-M15", value: "kale_satara_joined" },
        { key: "D", text: t`On one line: Ravi Kale Satara, with one space between each word`, correct: true, value: "one_line_single_spaces" },
      ],
      solution: {
        steps: [
          t`A browser shows each run of white space, spaces and line breaks alike, as a single space.`,
          t`The four spaces after Ravi become one, and the line break after Kale becomes a space too.`,
          t`So it shows Ravi Kale Satara on one line; a new line would need \`<br>\`.`,
        ],
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "authored" },
      stem: t`Which \`<body>\` tag gives a yellow page with blue text?`,
      verify: { kind: "value", inputs: {}, params: { q: "body_attrs" } },
      options: [
        { key: "A", text: t`\`<body bgcolor="yellow" text="blue">\``, correct: true, value: "bgcolor_text" },
        { key: "B", text: t`\`<body background="yellow" text="blue">\``, correct: false, misconceptionId: "C01-M16", value: "background_text" },
        { key: "C", text: t`\`<body bgcolor="yellow" color="blue">\``, correct: false, misconceptionId: "C01-M17", value: "bgcolor_color" },
        { key: "D", text: t`\`<body background="yellow" color="blue">\``, correct: false, misconceptionId: "C01-M18", value: "background_color" },
      ],
      solution: {
        steps: [
          t`On \`<body>\`, \`bgcolor\` sets the page's colour and \`text\` the colour of its text.`,
          t`\`background\` expects a picture file, not a colour, and \`color\` belongs to \`<font>\`, not \`<body>\`.`,
          t`So the tag is \`<body bgcolor="yellow" text="blue">\`.`,
        ],
      },
    },
  ],
  engineNotes: [
    "C01-M6, M9, M12 and M18 are the two-mistake corners of 2-by-2 option sets (Q2, Q3, Q4, Q6), built so the key cannot be found by counting which wording repeats; a student who picks one holds both of the simpler mistakes beside it (M4 and M5, M7 and M8, M10 and M11, M16 and M17).",
  ],
};
