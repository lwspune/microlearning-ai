import type { Concept, Figure } from "../../../types.ts";
import { t } from "../../../rawText.ts";

/** A one-row table of two cells, Pune and Goa: the table's frame (border), the gap between the cells and round them (cellspacing), the gap inside a cell between its border and its content (cellpadding), and the table's width. */
const attributesFigure: Figure = {
  alt: "A table of one row with two cells, holding Pune and Goa, drawn inside the table's outer frame. A smaller box inside each cell marks its content, with a gap between the content and the cell's own border, labelled cellpadding. The gap between the two cells, and between the cells and the frame, is labelled cellspacing. The frame is labelled border, and a double arrow across the top marks the table's width.",
  axes: "none",
  view: { x: [-2, 20.5], y: [-0.4, 9.2] },
  elements: [
    { kind: "box", at: [6.25, 4.5], w: 6.5, h: 3, tone: "muted" },
    { kind: "box", at: [6.25, 4.5], w: 4, h: 1.4, label: "Pune" },
    { kind: "box", at: [13.75, 4.5], w: 6.5, h: 3, tone: "muted" },
    { kind: "box", at: [13.75, 4.5], w: 4, h: 1.4, label: "Goa" },
    { kind: "box", at: [10, 4.5], w: 16, h: 5, tone: "good", step: 1 },
    { kind: "label", at: [2, 4.5], label: "border", labelAt: "w", tone: "good", step: 1 },
    { kind: "vector", from: [3.6, 1.1], to: [3.6, 4], tone: "bad", step: 2 },
    { kind: "label", at: [3.6, 1.1], label: "cellpadding", labelAt: "s", tone: "bad", step: 2 },
    { kind: "vector", from: [10, 1.1], to: [10, 4], tone: "accent", step: 3 },
    { kind: "label", at: [10, 1.1], label: "cellspacing", labelAt: "s", tone: "accent", step: 3 },
    { kind: "vector", from: [10, 7.9], to: [2, 7.9], step: 4 },
    { kind: "vector", from: [10, 7.9], to: [18, 7.9], step: 4 },
    { kind: "label", at: [10, 7.9], label: "width", labelAt: "n", step: 4 },
  ],
};

/** A table drawn as it shows on screen: Sports Day across all three columns (colspan="3"), Race two rows tall (rowspan="2"), and the third row writing only 12 and 15. */
const spanFigure: Figure = {
  alt: "A table three columns wide and three rows deep, as a browser shows it. The top row is one cell, Sports Day, stretched across all three columns and labelled colspan=\"3\". In the second row, Race fills the first column and runs down into the third row, labelled rowspan=\"2\"; beside it are Boys and Girls. The third row has only two cells, 12 and 15, under Boys and Girls, because Race already fills its first column.",
  axes: "none",
  view: { x: [-6.2, 18.6], y: [-1.2, 5.4] },
  elements: [
    { kind: "box", at: [6, 4], w: 12, h: 1.6, label: "Sports Day", step: 1 },
    { kind: "label", at: [12.9, 4], label: "colspan=\"3\"", labelAt: "e", tone: "good", step: 1 },
    { kind: "box", at: [2, 1.6], w: 4, h: 3.2, label: "Race", step: 3 },
    { kind: "box", at: [6, 2.4], w: 4, h: 1.6, label: "Boys", step: 3 },
    { kind: "box", at: [10, 2.4], w: 4, h: 1.6, label: "Girls", step: 3 },
    { kind: "label", at: [-0.9, 1.6], label: "rowspan=\"2\"", labelAt: "w", tone: "good", step: 3 },
    { kind: "box", at: [6, 0.8], w: 4, h: 1.6, label: "12", tone: "good", step: 4 },
    { kind: "box", at: [10, 0.8], w: 4, h: 1.6, label: "15", tone: "good", step: 4 },
    { kind: "label", at: [8, 0], label: "row 3 writes 2 cells", labelAt: "s", tone: "good", step: 4 },
  ],
};

