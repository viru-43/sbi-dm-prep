# Module M11: content validation report (v1)

**Date:** 5 December 2026. **Module:** M11 · AI agents, tool calling and human-in-the-loop (S2.C.1, S2.C.2).
**Validator:** `_build/validate_module.py m11` (Python, `jsonschema`). Raw results: `_build/validation_m11.json`. Re-run with `python3 -I _build/validate_module.py m11`.

## 1. Summary

- **43 checks run, 43 passed, 0 failed.**
- Items: 25 (IT-10052..IT-10076), all `DRAFT_FOR_REVIEW`, `active=false`. Cognitive levels {'L1': 2, 'L2': 11, 'L3': 5, 'L4': 7}; difficulty {'D1': 4, 'D2': 9, 'D3': 5, 'D4': 7}; types {'CONCEPTUAL': 11, 'APPLICATION': 7, 'SCENARIO': 7}.
- New sources: 14 (SRC-129..SRC-142), appended to the register with status `ACCESSED_STUDY_M11`. Every one was opened and read on 5 Dec 2026.
- What the checks cannot tell you: whether an explanation is the clearest one, whether a distractor is too easy, and whether the difficulty labels match how hard you find the items. Those need your review.

## 2. Notes from the build

- First run: 5 of 43 checks failed and were fixed before delivery. **D14** (key was the longest option in 16 of 25 items): 14 options were reworded (keys shortened or a distractor lengthened, no change of meaning) and 3 dropped-distractor choices changed so the 4-option form has no length cue either; now 4/25. **D21** (3 Unit 1 items cited SRC-135 but the source was only taught in Unit 2): two sourced sentences on least privilege were added to Lessons 1.1 and 1.3. **C06** (manifest headings were cut at 160 characters): headings are now stored in full (the same fix was applied to M09). **C04/E04** were validator false positives (error-tag names in backticks; the legend's `SRC-xxx` placeholder) and the checks were narrowed.
- A forward pointer to M17 in Lesson 1.3 (idempotency) was replaced by a one-line explanation so the lesson stands alone. The remaining mentions of M10, M14 and M19 are labelled as context-only pointers in the module header; nothing requires them.
- Lesson order is pedagogical (DESIGN): S2.C.1 .01, .04, .05, .02, .03, then the optional .06 box; S2.C.2 .01 to .04. learning_priority_plan.csv now follows this order and marks M11 rows MODULE_DRAFT_v1.
- Overlap with the diagnostic: no M11 stem is within 0.60 similarity of a same-microtopic diagnostic stem (IT-00020 agent loop, IT-00021) (D17).

## 3. All checks

| ID | Result | Check | Detail |
|---|---|---|---|
| A01 | PASS | mock_blueprints.json unchanged since study-course work began (sha256) |  |
| A02 | PASS | Frozen revision_rules.json byte-identical (sha c4bde3fe...) |  |
| A03 | PASS | source_register.csv keeps CRLF line endings; source IDs unique | 142 rows |
| C01 | PASS | Notes contain one lesson (or optional box for P4 Manager-adjacent) for each of the 10 microtopics of S2.C.1, S2.C.2 | 9 lessons + 1 optional; missing set(); extra set() |
| C02 | PASS | Every heading shows the package classification badge, priority tier and max cognitive level of its microtopic | [] |
| C03 | PASS | Every microtopic ID mentioned in the notes exists in microtopics.csv | set() |
| C04 | PASS | Only parser-supported badges and the standard evidence labels are used | unknown badges set(); unknown labels set() |
| C05 | PASS | Notes quote every official bullet text verbatim | [] |
| C06 | PASS | Manifest maps every microtopic to a notes section whose start/end lines point at the right heading | [] |
| C07 | PASS | Manifest bullet texts are verbatim |  |
| C08 | PASS | learning_priority_plan.csv lists this module as MODULE_DRAFT_v1 in the same lesson order as the notes | ['S2.C.1.01', 'S2.C.1.04', 'S2.C.1.05', 'S2.C.1.02', 'S2.C.1.03', 'S2.C.1.06', 'S2.C.2.01', 'S2.C.2.02', 'S2.C.2.03', 'S2.C.2.04'] |
| C09 | PASS | Study-first: no "study Mxx first/before" gate in the notes | [] |
| C10 | PASS | Lesson cross-references point only to modules earlier in the recommended sequence (never to unbuilt or later material) | refs ['09']; later [] |
| D00 | PASS | Item IDs inside reserved range IT-10052..IT-10999, unique, contiguous from ID_START | IT-10052..IT-10076 |
| D01 | PASS | No item ID collides with the diagnostic, M09 or any other module | checked against 119 IDs; [] |
| D02 | PASS | All items valid against mock_blueprints.json item_schema (Draft 2020-12) | 25 items; [] |
| D03 | PASS | Every item level within target_cognitive_levels and not above max_cognitive_level | over []; off-target [] |
| D04 | PASS | Item microtopic in module scope; classification and bullet match the package | [] |
| D05 | PASS | Every P1-P3 microtopic has >= 1 item; P4 has none | {'S2.C.1.01': 3, 'S2.C.1.02': 3, 'S2.C.1.03': 3, 'S2.C.1.04': 3, 'S2.C.1.05': 3, 'S2.C.1.06': 0, 'S2.C.2.01': 3, 'S2.C.2.02': 2, 'S2.C.2.03': 2, 'S2.C.2.04': 3} |
| D06 | PASS | All items DRAFT_FOR_REVIEW and active=false (author and learner files) |  |
| D07 | PASS | Learner-facing file contains no keys, explanations, rationales or 4-option keys | [] |
| D08 | PASS | 4-option variants consistent (key preserved, dropped distractor absent, no duplicates) | [] |
| D09 | PASS | Every wrong option has a rationale; the key has none | [] |
| D10 | PASS | Every item reference source resolves to an ACCESSED register entry | [] |
| D11 | PASS | Stem length within limits (60 words L1-L3, 120 words L4-L5) | [] |
| D12 | PASS | Negative stems <= 15% and capitalised | 0/25 |
| D13 | PASS | No "all/none of the above" | [] |
| D14 | PASS | Option-length cue: key is longest in <= 30% and shortest in <= 30% of items (DESIGN threshold) | longest 4/25 ['IT-10067', 'IT-10069', 'IT-10072', 'IT-10074']; shortest 0/25 |
| D15 | PASS | Key positions balanced (5-opt each 15-25%, 4-opt each 20-30%) | {0: 5, 1: 5, 4: 5, 3: 5, 2: 5} {3: 6, 2: 6, 0: 7, 1: 6} |
| D16 | PASS | No near-duplicate stems within the module (ratio < 0.85) | [] |
| D17 | PASS | No stem duplicates a diagnostic, M09 or other-module stem (>= 0.85 any, >= 0.60 same microtopic) | [] |
| D18 | PASS | Difficulty consistent with tier and within ±1 of cognitive level | [] |
| D19 | PASS | Each practice set ordered by non-decreasing difficulty | [] |
| D20 | PASS | Every item lesson_ref points to the lesson that teaches its microtopic | [] |
| D21 | PASS | Every source cited by an item is cited in the same unit of the notes | [] |
| D22 | PASS | No Manager-only terms (RLHF, LoRA/QLoRA) in any item | [] |
| D23 | PASS | Answer key covers every item; learner sets = author records (IDs, positions, lesson_ref) | [] |
| D24 | PASS | Banking-framed items reported (not enforced for topic sets) | 14/25 |
| E01 | PASS | Every SRC cited in the notes resolves to an ACCESSED register entry | 23 cited; [] |
| E02 | PASS | New sources inside reserved range SRC-129..199, registered, and cited in the notes | ['SRC-129', 'SRC-130', 'SRC-131', 'SRC-132', 'SRC-133', 'SRC-134', 'SRC-135', 'SRC-136', 'SRC-137', 'SRC-138', 'SRC-139', 'SRC-140', 'SRC-141', 'SRC-142'] |
| E03 | PASS | m11_source_additions.csv matches the register rows for this module |  |
| E04 | PASS | Every FACT label names a source ID | 43 FACT labels; [] |
| E05 | PASS | Provider-specific API facts name the provider (reported: unqualified "system/developer role") | 0 unqualified mentions (review manually if > 0) |

## Check groups

- **A** package files untouched (mock_blueprints sha, frozen revision rules, register CRLF and unique IDs).
- **C** coverage and mapping (one lesson per microtopic, badges, verbatim bullets, manifest line ranges, plan order, study-first wording, cross-references only to earlier modules).
- **D** items (ID range and collisions, item_schema, levels, 4-option variants, rationales, length cue, key balance, near-duplicates against the diagnostic, M09 and other modules, difficulty order, lesson references, sources taught in the same unit, no Manager-only terms, answer-key coverage).
- **E** sources (all cited sources ACCESSED, new sources in range and cited, additions file matches the register, every FACT names a source).
