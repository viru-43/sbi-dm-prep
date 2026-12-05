import { describe, expect, it } from "vitest";
import { ContentLoadError, parseLessons } from "../src/index.ts";

const notes = [
  "# Module",
  "",
  "## Unit 0. Bridge",
  "",
  "### Bridge 0.1 · S1.C.1.01 · Learning from data · `EXPLICIT` · P1 · bridge preview (full lesson in M07)",
  "",
  "Bridge body.",
  "",
  "---",
  "",
  "### Bridge 0.2 · S1.C.4.03 with S1.C.1.11 · Training · `IMPLIED` · P2 (S1.C.4.03) and `SUPPORTING` · P3 (S1.C.1.11)",
  "",
  "Training body.",
  "",
  "### Bridge self-check (not scored)",
  "",
  "Not a lesson.",
  "",
  "## Unit 1. Concepts",
  "",
  "### Unit learning objectives",
  "",
  "### Lesson 1.1 · S2.A.1.04 · Model size · `EXPLICIT` · P1 · max L3",
  "",
  "Intro.",
  "",
  "```python",
  "# not a heading",
  "### Lesson 9.9 · not a heading either",
  "```",
  "",
  "> **Optional · Manager syllabus · S2.A.1.09 · Box** · `MANAGER_ADJACENT`",
  "",
  "#### A sub-heading stays in the body",
  "",
  "### Lesson 1.2 · S2.A.1.01 · LLM concepts · `OPTIONAL · MANAGER SYLLABUS` · P4 · banking context",
  "",
  "Last body.",
  "",
  "## Sources",
  "",
].join("\n");

function issuesOf(markdown: string) {
  try {
    parseLessons(markdown, "notes.md");
  } catch (error) {
    expect(error).toBeInstanceOf(ContentLoadError);
    return (error as ContentLoadError).issues.map((i) => i.message);
  }
  throw new Error("expected a ContentLoadError");
}

describe("parseLessons", () => {
  const lessons = parseLessons(notes, "notes.md");

  it("finds bridge and unit lessons in document order and skips other headings", () => {
    expect(lessons.map((l) => l.ref)).toEqual(["Bridge 0.1", "Bridge 0.2", "Lesson 1.1", "Lesson 1.2"]);
    expect(lessons.map((l) => l.order)).toEqual([0, 1, 2, 3]);
    expect(lessons.map((l) => [l.kind, l.unit, l.position, l.id])).toEqual([
      ["bridge", 0, 1, "0.1"],
      ["bridge", 0, 2, "0.2"],
      ["lesson", 1, 1, "1.1"],
      ["lesson", 1, 2, "1.2"],
    ]);
  });

  it("keeps the microtopic ID, badge, title and remaining tags", () => {
    expect(lessons[0]).toMatchObject({
      microtopicId: "S1.C.1.01",
      microtopicIds: ["S1.C.1.01"],
      badge: "EXPLICIT",
      badges: ["EXPLICIT"],
      title: "Learning from data",
      tags: ["P1", "bridge preview (full lesson in M07)"],
      headingLine: 5,
    });
  });

  it("keeps every ID and badge when a heading has two", () => {
    expect(lessons[1]).toMatchObject({
      microtopicId: "S1.C.4.03",
      microtopicIds: ["S1.C.4.03", "S1.C.1.11"],
      badge: "IMPLIED",
      badges: ["IMPLIED", "SUPPORTING"],
      tags: ["P2 (S1.C.4.03) and `SUPPORTING`", "P3 (S1.C.1.11)"],
    });
  });

  it("reads a badge that contains the field separator", () => {
    expect(lessons[3]).toMatchObject({
      badge: "OPTIONAL · MANAGER SYLLABUS",
      title: "LLM concepts",
      tags: ["P4", "banking context"],
    });
  });

  it("ends a body at the next level 1-3 heading, trimming blanks and a closing ---", () => {
    expect(lessons[0]!.bodyMarkdown).toBe("Bridge body.");
    expect(lessons[0]!.endLine).toBe(10);
    expect(lessons[1]!.bodyMarkdown).toBe("Training body.");
    expect(lessons[3]!.bodyMarkdown).toBe("Last body.");
  });

  it("ignores headings inside code fences and keeps level-4 headings and boxes in the body", () => {
    const body = lessons[2]!.bodyMarkdown;
    expect(body).toContain("### Lesson 9.9 · not a heading either");
    expect(body).toContain("S2.A.1.09");
    expect(body).toContain("#### A sub-heading stays in the body");
  });

  it("parses CRLF text the same way", () => {
    expect(parseLessons(notes.replaceAll("\n", "\r\n"), "notes.md")).toEqual(lessons);
  });

  it("rejects a malformed lesson heading instead of dropping it", () => {
    expect(issuesOf(notes.replace("### Lesson 1.2 · S2.A.1.01", "### Lesson 1.x · S2.A.1.01"))).toEqual([
      expect.stringContaining("malformed lesson heading"),
    ]);
    expect(issuesOf(notes.replace("### Lesson 1.2 · S2.A.1.01 ·", "### Lesson 1.2 S2.A.1.01 ·"))).toEqual([
      expect.stringContaining("malformed lesson heading"),
    ]);
  });

  it("rejects a heading without a microtopic ID, title or badge, or with an unknown badge", () => {
    expect(issuesOf(notes.replace("S2.A.1.04 · Model size", "Model size"))).toEqual(
      expect.arrayContaining([expect.stringContaining("does not start with a microtopic ID")]),
    );
    expect(issuesOf(notes.replace("· `EXPLICIT` · P1 · max L3", "· P1 · max L3"))).toEqual([
      expect.stringContaining("no classification badge"),
    ]);
    expect(issuesOf(notes.replace("`EXPLICIT` · P1 · max L3", "`CORE` · P1 · max L3"))).toEqual(
      expect.arrayContaining([expect.stringContaining("unknown badge `CORE`")]),
    );
  });

  it("rejects a lesson under the wrong unit, a gap in numbering and a bridge outside unit 0", () => {
    expect(issuesOf(notes.replace("### Lesson 1.1", "### Lesson 2.1"))).toEqual(
      expect.arrayContaining([expect.stringContaining("Lesson 2.1 is under Unit 1")]),
    );
    expect(issuesOf(notes.replace("### Lesson 1.2", "### Lesson 1.3"))).toEqual([
      expect.stringContaining("Lesson 1.3 found where 1.2 was expected"),
    ]);
    expect(issuesOf(notes.replace("### Lesson 1.1", "### Bridge 1.1"))).toEqual(
      expect.arrayContaining([expect.stringContaining("Bridge 1.1 must be in unit 0")]),
    );
  });

  it("rejects an unclosed code fence and an empty lesson body", () => {
    expect(issuesOf(notes.replace("### Lesson 9.9 · not a heading either\n```", "### Lesson 9.9"))).toEqual(
      expect.arrayContaining([expect.stringContaining("is never closed")]),
    );
    expect(issuesOf(notes.replace("\nLast body.\n", "\n"))).toEqual([expect.stringContaining("Lesson 1.2 has no body")]);
  });
});
