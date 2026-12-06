# Module M17: content validation report (v1)

**Date:** 5 December 2026. **Validator:** `_build/validate_m15_21.py m17` (Python, `jsonschema`). Raw results: `_build/modules/m17/validation_results.json`. Re-run with `python3 -I _build/validate_m15_21.py m17` after `python3 -I _build/modpipe_m15_21.py m17`.
**Scope:** M17 notes, practice items, answer key, manifest and source additions. Checks mirror the M09 validator (coverage, item quality, sources) plus format checks for the local app.

## 1. Summary

- **51 automated checks run, 51 passed, 0 failed.**
- 32 microtopics: 30 taught and tested (P1-P3), 2 optional (P4, no items). 53 items IT-13080..IT-13132, all `DRAFT_FOR_REVIEW` and `active: false`.
- 40 sources cited in the notes, 22 new in this module (SRC-369 to SRC-391), recorded in `m17_source_additions.csv` and not yet merged into the register.
- Manual review is a self-review by the same author (Claude), not an independent expert review. Section 3 lists what was checked by hand.

## 2. Automated results

| ID | Check | Result | Detail |
|---|---|---|---|
| B01 | microtopics.csv and official_syllabus.json byte-identical to the approved v1.1.1 zip | PASS | {'microtopics.csv': True, 'official_syllabus.json': True} |
| B02 | source_register.csv not appended by this batch (SRC-340..409 and overflow SRC-620..689 rows live only in mXX_source_additions.csv until merged; rows already merged must match the additions file) | PASS | rows in range already in register: ['SRC-340', 'SRC-341', 'SRC-342', 'SRC-343', 'SRC-344', 'SRC-345', 'SRC-346', 'SRC-347', 'SRC-348', 'SRC-349', 'SRC-350', 'SRC-351', 'SRC-352', 'SRC-353', 'SRC-354', 'SRC-355', 'SRC-356', 'SRC-357', 'SRC-358', 'SRC-359', 'SRC-360', 'SRC-361', 'SRC-362', 'SRC-363',  |
| B03 | This batch's scripts never write M09 reference files or academic-handoff files (static scan of open(..., "w") and .write calls) | PASS | [] |
| C01 | Notes contain exactly one lesson or optional box for every one of the 32 M17 microtopics | PASS | 32 headings; missing set(); extra set(); dup [] |
| C02 | Every lesson heading shows its package classification badge; P4 topics only in optional boxes (Manager syllabus box for MANAGER_ADJACENT, Beyond syllabus box for ENRICHMENT); documented OPTIONAL_OVERRIDES only in a Manager syllabus box | PASS | [] |
| C03 | Every microtopic ID mentioned in the notes exists in microtopics.csv | PASS | set() |
| C04 | Cognitive ceiling printed in each lesson heading matches max_cognitive_level | PASS | 30 headings; mismatches [] |
| C05 | Manifest maps every microtopic to a notes section whose start_line is the heading line and end_line is in range | PASS | 32 mapped; bad [] |
| C06 | Notes and manifest quote every bullet text verbatim from official_syllabus.json | PASS |  |
| C07 | Lesson headings use exactly "### Lesson u.v · " and sit inside "## Unit u." of the same number; units numbered 1..n in order | PASS | units [1, 2, 3, 4, 5]; bad [] |
| C08 | Only allowed backtick badges in headings (EXPLICIT, IMPLIED, SUPPORTING, OPTIONAL · MANAGER SYLLABUS) | PASS | {'EXPLICIT', 'IMPLIED'} |
| C09 | Lesson numbers run 1.1, 1.2, ... within each unit without gaps | PASS | ['1.1', '1.2', '1.3', '1.4', '1.5', '1.6', '2.1', '2.2', '2.3', '2.4', '2.5', '2.6', '3.1', '3.2', '3.3', '3.4', '3.5', '3.6', '3.7', '4.1', '4.2', '4.3', '4.4', '4.5', '4.6', '5.1', '5.2', '5.3', '5.4', '5.5'] |
| C10 | Unit-level elements present for every unit (objectives, big picture, comparisons, misconceptions, banking applications, revision summary); final revision sheet and source list present | PASS |  |
| D01 | All items valid against mock_blueprints.json item_schema (Draft 2020-12, jsonschema lib) | PASS | 53 items; errors [] |
| D02 | No item exceeds its microtopic max_cognitive_level | PASS | [] |
| D03 | Every item cognitive level is within the microtopic target_cognitive_levels | PASS | [] |
| D04 | Item classification, bullet and section match the package microtopic | PASS | [] |
| D05 | Every P1-P3 microtopic has >= 1 item; P4 (enrichment / Manager-adjacent) and documented OPTIONAL_OVERRIDES have none | PASS | 30 in scope; item counts per microtopic {2: 15, 3: 4, 1: 11, 0: 2}; uncovered [] |
| D06 | All items DRAFT_FOR_REVIEW and active=false (author and learner files) | PASS |  |
| D07 | Learner-facing file contains no answer keys, explanations or rationales | PASS | [] |
| D08 | 5 options per item; 4-option variants consistent (key preserved, dropped distractor absent, no duplicates) | PASS | [] |
| D09 | Every wrong option has a rationale; the key has none | PASS | [] |
| D10 | Every item reference source resolves to an ACCESSED entry (register or batch additions file) | PASS | [] |
| D11 | Stem length within handoff §12.2 limits (60 words L1-L3, 120 words L4-L5) | PASS | [] |
| D12 | Negative stems <= 15% and capitalised | PASS | 1/53 ['IT-13108']; lower-case negatives [] |
| D13 | No "all of the above" or "none of the above" | PASS | [] |
| D14 | Option-length cue: keyed answer is the longest option in <= 30% and the shortest in <= 30% of items (DESIGN threshold; chance = 20%) | PASS | longest 1/53 = 2% ['IT-13081']; shortest 7/53 = 13% |
| D15 | Key positions balanced (each 5-opt position 15-25%, each 4-opt position 20-30%; with n items the band is widened to the nearest whole item) | PASS | 5-opt {3: 10, 0: 11, 2: 11, 1: 11, 4: 10}; 4-opt {1: 13, 2: 13, 0: 14, 3: 13} |
| D16 | No near-duplicate stems within the module (ratio < 0.85) | PASS | [] |
| D17 | No stem duplicates a diagnostic, M09 or other-module stem (any pair >= 0.85, or same-microtopic pair >= 0.60) | PASS | compared with 50 diagnostic, 51 M09, 727 other-module items; [] |
| D18 | Difficulty consistent with tier (qbank_tier_sourcing D-bands) and within ±1 of cognitive level | PASS | tier []; D/L [] |
| D19 | Each practice set is ordered by non-decreasing difficulty | PASS | [] |
| D20 | Every item lesson_ref points to the lesson that teaches its microtopic | PASS | [] |
| D21 | Every source cited by an item is also cited in the notes of the same unit (questions supported by taught material) | PASS | [] |
| D22 | No Manager-only terms in any DM item (FREE-AI|Sutra|RLHF|LoRA|QLoRA) | PASS | [] |
| D28 | No stem or option needs a framework or list named only in the Manager syllabus (NIST AI RMF, EU AI Act, ISO/IEC 42001, DPDP Act, RBI FREE-AI, OWASP Top 10 lists, SHAP/LIME) unless the DM microtopic itself names it (M12 review rule, 5 Dec) | PASS | [] |
| D23 | Banking-framed items reported (mock band 10-20% is DESIGN for full mocks; reported, not enforced for topic sets) | PASS | 21/53 = 40% |
| D24 | Answer key table agrees with author records for every item (5-opt and 4-opt letters) | PASS | [] |
| D25 | Item IDs unique, contiguous and inside the reserved block IT-13080..IT-13159 | PASS | IT-13080..IT-13132 |
| D26 | practice_set_id is PS-M17-Un for the unit of the bullet; set_position runs 1..n in every set | PASS |  |
| D27 | Every item cites at least one source and has an explanation; standards-detail items carry a note | PASS |  |
| E01 | Every SRC cited in the notes resolves to an ACCESSED entry (register or batch additions file) | PASS | 40 cited; unresolved [] |
| E02 | Every source new in this module is cited in the notes | PASS | [] |
| E03 | Every [FACT] label carries a source reference | PASS | 66 FACT labels; without source [] |
| E04 | No Manager-syllabus-only document cited (SRC-018, SRC-019, SRC-021 FREE-AI) | PASS | set() |
| E05 | New source IDs inside SRC-340..409 (overflow SRC-620..689), not reused by another module of the batch, not clashing with the register | PASS | new ['SRC-369']..['SRC-391'] (22); dupes []; clashes [] |
| E06 | No URL registered twice across the batch additions, and no new source repeats a URL already in the register under another ID | PASS | batch dupes []; already in register []; already-merged duplicate pairs (register clean-up, not a batch error) [] |
| E07 | Every new source records its access method (WEBFETCH extract or other) in notes | PASS |  |
| F01 | No notes text tells the learner to study another module first, or requires a diagnostic | PASS | [] |
| F02 | No Manager-only framework (RBI FREE-AI Sutras) taught in DM lessons | PASS | [] |
| F03 | Code and markup snippets reported (each should carry a reading note or inline comments; manual check in section 3) | PASS | 9 snippet(s) |

## 3. Manual review and known limitations

**What was checked by hand (self-review, same author):**

- Every `[FACT · SRC]` sentence was compared with the extract of the cited source. Vendor documents (Microsoft, Redis, Confluent, Salesforce Trailhead, KServe, Anthropic, IBM, GitHub) are named as vendor guidance in the text and used only for widely shared practice or, where provider-specific, labelled as such and `[VERSIONED]`.
- **Provider-specific items.** Two items name a provider because the fact belongs to it: IT-13129 (Anthropic `stop_reason` "max_tokens") states "Anthropic's Messages API" in the stem; the batch-inference item tests the general idea, and the 50% Anthropic price is in the notes only. The AI-gateway item (IT-13128) tests token-based limits as a general idea; Azure API Management is cited only as one example.
- **Manager-framework rule (M12 review, 5 Dec).** New check D28 confirms no stem or option needs NIST AI RMF, EU AI Act, ISO/IEC 42001, DPDP, RBI FREE-AI, OWASP Top 10 lists or SHAP/LIME. It was also run on M15 and M16; both pass (now 51/51 each).
- **Option-length cue.** The first build had the key longest in 21 of 53 items (40%). Keys were shortened; that overshot to the key being shortest in 18 of 53 (34%). Twelve distractors were then shortened. Final: longest 1 of 53 (a tie of identical 3-character options), shortest under the 30% threshold.
- **Negative stems.** One stem ("Which feature is typical of microservices but NOT of classic SOA?") is negative and capitalised. A lower-case "does not" in IT-13090 was reworded.
- **Distractors outside the notes.** A few distractors name codes or standards not taught here (HTTP 408, ISO 27001, ISO 9001, ISO 4217). The keyed answer and its explanation are always taught; these distractors need no knowledge beyond "not the one taught".
- **Scope.** 30 core microtopics each have at least one item. The two ENRICHMENT topics (GraphQL/gRPC S3.B.1.07; Saga S3.B.4.07) are in "Optional · Beyond syllabus" boxes with no items.

**Known limitations:**

1. **Summary-level access.** SRC-369 to SRC-391 were read through a web-fetch tool that returns an extract. For WSDL 2.0 and WS-Security, only the first 100,000 of about 120,000 characters were processed.
2. **302 Found** was not in the MDN extract; it is labelled `[EXPLANATION]` in Lesson 1.4 and no item keys on it.
3. **SOA, ESB and broker characterisations** (RabbitMQ, IBM MQ, ActiveMQ) rest on `[EXPLANATION]`, not a single inspected source. Only the Kafka item is keyed, on SRC-375.
4. **Gateway single-point-of-failure risk** is the author's explanation; SRC-377 does not discuss it.
5. **Where banks use SOAP** is marked `[HYPOTHESIS]`. No source on SBI's own interfaces was used.
6. **ISO 8583** was read from the ISO catalogue abstract only (the standard is paid).
7. **Sources not yet in the register.** SRC-369 to SRC-391 are in `m17_source_additions.csv` pending merge.
8. **Not independently reviewed.** All 53 items stay `DRAFT_FOR_REVIEW` and `active: false`.
