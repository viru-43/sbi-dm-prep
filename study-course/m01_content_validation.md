# Module M01: content validation report (v1)

**Date:** 5 December 2026. **Module:** M01 · Programming fundamentals: constructs, OOP and data structures (S1.A.1, S1.A.2).
**Validator:** `_build/validate_module_m01_04.py m01` (a copy of the shared `validate_module.py` that also reads this module's pending `m01_source_additions.csv`) (Python, `jsonschema`). Raw results: `_build/validation_m01.json`. Re-run with `python3 -I _build/validate_module_m01_04.py m01`.

## 1. Summary

- **43 checks run, 43 passed, 0 failed.**
- Items: 63 (IT-11000..IT-11062), all `DRAFT_FOR_REVIEW`, `active=false`. Cognitive levels {'L1': 1, 'L2': 28, 'L3': 29, 'L4': 5}; difficulty {'D1': 11, 'D2': 26, 'D3': 22, 'D4': 4}; types {'CONCEPTUAL': 26, 'APPLICATION': 32, 'SCENARIO': 5}.
- New sources: 17 (SRC-200..SRC-216), written to `m01_source_additions.csv` with status `ACCESSED_STUDY_M01` for another thread to merge into the register (not appended here). Every one was opened through the web-fetch tool on 5 Dec 2026; the notes column records which parts were read.
- What the checks cannot tell you: whether an explanation is the clearest one, whether a distractor is too easy, and whether the difficulty labels match how hard you find the items. Those need your review.

## 2. Notes from the build

M01 has 36 microtopics: 34 lessons plus 2 optional Beyond-syllabus boxes (S1.A.1.16, S1.A.2.20, ENRICHMENT, no items). Lesson numbers run to 1.15 and 2.19, so the build uses _build/modpipe_m01_04.py, a copy of the shared pipeline whose manifest pattern accepts two-digit lesson numbers and which records PATTERN_FROM_EXTERNAL items. Teaching order differs from ID order once: Big-O (S1.A.2.17, supporting) is Lesson 2.8, before the data-structure lessons that use it (LESSON_ORDER in module.py). Code correctness: every code output in the notes and items was produced by running it in CPython 3.13.18. An automatic check (/tmp script, re-runnable from the item file) executed the 11 item stems that contain code: 9 printed exactly the keyed option; the other 2 are a line-count question (6 lines, verified) and a function definition whose call t(5) is in the stem text (output 5 3 1 1 3 5, verified). 15 of 63 items are PATTERN_FROM_EXTERNAL: their format follows a recorded external question (ext_pattern_record_ids), but the content, numbers and options are original; no previous-year question is reproduced. Source access: all 17 new sources were opened with the web-fetch tool, which converts the page and quotes it; four long pages (SRC-201 data model, SRC-202 built-in types, SRC-204 glossary, SRC-210 built-in functions) were read only in part, as each register note says. Because the data-model section on special methods was not reached, three behaviours are labelled EXPLANATION (observed in CPython 3.13), not FACT: str() falling back to __repr__, a class defining __eq__ without __hash__ becoming unhashable, and a second same-named method replacing the first. The terms strong/weak typing and the guideline 'favour composition over inheritance' carry FLAG labels. Limitation: SRC-200 to SRC-216 are pending merge into academic-handoff/source_register.csv; checks D10, E01 to E03 read them from m01_source_additions.csv until then.

## 3. All checks

| ID | Result | Check | Detail |
|---|---|---|---|
| A01 | PASS | mock_blueprints.json unchanged since study-course work began (sha256) |  |
| A02 | PASS | Frozen revision_rules.json byte-identical (sha c4bde3fe...) |  |
| A03 | PASS | source_register.csv keeps CRLF line endings; source IDs unique | 178 register rows; 17 pending-merge rows from M01-M04 additions files |
| C01 | PASS | Notes contain one lesson (or optional box for P4: Manager syllabus or Beyond syllabus) for each of the 36 microtopics of S1.A.1, S1.A.2 | 34 lessons + 2 optional; missing set(); extra set() |
| C02 | PASS | Every heading shows the package classification badge, priority tier and max cognitive level of its microtopic | [] |
| C03 | PASS | Every microtopic ID mentioned in the notes exists in microtopics.csv | set() |
| C04 | PASS | Only parser-supported badges and the standard evidence labels are used | unknown badges set(); unknown labels set() |
| C05 | PASS | Notes quote every official bullet text verbatim | [] |
| C06 | PASS | Manifest maps every microtopic to a notes section whose start/end lines point at the right heading | [] |
| C07 | PASS | Manifest bullet texts are verbatim |  |
| C08 | PASS | learning_priority_plan.csv lists this module as MODULE_DRAFT_v1 in the same lesson order as the notes | ['S1.A.1.01', 'S1.A.1.02', 'S1.A.1.03', 'S1.A.1.04', 'S1.A.1.05', 'S1.A.1.06', 'S1.A.1.07', 'S1.A.1.08', 'S1.A.1.09', 'S1.A.1.10', 'S1.A.1.11', 'S1.A.1.12', 'S1.A.1.13', 'S1.A.1.14', 'S1.A.1.16', 'S1.A.1.15', 'S1.A.2.01' |
| C09 | PASS | Study-first: no "study Mxx first/before" gate in the notes | [] |
| C10 | PASS | Lesson cross-references point only to modules earlier in the recommended sequence (never to unbuilt or later material) | refs []; later [] |
| D00 | PASS | Item IDs inside reserved range IT-11000..IT-11999, unique, contiguous from ID_START | IT-11000..IT-11062 |
| D01 | PASS | No item ID collides with the diagnostic, M09 or any other module | checked against 212 IDs; [] |
| D02 | PASS | All items valid against mock_blueprints.json item_schema (Draft 2020-12) | 63 items; [] |
| D03 | PASS | Every item level within target_cognitive_levels and not above max_cognitive_level | over []; off-target [] |
| D04 | PASS | Item microtopic in module scope; classification and bullet match the package | [] |
| D05 | PASS | Every P1-P3 microtopic has >= 1 item; P4 has none | {'S1.A.1.01': 2, 'S1.A.1.02': 2, 'S1.A.1.03': 2, 'S1.A.1.04': 2, 'S1.A.1.05': 2, 'S1.A.1.06': 2, 'S1.A.1.07': 1, 'S1.A.1.08': 2, 'S1.A.1.09': 2, 'S1.A.1.10': 2, 'S1.A.1.11': 2, 'S1.A.1.12': 1, 'S1.A.1.13': 3, 'S1.A.1.14' |
| D06 | PASS | All items DRAFT_FOR_REVIEW and active=false (author and learner files) |  |
| D07 | PASS | Learner-facing file contains no keys, explanations, rationales or 4-option keys | [] |
| D08 | PASS | 4-option variants consistent (key preserved, dropped distractor absent, no duplicates) | [] |
| D09 | PASS | Every wrong option has a rationale; the key has none | [] |
| D10 | PASS | Every item reference source resolves to an ACCESSED register entry | [] |
| D11 | PASS | Stem length within limits (60 words L1-L3, 120 words L4-L5) | [] |
| D12 | PASS | Negative stems <= 15% and capitalised | 0/63 |
| D13 | PASS | No "all/none of the above" | [] |
| D14 | PASS | Option-length cue: key is longest in <= 30% and shortest in <= 30% of items (DESIGN threshold) | longest 12/63 ['IT-11003', 'IT-11004', 'IT-11014', 'IT-11022', 'IT-11023', 'IT-11026', 'IT-11046', 'IT-11051', 'IT-11054', 'IT-11057', 'IT-11058', 'IT-11059']; shortest 14/63 |
| D15 | PASS | Key positions balanced (5-opt each 15-25%, 4-opt each 20-30%) | {4: 12, 2: 13, 3: 12, 0: 13, 1: 13} {3: 15, 2: 16, 1: 16, 0: 16} |
| D16 | PASS | No near-duplicate stems within the module (ratio < 0.85) | [] |
| D17 | PASS | No stem duplicates a diagnostic, M09 or other-module stem (>= 0.85 any, >= 0.60 same microtopic) | [] |
| D18 | PASS | Difficulty consistent with tier and within ±1 of cognitive level | [] |
| D19 | PASS | Each practice set ordered by non-decreasing difficulty | [] |
| D20 | PASS | Every item lesson_ref points to the lesson that teaches its microtopic | [] |
| D21 | PASS | Every source cited by an item is cited in the same unit of the notes | [] |
| D22 | PASS | No Manager-only terms (RLHF, LoRA/QLoRA) in any item | [] |
| D23 | PASS | Answer key covers every item; learner sets = author records (IDs, positions, lesson_ref) | [] |
| D24 | PASS | Banking-framed items reported (not enforced for topic sets) | 7/63 |
| E01 | PASS | Every SRC cited in the notes resolves to an ACCESSED register entry | 22 cited; [] |
| E02 | PASS | New sources inside reserved range SRC-200..269, registered (or pending merge), and cited in the notes | ['SRC-200', 'SRC-201', 'SRC-202', 'SRC-203', 'SRC-204', 'SRC-205', 'SRC-206', 'SRC-207', 'SRC-208', 'SRC-209', 'SRC-210', 'SRC-211', 'SRC-212', 'SRC-213', 'SRC-214', 'SRC-215', 'SRC-216'] |
| E03 | PASS | m01_source_additions.csv matches the register rows for this module |  |
| E04 | PASS | Every FACT label names a source ID | 129 FACT labels; [] |
| E05 | PASS | Provider-specific API facts name the provider (reported: unqualified "system/developer role") | 0 unqualified mentions (review manually if > 0) |

## Check groups

- **A** package files untouched (mock_blueprints sha, frozen revision rules, register CRLF and unique IDs).
- **C** coverage and mapping (one lesson per microtopic, badges, verbatim bullets, manifest line ranges, plan order, study-first wording, cross-references only to earlier modules).
- **D** items (ID range and collisions, item_schema, levels, 4-option variants, rationales, length cue, key balance, near-duplicates against the diagnostic, M09 and other modules, difficulty order, lesson references, sources taught in the same unit, no Manager-only terms, answer-key coverage).
- **E** sources (all cited sources ACCESSED, new sources in range and cited, additions file matches the register, every FACT names a source).
