import { describe, expect, it } from "vitest";
import { dynamicPriority, initialMastery, type PriorityInput, rankRevision, updateMastery } from "../src/index.ts";
import { masteryWith, realPolicy, TODAY } from "./study-helpers.ts";

const policy = realPolicy();
const studied = masteryWith(0.4, [{ count: 1 }], 7);
const input = (overrides: Partial<PriorityInput> = {}): PriorityInput => ({
  mastery: studied,
  staticPriorityScore: 0.5,
  today: TODAY,
  dueDate: null,
  recentSectionAccuracy: null,
  ...overrides,
});

describe("dynamicPriority", () => {
  it("is null for a microtopic not yet studied", () => {
    expect(dynamicPriority(input({ mastery: initialMastery("m", policy) }), policy)).toBeNull();
  });

  it("stays null when the only evidence is a diagnostic", () => {
    const diagnosed = updateMastery(
      initialMastery("m", policy),
      { activity: "diagnostic_stage_1", correct: false, difficulty: "D3", servedOptionCount: 5, responseTimeSec: 60, date: TODAY },
      policy,
    );
    expect(dynamicPriority(input({ mastery: diagnosed }), policy)).toBeNull();
  });

  it("is static x (1 - p_effective) when nothing is overdue and there are no mocks", () => {
    expect(dynamicPriority(input(), policy)).toBeCloseTo(0.5 * 0.6, 12);
  });

  it("adds 0.5 x overdue_ratio, with overdue_ratio = days overdue / interval", () => {
    // Due 3 days ago; decay over those 3 days does not apply because p (0.4) is measured from today's evidence.
    expect(dynamicPriority(input({ dueDate: "2026-12-02" }), policy)).toBeCloseTo(0.5 * 0.6 * (1 + 0.5 * (3 / 7)), 12);
  });

  it("caps overdue_ratio at 1 and ignores a due date in the future", () => {
    expect(dynamicPriority(input({ dueDate: "2026-11-01" }), policy)).toBeCloseTo(0.5 * 0.6 * 1.5, 12);
    expect(dynamicPriority(input({ dueDate: "2026-12-30" }), policy)).toBeCloseTo(0.5 * 0.6, 12);
  });

  it("boosts by the gap to the 65% section target from recent mocks, never below 1", () => {
    expect(dynamicPriority(input({ recentSectionAccuracy: 0.5 }), policy)).toBeCloseTo(0.5 * 0.6 * 1.15, 12);
    expect(dynamicPriority(input({ recentSectionAccuracy: 0.9 }), policy)).toBeCloseTo(0.5 * 0.6, 12);
  });

  it("uses p_mastery after decay", () => {
    const strong = masteryWith(0.85, [{ count: 1 }], 7);
    // One half-life later p_effective = 0.55.
    expect(dynamicPriority(input({ mastery: strong, today: "2026-12-19" }), policy)).toBeCloseTo(0.5 * 0.45, 12);
  });
});

describe("rankRevision", () => {
  it("orders by priority, leaves out unstudied microtopics, and breaks ties WEAK then UNCERTAIN", () => {
    const ranked = rankRevision([
      { microtopicId: "A", priority: 0.2, diagnosticSignal: null },
      { microtopicId: "B", priority: 0.3, diagnosticSignal: "STRONG_SIGNAL" },
      { microtopicId: "C", priority: 0.3, diagnosticSignal: "UNCERTAIN" },
      { microtopicId: "D", priority: 0.3, diagnosticSignal: "WEAK" },
      { microtopicId: "E", priority: null, diagnosticSignal: "WEAK" },
      { microtopicId: "F", priority: 0.9 },
    ]);
    expect(ranked.map((r) => r.microtopicId)).toEqual(["F", "D", "C", "B", "A"]);
  });

  it("never lets a diagnostic signal outrank a higher priority", () => {
    const ranked = rankRevision([
      { microtopicId: "A", priority: 0.31 },
      { microtopicId: "B", priority: 0.3, diagnosticSignal: "WEAK" },
    ]);
    expect(ranked.map((r) => r.microtopicId)).toEqual(["A", "B"]);
  });
});
