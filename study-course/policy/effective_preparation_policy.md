# Effective preparation policy (study-first)

**Override:** SC-RR-OVERRIDE-1 v1.0, adopted by Virendra on 5 December 2026.
**Machine-readable:**
- `revision_rules_effective.json` is the configuration the platform must use. It is generated, so do not edit it by hand.
- `revision_rules_override_v1.json` is the versioned override.
- `build_effective_rules.py` builds the effective file from the frozen base plus the override.

**Frozen base:** `academic-handoff/revision_rules.json` v1.1.1, sha256 `c4bde3fe…872d`. It is byte-identical to the approved zip and is never edited.

> The objective: you study first, practise after learning, and use assessments to measure and improve your preparation, not to decide whether you are allowed to study.

## 1. Precedence

| Rank | Layer | Governs |
|---|---|---|
| 1 | Official SBI syllabus and notification (SRC-001) | Scope and exam pattern |
| 2 | Approved academic package v1.1.1 | Taxonomy (50 bullets, 391 micro-topics, classifications, tiers, ceilings, estimates), evidence, foundational rules (mastery thresholds, retention, SRS, error taxonomy, time budget, mock limits) |
| 3 | Study-course policy override (this policy) | Learner workflow and preparation sequence. It wins over layer-2 *workflow* statements and never changes layer-2 taxonomy or evidence |
| 4 | Diagnostic blueprints (BP-DIAG-1, BP-DIAG-2) | Optional assessment mechanisms only |

## 2. Preparation sequence

1. **Study lessons in the recommended learning order.** This is `course_structure.md` §5.2: Section ii first, and Section 1 taught in full later.
2. **Complete topic-specific practice after learning.** Do one practice set per unit, after that unit's lessons.
3. **Review answers and explanations.**
4. **Record mistakes and revise weak concepts.** Use the error tags, error actions and spaced repetition.
5. **Progress to mixed-topic practice and full mocks.** Mixed practice draws on units already studied. Full mocks stay within the 300 min/week block, with at most 2 full PK mocks a week.

Every lesson is always available. No rule locks, hides, removes or skips a lesson or module.

## 3. Diagnostics (optional)

- Stage 1 and Stage 2 can be taken at any time: before, during or after study, or never.
- They **must not**:
  - be required before studying;
  - lock or hide material;
  - skip topics or modules automatically;
  - establish mastery on their own.
- **They may be used for:**
  - self-check and personal analytics;
  - a tie-break in revision order among equally due items of topics you have already studied (WEAK first, then UNCERTAIN);
  - suggestions you can ignore.
- **How the results are stored:** as a separate `diagnostic_signal`. They never change `p_mastery`. Mastery comes only from topic practice, spaced review, mixed practice, sectionals and full mocks.

## 4. What changed in the rules, and why

The change is limited to genuine conflicts. Nothing else changed.

| Rule | Frozen v1.1.1 | Effective | Why |
|---|---|---|---|
| `short_runway_mode.rules` | 2: Run Stage 1 in days 1–2 and Stage 2 in days 2–7. 3: Teaching order is dynamic priority after the diagnostic. 4: P1 before P2 everywhere | Rule 1 (skip PH-1) is kept. Study-first sequence added. Diagnostics are optional. Teaching order is the recommended sequence; dynamic priority schedules revision only. Inside a module, lessons follow prerequisite order, and P1-first applies to the time-short pass and to revision | The frozen rules make the diagnostic mandatory and let it set the teaching order. Global P1-first can break prerequisite order inside a module |
| `mastery_model.initialisation` | Mastery is initialised from the two-stage diagnostic. `stage1_to_prior` moves p_init to 0.40/0.25/0.15 | p_init is 0.25 for every micro-topic. BKT is updated only from post-study evidence. Diagnostic results are a separate signal | Diagnostics must not establish mastery |
| `mastery_model.evidence_sources` | Not present | Added: what counts toward mastery, and that diagnostics are excluded | Makes the change above testable |
| `coverage_feasibility.consequence` | "The diagnostic is therefore essential … topics shown as known get practice items only" | The shortfall is shown openly; nothing is auto-skipped; a time-short pass is the learner's choice | Conflicts with no automatic skipping |
| `dynamic_priority.study_first_application` | Not present | Added: applies to revision of studied topics; diagnostic signal is a tie-break only | Formula and terms unchanged |
| `scheduling_access_rule` | Not present | Added: no scheduling rule hides or locks a lesson. "P1 gaps" in PH-4 comes from practice evidence | Phases unchanged |
| `study_first_policy`, `assessment_policy`, `precedence`, `handoff_statements_superseded` | Not present | Added | Decision points 3, 4 and 6. Superseded handoff and blueprint statements are listed explicitly |

**Preserved byte-for-byte as values**:
- time budget (930 min/week, the templates, the 300 min mock block);
- mastery thresholds (MASTERED ≥ 0.80 with ≥ 4 attempts incl. ≥ 1 at D3+), BKT defaults, difficulty weights and decay (retention);
- SM-2 intervals 1/3/7/14/30 with exam compression, and leech rules;
- error taxonomy and actions;
- interleaving and contrast pairs;
- all four phases, including the 0.32 mock share and full mocks per week;
- readiness;
- the dynamic-priority formula;
- single-user analytics.

Validator check G04 tests all 31 preserved paths.

**Blueprint statements not applied, while `mock_blueprints.json` stays unchanged:**
- `stage1_to_prior`;
- BP-DIAG-2 "seeds BKT";
- BP-DIAG-2 "route the bullet to lessons", which becomes a suggestion only;
- the 4-week plan's "W1 Diagnostic Stage 1 (95 min)". If you skip the diagnostic, that time goes to sectionals or mock review.

When you do take a diagnostic, its item rules, timing and statuses apply unchanged.
