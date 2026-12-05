import { type ContentIssue, throwIfIssues } from "./errors.ts";
import { CONTENT_PATHS } from "./paths.ts";
import { MICROTOPIC_ID_GLOBAL } from "./vocab.ts";

export const LESSON_BADGES = ["EXPLICIT", "IMPLIED", "SUPPORTING", "OPTIONAL · MANAGER SYLLABUS"] as const;
export type LessonBadge = (typeof LESSON_BADGES)[number];

export interface Lesson {
  /** "Bridge 0.3" or "Lesson 1.2", as written in the heading and in item lesson_ref. */
  readonly ref: string;
  readonly kind: "bridge" | "lesson";
  /** "0.3" or "1.2". */
  readonly id: string;
  readonly unit: number;
  /** Position within the unit, from 1. */
  readonly position: number;
  /** Position in the whole notes file (teaching order), from 0. */
  readonly order: number;
  /** The first microtopic ID in the heading. */
  readonly microtopicId: string;
  /** Every microtopic ID in the heading's first field (Bridge 0.3 has two). */
  readonly microtopicIds: readonly string[];
  /** The first classification badge in the heading. */
  readonly badge: LessonBadge;
  readonly badges: readonly LessonBadge[];
  readonly title: string;
  /** The remaining heading fields, such as "P1", "max L3", "banking context". */
  readonly tags: readonly string[];
  /** The heading text without the leading "### ". */
  readonly heading: string;
  /** 1-based line of the heading. */
  readonly headingLine: number;
  /** 1-based last line of the section, before the next heading of level 1 to 3. */
  readonly endLine: number;
  /** The section's markdown after the heading, trimmed of blank lines and a closing "---". */
  readonly bodyMarkdown: string;
}

