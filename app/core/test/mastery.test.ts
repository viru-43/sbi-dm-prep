import { describe, expect, it } from "vitest";
import {
  ACTIVITY_SOURCES,
  bktStep,
  effectivePMastery,
  type Evidence,
  initialMastery,
  isServable,
  loadContent,
  masteryState,
  serveItem,
  updateMastery,
  withReviewInterval,
} from "../src/index.ts";
import { createFsSource } from "../node/index.ts";
import { masteryWith, realPolicy, TODAY } from "./study-helpers.ts";

const policy = realPolicy();
const answer = (overrides: Partial<Evidence> = {}): Evidence => ({
  activity: "topic_practice",
  correct: true,
  difficulty: "D3",
  servedOptionCount: 5,
  responseTimeSec: 50,
  date: TODAY,
  ...overrides,
});

describe("BKT update", () => {
  it("starts every microtopic at p_init with no attempts", () => {
    expect(initialMastery("S2.A.1.04", policy)).toEqual({
      microtopicId: "S2.A.1.04",
      pMastery: 0.25,
      attempts: [],
      lastEvidenceDate: null,
      currentIntervalDays: null,
    });
  });

  it("matches hand-computed values at D3 with 5 options", () => {
    // correct: 0.25*0.9 / (0.25*0.9 + 0.75*0.2) = 0.6, then 0.6 + 0.4*0.15 = 0.66
    expect(updateMastery(initialMastery("m", policy), answer(), policy).pMastery).toBeCloseTo(0.66, 10);
    // wrong: 0.25*0.1 / (0.25*0.1 + 0.75*0.8) = 0.04, then 0.04 + 0.96*0.15 = 0.184
    expect(updateMastery(initialMastery("m", policy), answer({ correct: false }), policy).pMastery).toBeCloseTo(0.184, 10);
  });

  it("uses p_guess = 1/4 for an item served with 4 options", () => {
    // 0.225 / (0.225 + 0.75*0.25) = 0.545454..., then + 0.454545...*0.15
    const expected = 0.225 / 0.4125 + (1 - 0.225 / 0.4125) * 0.15;
    const p = updateMastery(initialMastery("m", policy), answer({ servedOptionCount: 4 }), policy).pMastery;
    expect(p).toBeCloseTo(expected, 10);
    expect(p).toBeLessThan(0.66); // a correct guess is likelier with 4 options, so it proves less
  });

  it("weights evidence by difficulty: D5 moves p_mastery more than D3, and D3 more than D1", () => {
    const after = (difficulty: Evidence["difficulty"], correct: boolean) =>
      updateMastery(initialMastery("m", policy), answer({ difficulty, correct }), policy).pMastery;
    expect(after("D5", true)).toBeGreaterThan(after("D3", true));
    expect(after("D3", true)).toBeGreaterThan(after("D1", true));
    expect(after("D5", false)).toBeLessThan(after("D3", false));
    expect(after("D3", false)).toBeLessThan(after("D1", false));
  });

  it("applies the weight as a power on the likelihoods", () => {
    const params = { pSlip: 0.1, pGuess: 0.2, pLearn: 0.15 };
    const w = 1.4;
    const posterior = (0.25 * 0.9 ** w) / (0.25 * 0.9 ** w + 0.75 * 0.2 ** w);
    expect(bktStep(0.25, true, w, params)).toBeCloseTo(posterior + (1 - posterior) * 0.15, 12);
  });

  it("keeps p_mastery strictly between 0 and 1, so later evidence can always move it", () => {
    let state = initialMastery("m", policy);
    for (let i = 0; i < 200; i++) state = updateMastery(state, answer({ difficulty: "D5" }), policy);
    expect(state.pMastery).toBeLessThan(1);
    const peak = state.pMastery;
    state = updateMastery(state, answer({ difficulty: "D5", correct: false }), policy);
    expect(state.pMastery).toBeLessThan(peak); // without the bound, p rounds to 1.0 and stays there
    for (let i = 0; i < 200; i++) state = updateMastery(state, answer({ difficulty: "D5", correct: false }), policy);
    expect(state.pMastery).toBeGreaterThan(0);
    expect(state.pMastery).toBeLessThan(0.3);
  });

  it.each(["diagnostic_stage_1", "diagnostic_stage_2"] as const)("never lets %s change p_mastery or the attempt count", (activity) => {
    const before = updateMastery(initialMastery("m", policy), answer(), policy);
    const after = updateMastery(before, answer({ activity, correct: false, date: "2026-12-06" }), policy);
    expect(after).toBe(before);
    expect(masteryState(updateMastery(initialMastery("m", policy), answer({ activity }), policy), TODAY, policy)).toBe("NOT_STARTED");
  });

  it("counts every study activity as an attempt", () => {
    for (const activity of ["topic_practice", "srs_review", "mixed_practice", "sectional_mock", "full_mock"] as const) {
      expect(updateMastery(initialMastery("m", policy), answer({ activity }), policy).attempts).toHaveLength(1);
    }
  });

  it("rejects an option count that is not allowed, a negative time and out-of-order evidence", () => {
    const start = initialMastery("m", policy);
    expect(() => updateMastery(start, answer({ servedOptionCount: 3 }), policy)).toThrow("not allowed");
    expect(() => updateMastery(start, answer({ responseTimeSec: -1 }), policy)).toThrow(">= 0");
    const later = updateMastery(start, answer({ date: "2026-12-10" }), policy);
    expect(() => updateMastery(later, answer({ date: "2026-12-09" }), policy)).toThrow("earlier than the last evidence");
  });
});

