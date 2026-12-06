# Module M18: content validation report (v1)

**Date:** 5 December 2026. **Validator:** `_build/validate_m15_21.py m18` (Python, `jsonschema`). Raw results: `_build/modules/m18/validation_results.json`. Re-run with `python3 -I _build/validate_m15_21.py m18` after `python3 -I _build/modpipe_m15_21.py m18`.
**Scope:** M18 notes, practice items, answer key, manifest and source additions. Checks mirror the M09 validator (coverage, item quality, sources) plus format checks for the local app.

## 1. Summary

- **51 automated checks run, 51 passed, 0 failed.**
- 12 microtopics: 11 taught and tested (P1-P3), 1 optional (P4, no items). 26 items IT-13160..IT-13185, all `DRAFT_FOR_REVIEW` and `active: false`.
- 27 sources cited in the notes, 19 new in this module (SRC-392 to SRC-621), recorded in `m18_source_additions.csv` and not yet merged into the register.
- Manual review is a self-review by the same author (Claude), not an independent expert review. Section 3 lists what was checked by hand.

## 2. Automated results

| ID | Check | Result | Detail |
|---|---|---|---|
| B01 | microtopics.csv and official_syllabus.json byte-identical to the approved v1.1.1 zip | PASS | {'microtopics.csv': True, 'official_syllabus.json': True} |
| B02 | source_register.csv not appended by this batch (SRC-340..409 and overflow SRC-620..689 rows live only in mXX_source_additions.csv until merged; rows already merged must match the additions file) | PASS | rows in range already in register: ['SRC-340', 'SRC-341', 'SRC-342', 'SRC-343', 'SRC-344', 'SRC-345', 'SRC-346', 'SRC-347', 'SRC-348', 'SRC-349', 'SRC-350', 'SRC-351', 'SRC-352', 'SRC-353', 'SRC-354', 'SRC-355', 'SRC-356', 'SRC-357', 'SRC-358', 'SRC-359', 'SRC-360', 'SRC-361', 'SRC-362', 'SRC-363',  |
| B03 | This batch's scripts never write M09 reference files or academic-handoff files (static scan of open(..., "w") and .write calls) | PASS | [] |
| C01 | Notes contain exactly one lesson or optional box for every one of the 12 M18 microtopics | PASS | 12 headings; missing set(); extra set(); dup [] |
| C02 | Every lesson heading shows its package classification badge; P4 topics only in optional boxes (Manager syllabus box for MANAGER_ADJACENT, Beyond syllabus box for ENRICHMENT); documented OPTIONAL_OVERRIDES only in a Manager syllabus box | PASS | [] |
| C03 | Every microtopic ID mentioned in the notes exists in microtopics.csv | PASS | set() |
| C04 | Cognitive ceiling printed in each lesson heading matches max_cognitive_level | PASS | 11 headings; mismatches [] |
| C05 | Manifest maps every microtopic to a notes section whose start_line is the heading line and end_line is in range | PASS | 12 mapped; bad [] |
| C06 | Notes and manifest quote every bullet text verbatim from official_syllabus.json | PASS |  |
| C07 | Lesson headings use exactly "### Lesson u.v · " and sit inside "## Unit u." of the same number; units numbered 1..n in order | PASS | units [1, 2]; bad [] |
| C08 | Only allowed backtick badges in headings (EXPLICIT, IMPLIED, SUPPORTING, OPTIONAL · MANAGER SYLLABUS) | PASS | {'EXPLICIT', 'SUPPORTING'} |
| C09 | Lesson numbers run 1.1, 1.2, ... within each unit without gaps | PASS | ['1.1', '1.2', '1.3', '1.4', '1.5', '1.6', '2.1', '2.2', '2.3', '2.4', '2.5'] |
| C10 | Unit-level elements present for every unit (objectives, big picture, comparisons, misconceptions, banking applications, revision summary); final revision sheet and source list present | PASS |  |
| D01 | All items valid against mock_blueprints.json item_schema (Draft 2020-12, jsonschema lib) | PASS | 26 items; errors [] |
| D02 | No item exceeds its microtopic max_cognitive_level | PASS | [] |
| D03 | Every item cognitive level is within the microtopic target_cognitive_levels | PASS | [] |
| D04 | Item classification, bullet and section match the package microtopic | PASS | [] |
| D05 | Every P1-P3 microtopic has >= 1 item; P4 (enrichment / Manager-adjacent) and documented OPTIONAL_OVERRIDES have none | PASS | 11 in scope; item counts per microtopic {3: 6, 1: 2, 2: 3, 0: 1}; uncovered [] |
| D06 | All items DRAFT_FOR_REVIEW and active=false (author and learner files) | PASS |  |
| D07 | Learner-facing file contains no answer keys, explanations or rationales | PASS | [] |
| D08 | 5 options per item; 4-option variants consistent (key preserved, dropped distractor absent, no duplicates) | PASS | [] |
| D09 | Every wrong option has a rationale; the key has none | PASS | [] |
| D10 | Every item reference source resolves to an ACCESSED entry (register or batch additions file) | PASS | [] |
| D11 | Stem length within handoff §12.2 limits (60 words L1-L3, 120 words L4-L5) | PASS | [] |
| D12 | Negative stems <= 15% and capitalised | PASS | 0/26 []; lower-case negatives [] |
| D13 | No "all of the above" or "none of the above" | PASS | [] |
| D14 | Option-length cue: keyed answer is the longest option in <= 30% and the shortest in <= 30% of items (DESIGN threshold; chance = 20%) | PASS | longest 1/26 = 4% ['IT-13177']; shortest 0/26 = 0% |
| D15 | Key positions balanced (each 5-opt position 15-25%, each 4-opt position 20-30%; with n items the band is widened to the nearest whole item) | PASS | 5-opt {2: 5, 4: 5, 3: 5, 1: 5, 0: 6}; 4-opt {2: 6, 1: 7, 3: 6, 0: 7} |
| D16 | No near-duplicate stems within the module (ratio < 0.85) | PASS | [] |
| D17 | No stem duplicates a diagnostic, M09 or other-module stem (any pair >= 0.85, or same-microtopic pair >= 0.60) | PASS | compared with 50 diagnostic, 51 M09, 754 other-module items; [] |
| D18 | Difficulty consistent with tier (qbank_tier_sourcing D-bands) and within ±1 of cognitive level | PASS | tier []; D/L [] |
| D19 | Each practice set is ordered by non-decreasing difficulty | PASS | [] |
| D20 | Every item lesson_ref points to the lesson that teaches its microtopic | PASS | [] |
| D21 | Every source cited by an item is also cited in the notes of the same unit (questions supported by taught material) | PASS | [] |
| D22 | No Manager-only terms in any DM item (FREE-AI|Sutra|RLHF|LoRA|QLoRA) | PASS | [] |
| D28 | No stem or option needs a framework or list named only in the Manager syllabus (NIST AI RMF, EU AI Act, ISO/IEC 42001, DPDP Act, RBI FREE-AI, OWASP Top 10 lists, SHAP/LIME) unless the DM microtopic itself names it (M12 review rule, 5 Dec) | PASS | [] |
| D23 | Banking-framed items reported (mock band 10-20% is DESIGN for full mocks; reported, not enforced for topic sets) | PASS | 12/26 = 46% |
| D24 | Answer key table agrees with author records for every item (5-opt and 4-opt letters) | PASS | [] |
| D25 | Item IDs unique, contiguous and inside the reserved block IT-13160..IT-13199 | PASS | IT-13160..IT-13185 |
| D26 | practice_set_id is PS-M18-Un for the unit of the bullet; set_position runs 1..n in every set | PASS |  |
| D27 | Every item cites at least one source and has an explanation; standards-detail items carry a note | PASS |  |
| E01 | Every SRC cited in the notes resolves to an ACCESSED entry (register or batch additions file) | PASS | 27 cited; unresolved [] |
| E02 | Every source new in this module is cited in the notes | PASS | [] |
| E03 | Every [FACT] label carries a source reference | PASS | 29 FACT labels; without source [] |
| E04 | No Manager-syllabus-only document cited (SRC-018, SRC-019, SRC-021 FREE-AI) | PASS | set() |
| E05 | New source IDs inside SRC-340..409 (overflow SRC-620..689), not reused by another module of the batch, not clashing with the register | PASS | new ['SRC-392']..['SRC-621'] (19); dupes []; clashes [] |
| E06 | No URL registered twice across the batch additions, and no new source repeats a URL already in the register under another ID | PASS | batch dupes []; already in register []; already-merged duplicate pairs (register clean-up, not a batch error) [] |
| E07 | Every new source records its access method (WEBFETCH extract or other) in notes | PASS |  |
| F01 | No notes text tells the learner to study another module first, or requires a diagnostic | PASS | [] |
| F02 | No Manager-only framework (RBI FREE-AI Sutras) taught in DM lessons | PASS | [] |
| F03 | Code and markup snippets reported (each should carry a reading note or inline comments; manual check in section 3) | PASS | 3 snippet(s) |

## 3. Manual review and known limitations

**What was checked by hand (self-review, same author):**

- Every `[FACT · SRC]` sentence was compared with the extract of the cited source. NIST glossary definitions, RFC 5280, RFC 2104, FIPS 186-5 and the PCI tokenisation guidelines are quoted as returned.
- **Manager-framework rule (M12 review, 5 Dec) and S4.A.3.05.** The first v1 build moved S4.A.3.05 (OWASP Top 10 lists) to an optional Manager box. On the coordinator's follow-up, "the package's classification wins". The package classifies S4.A.3.05 as SUPPORTING, not MANAGER_ADJACENT, so it is restored as Lesson 2.5 with one awareness item. The item asks what the list is, not ranks to memorise. D28 allows the OWASP name here only because the microtopic itself names it. OWASP cheat sheets elsewhere are cited only for defensive techniques. The pipeline copy and validator keep `OPTIONAL_OVERRIDES` support (C02, D05), but M18 does not use it.
- **S4.A.2.03 kept as a lesson with one item.** Digital signatures and HMAC are SUPPORTING and outside the DM bullets, but they are a general cryptographic concept, not a Manager-only framework. They are needed for certificates (Lesson 1.4), and analysed official papers test the definition of a digital signature. Flagged here as a decision for Virendra.
- **Overlap with the diagnostic.** IT-00040 (how to store passwords) and IT-00041 (primary SQL-injection defence) cover the same microtopics. The M18 items take different angles: diagnosing an unsalted-SHA-256 breach, and repairing a block-list "fix". D17 found no overlap at or above 0.6.
- **Option-length cue.** The first build had the key longest in 16 of 25 items (64%). Keys were shortened, which overshot to shortest in 9 of 25 (36%). Eleven distractors were then shortened. The final figures are in check D14 above.
- **Pattern evidence.** Lesson 1.1 covers the three analysed S4.A.2.01 themes (which key a sender uses, pairwise key counts, where asymmetric encryption is unsuitable). Items were written fresh and do not copy external questions.

**Known limitations:**

1. **Summary-level access.** SRC-392 to SRC-409, SRC-620 and SRC-621 were read through a web-fetch tool that returns an extract. RFC 5280 and the PCI guidelines were processed to 100,000 of about 120,000 characters. FIPS 180-4, FIPS 186-5 and SP 800-88 were read from their abstract pages only, so algorithm names (SHA-256, RSA, ECDSA) and sanitisation methods (clear, purge, destroy) are labelled `[EXPLANATION]` where used.
2. **TLS handshake detail.** MDN says only that the two sides agree on a secret key. The hybrid (public-key exchange, symmetric session) description is `[EXPLANATION]`.
3. **OCSP and "BOLA = IDOR"** are author explanations. Neither IDOR source uses the term BOLA; it appears only in the OWASP API list in the optional box.
4. **OWASP Top 10:2025 release date** is not on the page read. The list is marked `[VERSIONED]`.
5. **Sources not yet in the register.** SRC-392 to SRC-409 (end of the main block) and SRC-620 to SRC-621 (overflow block) are in `m18_source_additions.csv` pending merge.
6. **Not independently reviewed.** All 26 items stay `DRAFT_FOR_REVIEW` and `active: false`.
