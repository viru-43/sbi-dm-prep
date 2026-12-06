# Module M05: content validation report (v1)

**Date:** 5 December 2026. **Module:** M05 · Relational databases, SQL, NoSQL and vector databases (S1.B.2, S1.B.3).
**Validator:** `_build/validate_module.py m05` (Python, `jsonschema`). Raw results: `_build/validation_m05.json`. Re-run with `python3 -I _build/validate_module.py m05`.

## 1. Summary

- **44 checks run, 44 passed, 0 failed.**
- Items: 45 (IT-10103..IT-10147), all `DRAFT_FOR_REVIEW`, `active=false`. Cognitive levels {'L1': 5, 'L2': 22, 'L3': 10, 'L4': 8}; difficulty {'D1': 7, 'D2': 21, 'D3': 10, 'D4': 7}; types {'CONCEPTUAL': 27, 'APPLICATION': 11, 'SCENARIO': 7}.
- New sources: 27 (SRC-161..SRC-187), appended to the register with status `ACCESSED_STUDY_M05`. Every one was opened and read on 5 Dec 2026.
- What the checks cannot tell you: whether an explanation is the clearest one, whether a distractor is too easy, and whether the difficulty labels match how hard you find the items. Those need your review.

## 2. Notes from the build

M05 v1 first build failed D14 (keyed option longest in 16/45). Six keyed options were reworded to sit within the distractor length range (IT-10118, IT-10125, IT-10131, IT-10133, IT-10134, IT-10140); a first attempt overshot the shortest cue (18/45) and was corrected. Final: longest 10/45, shortest 13/45. Earlier in drafting, two sentences attributed to SRC-053 and SRC-054 were removed after re-reading the pages showed they did not support them. S1.B.2.11 is P4 enrichment in a Beyond-syllabus box; S1.B.3.09 is Manager-adjacent in an optional box; neither has items.

## 3. All checks

