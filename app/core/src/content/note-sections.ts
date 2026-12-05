import { type ContentIssue, throwIfIssues } from "./errors.ts";
import { findHeadings, LESSON_HEADING, UNIT_HEADING } from "./lessons.ts";
import { CONTENT_PATHS } from "./paths.ts";

/** A titled block of the notes that is not a lesson. */
export interface NoteSection {
  readonly title: string;
  readonly bodyMarkdown: string;
  /** 1-based lines of the heading and of the section's last line. */
  readonly headingLine: number;
  readonly endLine: number;
}

export interface UnitNotes {
  readonly unit: number;
  /** The heading text after "Unit N. ", e.g. "Large Language Model concepts, … (S2.A.1)". */
  readonly title: string;
  /** Text between the unit heading and its first level-3 heading. */
  readonly preamble: string;
  /** Level-3 sections before the unit's first lesson (objectives, the big picture). */
  readonly intro: readonly NoteSection[];
  /** Level-3 sections after the unit's last lesson (comparisons, misconceptions, summary). */
  readonly closing: readonly NoteSection[];
}

export interface ModuleNotes {
  /** The level-1 heading text. */
  readonly title: string;
  /** Text between the level-1 heading and the first level-2 heading. */
  readonly preamble: string;
  /** Level-2 sections before the first unit (how to use, module map), with their subsections. */
  readonly before: readonly NoteSection[];
  /** Level-2 sections after the last unit (final revision sheet, sources). */
  readonly after: readonly NoteSection[];
  readonly units: readonly UnitNotes[];
}

function trim(lines: readonly string[]): string {
  const body = [...lines];
  while (body.length > 0 && body[0]!.trim() === "") body.shift();
  while (body.length > 0 && (body.at(-1)!.trim() === "" || body.at(-1)!.trim() === "---")) body.pop();
  return body.join("\n");
}

/**
 * Splits pilot_learning_notes.md into the parts that are not lessons: module sections before
 * and after the units, and for each unit its preamble, opening sections and closing sections.
 * Headings inside code fences are ignored. A non-lesson section between two lessons of a unit
 * is an error, so no text can be dropped silently.
 */
export function parseNoteSections(markdown: string, path: string = CONTENT_PATHS.learningNotes): ModuleNotes {
  const lines = markdown.split(/\r?\n/);
  const issues: ContentIssue[] = [];
  const headings = findHeadings(lines, path, issues);

  const h1 = headings.find((h) => h.level === 1);
  if (!h1) issues.push({ code: "PARSE_ERROR", path, message: "has no level-1 heading" });
  const level2 = headings.filter((h) => h.level === 2);
  const endOf = (index: number, maxLevel: number) => {
    const next = headings.slice(index + 1).find((h) => h.level <= maxLevel);
    return next ? next.line - 1 : lines.length;
  };
  const body = (from: number, to: number) => trim(lines.slice(from, to));

  const before: NoteSection[] = [];
  const after: NoteSection[] = [];
  const units: UnitNotes[] = [];
  let seenUnit = false;

  for (const h2 of level2) {
    const index = headings.indexOf(h2);
    const end = endOf(index, 2);
    const unitMatch = UNIT_HEADING.exec(h2.text);
    if (!unitMatch) {
      const section = { title: h2.text.slice(3).trim(), bodyMarkdown: body(h2.line, end), headingLine: h2.line, endLine: end };
      (seenUnit ? after : before).push(section);
      continue;
    }
    if (after.length > 0) issues.push({ code: "PARSE_ERROR", path, message: `line ${h2.line}: unit after the closing module sections` });
    seenUnit = true;

    const inUnit = headings.filter((h) => h.line > h2.line && h.line <= end && h.level === 3);
    const firstChild = inUnit[0];
    const preamble = body(h2.line, firstChild ? firstChild.line - 1 : end);
    const lessonIndexes = inUnit.map((h, i) => (LESSON_HEADING.test(h.text) ? i : -1)).filter((i) => i >= 0);
    const firstLesson = lessonIndexes[0] ?? inUnit.length;
    const lastLesson = lessonIndexes.at(-1) ?? -1;

    const intro: NoteSection[] = [];
    const closing: NoteSection[] = [];
    inUnit.forEach((h3, i) => {
      if (LESSON_HEADING.test(h3.text)) return;
      const sectionEnd = endOf(headings.indexOf(h3), 3);
      const section = { title: h3.text.slice(4).trim(), bodyMarkdown: body(h3.line, sectionEnd), headingLine: h3.line, endLine: sectionEnd };
      if (i < firstLesson) intro.push(section);
      else if (i > lastLesson) closing.push(section);
      else issues.push({ code: "PARSE_ERROR", path, message: `line ${h3.line}: section "${section.title}" sits between two lessons` });
    });

    units.push({
      unit: Number(unitMatch[1]),
      title: h2.text.replace(/^## Unit \d+\.\s*/, "").trim(),
      preamble,
      intro,
      closing,
    });
  }

  if (units.length === 0) issues.push({ code: "PARSE_ERROR", path, message: "has no unit headings" });
  throwIfIssues(issues);

  const firstH2 = level2[0];
  return {
    title: h1!.text.slice(2).trim(),
    preamble: body(h1!.line, firstH2 ? firstH2.line - 1 : lines.length),
    before,
    after,
    units,
  };
}
