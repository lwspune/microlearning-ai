import { describe, expect, it } from "vitest";
import { t } from "./rawText";

describe("t, String.raw for lesson text with code in it", () => {
  it("keeps backslashes, as String.raw does, for TeX", () => {
    expect(t`$\frac{a}{b}$ and \n`).toBe(String.raw`$\frac{a}{b}$ and \n`);
  });

  it("turns an escaped backtick into a backtick, so text can hold inline code and fences", () => {
    expect(t`use \`cout\` here`).toBe("use `cout` here");
    expect(t`\`\`\`cpp
int a;
\`\`\``).toBe("```cpp\nint a;\n```");
  });

  it("fills in interpolations", () => {
    const n = 4;
    expect(t`MVI C, 0${n}H`).toBe("MVI C, 04H");
  });
});
