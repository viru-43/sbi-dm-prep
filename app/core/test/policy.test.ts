import { describe, expect, it } from "vitest";
import { ACTIVITY_SOURCES, activityCounts, ContentLoadError, parseStudyPolicy } from "../src/index.ts";
import { realPolicy, realPolicyDocuments } from "./study-helpers.ts";

const policy = realPolicy();

function failureOf(edit: (docs: { rules: any; blueprints: any }) => void): string[] {
  const docs = realPolicyDocuments();
  edit(docs);
  try {
    parseStudyPolicy(docs.rules, docs.blueprints);
  } catch (error) {
    expect(error).toBeInstanceOf(ContentLoadError);
    return (error as ContentLoadError).issues.map((i) => i.message);
  }
  throw new Error("expected a ContentLoadError");
}

describe("parseStudyPolicy on the real files", () => {
  it("reads every parameter from revision_rules_effective.json and mock_blueprints.json", () => {
    expect(policy.bkt).toMatchObject({ pInit: 0.25, pLearn: 0.15, pSlip: 0.1 });
    expect(policy.bkt.pGuessFromOptionCount(5)).toBeCloseTo(0.2);
    expect(policy.bkt.pGuessFromOptionCount(4)).toBeCloseTo(0.25);
    expect(policy.difficultyWeights).toEqual({ D1: 0.6, D2: 0.8, D3: 1, D4: 1.2, D5: 1.4 });
    expect(policy.states).toEqual({
      developingFrom: 0.6,
      masteredFrom: 0.8,
      masteredMinAttempts: 4,
      masteredMinHardAttempts: 1,
      hardFrom: "D3",
      automaticFrom: 0.9,
      automaticMaxMedianSeconds: 60,
    });
    expect(policy.decay.halfLifeIntervalMultiplier).toBe(2);
    expect(policy.srs).toEqual({
      fastSeconds: 45,
      confidentSeconds: 75,
      slowSeconds: 120,
      initialIntervalsDays: [1, 3, 7, 14, 30],
      ease: { start: 2.5, min: 1.3, max: 2.8, onGrade: [-0.2, -0.15, -0.05, 0, 0.1] },
      lapseMaxGrade: 1,
      lapseResetDays: 1,
      compressionMinDays: 1,
      compressionDivisor: 3,
      leechLapses: 4,
    });
    expect(policy.priority).toEqual({ overdueWeight: 0.5, targetSectionAccuracy: 0.65, sectionGapMocks: 2 });
    expect(policy.serving).toEqual({ approvedStatus: "APPROVED", allowedOptionCounts: [4, 5], defaultOptionCount: 5 });
    expect(policy.errors.taxonomy).toEqual([
      "CONCEPT_GAP",
      "CONFUSION_BETWEEN_SIMILAR_TERMS",
      "MISREAD_QUESTION",
      "CALCULATION_SLIP",
      "TIME_PRESSURE_GUESS",
      "OVERTHINKING_CHANGED_CORRECT",
      "OUT_OF_SYLLABUS_UNKNOWN",
    ]);
    expect(policy.errors.actions.CONCEPT_GAP).toBe("re-teach + 3 new items in 48h");
    expect(Object.keys(policy.itemQualityFlags)).toEqual(["KEY_CHECK", "AMBIGUITY_REPORT", "MEMORISED", "EXPOSURE"]);
  });

  it("fails when an error tag has no action or an action has no tag", () => {
    expect(failureOf((d) => delete d.rules.error_actions.CONCEPT_GAP)).toEqual([expect.stringContaining("has no action for CONCEPT_GAP")]);
    expect(failureOf((d) => (d.rules.error_actions.NEW_TAG = "do something"))).toEqual([
      expect.stringContaining("NEW_TAG is not in error_taxonomy"),
    ]);
  });

  it("takes the values from the file, not from code", () => {
    const docs = realPolicyDocuments();
    docs.rules.mastery_model.bkt_defaults.p_slip = 0.05;
    docs.rules.mastery_model.states.MASTERED = ">= 0.85 with >= 6 attempts incl. >= 2 at D4+";
    docs.rules.spaced_repetition.exam_compression.rule = "interval = min(computed_interval, max(2, floor(days_to_exam / 4)))";
    docs.rules.mastery_model.states.DEVELOPING = "0.60-0.85";
    docs.blueprints.assessment_serving_schema.properties.status.const = "LIVE";
    const changed = parseStudyPolicy(docs.rules, docs.blueprints);
    expect(changed.bkt.pSlip).toBe(0.05);
    expect(changed.states).toMatchObject({ masteredFrom: 0.85, masteredMinAttempts: 6, masteredMinHardAttempts: 2, hardFrom: "D4" });
    expect(changed.srs).toMatchObject({ compressionMinDays: 2, compressionDivisor: 4 });
    expect(changed.serving.approvedStatus).toBe("LIVE");
  });
});

