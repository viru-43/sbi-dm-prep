import { type DayString, daysBetween } from "./dates.ts";
import { effectivePMastery, masteryState, type MicrotopicMastery } from "./mastery.ts";
import type { StudyPolicy } from "./policy.ts";

export interface PriorityInput {
  readonly mastery: MicrotopicMastery;
  /** static_priority_score from microtopics.csv. */
  readonly staticPriorityScore: number;
  readonly today: DayString;
  /** Due date of the microtopic's most recently scheduled review, if any. */
  readonly dueDate: DayString | null;
  /** Section accuracy (0-1) over the last mocks the rules name; null when there are none yet. */
  readonly recentSectionAccuracy: number | null;
}

/**
 * dynamic = static_priority_score x (1 - p_mastery_effective) x (1 + w x overdue_ratio) x section_gap_boost.
 * Only for microtopics already studied: returns null for NOT_STARTED, so it orders revision
 * and practice and never decides which lessons can be opened.
 */
export function dynamicPriority(input: PriorityInput, policy: StudyPolicy): number | null {
  const { mastery, today } = input;
  if (masteryState(mastery, today, policy) === "NOT_STARTED") return null;

  const pEffective = effectivePMastery(mastery, today, policy);
  const interval = mastery.currentIntervalDays ?? policy.srs.initialIntervalsDays[0]!;
  const daysOverdue = input.dueDate === null ? 0 : Math.max(0, daysBetween(input.dueDate, today));
  const overdueRatio = Math.min(1, daysOverdue / interval);
  const gap = input.recentSectionAccuracy === null ? 0 : Math.max(0, policy.priority.targetSectionAccuracy - input.recentSectionAccuracy);
  const sectionGapBoost = 1 + gap;

  return input.staticPriorityScore * (1 - pEffective) * (1 + policy.priority.overdueWeight * overdueRatio) * sectionGapBoost;
}

export type DiagnosticSignal = "STRONG_SIGNAL" | "UNCERTAIN" | "WEAK";

export interface RankEntry {
  readonly microtopicId: string;
  /** From dynamicPriority; null (not studied) entries are left out of the ranking. */
  readonly priority: number | null;
  readonly diagnosticSignal?: DiagnosticSignal | null;
}

const TIE_BREAK: Record<string, number> = { WEAK: 0, UNCERTAIN: 1 };

/**
 * Orders studied microtopics for revision, highest priority first. Among equal priorities,
 * a WEAK then UNCERTAIN diagnostic signal comes first; the signal adds no weight.
 */
export function rankRevision(entries: readonly RankEntry[]): RankEntry[] {
  return entries
    .filter((e) => e.priority !== null)
    .sort(
      (a, b) =>
        b.priority! - a.priority! ||
        (TIE_BREAK[a.diagnosticSignal ?? ""] ?? 2) - (TIE_BREAK[b.diagnosticSignal ?? ""] ?? 2) ||
        (a.microtopicId < b.microtopicId ? -1 : a.microtopicId > b.microtopicId ? 1 : 0),
    );
}
