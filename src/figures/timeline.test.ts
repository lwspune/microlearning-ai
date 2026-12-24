import { describe, expect, it } from "vitest";
import { validateFigure } from "@/content/validate";
import { WIDTH } from "./geometry";
import { timeline } from "./timeline";

describe("timeline", () => {
  const f = timeline("Mughal emperors, 1526 to 1707", [
    { name: "Babur", from: 1526, to: 1530 },
    { name: "Humayun", from: 1530, to: 1540, step: 1 },
    { name: "Sur dynasty", from: 1540, to: 1555, tone: "muted" },
    { name: "Humayun", from: 1555, to: 1556, step: 1 },
    { name: "Akbar", from: 1556, to: 1605 },
  ], { ticks: [1526, 1556, 1605] });

  const boxes = f.elements.filter((e) => e.kind === "box");
  const names = f.elements.filter((e) => e.kind === "label" && e.labelAt === "w");

  it("draws one bar per reign, to scale, and one row per name", () => {
    expect(boxes.map((b) => b.kind === "box" && b.w)).toEqual([4, 10, 15, 1, 49]);
    expect(names.map((n) => n.label)).toEqual(["Babur", "Humayun", "Sur dynasty", "Akbar"]);
    const humayun = boxes.filter((b) => b.step === 1);
    expect(humayun).toHaveLength(2);
    expect(humayun[0].kind === "box" && humayun[1].kind === "box" && humayun[0].at[1] === humayun[1].at[1]).toBe(true);
  });

  it("leaves room on the left for the longest name, and is valid", () => {
    const scale = WIDTH / (f.view.x[1] - f.view.x[0]);
    expect((1526 - f.view.x[0]) * scale).toBeGreaterThanOrEqual("Sur dynasty".length * 8.5);
    expect(validateFigure(f, "timeline")).toEqual([]);
  });

  it("shows a row's name with its first bar's step", () => {
    expect(names.find((n) => n.label === "Humayun")?.step).toBe(1);
    expect(f.elements.filter((e) => e.kind === "label" && e.labelAt === "s").map((e) => e.label)).toEqual(["1526", "1556", "1605"]);
  });
});
