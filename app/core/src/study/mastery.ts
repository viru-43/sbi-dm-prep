import { type DayString, daysBetween, dayNumber } from "./dates.ts";
import { type Activity, activityCounts, DIFFICULTIES, type Difficulty, type StudyPolicy } from "./policy.ts";

/** One counted answer (diagnostic answers are never stored here). */
export interface MasteryAttempt {
  readonly difficulty: Difficulty;
  readonly correct: boolean;
  readonly responseTimeSec: number;
  readonly date: DayString;
}

/** Mastery of one microtopic. */
export interface MicrotopicMastery {
  readonly microtopicId: string;
  /** BKT p_mastery as of lastEvidenceDate, before any decay since then. */
  readonly pMastery: number;
  readonly attempts: readonly MasteryAttempt[];
  readonly lastEvidenceDate: DayString | null;
  /** SRS interval scheduled at this microtopic's most recent review; the decay half-life base. */
  readonly currentIntervalDays: number | null;
}

export interface Evidence {
  readonly activity: Activity;
  readonly correct: boolean;
  readonly difficulty: Difficulty;
  /** Option count the question was served with (4 or 5); sets p_guess. */
  readonly servedOptionCount: number;
  readonly responseTimeSec: number;
  readonly date: DayString;
}

export function initialMastery(microtopicId: string, policy: StudyPolicy): MicrotopicMastery {
  return { microtopicId, pMastery: policy.bkt.pInit, attempts: [], lastEvidenceDate: null, currentIntervalDays: null };
}

/** Records the interval the SRS just scheduled for one of this microtopic's items. */
export function withReviewInterval(state: MicrotopicMastery, intervalDays: number): MicrotopicMastery {
  if (!(intervalDays > 0)) throw new Error(`interval must be positive: ${intervalDays}`);
  return { ...state, currentIntervalDays: intervalDays };
}

/**
 * p_mastery after decay: it decays toward p_init with half-life = current SRS interval x the
 * multiplier from the rules, counted from the last evidence. Decay only lowers p_mastery; a
 * value at or below p_init is left as it is. Before any SRS interval exists, the first interval
 * of the review ladder is used.
 */
export function effectivePMastery(state: MicrotopicMastery, today: DayString, policy: StudyPolicy): number {
  const { pMastery, lastEvidenceDate } = state;
  const { pInit } = policy.bkt;
  if (lastEvidenceDate === null || pMastery <= pInit) return pMastery;
  const elapsed = daysBetween(lastEvidenceDate, today);
  if (elapsed <= 0) return pMastery;
  const interval = state.currentIntervalDays ?? policy.srs.initialIntervalsDays[0]!;
  const halfLife = interval * policy.decay.halfLifeIntervalMultiplier;
  return pInit + (pMastery - pInit) * 0.5 ** (elapsed / halfLife);
}

/**
 * Bounds that keep p_mastery off exactly 0 and 1. In floating point, enough correct answers
 * round p to 1.0, and Bayes can then never lower it again; the bounds keep later evidence able
 * to move it.
 */
export const P_MASTERY_BOUNDS = { min: 1e-6, max: 1 - 1e-6 } as const;

/**
 * One BKT step with a difficulty evidence weight w: the observation likelihoods are raised to
 * the power w (tempered Bayes), then the p_learn transition is applied. The result is kept
 * within P_MASTERY_BOUNDS.
 */
export function bktStep(
  p: number,
  correct: boolean,
  weight: number,
  params: { pSlip: number; pGuess: number; pLearn: number },
): number {
  const { pSlip, pGuess, pLearn } = params;
  const likelihoodIfMastered = (correct ? 1 - pSlip : pSlip) ** weight;
  const likelihoodIfNot = (correct ? pGuess : 1 - pGuess) ** weight;
  const posterior = (p * likelihoodIfMastered) / (p * likelihoodIfMastered + (1 - p) * likelihoodIfNot);
  const next = posterior + (1 - posterior) * pLearn;
  return Math.min(P_MASTERY_BOUNDS.max, Math.max(P_MASTERY_BOUNDS.min, next));
}

/**
 * Applies one answer to a microtopic's mastery. Answers from activities that do not count
 * (the diagnostics) return the state unchanged: they never change p_mastery and are not
 * counted as attempts. Decay since the last evidence is applied before the update.
 */
export function updateMastery(state: MicrotopicMastery, evidence: Evidence, policy: StudyPolicy): MicrotopicMastery {
  if (!activityCounts(evidence.activity, policy)) return state;
  if (!DIFFICULTIES.includes(evidence.difficulty)) throw new Error(`unknown difficulty: ${String(evidence.difficulty)}`);
  if (!policy.serving.allowedOptionCounts.includes(evidence.servedOptionCount)) {
    throw new Error(`served option count ${evidence.servedOptionCount} is not allowed`);
  }
  if (!(evidence.responseTimeSec >= 0)) throw new Error(`response time must be >= 0: ${evidence.responseTimeSec}`);
  dayNumber(evidence.date);
  if (state.lastEvidenceDate !== null && daysBetween(state.lastEvidenceDate, evidence.date) < 0) {
    throw new Error(`evidence dated ${evidence.date} is earlier than the last evidence ${state.lastEvidenceDate}`);
  }

  const start = effectivePMastery(state, evidence.date, policy);
  const pMastery = bktStep(start, evidence.correct, policy.difficultyWeights[evidence.difficulty], {
    pSlip: policy.bkt.pSlip,
    pGuess: policy.bkt.pGuessFromOptionCount(evidence.servedOptionCount),
    pLearn: policy.bkt.pLearn,
  });
  const attempt: MasteryAttempt = {
    difficulty: evidence.difficulty,
    correct: evidence.correct,
    responseTimeSec: evidence.responseTimeSec,
    date: evidence.date,
  };
  return { ...state, pMastery, attempts: [...state.attempts, attempt], lastEvidenceDate: evidence.date };
}

export const MASTERY_STATES = ["NOT_STARTED", "LEARNING", "DEVELOPING", "MASTERED", "AUTOMATIC"] as const;
export type MasteryState = (typeof MASTERY_STATES)[number];

function median(values: readonly number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 1 ? sorted[mid]! : (sorted[mid - 1]! + sorted[mid]!) / 2;
}

/**
 * The mastery state from p_mastery after decay and the counted attempts:
 * NOT_STARTED (no attempts), LEARNING, DEVELOPING, MASTERED (threshold plus the attempt rule)
 * and AUTOMATIC (MASTERED's conditions plus the higher threshold and median time limit).
 */
export function masteryState(state: MicrotopicMastery, today: DayString, policy: StudyPolicy): MasteryState {
  const { attempts } = state;
  if (attempts.length === 0) return "NOT_STARTED";
  const s = policy.states;
  const p = effectivePMastery(state, today, policy);
  if (p < s.developingFrom) return "LEARNING";

  const hardIndex = DIFFICULTIES.indexOf(s.hardFrom);
  const hardAttempts = attempts.filter((a) => DIFFICULTIES.indexOf(a.difficulty) >= hardIndex).length;
  const attemptRule = attempts.length >= s.masteredMinAttempts && hardAttempts >= s.masteredMinHardAttempts;
  if (p < s.masteredFrom || !attemptRule) return "DEVELOPING";

  const fast = median(attempts.map((a) => a.responseTimeSec)) <= s.automaticMaxMedianSeconds;
  return p >= s.automaticFrom && fast ? "AUTOMATIC" : "MASTERED";
}
