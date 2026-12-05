import type { LoadedContent } from "./load.ts";

export interface ContentReport {
  readonly filesVerified: number;
  readonly microtopicRows: number;
  readonly priorityPlanRows: number;
  /** Keyed "Unit 0", "Unit 1", … in unit order. */
  readonly lessonsPerUnit: Readonly<Record<string, number>>;
  readonly lessonTotal: number;
  /** Keyed by practice set ID, in pilot-manifest order. */
  readonly itemsPerPracticeSet: Readonly<Record<string, number>>;
  readonly itemTotal: number;
  readonly itemsByStatus: Readonly<Record<string, number>>;
}

function countBy<T>(values: readonly T[], key: (v: T) => string, order?: readonly string[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const k of order ?? []) counts[k] = 0;
  for (const v of values) counts[key(v)] = (counts[key(v)] ?? 0) + 1;
  return counts;
}

export function buildContentReport(content: LoadedContent): ContentReport {
  const units = [...new Set(content.lessons.map((l) => l.unit))].sort((a, b) => a - b);
  return {
    filesVerified: content.verifiedFileCount,
    microtopicRows: content.microtopics.length,
    priorityPlanRows: content.priorityPlan.length,
    lessonsPerUnit: countBy(content.lessons, (l) => `Unit ${l.unit}`, units.map((u) => `Unit ${u}`)),
    lessonTotal: content.lessons.length,
    itemsPerPracticeSet: countBy(
      content.pilotItems,
      (i) => i.practice_set_id,
      content.pilotManifest.practice_sets.map((s) => s.set_id),
    ),
    itemTotal: content.pilotItems.length,
    itemsByStatus: countBy(content.pilotItems, (i) => i.status),
  };
}

export function formatContentReport(report: ContentReport): string {
  const lines = [
    "Content report",
    `  Files verified against content-manifest.json: ${report.filesVerified}`,
    `  microtopics.csv rows: ${report.microtopicRows}`,
    `  learning_priority_plan.csv rows: ${report.priorityPlanRows}`,
    `  Lessons: ${report.lessonTotal}`,
    ...Object.entries(report.lessonsPerUnit).map(([unit, n]) => `    ${unit}: ${n}`),
    `  Pilot items: ${report.itemTotal}`,
    ...Object.entries(report.itemsPerPracticeSet).map(([set, n]) => `    ${set}: ${n}`),
    "  Pilot items by status:",
    ...Object.entries(report.itemsByStatus).map(([status, n]) => `    ${status}: ${n}`),
  ];
  return lines.join("\n");
}
