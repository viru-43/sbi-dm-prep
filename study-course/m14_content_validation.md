# Module M14: content validation report (v1)

**Date:** 5 December 2026. **Module:** M14 · Model Context Protocol and banking applications of GenAI (S2.C.3, S2.C.4).
**Validator:** `_build/validate_module.py m14` (Python, `jsonschema`). Raw results: `_build/validation_m14.json`. Re-run with `python3 -I _build/validate_module.py m14`.

## 1. Summary

- **44 checks run, 44 passed, 0 failed.**
- Items: 52 (IT-10257..IT-10308), all `DRAFT_FOR_REVIEW`, `active=false`. Cognitive levels {'L1': 11, 'L2': 22, 'L3': 8, 'L4': 6, 'L5': 5}; difficulty {'D1': 13, 'D2': 21, 'D3': 11, 'D4': 7}; types {'CONCEPTUAL': 31, 'APPLICATION': 8, 'SCENARIO': 13}.
- New sources: 14 (SRC-466..SRC-479), appended to the register with status `ACCESSED_STUDY_M14`. Every one was opened and read on 5 Dec 2026.
- What the checks cannot tell you: whether an explanation is the clearest one, whether a distractor is too easy, and whether the difficulty labels match how hard you find the items. Those need your review.

## 2. Notes from the build

M14 covers S2.C.3 (MCP: purpose, host, client, server, tools, resources, prompts, JSON-RPC data layer, stdio and Streamable HTTP, discovery and invocation, OAuth-based authorisation, token passthrough, least privilege, tool poisoning) and S2.C.4 (eight indicative banking applications with a six-question design checklist). MCP facts follow protocol revision 2026-07-28 (VERSIONED); no item depends on version changes. RBI facts come from the KYC Master Direction (updated 14 Aug 2025), Fair Practices Code for Lenders (2007) and the RB-IOS 2026 FAQ. One enrichment box (client primitives) has no items. Provider-specific facts name Anthropic.

## 3. All checks

