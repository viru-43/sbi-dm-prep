import { describe, expect, it } from "vitest";
import { ContentLoadError, parseOptionalBoxes, parseOptionalBoxHeader } from "../src/index.ts";

const header = (rest: string, scope = "Beyond syllabus") => `> **Optional · ${scope} · S1.A.1.16 · Iterators and generators**${rest}`;

describe("parseOptionalBoxHeader", () => {
  it("reads ENRICHMENT in backticks, as plain text, or left out", () => {
    expect(parseOptionalBoxHeader(header(" · `ENRICHMENT` · P4 · recognition only (max L2)"))).toEqual({
      scope: "beyond",
      microtopicId: "S1.A.1.16",
      title: "Iterators and generators",
      badge: "ENRICHMENT",
      badgeWritten: "code",
      tags: ["P4", "recognition only (max L2)"],
    });
    expect(parseOptionalBoxHeader(header(" · ENRICHMENT · P4"))).toMatchObject({ badge: "ENRICHMENT", badgeWritten: "plain", tags: ["P4"] });
    expect(parseOptionalBoxHeader(header(" · P4 · recognition only"))).toMatchObject({ badge: "ENRICHMENT", badgeWritten: "missing", tags: ["P4", "recognition only"] });
  });

  it("reads Manager-syllabus badges, including the one that contains the separator", () => {
    expect(parseOptionalBoxHeader(header(" · `MANAGER_ADJACENT` · P4", "Manager syllabus"))).toMatchObject({ scope: "manager", badge: "MANAGER_ADJACENT" });
    expect(parseOptionalBoxHeader(header(" · `OPTIONAL · MANAGER SYLLABUS` · P4 · recognition only", "Manager syllabus"))).toMatchObject({
      badge: "OPTIONAL · MANAGER SYLLABUS",
      tags: ["P4", "recognition only"],
    });
  });

  it("refuses badges that do not fit the box", () => {
    expect(parseOptionalBoxHeader(header(" · `ENRICHED` · P4"))).toEqual({ error: "unknown badge `ENRICHED`" });
    expect(parseOptionalBoxHeader(header(" · `MANAGER_ADJACENT` · P4"))).toEqual({ error: "a Beyond-syllabus box must be ENRICHMENT, not MANAGER_ADJACENT" });
    expect(parseOptionalBoxHeader(header(" · P4", "Manager syllabus"))).toMatchObject({ error: expect.stringContaining("needs a badge") });
    expect(parseOptionalBoxHeader(header(" · `ENRICHMENT` · ENRICHMENT"))).toMatchObject({ error: expect.stringContaining("two badges") });
    expect(parseOptionalBoxHeader("> **Optional · Elsewhere · S1.A.1.16 · T**")).toEqual({ error: "malformed optional box header" });
  });
});

describe("parseOptionalBoxes", () => {
  const notes = [
    "### Lesson 1.1 · S1.A.1.01 · Title · `EXPLICIT`", // 1
    "",
    "Text.",
    "",
    header(" · ENRICHMENT · P4"), // 5
    ">",
    "> Body of the box.", // 7
    "",
    "```markdown",
    header(" · nonsense inside a fence"), // 10
    "```",
  ].join("\n");

  it("finds boxes outside code fences, with the blockquote's line range", () => {
    expect(parseOptionalBoxes(notes, "n.md")).toEqual([expect.objectContaining({ microtopicId: "S1.A.1.16", line: 5, endLine: 7, badge: "ENRICHMENT" })]);
    expect(parseOptionalBoxes(notes.replaceAll("\n", "\r\n"), "n.md")).toHaveLength(1);
  });

  it("fails on a malformed header or a second box for the same microtopic, never dropping it", () => {
    expect(() => parseOptionalBoxes("> **Optional box: something**", "n.md")).toThrow(ContentLoadError);
    expect(() => parseOptionalBoxes("> **Optional box: something**", "n.md")).toThrow("line 1: malformed optional box header");
    expect(() => parseOptionalBoxes(`${notes}\n\n${header(" · P4")}`, "n.md")).toThrow("second optional box for S1.A.1.16");
  });
});
