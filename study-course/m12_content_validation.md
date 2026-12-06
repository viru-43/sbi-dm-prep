# Module M12: content validation report (v1)

**Date:** 5 December 2026. **Module:** M12 · Responsible AI, bias, privacy and safe use (S2.D.1, S2.D.2).
**Validator:** `_build/validate_module.py m12` (Python, `jsonschema`). Raw results: `_build/validation_m12.json`. Re-run with `python3 -I _build/validate_module.py m12`.

## 1. Summary

- **44 checks run, 44 passed, 0 failed.**
- Items: 26 (IT-10077..IT-10102), all `DRAFT_FOR_REVIEW`, `active=false`. Cognitive levels {'L1': 3, 'L2': 11, 'L3': 6, 'L4': 6}; difficulty {'D1': 5, 'D2': 9, 'D3': 7, 'D4': 5}; types {'CONCEPTUAL': 13, 'APPLICATION': 7, 'SCENARIO': 6}.
- New sources: 18 (SRC-143..SRC-160), appended to the register with status `ACCESSED_STUDY_M12`. Every one was opened and read on 5 Dec 2026.
- What the checks cannot tell you: whether an explanation is the clearest one, whether a distractor is too easy, and whether the difficulty labels match how hard you find the items. Those need your review.

## 2. Notes from the build

