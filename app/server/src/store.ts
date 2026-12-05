import type { DatabaseSync } from "node:sqlite";
import {
  type Difficulty,
  initialMastery,
  type MasteryAttempt,
  type MicrotopicMastery,
  type ReviewCard,
  type ServingMode,
  type StudyPolicy,
} from "@sbi-dm/core";

export interface AttemptRow {
  readonly id: number;
  readonly item_id: string;
  readonly microtopic_id: string;
  readonly practice_set_id: string | null;
  readonly activity: string;
  readonly counts_toward_mastery: number;
  readonly mode: ServingMode;
  readonly item_status: string;
  readonly item_hash: string;
  readonly difficulty: string;
  readonly chosen: number;
  readonly chosen_original: number;
  readonly correct: number;
  readonly seconds: number;
  readonly confidence: string;
  readonly options_served: number;
  readonly grade: number;
  readonly study_date: string;
  readonly at: string;
  /** JSON of the review card before this attempt; null when the item had no card. */
  readonly card_before: string | null;
  readonly recognised_after_reveal: number;
}

/** A wrong attempt with its error tags, for the mistake log. */
export interface MistakeRow extends AttemptRow {
  readonly tags: string[];
}

export type NewAttempt = Omit<AttemptRow, "id">;

export interface FlagRow {
  readonly id: number;
  readonly item_id: string;
  readonly item_status: string;
  readonly item_hash: string;
  readonly flag: string;
  readonly note: string | null;
  readonly mode: ServingMode;
  readonly attempt_id: number | null;
  readonly at: string;
}

interface StateRow {
  microtopic_id: string;
  p_mastery: number;
  last_evidence_date: string | null;
  current_interval_days: number | null;
}

interface CardRow {
  item_id: string;
  microtopic_id: string;
  ease: number;
  interval_days: number;
  repetitions: number;
  lapses: number;
  due_date: string;
  leech: number;
  last_reviewed_at: string;
}

/** All SQL lives here. Values are always bound as parameters. */
export class Store {
  readonly db: DatabaseSync;

  constructor(db: DatabaseSync) {
    this.db = db;
  }

  // Lessons
  markStudied(lessonId: string, lessonRef: string, at: string): { studiedAt: string; alreadyStudied: boolean } {
    const existing = this.db.prepare("SELECT studied_at FROM lesson_progress WHERE lesson_id = ?").get(lessonId) as
      | { studied_at: string }
      | undefined;
    if (existing) return { studiedAt: existing.studied_at, alreadyStudied: true };
    this.db.prepare("INSERT INTO lesson_progress (lesson_id, lesson_ref, studied_at) VALUES (?, ?, ?)").run(lessonId, lessonRef, at);
    return { studiedAt: at, alreadyStudied: false };
  }

  studiedLessons(): Map<string, string> {
    const rows = this.db.prepare("SELECT lesson_id, studied_at FROM lesson_progress").all() as { lesson_id: string; studied_at: string }[];
    return new Map(rows.map((r) => [r.lesson_id, r.studied_at]));
  }