describe("pilot_review practice counts toward p_mastery", async () => {
  const content = await loadContent(createFsSource());

  it("updates mastery from topic practice on a DRAFT_FOR_REVIEW item served in pilot_review", () => {
    const draft = content.pilotItems.find((i) => i.item_id === "IT-10001")!;
    expect(draft.status).toBe("DRAFT_FOR_REVIEW");

    const servability = isServable(draft, "pilot_review", content.policy);
    expect(servability).toMatchObject({ servable: true, label: "DRAFT_FOR_REVIEW" });
    const served = serveItem(draft, 5, content.policy);

    // Topic practice maps to a source the real rules file lists in counts_toward_p_mastery.
    expect(content.policy.evidence.counted).toContain(ACTIVITY_SOURCES.topic_practice);

    const before = initialMastery(draft.microtopic_id, content.policy);
    const after = updateMastery(
      before,
      {
        activity: "topic_practice",
        correct: true,
        difficulty: draft.difficulty,
        servedOptionCount: served.optionCount,
        responseTimeSec: 40,
        date: TODAY,
      },
      content.policy,
    );
    expect(after.attempts).toHaveLength(1);
    expect(after.pMastery).toBeGreaterThan(before.pMastery);
    expect(masteryState(after, TODAY, content.policy)).not.toBe("NOT_STARTED");
  });
});

describe("decay", () => {
  const state = { ...masteryWith(0.85, [{ count: 1 }]), currentIntervalDays: 7 };

  it("halves the excess over p_init after one half-life (interval x 2)", () => {
    expect(effectivePMastery(state, "2026-12-19", policy)).toBeCloseTo(0.25 + 0.6 * 0.5, 12);
    expect(effectivePMastery(state, "2027-01-02", policy)).toBeCloseTo(0.25 + 0.6 * 0.25, 12);
  });

  it("does not decay on the day of the last evidence", () => {
    expect(effectivePMastery(state, TODAY, policy)).toBe(0.85);
  });

  it("uses the interval of the microtopic's latest review", () => {
    const longer = withReviewInterval(state, 14);
    expect(effectivePMastery(longer, "2027-01-02", policy)).toBeCloseTo(0.25 + 0.6 * 0.5, 12);
  });

  it("falls back to the first ladder interval before any review is scheduled", () => {
    const fresh = { ...state, currentIntervalDays: null };
    expect(effectivePMastery(fresh, "2026-12-07", policy)).toBeCloseTo(0.25 + 0.6 * 0.5, 12);
  });

  it("never raises a value that is already below p_init", () => {
    const low = { ...state, pMastery: 0.1 };
    expect(effectivePMastery(low, "2027-03-01", policy)).toBe(0.1);
  });

  it("is applied before the next BKT update", () => {
    const decayed = effectivePMastery(state, "2026-12-19", policy);
    const updated = updateMastery(state, answer({ date: "2026-12-19" }), policy);
    expect(updated.pMastery).toBeCloseTo(bktStep(decayed, true, 1, { pSlip: 0.1, pGuess: 0.2, pLearn: 0.15 }), 12);
  });
});

describe("mastery states", () => {
  const state = (p: number, attempts: Parameters<typeof masteryWith>[1]) => masteryState(masteryWith(p, attempts), TODAY, policy);
  const qualifying = [{ count: 3, difficulty: "D2" as const }, { count: 1, difficulty: "D3" as const }];

  it("is NOT_STARTED with no attempts, whatever p_mastery is", () => {
    expect(state(0.95, [])).toBe("NOT_STARTED");
  });

  it("puts the LEARNING / DEVELOPING boundary at 0.60", () => {
    expect(state(0.5999, qualifying)).toBe("LEARNING");
    expect(state(0.6, qualifying)).toBe("DEVELOPING");
    expect(state(0.7999, qualifying)).toBe("DEVELOPING");
  });

  it("makes MASTERED need >= 0.80, >= 4 attempts and >= 1 attempt at D3+", () => {
    expect(state(0.8, qualifying)).toBe("MASTERED");
    expect(state(0.95, [{ count: 2, difficulty: "D2" }, { count: 1, difficulty: "D5" }])).toBe("DEVELOPING"); // 3 attempts
    expect(state(0.95, [{ count: 6, difficulty: "D2" }])).toBe("DEVELOPING"); // none at D3+
    expect(state(0.95, [{ count: 4, difficulty: "D1" }, { count: 1, difficulty: "D4" }])).not.toBe("DEVELOPING");
  });

  it("makes AUTOMATIC need MASTERED's rule, >= 0.90 and median time <= 60 s", () => {
    expect(state(0.9, [{ count: 3, responseTimeSec: 60 }, { count: 1, difficulty: "D3", responseTimeSec: 60 }])).toBe("AUTOMATIC");
    expect(state(0.8999, qualifying)).toBe("MASTERED");
    expect(state(0.95, [{ count: 3, responseTimeSec: 61 }, { count: 1, difficulty: "D3", responseTimeSec: 61 }])).toBe("MASTERED");
    expect(state(0.99, [{ count: 3, difficulty: "D2", responseTimeSec: 10 }])).toBe("DEVELOPING"); // fast but only 3 attempts
  });

  it("uses p_mastery after decay", () => {
    const mastered = masteryWith(0.85, qualifying, 7);
    expect(masteryState(mastered, TODAY, policy)).toBe("MASTERED");
    expect(masteryState(mastered, "2026-12-19", policy)).toBe("LEARNING"); // 0.55 after one half-life
  });
});