export const LESSON_HEADING = /^### (Bridge|Lesson) (\d+)\.(\d+) · (.+)$/;
const LESSON_LIKE = /^### (Bridge|Lesson) \d/;
export const UNIT_HEADING = /^## Unit (\d+)\./;
const SECTION_HEADING = /^(#{1,3}) /;
const FENCE_OPEN = /^ {0,3}(`{3,}|~{3,})/;
const SEPARATOR = " · ";

export interface Heading {
  readonly line: number; // 1-based
  readonly level: number;
  readonly text: string;
}

export function findHeadings(lines: readonly string[], path: string, issues: ContentIssue[]): Heading[] {
  const headings: Heading[] = [];
  let fence: { char: string; length: number; line: number } | null = null;
  lines.forEach((text, index) => {
    const open = FENCE_OPEN.exec(text);
    if (fence) {
      const close = open?.[1];
      if (close && close[0] === fence.char && close.length >= fence.length && text.trim() === close) fence = null;
      return;
    }
    if (open?.[1]) {
      fence = { char: open[1][0]!, length: open[1].length, line: index + 1 };
      return;
    }
    const heading = SECTION_HEADING.exec(text);
    if (heading?.[1]) headings.push({ line: index + 1, level: heading[1].length, text });
  });
  const unclosed = fence as { line: number } | null;
  if (unclosed) issues.push({ code: "PARSE_ERROR", path, message: `code fence opened at line ${unclosed.line} is never closed` });
  return headings;
}

function trimBody(lines: string[]): string {
  const body = [...lines];
  const isBlank = (l: string | undefined) => l !== undefined && l.trim() === "";
  while (isBlank(body[0])) body.shift();
  for (;;) {
    const last = body.at(-1);
    if (last === undefined) break;
    if (last.trim() === "" || last.trim() === "---") body.pop();
    else break;
  }
  return body.join("\n");
}

interface ParsedHeading {
  microtopicIds: string[];
  badges: LessonBadge[];
  title: string;
  tags: string[];
}

/** Splits the heading after "### Lesson u.v · ". Badges are found by their backticks first, because one contains " · ". */
function parseHeadingFields(rest: string, line: number, path: string, issues: ContentIssue[]): ParsedHeading | null {
  const badges: LessonBadge[] = [];
  const tokens: string[] = [];
  const protectedText = rest.replace(/`([^`]+)`/g, (whole, token: string) => {
    if ((LESSON_BADGES as readonly string[]).includes(token)) badges.push(token as LessonBadge);
    else issues.push({ code: "PARSE_ERROR", path, message: `line ${line}: unknown badge \`${token}\`` });
    tokens.push(whole);
    return `\u0000${tokens.length - 1}\u0000`;
  });
  const restore = (s: string) => s.replace(/\u0000(\d+)\u0000/g, (_, i: string) => tokens[Number(i)] ?? "");
  const segments = protectedText.split(SEPARATOR).map((s) => s.trim());
  const [idField = "", title = "", ...others] = segments;

  const microtopicIds = idField.match(MICROTOPIC_ID_GLOBAL) ?? [];
  let ok = true;
  if (!/^S[1-4]\./.test(idField) || microtopicIds.length === 0) {
    issues.push({ code: "PARSE_ERROR", path, message: `line ${line}: heading does not start with a microtopic ID` });
    ok = false;
  }
  if (title === "" || title.includes("\u0000")) {
    issues.push({ code: "PARSE_ERROR", path, message: `line ${line}: heading has no title` });
    ok = false;
  }
  if (badges.length === 0) {
    issues.push({ code: "PARSE_ERROR", path, message: `line ${line}: heading has no classification badge` });
    ok = false;
  }
  if (!ok) return null;
  const tags = others.filter((s) => !/^\u0000\d+\u0000$/.test(s)).map(restore).filter((s) => s !== "");
  return { microtopicIds, badges, title, tags };
}

/**
 * Parses pilot_learning_notes.md into lessons in teaching (document) order. A lesson is a
 * level-3 heading "### Bridge 0.n · …" or "### Lesson u.v · …" outside a code fence. Other
 * headings starting "### Bridge <digit>" or "### Lesson <digit>" are errors, so a mistyped
 * heading is never dropped silently. "### Bridge self-check" is not a lesson.
 */
export function parseLessons(markdown: string, path: string = CONTENT_PATHS.learningNotes): Lesson[] {
  const lines = markdown.split(/\r?\n/);
  const issues: ContentIssue[] = [];
  const headings = findHeadings(lines, path, issues);

  const lessons: Lesson[] = [];
  // Every well-formed lesson heading, even one whose fields fail, so numbering is checked once.
  const numbered: { unit: number; position: number; line: number; ref: string }[] = [];
  let unit: number | null = null;
  headings.forEach((heading, index) => {
    if (heading.level === 2) {
      const unitMatch = UNIT_HEADING.exec(heading.text);
      unit = unitMatch ? Number(unitMatch[1]) : null;
      return;
    }
    if (heading.level !== 3 || !LESSON_LIKE.test(heading.text)) return;

    const match = LESSON_HEADING.exec(heading.text);
    if (!match) {
      issues.push({ code: "PARSE_ERROR", path, message: `line ${heading.line}: malformed lesson heading "${heading.text}"` });
      return;
    }
    const [, word, unitText, positionText, rest] = match as unknown as [string, "Bridge" | "Lesson", string, string, string];
    const kind = word === "Bridge" ? "bridge" : "lesson";
    const lessonUnit = Number(unitText);
    const position = Number(positionText);
    const ref = `${word} ${unitText}.${positionText}`;
    numbered.push({ unit: lessonUnit, position, line: heading.line, ref });

    if (kind === "bridge" && lessonUnit !== 0) {
      issues.push({ code: "PARSE_ERROR", path, message: `line ${heading.line}: ${ref} must be in unit 0` });
    }
    if (kind === "lesson" && lessonUnit === 0) {
      issues.push({ code: "PARSE_ERROR", path, message: `line ${heading.line}: ${ref} cannot be in unit 0 (use Bridge)` });
    }
    if (unit !== lessonUnit) {
      issues.push({
        code: "PARSE_ERROR",
        path,
        message: `line ${heading.line}: ${ref} is under ${unit === null ? "no unit heading" : `Unit ${unit}`}`,
      });
    }

    const fields = parseHeadingFields(rest, heading.line, path, issues);
    const next = headings.slice(index + 1).find((h) => h.level <= 3);
    const endLine = next ? next.line - 1 : lines.length;
    const bodyMarkdown = trimBody(lines.slice(heading.line, endLine));
    if (bodyMarkdown === "") issues.push({ code: "PARSE_ERROR", path, message: `line ${heading.line}: ${ref} has no body` });
    if (!fields) return;

    lessons.push({
      ref,
      kind,
      id: `${unitText}.${positionText}`,
      unit: lessonUnit,
      position,
      order: lessons.length,
      microtopicId: fields.microtopicIds[0]!,
      microtopicIds: fields.microtopicIds,
      badge: fields.badges[0]!,
      badges: fields.badges,
      title: fields.title,
      tags: fields.tags,
      heading: heading.text.slice(4),
      headingLine: heading.line,
      endLine,
      bodyMarkdown,
    });
  });

  // Within each unit, positions run 1..n in document order.
  const lastPosition = new Map<number, number>();
  for (const entry of numbered) {
    const expected = (lastPosition.get(entry.unit) ?? 0) + 1;
    if (entry.position !== expected) {
      issues.push({ code: "PARSE_ERROR", path, message: `line ${entry.line}: ${entry.ref} found where ${entry.unit}.${expected} was expected` });
    }
    lastPosition.set(entry.unit, entry.position);
  }

  throwIfIssues(issues);
  return lessons;
}
