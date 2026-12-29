import { describe, expect, it } from "vitest";
import type { Chapter, Concept, Figure, GraphNode, Item } from "./types";
import { validateChapter } from "./validate";

function node(id: string, prereqs: string[] = []): GraphNode {
  return { id, slug: id.toLowerCase(), title: id, oneLiner: "", group: "g", tier: "core", prereqs, ext: [], sources: [] };
}

function item(id: string, wrong: [string, string, string]): Item {
  return {
    id,
    source: { kind: "authored" },
    stem: "",
    verify: { kind: "value", inputs: {} },
    options: [
      { key: "A", text: "", correct: true, value: "1" },
      { key: "B", text: "", correct: false, misconceptionId: wrong[0], value: "2" },
      { key: "C", text: "", correct: false, misconceptionId: wrong[1], value: "3" },
      { key: "D", text: "", correct: false, misconceptionId: wrong[2], value: "4" },
    ],
    solution: { steps: ["first", "so the answer is 1"] },
  };
}

function figure(overrides: Partial<Figure> = {}): Figure {
  return {
    alt: "The point 1 + i",
    view: { x: [-2, 2], y: [-2, 2] },
    elements: [{ kind: "point", at: [1, 1], label: "1 + i" }],
    ...overrides,
  };
}

/** Makes C3 a visual concept that meets the figure rules. */
function makeVisual(ch: Chapter) {
  ch.graph[2].visual = true;
  const c = ch.concepts[0];
  c.explanation.figure = figure();
  c.explanation.worked.steps = ["one", "two"];
  c.explanation.worked.figure = figure({ elements: [{ kind: "point", at: [0, 0] }, { kind: "point", at: [1, 1], step: 2 }] });
  c.explanation.formal = [{ title: "Rule", points: ["One."], figure: figure() }];
}

/** C1 → C2 → C3, with C3 fully authored and valid. */
function validChapter(): Chapter {
  const c3: Concept = {
    id: "C3",
    status: "draft",
    hook: { prompt: "", reveal: "" },
    explanation: { intuition: ["I."], formal: [{ title: "Rule", points: ["P."] }], worked: { prompt: "", steps: [], answer: "" }, visualSpec: "" },
    misconceptions: [
      { id: "C3-M1", mistake: "", remediation: "", fallback: { kind: "concept", id: "C2" } },
      { id: "C3-M2", mistake: "", remediation: "", fallback: { kind: "concept", id: "C1" } },
      { id: "C3-M3", mistake: "", remediation: "", fallback: { kind: "none" } },
    ],
    items: [1, 2, 3, 4, 5].map((n) => item(`C3-Q${n}`, ["C3-M1", "C3-M2", "C3-M3"])),
  };
  return { slug: "t", title: "T", group: "school", subject: "maths", graph: [node("C1"), node("C2", ["C1"]), node("C3", ["C2"])], concepts: [c3] };
}

function errorsAfter(mutate: (ch: Chapter) => void): string[] {
  const ch = validChapter();
  mutate(ch);
  return validateChapter(ch);
}

const c3 = (ch: Chapter) => ch.concepts[0];

