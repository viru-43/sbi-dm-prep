import { describe, expect, it } from "vitest";
import { ContentLoadError, parseNoteSections } from "../src/index.ts";
import { createFsSource, defaultRepoRoot } from "../node/index.ts";
import { loadContent } from "../src/index.ts";

const notes = [
  "# Module M09: Test notes",
  "",
  "Module preamble.",
  "",
  "## How to use these notes",
  "",
  "Read in order.",
  "",
  "### Labels",
  "",
  "Label legend.",
  "",
  "## Unit 0. Foundations bridge",
  "",
  "Unit 0 preamble.",
  "",
  "### Bridge 0.1 · S1.C.1.01 · Learning · `EXPLICIT` · P1",
  "",
  "Bridge body.",
  "",
  "### Bridge self-check (not scored)",
  "",
  "Check yourself.",
  "",
  "---",
  "",
  "## Unit 1. Concepts (S2.A.1)",
  "",
  "### Unit learning objectives",
  "",
  "Objectives.",
  "",
  "### The big picture",
  "",
  "```mermaid",
  "### not a heading",
  "flowchart LR",
  "```",
  "",
  "### Lesson 1.1 · S2.A.1.04 · Size · `EXPLICIT` · P1",
  "",
  "Lesson body.",
  "",
  "### Lesson 1.2 · S2.A.1.01 · Concepts · `IMPLIED` · P2",
  "",
  "Lesson body.",
  "",
  "### Unit 1 revision summary",
  "",
  "Summary.",
  "",
  "## Final revision sheet",
  "",
  "One page.",
  "",
  "## Sources",
  "",
  "Links.",
].join("\n");

describe("parseNoteSections", () => {
  const parsed = parseNoteSections(notes, "notes.md");

  it("reads the module title, preamble and the sections before and after the units", () => {
    expect(parsed.title).toBe("Module M09: Test notes");
    expect(parsed.preamble).toBe("Module preamble.");
    expect(parsed.before.map((s) => s.title)).toEqual(["How to use these notes"]);
    expect(parsed.before[0]!.bodyMarkdown).toBe("Read in order.\n\n### Labels\n\nLabel legend.");
    expect(parsed.after.map((s) => [s.title, s.bodyMarkdown])).toEqual([
      ["Final revision sheet", "One page."],
      ["Sources", "Links."],
    ]);
  });

  it("splits each unit into preamble, intro and closing sections, ignoring headings in fences", () => {
    expect(parsed.units.map((u) => [u.unit, u.title])).toEqual([
      [0, "Foundations bridge"],
      [1, "Concepts (S2.A.1)"],
    ]);
    const [u0, u1] = parsed.units;
    expect(u0!.preamble).toBe("Unit 0 preamble.");
    expect(u0!.intro).toEqual([]);
    expect(u0!.closing.map((s) => [s.title, s.bodyMarkdown])).toEqual([["Bridge self-check (not scored)", "Check yourself."]]);
    expect(u1!.preamble).toBe("");
    expect(u1!.intro.map((s) => s.title)).toEqual(["Unit learning objectives", "The big picture"]);
    expect(u1!.intro[1]!.bodyMarkdown).toContain("### not a heading");
    expect(u1!.closing.map((s) => s.title)).toEqual(["Unit 1 revision summary"]);
  });

  it("records 1-based heading and end lines", () => {
    const summary = parsed.units[1]!.closing[0]!;
    const lines = notes.split("\n");
    expect(lines[summary.headingLine - 1]).toBe("### Unit 1 revision summary");
    expect(lines[summary.endLine]).toBe("## Final revision sheet");
  });

  it("rejects a section between two lessons, so no text is dropped", () => {
    const bad = notes.replace("### Lesson 1.2", "### Aside\n\nText.\n\n### Lesson 1.2");
    expect(() => parseNoteSections(bad, "notes.md")).toThrow(ContentLoadError);
    expect(() => parseNoteSections(bad, "notes.md")).toThrow(/"Aside" sits between two lessons/);
  });

  it("rejects notes with no level-1 heading or no units", () => {
    expect(() => parseNoteSections(notes.replace("# Module M09: Test notes", "Plain"), "n.md")).toThrow(/no level-1 heading/);
    expect(() => parseNoteSections("# Title\n\n## Only\n\nText", "n.md")).toThrow(/no unit headings/);
  });

  it("rejects an unclosed fence", () => {
    expect(() => parseNoteSections(`${notes}\n\n\`\`\`\nopen`, "n.md")).toThrow(ContentLoadError);
  });
});

describe("note sections of the real pilot notes", () => {
  it("are loaded with the content and match the lesson units", async () => {
    const content = await loadContent(createFsSource(defaultRepoRoot));
    const n = content.modules.find((m) => m.pilot)!.noteSections;
    expect(n.title).toMatch(/^Module M09: Generative AI and LLM Fundamentals/);
    expect(n.before.map((s) => s.title)).toEqual(["How to use these notes", "Module map"]);
    expect(n.after.map((s) => s.title)).toEqual(["Module M09 final revision sheet (one page)", "Sources cited in this module"]);
    expect(n.units.map((u) => u.unit)).toEqual([0, 1, 2, 3, 4]);
    expect(n.units[0]!.closing.map((s) => s.title)).toEqual([
      "Bridge self-check (for your own understanding, not scored; nothing is skipped or locked by it)",
    ]);
    for (const unit of n.units.slice(1)) {
      expect(unit.intro.map((s) => s.title)).toEqual(["Unit learning objectives", "The big picture"]);
      expect(unit.intro[1]!.bodyMarkdown).toContain("```mermaid");
      expect(unit.closing.at(-1)!.title).toBe(`Unit ${unit.unit} revision summary`);
    }
  });
});