| ID | Result | Check | Detail |
|---|---|---|---|
| A01 | PASS | mock_blueprints.json unchanged since study-course work began (sha256) |  |
| A02 | PASS | Frozen revision_rules.json byte-identical (sha c4bde3fe...) |  |
| A03 | PASS | source_register.csv keeps CRLF line endings; source IDs unique | 447 rows |
| C01 | PASS | Notes contain one lesson (or optional box for P4: Manager syllabus or Beyond syllabus) for each of the 19 microtopics of S2.C.3, S2.C.4 | 18 lessons + 1 optional; missing set(); extra set() |
| C02 | PASS | Every heading shows the package classification badge, priority tier and max cognitive level of its microtopic | [] |
| C03 | PASS | Every microtopic ID mentioned in the notes exists in microtopics.csv | set() |
| C04 | PASS | Only parser-supported badges and the standard evidence labels are used | unknown badges set(); unknown labels set() |
| C05 | PASS | Notes quote every official bullet text verbatim | [] |
| C06 | PASS | Manifest maps every microtopic to a notes section whose start/end lines point at the right heading | [] |
| C07 | PASS | Manifest bullet texts are verbatim |  |
| C08 | PASS | learning_priority_plan.csv lists this module as MODULE_DRAFT_v1 in the same lesson order as the notes | ['S2.C.3.01', 'S2.C.3.02', 'S2.C.3.03', 'S2.C.3.04', 'S2.C.3.05', 'S2.C.3.06', 'S2.C.3.07', 'S2.C.3.08', 'S2.C.3.09', 'S2.C.3.11', 'S2.C.3.10', 'S2.C.4.01', 'S2.C.4.02', 'S2.C.4.03', 'S2.C.4.04', 'S2.C.4.05', 'S2.C.4.06' |
| C09 | PASS | Study-first: no "study Mxx first/before" gate in the notes | [] |
| C10 | PASS | Lesson cross-references point only to modules earlier in the recommended sequence (never to unbuilt or later material) | refs ['09', '10', '11', '12', '13']; later [] |
| D00 | PASS | Item IDs inside reserved range IT-10052..IT-10999, unique, contiguous from ID_START | IT-10257..IT-10308 |
| D01 | PASS | No item ID collides with the diagnostic, M09 or any other module | checked against 771 IDs; [] |
| D02 | PASS | All items valid against mock_blueprints.json item_schema (Draft 2020-12) | 52 items; [] |
| D03 | PASS | Every item level within target_cognitive_levels and not above max_cognitive_level | over []; off-target [] |
| D04 | PASS | Item microtopic in module scope; classification and bullet match the package | [] |
| D05 | PASS | Every P1-P3 microtopic has >= 1 item; P4 and documented optional-box overrides have none | {'S2.C.3.01': 3, 'S2.C.3.02': 2, 'S2.C.3.03': 2, 'S2.C.3.04': 3, 'S2.C.3.05': 4, 'S2.C.3.06': 3, 'S2.C.3.07': 2, 'S2.C.3.08': 3, 'S2.C.3.09': 2, 'S2.C.3.10': 0, 'S2.C.3.11': 3, 'S2.C.4.01': 4, 'S2.C.4.02': 3, 'S2.C.4.03' |
| D05b | PASS | No stem or option requires recall of a framework/regulation or tool named only in the Manager syllabus (NIST AI RMF, EU AI Act, ISO 42001, DPDP Act, FREE-AI, OWASP Top 10, SHAP/LIME) | [] |
| D06 | PASS | All items DRAFT_FOR_REVIEW and active=false (author and learner files) |  |
| D07 | PASS | Learner-facing file contains no keys, explanations, rationales or 4-option keys | [] |
| D08 | PASS | 4-option variants consistent (key preserved, dropped distractor absent, no duplicates) | [] |
| D09 | PASS | Every wrong option has a rationale; the key has none | [] |
| D10 | PASS | Every item reference source resolves to an ACCESSED register entry | [] |
| D11 | PASS | Stem length within limits (60 words L1-L3, 120 words L4-L5) | [] |
| D12 | PASS | Negative stems <= 15% and capitalised | 0/52 |
| D13 | PASS | No "all/none of the above" | [] |
| D14 | PASS | Option-length cue: key is longest in <= 30% and shortest in <= 30% of items (DESIGN threshold) | longest 3/52 ['IT-10288', 'IT-10294', 'IT-10297']; shortest 2/52 |
| D15 | PASS | Key positions balanced (5-opt each 15-25%, 4-opt each 20-30%) | {0: 11, 4: 10, 1: 11, 3: 10, 2: 10} {2: 13, 0: 13, 1: 13, 3: 13} |
| D16 | PASS | No near-duplicate stems within the module (ratio < 0.85) | [] |
| D17 | PASS | No stem duplicates a diagnostic, M09 or other-module stem (>= 0.85 any, >= 0.60 same microtopic) | [] |
| D18 | PASS | Difficulty consistent with tier and within ±1 of cognitive level | [] |
| D19 | PASS | Each practice set ordered by non-decreasing difficulty | [] |
| D20 | PASS | Every item lesson_ref points to the lesson that teaches its microtopic | [] |
| D21 | PASS | Every source cited by an item is cited in the same unit of the notes | [] |
| D22 | PASS | No Manager-only terms (RLHF, LoRA/QLoRA) in any item | [] |
| D23 | PASS | Answer key covers every item; learner sets = author records (IDs, positions, lesson_ref) | [] |
| D24 | PASS | Banking-framed items reported (not enforced for topic sets) | 32/52 |
| E01 | PASS | Every SRC cited in the notes resolves to an ACCESSED register entry | 32 cited; [] |
| E02 | PASS | New sources inside reserved range(s) SRC-129..199, SRC-410..479, registered, and cited in the notes | ['SRC-466', 'SRC-467', 'SRC-468', 'SRC-469', 'SRC-470', 'SRC-471', 'SRC-472', 'SRC-473', 'SRC-474', 'SRC-475', 'SRC-476', 'SRC-477', 'SRC-478', 'SRC-479'] |
| E03 | PASS | m14_source_additions.csv matches the register rows for this module |  |
| E04 | PASS | Every FACT label names a source ID | 73 FACT labels; [] |
| E05 | PASS | Provider-specific API facts name the provider (reported: unqualified "system/developer role") | 0 unqualified mentions (review manually if > 0) |

## Check groups

- **A** package files untouched (mock_blueprints sha, frozen revision rules, register CRLF and unique IDs).
- **C** coverage and mapping (one lesson per microtopic, badges, verbatim bullets, manifest line ranges, plan order, study-first wording, cross-references only to earlier modules).
- **D** items (ID range and collisions, item_schema, levels, 4-option variants, rationales, length cue, key balance, near-duplicates against the diagnostic, M09 and other modules, difficulty order, lesson references, sources taught in the same unit, no Manager-only terms, answer-key coverage).
- **E** sources (all cited sources ACCESSED, new sources in range and cited, additions file matches the register, every FACT names a source).
