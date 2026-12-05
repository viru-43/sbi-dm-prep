-- 001_initial: study progress, attempts, mistakes, mastery, review schedule and item flags.
-- Content (lessons, items, rules) is never stored here: it is loaded from the verified files.

CREATE TABLE lesson_progress (
  lesson_id   TEXT PRIMARY KEY,          -- "0.3", "1.2"
  lesson_ref  TEXT NOT NULL,             -- "Bridge 0.3", "Lesson 1.2"
  studied_at  TEXT NOT NULL              -- ISO timestamp
) STRICT;

CREATE TABLE attempts (
  id                     INTEGER PRIMARY KEY,
  item_id                TEXT    NOT NULL,
  microtopic_id          TEXT    NOT NULL,
  practice_set_id        TEXT,
  activity               TEXT    NOT NULL,           -- e.g. topic_practice
  counts_toward_mastery  INTEGER NOT NULL CHECK (counts_toward_mastery IN (0, 1)),
  mode                   TEXT    NOT NULL CHECK (mode IN ('production', 'pilot_review')),
  item_status            TEXT    NOT NULL,           -- status of the item when it was answered
  item_hash              TEXT    NOT NULL CHECK (length(item_hash) = 64),
  difficulty             TEXT    NOT NULL,
  chosen                 INTEGER NOT NULL CHECK (chosen >= 0),           -- index in the options as served
  chosen_original        INTEGER NOT NULL CHECK (chosen_original >= 0),  -- index in the authored options
  correct                INTEGER NOT NULL CHECK (correct IN (0, 1)),
  seconds                REAL    NOT NULL CHECK (seconds >= 0),
  confidence             TEXT    NOT NULL CHECK (confidence IN ('sure', 'unsure', 'guess')),
  options_served         INTEGER NOT NULL CHECK (options_served >= 2),
  grade                  INTEGER NOT NULL CHECK (grade BETWEEN 0 AND 4),
  study_date             TEXT    NOT NULL,           -- learner's local date, YYYY-MM-DD
  at                     TEXT    NOT NULL            -- ISO timestamp
) STRICT;

CREATE INDEX attempts_by_item ON attempts (item_id);
CREATE INDEX attempts_by_microtopic ON attempts (microtopic_id, counts_toward_mastery);

CREATE TABLE mistakes (
  id          INTEGER PRIMARY KEY,
  attempt_id  INTEGER NOT NULL REFERENCES attempts (id),
  error_tag   TEXT    NOT NULL,
  tagged_at   TEXT    NOT NULL,
  UNIQUE (attempt_id, error_tag)
) STRICT;

CREATE TABLE microtopic_state (
  microtopic_id          TEXT PRIMARY KEY,
  p_mastery              REAL NOT NULL CHECK (p_mastery > 0 AND p_mastery < 1),
  last_evidence_date     TEXT,
  current_interval_days  REAL,
  updated_at             TEXT NOT NULL
) STRICT;

CREATE TABLE review_schedule (
  item_id           TEXT    PRIMARY KEY,
  microtopic_id     TEXT    NOT NULL,
  ease              REAL    NOT NULL,
  interval_days     INTEGER NOT NULL CHECK (interval_days >= 1),
  repetitions       INTEGER NOT NULL CHECK (repetitions >= 0),
  lapses            INTEGER NOT NULL CHECK (lapses >= 0),
  due_date          TEXT    NOT NULL,
  leech             INTEGER NOT NULL CHECK (leech IN (0, 1)),
  last_reviewed_at  TEXT    NOT NULL
) STRICT;

CREATE INDEX review_schedule_by_microtopic ON review_schedule (microtopic_id, last_reviewed_at);

CREATE TABLE item_flags (
  id           INTEGER PRIMARY KEY,
  item_id      TEXT    NOT NULL,
  item_status  TEXT    NOT NULL,
  item_hash    TEXT    NOT NULL CHECK (length(item_hash) = 64),
  flag         TEXT    NOT NULL,
  note         TEXT,
  mode         TEXT    NOT NULL CHECK (mode IN ('production', 'pilot_review')),
  attempt_id   INTEGER REFERENCES attempts (id),
  at           TEXT    NOT NULL
) STRICT;

CREATE INDEX item_flags_by_item ON item_flags (item_id, flag);
