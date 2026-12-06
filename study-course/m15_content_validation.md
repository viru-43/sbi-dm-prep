# Module M15: content validation report (v1)

**Date:** 5 December 2026. **Validator:** `_build/validate_m15_21.py m15` (Python, `jsonschema`). Raw results: `_build/modules/m15/validation_results.json`. Re-run with `python3 -I _build/validate_m15_21.py m15` after `python3 -I _build/modpipe_m15_21.py m15`.
**Scope:** M15 notes, practice items, answer key, manifest and source additions. Checks mirror the M09 validator (coverage, item quality, sources) plus format checks for the local app.

## 1. Summary

- **51 automated checks run, 51 passed, 0 failed.**
- 14 microtopics: 14 taught and tested (P1-P3), 0 optional (P4, no items). 22 items IT-13000..IT-13021, all `DRAFT_FOR_REVIEW` and `active: false`.
- 27 sources cited in the notes, 18 new in this module (SRC-340 to SRC-357), recorded in `m15_source_additions.csv` and not yet merged into the register.
- Manual review is a self-review by the same author (Claude), not an independent expert review. Section 3 lists what was checked by hand.

## 2. Automated results

| ID | Check | Result | Detail |
|---|---|---|---|
| B01 | microtopics.csv and official_syllabus.json byte-identical to the approved v1.1.1 zip | PASS | {'microtopics.csv': True, 'official_syllabus.json': True} |
| B02 | source_register.csv not appended by this batch (SRC-340..409 and overflow SRC-620..689 rows live only in mXX_source_additions.csv until merged; rows already merged must match the additions file) | PASS | rows in range already in register: ['SRC-340', 'SRC-341', 'SRC-342', 'SRC-343', 'SRC-344', 'SRC-345', 'SRC-346', 'SRC-347', 'SRC-348', 'SRC-349', 'SRC-350', 'SRC-351', 'SRC-352', 'SRC-353', 'SRC-354', 'SRC-355', 'SRC-356', 'SRC-357', 'SRC-358', 'SRC-359', 'SRC-360', 'SRC-361', 'SRC-362', 'SRC-363',  |
| B03 | This batch's scripts never write M09 reference files or academic-handoff files (static scan of open(..., "w") and .write calls) | PASS | [] |
| C01 | Notes contain exactly one lesson or optional box for every one of the 14 M15 microtopics | PASS | 14 headings; missing set(); extra set(); dup [] |
| C02 | Every lesson heading shows its package classification badge; P4 topics only in optional boxes (Manager syllabus box for MANAGER_ADJACENT, Beyond syllabus box for ENRICHMENT); documented OPTIONAL_OVERRIDES only in a Manager syllabus box | PASS | [] |
| C03 | Every microtopic ID mentioned in the notes exists in microtopics.csv | PASS | set() |
| C04 | Cognitive ceiling printed in each lesson heading matches max_cognitive_level | PASS | 14 headings; mismatches [] |
| C05 | Manifest maps every microtopic to a notes section whose start_line is the heading line and end_line is in range | PASS | 14 mapped; bad [] |
| C06 | Notes and manifest quote every bullet text verbatim from official_syllabus.json | PASS |  |
| C07 | Lesson headings use exactly "### Lesson u.v · " and sit inside "## Unit u." of the same number; units numbered 1..n in order | PASS | units [1, 2, 3]; bad [] |
| C08 | Only allowed backtick badges in headings (EXPLICIT, IMPLIED, SUPPORTING, OPTIONAL · MANAGER SYLLABUS) | PASS | {'IMPLIED', 'EXPLICIT', 'SUPPORTING'} |
| C09 | Lesson numbers run 1.1, 1.2, ... within each unit without gaps | PASS | ['1.1', '1.2', '1.3', '1.4', '1.5', '2.1', '2.2', '2.3', '2.4', '3.1', '3.2', '3.3', '3.4', '3.5'] |
| C10 | Unit-level elements present for every unit (objectives, big picture, comparisons, misconceptions, banking applications, revision summary); final revision sheet and source list present | PASS |  |
| D01 | All items valid against mock_blueprints.json item_schema (Draft 2020-12, jsonschema lib) | PASS | 22 items; errors [] |
| D02 | No item exceeds its microtopic max_cognitive_level | PASS | [] |
| D03 | Every item cognitive level is within the microtopic target_cognitive_levels | PASS | [] |
| D04 | Item classification, bullet and section match the package microtopic | PASS | [] |
| D05 | Every P1-P3 microtopic has >= 1 item; P4 (enrichment / Manager-adjacent) and documented OPTIONAL_OVERRIDES have none | PASS | 14 in scope; item counts per microtopic {2: 8, 1: 6}; uncovered [] |
| D06 | All items DRAFT_FOR_REVIEW and active=false (author and learner files) | PASS |  |
| D07 | Learner-facing file contains no answer keys, explanations or rationales | PASS | [] |
| D08 | 5 options per item; 4-option variants consistent (key preserved, dropped distractor absent, no duplicates) | PASS | [] |
| D09 | Every wrong option has a rationale; the key has none | PASS | [] |
| D10 | Every item reference source resolves to an ACCESSED entry (register or batch additions file) | PASS | [] |
| D11 | Stem length within handoff §12.2 limits (60 words L1-L3, 120 words L4-L5) | PASS | [] |
| D12 | Negative stems <= 15% and capitalised | PASS | 0/22 []; lower-case negatives [] |
| D13 | No "all of the above" or "none of the above" | PASS | [] |
| D14 | Option-length cue: keyed answer is the longest option in <= 30% and the shortest in <= 30% of items (DESIGN threshold; chance = 20%) | PASS | longest 2/22 = 9% ['IT-13009', 'IT-13014']; shortest 2/22 = 9% |
| D15 | Key positions balanced (each 5-opt position 15-25%, each 4-opt position 20-30%; with n items the band is widened to the nearest whole item) | PASS | 5-opt {4: 4, 1: 5, 0: 5, 2: 4, 3: 4}; 4-opt {0: 6, 3: 5, 1: 6, 2: 5} |
| D16 | No near-duplicate stems within the module (ratio < 0.85) | PASS | [] |
| D17 | No stem duplicates a diagnostic, M09 or other-module stem (any pair >= 0.85, or same-microtopic pair >= 0.60) | PASS | compared with 50 diagnostic, 51 M09, 758 other-module items; [] |
| D18 | Difficulty consistent with tier (qbank_tier_sourcing D-bands) and within ±1 of cognitive level | PASS | tier []; D/L [] |
| D19 | Each practice set is ordered by non-decreasing difficulty | PASS | [] |
| D20 | Every item lesson_ref points to the lesson that teaches its microtopic | PASS | [] |
| D21 | Every source cited by an item is also cited in the notes of the same unit (questions supported by taught material) | PASS | [] |
| D22 | No Manager-only terms in any DM item (FREE-AI|Sutra|RLHF|LoRA|QLoRA) | PASS | [] |
| D28 | No stem or option needs a framework or list named only in the Manager syllabus (NIST AI RMF, EU AI Act, ISO/IEC 42001, DPDP Act, RBI FREE-AI, OWASP Top 10 lists, SHAP/LIME) unless the DM microtopic itself names it (M12 review rule, 5 Dec) | PASS | [] |
| D23 | Banking-framed items reported (mock band 10-20% is DESIGN for full mocks; reported, not enforced for topic sets) | PASS | 8/22 = 36% |
| D24 | Answer key table agrees with author records for every item (5-opt and 4-opt letters) | PASS | [] |
| D25 | Item IDs unique, contiguous and inside the reserved block IT-13000..IT-13049 | PASS | IT-13000..IT-13021 |
| D26 | practice_set_id is PS-M15-Un for the unit of the bullet; set_position runs 1..n in every set | PASS |  |
| D27 | Every item cites at least one source and has an explanation; standards-detail items carry a note | PASS |  |
| E01 | Every SRC cited in the notes resolves to an ACCESSED entry (register or batch additions file) | PASS | 27 cited; unresolved [] |
| E02 | Every source new in this module is cited in the notes | PASS | [] |
| E03 | Every [FACT] label carries a source reference | PASS | 38 FACT labels; without source [] |
| E04 | No Manager-syllabus-only document cited (SRC-018, SRC-019, SRC-021 FREE-AI) | PASS | set() |
| E05 | New source IDs inside SRC-340..409 (overflow SRC-620..689), not reused by another module of the batch, not clashing with the register | PASS | new ['SRC-340']..['SRC-357'] (18); dupes []; clashes [] |
| E06 | No URL registered twice across the batch additions, and no new source repeats a URL already in the register under another ID | PASS | batch dupes []; already in register []; already-merged duplicate pairs (register clean-up, not a batch error) [('SRC-346', 'SRC-190')] |
| E07 | Every new source records its access method (WEBFETCH extract or other) in notes | PASS |  |
| F01 | No notes text tells the learner to study another module first, or requires a diagnostic | PASS | [] |
| F02 | No Manager-only framework (RBI FREE-AI Sutras) taught in DM lessons | PASS | [] |
| F03 | Code and markup snippets reported (each should carry a reading note or inline comments; manual check in section 3) | PASS | 3 snippet(s) |

## 3. Manual review and known limitations

**What was checked by hand (self-review, same author):**

- Every lesson was re-read against the extract of each cited source. Each `[FACT · SRC]` sentence is either a quotation returned by the fetch tool or a close paraphrase of it. Teaching wording, tables and analogies are labelled `[EXPLANATION]`; invented banking cases are `[ILLUSTRATIVE]`.
- Every item was checked against the lesson its `lesson_ref` names: the keyed answer is stated in that lesson, and each distractor is a misconception the lesson or unit checklist addresses.
- Option-length cue: the first build had the key as the longest option in 18 of 22 items (82%). Keys were shortened and distractors lengthened in 16 items, without changing any key's meaning. Final: longest in 2 of 22 (9%), shortest in 2 of 22 (D14).
- Provider neutrality: the streaming event names (Lesson 3.1) and the citation fields (Lesson 3.2) are named as Anthropic's and marked `[VERSIONED]`; the items test the general idea, not the field names.
- Scope: no Manager-syllabus content. S3.C has no P4 microtopic, so the module has no optional box. One supporting topic (S3.C.1.05) is taught at L2 with a classification note and has one L1 item.
- Code snippets: one CSS snippet (Lesson 2.1) with a reading note; short HTML fragments are explained inline.

**Known limitations (stated, not hidden):**

1. **Summary-level access.** New sources SRC-340 to SRC-357 were read through a web-fetch tool that returns an extract, not the raw page. Quotes are as returned. This is recorded in every row of `m15_source_additions.csv`.
2. **WCAG gaps.** The exact text of the Robust principle and of the conformance clause (WCAG 2.2 §5.2.1) was not in the extracts read. Both are marked `[FLAG]` in Lesson 2.2; no item depends on their exact wording.
3. **Maker-checker source.** SRC-343 is vendor product documentation (Oracle) giving a one-sentence "dual control" description. The maker and checker roles are explained by the author (`[EXPLANATION]`). No regulator text on maker-checker was accessed.
4. **HAX guidelines.** Guideline names come from the HAX Toolkit page; the CHI 2019 paper PDF itself was not read (its link redirected).
5. **Sources not yet in the register.** SRC-340 to SRC-357 live only in `m15_source_additions.csv` until another thread merges them into `academic-handoff/source_register.csv`. This validator resolves them from the additions file; validators that read only the register will flag them until the merge.
6. **Volume.** 22 items for 185 package minutes (about one per 8.4 minutes), at least one per core and supporting microtopic, two for most L3–L4 microtopics. One item (IT-13012, WCAG contrast) is flagged `standards_detail_flag` because it tests an exact threshold.
7. **Not independently reviewed.** All items stay `DRAFT_FOR_REVIEW` and `active: false` until you approve them.