  // Attempts
  insertAttempt(a: NewAttempt): number {
    const result = this.db
      .prepare(
        `INSERT INTO attempts (item_id, microtopic_id, practice_set_id, activity, counts_toward_mastery, mode, item_status,
           item_hash, difficulty, chosen, chosen_original, correct, seconds, confidence, options_served, grade, study_date, at,
           card_before, recognised_after_reveal)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .run(
        a.item_id, a.microtopic_id, a.practice_set_id, a.activity, a.counts_toward_mastery, a.mode, a.item_status,
        a.item_hash, a.difficulty, a.chosen, a.chosen_original, a.correct, a.seconds, a.confidence, a.options_served,
        a.grade, a.study_date, a.at, a.card_before, a.recognised_after_reveal,
      );
    return Number(result.lastInsertRowid);
  }

  getAttempt(id: number): AttemptRow | undefined {
    return this.db.prepare("SELECT * FROM attempts WHERE id = ?").get(id) as AttemptRow | undefined;
  }

  attempts(): AttemptRow[] {
    return this.db.prepare("SELECT * FROM attempts ORDER BY id").all() as unknown as AttemptRow[];
  }

  /** Id of the item's most recent attempt. */
  latestAttemptId(itemId: string): number | null {
    const row = this.db.prepare("SELECT MAX(id) AS id FROM attempts WHERE item_id = ?").get(itemId) as { id: number | null };
    return row.id;
  }

  regradeAttempt(id: number, grade: number, recognised: boolean): void {
    this.db.prepare("UPDATE attempts SET grade = ?, recognised_after_reveal = ? WHERE id = ?").run(grade, recognised ? 1 : 0, id);
  }

  /** Wrong attempts, newest first, each with its error tags; only those with `tag` when given. */
  wrongAttempts(tag?: string): MistakeRow[] {
    const rows = this.db.prepare("SELECT * FROM attempts WHERE correct = 0 ORDER BY id DESC").all() as unknown as AttemptRow[];
    const tagRows = this.db.prepare("SELECT attempt_id, error_tag FROM mistakes ORDER BY id").all() as { attempt_id: number; error_tag: string }[];
    const tags = new Map<number, string[]>();
    for (const t of tagRows) tags.set(t.attempt_id, [...(tags.get(t.attempt_id) ?? []), t.error_tag]);
    return rows
      .map((r) => ({ ...r, tags: tags.get(r.id) ?? [] }))
      .filter((r) => tag === undefined || r.tags.includes(tag));
  }

  answeredItemIds(): Set<string> {
    const rows = this.db.prepare("SELECT DISTINCT item_id FROM attempts").all() as { item_id: string }[];
    return new Set(rows.map((r) => r.item_id));
  }

  // Mistakes
  addMistake(attemptId: number, errorTag: string, at: string): { alreadyTagged: boolean } {
    const result = this.db
      .prepare("INSERT OR IGNORE INTO mistakes (attempt_id, error_tag, tagged_at) VALUES (?, ?, ?)")
      .run(attemptId, errorTag, at);
    return { alreadyTagged: result.changes === 0 };
  }

  mistakes(attemptId: number): string[] {
    const rows = this.db.prepare("SELECT error_tag FROM mistakes WHERE attempt_id = ? ORDER BY id").all(attemptId) as { error_tag: string }[];
    return rows.map((r) => r.error_tag);
  }

  // Mastery
  getMastery(microtopicId: string, policy: StudyPolicy): MicrotopicMastery {
    const row = this.db.prepare("SELECT * FROM microtopic_state WHERE microtopic_id = ?").get(microtopicId) as StateRow | undefined;
    const attempts = (
      this.db
        .prepare(
          `SELECT difficulty, correct, seconds, study_date FROM attempts
           WHERE microtopic_id = ? AND counts_toward_mastery = 1 ORDER BY id`,
        )
        .all(microtopicId) as { difficulty: string; correct: number; seconds: number; study_date: string }[]
    ).map(
      (a): MasteryAttempt => ({ difficulty: a.difficulty as Difficulty, correct: a.correct === 1, responseTimeSec: a.seconds, date: a.study_date }),
    );
    if (!row) return { ...initialMastery(microtopicId, policy), attempts };
    return {
      microtopicId,
      pMastery: row.p_mastery,
      attempts,
      lastEvidenceDate: row.last_evidence_date,
      currentIntervalDays: row.current_interval_days,
    };
  }

  saveMastery(state: MicrotopicMastery, at: string): void {
    this.db
      .prepare(
        `INSERT INTO microtopic_state (microtopic_id, p_mastery, last_evidence_date, current_interval_days, updated_at)
         VALUES (?, ?, ?, ?, ?)
         ON CONFLICT (microtopic_id) DO UPDATE SET p_mastery = excluded.p_mastery,
           last_evidence_date = excluded.last_evidence_date,
           current_interval_days = excluded.current_interval_days,
           updated_at = excluded.updated_at`,
      )
      .run(state.microtopicId, state.pMastery, state.lastEvidenceDate, state.currentIntervalDays, at);
  }

  masteredMicrotopicIds(): string[] {
    const rows = this.db.prepare("SELECT microtopic_id FROM microtopic_state ORDER BY microtopic_id").all() as { microtopic_id: string }[];
    return rows.map((r) => r.microtopic_id);
  }

  // Review schedule
  getCard(itemId: string): ReviewCard | undefined {
    const row = this.db.prepare("SELECT * FROM review_schedule WHERE item_id = ?").get(itemId) as CardRow | undefined;
    return row ? toCard(row) : undefined;
  }

  saveCard(card: ReviewCard, microtopicId: string, at: string): void {
    this.db
      .prepare(
        `INSERT INTO review_schedule (item_id, microtopic_id, ease, interval_days, repetitions, lapses, due_date, leech, last_reviewed_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT (item_id) DO UPDATE SET ease = excluded.ease, interval_days = excluded.interval_days,
           repetitions = excluded.repetitions, lapses = excluded.lapses, due_date = excluded.due_date,
           leech = excluded.leech, last_reviewed_at = excluded.last_reviewed_at`,
      )
      .run(card.itemId, microtopicId, card.ease, card.intervalDays, card.repetitions, card.lapses, card.dueDate, card.leech ? 1 : 0, at);
  }

  /** Cards due on or before `today`, with their microtopic. */
  dueCards(today: string): { card: ReviewCard; microtopicId: string }[] {
    const rows = this.db.prepare("SELECT * FROM review_schedule WHERE due_date <= ? ORDER BY due_date, item_id").all(today) as unknown as CardRow[];
    return rows.map((r) => ({ card: toCard(r), microtopicId: r.microtopic_id }));
  }

  /** Due date of the microtopic's most recently reviewed item. */
  latestDueDate(microtopicId: string): string | null {
    const row = this.db
      .prepare("SELECT due_date FROM review_schedule WHERE microtopic_id = ? ORDER BY last_reviewed_at DESC, rowid DESC LIMIT 1")
      .get(microtopicId) as { due_date: string } | undefined;
    return row?.due_date ?? null;
  }

  // Flags
  addFlag(f: Omit<FlagRow, "id">): number {
    const result = this.db
      .prepare("INSERT INTO item_flags (item_id, item_status, item_hash, flag, note, mode, attempt_id, at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
      .run(f.item_id, f.item_status, f.item_hash, f.flag, f.note, f.mode, f.attempt_id, f.at);
    return Number(result.lastInsertRowid);
  }

  flags(): FlagRow[] {
    return this.db.prepare("SELECT * FROM item_flags ORDER BY id").all() as unknown as FlagRow[];
  }

  /** Items with an AMBIGUITY_REPORT flag: suspended until reviewed. */
  suspendedItemIds(): Set<string> {
    const rows = this.db.prepare("SELECT DISTINCT item_id FROM item_flags WHERE flag = 'AMBIGUITY_REPORT'").all() as { item_id: string }[];
    return new Set(rows.map((r) => r.item_id));
  }
}

function toCard(row: CardRow): ReviewCard {
  return {
    itemId: row.item_id,
    ease: row.ease,
    intervalDays: row.interval_days,
    repetitions: row.repetitions,
    lapses: row.lapses,
    dueDate: row.due_date,
    leech: row.leech === 1,
  };
}