- **FREE-AI moved to an optional box (coordinator check, 12:05 UTC).** S2.D.1.07 (RBI FREE-AI) is not named in any DM bullet: the package marks it in_dm_official_scope = N (SUPPORTING, 'not named for DM'), and the Manager syllabus names it under 'Frameworks and Regulations: NIST AI RMF, EU AI Act, ISO/IEC 42001, DPDP Act 2023, RBI guidelines on AI/ML (FREE-AI)'. Following Virendra's diagnostic ruling (IT-00024, IT-00038), the lesson is now an optional Manager-syllabus box with no questions, recorded as a DESIGN override in module.py (OPTIONAL_OVERRIDES) and in the manifest's question_policy; the package is unchanged. Its question was dropped, so the module has 26 items (IT-10077..IT-10102).
- **Same rule applied to other Manager-named frameworks.** Because the Manager syllabus also names NIST AI RMF, the EU AI Act, the DPDP Act and the OWASP Top 10, no DM stem or option now requires recalling them: the DPDP 'which role is the bank' item was replaced by a general storage-limitation item; the NIST robustness stem, the OWASP system-prompt stem and the Perspective toxicity stem were reworded to test the concept. Explanations still cite these sources for the principle, as IT-00038 cites NIST after Virendra's review. New check D05b enforces this. Notes keep DPDP as awareness (the DM microtopic S2.D.1.04 names 'DPDP Act 2023 awareness') with a DESIGN note that questions test principles only.
- D14 after these edits: one distractor lengthened; longest 7/26, shortest 3/26.
- SHAP and LIME are named in the notes (they are in the microtopic wording, marked as Manager-syllabus names) but no item uses them (D05b).
- Foreign or vendor material is labelled as such (NIST, EU AI Act: general principles only; Anthropic Usage Policy: one provider's policy). The true positive rate is explained in a box in Lesson 1.1.
- Sources: 18 new (SRC-143..160), mostly read through the fetch tool as recorded in each register row. SRC-018 and SRC-021 (FREE-AI) are now cited only in the optional box.
- learning_priority_plan.csv keeps the package-derived track for S2.D.1.07 (SUPPORT_AS_NEEDED); the notes and manifest mark it optional with no items.
- Overlap with the diagnostic (IT-00024, IT-00025): below threshold (D17).

## 3. All checks

| ID | Result | Check | Detail |
|---|---|---|---|
| A01 | PASS | mock_blueprints.json unchanged since study-course work began (sha256) |  |
| A02 | PASS | Frozen revision_rules.json byte-identical (sha c4bde3fe...) |  |
| A03 | PASS | source_register.csv keeps CRLF line endings; source IDs unique | 192 rows |
| C01 | PASS | Notes contain one lesson (or optional box for P4: Manager syllabus or Beyond syllabus) for each of the 11 microtopics of S2.D.1, S2.D.2 | 10 lessons + 1 optional; missing set(); extra set() |
| C02 | PASS | Every heading shows the package classification badge, priority tier and max cognitive level of its microtopic | [] |
| C03 | PASS | Every microtopic ID mentioned in the notes exists in microtopics.csv | set() |
| C04 | PASS | Only parser-supported badges and the standard evidence labels are used | unknown badges set(); unknown labels set() |
| C05 | PASS | Notes quote every official bullet text verbatim | [] |
| C06 | PASS | Manifest maps every microtopic to a notes section whose start/end lines point at the right heading | [] |
| C07 | PASS | Manifest bullet texts are verbatim |  |
| C08 | PASS | learning_priority_plan.csv lists this module as MODULE_DRAFT_v1 in the same lesson order as the notes | ['S2.D.1.01', 'S2.D.1.02', 'S2.D.1.03', 'S2.D.1.04', 'S2.D.1.05', 'S2.D.1.06', 'S2.D.1.07', 'S2.D.2.01', 'S2.D.2.02', 'S2.D.2.03', 'S2.D.2.04'] |
| C09 | PASS | Study-first: no "study Mxx first/before" gate in the notes | [] |
| C10 | PASS | Lesson cross-references point only to modules earlier in the recommended sequence (never to unbuilt or later material) | refs ['09', '11']; later [] |
| D00 | PASS | Item IDs inside reserved range IT-10052..IT-10999, unique, contiguous from ID_START | IT-10077..IT-10102 |
| D01 | PASS | No item ID collides with the diagnostic, M09 or any other module | checked against 248 IDs; [] |
| D02 | PASS | All items valid against mock_blueprints.json item_schema (Draft 2020-12) | 26 items; [] |
| D03 | PASS | Every item level within target_cognitive_levels and not above max_cognitive_level | over []; off-target [] |
| D04 | PASS | Item microtopic in module scope; classification and bullet match the package | [] |
| D05 | PASS | Every P1-P3 microtopic has >= 1 item; P4 and documented optional-box overrides have none | {'S2.D.1.01': 3, 'S2.D.1.02': 2, 'S2.D.1.03': 3, 'S2.D.1.04': 3, 'S2.D.1.05': 2, 'S2.D.1.06': 2, 'S2.D.1.07': 0, 'S2.D.2.01': 3, 'S2.D.2.02': 2, 'S2.D.2.03': 3, 'S2.D.2.04': 3}; overrides ['S2.D.1.07'] |
| D05b | PASS | No stem or option requires recall of a framework/regulation or tool named only in the Manager syllabus (NIST AI RMF, EU AI Act, ISO 42001, DPDP Act, FREE-AI, OWASP Top 10, SHAP/LIME) | [] |
| D06 | PASS | All items DRAFT_FOR_REVIEW and active=false (author and learner files) |  |
| D07 | PASS | Learner-facing file contains no keys, explanations, rationales or 4-option keys | [] |
| D08 | PASS | 4-option variants consistent (key preserved, dropped distractor absent, no duplicates) | [] |
| D09 | PASS | Every wrong option has a rationale; the key has none | [] |
| D10 | PASS | Every item reference source resolves to an ACCESSED register entry | [] |
| D11 | PASS | Stem length within limits (60 words L1-L3, 120 words L4-L5) | [] |
| D12 | PASS | Negative stems <= 15% and capitalised | 0/26 |
| D13 | PASS | No "all/none of the above" | [] |
| D14 | PASS | Option-length cue: key is longest in <= 30% and shortest in <= 30% of items (DESIGN threshold) | longest 7/26 ['IT-10077', 'IT-10078', 'IT-10080', 'IT-10084', 'IT-10088', 'IT-10092', 'IT-10095']; shortest 3/26 |
| D15 | PASS | Key positions balanced (5-opt each 15-25%, 4-opt each 20-30%) | {2: 5, 0: 6, 1: 5, 3: 5, 4: 5} {2: 6, 1: 7, 0: 7, 3: 6} |
| D16 | PASS | No near-duplicate stems within the module (ratio < 0.85) | [] |
| D17 | PASS | No stem duplicates a diagnostic, M09 or other-module stem (>= 0.85 any, >= 0.60 same microtopic) | [] |
| D18 | PASS | Difficulty consistent with tier and within ±1 of cognitive level | [] |
| D19 | PASS | Each practice set ordered by non-decreasing difficulty | [] |
| D20 | PASS | Every item lesson_ref points to the lesson that teaches its microtopic | [] |
| D21 | PASS | Every source cited by an item is cited in the same unit of the notes | [] |
| D22 | PASS | No Manager-only terms (RLHF, LoRA/QLoRA) in any item | [] |
| D23 | PASS | Answer key covers every item; learner sets = author records (IDs, positions, lesson_ref) | [] |
| D24 | PASS | Banking-framed items reported (not enforced for topic sets) | 15/26 |
| E01 | PASS | Every SRC cited in the notes resolves to an ACCESSED register entry | 26 cited; [] |
| E02 | PASS | New sources inside reserved range SRC-129..199, registered, and cited in the notes | ['SRC-143', 'SRC-144', 'SRC-145', 'SRC-146', 'SRC-147', 'SRC-148', 'SRC-149', 'SRC-150', 'SRC-151', 'SRC-152', 'SRC-153', 'SRC-154', 'SRC-155', 'SRC-156', 'SRC-157', 'SRC-158', 'SRC-159', 'SRC-160'] |
| E03 | PASS | m12_source_additions.csv matches the register rows for this module |  |
| E04 | PASS | Every FACT label names a source ID | 60 FACT labels; [] |
| E05 | PASS | Provider-specific API facts name the provider (reported: unqualified "system/developer role") | 0 unqualified mentions (review manually if > 0) |

## Check groups

- **A** package files untouched (mock_blueprints sha, frozen revision rules, register CRLF and unique IDs).
- **C** coverage and mapping (one lesson per microtopic, badges, verbatim bullets, manifest line ranges, plan order, study-first wording, cross-references only to earlier modules).
- **D** items (ID range and collisions, item_schema, levels, 4-option variants, rationales, length cue, key balance, near-duplicates against the diagnostic, M09 and other modules, difficulty order, lesson references, sources taught in the same unit, no Manager-only terms, answer-key coverage).
- **E** sources (all cited sources ACCESSED, new sources in range and cited, additions file matches the register, every FACT names a source).
