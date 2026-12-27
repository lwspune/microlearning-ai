/**
 * String.raw for lesson text that holds code: TeX backslashes stay, as with String.raw, and an escaped
 * backtick becomes a backtick, so a concept can write inline code (\`cout\`) and fenced blocks (\`\`\`cpp).
 * String.raw alone keeps the backslash, which the validator refuses.
 */
export const t = (strings: TemplateStringsArray, ...values: unknown[]): string =>
  String.raw({ raw: strings.raw.map((s) => s.replaceAll("\\`", "`")) }, ...values);
export { byBook } from "../lib/bookText.ts";
