# Module M04: content validation report (v1)

**Date:** 5 December 2026. **Module:** M04 · Data preprocessing, data quality, feature preparation and exploratory data analysis (S1.B.1).
**Validator:** `_build/validate_module_m01_04.py m04` (a copy of the shared `validate_module.py` that also reads this module's pending `m04_source_additions.csv`) (Python, `jsonschema`). Raw results: `_build/validation_m04.json`. Re-run with `python3 -I _build/validate_module_m01_04.py m04`.

## 1. Summary

- **43 checks run, 43 passed, 0 failed.**
- Items: 29 (IT-11107..IT-11135), all `DRAFT_FOR_REVIEW`, `active=false`. Cognitive levels {'L1': 5, 'L2': 15, 'L3': 6, 'L4': 3}; difficulty {'D1': 6, 'D2': 13, 'D3': 7, 'D4': 3}; types {'CONCEPTUAL': 11, 'APPLICATION': 13, 'SCENARIO': 5}.
- New sources: 29 (SRC-266..SRC-504), written to `m04_source_additions.csv` with status `ACCESSED_STUDY_M04` for another thread to merge into the register (not appended here). Every one was opened through the web-fetch tool on 5 Dec 2026; the notes column records which parts were read.
- What the checks cannot tell you: whether an explanation is the clearest one, whether a distractor is too easy, and whether the difficulty labels match how hard you find the items. Those need your review.

## 2. Notes from the build

Build notes: 29 items (IT-11107..IT-11135), 5 PATTERN_FROM_EXTERNAL (GATE2024-Q034 updated mean, GATE2026-Q062 sample variance, ICERT2023-Q050 conditional probability/independence, GATE2026-Q057 Bayes posterior, GATE2024-Q027 z-score; format only, content original). 29 new sources: SRC-266..269 plus the overflow block SRC-480..504 (coordinator-assigned to this thread), all accessed by WebFetch on 5 Dec 2026; many returned summary-level quotes, marked in the notes column; the Bayes PDF (SRC-497) had a garbled formula that was reconstructed and is FLAGged. Existing sources reused: SRC-001, 048, 225, 230, 232, 288, 292. All worked numbers and code outputs were rerun (pandas 3.0.5, scikit-learn 1.9.1). S1.B.1.16 hypothesis testing is an optional MANAGER_ADJACENT box with no items. Validator patched (modpipe_m01_04/validate_module_m01_04) to accept SRC_RANGE as a list of ranges, as the shared tools do. First runs: D14 key longest 12/29, then shortest 11/29 after over-shortening; keys rebalanced, rerun 43/43.

## 3. All checks

| ID | Result | Check | Detail |
|---|---|---|---|
| A01 | PASS | mock_blueprints.json unchanged since study-course work began (sha256) |  |
| A02 | PASS | Frozen revision_rules.json byte-identical (sha c4bde3fe...) |  |
| A03 | PASS | source_register.csv keeps CRLF line endings; source IDs unique | 357 register rows; 29 pending-merge rows from M01-M04 additions files |
| C01 | PASS | Notes contain one lesson (or optional box for P4: Manager syllabus or Beyond syllabus) for each of the 16 microtopics of S1.B.1 | 15 lessons + 1 optional; missing set(); extra set() |
| C02 | PASS | Every heading shows the package classification badge, priority tier and max cognitive level of its microtopic | [] |
| C03 | PASS | Every microtopic ID mentioned in the notes exists in microtopics.csv | set() |
| C04 | PASS | Only parser-supported badges and the standard evidence labels are used | unknown badges set(); unknown labels set() |
| C05 | PASS | Notes quote every official bullet text verbatim | [] |
| C06 | PASS | Manifest maps every microtopic to a notes section whose start/end lines point at the right heading | [] |
| C07 | PASS | Manifest bullet texts are verbatim |  |
| C08 | PASS | learning_priority_plan.csv lists this module as MODULE_DRAFT_v1 in the same lesson order as the notes | ['S1.B.1.11', 'S1.B.1.14', 'S1.B.1.15', 'S1.B.1.16', 'S1.B.1.12', 'S1.B.1.13', 'S1.B.1.03', 'S1.B.1.04', 'S1.B.1.01', 'S1.B.1.02', 'S1.B.1.05', 'S1.B.1.06', 'S1.B.1.07', 'S1.B.1.08', 'S1.B.1.09', 'S1.B.1.10'] |
| C09 | PASS | Study-first: no "study Mxx first/before" gate in the notes | [] |
| C10 | PASS | Lesson cross-references point only to modules earlier in the recommended sequence (never to unbuilt or later material) | refs ['02']; later [] |
| D00 | PASS | Item IDs inside reserved range IT-11000..IT-11999, unique, contiguous from ID_START | IT-11107..IT-11135 |
| D01 | PASS | No item ID collides with the diagnostic, M09 or any other module | checked against 596 IDs; [] |
| D02 | PASS | All items valid against mock_blueprints.json item_schema (Draft 2020-12) | 29 items; [] |
| D03 | PASS | Every item level within target_cognitive_levels and not above max_cognitive_level | over []; off-target [] |
| D04 | PASS | Item microtopic in module scope; classification and bullet match the package | [] |
| D05 | PASS | Every P1-P3 microtopic has >= 1 item; P4 has none | {'S1.B.1.01': 2, 'S1.B.1.02': 2, 'S1.B.1.03': 2, 'S1.B.1.04': 1, 'S1.B.1.05': 2, 'S1.B.1.06': 3, 'S1.B.1.07': 1, 'S1.B.1.08': 2, 'S1.B.1.09': 2, 'S1.B.1.10': 2, 'S1.B.1.11': 3, 'S1.B.1.12': 2, 'S1.B.1.13': 1, 'S1.B.1.14' |
| D06 | PASS | All items DRAFT_FOR_REVIEW and active=false (author and learner files) |  |
| D07 | PASS | Learner-facing file contains no keys, explanations, rationales or 4-option keys | [] |
| D08 | PASS | 4-option variants consistent (key preserved, dropped distractor absent, no duplicates) | [] |
| D09 | PASS | Every wrong option has a rationale; the key has none | [] |
| D10 | PASS | Every item reference source resolves to an ACCESSED register entry | [] |
| D11 | PASS | Stem length within limits (60 words L1-L3, 120 words L4-L5) | [] |
| D12 | PASS | Negative stems <= 15% and capitalised | 0/29 |
| D13 | PASS | No "all/none of the above" | [] |
| D14 | PASS | Option-length cue: key is longest in <= 30% and shortest in <= 30% of items (DESIGN threshold) | longest 5/29 ['IT-11111', 'IT-11119', 'IT-11122', 'IT-11123', 'IT-11127']; shortest 7/29 |
| D15 | PASS | Key positions balanced (5-opt each 15-25%, 4-opt each 20-30%) | {2: 6, 4: 5, 1: 6, 3: 6, 0: 6} {2: 7, 0: 8, 1: 7, 3: 7} |
| D16 | PASS | No near-duplicate stems within the module (ratio < 0.85) | [] |
| D17 | PASS | No stem duplicates a diagnostic, M09 or other-module stem (>= 0.85 any, >= 0.60 same microtopic) | [] |
| D18 | PASS | Difficulty consistent with tier and within ±1 of cognitive level | [] |
| D19 | PASS | Each practice set ordered by non-decreasing difficulty | [] |
| D20 | PASS | Every item lesson_ref points to the lesson that teaches its microtopic | [] |
| D21 | PASS | Every source cited by an item is cited in the same unit of the notes | [] |
| D22 | PASS | No Manager-only terms (RLHF, LoRA/QLoRA) in any item | [] |
| D23 | PASS | Answer key covers every item; learner sets = author records (IDs, positions, lesson_ref) | [] |
| D24 | PASS | Banking-framed items reported (not enforced for topic sets) | 13/29 |
| E01 | PASS | Every SRC cited in the notes resolves to an ACCESSED register entry | 36 cited; [] |
| E02 | PASS | New sources inside reserved range(s) SRC-200..269, SRC-480..549, registered (or pending merge), and cited in the notes | ['SRC-266', 'SRC-267', 'SRC-268', 'SRC-269', 'SRC-480', 'SRC-481', 'SRC-482', 'SRC-483', 'SRC-484', 'SRC-485', 'SRC-486', 'SRC-487', 'SRC-488', 'SRC-489', 'SRC-490', 'SRC-491', 'SRC-492', 'SRC-493', 'SRC-494', 'SRC-495', |
| E03 | PASS | m04_source_additions.csv matches the register rows for this module |  |
| E04 | PASS | Every FACT label names a source ID | 51 FACT labels; [] |
| E05 | PASS | Provider-specific API facts name the provider (reported: unqualified "system/developer role") | 0 unqualified mentions (review manually if > 0) |

## Check groups

- **A** package files untouched (mock_blueprints sha, frozen revision rules, register CRLF and unique IDs).
- **C** coverage and mapping (one lesson per microtopic, badges, verbatim bullets, manifest line ranges, plan order, study-first wording, cross-references only to earlier modules).
- **D** items (ID range and collisions, item_schema, levels, 4-option variants, rationales, length cue, key balance, near-duplicates against the diagnostic, M09 and other modules, difficulty order, lesson references, sources taught in the same unit, no Manager-only terms, answer-key coverage).
- **E** sources (all cited sources ACCESSED, new sources in range and cited, additions file matches the register, every FACT names a source).
