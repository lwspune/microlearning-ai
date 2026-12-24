import type { Concept, Figure } from "../../../types.ts";
import { t } from "../../../rawText.ts";

/** A link joins two pages: index.html holds the link Next, and clicking it opens ch2.html. */
const linkFigure: Figure = {
  alt: "Two page outlines side by side, marked index.html and ch2.html. Inside index.html, below two lines of text, is a box marked Next, the link. An arrow marked opens goes from Next to the page ch2.html.",
  axes: "none",
  view: { x: [-6.4, 6.4], y: [-2.3, 2.6] },
  elements: [
    { kind: "box", at: [-3.4, 0], w: 5, h: 3.8, step: 1 },
    { kind: "label", at: [-3.4, 1.9], label: "index.html", labelAt: "n", step: 1 },
    { kind: "segment", from: [-5.4, 1.1], to: [-1.4, 1.1], tone: "muted", step: 1 },
    { kind: "segment", from: [-5.4, 0.5], to: [-2.4, 0.5], tone: "muted", step: 1 },
    { kind: "box", at: [-3.4, -0.6], w: 2.2, h: 0.8, label: "Next", tone: "good", step: 1 },
    { kind: "box", at: [3.4, 0], w: 5, h: 3.8, step: 3 },
    { kind: "label", at: [3.4, 1.9], label: "ch2.html", labelAt: "n", step: 3 },
    { kind: "segment", from: [1.4, 1.1], to: [5.4, 1.1], tone: "muted", step: 3 },
    { kind: "segment", from: [1.4, 0.5], to: [5.4, 0.5], tone: "muted", step: 3 },
    { kind: "segment", from: [1.4, -0.1], to: [4.4, -0.1], tone: "muted", step: 3 },
    { kind: "vector", from: [-2.3, -0.6], to: [0.9, -0.6], tone: "good", step: 3 },
    { kind: "label", at: [0, -0.6], label: "opens", labelAt: "s", tone: "good", step: 3 },
  ],
};

/** A site's folders: example.com holds index.html, notes/ (ch1.html, ch2.html) and images/ (logo.gif); arrows walk ch1 to ch2, then up with ../ and down to logo.gif. */
const treeFigure: Figure = {
  alt: "A folder tree. The site's top folder, example.com, holds index.html and two folders, notes and images. The notes folder holds ch1.html, marked this page, and ch2.html; the images folder holds logo.gif. An arrow goes from ch1.html across to ch2.html. Another arrow, marked ../, climbs from the notes folder up to the top folder, where index.html is lit up; a third goes down from the top folder into images and on to logo.gif.",
  axes: "none",
  view: { x: [-6.4, 6.4], y: [-2.9, 2.6] },
  elements: [
    { kind: "box", at: [0, 2], w: 4.2, h: 0.8, label: "example.com", tone: "muted", step: 1 },
    { kind: "box", at: [-4.6, 0.3], w: 3.2, h: 0.8, label: "index.html", step: 1 },
    { kind: "box", at: [-1.4, 0.3], w: 2.4, h: 0.8, label: "notes/", tone: "muted", step: 1 },
    { kind: "box", at: [4.4, 0.3], w: 2.8, h: 0.8, label: "images/", tone: "muted", step: 1 },
    { kind: "segment", from: [-1.9, 1.6], to: [-4.6, 0.7], step: 1 },
    { kind: "segment", from: [-0.5, 1.6], to: [-1.4, 0.7], step: 1 },
    { kind: "segment", from: [1.3, 1.6], to: [4.4, 0.7], step: 1 },
    { kind: "box", at: [-3.3, -1.6], w: 2.8, h: 0.8, label: "ch1.html", step: 1 },
    { kind: "box", at: [0.5, -1.6], w: 2.8, h: 0.8, label: "ch2.html", step: 1 },
    { kind: "box", at: [4.4, -1.6], w: 2.8, h: 0.8, label: "logo.gif", step: 1 },
    { kind: "segment", from: [-1.8, -0.1], to: [-3.3, -1.2], step: 1 },
    { kind: "segment", from: [-1, -0.1], to: [0.5, -1.2], step: 1 },
    { kind: "segment", from: [4.4, -0.1], to: [4.4, -1.2], step: 1 },
    { kind: "label", at: [-3.3, -2], label: "this page", labelAt: "s", tone: "good", step: 2 },
    { kind: "vector", from: [-1.9, -1.6], to: [-0.9, -1.6], tone: "good", step: 3 },
    { kind: "vector", from: [-0.6, 0.7], to: [0.3, 1.6], tone: "good", step: 4 },
    { kind: "label", at: [-0.1, 1.15], label: "../", labelAt: "e", tone: "good", step: 4 },
    { kind: "box", at: [-4.6, 0.3], w: 3.2, h: 0.8, label: "index.html", tone: "good", step: 4 },
    { kind: "segment", from: [2.1, 2], to: [5.2, 2], tone: "good", step: 5 },
    { kind: "vector", from: [5.2, 2], to: [5.2, 0.7], tone: "good", step: 5 },
    { kind: "vector", from: [5.2, -0.1], to: [5.2, -1.2], tone: "good", step: 5 },
  ],
};

