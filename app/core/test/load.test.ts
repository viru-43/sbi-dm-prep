// Tamper tests: real content is copied into memory and changed there. Nothing on disk is touched.
import { describe, expect, it } from "vitest";
import { CONTENT_MANIFEST_PATH, CONTENT_PATHS as P, ContentLoadError, loadContent, memorySource } from "../src/index.ts";
import { editJson, editText, type FileMap, manifestFor, readRealContent, sourceWithManifest } from "./helpers.ts";

const real = await readRealContent();

async function issuesOf(files: FileMap) {
  try {
    await loadContent(await sourceWithManifest(files));
  } catch (error) {
    expect(error).toBeInstanceOf(ContentLoadError);
    return (error as ContentLoadError).issues;
  }
  throw new Error("expected a ContentLoadError");
}

describe("loadContent", () => {
  it("loads the in-memory copy of the real content", async () => {
    const content = await loadContent(await sourceWithManifest(real));
    expect(content.pilotItems).toHaveLength(51);
  });

  it("fails before parsing when a file no longer matches content-manifest.json", async () => {
    const manifest = await manifestFor(real);
    const tampered = editText(real, P.learningNotes, (t) => t.replace("Lesson 1.1", "Lesson 1.1 "));
    const source = memorySource({ ...tampered, [CONTENT_MANIFEST_PATH]: JSON.stringify(manifest) });
    await expect(loadContent(source)).rejects.toThrow(/HASH_MISMATCH|SIZE_MISMATCH/);
  });

  it("fails when microtopics.csv does not have 391 rows", async () => {
    const files = editText(real, P.microtopics, (t) => t.slice(0, t.lastIndexOf("\r\n", t.length - 3) + 2));
    const issues = await issuesOf(files);
    expect(issues).toContainEqual({ code: "SCHEMA_ERROR", path: P.microtopics, message: "has 390 data rows, expected 391" });
  });

  it("fails, naming the item, when an item status is not one of the exact values", async () => {
    const files = editJson(real, P.pilotItems, (d) => (d.items[6].status = "DRAFT_FOR_REVIEW: pending"));
    const issues = await issuesOf(files);
    expect(issues).toEqual([expect.objectContaining({ code: "SCHEMA_ERROR", path: P.pilotItems })]);
    expect(issues[0]!.message).toMatch(/^IT-10007 status:/);
  });

  it("fails when an item has no status at all", async () => {
    const files = editJson(real, P.pilotItems, (d) => delete d.items[0].status);
    expect((await issuesOf(files))[0]!.message).toMatch(/^IT-10001 status:/);
  });

  it("fails when an item is missing, so there are not 51", async () => {
    const files = editJson(real, P.pilotItems, (d) => d.items.pop());
    const messages = (await issuesOf(files)).map((i) => i.message);
    expect(messages).toContain("has 50 items, expected 51");
  });

  it("fails when item_schema in mock_blueprints.json drifts from the Zod schema", async () => {
    const files = editJson(real, P.mockBlueprints, (d) => d.item_schema.properties.status.enum.push("PUBLISHED"));
    const issues = await issuesOf(files);
    expect(issues).toEqual([expect.objectContaining({ code: "CROSS_CHECK", path: P.mockBlueprints })]);
    expect(issues[0]!.message).toContain("status:");
  });

  it("fails when the frozen revision_rules.json is not the base the effective rules were built from", async () => {
    const files = editJson(real, P.frozenRevisionRules, (d) => (d.version = "changed"));
    const issues = await issuesOf(files);
    expect(issues).toEqual([expect.objectContaining({ code: "CROSS_CHECK", path: P.revisionRules })]);
  });

  it("fails when a practice set's items do not match the pilot manifest", async () => {
    const files = editJson(real, P.pilotItems, (d) => (d.items[0].practice_set_id = "PS-M09-U2"));
    const messages = (await issuesOf(files)).map((i) => i.message);
    expect(messages.some((m) => m.startsWith("PS-M09-U1 items in set_position order"))).toBe(true);
  });

  it("fails when an item's lesson_ref points at a lesson that does not exist", async () => {
    const files = editJson(real, P.pilotItems, (d) => (d.items[0].lesson_ref = "pilot_learning_notes.md Lesson 1.9"));
    const messages = (await issuesOf(files)).map((i) => i.message);
    expect(messages).toContain('IT-10001 lesson_ref "Lesson 1.9" does not match any lesson');
  });

  it("fails when a lesson heading moves away from where the pilot manifest puts it", async () => {
    const files = editText(real, P.learningNotes, (t) => t.replace("\n### Lesson 1.1 ·", "\n\n### Lesson 1.1 ·"));
    const messages = (await issuesOf(files)).map((i) => i.message);
    expect(messages).toContain("Lesson 1.1: pilot manifest puts it at line 271, but no lesson heading is there");
  });

  it("fails when a study rule in revision_rules_effective.json changes wording", async () => {
    const files = editJson(real, P.revisionRules, (d) => (d.mastery_model.states.MASTERED = ">= 0.80 eventually"));
    const issues = await issuesOf(files);
    expect(issues).toEqual([expect.objectContaining({ code: "SCHEMA_ERROR", path: P.revisionRules })]);
    expect(issues[0]!.message).toContain("mastery_model.states.MASTERED: unexpected wording");
  });

  it("collects problems from several files in one error", async () => {
    let files = editJson(real, P.pilotItems, (d) => (d.items[0].status = "LIVE"));
    files = editJson(files, P.pilotManifest, (d) => delete d.practice_sets);
    const paths = new Set((await issuesOf(files)).map((i) => i.path));
    expect(paths).toEqual(new Set([P.pilotItems, P.pilotManifest]));
  });
});