/** The HSC 2024 scorecard built row by row: caption, IND 387 two rows tall, Dhoni 83 alone in row 2, ENG 238 the same, and the last row across both columns; each row's count of td at its right. */
const scorecardFigure: Figure = {
  alt: "The scorecard table as a browser shows it, five rows deep and two columns wide, with the caption IND v/s ENG above it. IND 387 fills the first column of rows 1 and 2, beside Yuvraj 183* in row 1 and Dhoni 83 in row 2. ENG 238 fills the first column of rows 3 and 4, beside Peterson 58 and Bopara 49. The last row is one cell, IND WIN by 149 Runs, across both columns. At the right of each row is the number of td its code writes: 2, 1, 2, 1 and 1.",
  axes: "none",
  view: { x: [-0.6, 15.2], y: [-0.5, 8.6] },
  elements: [
    { kind: "label", at: [5.5, 7.1], label: "IND v/s ENG", labelAt: "n", step: 1 },
    { kind: "box", at: [2.5, 5.6], w: 5, h: 2.8, label: "IND 387", step: 2 },
    { kind: "box", at: [8, 6.3], w: 6, h: 1.4, label: "Yuvraj 183*", step: 2 },
    { kind: "label", at: [11.2, 6.3], label: "2 cells", labelAt: "e", tone: "good", step: 2 },
    { kind: "box", at: [8, 4.9], w: 6, h: 1.4, label: "Dhoni 83", step: 3 },
    { kind: "label", at: [11.2, 4.9], label: "1 cell", labelAt: "e", tone: "good", step: 3 },
    { kind: "box", at: [2.5, 2.8], w: 5, h: 2.8, label: "ENG 238", step: 4 },
    { kind: "box", at: [8, 3.5], w: 6, h: 1.4, label: "Peterson 58", step: 4 },
    { kind: "box", at: [8, 2.1], w: 6, h: 1.4, label: "Bopara 49", step: 4 },
    { kind: "label", at: [11.2, 3.5], label: "2 cells", labelAt: "e", tone: "good", step: 4 },
    { kind: "label", at: [11.2, 2.1], label: "1 cell", labelAt: "e", tone: "good", step: 4 },
    { kind: "box", at: [5.5, 0.7], w: 11, h: 1.4, label: "IND WIN by 149 Runs", step: 5 },
    { kind: "label", at: [11.2, 0.7], label: "1 cell", labelAt: "e", tone: "good", step: 5 },
  ],
};

/** Q3: the two heading rows: Years two rows tall, Students across three columns, and the second row's three cells. */
const recordFigure: Figure = {
  alt: "The two heading rows of the table. Years fills the first column of both rows. Students is one cell across columns 2 to 4 of the first row, so the table is 4 columns wide. The second row has three cells, Boys, Girls and Total, under Students.",
  axes: "none",
  view: { x: [-0.5, 12.5], y: [-0.5, 3.9] },
  elements: [
    { kind: "box", at: [1.5, 1.4], w: 3, h: 2.8, label: "Years", step: 2 },
    { kind: "box", at: [7.5, 2.1], w: 9, h: 1.4, label: "Students", step: 1 },
    { kind: "label", at: [6, 2.8], label: "4 columns", labelAt: "n", tone: "good", step: 1 },
    { kind: "box", at: [4.5, 0.7], w: 3, h: 1.4, label: "Boys", tone: "good", step: 3 },
    { kind: "box", at: [7.5, 0.7], w: 3, h: 1.4, label: "Girls", tone: "good", step: 3 },
    { kind: "box", at: [10.5, 0.7], w: 3, h: 1.4, label: "Total", tone: "good", step: 3 },
  ],
};

