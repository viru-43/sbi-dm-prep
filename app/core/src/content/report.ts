import type { LoadedContent } from "./load.ts";
import { isServable, SERVING_MODES, type ServingMode } from "../study/serving.ts";

export interface ModuleReport {
  readonly moduleId: string;
  readonly pilot: boolean;
  readonly lessons: number;
  readonly optionalBoxes: number;
  readonly practiceSets: number;
  readonly items: number;
}

export interface ContentReport {
  readonly filesVerified: number;
  readonly microtopicRows: number;
  readonly priorityPlanRows: number;
  readonly modules: readonly ModuleReport[];
  readonly lessonTotal: number;
  readonly optionalBoxTotal: number;
  readonly itemTotal: number;
  /** Counted by item_id, from each item's own status in its author record. */
  readonly itemsByStatus: Readonly<Record<string, number>>;
  /** Items the serving rules allow in each mode. */
  readonly servable: Readonly<Record<ServingMode, number>>;
}

export function buildContentReport(content: LoadedContent): ContentReport {
  const itemsByStatus: Record<string, number> = {};
  for (const item of content.items) itemsByStatus[item.status] = (itemsByStatus[item.status] ?? 0) + 1;
  const servable = Object.fromEntries(
    SERVING_MODES.map((mode) => [mode, content.items.filter((i) => isServable(i, mode, content.policy).servable).length]),
  ) as Record<ServingMode, number>;
  return {
    filesVerified: content.verifiedFileCount,
    microtopicRows: content.microtopics.length,
    priorityPlanRows: content.priorityPlan.length,
    modules: content.modules.map((m) => ({
      moduleId: m.moduleId,
      pilot: m.pilot,
      lessons: m.lessons.length,
      optionalBoxes: m.optionalBoxes.length,
      practiceSets: m.manifest.practice_sets.length,
      items: m.items.length,
    })),
    lessonTotal: content.lessons.length,
    optionalBoxTotal: content.modules.reduce((n, m) => n + m.optionalBoxes.length, 0),
    itemTotal: content.items.length,
    itemsByStatus,
    servable,
  };
}

export function formatContentReport(report: ContentReport): string {
  const lines = [
    "Content report",
    `  Files verified against content-manifest.json: ${report.filesVerified}`,
    `  microtopics.csv rows: ${report.microtopicRows}`,
    `  learning_priority_plan.csv rows: ${report.priorityPlanRows}`,
    `  Modules: ${report.modules.length}`,
    ...report.modules.map(
      (m) =>
        `    ${m.moduleId}${m.pilot ? " (pilot)" : ""}: ${m.lessons} lessons, ${m.optionalBoxes} optional boxes, ${m.practiceSets} practice sets, ${m.items} items`,
    ),
    `  Lessons: ${report.lessonTotal}`,
    `  Optional boxes: ${report.optionalBoxTotal}`,
    `  Items: ${report.itemTotal}`,
    ...Object.entries(report.itemsByStatus).map(([status, n]) => `    ${status}: ${n}`),
    "  Servable items:",
    ...Object.entries(report.servable).map(([mode, n]) => `    ${mode}: ${n}`),
  ];
  return lines.join("\n");
}
