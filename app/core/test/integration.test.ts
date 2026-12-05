import { describe, expect, it } from "vitest";
import { buildContentReport, formatContentReport, loadContent } from "../src/index.ts";
import { createFsSource } from "../node/index.ts";

// Reads the real repo content through the read-only file-system source.
const content = await loadContent(createFsSource());

describe("loadContent on the real repo content", () => {
  it("verifies all 24 manifest files and loads 391 microtopics and plan rows", () => {
    expect(content.verifiedFileCount).toBe(24);
    expect(content.microtopics).toHaveLength(391);
    expect(content.priorityPlan).toHaveLength(391);
    expect(content.syllabus.bullets.size).toBe(50);
  });

  it("uses revision_rules_effective.json for the rules", () => {
    expect(content.revisionRules.version).toBe("1.1.1+SC-RR-OVERRIDE-1-v1.0");
    expect(content.revisionRules.precedence.map((p) => p.rank)).toEqual([1, 2, 3, 4]);
  });

  it("parses 37 lessons in teaching order", () => {
    const perUnit = content.lessons.reduce<Record<number, number>>((acc, l) => ((acc[l.unit] = (acc[l.unit] ?? 0) + 1), acc), {});
    expect(perUnit).toEqual({ 0: 9, 1: 8, 2: 7, 3: 7, 4: 6 });
    expect(content.lessons.slice(0, 10).map((l) => l.ref)).toEqual([
      ...Array.from({ length: 9 }, (_, i) => `Bridge 0.${i + 1}`),
      "Lesson 1.1",
    ]);
    // Teaching order, not ID order: Lesson 1.2 teaches S2.A.1.04.
    expect(content.lessons.find((l) => l.ref === "Lesson 1.2")?.microtopicId).toBe("S2.A.1.04");
  });

  it("keeps microtopic IDs, badges and bodies", () => {
    const byRef = new Map(content.lessons.map((l) => [l.ref, l]));
    expect(byRef.get("Bridge 0.1")).toMatchObject({ microtopicId: "S1.C.1.01", badge: "EXPLICIT", headingLine: 91, endLine: 105 });
    expect(byRef.get("Bridge 0.3")).toMatchObject({
      microtopicIds: ["S1.C.4.03", "S1.C.1.11"],
      badges: ["IMPLIED", "SUPPORTING"],
    });
    expect(byRef.get("Bridge 0.4")?.microtopicIds).toEqual(["S1.C.4.02"]);
    expect(byRef.get("Lesson 1.3")?.bodyMarkdown).toContain("S2.A.1.09");
    expect(byRef.get("Lesson 4.6")?.tags).toContain("banking context");
    expect(content.lessons.every((l) => l.bodyMarkdown.length > 0)).toBe(true);
    expect(content.lessons.some((l) => l.ref.includes("self-check"))).toBe(false);
  });

  it("loads the 51 keyed pilot items, all DRAFT_FOR_REVIEW", () => {
    expect(content.pilotItems).toHaveLength(51);
    expect(content.pilotItems[0]?.item_id).toBe("IT-10001");
    expect(content.pilotItems.at(-1)?.item_id).toBe("IT-10051");
    expect(new Set(content.pilotItems.map((i) => i.status))).toEqual(new Set(["DRAFT_FOR_REVIEW"]));
  });

  it("reports lessons per unit and items per practice set", () => {
    const report = buildContentReport(content);
    expect(report).toEqual({
      filesVerified: 24,
      microtopicRows: 391,
      priorityPlanRows: 391,
      lessonsPerUnit: { "Unit 0": 9, "Unit 1": 8, "Unit 2": 7, "Unit 3": 7, "Unit 4": 6 },
      lessonTotal: 37,
      itemsPerPracticeSet: { "PS-M09-U1": 15, "PS-M09-U2": 10, "PS-M09-U3": 15, "PS-M09-U4": 11 },
      itemTotal: 51,
      itemsByStatus: { DRAFT_FOR_REVIEW: 51 },
    });
    expect(formatContentReport(report)).toContain("    PS-M09-U4: 11");
  });
});
