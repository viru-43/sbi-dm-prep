import { z } from "zod";
import { type ContentIssue, throwIfIssues, zodIssues } from "../content/errors.ts";
import { CONTENT_PATHS } from "../content/paths.ts";

/**
 * Every study-engine parameter, read from study-course/policy/revision_rules_effective.json
 * (and the serving parameters from mock_blueprints.json). Rules written as prose are parsed
 * with strict patterns: if the wording changes, parsing fails instead of guessing.
 */
export interface StudyPolicy {
  readonly bkt: {
    readonly pInit: number;
    readonly pLearn: number;
    readonly pSlip: number;
    /** p_guess = 1 / served option count. */
    readonly pGuessFromOptionCount: (optionCount: number) => number;
  };
  readonly difficultyWeights: Readonly<Record<Difficulty, number>>;
  readonly states: {
    readonly developingFrom: number;
    readonly masteredFrom: number;
    readonly masteredMinAttempts: number;
    readonly masteredMinHardAttempts: number;
    readonly hardFrom: Difficulty;
    readonly automaticFrom: number;
    readonly automaticMaxMedianSeconds: number;
  };
  readonly evidence: {
    readonly counted: readonly string[];
    readonly excluded: readonly string[];
  };
  readonly decay: { readonly halfLifeIntervalMultiplier: number };
  readonly srs: {
    readonly fastSeconds: number;
    readonly confidentSeconds: number;
    readonly slowSeconds: number;
    readonly initialIntervalsDays: readonly number[];
    readonly ease: {
      readonly start: number;
      readonly min: number;
      readonly max: number;
      readonly onGrade: readonly [number, number, number, number, number];
    };
    readonly lapseMaxGrade: number;
    readonly lapseResetDays: number;
    readonly compressionMinDays: number;
    readonly compressionDivisor: number;
    readonly leechLapses: number;
  };
  readonly priority: {
    readonly overdueWeight: number;
    readonly targetSectionAccuracy: number;
    readonly sectionGapMocks: number;
  };
  readonly serving: {
    readonly approvedStatus: string;
    readonly allowedOptionCounts: readonly number[];
    readonly defaultOptionCount: number;
  };
  /** error_taxonomy and the error_actions text for each tag. */
  readonly errors: {
    readonly taxonomy: readonly string[];
    readonly actions: Readonly<Record<string, string>>;
  };
  /** single_user_analytics.item_quality_flags_single_user: flag name to its rule text. */
  readonly itemQualityFlags: Readonly<Record<string, string>>;
}

export const DIFFICULTIES = ["D1", "D2", "D3", "D4", "D5"] as const;
export type Difficulty = (typeof DIFFICULTIES)[number];

/**
 * The app's activities and the evidence-source names the rules file uses for them. Serving
 * mode plays no part: topic practice on DRAFT_FOR_REVIEW items in pilot_review mode is still
 * "topic-wise practice sets" and counts toward p_mastery.
 */
export const ACTIVITY_SOURCES = {
  topic_practice: "topic-wise practice sets",
  srs_review: "spaced-repetition reviews",
  mixed_practice: "mixed practice",
  sectional_mock: "sectional mocks",
  full_mock: "full mocks",
  diagnostic_stage_1: "Diagnostic Stage 1 (BP-DIAG-1)",
  diagnostic_stage_2: "Diagnostic Stage 2 (BP-DIAG-2)",
} as const;
export type Activity = keyof typeof ACTIVITY_SOURCES;

/** Activities that must count toward p_mastery, and those that must never count. */
const MUST_COUNT: readonly Activity[] = ["topic_practice", "srs_review", "mixed_practice", "sectional_mock", "full_mock"];
const MUST_NOT_COUNT: readonly Activity[] = ["diagnostic_stage_1", "diagnostic_stage_2"];

/** Whether an activity's answers update p_mastery and count as attempts. */
export function activityCounts(activity: Activity, policy: StudyPolicy): boolean {
  const source = ACTIVITY_SOURCES[activity];
  if (source === undefined) throw new Error(`unknown activity: ${String(activity)}`);
  if (policy.evidence.counted.includes(source)) return true;
  if (policy.evidence.excluded.includes(source)) return false;
  throw new Error(`activity ${activity} (${source}) is in neither evidence list`);
}

const probability = z.number().gt(0).lt(1);
const positive = z.number().positive();