| ID | Result | Check | Detail |
|---|---|---|---|
| A01 | PASS | mock_blueprints.json unchanged since study-course work began (sha256) |  |
| A02 | PASS | Frozen revision_rules.json byte-identical (sha c4bde3fe...) |  |
| A03 | PASS | source_register.csv keeps CRLF line endings; source IDs unique | 264 rows |
| C01 | PASS | Notes contain one lesson (or optional box for P4: Manager syllabus or Beyond syllabus) for each of the 28 microtopics of S1.B.2, S1.B.3 | 26 lessons + 2 optional; missing set(); extra set() |
| C02 | PASS | Every heading shows the package classification badge, priority tier and max cognitive level of its microtopic | [] |
| C03 | PASS | Every microtopic ID mentioned in the notes exists in microtopics.csv | set() |
| C04 | PASS | Only parser-supported badges and the standard evidence labels are used | unknown badges set(); unknown labels set() |
| C05 | PASS | Notes quote every official bullet text verbatim | [] |
| C06 | PASS | Manifest maps every microtopic to a notes section whose start/end lines point at the right heading | [] |
| C07 | PASS | Manifest bullet texts are verbatim |  |
| C08 | PASS | learning_priority_plan.csv lists this module as MODULE_DRAFT_v1 in the same lesson order as the notes | ['S1.B.2.01', 'S1.B.2.10', 'S1.B.2.04', 'S1.B.2.05', 'S1.B.2.09', 'S1.B.2.07', 'S1.B.2.08', 'S1.B.2.02', 'S1.B.2.03', 'S1.B.2.06', 'S1.B.2.11', 'S1.B.3.01', 'S1.B.3.06', 'S1.B.3.02', 'S1.B.3.04', 'S1.B.3.03', 'S1.B.3.05' |
| C09 | PASS | Study-first: no "study Mxx first/before" gate in the notes | [] |
| C10 | PASS | Lesson cross-references point only to modules earlier in the recommended sequence (never to unbuilt or later material) | refs []; later [] |
| D00 | PASS | Item IDs inside reserved range IT-10052..IT-10999, unique, contiguous from ID_START | IT-10103..IT-10147 |
| D01 | PASS | No item ID collides with the diagnostic, M09 or any other module | checked against 373 IDs; [] |
| D02 | PASS | All items valid against mock_blueprints.json item_schema (Draft 2020-12) | 45 items; [] |
| D03 | PASS | Every item level within target_cognitive_levels and not above max_cognitive_level | over []; off-target [] |
| D04 | PASS | Item microtopic in module scope; classification and bullet match the package | [] |
| D05 | PASS | Every P1-P3 microtopic has >= 1 item; P4 and documented optional-box overrides have none | {'S1.B.2.01': 2, 'S1.B.2.02': 2, 'S1.B.2.03': 2, 'S1.B.2.04': 2, 'S1.B.2.05': 2, 'S1.B.2.06': 2, 'S1.B.2.07': 2, 'S1.B.2.08': 1, 'S1.B.2.09': 2, 'S1.B.2.10': 1, 'S1.B.2.11': 0, 'S1.B.3.01': 2, 'S1.B.3.02': 2, 'S1.B.3.03' |
| D05b | PASS | No stem or option requires recall of a framework/regulation or tool named only in the Manager syllabus (NIST AI RMF, EU AI Act, ISO 42001, DPDP Act, FREE-AI, OWASP Top 10, SHAP/LIME) | [] |
| D06 | PASS | All items DRAFT_FOR_REVIEW and active=false (author and learner files) |  |
| D07 | PASS | Learner-facing file contains no keys, explanations, rationales or 4-option keys | [] |
| D08 | PASS | 4-option variants consistent (key preserved, dropped distractor absent, no duplicates) | [] |
| D09 | PASS | Every wrong option has a rationale; the key has none | [] |
| D10 | PASS | Every item reference source resolves to an ACCESSED register entry | [] |
| D11 | PASS | Stem length within limits (60 words L1-L3, 120 words L4-L5) | [] |
| D12 | PASS | Negative stems <= 15% and capitalised | 1/45 |
| D13 | PASS | No "all/none of the above" | [] |
| D14 | PASS | Option-length cue: key is longest in <= 30% and shortest in <= 30% of items (DESIGN threshold) | longest 10/45 ['IT-10115', 'IT-10120', 'IT-10121', 'IT-10124', 'IT-10126', 'IT-10127', 'IT-10132', 'IT-10137', 'IT-10144', 'IT-10145']; shortest 13/45 |
| D15 | PASS | Key positions balanced (5-opt each 15-25%, 4-opt each 20-30%) | {3: 9, 1: 9, 2: 9, 4: 9, 0: 9} {1: 11, 3: 11, 0: 12, 2: 11} |
| D16 | PASS | No near-duplicate stems within the module (ratio < 0.85) | [] |
| D17 | PASS | No stem duplicates a diagnostic, M09 or other-module stem (>= 0.85 any, >= 0.60 same microtopic) | [] |
| D18 | PASS | Difficulty consistent with tier and within ±1 of cognitive level | [] |
| D19 | PASS | Each practice set ordered by non-decreasing difficulty | [] |
| D20 | PASS | Every item lesson_ref points to the lesson that teaches its microtopic | [] |
| D21 | PASS | Every source cited by an item is cited in the same unit of the notes | [] |
| D22 | PASS | No Manager-only terms (RLHF, LoRA/QLoRA) in any item | [] |
| D23 | PASS | Answer key covers every item; learner sets = author records (IDs, positions, lesson_ref) | [] |
| D24 | PASS | Banking-framed items reported (not enforced for topic sets) | 19/45 |
| E01 | PASS | Every SRC cited in the notes resolves to an ACCESSED register entry | 33 cited; [] |
| E02 | PASS | New sources inside reserved range(s) SRC-129..199, SRC-410..479, registered, and cited in the notes | ['SRC-161', 'SRC-162', 'SRC-163', 'SRC-164', 'SRC-165', 'SRC-166', 'SRC-167', 'SRC-168', 'SRC-169', 'SRC-170', 'SRC-171', 'SRC-172', 'SRC-173', 'SRC-174', 'SRC-175', 'SRC-176', 'SRC-177', 'SRC-178', 'SRC-179', 'SRC-180', |
| E03 | PASS | m05_source_additions.csv matches the register rows for this module |  |
| E04 | PASS | Every FACT label names a source ID | 84 FACT labels; [] |
| E05 | PASS | Provider-specific API facts name the provider (reported: unqualified "system/developer role") | 0 unqualified mentions (review manually if > 0) |

## Check groups

- **A** package files untouched (mock_blueprints sha, frozen revision rules, register CRLF and unique IDs).
- **C** coverage and mapping (one lesson per microtopic, badges, verbatim bullets, manifest line ranges, plan order, study-first wording, cross-references only to earlier modules).
- **D** items (ID range and collisions, item_schema, levels, 4-option variants, rationales, length cue, key balance, near-duplicates against the diagnostic, M09 and other modules, difficulty order, lesson references, sources taught in the same unit, no Manager-only terms, answer-key coverage).
- **E** sources (all cited sources ACCESSED, new sources in range and cited, additions file matches the register, every FACT names a source).
