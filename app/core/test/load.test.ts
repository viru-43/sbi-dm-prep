// Tamper tests: real content is copied into memory and changed there. Nothing on disk is touched.
import { describe, expect, it } from "vitest";
import { CONTENT_MANIFEST_PATH, CONTENT_PATHS as P, ContentLoadError, loadContent, memorySource } from "../src/index.ts";
import { editJson, editText, type FileMap, manifestFor, readRealContent, sourceWithManifest } from "./helpers.ts";

const real = await readRealContent();

// Module files, as the module manifests name them.
const M = {
  pilotManifest: "study-course/pilot_content_manifest.json",
  pilotNotes: "study-course/pilot_learning_notes.md",
  pilotItems: "study-course/authoring/pilot_items_full.json",
  m06Manifest: "study-course/m06_content_manifest.json",
  m06Notes: "study-course/m06_learning_notes.md",
  m06Learner: "study-course/m06_practice_questions.json",
  m06Items: "study-course/authoring/m06_items_full.json",
} as const;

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
    expect(content.items).toHaveLength(831);
    expect(content.modules).toHaveLength(21);
  });

  it("fails before parsing when a file no longer matches content-manifest.json", async () => {
    const manifest = await manifestFor(real);
    const tampered = editText(real, M.pilotNotes, (t) => t.replace("Lesson 1.1", "Lesson 1.1 "));
    const source = memorySource({ ...tampered, [CONTENT_MANIFEST_PATH]: JSON.stringify(manifest) });
    await expect(loadContent(source)).rejects.toThrow(/HASH_MISMATCH|SIZE_MISMATCH/);
  });

  it("fails when microtopics.csv does not have 391 rows", async () => {
    const files = editText(real, P.microtopics, (t) => t.slice(0, t.lastIndexOf("\r\n", t.length - 3) + 2));
    const issues = await issuesOf(files);
    expect(issues).toContainEqual({ code: "SCHEMA_ERROR", path: P.microtopics, message: "has 390 data rows, expected 391" });
  });

  it("fails, naming the item, when an item status is not one of the exact values", async () => {
    const files = editJson(real, M.pilotItems, (d) => (d.items[6].status = "DRAFT_FOR_REVIEW: pending"));
    const issues = await issuesOf(files);
    expect(issues).toEqual([expect.objectContaining({ code: "SCHEMA_ERROR", path: M.pilotItems })]);
    expect(issues[0]!.message).toMatch(/^IT-10007 status:/);
  });

  it("fails when an item has no status at all", async () => {
    const files = editJson(real, M.pilotItems, (d) => delete d.items[0].status);
    expect((await issuesOf(files))[0]!.message).toMatch(/^IT-10001 status:/);
  });

  it("fails when an item is missing, so there are not 51", async () => {
    const files = editJson(real, M.pilotItems, (d) => d.items.pop());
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
    const files = editJson(real, M.pilotItems, (d) => (d.items[0].practice_set_id = "PS-M09-U2"));
    const messages = (await issuesOf(files)).map((i) => i.message);
    expect(messages.some((m) => m.startsWith("PS-M09-U1 items in set_position order"))).toBe(true);
  });

  it("fails when an item's lesson_ref points at a lesson that does not exist", async () => {
    const files = editJson(real, M.pilotItems, (d) => (d.items[0].lesson_ref = "pilot_learning_notes.md Lesson 1.9"));
    const messages = (await issuesOf(files)).map((i) => i.message);
    expect(messages).toContain('IT-10001 lesson_ref "Lesson 1.9" does not match any lesson');
  });

  it("fails when a lesson heading moves away from where the pilot manifest puts it", async () => {
    const files = editText(real, M.pilotNotes, (t) => t.replace("\n### Lesson 1.1 ·", "\n\n### Lesson 1.1 ·"));
    const messages = (await issuesOf(files)).map((i) => i.message);
    expect(messages).toContain("Lesson 1.1: study-course/pilot_content_manifest.json puts it at line 271, but no lesson heading is there");
  });

  it("fails when a study rule in revision_rules_effective.json changes wording", async () => {
    const files = editJson(real, P.revisionRules, (d) => (d.mastery_model.states.MASTERED = ">= 0.80 eventually"));
    const issues = await issuesOf(files);
    expect(issues).toEqual([expect.objectContaining({ code: "SCHEMA_ERROR", path: P.revisionRules })]);
    expect(issues[0]!.message).toContain("mastery_model.states.MASTERED: unexpected wording");
  });

  it("collects problems from several files in one error", async () => {
    let files = editJson(real, M.m06Items, (d) => (d.items[0].status = "LIVE"));
    files = editJson(files, M.pilotManifest, (d) => delete d.practice_sets);
    files = editText(files, P.microtopics, (t) => t.slice(0, t.lastIndexOf("\r\n", t.length - 3) + 2));
    const paths = new Set((await issuesOf(files)).map((i) => i.path));
    expect(paths).toEqual(new Set([M.m06Items, M.pilotManifest, P.microtopics]));
  });

  it("fails when a module's learner questions and author records hold different item_ids", async () => {
    const files = editJson(real, M.m06Learner, (d) => d.sets[0].items.pop());
    const issues = await issuesOf(files);
    expect(issues).toEqual([
      {
        code: "CROSS_CHECK",
        path: M.m06Learner,
        message: "item_ids differ from study-course/authoring/m06_items_full.json: only in author records [IT-12017]",
      },
    ]);
  });

  it("takes status from the author record even when the learner file says otherwise", async () => {
    const files = editJson(real, M.m06Learner, (d) => (d.sets[0].items[0].status = "RETIRED"));
    const content = await loadContent(await sourceWithManifest(files));
    expect(content.items.find((i) => i.item_id === "IT-12000")!.status).toBe("APPROVED");
  });

  it("fails when an item_id is used in two modules", async () => {
    // Renamed in both M06 files, so the learner/author check still agrees and only the clash remains.
    let files = editJson(real, M.m06Items, (d) => {
      d.items[0].item_id = "IT-10001";
      d.items[0].four_option_variant.derived_from = "IT-10001";
    });
    files = editJson(files, M.m06Learner, (d) => (d.sets[0].items[0].item_id = "IT-10001"));
    const messages = (await issuesOf(files)).map((i) => i.message);
    expect(messages).toContain("item_id IT-10001 is also used in M06");
  });

  it("fails when an item is attached to an optional box", async () => {
    const files = editJson(real, M.m06Items, (d) => (d.items[0].microtopic_id = "S1.B.4.09"));
    const messages = (await issuesOf(files)).map((i) => i.message);
    expect(messages).toContain("IT-12000 is for S1.B.4.09, an optional box; optional boxes have no practice questions");
  });

  it("fails when a manifest lists practice items for an optional box", async () => {
    const files = editJson(real, M.m06Manifest, (d) => {
      const box = d.official_bullets[0].microtopics.find((m: any) => m.microtopic_id === "S1.B.4.09");
      box.practice_items = [{ item_id: "IT-12000" }];
    });
    const messages = (await issuesOf(files)).map((i) => i.message);
    expect(messages).toContain("optional box S1.B.4.09 lists practice items; optional boxes have none");
  });

  it("fails when an optional box disappears from the notes", async () => {
    const files = editText(real, M.m06Notes, (t) => t.replace("> **Optional · Beyond syllabus · S1.B.4.09", "> **Not optional · S1.B.4.09"));
    const messages = (await issuesOf(files)).map((i) => i.message);
    expect(messages.some((m) => m.startsWith("S1.B.4.09 (optional box (Beyond syllabus))") && m.endsWith("but there is none"))).toBe(true);
  });

  it("fails when an optional box header is malformed", async () => {
    const files = editText(real, M.m06Notes, (t) => t.replace("· `ENRICHMENT` ·", "· `ENRICHED` ·"));
    const issues = await issuesOf(files);
    expect(issues).toContainEqual({ code: "PARSE_ERROR", path: M.m06Notes, message: "line 158: unknown badge `ENRICHED`" });
  });

  it("fails when a lesson_ref names another module's notes", async () => {
    const files = editJson(real, M.m06Items, (d) => (d.items[0].lesson_ref = "m07_learning_notes.md Lesson 1.3"));
    const messages = (await issuesOf(files)).map((i) => i.message);
    expect(messages).toContain('IT-12000 lesson_ref "m07_learning_notes.md Lesson 1.3" does not name m06_learning_notes.md');
  });

  it("fails when a module manifest names a notes file that is not in content-manifest.json", async () => {
    const files = editJson(real, M.m06Manifest, (d) => (d.files.notes = "m06_notes_v2.md"));
    const issues = await issuesOf(files);
    expect(issues).toContainEqual({
      code: "FILE_MISSING",
      path: "study-course/m06_notes_v2.md",
      message: `is named in ${M.m06Manifest} but is not in content-manifest.json`,
    });
  });

  it("fails when a module in the priority plan has no manifest", async () => {
    const { [M.m06Manifest]: _removed, ...files } = real;
    const messages = (await issuesOf(files)).map((i) => i.message);
    expect(messages).toContain("module M06 has no content manifest in study-course/");
  });

  it("fails when an author record's item count differs from the module manifest", async () => {
    const files = editJson(real, M.m06Items, (d) => d.items.pop());
    const messages = (await issuesOf(files)).map((i) => i.message);
    expect(messages).toContain("has 17 items, expected 18");
  });
});
