# Module M10: content validation report (v1)

**Date:** 5 December 2026. **Module:** M10 · Retrieval-Augmented Generation (RAG) (S2.B.1, S2.B.2, S2.B.3).
**Validator:** `_build/validate_module.py m10` (Python, `jsonschema`). Raw results: `_build/validation_m10.json`. Re-run with `python3 -I _build/validate_module.py m10`.

## 1. Summary

- **44 checks run, 44 passed, 0 failed.**
- Items: 48 (IT-10148..IT-10195), all `DRAFT_FOR_REVIEW`, `active=false`. Cognitive levels {'L1': 4, 'L2': 18, 'L3': 15, 'L4': 11}; difficulty {'D1': 5, 'D2': 18, 'D3': 15, 'D4': 10}; types {'CONCEPTUAL': 21, 'APPLICATION': 8, 'SCENARIO': 19}.
- New sources: 21 (SRC-188..SRC-418), appended to the register with status `ACCESSED_STUDY_M10`. Every one was opened and read on 5 Dec 2026.
- What the checks cannot tell you: whether an explanation is the clearest one, whether a distractor is too easy, and whether the difficulty labels match how hard you find the items. Those need your review.

## 2. Notes from the build

M10 v1 covers S2.B (RAG). Prerequisites are handled by recaps: M09 (S2.A.1, S2.A.3, Bridge 0.8 embeddings) and M05 (vector databases), both earlier in the recommended sequence; no new bridge. Evaluation terms (groundedness, faithfulness, relevance) are taught as general concepts from SRC-084; Ragas is shown only as one implementation and no item needs a library name or formula (consistent with the diagnostic IT-00019 ruling). Two P4 topics (GraphRAG S2.B.1.05, RAG evaluation frameworks S2.B.3.06) are in Beyond-syllabus boxes with no items. First build failed D14 (key longest 29/48); keys were reworded to sit inside the distractor length range (an intermediate pass overshot the shortest cue at 30/48 and was corrected). D21 flagged SRC-412 cited by a Unit 2 item but only in Units 1 and 3; a sourced sentence on query decomposition was added to Lesson 2.7. Final: longest 8/48, shortest 12/48. Microsoft's chunking page gives two different overlap figures (10-15% and 25%); the notes report both and teach overlap as a tuned setting. Sources fetched via WebFetch are summaries by the fetch tool; quoted phrases were checked against those summaries, and formula symbols for BM25 and MMR were reconstructed from the surrounding text (flagged in the register notes).

## 3. All checks

