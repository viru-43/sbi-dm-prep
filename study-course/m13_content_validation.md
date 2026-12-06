# Module M13: content validation report (v1)

**Date:** 5 December 2026. **Module:** M13 · Web and application architecture, data formats and reliable services (S3.A.1, S3.A.2, S3.A.3, S3.A.4, S3.A.5).
**Validator:** `_build/validate_module.py m13` (Python, `jsonschema`). Raw results: `_build/validation_m13.json`. Re-run with `python3 -I _build/validate_module.py m13`.

## 1. Summary

- **44 checks run, 44 passed, 0 failed.**
- Items: 61 (IT-10196..IT-10256), all `DRAFT_FOR_REVIEW`, `active=false`. Cognitive levels {'L1': 13, 'L2': 28, 'L3': 8, 'L4': 12}; difficulty {'D1': 16, 'D2': 25, 'D3': 9, 'D4': 11}; types {'CONCEPTUAL': 46, 'SCENARIO': 13, 'APPLICATION': 2}.
- New sources: 47 (SRC-419..SRC-465), appended to the register with status `ACCESSED_STUDY_M13`. Every one was opened and read on 5 Dec 2026.
- What the checks cannot tell you: whether an explanation is the clearest one, whether a distractor is too easy, and whether the difficulty labels match how hard you find the items. Those need your review.

## 2. Notes from the build

M13 covers S3.A (Section iii, 15 Q / 25 marks): client-server, tiers, URL/DNS, SPA/MPA, sessions; monolith vs microservices, gateway, discovery, saga; HTTP methods/status, MIME, TLS, JSON/XML, serialisation and safe deserialisation; sync vs async, queues, webhooks, streaming, 202 request-reply; validation, idempotency keys, retries with backoff, circuit breaker, caching incl. semantic cache, logging, SLI/SLO and health endpoints. Two enrichment boxes (serverless/event-driven, backpressure) have no items. Provider-specific streaming facts name Anthropic.

## 3. All checks

