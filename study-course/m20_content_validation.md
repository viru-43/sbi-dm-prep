# Module M20: content validation report (v1)

**Date:** 5 December 2026. **Validator:** `_build/validate_m15_21.py m20` (Python, `jsonschema`). Raw results: `_build/modules/m20/validation_results.json`. Re-run with `python3 -I _build/validate_m15_21.py m20` after `python3 -I _build/modpipe_m15_21.py m20`.
**Scope:** M20 notes, practice items, answer key, manifest and source additions. Checks mirror the M09 validator (coverage, item quality, sources) plus format checks for the local app.

## 1. Summary

- **51 automated checks run, 51 passed, 0 failed.**
- 24 microtopics: 24 taught and tested (P1-P3), 0 optional (P4, no items). 61 items IT-13240..IT-13300, all `DRAFT_FOR_REVIEW` and `active: false`.
- 35 sources cited in the notes, 16 new in this module (SRC-629 to SRC-645), recorded in `m20_source_additions.csv` and not yet merged into the register.
- Manual review is a self-review by the same author (Claude), not an independent expert review. Section 3 lists what was checked by hand.

## 2. Automated results

| ID | Check | Result | Detail |
|---|---|---|---|
| B01 | microtopics.csv and official_syllabus.json byte-identical to the approved v1.1.1 zip | PASS | {'microtopics.csv': True, 'official_syllabus.json': True} |
| B02 | source_register.csv not appended by this batch (SRC-340..409 and overflow SRC-620..689 rows live only in mXX_source_additions.csv until merged; rows already merged must match the additions file) | PASS | rows in range already in register: ['SRC-340', 'SRC-341', 'SRC-342', 'SRC-343', 'SRC-344', 'SRC-345', 'SRC-346', 'SRC-347', 'SRC-348', 'SRC-349', 'SRC-350', 'SRC-351', 'SRC-352', 'SRC-353', 'SRC-354', 'SRC-355', 'SRC-356', 'SRC-357', 'SRC-358', 'SRC-359', 'SRC-360', 'SRC-361', 'SRC-362', 'SRC-363',  |
| B03 | This batch's scripts never write M09 reference files or academic-handoff files (static scan of open(..., "w") and .write calls) | PASS | [] |
| C01 | Notes contain exactly one lesson or optional box for every one of the 24 M20 microtopics | PASS | 24 headings; missing set(); extra set(); dup [] |
| C02 | Every lesson heading shows its package classification badge; P4 topics only in optional boxes (Manager syllabus box for MANAGER_ADJACENT, Beyond syllabus box for ENRICHMENT); documented OPTIONAL_OVERRIDES only in a Manager syllabus box | PASS | [] |
| C03 | Every microtopic ID mentioned in the notes exists in microtopics.csv | PASS | set() |
| C04 | Cognitive ceiling printed in each lesson heading matches max_cognitive_level | PASS | 24 headings; mismatches [] |
| C05 | Manifest maps every microtopic to a notes section whose start_line is the heading line and end_line is in range | PASS | 24 mapped; bad [] |
| C06 | Notes and manifest quote every bullet text verbatim from official_syllabus.json | PASS |  |
| C07 | Lesson headings use exactly "### Lesson u.v · " and sit inside "## Unit u." of the same number; units numbered 1..n in order | PASS | units [1, 2, 3]; bad [] |
| C08 | Only allowed backtick badges in headings (EXPLICIT, IMPLIED, SUPPORTING, OPTIONAL · MANAGER SYLLABUS) | PASS | {'EXPLICIT', 'IMPLIED', 'SUPPORTING'} |
| C09 | Lesson numbers run 1.1, 1.2, ... within each unit without gaps | PASS | ['1.1', '1.2', '1.3', '1.4', '1.5', '1.6', '1.7', '1.8', '1.9', '1.10', '1.11', '2.1', '2.2', '2.3', '2.4', '2.5', '2.6', '3.1', '3.2', '3.3', '3.4', '3.5', '3.6', '3.7'] |
| C10 | Unit-level elements present for every unit (objectives, big picture, comparisons, misconceptions, banking applications, revision summary); final revision sheet and source list present | PASS |  |
| D01 | All items valid against mock_blueprints.json item_schema (Draft 2020-12, jsonschema lib) | PASS | 61 items; errors [] |
| D02 | No item exceeds its microtopic max_cognitive_level | PASS | [] |
| D03 | Every item cognitive level is within the microtopic target_cognitive_levels | PASS | [] |
| D04 | Item classification, bullet and section match the package microtopic | PASS | [] |
| D05 | Every P1-P3 microtopic has >= 1 item; P4 (enrichment / Manager-adjacent) and documented OPTIONAL_OVERRIDES have none | PASS | 24 in scope; item counts per microtopic {3: 10, 2: 11, 1: 1, 4: 2}; uncovered [] |
| D06 | All items DRAFT_FOR_REVIEW and active=false (author and learner files) | PASS |  |
| D07 | Learner-facing file contains no answer keys, explanations or rationales | PASS | [] |
| D08 | 5 options per item; 4-option variants consistent (key preserved, dropped distractor absent, no duplicates) | PASS | [] |
| D09 | Every wrong option has a rationale; the key has none | PASS | [] |
| D10 | Every item reference source resolves to an ACCESSED entry (register or batch additions file) | PASS | [] |
| D11 | Stem length within handoff §12.2 limits (60 words L1-L3, 120 words L4-L5) | PASS | [] |
| D12 | Negative stems <= 15% and capitalised | PASS | 0/61 []; lower-case negatives [] |
| D13 | No "all of the above" or "none of the above" | PASS | [] |
| D14 | Option-length cue: keyed answer is the longest option in <= 30% and the shortest in <= 30% of items (DESIGN threshold; chance = 20%) | PASS | longest 10/61 = 16% ['IT-13245', 'IT-13246', 'IT-13251', 'IT-13256', 'IT-13261', 'IT-13270', 'IT-13282', 'IT-13288', 'IT-13291', 'IT-13294']; shortest 3/61 = 5% |
| D15 | Key positions balanced (each 5-opt position 15-25%, each 4-opt position 20-30%; with n items the band is widened to the nearest whole item) | PASS | 5-opt {2: 12, 4: 12, 3: 12, 1: 12, 0: 13}; 4-opt {3: 15, 2: 15, 0: 16, 1: 15} |
| D16 | No near-duplicate stems within the module (ratio < 0.85) | PASS | [] |
| D17 | No stem duplicates a diagnostic, M09 or other-module stem (any pair >= 0.85, or same-microtopic pair >= 0.60) | PASS | compared with 50 diagnostic, 51 M09, 719 other-module items; [] |
| D18 | Difficulty consistent with tier (qbank_tier_sourcing D-bands) and within ±1 of cognitive level | PASS | tier []; D/L [] |
| D19 | Each practice set is ordered by non-decreasing difficulty | PASS | [] |
| D20 | Every item lesson_ref points to the lesson that teaches its microtopic | PASS | [] |
| D21 | Every source cited by an item is also cited in the notes of the same unit (questions supported by taught material) | PASS | [] |
| D22 | No Manager-only terms in any DM item (FREE-AI|Sutra|RLHF|LoRA|QLoRA) | PASS | [] |
| D28 | No stem or option needs a framework or list named only in the Manager syllabus (NIST AI RMF, EU AI Act, ISO/IEC 42001, DPDP Act, RBI FREE-AI, OWASP Top 10 lists, SHAP/LIME) unless the DM microtopic itself names it (M12 review rule, 5 Dec) | PASS | [] |
| D23 | Banking-framed items reported (mock band 10-20% is DESIGN for full mocks; reported, not enforced for topic sets) | PASS | 9/61 = 15% |
| D24 | Answer key table agrees with author records for every item (5-opt and 4-opt letters) | PASS | [] |
| D25 | Item IDs unique, contiguous and inside the reserved block IT-13240..IT-13309 | PASS | IT-13240..IT-13300 |
| D26 | practice_set_id is PS-M20-Un for the unit of the bullet; set_position runs 1..n in every set | PASS |  |
| D27 | Every item cites at least one source and has an explanation; standards-detail items carry a note | PASS |  |
| E01 | Every SRC cited in the notes resolves to an ACCESSED entry (register or batch additions file) | PASS | 35 cited; unresolved [] |
| E02 | Every source new in this module is cited in the notes | PASS | [] |
| E03 | Every [FACT] label carries a source reference | PASS | 63 FACT labels; without source [] |
| E04 | No Manager-syllabus-only document cited (SRC-018, SRC-019, SRC-021 FREE-AI) | PASS | set() |
| E05 | New source IDs inside SRC-340..409 (overflow SRC-620..689), not reused by another module of the batch, not clashing with the register | PASS | new ['SRC-629']..['SRC-645'] (16); dupes []; clashes [] |
| E06 | No URL registered twice across the batch additions, and no new source repeats a URL already in the register under another ID | PASS | batch dupes []; already in register []; already-merged duplicate pairs (register clean-up, not a batch error) [] |
| E07 | Every new source records its access method (WEBFETCH extract or other) in notes | PASS |  |
| F01 | No notes text tells the learner to study another module first, or requires a diagnostic | PASS | [] |
| F02 | No Manager-only framework (RBI FREE-AI Sutras) taught in DM lessons | PASS | [] |
| F03 | Code and markup snippets reported (each should carry a reading note or inline comments; manual check in section 3) | PASS | 4 snippet(s) |

## 3. Manual review and known limitations

**What was checked by hand (self-review, same author):**

- Every `[FACT · SRC]` sentence was compared with the extract of the cited source. ISTQB definitions (test levels, test types, confirmation vs regression, EP, BVA, sequential vs iterative models) are quoted as returned.
- **Package classifications.** All 24 S4.B microtopics are lessons with questions. S4.B.1.02 (SDLC models) and S4.B.1.11 (tool awareness) are SUPPORTING, so they are recognition lessons with items. The package notes that the tool names also appear in the Manager syllabus, but it classifies the topic SUPPORTING, not MANAGER_ADJACENT, so the "package classification wins" rule applies. The items ask which kind of testing a tool supports, not commands or versions. D28 found no Manager-only framework terms.
- **Terminology that varies.** Three areas have no single authoritative definition, and each is flagged in the notes:
  - The six-phase STLC. BrowserStack's headings are inconsistent, and ISTQB uses different group names.
  - Smoke vs sanity. Wikipedia lists them as synonyms; the notes teach the common convention (broad build check vs narrow check after a change).
  - Defect status names. WebKit and Bugzilla are cited as one project's workflow and a tool, and the package's textbook states are taught as the convention.

  Items in these areas test the convention as taught, and their explanations name the variation. Virendra may want to review IT items on S4.B.1.09 (sanity) and S4.B.2.03.
- **Waterfall and V-model detail.** ISTQB, as read, names the V-model as a sequential model but does not detail the phase pairing. The pairing and the waterfall phase list are labelled `[EXPLANATION]` and rest on standard textbook content. The two items that use them cite SRC-629 only for the sequential-model framing.
- **One-library metrics.** Ragas relevancy and faithfulness (SRC-196, SRC-063) are named as one library's method in the notes. No stem or option names Ragas. The groundedness calculation item uses the generic claim-ratio idea.
- **Provider neutrality.** The OpenAI seed (SRC-112), Together AI (SRC-113), OpenAI moderation (SRC-155) and Anthropic evaluation guidance (SRC-109) are labelled with their providers. Items test the general practice.
- **Pattern evidence.** The analysed NIELIT questions (SDLC phase where coding occurs; test levels; cyclomatic complexity as white-box) informed the recognition items for S4.B.1.02, S4.B.1.05 and S4.B.1.10. Those items were written fresh and do not copy external questions.
- **Arithmetic.** The EMI example (Rs 1,00,000 at 12% for 12 months = 8,884.88), the throughput and error-rate examples, the EP and BVA counts and the groundedness ratio were recomputed.
- **Option-length cue.** The first build had the key longest in 41 of 61 items (67%). In 31 items the key was shortened or a distractor lengthened. Final figures are in D14 above.

**Known limitations:**

1. **Summary-level access.** All new sources (SRC-629 to SRC-645) were read through a web-fetch tool that returns an extract. The ISTQB syllabus extract stopped at 120,000 characters, so its defect-management and tools chapters were not read. CheckList and Perez et al. were read at abstract level.
2. **Tertiary sources.** Wikipedia is used for smoke testing (SRC-632) and the traceability matrix (SRC-633), because no primary standard was retrievable. The ISTQB glossary is a JavaScript app that the fetch tool cannot read.
3. **No external precedent for S4.B.2 and S4.B.3.** Difficulty calibration there rests on design only.
4. **Size.** 61 items is the largest set in this batch, which reflects the 24 microtopics and 345 package minutes.
