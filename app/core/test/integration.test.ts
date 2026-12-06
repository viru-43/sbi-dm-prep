import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { buildContentReport, formatContentReport, loadContent } from "../src/index.ts";
import { createFsSource, defaultRepoRoot } from "../node/index.ts";

// Reads the real repo content through the read-only file-system source.
const content = await loadContent(createFsSource());
const moduleById = new Map(content.modules.map((m) => [m.moduleId, m]));
const m09 = moduleById.get("M09")!;

const MODULE_IDS = Array.from({ length: 21 }, (_, i) => `M${String(i + 1).padStart(2, "0")}`);

describe("loadContent on the real repo content", () => {
  it("verifies all 168 manifest files and loads 391 microtopics and plan rows", () => {
    expect(content.verifiedFileCount).toBe(168);
    expect(content.microtopics).toHaveLength(391);
    expect(content.priorityPlan).toHaveLength(391);
    expect(content.syllabus.bullets.size).toBe(50);
  });

  it("uses revision_rules_effective.json for the rules", () => {
    expect(content.revisionRules.version).toBe("1.1.1+SC-RR-OVERRIDE-1-v1.0");
    expect(content.revisionRules.precedence.map((p) => p.rank)).toEqual([1, 2, 3, 4]);
  });
});

describe("modules found from the module content manifests", () => {
  it("finds all 21 modules, with M09 as the only pilot", () => {
    expect(content.modules.map((m) => m.moduleId)).toEqual(MODULE_IDS);
    expect(content.modules.filter((m) => m.pilot).map((m) => m.moduleId)).toEqual(["M09"]);
    expect(content.pilotModuleId).toBe("M09");
    expect(m09.manifestPath).toBe("study-course/pilot_content_manifest.json");
    expect(moduleById.get("M06")!.manifestPath).toBe("study-course/m06_content_manifest.json");
  });

  it("takes each module's file paths from its manifest's files block", () => {
    expect(moduleById.get("M06")!.paths).toEqual({
      notes: "study-course/m06_learning_notes.md",
      learnerQuestions: "study-course/m06_practice_questions.json",
      itemRecords: "study-course/authoring/m06_items_full.json",
    });
    expect(m09.paths.itemRecords).toBe("study-course/authoring/pilot_items_full.json");
    expect(m09.notesFile).toBe("pilot_learning_notes.md");
  });

  it("covers all 391 microtopics once: lessons plus optional boxes", () => {
    const fromLessons = content.modules.flatMap((m) => m.manifest.official_bullets.flatMap((b) => b.microtopics.map((t) => t.microtopic_id)));
    expect(fromLessons).toHaveLength(391);
    expect(new Set(fromLessons)).toEqual(new Set(content.microtopics.map((m) => m.id)));
  });

  it("parses 377 lessons with module-scoped keys", () => {
    expect(content.lessons).toHaveLength(377);
    const perModule = Object.fromEntries(content.modules.map((m) => [m.moduleId, m.lessons.length]));
    expect(perModule).toEqual({
      M01: 34, M02: 11, M03: 10, M04: 15, M05: 26, M06: 8, M07: 29, M08: 10, M09: 37, M10: 17, M11: 9,
      M12: 10, M13: 27, M14: 18, M15: 14, M16: 8, M17: 30, M18: 11, M19: 9, M20: 24, M21: 20,
    });
    const keys = content.lessons.map((l) => l.key);
    expect(new Set(keys).size).toBe(377);
    // Lesson numbers repeat across modules; keys do not.
    expect(content.lessons.filter((l) => l.id === "1.1").length).toBe(21);
    expect(content.lessons.find((l) => l.key === "M06-1.2")).toMatchObject({ moduleId: "M06", ref: "Lesson 1.2", microtopicId: "S1.B.4.01" });
    expect(content.lessons.every((l) => l.bodyMarkdown.length > 0)).toBe(true);
  });

  it("keeps the M09 pilot lessons in teaching order, with the bridge", () => {
    const perUnit = m09.lessons.reduce<Record<number, number>>((acc, l) => ((acc[l.unit] = (acc[l.unit] ?? 0) + 1), acc), {});
    expect(perUnit).toEqual({ 0: 9, 1: 8, 2: 7, 3: 7, 4: 6 });
    expect(m09.lessons.slice(0, 10).map((l) => l.ref)).toEqual([...Array.from({ length: 9 }, (_, i) => `Bridge 0.${i + 1}`), "Lesson 1.1"]);
    const byRef = new Map(m09.lessons.map((l) => [l.ref, l]));
    expect(byRef.get("Bridge 0.1")).toMatchObject({ key: "M09-0.1", microtopicId: "S1.C.1.01", badge: "EXPLICIT", headingLine: 91, endLine: 105 });
    expect(byRef.get("Bridge 0.3")).toMatchObject({ microtopicIds: ["S1.C.4.03", "S1.C.1.11"], badges: ["IMPLIED", "SUPPORTING"] });
    expect(byRef.get("Lesson 1.2")?.microtopicId).toBe("S2.A.1.04");
    expect(byRef.get("Lesson 1.3")?.bodyMarkdown).toContain("S2.A.1.09");
    expect(byRef.get("Lesson 4.6")?.tags).toContain("banking context");
  });

  it("gives every module note sections that match its lesson units", () => {
    for (const module of content.modules) {
      expect(module.noteSections.units.map((u) => u.unit)).toEqual([...new Set(module.lessons.map((l) => l.unit))]);
      expect(module.noteSections.before[0]?.title).toBe("How to use these notes");
    }
  });
});

