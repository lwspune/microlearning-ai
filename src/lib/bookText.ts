/**
 * Lesson text that depends on the course's book (AUTHORING rule 31): where the MH Board book and NCERT
 * state a fact differently, a concept writes both with byBook, and the lesson shows MH Board and CET
 * students the MH Board book's version, NEET, CBSE, NDA and JEE students NCERT's. A student who came
 * from no course sees both, labelled. Pure and client-safe: no imports.
 */

/** The book a course follows. */
export type Book = "mh" | "ncert";

const OPEN = "⟦";
const SEP = "‖";
const CLOSE = "⟧";
const MARKER = /⟦([^⟦⟧‖]*)‖([^⟦⟧‖]*)⟧/g;
const ANY = /[⟦⟧‖]/;
/** A marker within one pair of round brackets: "(⟦1881‖1831⟧)" would label as "(1831 (NCERT; …))". */
const IN_BRACKETS = /\([^()]*⟦[^⟦⟧]*⟧[^()]*\)/;
const MATH_OR_CODE = /\$\$[\s\S]+?\$\$|\$[^$]+?\$|(`+)[\s\S]*?\1/g;

/** Both books' versions of one fact; either may be "" for a point only one book makes. */
export const byBook = (mh: string, ncert: string): string => `${OPEN}${mh}${SEP}${ncert}${CLOSE}`;

export const hasBookMarker = (s: string): boolean => ANY.test(s);

const labelled = (mh: string, ncert: string): string =>
  !mh ? `${ncert} (NCERT only)` : !ncert ? `${mh} (MH Board book only)` : `${ncert} (NCERT; MH Board book: ${mh})`;

/** The text for `book`'s students; with no book, both versions labelled. */
export function resolveBook(s: string, book?: Book): string {
  if (!s.includes(OPEN)) return s;
  return s.replace(MARKER, (_, mh: string, ncert: string) => (book === "mh" ? mh : book === "ncert" ? ncert : labelled(mh, ncert)));
}

/** resolveBook on every string in a value; a list item that only the other book has is dropped. */
export function resolveBookDeep<T>(value: T, book?: Book): T {
  // Most bodies have no marker: one native scan instead of rebuilding every object.
  if (!JSON.stringify(value)?.includes(OPEN)) return value;
  const walk = (v: unknown): unknown => {
    if (typeof v === "string") return resolveBook(v, book);
    if (Array.isArray(v)) return v.flatMap((x) => (typeof x === "string" && x !== "" && resolveBook(x, book) === "" ? [] : [walk(x)]));
    if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]));
    return v;
  };
  return walk(value) as T;
}

/** What is wrong with the book markers in one text field; [] = fine. */
export function bookMarkerProblems(s: string): string[] {
  if (!hasBookMarker(s)) return [];
  const errors: string[] = [];
  if (ANY.test(s.replace(MARKER, ""))) errors.push("a broken book marker (write it with byBook)");
  for (const [, mh, ncert] of s.matchAll(MARKER)) {
    if (!mh && !ncert) errors.push("a book marker with both versions empty");
    else if (mh === ncert) errors.push(`a book marker with the same text for both books ("${mh}")`);
  }
  if ([...s.matchAll(MATH_OR_CODE)].some((m) => ANY.test(m[0]))) errors.push("a book marker inside maths or code");
  if (IN_BRACKETS.test(s)) errors.push('a book marker inside brackets: the no-course text adds its own (write "…, in 1831", not "(1831)")');
  return errors;
}
