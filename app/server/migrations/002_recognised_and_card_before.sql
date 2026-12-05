-- 002: lets a wrong answer be regraded after the review screen.
-- card_before: JSON of the item's review card before this attempt (NULL when the item had no card yet),
--   so the attempt can be rescheduled from the same starting point.
-- recognised_after_reveal: 1 when the learner said they recognised the answer once it was shown (grade 1, not 0).

ALTER TABLE attempts ADD COLUMN card_before TEXT;
ALTER TABLE attempts ADD COLUMN recognised_after_reveal INTEGER NOT NULL DEFAULT 0 CHECK (recognised_after_reveal IN (0, 1));
