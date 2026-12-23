import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { RevealList } from "@/components/RevealList";
import { Tabs } from "@/components/Tabs";
import { linkCardShape } from "@/components/ui";
import { lightChapters } from "@/content/lightChapters";
import { type Course, courseSize, coursesIn, GROUPS, parseGroup, SUBJECTS } from "@/content/courses";
import type { GroupId } from "@/content/types";
import { rememberGroup } from "@/app/courses/actions";
import { rememberedGroupValue } from "@/server/courses";

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

function CourseCard({ course, index }: { course: Course; index: number }) {
  const size = courseSize(course, lightChapters);
  const soon = size.concepts === 0;
  const subjects = [...new Set(course.chapters.map((e) => lightChapters.find((c) => c.slug === e.chapter)!.subject))];
  return (
    <li className="reveal-item" style={{ "--i": index } as CSSProperties}>
      <Link
        href={`/courses/${course.slug}`}
        className={`${linkCardShape} spot group relative flex h-full flex-col overflow-hidden border-border bg-card p-6 hover:border-border-strong`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-6 -right-2 font-display text-8xl font-semibold tracking-tight text-accent-soft select-none"
        >
          {course.short.split(/[\s-]/)[0]}
        </span>
        <span className="relative font-display text-2xl font-semibold">{course.short}</span>
        <span className="relative mt-1 block max-w-[85%] text-muted">{course.tagline}</span>
        <span className="relative mt-auto flex items-center justify-between gap-3 pt-8 text-sm font-medium text-muted">
          {soon ? (
            <>
              <span>Chapters on the way</span>
              <span className="shrink-0 rounded-full bg-surface px-2.5 py-1 text-xs font-semibold">Coming soon</span>
            </>
          ) : (
            <>
              <span>{[...subjects.map((s) => SUBJECTS[s]), plural(size.chapters, "chapter"), plural(size.concepts, "concept")].join(" · ")}</span>
              <ArrowRightIcon className="h-5 w-5 shrink-0 text-accent transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
            </>
          )}
        </span>
      </Link>
    </li>
  );
}

function Picker({ initial }: { initial: GroupId }) {
  const panels = Object.fromEntries(
    GROUPS.map((g) => [
      g.id,
      <div key={g.id}>
        <p className="text-muted">{g.blurb}</p>
        <RevealList spotlight className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {coursesIn(g.id).map((c, i) => (
            <CourseCard key={c.slug} course={c} index={i} />
          ))}
        </RevealList>
      </div>,
    ]),
  );
  return <Tabs label="Where you are" tabs={GROUPS} initial={initial} panels={panels} remember={rememberGroup} />;
}

/** The course picker, opened on the group this browser chose before (K-12 by default). */
export async function CoursePicker() {
  return <Picker initial={parseGroup(await rememberedGroupValue()) ?? "school"} />;
}

/** Shown while the remembered group is read. */
export function CoursePickerFallback() {
  return <Picker initial="school" />;
}