const rulesSchema = z.looseObject({
  mastery_model: z.looseObject({
    bkt_defaults: z.looseObject({ p_init: probability, p_learn: probability, p_slip: probability, p_guess: z.string() }),
    difficulty_evidence_weight: z.strictObject({ D1: positive, D2: positive, D3: positive, D4: positive, D5: positive }),
    states: z.strictObject({
      NOT_STARTED: z.string(),
      LEARNING: z.string(),
      DEVELOPING: z.string(),
      MASTERED: z.string(),
      AUTOMATIC: z.string(),
    }),
    decay: z.string(),
    evidence_sources: z.looseObject({
      counts_toward_p_mastery: z.array(z.string()).min(1),
      excluded: z.array(z.string()),
    }),
  }),
  spaced_repetition: z.looseObject({
    grades: z.strictObject({ 0: z.string(), 1: z.string(), 2: z.string(), 3: z.string(), 4: z.string() }),
    initial_intervals_days: z.array(z.int().positive()).min(1),
    ease: z.looseObject({
      start: positive,
      min: positive,
      max: positive,
      on_grade: z.strictObject({ 0: z.number(), 1: z.number(), 2: z.number(), 3: z.number(), 4: z.number() }),
    }),
    lapse_rule: z.string(),
    exam_compression: z.looseObject({ rule: z.string() }),
    leech: z.looseObject({ threshold_lapses: z.int().positive() }),
  }),
  dynamic_priority: z.looseObject({
    formula: z.string(),
    terms: z.looseObject({ overdue_ratio: z.string(), section_gap_boost: z.string() }),
  }),
  readiness: z.looseObject({ go_targets: z.looseObject({ every_section: z.string() }) }),
  error_taxonomy: z.array(z.string().min(1)).min(1),
  error_actions: z.record(z.string(), z.string().min(1)),
  single_user_analytics: z.looseObject({
    item_quality_flags_single_user: z.record(z.string(), z.string().min(1)),
  }),
});

const blueprintsSchema = z.looseObject({
  global_defaults: z.looseObject({
    options_per_question: z.looseObject({ default: z.int(), allowed: z.array(z.int().min(2)).min(1) }),
  }),
  assessment_serving_schema: z.looseObject({
    properties: z.looseObject({ status: z.looseObject({ const: z.string().min(1) }) }),
  }),
});

const NUM = String.raw`(\d+(?:\.\d+)?)`;

/**
 * Builds the StudyPolicy from the raw rules and blueprints documents. Throws one
 * ContentLoadError listing every field whose value or wording is not as expected.
 */