describe("optional boxes", () => {
  const boxes = content.modules.flatMap((m) => m.optionalBoxes.map((b) => ({ ...b, moduleId: m.moduleId })));

  it("finds all 23, each inside a lesson body", () => {
    expect(boxes).toHaveLength(23);
    for (const box of boxes) {
      const host = moduleById.get(box.moduleId)!.lessons.find((l) => l.headingLine < box.line && box.endLine <= l.endLine);
      expect(host, box.microtopicId).toBeDefined();
      expect(host!.bodyMarkdown).toContain(`· ${box.microtopicId} ·`);
    }
  });

  it("reads ENRICHMENT however it is written, in the ten modules with Beyond-syllabus boxes", () => {
    const enrichment = boxes.filter((b) => b.scope === "beyond");
    expect(enrichment.every((b) => b.badge === "ENRICHMENT")).toBe(true);
    expect([...new Set(enrichment.map((b) => b.moduleId))]).toEqual(["M01", "M02", "M05", "M06", "M10", "M13", "M14", "M17", "M18", "M21"]);
    const written = (id: string) => boxes.find((b) => b.microtopicId === id)!.badgeWritten;
    expect(written("S1.B.4.09")).toBe("code"); // M06: `ENRICHMENT`
    expect(written("S1.A.1.16")).toBe("plain"); // M01: ENRICHMENT
    expect(written("S1.B.2.11")).toBe("missing"); // M05: no badge
  });

  it("keeps the Manager-syllabus boxes' own badges", () => {
    const manager = boxes.filter((b) => b.scope === "manager");
    expect(new Set(manager.map((b) => b.badge))).toEqual(new Set(["MANAGER_ADJACENT", "OPTIONAL · MANAGER SYLLABUS"]));
    expect(manager.find((b) => b.microtopicId === "S2.A.1.09")).toMatchObject({ moduleId: "M09", badge: "MANAGER_ADJACENT" });
  });

  it("have no practice questions", () => {
    const boxIds = new Set(boxes.map((b) => b.microtopicId));
    expect(content.items.filter((i) => boxIds.has(i.microtopic_id))).toEqual([]);
  });
});

describe("items", () => {
  it("loads 831 items with unique item_ids", () => {
    expect(content.items).toHaveLength(831);
    expect(new Set(content.items.map((i) => i.item_id)).size).toBe(831);
  });

  it("takes each status from the author record: 778 APPROVED, 2 RETIRED, M09 still DRAFT_FOR_REVIEW", () => {
    const byStatus: Record<string, string[]> = {};
    for (const item of content.items) (byStatus[item.status] ??= []).push(item.item_id);
    expect(byStatus.APPROVED).toHaveLength(778);
    expect(byStatus.RETIRED).toEqual(["IT-13177", "IT-13200"]);
    expect(byStatus.DRAFT_FOR_REVIEW).toEqual(m09.items.map((i) => i.item_id));
    expect(m09.items.map((i) => i.item_id)).toEqual(Array.from({ length: 51 }, (_, i) => `IT-${10001 + i}`));
  });

  it("ignores the DRAFT_FOR_REVIEW status still written in the learner questions file", async () => {
    const learner = JSON.parse(await readFile(join(defaultRepoRoot, "study-course/m06_practice_questions.json"), "utf8"));
    expect(learner.sets[0].items[0]).toMatchObject({ item_id: "IT-12000", status: "DRAFT_FOR_REVIEW" });
    expect(content.items.find((i) => i.item_id === "IT-12000")!.status).toBe("APPROVED");
  });
});

describe("content report", () => {
  it("reports modules, lessons, boxes, items by status and servable counts", () => {
    const report = buildContentReport(content);
    expect(report).toMatchObject({
      filesVerified: 168,
      microtopicRows: 391,
      priorityPlanRows: 391,
      lessonTotal: 377,
      optionalBoxTotal: 23,
      itemTotal: 831,
      itemsByStatus: { APPROVED: 778, RETIRED: 2, DRAFT_FOR_REVIEW: 51 },
      servable: { production: 778, pilot_review: 829 },
    });
    expect(report.modules).toHaveLength(21);
    expect(report.modules.find((m) => m.moduleId === "M09")).toEqual({ moduleId: "M09", pilot: true, lessons: 37, optionalBoxes: 1, practiceSets: 4, items: 51 });
    expect(formatContentReport(report)).toContain("    production: 778");
  });
});