/** Q4: A two rows tall in column 1, D over columns 2 and 3 of row 2, and F and G below it in row 3. */
const belowFigure: Figure = {
  alt: "The table as a browser shows it, three columns wide and three rows deep. A fills column 1 of rows 1 and 2; B and C fill columns 2 and 3 of row 1. D fills columns 2 and 3 of row 2. Row 3 has E, F and G in columns 1, 2 and 3, so F and G are directly below D.",
  axes: "none",
  view: { x: [-0.5, 9.5], y: [-0.4, 5.1] },
  elements: [
    { kind: "label", at: [1.5, 4.2], label: "col 1", labelAt: "n", tone: "muted" },
    { kind: "label", at: [4.5, 4.2], label: "col 2", labelAt: "n", tone: "muted" },
    { kind: "label", at: [7.5, 4.2], label: "col 3", labelAt: "n", tone: "muted" },
    { kind: "box", at: [1.5, 2.8], w: 3, h: 2.8, label: "A", step: 1 },
    { kind: "box", at: [4.5, 3.5], w: 3, h: 1.4, label: "B", step: 1 },
    { kind: "box", at: [7.5, 3.5], w: 3, h: 1.4, label: "C", step: 1 },
    { kind: "box", at: [6, 2.1], w: 6, h: 1.4, label: "D", tone: "good", step: 2 },
    { kind: "box", at: [1.5, 0.7], w: 3, h: 1.4, label: "E", step: 3 },
    { kind: "box", at: [4.5, 0.7], w: 3, h: 1.4, label: "F", tone: "good", step: 3 },
    { kind: "box", at: [7.5, 0.7], w: 3, h: 1.4, label: "G", tone: "good", step: 3 },
  ],
};

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`This table's first row writes two cells, but its second row writes only one:

\`\`\`html
<table border="1">
<tr><td rowspan="2">Day</td>
    <td>Morning</td></tr>
<tr><td>Evening</td></tr>
</table>
\`\`\`

Yet the table shows two full rows, with no gap. Where is the second row's missing cell?`,
    reveal: t`It is not missing. \`rowspan="2"\` makes the Day cell two rows tall, so it already fills the first column of the second row. Evening takes the only column left, beside it.`,
  },
  explanation: {
    intuition: [
      t`A web page often shows items as a list, or facts in rows and columns.`,
      t`HTML has three main kinds of list: numbered, bulleted, and terms with their meanings.`,
      t`Each list item sits in its own tag, inside the tag for the whole list.`,
      t`A **table** is a grid of cells, written one row at a time, each row's cells from left to right.`,
      t`One cell can be stretched to cover two or more places in the grid, across or down.`,
      t`An **attribute**, written inside a start tag as name="value", fine-tunes the tag: a list's numbering, a table's border.`,
    ],
    formal: [
      {
        title: "Ordered lists",
        points: [
          t`\`<ol>\` makes an **ordered list**: its items are numbered or lettered in sequence.`,
          t`Each item goes in an \`<li>\` (list item) tag inside the \`<ol>\`; the browser writes the markers itself.`,
          t`The \`type\` attribute sets the marker: \`"1"\` gives 1, 2, 3; \`"A"\` gives A, B, C; \`"a"\` gives a, b, c.`,
          t`\`"I"\` gives I, II, III and \`"i"\` gives i, ii, iii; a list with no \`type\` uses 1, 2, 3.`,
          t`The \`start\` attribute gives the first item's place as a number: \`start="5"\` with \`type="a"\` begins at e.`,
          t`So item n shows place start + n − 1, written in the list's type; with no \`start\`, the list starts at place 1.`,
        ],
      },
      {
        title: "Unordered and definition lists",
        points: [
          t`\`<ul>\` makes an **unordered list**: each \`<li>\` gets a bullet instead of a number.`,
          t`Its \`type\` sets the bullet: \`"disc"\`, a filled circle, which is the usual one; \`"circle"\`, a hollow one; or \`"square"\`.`,
          t`\`<dl>\` makes a **definition list**: terms with their descriptions, and no numbers or bullets.`,
          t`Inside it, \`<dt>\` (definition term) holds a term, and \`<dd>\` (definition description) holds what it means.`,
          t`The browser shows each \`<dd>\` on its own line, indented below its term.`,
          t`A \`<dl>\` uses no \`<li>\`: its entries are \`<dt>\` and \`<dd>\` pairs.`,
        ],
      },
      {
        title: "Nested lists",
        points: [
          t`A **nested list** is a list written inside an item of another list.`,
          t`The inner list goes inside the outer item's \`<li>\`, after its text and before its \`</li>\`.`,
          t`The browser indents the inner list, and its items show its own markers, set by its own \`type\`.`,
          t`Every \`<ol>\` counts on its own, so a new inner list begins again at 1, or A, unless its \`start\` says otherwise.`,
          t`A nested \`<ul>\` with no \`type\` gets its bullet from its depth in most browsers: disc, circle, then square at the third level and deeper.`,
        ],
      },
      {
        title: "Rows, cells and captions",
        points: [
          t`\`<table>\` holds the whole table, and each row is a \`<tr>\` (table row) inside it.`,
          t`Each \`<td>\` (table data) in a row is one cell; the cells fill the row from left to right.`,
          t`A \`<th>\` (table header) is a heading cell: most browsers show its text bold and centred.`,
          t`\`<caption>\`, written just after \`<table>\`, gives the table a title, shown above the table.`,
          t`Written as \`<caption align="bottom">\`, the title shows below the table instead.`,
          t`A table with no \`border\` attribute is usually shown with no lines round its cells.`,
        ],
      },
      {
        title: "Border, spacing, width and colour",
        points: [
          t`\`border="2"\` draws a frame 2 pixels thick round the table, and a line round each cell.`,
          t`\`cellpadding\` is the space inside a cell, between the cell's border and its content.`,
          t`\`cellspacing\` is the space between neighbouring cells, and between the cells and the frame.`,
          t`\`width\` sets the table's width in pixels, or as a share of the page: \`width="80%"\`.`,
          t`\`align\` (\`"left"\`, \`"center"\` or \`"right"\`) on \`<table>\` places the table; on a \`<tr>\`, \`<th>\` or \`<td>\` it aligns the text inside.`,
          t`\`bgcolor\` sets a background colour for the table, a row or a cell, by name or by code: \`bgcolor="yellow"\`.`,
        ],
        figure: attributesFigure,
      },
      {
        title: "Joining cells: colspan and rowspan",
        points: [
          t`\`colspan="n"\` makes a cell n columns wide; \`rowspan="n"\` makes it n rows tall.`,
          t`A cell with \`colspan="3"\` takes the place of 3 cells, so its row writes 2 cells fewer.`,
          t`A cell with \`rowspan="2"\` also fills the same column of the next row.`,
          t`So the next row writes one cell fewer, and its cells fill the columns still free, left to right.`,
          t`Check each row: the columns its cells cover, plus those filled from above, make the table's width.`,
        ],
        figure: spanFigure,
      },
      {
        title: "HTML5 and these attributes",
        points: [
          t`The syllabus, like HTML 4, sets a table's look with attributes such as \`border\`, \`cellpadding\` and \`bgcolor\`.`,
          t`HTML5 moves such presentation to CSS (style sheets), including \`cellspacing\`, \`width\` and \`align\`.`,
          t`Browsers still show these attributes, so the syllabus programs display as described.`,
          t`\`<ul>\`'s \`type\` has moved to CSS too, but HTML5 keeps \`type\` and \`start\` on \`<ol>\`, as the numbering can carry meaning.`,
          t`\`colspan\` and \`rowspan\` stay in HTML5: they shape the table's grid, not its look.`,
        ],
      },
    ],
    worked: {
      prompt: t`An HSC question (2024) asks for the code of a cricket scorecard. Its caption, IND v/s ENG, sits above it. IND 387 is one cell, two rows tall, beside Yuvraj 183$^*$ and then Dhoni 83. ENG 238 is the same, beside Peterson 58 and then Bopara 49. The last row is one cell, IND WIN by 149 Runs, across both columns. Write the code row by row: how many \`<td>\` does each \`<tr>\` hold?`,
      steps: [
        t`Open with \`<table border="1">\`, then \`<caption>IND v/s ENG</caption>\`, which shows above the table.`,
        t`Row 1: a \`<td rowspan="2">\` holds IND 387, then a plain \`<td>\` holds Yuvraj 183$^*$: 2 cells, 2 columns.`,
        t`Row 2: column 1 is already filled by IND 387, so the row writes only \`<td>Dhoni 83</td>\`: 1 cell.`,
        t`Rows 3 and 4 do the same for ENG 238, with Peterson 58 and then Bopara 49: 2 cells, then 1.`,
        t`Row 5: one \`<td colspan="2">\` holds IND WIN by 149 Runs across both columns; \`</table>\` closes the table.`,
      ],
      answer: t`The rows hold 2, 1, 2, 1 and 1 \`<td>\`: 7 cells in all, for a table 5 rows deep and 2 columns wide.`,
      figure: scorecardFigure,
    },
    visualSpec: t`Type a table's rows with colspan and rowspan values and watch the grid fill: each cell drops into the first free column of its row, and a taller cell blocks its column in the rows below; a second panel numbers an ol as its type and start change.`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Ignores the type attribute: thinks an ordered list always numbers its items 1, 2, 3.",
      remediation: t`\`type\` sets an \`<ol>\`'s marker: \`1\` numbers, \`A\` and \`a\` give letters, \`I\` and \`i\` give Roman numerals. Only a list with no \`type\` uses 1, 2, 3.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M2",
      mistake: "Ignores the start attribute: counts every ordered list from its first marker (1, A, a, I or i).",
      remediation: t`\`start\` sets the first item's place: with \`start="3"\` the first item shows the 3rd marker of its type (3, C, c, III or iii), and each later item goes on from there.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M3",
      mistake: "Takes start as the number of items before the list, so the first item shows place start + 1.",
      remediation: t`The first item shows the very place \`start\` gives, not the one after it: item n shows place start + n − 1.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M4",
      mistake: "Thinks an ordered list's numbering carries on from an earlier ordered list on the page.",
      remediation: t`Each \`<ol>\` counts on its own: a new list, nested or not, begins again at its first marker (1, A, a, I or i) unless its \`start\` says otherwise.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M5",
      mistake: "Thinks a nested list's items take the outer list's marker.",
      remediation: t`A nested list is a list of its own: its items show its own markers, set by its own \`type\`, indented inside the outer item.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M6",
      mistake: "Swaps dt and dd: puts the term in dd and its description in dt.",
      remediation: t`In a \`<dl>\`, \`<dt>\` (definition term) holds the term and \`<dd>\` (definition description) holds its description, shown indented below the term.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M7",
      mistake: "Writes a definition list's terms and descriptions in li tags, as in ol and ul.",
      remediation: t`\`<li>\` belongs to \`<ol>\` and \`<ul>\`, not to \`<dl>\`. A \`<dl>\` is built from pairs: the term in \`<dt>\`, then its description in \`<dd>\`.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M8",
      mistake: "Swaps colspan and rowspan: takes colspan to join cells down a column and rowspan to join them across a row.",
      remediation: t`\`colspan\` joins cells across, making one cell several columns wide; \`rowspan\` joins them down, making it several rows tall.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M9",
      mistake: "Forgets that a rowspan cell also fills its column in the rows below: writes a cell for that place too, or starts the next row's cells at column 1.",
      remediation: t`A cell with \`rowspan="2"\` fills its column in the next row too. That row writes one cell fewer, and its cells fill the free columns, left to right.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M10",
      mistake: "Counts a colspan cell as one column when working out the table's width or where cells sit.",
      remediation: t`A cell with \`colspan="3"\` covers 3 columns. Add up the columns each cell covers, not the number of cells, to get a row's width.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M11",
      mistake: "Swaps cellpadding and cellspacing.",
      remediation: t`\`cellpadding\` is the space inside a cell, between its border and its content; \`cellspacing\` is the space between neighbouring cells.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M12",
      mistake: "Swaps ol and ul: thinks ol gives bullets and ul gives numbers.",
      remediation: t`\`<ol>\` is an ordered list, so its items are numbered or lettered. \`<ul>\` is an unordered list, so its items get bullets.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M13",
      mistake: "Writes start as the first marker itself (start=\"D\"), not as a number.",
      remediation: t`\`start\` takes a number, the place to begin at: \`start="4"\` with \`type="A"\` begins at D. A letter is not a number, so browsers ignore \`start="D"\` and begin at A.`,
      fallback: { kind: "none" },
    },
    {
      id: "C02-M14",
      mistake: "Mixes up dt (definition term) with td (table data).",
      remediation: t`\`<td>\` is a table's data cell and belongs inside a \`<tr>\`. A definition list's term goes in \`<dt>\`: d for definition, t for term.`,
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "authored" },
      stem: t`What marker does the browser show before Thane, the last item of this list?

\`\`\`html
<ol type="i" start="3">
  <li>Pune</li>
  <li>Nashik</li>
  <li>Nagpur</li>
  <li>Thane</li>
</ol>
\`\`\``,
      verify: { kind: "value", inputs: {  }, params: { q: "olmark" } },
      options: [
        { key: "A", text: t`6.`, correct: false, misconceptionId: "C02-M1", value: "m_6" },
        { key: "B", text: t`iv.`, correct: false, misconceptionId: "C02-M2", value: "m_iv" },
        { key: "C", text: t`vi.`, correct: true, value: "m_vi" },
        { key: "D", text: t`vii.`, correct: false, misconceptionId: "C02-M3", value: "m_vii" },
      ],
      solution: {
        steps: [
          t`\`start="3"\` puts Pune at place 3, so Thane, the 4th item, is at place 3 + 4 − 1 = 6.`,
          t`\`type="i"\` writes each place as a small Roman numeral, and 6 is vi.`,
          t`So the list runs iii., iv., v., vi., and Thane shows vi.`,
        ],
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/html/2024 March 71eed259" },
      stem: t`An HSC question (2024) asks for a page of subject lists. Part of its code is below. What marker does the browser show before Chemistry?

\`\`\`html
<ul type="circle">
<li>Arts
  <ol type="1">
  <li>Hindi</li>
  <li>Marathi</li>
  </ol></li>
<li>Science
  <ol type="A">
  <li>Physics</li>
  <li>Chemistry</li>
  </ol></li>
</ul>
\`\`\``,
      verify: { kind: "value", inputs: {  }, params: { q: "nested" } },
      options: [
        { key: "A", text: t`B.`, correct: true, value: "m_B" },
        { key: "B", text: t`2.`, correct: false, misconceptionId: "C02-M1", value: "m_2" },
        { key: "C", text: t`D.`, correct: false, misconceptionId: "C02-M4", value: "m_D" },
        { key: "D", text: t`○, a hollow circle`, correct: false, misconceptionId: "C02-M5", value: "circle_bullet" },
      ],
      solution: {
        steps: [
          t`Chemistry is in the inner list \`<ol type="A">\`, nested inside the Science item.`,
          t`That \`<ol>\` counts on its own from A, so Physics shows A. and Chemistry B.; the Hindi and Marathi list does not carry on into it.`,
          t`The hollow circles belong to the outer \`<ul>\`, so they mark only Arts and Science.`,
        ],
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/html/2023 March b97fdf6b" },
      stem: t`An HSC question (2023) asks for a table of students by year. Its first row is coded as below. If every cell of the second row is one column wide, how many \`<th>\` must the second \`<tr>\` write to fill the table's width with no gap?

\`\`\`html
<tr>
  <th rowspan="2">Years</th>
  <th colspan="3">Students</th>
</tr>
\`\`\``,
      verify: { kind: "value", inputs: {  }, params: { q: "rowcells" } },
      options: [
        { key: "A", text: t`4`, correct: false, misconceptionId: "C02-M9", value: "4" },
        { key: "B", text: t`1`, correct: false, misconceptionId: "C02-M10", value: "1" },
        { key: "C", text: t`2`, correct: false, misconceptionId: "C02-M8", value: "2" },
        { key: "D", text: t`3`, correct: true, value: "3" },
      ],
      solution: {
        steps: [
          t`\`colspan="3"\` makes Students 3 columns wide, so with Years the table is 1 + 3 = 4 columns wide.`,
          t`\`rowspan="2"\` makes Years 2 rows tall, so it already fills column 1 of the second row.`,
          t`The second row writes 4 − 1 = 3 \`<th>\` cells under Students: Boys, Girls and Total.`,
        ],
        figure: recordFigure,
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "authored" },
      stem: t`In this table, which cells are shown directly below D?

\`\`\`html
<table border="1">
<tr><td rowspan="2">A</td>
    <td>B</td><td>C</td></tr>
<tr><td colspan="2">D</td></tr>
<tr><td>E</td><td>F</td>
    <td>G</td></tr>
</table>
\`\`\``,
      verify: { kind: "value", inputs: {  }, params: { q: "below" } },
      options: [
        { key: "A", text: t`E and F`, correct: false, misconceptionId: "C02-M9", value: "e_and_f" },
        { key: "B", text: t`F and G`, correct: true, value: "f_and_g" },
        { key: "C", text: t`F alone`, correct: false, misconceptionId: "C02-M10", value: "f_alone" },
        { key: "D", text: t`No cell: D reaches the bottom row`, correct: false, misconceptionId: "C02-M8", value: "no_cell_below" },
      ],
      solution: {
        steps: [
          t`A has \`rowspan="2"\`, so it fills column 1 of rows 1 and 2; B and C fill columns 2 and 3 of row 1.`,
          t`In row 2, D goes into the first free column, 2, and \`colspan="2"\` stretches it over columns 2 and 3.`,
          t`Row 3's E, F and G fill columns 1, 2 and 3, so F and G sit directly below D.`,
        ],
        figure: belowFigure,
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "pyqvault-practice", ref: "mh-hsc-12/html/2026 March 615625f9" },
      stem: t`An HSC question (2026) asks for the code of a definition list. One entry shows the term Mass Number and, indented below it, its description: Total number of nucleons in an atom is called Mass Number. Which tags hold the term and its description?`,
      verify: { kind: "value", inputs: {  }, params: { q: "dl" } },
      options: [
        { key: "A", text: t`\`<dd>\` holds the term, \`<dt>\` the description`, correct: false, misconceptionId: "C02-M6", value: "dd_dt" },
        { key: "B", text: t`\`<li>\` holds the term, \`<li>\` the description`, correct: false, misconceptionId: "C02-M7", value: "li_li" },
        { key: "C", text: t`\`<dt>\` holds the term, \`<dd>\` the description`, correct: true, value: "dt_dd" },
        { key: "D", text: t`\`<td>\` holds the term, \`<dd>\` the description`, correct: false, misconceptionId: "C02-M14", value: "td_dd" },
      ],
      solution: {
        steps: [
          t`The list is a \`<dl>\`, and each term goes in a \`<dt>\` (definition term), so Mass Number is in a \`<dt>\`.`,
          t`Its description goes in a \`<dd>\` (definition description), which the browser indents below the term.`,
          t`\`<li>\` belongs to \`<ol>\` and \`<ul>\`, and \`<td>\` to tables, not to a \`<dl>\`.`,
        ],
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "facts" } },
      options: [
        { key: "A", text: t`With no \`align\`, a \`<caption>\` shows above its table`, correct: true, value: "caption_top" },
        { key: "B", text: t`\`cellpadding="8"\` leaves 8 pixels of space between neighbouring cells`, correct: false, misconceptionId: "C02-M11", value: "padding_between_cells" },
        { key: "C", text: t`\`<ol>\` marks its items with bullets, while \`<ul>\` numbers them`, correct: false, misconceptionId: "C02-M12", value: "ol_bullets" },
        { key: "D", text: t`\`<ol type="A" start="D">\` letters its items from D onwards`, correct: false, misconceptionId: "C02-M13", value: "start_letter" },
      ],
      solution: {
        steps: [
          t`A \`<caption>\` shows above the table unless \`align="bottom"\` moves it below: this one is correct.`,
          t`\`cellspacing\`, not \`cellpadding\`, is the space between neighbouring cells; \`cellpadding\` is the space inside each cell.`,
          t`\`<ol>\` numbers or letters its items and \`<ul>\` gives bullets; \`start\` takes a number, so \`start="4"\` begins at D.`,
        ],
      },
    },
  ],
};