| ID | Result | Check | Detail |
|---|---|---|---|
| A01 | PASS | mock_blueprints.json unchanged since study-course work began (sha256) |  |
| A02 | PASS | Frozen revision_rules.json byte-identical (sha c4bde3fe...) |  |
| A03 | PASS | source_register.csv keeps CRLF line endings; source IDs unique | 433 rows |
| C01 | PASS | Notes contain one lesson (or optional box for P4: Manager syllabus or Beyond syllabus) for each of the 29 microtopics of S3.A.1, S3.A.2, S3.A.3, S3.A.4, S3.A.5 | 27 lessons + 2 optional; missing set(); extra set() |
| C02 | PASS | Every heading shows the package classification badge, priority tier and max cognitive level of its microtopic | [] |
| C03 | PASS | Every microtopic ID mentioned in the notes exists in microtopics.csv | set() |
| C04 | PASS | Only parser-supported badges and the standard evidence labels are used | unknown badges set(); unknown labels set() |
| C05 | PASS | Notes quote every official bullet text verbatim | [] |
| C06 | PASS | Manifest maps every microtopic to a notes section whose start/end lines point at the right heading | [] |
| C07 | PASS | Manifest bullet texts are verbatim |  |
| C08 | PASS | learning_priority_plan.csv lists this module as MODULE_DRAFT_v1 in the same lesson order as the notes | ['S3.A.1.01', 'S3.A.1.02', 'S3.A.1.05', 'S3.A.1.03', 'S3.A.1.04', 'S3.A.2.01', 'S3.A.2.02', 'S3.A.2.03', 'S3.A.2.04', 'S3.A.2.05', 'S3.A.2.06', 'S3.A.3.01', 'S3.A.3.06', 'S3.A.3.02', 'S3.A.3.03', 'S3.A.3.04', 'S3.A.3.05' |
| C09 | PASS | Study-first: no "study Mxx first/before" gate in the notes | [] |
| C10 | PASS | Lesson cross-references point only to modules earlier in the recommended sequence (never to unbuilt or later material) | refs ['09']; later [] |
| D00 | PASS | Item IDs inside reserved range IT-10052..IT-10999, unique, contiguous from ID_START | IT-10196..IT-10256 |
| D01 | PASS | No item ID collides with the diagnostic, M09 or any other module | checked against 649 IDs; [] |
| D02 | PASS | All items valid against mock_blueprints.json item_schema (Draft 2020-12) | 61 items; [] |
| D03 | PASS | Every item level within target_cognitive_levels and not above max_cognitive_level | over []; off-target [] |
| D04 | PASS | Item microtopic in module scope; classification and bullet match the package | [] |
| D05 | PASS | Every P1-P3 microtopic has >= 1 item; P4 and documented optional-box overrides have none | {'S3.A.1.01': 3, 'S3.A.1.02': 2, 'S3.A.1.03': 2, 'S3.A.1.04': 3, 'S3.A.1.05': 2, 'S3.A.2.01': 2, 'S3.A.2.02': 2, 'S3.A.2.03': 2, 'S3.A.2.04': 3, 'S3.A.2.05': 2, 'S3.A.2.06': 0, 'S3.A.3.01': 4, 'S3.A.3.02': 2, 'S3.A.3.03' |
| D05b | PASS | No stem or option requires recall of a framework/regulation or tool named only in the Manager syllabus (NIST AI RMF, EU AI Act, ISO 42001, DPDP Act, FREE-AI, OWASP Top 10, SHAP/LIME) | [] |
| D06 | PASS | All items DRAFT_FOR_REVIEW and active=false (author and learner files) |  |
| D07 | PASS | Learner-facing file contains no keys, explanations, rationales or 4-option keys | [] |
| D08 | PASS | 4-option variants consistent (key preserved, dropped distractor absent, no duplicates) | [] |
| D09 | PASS | Every wrong option has a rationale; the key has none | [] |
| D10 | PASS | Every item reference source resolves to an ACCESSED register entry | [] |
| D11 | PASS | Stem length within limits (60 words L1-L3, 120 words L4-L5) | [] |
| D12 | PASS | Negative stems <= 15% and capitalised | 2/61 |
| D13 | PASS | No "all/none of the above" | [] |
| D14 | PASS | Option-length cue: key is longest in <= 30% and shortest in <= 30% of items (DESIGN threshold) | longest 15/61 ['IT-10196', 'IT-10210', 'IT-10212', 'IT-10214', 'IT-10219', 'IT-10220', 'IT-10223', 'IT-10233', 'IT-10239', 'IT-10240', 'IT-10242', 'IT-10245', 'IT-10250', 'IT-10255', 'IT-10256']; shortest 12/61 |
| D15 | PASS | Key positions balanced (5-opt each 15-25%, 4-opt each 20-30%) | {1: 12, 4: 12, 0: 13, 3: 12, 2: 12} {2: 15, 0: 16, 3: 15, 1: 15} |
| D16 | PASS | No near-duplicate stems within the module (ratio < 0.85) | [] |
| D17 | PASS | No stem duplicates a diagnostic, M09 or other-module stem (>= 0.85 any, >= 0.60 same microtopic) | [] |
| D18 | PASS | Difficulty consistent with tier and within ±1 of cognitive level | [] |
| D19 | PASS | Each practice set ordered by non-decreasing difficulty | [] |
| D20 | PASS | Every item lesson_ref points to the lesson that teaches its microtopic | [] |
| D21 | PASS | Every source cited by an item is cited in the same unit of the notes | [] |
| D22 | PASS | No Manager-only terms (RLHF, LoRA/QLoRA) in any item | [] |
| D23 | PASS | Answer key covers every item; learner sets = author records (IDs, positions, lesson_ref) | [] |
| D24 | PASS | Banking-framed items reported (not enforced for topic sets) | 20/61 |
| E01 | PASS | Every SRC cited in the notes resolves to an ACCESSED register entry | 60 cited; [] |
| E02 | PASS | New sources inside reserved range(s) SRC-129..199, SRC-410..479, registered, and cited in the notes | ['SRC-419', 'SRC-420', 'SRC-421', 'SRC-422', 'SRC-423', 'SRC-424', 'SRC-425', 'SRC-426', 'SRC-427', 'SRC-428', 'SRC-429', 'SRC-430', 'SRC-431', 'SRC-432', 'SRC-433', 'SRC-434', 'SRC-435', 'SRC-436', 'SRC-437', 'SRC-438', |
| E03 | PASS | m13_source_additions.csv matches the register rows for this module |  |
| E04 | PASS | Every FACT label names a source ID | 78 FACT labels; [] |
| E05 | PASS | Provider-specific API facts name the provider (reported: unqualified "system/developer role") | 0 unqualified mentions (review manually if > 0) |

## Check groups

- **A** package files untouched (mock_blueprints sha, frozen revision rules, register CRLF and unique IDs).
- **C** coverage and mapping (one lesson per microtopic, badges, verbatim bullets, manifest line ranges, plan order, study-first wording, cross-references only to earlier modules).
- **D** items (ID range and collisions, item_schema, levels, 4-option variants, rationales, length cue, key balance, near-duplicates against the diagnostic, M09 and other modules, difficulty order, lesson references, sources taught in the same unit, no Manager-only terms, answer-key coverage).
- **E** sources (all cited sources ACCESSED, new sources in range and cited, additions file matches the register, every FACT names a source).