/** A jump within one page: the link Go to summary at the top leads, by #summary, to the place named summary lower down. */
const jumpFigure: Figure = {
  alt: "One tall page outline. At its top is a box marked Go to summary, the link; three lines of text follow; at the bottom is a box marked Summary, the named place. A line marked #summary leaves the link, runs down the right of the page and ends in an arrow at Summary.",
  axes: "none",
  view: { x: [-6.4, 6.4], y: [-2.6, 2.6] },
  elements: [
    { kind: "box", at: [-1.2, 0], w: 6.4, h: 4.6, step: 1 },
    { kind: "segment", from: [-3.8, 0.6], to: [1.4, 0.6], tone: "muted", step: 1 },
    { kind: "segment", from: [-3.8, 0.1], to: [1.4, 0.1], tone: "muted", step: 1 },
    { kind: "segment", from: [-3.8, -0.4], to: [0.4, -0.4], tone: "muted", step: 1 },
    { kind: "box", at: [-2.2, -1.5], w: 3, h: 0.8, label: "Summary", step: 1 },
    { kind: "box", at: [-1.8, 1.5], w: 4.4, h: 0.8, label: "Go to summary", tone: "good", step: 3 },
    { kind: "segment", from: [0.4, 1.5], to: [2.8, 1.5], tone: "good", step: 3 },
    { kind: "segment", from: [2.8, 1.5], to: [2.8, -1.5], tone: "good", step: 3 },
    { kind: "vector", from: [2.8, -1.5], to: [-0.7, -1.5], tone: "good", step: 3 },
    { kind: "label", at: [2.8, 0], label: "#summary", labelAt: "e", tone: "good", step: 3 },
  ],
};

/** img and alt: tree.jpg found shows the picture; tree.jpg missing shows the alt text A tree in its place. */
const altFigure: Figure = {
  alt: "Two page outlines side by side. The left one, marked tree.jpg found, shows a picture of a tree. The right one, marked tree.jpg missing, shows a plain frame with the words A tree written in it: the alt text.",
  axes: "none",
  view: { x: [-6.4, 6.4], y: [-2.2, 2.6] },
  elements: [
    { kind: "box", at: [-3.3, 0], w: 5, h: 3.6, step: 1 },
    { kind: "label", at: [-3.3, 1.8], label: "tree.jpg found", labelAt: "n", step: 1 },
    { kind: "area", points: [[-4.5, -0.5], [-2.1, -0.5], [-3.3, 1.3]], tone: "good", step: 1 },
    { kind: "box", at: [-3.3, -1], w: 0.5, h: 1, tone: "muted", step: 1 },
    { kind: "box", at: [3.3, 0], w: 5, h: 3.6, step: 4 },
    { kind: "label", at: [3.3, 1.8], label: "tree.jpg missing", labelAt: "n", step: 4 },
    { kind: "box", at: [3.3, 0], w: 3, h: 2.2, label: "A tree", tone: "muted", step: 4 },
  ],
};