describe("validateChapter", () => {
  it("accepts a valid chapter", () => {
    expect(validateChapter(validChapter())).toEqual([]);
  });

  describe("graph", () => {
    it("rejects duplicate concept ids", () => {
      expect(errorsAfter((ch) => ch.graph.push(node("C2")))).toContainEqual(expect.stringMatching(/duplicate concept id C2/));
    });

    it("rejects a prerequisite that is not in the graph", () => {
      expect(errorsAfter((ch) => ch.graph[1].prereqs.push("C9"))).toContainEqual(expect.stringMatching(/C2.*unknown prerequisite C9/));
    });

    it("rejects a cycle", () => {
      expect(errorsAfter((ch) => ch.graph[0].prereqs.push("C3"))).toContainEqual(expect.stringMatching(/cycle/));
    });

    it("rejects a self-loop", () => {
      expect(errorsAfter((ch) => ch.graph[0].prereqs.push("C1"))).toContainEqual(expect.stringMatching(/cycle/));
    });
  });

  describe("concepts", () => {
    it("rejects a concept that is not in the graph", () => {
      expect(errorsAfter((ch) => (c3(ch).id = "C7"))).toContainEqual(expect.stringMatching(/C7.*not in the graph/));
    });

    it("rejects a misconception id not prefixed by its concept", () => {
      expect(
        errorsAfter((ch) => {
          c3(ch).misconceptions[0].id = "C2-M1";
          c3(ch).items.forEach((it) => (it.options[1].misconceptionId = "C2-M1"));
        }),
      ).toContainEqual(expect.stringMatching(/C2-M1.*must start with C3-/));
    });

    it("rejects a duplicate misconception id", () => {
      expect(errorsAfter((ch) => (c3(ch).misconceptions[1].id = "C3-M1"))).toContainEqual(
        expect.stringMatching(/duplicate misconception id C3-M1/),
      );
    });

    it("rejects a fallback that is not an ancestor (it would route forward)", () => {
      expect(
        errorsAfter((ch) => {
          ch.graph.push(node("C4", ["C1"]));
          c3(ch).misconceptions[0].fallback = { kind: "concept", id: "C4" };
        }),
      ).toContainEqual(expect.stringMatching(/C3-M1.*fallback C4 is not a prerequisite ancestor of C3/));
    });

    it("rejects a misconception no item can detect", () => {
      expect(
        errorsAfter((ch) => c3(ch).misconceptions.push({ id: "C3-M4", mistake: "", remediation: "", fallback: { kind: "none" } })),
      ).toContainEqual(expect.stringMatching(/C3-M4.*no item/));
    });

    it("rejects fewer than 5 items", () => {
      expect(errorsAfter((ch) => c3(ch).items.pop())).toContainEqual(expect.stringMatching(/C3.*4 items.*at least 5/));
    });
  });

  describe("items", () => {
    it("rejects an item id not prefixed by its concept", () => {
      expect(errorsAfter((ch) => (c3(ch).items[0].id = "C2-Q1"))).toContainEqual(expect.stringMatching(/C2-Q1.*must start with C3-/));
    });

    it("rejects duplicate item ids", () => {
      expect(errorsAfter((ch) => (c3(ch).items[1].id = "C3-Q1"))).toContainEqual(expect.stringMatching(/duplicate item id C3-Q1/));
    });

    it("requires exactly four options, A to D", () => {
      expect(errorsAfter((ch) => c3(ch).items[0].options.pop())).toContainEqual(expect.stringMatching(/C3-Q1: needs 4 options \(A to D\), has 3/));
    });

    it("requires exactly one correct option", () => {
      expect(errorsAfter((ch) => (c3(ch).items[0].options[1].correct = true))).toContainEqual(
        expect.stringMatching(/C3-Q1.*exactly one correct option/),
      );
    });

    it("rejects an untagged wrong option", () => {
      expect(errorsAfter((ch) => delete c3(ch).items[0].options[1].misconceptionId)).toContainEqual(
        expect.stringMatching(/C3-Q1 option B.*no misconception/),
      );
    });

    it("rejects a wrong option tagged with another concept's misconception", () => {
      expect(errorsAfter((ch) => (c3(ch).items[0].options[1].misconceptionId = "C2-M1"))).toContainEqual(
        expect.stringMatching(/C3-Q1 option B.*C2-M1 is not a misconception of C3/),
      );
    });

    it("rejects a correct option that carries a misconception", () => {
      expect(errorsAfter((ch) => (c3(ch).items[0].options[0].misconceptionId = "C3-M1"))).toContainEqual(
        expect.stringMatching(/C3-Q1 option A.*correct option cannot carry a misconception/),
      );
    });

    it("rejects duplicate option keys", () => {
      expect(errorsAfter((ch) => (c3(ch).items[0].options[1].key = "A"))).toContainEqual(
        expect.stringMatching(/C3-Q1.*duplicate option key A/),
      );
    });
  });

  describe("text", () => {
    it("rejects a star with no partner, which the page eats as italics (π* orbitals)", () => {
      const errors = errorsAfter((ch) => {
        c3(ch).hook.reveal = "Two electrons sit in the π* orbitals.";
        c3(ch).items[0].solution!.steps[0] = "**Bold**, *italic*, $\\pi^*$ and `a * b` are fine.";
      });
      expect(errors).toEqual([expect.stringMatching(/C3 hook\.reveal: a single \*/)]);
    });

    it("rejects control characters, which a mangled escape leaves behind (\\t in \\times becomes a tab)", () => {
      const errors = errorsAfter((ch) => {
        c3(ch).hook.reveal = "$2 \times 3$";
        c3(ch).items[0].solution!.steps[0] = "\frac{1}{2}";
      });
      expect(errors).toContainEqual(expect.stringMatching(/C3 hook\.reveal: control character U\+0009/));
      expect(errors).toContainEqual(expect.stringMatching(/C3 items\.0\.solution\.steps\.0: control character U\+000C/));
    });

    it("rejects a matrix row break written with one backslash, which KaTeX draws as a space (\\\\ mangled to \\)", () => {
      const errors = errorsAfter((ch) => {
        c3(ch).hook.reveal = String.raw`$\begin{vmatrix} 1 & 2 \ 3 & 4 \end{vmatrix}$`;
      });
      expect(errors).toContainEqual(expect.stringMatching(/C3 hook\.reveal: vmatrix row break needs \\\\, not \\/));
    });

    it("accepts a matrix whose rows are broken with \\\\", () => {
      const errors = errorsAfter((ch) => {
        c3(ch).hook.reveal = String.raw`$\begin{vmatrix} 1 & 2 \\ 3 & 4 \end{vmatrix} = -2$, and $a\ b$ is a space`;
      });
      expect(errors).toEqual([]);
    });

    it("rejects an array row break written with one backslash, like a matrix one", () => {
      const errors = errorsAfter((ch) => {
        c3(ch).hook.reveal = String.raw`$$\begin{array}{c|c} x & f \ \hline 1 & 1 \ 2 & 5 \end{array}$$`;
      });
      expect(errors).toContainEqual(expect.stringMatching(/C3 hook\.reveal: array row break needs \\\\, not \\/));
    });

    it("accepts an array whose rows are broken with \\\\", () => {
      const errors = errorsAfter((ch) => {
        c3(ch).hook.reveal = String.raw`$$\begin{array}{c|c} x & f \\ \hline 1 & 1 \\ 2 & 5 \end{array}$$`;
      });
      expect(errors).toEqual([]);
    });

    it("rejects maths KaTeX cannot parse, inline or display, which renders as red source", () => {
      const errors = errorsAfter((ch) => {
        c3(ch).hook.reveal = String.raw`So $\frac{1}{2$ is half.`;
        c3(ch).hook.prompt = String.raw`$$x \hline y$$`;
      });
      expect(errors).toContainEqual(expect.stringMatching(/C3 hook\.reveal: maths does not parse: KaTeX parse error/));
      expect(errors).toContainEqual(expect.stringMatching(/C3 hook\.prompt: maths does not parse: KaTeX parse error/));
    });

    describe("code (computer science lessons)", () => {
      const fence = "`".repeat(3);

      it("accepts inline code anywhere and a code block where text has paragraphs", () => {
        const errors = errorsAfter((ch) => {
          c3(ch).hook.prompt = `What does this print?\n${fence}cpp\nint a = 5;\ncout << a * 2;\n${fence}`;
          c3(ch).items[0].stem = `After this, what is in A?\n${fence}asm\nMVI A, 05H\nHLT\n${fence}`;
          c3(ch).explanation.worked.steps[0] = "Load the count with `MVI C, 04H`.";
        });
        expect(errors).toEqual([]);
      });

      it("rejects a backslash before a backtick, which String.raw keeps (write such text with content/rawText.ts's t)", () => {
        const errors = errorsAfter((ch) => (c3(ch).hook.reveal = String.raw`Use \`cout\` to print.`));
        expect(errors).toContainEqual(expect.stringMatching(/C3 hook\.reveal: a backslash before a backtick/));
      });

      it("rejects a code block in text shown on one line (a step, an option, a point)", () => {
        const errors = errorsAfter((ch) => {
          c3(ch).explanation.worked.steps[0] = `Run:\n${fence}asm\nHLT\n${fence}`;
          c3(ch).items[0].options[0].text = `${fence}html\n<br>\n${fence}`;
        });
        expect(errors).toContainEqual(expect.stringMatching(/C3 explanation\.worked\.steps\.0: a code block cannot go here/));
        expect(errors).toContainEqual(expect.stringMatching(/C3 items\.0\.options\.0\.text: a code block cannot go here/));
      });

      it("names a code block's language as cpp, html or asm", () => {
        const errors = errorsAfter((ch) => (c3(ch).hook.prompt = `See:\n${fence}python\nprint(1)\n${fence}`));
        expect(errors).toContainEqual(expect.stringMatching(/C3 hook\.prompt: code block language "python" is not cpp, html or asm/));
      });
    });

    it("parses chemical notation written with mhchem (ce and pu commands)", () => {
      const errors = errorsAfter((ch) => {
        c3(ch).hook.reveal = String.raw`So $\ce{2H2 + O2 -> 2H2O}$ and $\ce{N2 + 3H2 <=> 2NH3}$ with $\pu{8.314 J K-1 mol-1}$.`;
      });
      expect(errors.filter((e) => e.includes("hook.reveal"))).toEqual([]);
    });

    it("allows newlines, which separate slide sections", () => {
      const errors = errorsAfter((ch) => {
        c3(ch).status = "approved"; // a draft must use points (item 20); older concepts keep text
        c3(ch).explanation.formal = "One.\n\nTwo.";
      });
      expect(errors).toEqual([]);
    });
  });

  describe("solutions (AUTHORING.md 9)", () => {
    it("requires a solution on every item", () => {
      expect(errorsAfter((ch) => Reflect.deleteProperty(c3(ch).items[0], "solution"))).toContainEqual(expect.stringMatching(/C3-Q1.*needs a step-by-step solution/));
    });

    it("requires at least two non-empty steps", () => {
      expect(errorsAfter((ch) => (c3(ch).items[0].solution = { steps: ["all at once"] }))).toContainEqual(
        expect.stringMatching(/C3-Q1.*solution needs at least 2 steps/),
      );
      expect(errorsAfter((ch) => (c3(ch).items[0].solution = { steps: ["one", " "] }))).toContainEqual(
        expect.stringMatching(/C3-Q1.*solution step 2 is empty/),
      );
    });
  });

  describe("figures (AUTHORING.md 10–13)", () => {
    it("accepts a visual concept with its figures", () => {
      expect(errorsAfter(makeVisual)).toEqual([]);
    });

    it("requires a figure on the idea slide and the worked example of a visual concept", () => {
      const errors = errorsAfter((ch) => {
        makeVisual(ch);
        delete c3(ch).explanation.figure;
        delete c3(ch).explanation.worked.figure;
      });
      expect(errors).toContainEqual(expect.stringMatching(/C3.*visual concept needs a figure on the idea slide/));
      expect(errors).toContainEqual(expect.stringMatching(/C3.*visual concept needs a figure on the worked example/));
    });

    it("requires a figure in the solution of a point or locus item in a visual concept", () => {
      expect(
        errorsAfter((ch) => {
          makeVisual(ch);
          c3(ch).items[0].verify = { kind: "locus", inputs: {} };
        }),
      ).toContainEqual(expect.stringMatching(/C3-Q1.*locus item in a visual concept needs a figure in its solution/));
    });

    it("rejects a figure without alt text", () => {
      expect(errorsAfter((ch) => (c3(ch).explanation.figure = figure({ alt: " " })))).toContainEqual(
        expect.stringMatching(/C3 idea figure.*needs alt text/),
      );
    });

    it("rejects an empty or inverted view", () => {
      expect(errorsAfter((ch) => (c3(ch).explanation.figure = figure({ view: { x: [2, -2], y: [-2, 2] } })))).toContainEqual(
        expect.stringMatching(/C3 idea figure.*view/),
      );
    });

    it("rejects a step beyond the worked example's steps", () => {
      expect(
        errorsAfter((ch) => {
          makeVisual(ch);
          c3(ch).explanation.worked.figure!.elements[0].step = 3;
        }),
      ).toContainEqual(expect.stringMatching(/C3 worked figure element 1.*step 3.*1 to 2/));
    });

    it("rejects a step beyond the solution's steps", () => {
      expect(
        errorsAfter((ch) => (c3(ch).items[0].solution!.figure = figure({ elements: [{ kind: "point", at: [0, 0], step: 5 }] }))),
      ).toContainEqual(expect.stringMatching(/C3-Q1 solution figure element 1.*step 5.*1 to 2/));
    });

    it("checks a question's own figure, which is shown whole (no steps)", () => {
      expect(errorsAfter((ch) => (c3(ch).items[0].figure = figure()))).toEqual([]);
      expect(errorsAfter((ch) => (c3(ch).items[0].figure = figure({ alt: "" })))).toContainEqual(
        expect.stringMatching(/C3-Q1 figure.*needs alt text/),
      );
      expect(errorsAfter((ch) => (c3(ch).items[0].figure = figure({ elements: [{ kind: "point", at: [0, 0], step: 1 }] })))).toContainEqual(
        expect.stringMatching(/C3-Q1 figure element 1.*a question's figure is shown whole, so its elements have no step/),
      );
    });

    it("rejects a non-positive radius and non-finite coordinates", () => {
      const errors = errorsAfter(
        (ch) =>
          (c3(ch).explanation.figure = figure({
            elements: [
              { kind: "circle", centre: [0, 0], r: 0 },
              { kind: "point", at: [Number.NaN, 0] },
            ],
          })),
      );
      expect(errors).toContainEqual(expect.stringMatching(/C3 idea figure element 1.*radius/));
      expect(errors).toContainEqual(expect.stringMatching(/C3 idea figure element 2.*finite/));
    });

    it("rejects a non-positive ellipse or hyperbola size", () => {
      const errors = errorsAfter(
        (ch) =>
          (c3(ch).explanation.figure = figure({
            elements: [
              { kind: "ellipse", centre: [0, 0], rx: 3, ry: 0 },
              { kind: "hyperbola", centre: [0, 0], a: -1, b: 2, axis: "x", branch: 1 },
              { kind: "ellipse", centre: [0, 0], rx: 5, ry: 4 },
              { kind: "hyperbola", centre: [0, 0], a: 3, b: Number.POSITIVE_INFINITY, axis: "y", branch: -1 },
            ],
          })),
      );
      expect(errors).toContainEqual(expect.stringMatching(/C3 idea figure element 1.*positive/));
      expect(errors).toContainEqual(expect.stringMatching(/C3 idea figure element 2.*positive/));
      expect(errors).not.toContainEqual(expect.stringMatching(/C3 idea figure element 3/));
      expect(errors).toContainEqual(expect.stringMatching(/C3 idea figure element 4.*finite/));
    });

    it("rejects a curve with fewer than two points or a non-finite one", () => {
      const errors = errorsAfter(
        (ch) =>
          (c3(ch).explanation.figure = figure({
            elements: [
              { kind: "curve", points: [[0, 0]] },
              { kind: "curve", points: [[0, 0], [1, Number.NaN]] },
              { kind: "curve", points: [[0, 0], [1, 1], [2, 4]] },
            ],
          })),
      );
      expect(errors).toContainEqual(expect.stringMatching(/C3 idea figure element 1.*at least two points/));
      expect(errors).toContainEqual(expect.stringMatching(/C3 idea figure element 2.*finite/));
      expect(errors).not.toContainEqual(expect.stringMatching(/C3 idea figure element 3/));
    });

    it("rejects a right-angle mark off the plane, and tick marks other than 1 to 3", () => {
      const errors = errorsAfter(
        (ch) =>
          (c3(ch).explanation.figure = figure({
            elements: [
              { kind: "rightAngle", at: [0, Number.NaN], from: 0 },
              { kind: "segment", from: [0, 0], to: [1, 0], ticks: 4 as 3 },
              { kind: "rightAngle", at: [0, 0], from: 90 },
              { kind: "segment", from: [0, 0], to: [1, 0], ticks: 2 },
            ],
          })),
      );
      expect(errors).toContainEqual(expect.stringMatching(/C3 idea figure element 1.*finite/));
      expect(errors).toContainEqual(expect.stringMatching(/C3 idea figure element 2.*1, 2 or 3 tick marks/));
      expect(errors).not.toContainEqual(expect.stringMatching(/C3 idea figure element [34]/));
    });

    it("needs a chart's steps positive, and keeps round shapes out of a chart (its scales differ)", () => {
      const errors = errorsAfter(
        (ch) =>
          (c3(ch).explanation.figure = figure({
            axes: "xy",
            chart: { x: 0, y: 5 },
            elements: [
              { kind: "circle", centre: [0, 0], r: 1 },
              { kind: "segment", from: [0, 0], to: [1, 1] },
            ],
          })),
      );
      expect(errors).toContainEqual(expect.stringMatching(/C3 idea figure.*chart steps must be positive/));
      expect(errors).toContainEqual(expect.stringMatching(/C3 idea figure element 1.*round shapes don't belong in a chart/));
      expect(errors).not.toContainEqual(expect.stringMatching(/C3 idea figure element 2/));
    });

    it("rejects LaTeX in a label (labels are plain text)", () => {
      expect(
        errorsAfter((ch) => (c3(ch).explanation.figure = figure({ elements: [{ kind: "point", at: [0, 0], label: "$z$" }] }))),
      ).toContainEqual(expect.stringMatching(/C3 idea figure element 1.*plain text/));
    });

    it("rejects an underscore in a physics figure label (labels are plain Unicode: Bₕ, not B_H)", () => {
      const errors = errorsAfter((ch) => {
        ch.subject = "physics";
        c3(ch).explanation.figure = figure({ elements: [{ kind: "point", at: [0, 0], label: "B_H" }] });
      });
      expect(errors).toContainEqual(expect.stringMatching(/C3 idea figure element 1.*underscore/));
    });

    it("rejects an underscore in a biology figure label too", () => {
      const errors = errorsAfter((ch) => {
        ch.subject = "biology";
        c3(ch).explanation.figure = figure({ elements: [{ kind: "point", at: [0, 0], label: "CO_2" }] });
      });
      expect(errors).toContainEqual(expect.stringMatching(/C3 idea figure element 1.*underscore/));
    });

    it("rejects an underscore in a chemistry figure label too", () => {
      const errors = errorsAfter((ch) => {
        ch.subject = "chemistry";
        c3(ch).explanation.figure = figure({ elements: [{ kind: "point", at: [0, 0], label: "H_2O" }] });
      });
      expect(errors).toContainEqual(expect.stringMatching(/C3 idea figure element 1.*underscore/));
    });

    it("leaves underscores in maths labels alone, for now", () => {
      const errors = errorsAfter((ch) => (c3(ch).explanation.figure = figure({ elements: [{ kind: "point", at: [0, 0], label: "b_xy" }] })));
      expect(errors).not.toContainEqual(expect.stringMatching(/underscore/));
    });

    it("rejects a line through two equal points and an empty region", () => {
      const errors = errorsAfter(
        (ch) =>
          (c3(ch).explanation.figure = figure({
            elements: [
              { kind: "line", through: [[1, 1], [1, 1]] },
              { kind: "region", within: [] },
            ],
          })),
      );
      expect(errors).toContainEqual(expect.stringMatching(/C3 idea figure element 1.*two different points/));
      expect(errors).toContainEqual(expect.stringMatching(/C3 idea figure element 2.*at least one shape/));
    });

    it("rejects a turn with no arm or no turn", () => {
      const errors = errorsAfter(
        (ch) =>
          (c3(ch).explanation.figure = figure({
            elements: [
              { kind: "turn", r: 0, to: 30 },
              { kind: "turn", r: 2, from: 45, to: 45 },
              { kind: "turn", centre: [1, 0], r: 2, from: 10, to: -820 },
            ],
          })),
      );
      expect(errors).toContainEqual(expect.stringMatching(/C3 idea figure element 1.*positive/));
      expect(errors).toContainEqual(expect.stringMatching(/C3 idea figure element 2.*turn/));
      expect(errors).not.toContainEqual(expect.stringMatching(/C3 idea figure element 3/));
    });

    describe("boxes, areas and pictures (text subjects)", () => {
      const idea = (f: Figure) => errorsAfter((ch) => (c3(ch).explanation.figure = f));
      // view 10 wide: 40px a unit; a label is 8.5px a character.
      const plain = (elements: Figure["elements"], extra: Partial<Figure> = {}) =>
        figure({ axes: "none", view: { x: [0, 10], y: [0, 6] }, elements, ...extra });
      const credit = { text: "Balbharati Std XII Biology, Fig. 8.18", from: "textbook" as const };

      it("accepts a box whose label fits, an area and a credited picture", () => {
        expect(
          idea(
            plain(
              [
                { kind: "image", src: "/figures/respiration-circulation/heart-dorsal.webp", at: [0, 6], w: 10, h: 6 },
                { kind: "box", at: [5, 3], w: 4, h: 1, label: "Light reaction" },
                { kind: "area", points: [[1, 1], [3, 1], [2, 2]], label: "Tier" },
              ],
              { credit },
            ),
          ),
        ).toEqual([]);
      });

      it("rejects a box too small for its label, or with no size", () => {
        const errors = idea(
          plain([
            { kind: "box", at: [5, 3], w: 2, h: 1, label: "Light reaction" },
            { kind: "box", at: [5, 3], w: 0, h: 1 },
          ]),
        );
        expect(errors).toContainEqual(expect.stringMatching(/C3 idea figure element 1 \(box\).*label.*wider than the box/));
        expect(errors).toContainEqual(expect.stringMatching(/C3 idea figure element 2 \(box\).*positive/));
      });

      it("accepts an atom, and rejects one with no size", () => {
        expect(idea(plain([{ kind: "atom", at: [5, 3], r: 0.4, label: "N" }]))).toEqual([]);
        expect(idea(plain([{ kind: "atom", at: [5, 3], r: 0, label: "N" }]))).toContainEqual(
          expect.stringMatching(/C3 idea figure element 1 \(atom\).*positive/),
        );
      });

      it("rejects an area of fewer than three points", () => {
        expect(idea(plain([{ kind: "area", points: [[1, 1], [2, 2]] }]))).toContainEqual(
          expect.stringMatching(/C3 idea figure element 1 \(area\).*three points/),
        );
      });

      it("requires a picture to have a credit, and to be a .webp, .png or .svg under /figures/", () => {
        const errors = idea(
          plain([
            { kind: "image", src: "/figures/a/heart.webp", at: [0, 6], w: 10, h: 6 },
            { kind: "image", src: "https://example.com/heart.jpg", at: [0, 6], w: 10, h: 6 },
          ]),
        );
        expect(errors).toContainEqual(expect.stringMatching(/C3 idea figure: a figure with a picture needs a credit/));
        expect(errors).toContainEqual(expect.stringMatching(/C3 idea figure element 2 \(image\).*\/figures\//));
        expect(errors).not.toContainEqual(expect.stringMatching(/C3 idea figure element 1/));
      });

      it("rejects an empty credit", () => {
        expect(
          idea(plain([{ kind: "image", src: "/figures/a/heart.webp", at: [0, 6], w: 10, h: 6 }], { credit: { text: " ", from: "textbook" } })),
        ).toContainEqual(expect.stringMatching(/C3 idea figure: .*credit/));
      });
    });
  });

  describe("points (AUTHORING.md 20)", () => {
    const points = (n: number, words = 5) => Array.from({ length: n }, (_, i) => `${"word ".repeat(words - 1)}point${i + 1}.`);

    it("accepts an idea slide and a formal section written as points", () => {
      const errors = errorsAfter((ch) => {
        makeVisual(ch);
        c3(ch).explanation.intuition = points(3);
        c3(ch).explanation.figure = figure({ elements: [{ kind: "point", at: [2, 0] }, { kind: "point", at: [1, 1], step: 3 }] });
        c3(ch).explanation.formal = [{ title: "A rule", points: points(2), figure: figure({ elements: [{ kind: "point", at: [2, 0] }, { kind: "point", at: [0, 0], step: 2 }] }) }];
      });
      expect(errors).toEqual([]);
    });

    it("allows at most 6 points, each one non-empty sentence of at most 25 words outside its maths", () => {
      const errors = errorsAfter((ch) => {
        c3(ch).explanation.intuition = [...points(6), "Seven."];
        c3(ch).explanation.formal = [{ title: "Long", points: [points(1, 26)[0], "  ", `Short with maths $${"x + ".repeat(30)}y$ here.`] }];
      });
      expect(errors).toContainEqual(expect.stringMatching(/C3 idea: at most 6 points, has 7/));
      expect(errors).toContainEqual(expect.stringMatching(/C3 formal section 1 point 1: at most 25 words/));
      expect(errors).toContainEqual(expect.stringMatching(/C3 formal section 1 point 2: empty/));
      expect(errors).not.toContainEqual(expect.stringMatching(/point 3/));
    });

    it("keeps points to inline text: no display maths or line breaks", () => {
      const errors = errorsAfter((ch) => (c3(ch).explanation.intuition = ["One $$x$$ two.", "Line\nbreak."]));
      expect(errors).toContainEqual(expect.stringMatching(/C3 idea point 1: inline only/));
      expect(errors).toContainEqual(expect.stringMatching(/C3 idea point 2: inline only/));
    });

    it("requires a draft concept's idea slide and formal sections to be points", () => {
      const errors = errorsAfter((ch) => {
        c3(ch).explanation.intuition = "A paragraph.";
        c3(ch).explanation.formal = [{ body: "**Rule.** A paragraph." }];
      });
      expect(errors).toContainEqual(expect.stringMatching(/C3: a new concept writes its idea slide as points/));
      expect(errors).toContainEqual(expect.stringMatching(/C3 formal section 1: a new concept writes it as points/));
    });

    it("leaves an approved concept's paragraphs alone (backfill is separate)", () => {
      const errors = errorsAfter((ch) => {
        c3(ch).status = "approved";
        c3(ch).explanation.intuition = "A paragraph.";
        c3(ch).explanation.formal = "Plain text.";
      });
      expect(errors).toEqual([]);
    });

    it("needs a short title on a formal section in points", () => {
      const errors = errorsAfter((ch) => (c3(ch).explanation.formal = [{ title: "A title that runs to far too many words", points: points(1) }]));
      expect(errors).toContainEqual(expect.stringMatching(/C3 formal section 1: title of 1 to 6 words/));
    });

    it("keeps a points slide's figure steps within its points", () => {
      const errors = errorsAfter((ch) => {
        c3(ch).explanation.intuition = points(2);
        c3(ch).explanation.figure = figure({ elements: [{ kind: "point", at: [1, 1], step: 3 }] });
      });
      expect(errors).toContainEqual(expect.stringMatching(/C3 idea figure element 1.*step 3 is outside 1 to 2/));
    });

    it("shows something in a stepped figure from the first step", () => {
      const errors = errorsAfter((ch) => {
        c3(ch).explanation.intuition = points(2);
        c3(ch).explanation.figure = figure({ elements: [{ kind: "point", at: [1, 1], step: 2 }] });
      });
      expect(errors).toContainEqual(expect.stringMatching(/C3 idea figure: nothing is drawn at step 1/));
    });
  });

  describe("formal sections (AUTHORING.md 17)", () => {
    const sections = (ch: Chapter) => c3(ch).explanation.formal as Exclude<Concept["explanation"]["formal"], string>;

    it("requires a draft visual concept to write its formal explanation as sections", () => {
      const errors = errorsAfter((ch) => {
        makeVisual(ch);
        c3(ch).explanation.formal = "**Rule.** One.";
      });
      expect(errors).toContainEqual(expect.stringMatching(/C3.*formal explanation as sections/));
    });

    it("leaves an approved concept's formal text alone (backfill is separate)", () => {
      const errors = errorsAfter((ch) => {
        makeVisual(ch);
        c3(ch).status = "approved";
        c3(ch).explanation.formal = "Plain text.";
      });
      expect(errors).toEqual([]);
    });

    it("requires a bold lead-in on every section, which titles its slide", () => {
      expect(errorsAfter((ch) => (c3(ch).explanation.formal = [{ body: "No title here." }]))).toContainEqual(
        expect.stringMatching(/C3 formal section 1.*bold lead-in/),
      );
    });

    it("requires a figure on every section of a visual concept", () => {
      const errors = errorsAfter((ch) => {
        makeVisual(ch);
        sections(ch).push({ body: "**Bare.** No figure." });
      });
      expect(errors).toContainEqual(expect.stringMatching(/C3 formal section 2.*needs a figure/));
    });

    it("checks the figures on formal sections", () => {
      const errors = errorsAfter((ch) => {
        makeVisual(ch);
        sections(ch)[0].figure = figure({ alt: "" });
      });
      expect(errors).toContainEqual(expect.stringMatching(/C3 formal section 1 figure.*alt text/));
    });
  });

});

describe("book markers (AUTHORING rule 31)", () => {
  const mark = (mh: string, ncert: string) => `⟦${mh}‖${ncert}⟧`;

  it("accepts markers in lesson text, solutions and remediation", () => {
    const errors = errorsAfter((ch) => {
      c3(ch).hook.reveal = `Brown, in ${mark("1881", "1831")}.`;
      c3(ch).explanation.formal = [{ title: "Examples", points: ["P.", mark("The cobra.", "")] }];
      c3(ch).explanation.worked.steps = [`In ${mark("1881", "1831")}.`];
      c3(ch).items[0].solution.steps[0] = `By ${mark("tonsils", "bone marrow")}.`;
      c3(ch).misconceptions[0].remediation = `It is ${mark("bursal tissue", "bone marrow")}.`;
    });
    expect(errors).toEqual([]);
  });

  it("rejects a marker in a question's stem or options, which every course answers alike", () => {
    const errors = errorsAfter((ch) => {
      c3(ch).items[0].stem = `When? ${mark("1881", "1831")}`;
      c3(ch).items[0].options[1].text = mark("1881", "1831");
    });
    expect(errors).toContainEqual(expect.stringMatching(/C3 items\.0\.stem: a book marker can't go here/));
    expect(errors).toContainEqual(expect.stringMatching(/C3 items\.0\.options\.1\.text: a book marker can't go here/));
  });

  it("rejects a marker in a figure label, where it would show raw", () => {
    const errors = errorsAfter((ch) => {
      makeVisual(ch);
      c3(ch).explanation.figure!.elements[0].label = mark("1881", "1831");
    });
    expect(errors).toContainEqual(expect.stringMatching(/C3 explanation\.figure\.elements\.0\.label: a book marker can't go here/));
  });

  it("rejects a broken marker, and one that leaves a field empty for a book", () => {
    const errors = errorsAfter((ch) => {
      c3(ch).hook.prompt = "⟦1881‖1831";
      c3(ch).hook.reveal = mark("Only MH.", "");
    });
    expect(errors).toContainEqual(expect.stringMatching(/C3 hook\.prompt: a broken book marker/));
    expect(errors).toContainEqual(expect.stringMatching(/C3 hook\.reveal: empty for NCERT's students \(only a list point may be\)/));
  });
});