| ID | Result | Check | Detail |
|---|---|---|---|
| A01 | PASS | mock_blueprints.json unchanged since study-course work began (sha256) |  |
| A02 | PASS | Frozen revision_rules.json byte-identical (sha c4bde3fe...) |  |
| A03 | PASS | source_register.csv keeps CRLF line endings; source IDs unique | 357 rows |
| C01 | PASS | Notes contain one lesson (or optional box for P4: Manager syllabus or Beyond syllabus) for each of the 19 microtopics of S2.B.1, S2.B.2, S2.B.3 | 17 lessons + 2 optional; missing set(); extra set() |
| C02 | PASS | Every heading shows the package classification badge, priority tier and max cognitive level of its microtopic | [] |
| C03 | PASS | Every microtopic ID mentioned in the notes exists in microtopics.csv | set() |
| C04 | PASS | Only parser-supported badges and the standard evidence labels are used | unknown badges set(); unknown labels set() |
| C05 | PASS | Notes quote every official bullet text verbatim | [] |
| C06 | PASS | Manifest maps every microtopic to a notes section whose start/end lines point at the right heading | [] |
| C07 | PASS | Manifest bullet texts are verbatim |  |
| C08 | PASS | learning_priority_plan.csv lists this module as MODULE_DRAFT_v1 in the same lesson order as the notes | ['S2.B.1.01', 'S2.B.1.02', 'S2.B.1.03', 'S2.B.1.04', 'S2.B.1.05', 'S2.B.2.01', 'S2.B.2.02', 'S2.B.2.03', 'S2.B.2.04', 'S2.B.2.05', 'S2.B.2.06', 'S2.B.2.07', 'S2.B.2.08', 'S2.B.3.01', 'S2.B.3.02', 'S2.B.3.03', 'S2.B.3.05' |
| C09 | PASS | Study-first: no "study Mxx first/before" gate in the notes | [] |
| C10 | PASS | Lesson cross-references point only to modules earlier in the recommended sequence (never to unbuilt or later material) | refs ['05', '09']; later [] |
| D00 | PASS | Item IDs inside reserved range IT-10052..IT-10999, unique, contiguous from ID_START | IT-10148..IT-10195 |
| D01 | PASS | No item ID collides with the diagnostic, M09 or any other module | checked against 548 IDs; [] |
| D02 | PASS | All items valid against mock_blueprints.json item_schema (Draft 2020-12) | 48 items; [] |
| D03 | PASS | Every item level within target_cognitive_levels and not above max_cognitive_level | over []; off-target [] |
| D04 | PASS | Item microtopic in module scope; classification and bullet match the package | [] |
| D05 | PASS | Every P1-P3 microtopic has >= 1 item; P4 and documented optional-box overrides have none | {'S2.B.1.01': 4, 'S2.B.1.02': 3, 'S2.B.1.03': 2, 'S2.B.1.04': 2, 'S2.B.1.05': 0, 'S2.B.2.01': 3, 'S2.B.2.02': 3, 'S2.B.2.03': 3, 'S2.B.2.04': 3, 'S2.B.2.05': 4, 'S2.B.2.06': 2, 'S2.B.2.07': 2, 'S2.B.2.08': 3, 'S2.B.3.01' |
| D05b | PASS | No stem or option requires recall of a framework/regulation or tool named only in the Manager syllabus (NIST AI RMF, EU AI Act, ISO 42001, DPDP Act, FREE-AI, OWASP Top 10, SHAP/LIME) | [] |
| D06 | PASS | All items DRAFT_FOR_REVIEW and active=false (author and learner files) |  |
| D07 | PASS | Learner-facing file contains no keys, explanations, rationales or 4-option keys | [] |
| D08 | PASS | 4-option variants consistent (key preserved, dropped distractor absent, no duplicates) | [] |
| D09 | PASS | Every wrong option has a rationale; the key has none | [] |
| D10 | PASS | Every item reference source resolves to an ACCESSED register entry | [] |
| D11 | PASS | Stem length within limits (60 words L1-L3, 120 words L4-L5) | [] |
| D12 | PASS | Negative stems <= 15% and capitalised | 0/48 |
| D13 | PASS | No "all/none of the above" | [] |
| D14 | PASS | Option-length cue: key is longest in <= 30% and shortest in <= 30% of items (DESIGN threshold) | longest 8/48 ['IT-10151', 'IT-10160', 'IT-10175', 'IT-10183', 'IT-10185', 'IT-10186', 'IT-10189', 'IT-10192']; shortest 12/48 |
| D15 | PASS | Key positions balanced (5-opt each 15-25%, 4-opt each 20-30%) | {1: 10, 3: 9, 4: 9, 0: 10, 2: 10} {3: 12, 0: 12, 2: 12, 1: 12} |
| D16 | PASS | No near-duplicate stems within the module (ratio < 0.85) | [] |
| D17 | PASS | No stem duplicates a diagnostic, M09 or other-module stem (>= 0.85 any, >= 0.60 same microtopic) | [] |
| D18 | PASS | Difficulty consistent with tier and within ±1 of cognitive level | [] |
| D19 | PASS | Each practice set ordered by non-decreasing difficulty | [] |
| D20 | PASS | Every item lesson_ref points to the lesson that teaches its microtopic | [] |
| D21 | PASS | Every source cited by an item is cited in the same unit of the notes | [] |
| D22 | PASS | No Manager-only terms (RLHF, LoRA/QLoRA) in any item | [] |
| D23 | PASS | Answer key covers every item; learner sets = author records (IDs, positions, lesson_ref) | [] |
| D24 | PASS | Banking-framed items reported (not enforced for topic sets) | 19/48 |
| E01 | PASS | Every SRC cited in the notes resolves to an ACCESSED register entry | 32 cited; [] |
| E02 | PASS | New sources inside reserved range(s) SRC-129..199, SRC-410..479, registered, and cited in the notes | ['SRC-188', 'SRC-189', 'SRC-190', 'SRC-191', 'SRC-192', 'SRC-193', 'SRC-194', 'SRC-195', 'SRC-196', 'SRC-197', 'SRC-198', 'SRC-199', 'SRC-410', 'SRC-411', 'SRC-412', 'SRC-413', 'SRC-414', 'SRC-415', 'SRC-416', 'SRC-417', |
| E03 | PASS | m10_source_additions.csv matches the register rows for this module |  |
| E04 | PASS | Every FACT label names a source ID | 46 FACT labels; [] |
| E05 | PASS | Provider-specific API facts name the provider (reported: unqualified "system/developer role") | 0 unqualified mentions (review manually if > 0) |

## Check groups

- **A** package files untouched (mock_blueprints sha, frozen revision rules, register CRLF and unique IDs).
- **C** coverage and mapping (one lesson per microtopic, badges, verbatim bullets, manifest line ranges, plan order, study-first wording, cross-references only to earlier modules).
- **D** items (ID range and collisions, item_schema, levels, 4-option variants, rationales, length cue, key balance, near-duplicates against the diagnostic, M09 and other modules, difficulty order, lesson references, sources taught in the same unit, no Manager-only terms, answer-key coverage).
- **E** sources (all cited sources ACCESSED, new sources in range and cited, additions file matches the register, every FACT names a source).