/** align="left": the picture sits at the left margin and the text runs down its right side, then on under it. */
const alignFigure: Figure = {
  alt: "A page outline. A picture marked logo sits at its left margin. Four lines of text run down the right side of the picture, and two more lines run the full width of the page below it.",
  axes: "none",
  view: { x: [-6.4, 6.4], y: [-2.4, 2.4] },
  elements: [
    { kind: "box", at: [0, 0], w: 10, h: 4.4, step: 1 },
    { kind: "box", at: [-3.4, 0.6], w: 2.6, h: 2.4, label: "logo", tone: "good", step: 1 },
    { kind: "segment", from: [-1.6, 1.5], to: [4.4, 1.5], tone: "muted", step: 1 },
    { kind: "segment", from: [-1.6, 0.9], to: [4.4, 0.9], tone: "muted", step: 1 },
    { kind: "segment", from: [-1.6, 0.3], to: [4.4, 0.3], tone: "muted", step: 1 },
    { kind: "segment", from: [-1.6, -0.3], to: [3.2, -0.3], tone: "muted", step: 1 },
    { kind: "segment", from: [-4.4, -1.1], to: [4.4, -1.1], tone: "muted", step: 1 },
    { kind: "segment", from: [-4.4, -1.7], to: [2.4, -1.7], tone: "muted", step: 1 },
  ],
};

/** marquee: the word Welcome in a strip, moving to the left (the default direction). */
const marqueeFigure: Figure = {
  alt: "A long strip across the page with the word Welcome inside it, and an arrow below the word pointing left: the text scrolls from right to left.",
  axes: "none",
  view: { x: [-6.4, 6.4], y: [-1.5, 1.2] },
  elements: [
    { kind: "box", at: [0, 0], w: 8, h: 2, step: 1 },
    { kind: "label", at: [-1.1, 0.4], label: "Welcome", labelAt: "e", step: 1 },
    { kind: "vector", from: [2.2, -0.5], to: [-1.8, -0.5], tone: "good", step: 2 },
    { kind: "label", at: [-2, -0.5], label: "left", labelAt: "w", tone: "good", step: 2 },
  ],
};

/** Q2's walk: ch1.html is in xii/cs/notes/; two ../ climb to xii/, then exams/time.html goes down. */
const climbFigure: Figure = {
  alt: "A folder tree. example.com holds xii; xii holds cs and exams; cs holds notes, which holds ch1.html; exams holds time.html. ch1.html is lit up, and its folder, notes, is marked start here. cs is marked 1st ../ and xii is marked 2nd ../. Then exams and time.html are lit up as the way down.",
  axes: "none",
  view: { x: [-6.4, 6.4], y: [-3.3, 3.4] },
  elements: [
    { kind: "box", at: [0.7, 2.9], w: 4.2, h: 0.7, label: "example.com", tone: "muted", step: 1 },
    { kind: "box", at: [0.7, 1.5], w: 1.8, h: 0.7, label: "xii/", tone: "muted", step: 1 },
    { kind: "box", at: [-1.7, 0.1], w: 1.6, h: 0.7, label: "cs/", tone: "muted", step: 1 },
    { kind: "box", at: [3.1, 0.1], w: 2.4, h: 0.7, label: "exams/", tone: "muted", step: 1 },
    { kind: "box", at: [-1.7, -1.3], w: 2.4, h: 0.7, label: "notes/", tone: "muted", step: 1 },
    { kind: "box", at: [3.1, -1.3], w: 3.2, h: 0.7, label: "time.html", step: 1 },
    { kind: "box", at: [-1.7, -2.7], w: 2.8, h: 0.7, label: "ch1.html", tone: "good", step: 1 },
    { kind: "segment", from: [0.7, 2.55], to: [0.7, 1.85], step: 1 },
    { kind: "segment", from: [0.3, 1.15], to: [-1.7, 0.45], step: 1 },
    { kind: "segment", from: [1.1, 1.15], to: [3.1, 0.45], step: 1 },
    { kind: "segment", from: [-1.7, -0.25], to: [-1.7, -0.95], step: 1 },
    { kind: "segment", from: [-1.7, -1.65], to: [-1.7, -2.35], step: 1 },
    { kind: "segment", from: [3.1, -0.25], to: [3.1, -0.95], step: 1 },
    { kind: "label", at: [-3.2, -1.3], label: "start here", labelAt: "w", tone: "good", step: 1 },
    { kind: "label", at: [-2.6, 0.1], label: "1st ../", labelAt: "w", tone: "good", step: 2 },
    { kind: "label", at: [-0.2, 1.5], label: "2nd ../", labelAt: "w", tone: "good", step: 2 },
    { kind: "box", at: [3.1, 0.1], w: 2.4, h: 0.7, label: "exams/", tone: "good", step: 3 },
    { kind: "box", at: [3.1, -1.3], w: 3.2, h: 0.7, label: "time.html", tone: "good", step: 3 },
  ],
};

