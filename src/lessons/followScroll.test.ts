import { describe, expect, it } from "vitest";
import { followScroll } from "./followScroll";

// A 500 px tall stage, scrolled to the top unless a test says otherwise. 16 px of air round what it follows.
const view = { scrollTop: 0, height: 500 };

describe("followScroll", () => {
  it("stays put when the newest step already shows", () => {
    expect(followScroll({ view, newest: { top: 100, bottom: 200 } })).toBeNull();
  });

  it("scrolls down just far enough to show a step below the fold", () => {
    expect(followScroll({ view, newest: { top: 520, bottom: 600 } })).toBe(116);
  });

  it("scrolls back up to a step above the view", () => {
    expect(followScroll({ view: { scrollTop: 400, height: 500 }, newest: { top: 100, bottom: 200 } })).toBe(84);
  });

  it("brings the figure below into view too when both fit", () => {
    expect(followScroll({ view, newest: { top: 300, bottom: 380 }, figure: { top: 400, bottom: 700 } })).toBe(216);
  });

  it("follows the step alone when the figure cannot fit with it", () => {
    expect(followScroll({ view, newest: { top: 300, bottom: 380 }, figure: { top: 400, bottom: 900 } })).toBeNull();
  });

  it("ignores a figure beside or above the step", () => {
    expect(followScroll({ view, newest: { top: 300, bottom: 380 }, figure: { top: 20, bottom: 700 } })).toBeNull();
  });

  it("shows the start of a step taller than the view", () => {
    expect(followScroll({ view, newest: { top: 300, bottom: 1000 } })).toBe(284);
  });
});
