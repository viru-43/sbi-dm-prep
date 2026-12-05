import { addDays, type DayString, daysBetween, dayNumber } from "./dates.ts";
import type { StudyPolicy } from "./policy.ts";

export type Grade = 0 | 1 | 2 | 3 | 4;
/** Self-rated confidence; only "sure" counts as confident. */
export type Confidence = "sure" | "unsure" | "guess";

export interface ReviewResponse {
  readonly correct: boolean;
  readonly confidence: Confidence;
  readonly responseTimeSec: number;
  /** For a wrong answer: the learner recognised the right answer once it was shown. */
  readonly recognisedAfterReveal?: boolean;
}

/**
 * The SM-2 grade from the rules file:
 * 4 correct, sure and within the fast limit; 3 correct, sure and within the confident limit;
 * 2 any other correct answer (low confidence, or slower than the grade 3 limit);
 * 1 wrong but recognised after seeing the answer; 0 wrong.
 */
export function gradeResponse(response: ReviewResponse, policy: StudyPolicy): Grade {
  if (!(response.responseTimeSec >= 0)) throw new Error(`response time must be >= 0: ${response.responseTimeSec}`);
  if (!response.correct) return response.recognisedAfterReveal ? 1 : 0;
  const sure = response.confidence === "sure";
  if (sure && response.responseTimeSec <= policy.srs.fastSeconds) return 4;
  if (sure && response.responseTimeSec <= policy.srs.confidentSeconds) return 3;
  return 2;
}

/** SRS state of one review item. */
export interface ReviewCard {
  readonly itemId: string;
  readonly ease: number;
  /** Interval last scheduled, in days (0 before the first review). */
  readonly intervalDays: number;
  /** Consecutive successful reviews since the last lapse. */
  readonly repetitions: number;
  readonly lapses: number;
  readonly dueDate: DayString | null;
  /** Suspended for concept repair once lapses reach the leech threshold. */
  readonly leech: boolean;
}

export interface ScheduleResult {
  readonly card: ReviewCard;
  /** True when the grade is a lapse: the rules say an error tag must be logged. */
  readonly lapse: boolean;
}

export function newCard(itemId: string, policy: StudyPolicy): ReviewCard {
  return { itemId, ease: policy.srs.ease.start, intervalDays: 0, repetitions: 0, lapses: 0, dueDate: null, leech: false };
}

/** Exam-date compression: min(interval, max(min, floor(days_to_exam / divisor))). */
export function compressInterval(intervalDays: number, reviewDate: DayString, examDate: DayString, policy: StudyPolicy): number {
  const daysToExam = daysBetween(reviewDate, examDate);
  const cap = Math.max(policy.srs.compressionMinDays, Math.floor(daysToExam / policy.srs.compressionDivisor));
  return Math.min(intervalDays, cap);
}

/**
 * Schedules the next review (SM-2 variant). The ease moves by the grade's delta, clamped to
 * [min, max]. A lapse (grade <= the lapse limit) resets the interval to the reset value and the
 * success count to 0. A success climbs the initial interval ladder, then grows by the new ease.
 * With an exam date, exam-date compression caps every interval.
 */
export function scheduleReview(
  card: ReviewCard,
  grade: Grade,
  when: { reviewDate: DayString; examDate?: DayString },
  policy: StudyPolicy,
): ScheduleResult {
  if (![0, 1, 2, 3, 4].includes(grade)) throw new Error(`grade must be 0-4: ${grade}`);
  dayNumber(when.reviewDate);
  const srs = policy.srs;
  const ease = Math.min(srs.ease.max, Math.max(srs.ease.min, card.ease + srs.ease.onGrade[grade]));
  const lapse = grade <= srs.lapseMaxGrade;

  let repetitions: number;
  let interval: number;
  if (lapse) {
    repetitions = 0;
    interval = srs.lapseResetDays;
  } else {
    repetitions = card.repetitions + 1;
    const ladder = srs.initialIntervalsDays;
    interval = repetitions <= ladder.length ? ladder[repetitions - 1]! : Math.max(1, Math.round(card.intervalDays * ease));
  }
  if (when.examDate !== undefined) interval = compressInterval(interval, when.reviewDate, when.examDate, policy);

  const lapses = card.lapses + (lapse ? 1 : 0);
  return {
    lapse,
    card: {
      itemId: card.itemId,
      ease,
      intervalDays: interval,
      repetitions,
      lapses,
      dueDate: addDays(when.reviewDate, interval),
      leech: card.leech || lapses >= srs.leechLapses,
    },
  };
}