describe("parseStudyPolicy rejects changed wording instead of guessing", () => {
  it.each([
    ["mastery_model.states.MASTERED", (d: any) => (d.rules.mastery_model.states.MASTERED = ">= 0.80 after 4 attempts")],
    ["mastery_model.states.AUTOMATIC", (d: any) => (d.rules.mastery_model.states.AUTOMATIC = ">= 0.90 and fast")],
    ["mastery_model.states.LEARNING", (d: any) => (d.rules.mastery_model.states.LEARNING = "below 0.60")],
    ["mastery_model.decay", (d: any) => (d.rules.mastery_model.decay = "p_mastery decays slowly")],
    ["mastery_model.bkt_defaults.p_guess", (d: any) => (d.rules.mastery_model.bkt_defaults.p_guess = "0.2")],
    ["spaced_repetition.grades.3", (d: any) => (d.rules.spaced_repetition.grades["3"] = "correct and confident")],
    ["spaced_repetition.grades.1", (d: any) => (d.rules.spaced_repetition.grades["1"] = "wrong, recognised")],
    ["spaced_repetition.lapse_rule", (d: any) => (d.rules.spaced_repetition.lapse_rule = "grade 0 resets interval")],
    ["spaced_repetition.exam_compression.rule", (d: any) => (d.rules.spaced_repetition.exam_compression.rule = "interval = days_to_exam / 3")],
    ["dynamic_priority.formula", (d: any) => (d.rules.dynamic_priority.formula = "dynamic = static_priority_score x (1 - p)")],
    ["dynamic_priority.terms.section_gap_boost", (d: any) => (d.rules.dynamic_priority.terms.section_gap_boost = "1 + gap")],
    ["readiness.go_targets.every_section", (d: any) => (d.rules.readiness.go_targets.every_section = "65 percent")],
  ])("fails on new wording in %s", (field, edit) => {
    expect(failureOf(edit)).toEqual([expect.stringContaining(`${field}: unexpected wording`)]);
  });

  it("fails when thresholds no longer line up", () => {
    expect(failureOf((d) => (d.rules.mastery_model.states.DEVELOPING = "0.55-0.80"))).toEqual([
      expect.stringContaining("LEARNING ends at 0.6 but DEVELOPING starts at 0.55"),
    ]);
  });

  it("fails when topic practice would not count toward p_mastery", () => {
    const messages = failureOf((d) => {
      const counted: string[] = d.rules.mastery_model.evidence_sources.counts_toward_p_mastery;
      counted.splice(counted.indexOf("topic-wise practice sets"), 1);
    });
    expect(messages).toEqual([expect.stringContaining('must list "topic-wise practice sets" (topic_practice)')]);
  });

  it("fails when a diagnostic would count toward p_mastery", () => {
    const messages = failureOf((d) => d.rules.mastery_model.evidence_sources.counts_toward_p_mastery.push("Diagnostic Stage 1 (BP-DIAG-1)"));
    expect(messages).toEqual([expect.stringContaining("diagnostics never change p_mastery")]);
  });

  it("fails when a numeric parameter is out of range", () => {
    expect(failureOf((d) => (d.rules.mastery_model.bkt_defaults.p_slip = 1.5))[0]).toContain("p_slip");
  });
});

describe("activityCounts", () => {
  it("counts study activities and never the diagnostics, as listed in the file", () => {
    for (const activity of ["topic_practice", "srs_review", "mixed_practice", "sectional_mock", "full_mock"] as const) {
      expect(activityCounts(activity, policy)).toBe(true);
      expect(policy.evidence.counted).toContain(ACTIVITY_SOURCES[activity]);
    }
    expect(activityCounts("diagnostic_stage_1", policy)).toBe(false);
    expect(activityCounts("diagnostic_stage_2", policy)).toBe(false);
  });
});
