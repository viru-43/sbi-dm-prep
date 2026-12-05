# CHANGELOG: SBI DM academic handoff package

## Study course: source_register.csv only (5 December 2026)

The study course (`study-course/`) changed only `source_register.csv` in this package. No other package file was touched, and the package version stays 1.1.1. Full details are in `study-course/CHANGELOG.md`.

| Pass | Change to source_register.csv |
|---|---|
| Study course pilot v1 | Appended SRC-087 to SRC-120 (34 sources for module M09), access_status ACCESSED_STUDY_PILOT_M09. Existing rows byte-identical. |
| Study course pilot v1.1 (Virendra's M09 review) | Appended SRC-121 to SRC-128 (8 sources: OpenAI and Gemini instruction roles, and the foundations bridge). SRC-083 access_status corrected from ACCESSED_V1.1.1 to ACCESSED_DIAG_V1.1_DRAFT (it was added in the diagnostic v1.1-draft pass, as noted in the hardening report). Re-access details appended to the notes of SRC-057, 060, 062, 084, 086, 087 and 092, with old text kept as the prefix. All other rows byte-identical; CRLF kept. Register now has 128 entries. |

## Diagnostic Stage 1 v1.2-draft (4–5 December 2026)

Diagnostic-only corrections on top of the approved v1.1.1 package. The rest of the package was not regenerated. All 50 items stay `DRAFT_FOR_REVIEW`. Nothing is approved or activated, and no bulk questions were generated.

### v1.1-draft (from Virendra's audit of v1.1.1 and the Stage 1 diagnostic)
| Item | Change |
|---|---|
| IT-00024 (S2.D.1.03) | Replaced with a general local versus global explainability question. No recall of the RBI FREE-AI Sutras is needed. Cites SRC-083. |
| IT-00035 (S3.B.5.01) | Reworked to test general enterprise API integration (documented, versioned, authenticated API). No gRPC or .proto detail. |
| IT-00019 (S2.B.3.02) | Faithfulness defined in the stem; no Ragas formula needed. Superseded in v1.2-draft. |
| IT-00012 | Wording refined: subword units *greatly reduce* unknown-token cases rather than removing them. |
| IT-00037 (S3.C.2.02) | Kept; `standards_detail_flag` and `standards_detail_note` added (exact WCAG 2.2 SC 1.4.3 threshold). A miss on this item alone gives UNCERTAIN, not WEAK. |
| All items | `four_option_variant` added: options minus `drop_if_4`, seeded shuffle (`IT-nnnnn-4opt`), answer index recalculated, key placed at a balanced position (A 13, B 13, C 12, D 12). |

### v1.2-draft (final targeted pass)
| Item / file | Change |
|---|---|
| IT-00019 (S2.B.3.02) | Rewritten as a framework-neutral question: an answer with one claim not supported by the retrieved context (though true in the real world) is not fully faithful. No numeric score. Cites SRC-084 and SRC-059; SRC-063 (Ragas) no longer cited. |
| IT-00020 (S2.C.1.02) | Rewritten as a general agent loop question (plan, call tool, observe result, decide next step). ReAct not named. Cites SRC-085; SRC-064 no longer cited. |
| IT-00038 (S3.C.3.02) | Question unchanged. The explanation now uses general transparency, provenance and human-verification principles. The FREE-AI Sutra reference and SRC-021 are removed. Cites SRC-059 and SRC-086. |
| source_register.csv | 86 entries. Added SRC-083 (Molnar, *Interpretable Machine Learning*), SRC-084 (Ji et al., *Survey of Hallucination in NLG*), SRC-085 (Anthropic, *Building effective AI agents*) and SRC-086 (NIST AI RMF 1.0). SRC-084 to SRC-086 are labelled ACCESSED_DIAG_V1.2_DRAFT (corrected in the hardening pass below). SRC-063 and SRC-064 kept, marked as no longer cited by any item. |
| mock_blueprints.json | `item_schema` declares `four_option_variant`, `standards_detail_flag`, `standards_detail_note`, `distractor_rationales` and the review fields (stage, status, as_of_date, author, reviewer). A 5-option item must carry `four_option_variant`; a flagged item must carry a note; `reference_source_ids` must match `SRC-nnn`. `diagnostic_policy.standards_detail_rule` added. No other keys changed. |

### v1.2-draft hardening (5 December 2026, schema and source metadata only)
No question wording, answer, ID, source mapping, difficulty or 4-option variant changed. The diagnostic JSON and review copy are byte-identical to the validated v1.2-draft.

| File | Change |
|---|---|
| mock_blueprints.json | `item_schema` (now `$id` urn:sbi-dm:schema:item) requires `status`, `reference_source_ids` (at least 1) and `explanation`; `status` is an enum (DRAFT_FOR_REVIEW, REVISE, APPROVED, RETIRED), so a missing or unknown status fails. An item with stage BP-DIAG-1 must carry `as_of_date`, `author` and `reviewer` (null allowed). |
| mock_blueprints.json | New `bp_diag_1_item_schema`: every BP-DIAG-1 item needs stage = BP-DIAG-1, `as_of_date`, `author` and `reviewer`. BP-DIAG-1 blueprint points to it via `item_schema_ref`. |
| mock_blueprints.json | New `assessment_serving_schema`: the serving gate. Only items with status exactly `APPROVED` may be served in any assessment; missing or unknown status is rejected. |
| mock_blueprints.json | New `schema_overlay_diagnostic_v1_2_draft` records the overlay explicitly (base package 1.1.1, overlay diagnostic-1.2-draft, DRAFT_FOR_REVIEW) and states the serving rule. The file's `version` stays 1.1.1. |
| source_register.csv | SRC-084, SRC-085 and SRC-086 access_status corrected from ACCESSED_V1.1.1 to ACCESSED_DIAG_V1.2_DRAFT. No other row changed. |

Retained limitation: RFC 9110 sections 9.2 and 15 are not verified. IT-00031 and IT-00032 remain flagged for recheck.

## v1.1.1 (4 December 2026)

v1.1 was approved by Virendra as the academic foundation, subject to these targeted corrections. The research was not repeated.

| # | Audit item | Change | Files |
|---|---|---|---|
| 1 | NIELIT/ISRO comparator status | Described as strong *potential* format comparators. Their similarity to SBI DM is now labelled **provisional** everywhere, because SBI has not published the DM question format. | research_findings §1 and §2.3–2.4; handoff §5, §7, §18.3; mock_blueprints `qbank_tier_sourcing` |
| 2 | Two-stage diagnostic | **Stage 1** (BP-DIAG-1): 50 items, one per bullet, giving a bullet screening status (STRONG_SIGNAL / UNCERTAIN / WEAK) only. **Stage 2** (BP-DIAG-2): adaptive micro-topic probes. WEAK means all P1 plus the top 3 P2 micro-topics; UNCERTAIN means all P1 plus the top 2 P2; STRONG means a 2-topic verification sample. Stage 1 only adjusts p_init. A micro-topic is never marked mastered from one question. | mock_blueprints (`blueprints`, `diagnostic_policy`, `bank_targets`); revision_rules (`initialisation`, `short_runway_mode`); handoff §9.4, §11, §13–15 |
| 3 | Mock frequency vs budget | Mocks plus review must fit the **300 min/week** block, at 150 min per full PK mock. That caps full PK mocks at 2 a week. The v1.1 phase values (2.5–3 full mocks a week, mock share 0.35) are withdrawn. The mock share is now 0.32 in every phase. The 4-week plan gives 4 full-length PK attempts (including 1 full exam simulation) and the 6-week plan gives 8. | mock_blueprints `mock_series_plan`; revision_rules `phases`; handoff §13, §16.1 |
| 4 | Single-user analytics | Removed p-value targets, point-biserial, Elo/IRT calibration and percentiles. Added `single_user_analytics`: personal accuracy, response time, confidence (including the confident-wrong rate and a Brier score), error patterns, answer changes, retention and coverage. Added single-user item flags: KEY_CHECK, AMBIGUITY_REPORT, MEMORISED and EXPOSURE. D-levels are now author intent. | revision_rules; mock_blueprints; handoff §10.2, §12.1, §12.3, §15, §16 |
| 5 | Record composition | 481 records = **478 actual examination questions** (GATE 195, NIELIT-family 209, ISRO 74) **plus 3 official sample questions** | research_findings; handoff §0, §5, §6 |
| 6 | Manual audit of direct S1 mappings | All 94 reviewed by hand: 85 confirmed and 9 changed (table below). The new column `mapping_review` records AUTO_RULES, MANUAL_V1.1 (S3/S4, retained unchanged), MANUAL_V1.1.1_CONFIRMED, or MANUAL_V1.1.1_CHANGED with its reason. Counts after the audit: S1 direct 90, related 90; bullets with direct evidence 16 (was 17, because S1.B.4 now has related evidence only); GATE 2025 direct marks 24 (was 28). | external_question_analysis.csv; microtopics.csv (evidence columns rebuilt); research_findings; handoff |
| 7 | Answer-key limitation | NIELIT/ISRO papers are stated explicitly as pattern and concept-mapping evidence only, never verified answer keys | research_findings §1 and §4.3; handoff §6, §18.3 |
| 8 | Primary sources | Fetched and recorded: OWASP LLM Top 10 2025, LLM01 and LLM06 (SRC-017, SRC-040, SRC-041); RFC 6749 §1.1–1.5 (SRC-023); NIST SP 800-145 PDF (SRC-022); WCAG 2.2 core criteria (SRC-025); RBI FREE-AI report page with the 7 Sutras, 6 pillars and chair (SRC-021). **RFC 9110 is partial:** §9.2 and §15 could not be retrieved by the fetch tool, so idempotency was cross-checked with MDN (SRC-042) and the gap is flagged. Also still open: the full FREE-AI PDF, the other OWASP entries and WCAG SC 3.3.8. Rule: an item may cite only a source accessed for the fact it tests. | source_register.csv (82 entries, incl. 40 item references SRC-043 to SRC-082); handoff §18 |

### S1 mapping changes (item 6)

| Record | Was | Now | Reason |
|---|---|---|---|
| GATE2024-Q016 | S1.A.2.10 direct | S1.A.2.08 direct | Matches several structures; mapped to the data-structures overview anchor |
| GATE2024-Q021 | S1.A.2.12 direct, CHALLENGING | same, **STRETCH** | The probe bound needs probabilistic analysis beyond likely SBI depth |
| GATE2025-Q042 | S1.C.4.02 direct | S1.C.4.03 direct | Tests gradient flow (backpropagation), not activation definitions |
| GATE2025-Q048 | S1.C.4.02 direct | **related** | Continuity/differentiability is a calculus property |
| GATE2025-Q057 | S1.B.2.04 direct | S1.B.2.07 direct | The main skill is BCNF testing |
| GATE2025-Q060 | S1.C.1.09 direct | **related** | Needs eigen-computation; the SBI PCA scope is "overview" |
| GATE2026-Q047 | S1.C.3.01 (implied) | S1.C.3.03 (explicit) direct | Tests the named metrics |
| STQC2021-Q048 | S1.A.2.09 direct | **related** | The C struct/pointer syntax does not transfer |
| ISRO2023-Q063 | S1.B.4.05 direct | **related** | HDFS is not in the S1.B.4 tool list |

### Added after v1.1.1

- `diagnostic/diagnostic_stage1_v1.json` holds the 50 Stage 1 items in the approved item schema, with explanations and source references, for quality review. No bulk generation was done.

## v1.1 (4 December 2026)

This version responds to Virendra's independent review of v1.0 and to the expanded comparative-research request. Every new finding cites an SRC ID or a record ID.

### A. Errors corrected

| # | v1.0 error | v1.1 correction | Evidence | Files |
|---|---|---|---|---|
| 1 | GATE DA 2024 actual paper marked unavailable | Official paper and final answer key obtained. All 65 questions coded, with types and marks taken from the key. | SRC-027, SRC-028 | external CSV, research_findings, source_register |
| 2 | "NIELIT does not publish papers" | The official archive lists 50 papers. Analysed: Scientist B 2024 (Q28–80), ICERT 2023 (Q43–120), STQC 2021 CS (Q43–120). MeitY 2022 CS was accessed but is a scan and was not analysed. | SRC-029 to SRC-033 | same |
| 3 | "75 of 100 marks have no precedent" | Replaced by a per-section A/B/C analysis. S2 (33 marks) has no question-level precedent. S3 has 2 direct and 9 related items. S4 has 9 direct and 12 related. | research_findings §3 | handoff §5, research_findings |
| 4 | SBI notification cited via a mirror | The official sbi.bank.in URL is used; the mirror is kept only as a fallback note | SRC-001 | source_register, official_syllabus, exam_pattern |
| 5 | Weekly budget given as 13.5 h | 5 × 90 + 2 × 240 = 930 min = **15.5 h**. Runway totals: 62 h (4 weeks), 93 h (6 weeks) | arithmetic | revision_rules, handoff §16.1 |
| 6 | Section 1 could be "tested out" from the learner profile | Removed. The 50-bullet diagnostic decides mastery in every section. | design | revision_rules, handoff §9.4, §11, §14 |
| 7 | 5 options treated as settled | The schema allows 4 or 5 options (`minItems` 4, `maxItems` 5, `drop_if_4`). The default of 5 is PROVISIONAL (H-01). Evidence is split: SBI/IBPS samples use 5; NIELIT/ISRO papers use 4. | SRC-003, SRC-014, SRC-030 to SRC-034 | mock_blueprints, exam_pattern, revision_rules (p_guess = 1/options) |
| 8 | Marks per bullet shown alongside facts, which reads like a weightage | Replaced by "even-spread questions per bullet", labelled ASSUMPTION (a neutral prior only) | — | handoff §1.3, §9, microtopics `assumption_` column, official_syllabus |
| 9 | Blanket L1–L4 cognitive range | Per-micro-topic `target_cognitive_levels`, `max_cognitive_level` and `cognitive_basis`. Distribution: L2 159, L3 80, L4 135, L5 17. | rules in `_build/build_v11.py` | microtopics, handoff §10.3 |
| 10 | IBPS pattern taken from a coaching blog and the SPL-XV portal | Official CRP SPL-XVI notification: Prelims PK 25 Q / 50 marks / 20 min; Mains PK 50 Q / 100 marks / 40 min; −1/4 penalty. SPL-XV and the blog are marked SUPERSEDED. | SRC-036 (pp. 13–15) | source_register, research_findings §2.2, handoff §7 |

### B. Research added

- **Coverage.** ISRO SC (CS) 2023 (74 Q) and SEBI Grade A 2024 IT Phase II (coding-test format) are added (SRC-034, SRC-037, SRC-038). External records grow from 133 to **481**.
- **Three separate similarity measures** on every record:
  - `format_similarity_A` (format),
  - `auto_cognitive_level` (depth, B),
  - `concept_transfer_C` / `transfer_class` (syllabus overlap: DIRECT_CONCEPT, RELATED_SUPPORTING, FORMAT_ONLY, NO_MEANINGFUL_TRANSFER, OUT_OF_PK_SCOPE_GA).
- **Comparative difficulty benchmark** with stated limitations (research_findings §4). Each record is assigned a question-bank tier: FOUNDATION, STANDARD, CHALLENGING, STRETCH, PREREQUISITE_PRACTICE or EXCLUDE. Each exam also has a per-exam "do not transfer" list.
- **Traceability.** Each micro-topic lists the external `ext_record_ids` and `ext_source_ids` that support it.
- **New hypotheses:**
  - H-13: SBI depth sits nearer NIELIT/ISRO than GATE.
  - H-14: S2 items are definitional or comparative.
  - H-15: banking framing is limited.
- **Retired as hypotheses.** H-05, H-06 and H-07 are now DESIGN mixes. H-10 (job profile) is kept as a hypothesis but **removed from the priority score**.
- **Source register** grows from 26 to 39 entries. Each entry has a `used_for` column, and superseded sources are marked.

### C. Priority model reworked

- **Old score:** 0.45 × marks-per-bullet density, plus 0.10 × job profile, plus other terms.
- **New score:** 0.35 × section questions ÷ 20 (FACT), plus 0.25 × scope (explicit or implied), plus 0.15 × prerequisite centrality (DESIGN graph), plus 0.15 × paper evidence (ANALYSIS), plus 0.10 × banking.
- **Labelled columns.** Each input sits in a column prefixed `fact_`, `assumption_`, `design_` or `hypothesis_`.
- **Dynamic priority** now includes retention (mastery decay and overdue ratio) and section gaps from mocks.
- **Feasibility arithmetic added.** Teaching every in-scope topic from zero needs about 89 h of lessons, against 295 lesson-minutes a week. That does not fit the runway, so the diagnostic-led plan is required rather than optional.

### D. Specifications

- **Mixes recalibrated.** All are labelled DESIGN, and section counts stay exact.
  - Difficulty: D2 up to 35% and D3 down to 30%.
  - Cognitive: L1 15, L2 40, L3 30, L4 12, L5 3.
  - Banking share: lowered to 10–20%.
  - Scope: explicit ≥ 65%, implied ≤ 30%.
- **Rotation** and a **stretch cap** of ≤10% were added.
- **Item JSON Schema added.** It is compatible with all blueprints and has traceability fields, which are required when an item follows an external pattern.
- **Bank targets** are split into MVP (400 items, 2 mocks), Phase 2 (900 items, 5 mocks) and long-term (1,735+ items, 10 mocks). These are targets, not blockers.
- The minimum full-PK-mock count drops from 6 to 4 to fit 15.5 h a week. The 4-week plan holds at least 4 full PK mocks.

### E. Taxonomy audit (30 entries)

Totals: 391 micro-topics (was 390); explicit 197, implied 150, supporting 22, enrichment 14, Manager-adjacent 8. All 50 bullets retained, and each still has at least one explicit micro-topic. No renumbering.

| Micro-topic | Change | Reason |
|---|---|---|
| S1.A.2.01 | Anchor renamed | Anchor for named term 'Object-Oriented Programming concepts'. |
| S1.A.2.02 | EXPLICIT → IMPLIED | Pillars are not named in the DM bullet (named only in Manager syllabus); standard decomposition of 'OOP concepts'. |
| S1.A.2.03 | EXPLICIT → IMPLIED | As S1.A.2.02. |
| S1.A.2.04 | EXPLICIT → IMPLIED | As S1.A.2.02. |
| S1.A.2.05 | EXPLICIT → IMPLIED | As S1.A.2.02. |
| S1.A.2.08 | Anchor renamed | Anchor for named term 'basic data structures'. |
| S1.A.2.09 | EXPLICIT → IMPLIED | Individual structures are not named in the DM bullet; decomposition of 'basic data structures'. |
| S1.A.2.10 | EXPLICIT → IMPLIED | Individual structures are not named in the DM bullet; decomposition of 'basic data structures'. |
| S1.A.2.11 | EXPLICIT → IMPLIED | Individual structures are not named in the DM bullet; decomposition of 'basic data structures'. |
| S1.A.2.12 | EXPLICIT → IMPLIED | Individual structures are not named in the DM bullet; decomposition of 'basic data structures'. |
| S1.A.2.13 | EXPLICIT → IMPLIED | Individual structures are not named in the DM bullet; decomposition of 'basic data structures'. |
| S1.A.2.14 | EXPLICIT → IMPLIED | Individual structures are not named in the DM bullet; decomposition of 'basic data structures'. |
| S1.A.2.15 | EXPLICIT → IMPLIED | Individual structures are not named in the DM bullet; decomposition of 'basic data structures'. |
| S1.A.2.16 | EXPLICIT → IMPLIED | Individual structures are not named in the DM bullet; decomposition of 'basic data structures'. |
| S1.A.3.01 | Anchor renamed | Anchor for named terms 'Python fundamentals' and 'commonly used libraries'. |
| S1.A.3.05 | EXPLICIT → IMPLIED | Specific libraries are not named; decomposition of 'commonly used libraries'. |
| S1.A.3.06 | EXPLICIT → IMPLIED | As S1.A.3.05. |
| S1.A.3.08 | EXPLICIT → IMPLIED | As S1.A.3.05. |
| S1.C.1.04 | Anchor renamed | Anchor for named term 'classification'; logistic regression itself is implied. |
| S1.C.3.01 | EXPLICIT → IMPLIED | Confusion matrix is not named; it is the necessary basis for the named metrics. |
| S1.C.4.05 | Reviewed, kept | Borderline: 'deep learning' is named; CNN/RNN/LSTM examples within it are implied (named only in Manager syllabus). Kept explicit for the 'deep learning overview' term. |
| S2.C.4.01 | Anchor renamed | Anchor for named term 'indicative banking applications'. |
| S2.C.4.02 | EXPLICIT → IMPLIED | Specific banking applications are not named; SBI says 'indicative banking applications'. |
| S2.C.4.03 | EXPLICIT → IMPLIED | Specific banking applications are not named; SBI says 'indicative banking applications'. |
| S2.C.4.04 | EXPLICIT → IMPLIED | Specific banking applications are not named; SBI says 'indicative banking applications'. |
| S2.C.4.05 | EXPLICIT → IMPLIED | Specific banking applications are not named; SBI says 'indicative banking applications'. |
| S2.C.4.06 | EXPLICIT → IMPLIED | Specific banking applications are not named; SBI says 'indicative banking applications'. |
| S2.C.4.07 | EXPLICIT → IMPLIED | Specific banking applications are not named; SBI says 'indicative banking applications'. |
| S4.C.2.01 | Text fix | v1.0 text wrongly embedded a supporting item ('+Type 1 vs Type 2 hypervisor'); split into S4.C.2.06 (SUPPORTING). |
| S4.C.2.06 | New | New in v1.1 (split from S4.C.2.01). |

### F. Not changed (by design)

- The 50 verbatim bullets, section counts and marks, and the Manager syllabus separation.
- Memory-based IBPS and NIELIT compilations remain excluded.
- No teaching content or software has been produced.