export function parseStudyPolicy(
  rulesDocument: unknown,
  blueprintsDocument: unknown,
  paths: { rules: string; blueprints: string } = { rules: CONTENT_PATHS.revisionRules, blueprints: CONTENT_PATHS.mockBlueprints },
): StudyPolicy {
  const rulesParsed = rulesSchema.safeParse(rulesDocument);
  const blueprintsParsed = blueprintsSchema.safeParse(blueprintsDocument);
  const shapeIssues = [
    ...(rulesParsed.success ? [] : zodIssues(rulesParsed.error, paths.rules)),
    ...(blueprintsParsed.success ? [] : zodIssues(blueprintsParsed.error, paths.blueprints)),
  ];
  throwIfIssues(shapeIssues);
  const r = rulesParsed.data!;
  const b = blueprintsParsed.data!;

  const issues: ContentIssue[] = [];
  const bad = (field: string, message: string) => issues.push({ code: "SCHEMA_ERROR", path: paths.rules, message: `${field}: ${message}` });

  /** Matches `text` against `pattern` (whole string) and returns the numeric captures, or reports the field. */
  const numbers = (field: string, text: string, pattern: string): number[] => {
    const match = new RegExp(`^${pattern}$`).exec(text);
    if (!match) {
      bad(field, `unexpected wording "${text}"`);
      return [];
    }
    return match.slice(1).map(Number);
  };
  const exact = (field: string, text: string, expected: string) => {
    if (text !== expected) bad(field, `unexpected wording "${text}", expected "${expected}"`);
  };

  const mm = r.mastery_model;
  const sr = r.spaced_repetition;
  const dp = r.dynamic_priority;

  // BKT: p_guess is a formula on the served option count.
  if (!/^1\/options_per_question\b/.test(mm.bkt_defaults.p_guess)) {
    bad("mastery_model.bkt_defaults.p_guess", `unexpected wording "${mm.bkt_defaults.p_guess}"`);
  }

  // Mastery states.
  const S = mm.states;
  exact("mastery_model.states.NOT_STARTED", S.NOT_STARTED, "no attempts");
  const [learningBelow] = numbers("mastery_model.states.LEARNING", S.LEARNING, `p_mastery < ${NUM}`);
  const [developingFrom, developingBelow] = numbers("mastery_model.states.DEVELOPING", S.DEVELOPING, `${NUM}-${NUM}`);
  const mastered = numbers(
    "mastery_model.states.MASTERED",
    S.MASTERED,
    String.raw`>= ${NUM} with >= (\d+) attempts incl\. >= (\d+) at D([1-5])\+`,
  );
  const [automaticFrom, automaticMaxMedianSeconds] = numbers(
    "mastery_model.states.AUTOMATIC",
    S.AUTOMATIC,
    String.raw`>= ${NUM} and median response time <= ${NUM} s`,
  );
  const [masteredFrom, masteredMinAttempts, masteredMinHardAttempts, hardLevel] = mastered;
  if (learningBelow !== undefined && developingFrom !== undefined && learningBelow !== developingFrom) {
    bad("mastery_model.states", `LEARNING ends at ${learningBelow} but DEVELOPING starts at ${developingFrom}`);
  }
  if (developingBelow !== undefined && masteredFrom !== undefined && developingBelow !== masteredFrom) {
    bad("mastery_model.states", `DEVELOPING ends at ${developingBelow} but MASTERED starts at ${masteredFrom}`);
  }
  if (masteredFrom !== undefined && automaticFrom !== undefined && automaticFrom < masteredFrom) {
    bad("mastery_model.states", "AUTOMATIC starts below MASTERED");
  }

  // Decay.
  const [halfLifeIntervalMultiplier] = numbers(
    "mastery_model.decay",
    mm.decay,
    String.raw`p_mastery decays toward p_init with half-life = current SRS interval x ${NUM} if not reviewed`,
  );

  // Evidence sources: every app activity must map to a listed source, on the right side.
  const counted = mm.evidence_sources.counts_toward_p_mastery;
  const excluded = mm.evidence_sources.excluded;
  for (const activity of MUST_COUNT) {
    if (!counted.includes(ACTIVITY_SOURCES[activity])) {
      bad("mastery_model.evidence_sources.counts_toward_p_mastery", `must list "${ACTIVITY_SOURCES[activity]}" (${activity})`);
    }
  }
  for (const activity of MUST_NOT_COUNT) {
    if (!excluded.includes(ACTIVITY_SOURCES[activity])) {
      bad("mastery_model.evidence_sources.excluded", `must list "${ACTIVITY_SOURCES[activity]}" (${activity})`);
    }
    if (counted.includes(ACTIVITY_SOURCES[activity])) {
      bad("mastery_model.evidence_sources.counts_toward_p_mastery", `must not list "${ACTIVITY_SOURCES[activity]}": diagnostics never change p_mastery`);
    }
  }

  // SRS grades.
  const G = sr.grades;
  exact("spaced_repetition.grades.0", G[0], "wrong");
  exact("spaced_repetition.grades.1", G[1], "wrong but recognised answer after seeing it");
  const [slowSeconds] = numbers("spaced_repetition.grades.2", G[2], `correct with low confidence or > ${NUM} s`);
  const [confidentSeconds] = numbers("spaced_repetition.grades.3", G[3], `correct, confident, <= ${NUM} s`);
  const [fastSeconds] = numbers("spaced_repetition.grades.4", G[4], String.raw`correct, fast \(<= ${NUM} s\), confident`);
  if (fastSeconds !== undefined && confidentSeconds !== undefined && slowSeconds !== undefined &&
      !(fastSeconds < confidentSeconds && confidentSeconds < slowSeconds)) {
    bad("spaced_repetition.grades", "time limits must rise from grade 4 to grade 3 to grade 2");
  }

  const [lapseMaxGrade, lapseResetDays] = numbers(
    "spaced_repetition.lapse_rule",
    sr.lapse_rule,
    String.raw`grade <= (\d) resets interval to (\d+) days? and logs an error tag`,
  );
  const [compressionMinDays, compressionDivisor] = numbers(
    "spaced_repetition.exam_compression.rule",
    sr.exam_compression.rule,
    String.raw`interval = min\(computed_interval, max\((\d+), floor\(days_to_exam / (\d+)\)\)\)`,
  );
  const ease = sr.ease;
  if (!(ease.min <= ease.start && ease.start <= ease.max)) bad("spaced_repetition.ease", "start must lie between min and max");

  // Dynamic priority.
  const [overdueWeight] = numbers(
    "dynamic_priority.formula",
    dp.formula,
    String.raw`dynamic = static_priority_score x \(1 - p_mastery_effective\) x \(1 \+ ${NUM} x overdue_ratio\) x section_gap_boost`,
  );
  exact("dynamic_priority.terms.overdue_ratio", dp.terms.overdue_ratio, "min(1, days_overdue / current_interval)");
  const [sectionGapMocks] = numbers(
    "dynamic_priority.terms.section_gap_boost",
    dp.terms.section_gap_boost,
    String.raw`1 \+ max\(0, target_section_accuracy - recent_section_accuracy\), from the last (\d+) mocks`,
  );
  const [targetPercent] = numbers("readiness.go_targets.every_section", r.readiness.go_targets.every_section, String.raw`>= ${NUM}% accuracy`);

  // Error tags: every tag needs an action, and every action a tag.
  const taxonomy = r.error_taxonomy;
  const actionTags = Object.keys(r.error_actions);
  if (new Set(taxonomy).size !== taxonomy.length) bad("error_taxonomy", "lists a tag twice");
  for (const tag of taxonomy) if (!actionTags.includes(tag)) bad("error_actions", `has no action for ${tag}`);
  for (const tag of actionTags) if (!taxonomy.includes(tag)) bad("error_actions", `${tag} is not in error_taxonomy`);

  // Serving, from mock_blueprints.json.
  const options = b.global_defaults.options_per_question;
  if (!options.allowed.includes(options.default)) {
    issues.push({ code: "SCHEMA_ERROR", path: paths.blueprints, message: "global_defaults.options_per_question.default is not in allowed" });
  }

  throwIfIssues(issues);

  return {
    bkt: {
      pInit: mm.bkt_defaults.p_init,
      pLearn: mm.bkt_defaults.p_learn,
      pSlip: mm.bkt_defaults.p_slip,
      pGuessFromOptionCount: (optionCount) => 1 / optionCount,
    },
    difficultyWeights: mm.difficulty_evidence_weight,
    states: {
      developingFrom: developingFrom!,
      masteredFrom: masteredFrom!,
      masteredMinAttempts: masteredMinAttempts!,
      masteredMinHardAttempts: masteredMinHardAttempts!,
      hardFrom: `D${hardLevel!}` as Difficulty,
      automaticFrom: automaticFrom!,
      automaticMaxMedianSeconds: automaticMaxMedianSeconds!,
    },
    evidence: { counted, excluded },
    decay: { halfLifeIntervalMultiplier: halfLifeIntervalMultiplier! },
    srs: {
      fastSeconds: fastSeconds!,
      confidentSeconds: confidentSeconds!,
      slowSeconds: slowSeconds!,
      initialIntervalsDays: sr.initial_intervals_days,
      ease: {
        start: ease.start,
        min: ease.min,
        max: ease.max,
        onGrade: [ease.on_grade[0], ease.on_grade[1], ease.on_grade[2], ease.on_grade[3], ease.on_grade[4]],
      },
      lapseMaxGrade: lapseMaxGrade!,
      lapseResetDays: lapseResetDays!,
      compressionMinDays: compressionMinDays!,
      compressionDivisor: compressionDivisor!,
      leechLapses: sr.leech.threshold_lapses,
    },
    priority: {
      overdueWeight: overdueWeight!,
      targetSectionAccuracy: targetPercent! / 100,
      sectionGapMocks: sectionGapMocks!,
    },
    serving: {
      approvedStatus: b.assessment_serving_schema.properties.status.const,
      allowedOptionCounts: options.allowed,
      defaultOptionCount: options.default,
    },
    errors: { taxonomy, actions: r.error_actions },
    itemQualityFlags: r.single_user_analytics.item_quality_flags_single_user,
  };
}