export const c03: Concept = {
  id: "C03",
  status: "approved",
  hook: {
    prompt: t`Asha's page is \`pages/asha.html\`. Her map is \`pics/india.gif\`, in a folder \`pics\` that sits beside \`pages\`. She writes:
\`\`\`html
<img src="india.gif"
     alt="Map of India">
\`\`\`
The page shows only the words Map of India. Why, and what one change fixes it?`,
    reveal: t`\`src\` is read from the page's own folder, so the browser looks for \`pages/india.gif\`. It finds nothing there, so it shows the \`alt\` text instead. Writing \`src="../pics/india.gif"\` climbs out of \`pages\` and goes into \`pics\`, and the map appears.`,
  },
  explanation: {
    intuition: [
      t`A web page becomes useful when it joins other pages: each join is a **link**.`,
      t`A link has two parts: the words or picture you click, and the address it opens.`,
      t`The address can be written in full, or as a short path from the page's own folder.`,
      t`A picture is not stored inside the page: the page names the picture's file, and the browser fetches it.`,
      t`**Attributes** such as \`href\`, \`src\` and \`alt\`, written inside a tag, tell it where to go and what to show.`,
    ],
    formal: [
      {
        title: "The anchor tag and href",
        points: [
          t`\`<a>\` is the **anchor** tag: with an \`href\`, the words or picture between \`<a>\` and \`</a>\` become a **link**, or hyperlink.`,
          t`Its \`href\` attribute, short for **Hypertext Reference**, gives the address the link opens.`,
          t`\`<a href="ch2.html">Next</a>\` shows the word Next; clicking it opens the page \`ch2.html\`.`,
          t`The address is a **URL** (Uniform Resource Locator): where a file is kept on the web.`,
          t`Browsers usually underline a link, and the pointer turns into a hand over it.`,
          t`A link can open another page, a place in the same page, or a new e-mail.`,
        ],
        figure: linkFigure,
      },
      {
        title: "Absolute and relative URLs",
        points: [
          t`An **absolute URL** is the full address, with the protocol and the server: \`http://example.com/notes/ch1.html\`.`,
          t`A **relative URL** such as \`ch2.html\` or \`../index.html\` is a path read from the folder of the page holding the link.`,
          t`So \`ch1.html\` links to \`ch2.html\`, in the same folder, with just \`href="ch2.html"\`.`,
          t`\`../\` means the **parent folder**, one level up: from \`ch1.html\`, \`../index.html\` is the home page.`,
          t`From \`ch1.html\`, \`../images/logo.gif\` climbs to the top folder, then goes down into \`images\`.`,
          t`Relative links keep working when the whole site is moved to another server.`,
        ],
        figure: treeFigure,
      },
      {
        title: "A place in a page; e-mail",
        points: [
          t`To jump to a place in the same page, first give the place a name: \`<a name="summary">Summary</a>\`.`,
          t`An \`id\` on almost any tag works the same way: \`<h2 id="summary">\`. HTML5 uses \`id\` alone.`,
          t`The link writes \`#\` before that name: \`<a href="#summary">Go to summary</a>\`.`,
          t`\`href="ch2.html#summary"\` opens the page \`ch2.html\` at its place named summary.`,
          t`\`href="mailto:office@example.com"\` makes an **e-mail link**: it opens a new message to that address.`,
          t`A value not starting with \`http:\` or \`mailto:\` is a relative URL, read from the page's folder; \`#name\` alone is a place in this page.`,
        ],
        figure: jumpFigure,
      },
      {
        title: "New windows and link colours",
        points: [
          t`\`target="_blank"\` opens the linked page in a new window or tab; the first page stays open.`,
          t`Without \`target\`, the new page opens in the same window, in place of the old one.`,
          t`In \`<body>\`, \`link\` sets the colour of a link not yet visited.`,
          t`\`vlink\` sets the colour of a **visited** link, one whose page has already been opened.`,
          t`\`alink\` sets the colour of the **active** link, at the moment it is clicked.`,
          t`HTML5 drops these three attributes; pages now set link colours with CSS.`,
        ],
      },
      {
        title: "The img tag",
        points: [
          t`\`<img>\` puts a picture in the page; it is an **empty tag**, with no closing tag.`,
          t`\`src\` (source) gives the picture's file name or address: \`<img src="tree.jpg">\`.`,
          t`The HTML file holds only that name, so the picture file must be kept where \`src\` points.`,
          t`\`alt\` gives **alternate text**, shown in place of the picture when it cannot be loaded.`,
          t`Screen readers read the \`alt\` text aloud to people who cannot see the picture.`,
          t`\`width\` and \`height\` set its size, in pixels (or as a percentage); \`border\` draws a frame that many pixels thick.`,
        ],
        figure: altFigure,
      },
      {
        title: "Aligning pictures; picture links",
        points: [
          t`\`align="left"\` puts the picture at the left margin, and the text runs down its right side.`,
          t`\`align="right"\` puts it at the right margin, with the text on its left.`,
          t`\`align\` also takes \`top\`, \`middle\` and \`bottom\`, to line the picture up with its line of text.`,
          t`A picture inside \`<a>\` becomes a link: \`<a href="map.html"><img src="map.gif"></a>\`.`,
          t`Older browsers framed a linked picture in the link colour; \`border="0"\` removes that frame.`,
          t`HTML5 drops \`align\` and \`border\` on \`<img>\`; pages now use CSS for them.`,
        ],
        figure: alignFigure,
      },
      {
        title: "Scrolling text: marquee",
        points: [
          t`\`<marquee>Welcome</marquee>\` makes the text scroll across the page.`,
          t`\`direction\` sets which way it moves: \`left\` (the usual default), \`right\`, \`up\` or \`down\`.`,
          t`\`behavior\` sets how: \`scroll\` across and round again, \`slide\` in and stop, or \`alternate\` back and forth.`,
          t`\`scrollamount\` sets its speed, \`loop\` how many times it runs, and \`bgcolor\` its background colour.`,
          t`\`<marquee>\` was added by browsers, not by HTML 4, and HTML5 marks it obsolete.`,
          t`Browsers still show it, but new pages move text with CSS instead.`,
        ],
        figure: marqueeFigure,
      },
    ],
    worked: {
      prompt: t`Ravi's site has a top folder holding \`index.html\` and two folders, \`notes\` and \`pics\`. His page \`notes/ch3.html\` needs: (1) the picture \`pics/sun.gif\`, with the words Sun for anyone who cannot see it, as a link to \`index.html\`; (2) a link that jumps to a Summary heading lower down the same page; (3) a link that starts an e-mail to \`ravi@example.com\`; (4) a link that opens \`notes/ch4.html\` in a new window. Write the tags.`,
      steps: [
        t`The page sits in \`notes\`, so \`../\` reaches the top folder: the home page is \`../index.html\` and the picture \`../pics/sun.gif\`.`,
        t`Put the picture \`<img src="../pics/sun.gif" alt="Sun">\` between \`<a href="../index.html">\` and \`</a>\`.`,
        t`Name the heading's place, \`<h2><a name="summary">Summary</a></h2>\`, and jump to it with \`<a href="#summary">\`.`,
        t`For the e-mail, write \`<a href="mailto:ravi@example.com">\`, then the words to click and \`</a>\`.`,
        t`\`ch4.html\` is in the page's own folder, so write \`<a href="ch4.html" target="_blank">\`.`,
      ],
      answer: t`A picture link \`<a href="../index.html">\` round \`<img src="../pics/sun.gif" alt="Sun">\`; the place \`name="summary"\` with the link \`href="#summary"\`; \`href="mailto:ravi@example.com"\`; and \`href="ch4.html"\` with \`target="_blank"\`.`,
    },
    visualSpec: t`A folder tree beside a page: type an \`href\` or \`src\` and watch the path walk from the page's folder, up one level for each \`../\`, and down to the file it opens, or to nothing.`,
  },
  misconceptions: [
    {
      id: "C03-M1",
      mistake: "Reads a relative URL from the site's top folder instead of from the folder of the page that holds the link.",
      remediation: "A relative URL starts from the folder of the page that holds the link, not from the site's top folder.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M2",
      mistake: "Ignores ../, or reads it as 'this folder', so the path goes down from the page's own folder.",
      remediation: t`\`../\` means the parent folder, one level up from the page's folder; each further \`../\` climbs one more level.`,
      fallback: { kind: "none" },
    },
    {
      id: "C03-M3",
      mistake: "Thinks a jump link must name a page first, so takes <a href=\"#top\"> alone for a broken jump.",
      remediation: t`\`#top\` alone means this page, at the place named top; a page name is needed only for another page, as in \`ch2.html#top\`.`,
      fallback: { kind: "none" },
    },
    {
      id: "C03-M4",
      mistake: "Swaps src and href: thinks an img names its picture with href, so takes <img src=...> for a mistake.",
      remediation: t`\`<img>\` names its picture with \`src\` (source); \`<a>\` gives its link's address with \`href\` (Hypertext Reference).`,
      fallback: { kind: "none" },
    },
    {
      id: "C03-M5",
      mistake: "Misreads alt: takes it for a second picture file, or for a caption always shown under the picture.",
      remediation: t`\`alt\` is text, not a file: it shows in place of the picture only when the picture cannot be loaded, and screen readers read it aloud.`,
      fallback: { kind: "none" },
    },
    {
      id: "C03-M6",
      mistake: "Swaps vlink and alink: thinks alink colours visited links and vlink the link being clicked.",
      remediation: t`\`vlink\` colours a **visited** link; \`alink\` colours the **active** link, at the moment it is clicked; \`link\` colours one not yet visited.`,
      fallback: { kind: "none" },
    },
    {
      id: "C03-M7",
      mistake: "Thinks the browser can tell the kind of address from the value itself, so leaves out http:// or mailto:; reads href=\"www.example.org\" as that web site.",
      remediation: t`Without \`http://\` or \`mailto:\`, the browser reads the value as a relative URL, a path from the page's own folder. Write the full address: \`href="http://www.example.org"\`.`,
      fallback: { kind: "none" },
    },
    {
      id: "C03-M8",
      mistake: "Thinks target=\"_blank\" opens an empty window instead of the linked page.",
      remediation: t`\`target="_blank"\` opens the linked page itself, in a new window or tab; the first page stays open behind it.`,
      fallback: { kind: "none" },
    },
    {
      id: "C03-M9",
      mistake: "Thinks an img's picture is given by background, as a page's background picture is given in body.",
      remediation: t`\`background\` belongs to \`<body>\`: it puts a picture behind the whole page. The picture of an \`<img>\` is given by \`src\`.`,
      fallback: { kind: "none" },
    },
    {
      id: "C03-M10",
      mistake: "Reads align as the side the text goes: thinks align=\"left\" puts the picture on the right with the text on its left.",
      remediation: t`\`align\` names the picture's side: \`align="left"\` puts the picture at the left margin with the text on its right, and \`align="right"\` the other way round.`,
      fallback: { kind: "none" },
    },
    {
      id: "C03-M11",
      mistake: "Counts the page itself as a level: thinks the first ../ only steps out of the page into its own folder.",
      remediation: t`A relative URL already starts in the page's folder; the first \`../\` climbs from there to the folder above it.`,
      fallback: { kind: "none" },
    },
    {
      id: "C03-M12",
      mistake: "Thinks the # goes into the name as well, so writes name=\"#top\" and takes name=\"top\" for a mistake.",
      remediation: t`The \`#\` belongs only in the link, \`href="#top"\`; the place itself is named without it, \`name="top"\`.`,
      fallback: { kind: "none" },
    },
    {
      id: "C03-M13",
      mistake: "Thinks the picture is copied into the HTML file, so the image file need not be kept with the page.",
      remediation: t`An HTML file is text: \`<img>\` only names the picture's file. The browser fetches it from where \`src\` points, so the file must be kept there.`,
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C03-Q1",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/html/2026 March b9ff72e4" },
      stem: t`To place an image in an HTML file, which attribute of the \`<img>\` tag gives the image's file name?`,
      verify: { kind: "value", inputs: {}, params: { q: "img_file" } },
      options: [
        { key: "A", text: t`\`href\``, correct: false, misconceptionId: "C03-M4", value: "attr_href" },
        { key: "B", text: t`\`alt\``, correct: false, misconceptionId: "C03-M5", value: "attr_alt" },
        { key: "C", text: t`\`src\``, correct: true, value: "attr_src" },
        { key: "D", text: t`\`background\``, correct: false, misconceptionId: "C03-M9", value: "attr_background" },
      ],
      solution: {
        steps: [
          t`\`src\` (source) gives the picture's file name or address, as in \`<img src="tree.jpg">\`.`,
          t`\`alt\` is the text shown if the picture cannot load, \`href\` is a link's address in \`<a>\`, and \`background\` puts a picture behind a whole page in \`<body>\`.`,
        ],
      },
    },
    {
      id: "C03-Q2",
      source: { kind: "authored" },
      stem: t`A page at \`http://example.com/xii/cs/notes/ch1.html\` has the link \`<a href="../../exams/time.html">\`. Which address does the link open?`,
      verify: { kind: "value", inputs: {}, params: { q: "climb" } },
      options: [
        { key: "A", text: t`\`http://example.com/exams/time.html\``, correct: false, misconceptionId: "C03-M1", value: "u_example_com_exams_time_html" },
        { key: "B", text: t`\`http://example.com/xii/exams/time.html\``, correct: true, value: "u_example_com_xii_exams_time_html" },
        { key: "C", text: t`\`http://example.com/xii/cs/exams/time.html\``, correct: false, misconceptionId: "C03-M11", value: "u_example_com_xii_cs_exams_time_html" },
        { key: "D", text: t`\`http://example.com/xii/cs/notes/exams/time.html\``, correct: false, misconceptionId: "C03-M2", value: "u_example_com_xii_cs_notes_exams_time_html" },
      ],
      solution: {
        steps: [
          t`The page \`ch1.html\` is in the folder \`xii/cs/notes/\`, so the path starts there.`,
          t`The first \`../\` climbs to \`xii/cs/\`, and the second to \`xii/\`.`,
          t`From \`xii/\`, \`exams/time.html\` goes down: the link opens \`http://example.com/xii/exams/time.html\`.`,
        ],
        figure: climbFigure,
      },
    },
    {
      id: "C03-Q3",
      source: { kind: "authored" },
      stem: t`A page at \`http://example.com/xii/links.html\` has the link \`<a href="www.example.org">Visit</a>\`. Which address does the browser try to open when it is clicked?`,
      verify: { kind: "value", inputs: {}, params: { q: "no_http" } },
      options: [
        { key: "A", text: t`\`http://www.example.org/\``, correct: false, misconceptionId: "C03-M7", value: "u_www_example_org" },
        { key: "B", text: t`\`http://example.com/www.example.org\``, correct: false, misconceptionId: "C03-M1", value: "u_example_com_www_example_org" },
        { key: "C", text: t`\`http://example.com/xii/links.html/www.example.org\``, correct: false, misconceptionId: "C03-M11", value: "u_example_com_xii_links_html_www_example_org" },
        { key: "D", text: t`\`http://example.com/xii/www.example.org\``, correct: true, value: "u_example_com_xii_www_example_org" },
      ],
      solution: {
        steps: [
          t`\`www.example.org\` has no \`http://\`, so the browser reads it as a relative URL: a file name.`,
          t`It looks in the page's own folder, \`xii/\`, and tries \`http://example.com/xii/www.example.org\`, which is not there.`,
          t`To reach that site, write the absolute URL: \`href="http://www.example.org"\`.`,
        ],
      },
    },
    {
      id: "C03-Q4",
      source: { kind: "authored" },
      stem: t`Which pairing of an attribute with its job is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "pairing" } },
      options: [
        { key: "A", text: t`\`border="0"\` in \`<img>\`: no frame is drawn round the picture`, correct: true, value: "border_zero_no_frame" },
        { key: "B", text: t`\`alink\` in \`<body>\`: the colour of a link already visited`, correct: false, misconceptionId: "C03-M6", value: "alink_visited" },
        { key: "C", text: t`\`target="_blank"\` in \`<a>\`: opens a new, empty window, not the page`, correct: false, misconceptionId: "C03-M8", value: "blank_empty_window" },
        { key: "D", text: t`\`align="left"\` in \`<img>\`: puts the picture to the right of the text`, correct: false, misconceptionId: "C03-M10", value: "align_left_text_left" },
      ],
      solution: {
        steps: [
          t`\`border\` sets the frame's thickness in pixels, so \`border="0"\` draws no frame, even round a picture link.`,
          t`\`vlink\`, not \`alink\`, colours a visited link; \`alink\` colours the active link, while it is being clicked.`,
          t`\`target="_blank"\` opens the linked page itself, in a new window or tab, and \`align="left"\` puts the picture at the left, the text on its right.`,
        ],
      },
    },
    {
      id: "C03-Q5",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/html/2023 March 467d8af7" },
      stem: t`A page, saved in the same folder as \`logo.gif\`, has this tag:
\`\`\`html
<img src="logo.gif"
     alt="School logo"
     width="120" height="80"
     align="right">
\`\`\`
Which statement about it is correct?`,
      verify: { kind: "value", inputs: {}, params: { q: "img_tag" } },
      options: [
        { key: "A", text: t`The words School logo show under the picture as its caption`, correct: false, misconceptionId: "C03-M5", value: "alt_caption" },
        { key: "B", text: t`The picture sits at the left margin, with the text on its right`, correct: false, misconceptionId: "C03-M10", value: "picture_at_left" },
        { key: "C", text: t`The picture is saved inside the HTML file, so \`logo.gif\` can be deleted`, correct: false, misconceptionId: "C03-M13", value: "picture_inside_file" },
        { key: "D", text: t`If \`logo.gif\` cannot load, the words School logo show in its place`, correct: true, value: "alt_if_not_loaded" },
      ],
      solution: {
        steps: [
          t`\`alt\` text shows in place of the picture only when it cannot be loaded; screen readers read it too.`,
          t`\`align="right"\` puts the picture at the right margin, with the text on its left; it is 120 pixels wide and 80 tall.`,
          t`The page only names \`logo.gif\`; the file must stay where \`src\` points, here in the page's own folder.`,
        ],
      },
    },
    {
      id: "C03-Q6",
      source: { kind: "authored" },
      stem: t`Each tag below is meant to do the job written beside it. Which one is written wrongly, so that it will not do its job?`,
      verify: { kind: "value", inputs: {}, params: { q: "broken" } },
      options: [
        { key: "A", text: t`\`<img src="map.gif" alt="Map">\`: shows the picture \`map.gif\``, correct: false, misconceptionId: "C03-M4", value: "tag_img_src" },
        { key: "B", text: t`\`<a name="top">Top</a>\`: marks a place called top`, correct: false, misconceptionId: "C03-M12", value: "tag_name_top" },
        { key: "C", text: t`\`<a href="office@example.com">Mail</a>\`: starts an e-mail`, correct: true, value: "tag_mail_no_mailto" },
        { key: "D", text: t`\`<a href="#top">Back to top</a>\`: jumps to the place called top`, correct: false, misconceptionId: "C03-M3", value: "tag_href_hash_top" },
      ],
      solution: {
        steps: [
          t`An e-mail link needs \`mailto:\` before the address: \`href="mailto:office@example.com"\`.`,
          t`Without it, the browser looks for a file called \`office@example.com\` in the page's own folder.`,
          t`The rest are right: \`src\` names a picture, \`name\` marks a place without \`#\`, and \`href\` jumps to it with \`#\`.`,
        ],
      },
    },
  ],
  engineNotes: [
    "C03-M7 (leaving out http:// or mailto:) is caught on Q3's web address; on Q6 the same habit is the broken tag itself, so a student with M7 has no modelled option there.",
    "Paths are resolved with urllib.parse.urljoin in verify/models/html/c03.py; each path misconception is a different base or href given to it.",
  ],
};
