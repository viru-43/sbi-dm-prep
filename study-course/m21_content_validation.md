# Module M21: content validation report (v1)

**Date:** 5 December 2026. **Validator:** `_build/validate_m15_21.py m21` (Python, `jsonschema`). Raw results: `_build/modules/m21/validation_results.json`. Re-run with `python3 -I _build/validate_m15_21.py m21` after `python3 -I _build/modpipe_m15_21.py m21`.
**Scope:** M21 notes, practice items, answer key, manifest and source additions. Checks mirror the M09 validator (coverage, item quality, sources) plus format checks for the local app.

## 1. Summary

- **51 automated checks run, 51 passed, 0 failed.**
- 22 microtopics: 20 taught and tested (P1-P3), 2 optional (P4, no items). 58 items IT-13310..IT-13367, all `DRAFT_FOR_REVIEW` and `active: false`.
- 44 sources cited in the notes, 33 new in this module (SRC-637 to SRC-677), recorded in `m21_source_additions.csv` and not yet merged into the register.
- Manual review is a self-review by the same author (Claude), not an independent expert review. Section 3 lists what was checked by hand.

## 2. Automated results

| ID | Check | Result | Detail |
|---|---|---|---|
| B01 | microtopics.csv and official_syllabus.json byte-identical to the approved v1.1.1 zip | PASS | {'microtopics.csv': True, 'official_syllabus.json': True} |
| B02 | source_register.csv not appended by this batch (SRC-340..409 and overflow SRC-620..689 rows live only in mXX_source_additions.csv until merged; rows already merged must match the additions file) | PASS | rows in range already in register: ['SRC-340', 'SRC-341', 'SRC-342', 'SRC-343', 'SRC-344', 'SRC-345', 'SRC-346', 'SRC-347', 'SRC-348', 'SRC-349', 'SRC-350', 'SRC-351', 'SRC-352', 'SRC-353', 'SRC-354', 'SRC-355', 'SRC-356', 'SRC-357', 'SRC-358', 'SRC-359', 'SRC-360', 'SRC-361', 'SRC-362', 'SRC-363',  |
| B03 | This batch's scripts never write M09 reference files or academic-handoff files (static scan of open(..., "w") and .write calls) | PASS | [] |
| C01 | Notes contain exactly one lesson or optional box for every one of the 22 M21 microtopics | PASS | 22 headings; missing set(); extra set(); dup [] |
| C02 | Every lesson heading shows its package classification badge; P4 topics only in optional boxes (Manager syllabus box for MANAGER_ADJACENT, Beyond syllabus box for ENRICHMENT); documented OPTIONAL_OVERRIDES only in a Manager syllabus box | PASS | [] |
| C03 | Every microtopic ID mentioned in the notes exists in microtopics.csv | PASS | set() |
| C04 | Cognitive ceiling printed in each lesson heading matches max_cognitive_level | PASS | 20 headings; mismatches [] |
| C05 | Manifest maps every microtopic to a notes section whose start_line is the heading line and end_line is in range | PASS | 22 mapped; bad [] |
| C06 | Notes and manifest quote every bullet text verbatim from official_syllabus.json | PASS |  |
| C07 | Lesson headings use exactly "### Lesson u.v · " and sit inside "## Unit u." of the same number; units numbered 1..n in order | PASS | units [1, 2, 3, 4]; bad [] |
| C08 | Only allowed backtick badges in headings (EXPLICIT, IMPLIED, SUPPORTING, OPTIONAL · MANAGER SYLLABUS) | PASS | {'OPTIONAL · MANAGER SYLLABUS', 'IMPLIED', 'SUPPORTING', 'EXPLICIT'} |
| C09 | Lesson numbers run 1.1, 1.2, ... within each unit without gaps | PASS | ['1.1', '1.2', '1.3', '1.4', '2.1', '2.2', '2.3', '2.4', '2.5', '2.6', '3.1', '3.2', '3.3', '3.4', '4.1', '4.2', '4.3', '4.4', '4.5', '4.6'] |
| C10 | Unit-level elements present for every unit (objectives, big picture, comparisons, misconceptions, banking applications, revision summary); final revision sheet and source list present | PASS |  |
| D01 | All items valid against mock_blueprints.json item_schema (Draft 2020-12, jsonschema lib) | PASS | 58 items; errors [] |
| D02 | No item exceeds its microtopic max_cognitive_level | PASS | [] |
| D03 | Every item cognitive level is within the microtopic target_cognitive_levels | PASS | [] |
| D04 | Item classification, bullet and section match the package microtopic | PASS | [] |
| D05 | Every P1-P3 microtopic has >= 1 item; P4 (enrichment / Manager-adjacent) and documented OPTIONAL_OVERRIDES have none | PASS | 20 in scope; item counts per microtopic {3: 6, 4: 6, 0: 2, 2: 8}; uncovered [] |
| D06 | All items DRAFT_FOR_REVIEW and active=false (author and learner files) | PASS |  |
| D07 | Learner-facing file contains no answer keys, explanations or rationales | PASS | [] |
| D08 | 5 options per item; 4-option variants consistent (key preserved, dropped distractor absent, no duplicates) | PASS | [] |
| D09 | Every wrong option has a rationale; the key has none | PASS | [] |
| D10 | Every item reference source resolves to an ACCESSED entry (register or batch additions file) | PASS | [] |
| D11 | Stem length within handoff §12.2 limits (60 words L1-L3, 120 words L4-L5) | PASS | [] |
| D12 | Negative stems <= 15% and capitalised | PASS | 0/58 []; lower-case negatives [] |
| D13 | No "all of the above" or "none of the above" | PASS | [] |
| D14 | Option-length cue: keyed answer is the longest option in <= 30% and the shortest in <= 30% of items (DESIGN threshold; chance = 20%) | PASS | longest 15/58 = 26% ['IT-13317', 'IT-13328', 'IT-13338', 'IT-13342', 'IT-13344', 'IT-13347', 'IT-13348', 'IT-13350', 'IT-13351', 'IT-13352', 'IT-13355', 'IT-13360', 'IT-13362', 'IT-13366', 'IT-13367']; shortest 11/58 = 19% |
| D15 | Key positions balanced (each 5-opt position 15-25%, each 4-opt position 20-30%; with n items the band is widened to the nearest whole item) | PASS | 5-opt {3: 11, 4: 11, 0: 12, 2: 12, 1: 12}; 4-opt {3: 14, 0: 15, 2: 14, 1: 15} |
| D16 | No near-duplicate stems within the module (ratio < 0.85) | PASS | [] |
| D17 | No stem duplicates a diagnostic, M09 or other-module stem (any pair >= 0.85, or same-microtopic pair >= 0.60) | PASS | compared with 50 diagnostic, 51 M09, 722 other-module items; [] |
| D18 | Difficulty consistent with tier (qbank_tier_sourcing D-bands) and within ±1 of cognitive level | PASS | tier []; D/L [] |
| D19 | Each practice set is ordered by non-decreasing difficulty | PASS | [] |
| D20 | Every item lesson_ref points to the lesson that teaches its microtopic | PASS | [] |
| D21 | Every source cited by an item is also cited in the notes of the same unit (questions supported by taught material) | PASS | [] |
| D22 | No Manager-only terms in any DM item (FREE-AI|Sutra|RLHF|LoRA|QLoRA) | PASS | [] |
| D28 | No stem or option needs a framework or list named only in the Manager syllabus (NIST AI RMF, EU AI Act, ISO/IEC 42001, DPDP Act, RBI FREE-AI, OWASP Top 10 lists, SHAP/LIME) unless the DM microtopic itself names it (M12 review rule, 5 Dec) | PASS | [] |
| D23 | Banking-framed items reported (mock band 10-20% is DESIGN for full mocks; reported, not enforced for topic sets) | PASS | 13/58 = 22% |
| D24 | Answer key table agrees with author records for every item (5-opt and 4-opt letters) | PASS | [] |
| D25 | Item IDs unique, contiguous and inside the reserved block IT-13310..IT-13369 | PASS | IT-13310..IT-13367 |
| D26 | practice_set_id is PS-M21-Un for the unit of the bullet; set_position runs 1..n in every set | PASS |  |
| D27 | Every item cites at least one source and has an explanation; standards-detail items carry a note | PASS |  |
| E01 | Every SRC cited in the notes resolves to an ACCESSED entry (register or batch additions file) | PASS | 44 cited; unresolved [] |
| E02 | Every source new in this module is cited in the notes | PASS | [] |
| E03 | Every [FACT] label carries a source reference | PASS | 59 FACT labels; without source [] |
| E04 | No Manager-syllabus-only document cited (SRC-018, SRC-019, SRC-021 FREE-AI) | PASS | set() |
| E05 | New source IDs inside SRC-340..409 (overflow SRC-620..689), not reused by another module of the batch, not clashing with the register | PASS | new ['SRC-637']..['SRC-677'] (33); dupes []; clashes [] |
| E06 | No URL registered twice across the batch additions, and no new source repeats a URL already in the register under another ID | PASS | batch dupes []; already in register []; already-merged duplicate pairs (register clean-up, not a batch error) [] |
| E07 | Every new source records its access method (WEBFETCH extract or other) in notes | PASS |  |
| F01 | No notes text tells the learner to study another module first, or requires a diagnostic | PASS | [] |
| F02 | No Manager-only framework (RBI FREE-AI Sutras) taught in DM lessons | PASS | [] |
| F03 | Code and markup snippets reported (each should carry a reading note or inline comments; manual check in section 3) | PASS | 3 snippet(s) |

## 3. Manual review and known limitations

**What was checked by hand (self-review, same author):**

- Every `[FACT · SRC]` sentence was compared with the extract of the cited source as returned by the fetch tool. NIST SP 800-145 wording (five essential characteristics, three service models, four deployment models) is quoted, and the IaaS/PaaS/SaaS consumer-control boundaries follow its text.
- **Package classifications.** S4.C.1.04 (serverless / FaaS) is ENRICHMENT, so it sits in an "Optional · Beyond syllabus" box with no items. S4.C.3.05 (shift-left security: SAST, DAST, dependency scanning) is MANAGER_ADJACENT, so it sits in an "Optional · Manager syllabus" box with no items. S4.C.2.06 (hypervisor types, paravirtualisation) is SUPPORTING, so it is a lesson with recognition and simple-analysis items; it is taught because an analysed ISRO 2023 question tests paravirtualisation. The "package classification wins" rule was applied throughout. D28 found no Manager-only framework terms in stems or options.
- **Lesson order.** LESSON_ORDER places S4.C.1.05 (banking cloud rules) before the S4.C.1.04 Beyond box so that the optional box closes Unit 1. The validator's order checks pass.
- **Regulatory content.** RBI material (Master Direction on Outsourcing of IT Services 2023, SRC-670; payment-data storage circular 2018, SRC-120) is taught as general principles: the bank stays accountable, data is stored in India where required, audit and inspection rights, concentration risk and exit plans. Items test those principles, not paragraph numbers or dates. The DPDP Act is not mentioned.
- **Provider-specific facts.** AWS (shared responsibility, DR options, Lambda), Microsoft Azure (scaling), Atlassian (severity levels, change types, incident management), PagerDuty (runbooks), Veeam (3-2-1), Red Hat and Microsoft SQL Server (backup types) are named as the provider or author in the notes. Items test the general concept; no item needs one provider's product name or limit.
- **Terminology that varies.** Incident severity scales differ by organisation; the notes present Atlassian's SEV 1 to SEV 5 scale as one example scale (SRC-674) and separate incident severity from defect severity in M20. Cold, warm and hot DR site descriptions vary slightly by source; the lesson table and items follow NIST SP 800-34 Rev. 1 (SRC-669), with AWS's four cloud DR strategies named as a provider example (SRC-663). GitLab CI/CD is described from general knowledge in Lesson 3.3 and labelled `[EXPLANATION]`; no item depends on GitLab-specific detail.
- **Pattern evidence.** Four analysed ISRO 2023 questions (Q067-Q070: private cloud, elasticity, virtualisation vs dual boot, paravirtualisation) informed items for S4.C.1.02, S4.C.1.01, S4.C.2.01 and S4.C.2.06. The items were written fresh and do not copy the ISRO wording; ISRO answers are not used as an answer key.
- **Stem similarity.** IT-13324 first matched diagnostic IT-00048 (Kubernetes smallest unit) at 0.63. It was rewritten as a sidecar scenario, so it now tests the same fact through application.
- **Length cue.** After authoring, the key was the strict longest option in 26 of 58 items. Thirteen distractors were lengthened, without changing option order or meaning, so the key is now the longest (ties included) in 16 items and the shortest in 13, both within the 30% limit. The remaining longest-key items include short labels (for example "ReplicaSet").

**Known limitations**

- This is a self-review by the author, not an independent expert review. All 58 items are DRAFT_FOR_REVIEW and active=false.
- Cloud product details (service names, quotas, managed-service features) change often; the notes keep them out of items and label versioned statements.
- 33 new sources are in m21_source_additions.csv. They have not been merged into source_register.csv; the main course thread merges them.
