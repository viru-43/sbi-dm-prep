# Module M09 pilot: content validation report (v1.1)

**Date:** 5 December 2026. Final run at 08:50 UTC (after the study-first policy override, SC-RR-OVERRIDE-1).
**Scope:** the M09 review corrections (v1.1): course plan, foundations bridge, notes, the 4 changed items, answer key, manifest and source register. All v1 checks were also re-run as a regression.
**Validator:** `_build/validate_pilot.py` (Python, `jsonschema` 4.26). Raw results are in `_build/validation_results.json`. Re-run with `python3 -I _build/validate_pilot.py`. The v1 report is archived at `_build/archive_v1/pilot_content_validation.md`.

## 1. Summary

- **Latest run (policy override): 68 checks run, 68 passed, 0 failed.** These are the 58 v1.1 checks plus G01–G10 for the study-first override.
  - **G03** confirms the effective configuration `policy/revision_rules_effective.json` contains no mandatory diagnostic-first requirement. It scanned 200 live rule strings: none matches a diagnostic-first phrase, and all 11 that mention diagnostics carry an optional or limiting qualifier. The structural flags hold as well: `mandatory_assessment_before_study` is false, both stages are OPTIONAL, and diagnostics are excluded from mastery evidence.
  - **G10** is a negative control. The same scan run on the frozen base finds its 4 diagnostic-first rules, so the test is able to fail.
  - **G01** confirms `academic-handoff/revision_rules.json` and the handoff are byte-identical to the approved zip, and `mock_blueprints.json` is unchanged.
  - **G04** confirms 31 preserved rule paths are deep-equal to the frozen values: time budget, mastery thresholds, retention, SRS, error taxonomy, phases, mock share, readiness and analytics.
  - **G05** confirms every other difference is a documented override operation.
- **Earlier v1.1 run (before the override): 58 checks, 58 passed.** These are the 45 v1 checks (B01 and B02 strengthened) plus 13 new v1.1 checks (F01–F13). One F04 failure on the first v1.1 run was fixed and re-run (section 3).
- **Regression status:**
  - 391 microtopics: IDs, classifications, tiers and estimates unchanged (A02, A03, A05, B04).
  - 21 modules: unchanged. The canonical order respects all 59 D-03 edges (A04).
  - The recommended sequence respects every gate (F05).
  - M09 lessons map to the taxonomy (C01–C05).
  - Items follow their lessons (D20, D21) and keys match options (D08, D24).
  - The learner file holds no keys (D07). All 51 items are `DRAFT_FOR_REVIEW` and `active: false` (D06).
  - No new modules and no new items.
- **Manual review** is again a self-review by the same author (Claude), not an independent expert review. Section 4 lists what was spot-checked against primary sources.

## 2. Automated results (final run)

| ID | Check | Result | Detail |
|---|---|---|---|
| A01 | 50 official bullets, each assigned to exactly one module | PASS | 50 bullets; modules 21 |
| A02 | All 391 microtopics appear exactly once in learning_priority_plan.csv with valid IDs | PASS | rows=391 unique=391 match=True |
| A03 | Original IDs, classifications, tiers, scope, priorities, minutes and cognitive ceilings copied unchanged | PASS | 0 differences [] |
| A04 | Canonical sequence respects every D-03 prerequisite edge (all microtopics of a prerequisite bullet precede the dependent bullet) | PASS | 59 edges checked; violations [] |
| A05 | No promotion: every SUPPORTING/ENRICHMENT/MANAGER_ADJACENT microtopic is on a non-core track | PASS | [] |
| A06 | Core minutes reconcile with handoff §16.1 (5,340 min) | PASS | 5340 |
| B01 | No academic-handoff file other than source_register.csv and CHANGELOG.md modified during this work (mtime before session start 05:49Z) | PASS | [] |
| B02 | source_register.csv: every pre-existing row byte-identical except 8 whitelisted rows (v1.1 metadata corrections: notes appended; SRC-083 access_status); CRLF kept | PASS | violations []; rows now 128 |
| B03 | New source IDs are SRC-087 onward, contiguous, unique; 86 original IDs still present | PASS | new SRC-087..SRC-128 (42) |
| B04 | microtopics.csv and official_syllabus.json identical to the approved v1.1.1 zip | PASS | {'official_syllabus.json': True, 'microtopics.csv': True} |
| C01 | Pilot notes contain a lesson for every one of the 29 S2.A microtopics, each once | PASS | 29 headings; missing set(); extra set() |
| C02 | Every lesson heading uses a valid original microtopic ID and shows its package classification | PASS | [] |
| C03 | Every microtopic ID mentioned anywhere in the notes exists in microtopics.csv | PASS | [] |
| C04 | Cognitive ceiling printed in each lesson heading matches max_cognitive_level | PASS | 28 headings checked |
| C05 | Manifest maps all 29 pilot microtopics to a notes section, items and sources | PASS | 29 |
| C06 | Bullet texts quoted in the manifest are verbatim from official_syllabus.json | PASS | 4 bullets |
| C07 | Notes quote all four S2.A bullet texts verbatim | PASS |  |
| D01 | All items valid against mock_blueprints.json item_schema (Draft 2020-12, jsonschema lib) | PASS | 51 items; errors [] |
| D02 | No item exceeds its microtopic max_cognitive_level | PASS | [] |
| D03 | Every item cognitive level is within the microtopic target_cognitive_levels | PASS | [] |
| D04 | Item classification and bullet match the package microtopic | PASS | [] |
| D05 | Every P1-P3 pilot microtopic has >= 1 item; P4 (Manager-adjacent) has none | PASS | 28 in-scope covered; counts {2: 19, 3: 2, 1: 7, 0: 1} |
| D06 | All items DRAFT_FOR_REVIEW and active=false (author and learner files) | PASS |  |
| D07 | Learner-facing file contains no answer keys, explanations or rationales | PASS | [] |
| D08 | 4-option variants consistent (key preserved, dropped distractor absent, no duplicates) | PASS | [] |
| D09 | Every wrong option has a rationale; the key has none | PASS | [] |
| D10 | Every item reference source resolves to an ACCESSED register entry | PASS | [] |
| D11 | Stem length within handoff §12.2 limits (60 words L1-L3, 120 words L4-L5) | PASS | [] |
| D12 | Negative stems <= 15% and capitalised | PASS | 1/51 ['IT-10028'] |
| D13 | No "all of the above"; "none of the above" <= 5% | PASS | [] |
| D14 | Option-length cue: keyed answer is the longest option in <= 30% and the shortest in <= 30% of items (DESIGN threshold; chance = 20%) | PASS | longest 4/51 = 8%; shortest 7/51 = 14% |
| D15 | Key positions balanced (each 5-opt position 15-25%, each 4-opt position 20-30%) | PASS | 5-opt {4: 10, 3: 10, 2: 10, 0: 11, 1: 10}; 4-opt {2: 13, 3: 12, 0: 13, 1: 13} |
| D16 | No near-duplicate stems within the pilot (ratio < 0.85) | PASS | [] |
| D17 | No pilot stem duplicates a diagnostic stem (any pair >= 0.85, or same-microtopic pair >= 0.60) | PASS | [] |
| D18 | Difficulty consistent with tier (qbank_tier_sourcing D-bands) and within ±1 of cognitive level | PASS | tier []; D/L [] |
| D19 | Each practice set is ordered by non-decreasing difficulty | PASS | [] |
| D20 | Every item points to the lesson that teaches its microtopic | PASS | [] |
| D21 | Every source cited by an item is also cited in the notes of the same unit (questions supported by taught material) | PASS | [] |
| D22 | No Manager-only terms (RLHF, LoRA/QLoRA) in any DM item | PASS | [] |
| D23 | Banking-framed items reported (mock band 10-20% is DESIGN for full mocks; reported, not enforced for topic sets) | PASS | 16/51 = 31% |
| D24 | Answer key table agrees with author records for every item (5-opt and 4-opt letters) | PASS | [] |
| E01 | Every SRC cited in the notes resolves to an ACCESSED register entry | PASS | 51 cited; unresolved [] |
| E02 | Every newly registered source is actually cited in the notes | PASS | [] |
| E03 | Every [FACT] label in the notes carries a source reference | PASS | 120 FACT labels; without source [] |
| E04 | No cited source is a Manager-syllabus document | PASS | [] |
| F01 | Foundations bridge BR-M09: 9 sections, 10 previewed microtopics with original IDs and correct classification badges | PASS | 9 sections; ids ['S1.C.1.01', 'S1.C.4.01', 'S1.C.4.03', 'S1.C.1.11', 'S1.C.4.02', 'S1.C.4.06', 'S1.C.4.07', 'S1.C.4.08', 'S1.C.4.09', 'S1.C.4.10'] |
| F02 | learning_priority_plan.csv bridge_preview_in matches the bridge sections in the notes | PASS | ['S1.C.1.01', 'S1.C.1.11', 'S1.C.4.01', 'S1.C.4.02', 'S1.C.4.03', 'S1.C.4.06', 'S1.C.4.07', 'S1.C.4.08', 'S1.C.4.09', 'S1.C.4.10'] |
| F03 | S1.C.4 core microtopics not bridged are reported (each must be outside what M09 uses) | PASS | not bridged: ['S1.C.4.04', 'S1.C.4.05'] (parameter counting by layer; CNN/RNN) - not used by M09 |
| F04 | No notes text tells the learner to study another (unbuilt) module first | PASS | [] |
| F05 | Recommended sequence: every prerequisite module precedes its dependant or is bridged; recommended_study_seq is a permutation 1..391 | PASS | violations []; first module M09 |
| F06 | course_structure.md: study-first default; diagnostics optional; TEACH/PRACTICE_ONLY/GATE_REPAIR withdrawn; no diagnostic-first route | PASS |  |
| F07 | IT-10002 is provider-aware (stem names providers, says names differ; key is a system/developer level, not one field) | PASS | In chat-style LLM APIs, which kind of input does the application developer normally use to set the assistant's role, rul |
| F08 | IT-10006 names the provider/API convention for frequency_penalty and presence_penalty | PASS | In the OpenAI Chat Completions API, which statement correctly distinguishes frequency_penalty from presence_penalty? |
| F09 | SLM wording: no claim that parameters store facts like records (notes and items) | PASS | [] |
| F10 | Key positions unchanged from v1; only IT-10002, IT-10006, IT-10042, IT-10049 changed | PASS | key moves []; changed ['IT-10002', 'IT-10006', 'IT-10042', 'IT-10049'] |
| F11 | SRC-083 access_status corrected to ACCESSED_DIAG_V1.1_DRAFT | PASS | ACCESSED_DIAG_V1.1_DRAFT |
| F12 | Every Python snippet in M09 has a plain-language reading note (no Python prerequisite assumed) | PASS | 1 snippet(s) |
| F13 | Manifest maps every bridge section to microtopic IDs and ACCESSED sources; bridge has no practice items | PASS | 9 sections; unresolved [] |
| G01 | Frozen revision_rules.json and handoff .md byte-identical to the approved v1.1.1 zip; mock_blueprints.json unchanged (hash); base hash matches the override | PASS | {'revision_rules.json': True, 'SBI_DEPUTY_MANAGER_DATA_SCIENCE_ACADEMIC_HANDOFF.md': True, 'mock_blueprints.json (sha256 at start of study-course work)': True} |
| G02 | Effective configuration is reproducible from frozen base + override (rebuild gives identical bytes) | PASS |  |
| G03 | Effective configuration contains NO mandatory diagnostic-first requirement (forbidden-phrase scan; every diagnostic mention carries an optional/limiting qualifier; structural flags) | PASS | 200 live strings scanned; 11 mention diagnostics; forbidden hits []; unqualified []; structural True |
| G04 | Preserved rules deep-equal to frozen: time budget, mastery thresholds/BKT/decay (retention), SRS intervals, error taxonomy/actions, interleaving, phases and mock share, readiness, dynamic-priority formula, single-user analytics | PASS | 31 paths checked; differing [] |
| G05 | Every difference between frozen and effective rules is a documented override operation (or version metadata) | PASS | [] |
| G06 | Effective preparation sequence is exactly: study in recommended order, topic practice, review answers/explanations, record mistakes and revise, mixed practice and full mocks | PASS | ['Study lessons in the recommended learning order', 'Complete topic-specific practice after learning', 'Review answers and explanations', 'Record mistakes and revise weak concepts', 'Progress to mixed-topic practice and  |
| G07 | Precedence explicit and ordered: official syllabus > academic package v1.1.1 > study-course override > diagnostic blueprints | PASS | ['Official SBI syllabus and notification (', 'Approved academic package v1.1.1 (academ', 'Study-course policy override (this file)', 'Diagnostic blueprints (BP-DIAG-1, BP-DIA'] |
| G08 | Diagnostic blueprint statements that move mastery (stage1_to_prior, Stage 2 seeding BKT) are recorded as not applied, without editing mock_blueprints.json | PASS |  |
| G10 | Negative control: the same G03 scan run on the frozen base DOES find its diagnostic-first rules (the test can fail) | PASS | ['/mastery_model/initialisation', '/short_runway_mode/rules/1', '/short_runway_mode/rules/2', '/time_budget_working_professional/coverage_feasibility/consequence'] |
| G09 | course_structure.md points to the effective configuration (SC-RR-OVERRIDE-1) | PASS |  |

Groups: **A** course plan · **B** package integrity · **C** pilot coverage · **D** items · **E** sources · **F** v1.1 review fixes · **G** study-first policy override.

How the strengthened integrity checks work:
- **B01** allows `source_register.csv` and `CHANGELOG.md` in `academic-handoff/` to have changed. The CHANGELOG got one new section that records only the register changes. Every other package file still has an mtime before this session.
- **B02** parses the register line by line and compares it with two archived snapshots: before pilot v1 and before v1.1, both in `_build/archive_v1/`. A pre-existing row must be byte-identical unless it is one of the 8 whitelisted rows. Even those may change only the whitelisted columns (`notes` for all 8, plus `access_status` for SRC-083). A changed note must keep its old text as a prefix. CRLF endings are verified.
- **F10** compares every item record with the archived v1 records. Only IT-10002, IT-10006, IT-10042 and IT-10049 differ, and no key letter moved in either the 5-option or the 4-option form.

## 3. Issues found and fixed in this pass

| Finding | Fix | Re-check |
|---|---|---|
| G01 (first override run): `mock_blueprints.json` differed from the v1.1.1 zip | Expected and not caused by this work: the diagnostic v1.2-draft hardening changed it on 5 Dec, before the study course started. G01 now compares it with its sha256 recorded at the start of this work. B01's mtime check also confirms it was not modified | PASS |
| G03 (first override run): 4 diagnostic mentions were flagged as unqualified (the excluded-sources list, the precedence layer name, the scheduling rule) | False positives. The qualifier check now also reads the path (`/excluded/`), the layer's "governs" text, and the phrase "not diagnostic". No rule text changed | PASS |
| G09 (first override run): the course plan did not point to the effective rules | Added a precedence line and the pointer to `course_structure.md` | PASS |
| F04 (first v1.1 run): the notes version line used the phrase "prerequisite check" while describing the change | Reworded it to "replaces the v1 Unit 0 pointer to M08" | PASS |
| The new IT-10002 key would have been the longest option, a length cue | Lengthened three distractors. Meanings unchanged. | D14 PASS (key longest 4/51, shortest 7/51) |
| The new IT-10049 key would have been the longest option | Shortened the key to "Less capacity for broad factual recall and complex reasoning; use a larger or grounded model" | D14 PASS |
| Bridge cross-references first pointed to the wrong lesson numbers (context window, knowledge cut-off, code snippet) | Corrected to Lessons 1.5, 1.3 and 2.5. The embeddings bridge row now says plainly that no M09 lesson uses it directly; it is there for S1.C.4 completeness and as the gate for M10 | Manual |
| The quantization note in Bridge 0.9 implied quantization was Manager-only | Corrected: LoRA, QLoRA and RLHF are Manager-syllabus (S1.C.4.11). Quantization appears in M09 at concept level (S2.A.4.05) | Manual |

## 4. Manual review and primary-source spot-checks (your item 4)

| Topic | Primary source inspected this pass | What was confirmed or changed |
|---|---|---|
| Temperature | Holtzman et al. full PDF §3.3 (SRC-087); Hinton et al. full PDF §2, Eq. 1 (SRC-092) | Logits are divided by t before the softmax, and t < 1 sharpens the distribution toward high-probability tokens. A higher T gives a softer distribution. The worked table in Lesson 1.7 (logits 2, 1, 0) agrees with this. The notes now cite the primary sources for the mechanism. |
| Top-k and top-p | Holtzman et al. §3.1–3.2 (SRC-087) | The nucleus is the smallest set with cumulative probability ≥ p, rescaled by the kept mass. Top-k keeps the k most probable tokens. The worked examples (p = 0.8 → {A, B, C}; p = 0.5 → {A}) and IT-10014 use the same "≥ p" rule. |
| Hallucination taxonomy | Ji et al. full text §2–2.3 (SRC-084) | Confirmed: definition, intrinsic vs extrinsic, extrinsic not always erroneous, the source is world knowledge in open QA, and faithfulness vs factuality depends on what counts as the fact. Lesson 3.1 now cites the sections. The factuality/faithfulness lens is attributed to the survey's own discussion instead of being an unattributed EXPLANATION. |
| Model-selection criteria (Lesson 4.6) | RBI circular SRC-120, NIST AI RMF §3.4 and §3.7 (SRC-086), Anthropic models overview SRC-104 (checked in the v1 pass, unchanged since) | The criteria table stays labelled ILLUSTRATIVE/DESIGN. Data residency is cited only as one example rule (the payment-data circular) and is not claimed to govern all GenAI use. No change needed. |
| Instruction roles | Anthropic Messages API (SRC-101), OpenAI text guide (SRC-121), Firebase/Gemini system instructions (SRC-122) | Three different names and placements were confirmed. IT-10002 and Lesson 1.4 now treat "system / developer level" as the concept. |
| Penalties | OpenAI Chat Completions reference (SRC-112), Together AI parameters (SRC-113) | The definitions are OpenAI's. Together lists these parameters and a separate repetition penalty, so the notes and IT-10006 now name the convention. |
| SLM capacity | Phi-3 §6 Weakness (SRC-062) | The report's wording ("does not have the capacity to store too much factual knowledge", low TriviaQA, augment with search) is quoted as the report's words. The course's own explanation now describes distributed representation and recall capacity, not a fact database. |
| Bridge content | scikit-learn NN guide (SRC-123), scikit-learn cosine (SRC-124), Google MLCC (SRC-125, SRC-126), Vaswani full PDF (SRC-057), BERT (SRC-127), Word2Vec (SRC-128), GPT-3 (SRC-060), tokenisation (SRC-058, SRC-107) | Every FACT label in the bridge traces to one of these sources. The arithmetic examples (neuron output 3, softmax 0.67/0.24/0.09, cosine 1/√2 ≈ 0.71) were recomputed. |

**Your validation list (regression):**

| Requirement | Result | Evidence |
|---|---|---|
| All 391 microtopics and classifications preserved | Met | A02, A03, A05, B04 |
| 21-module architecture preserved, unless a documented dependency change is needed | Met. No module was changed. Only the recommended order is new, and it is documented in §5.2 | A01, A04, F05 |
| M09 lessons map to the taxonomy | Met. The bridge sections map to S1.C IDs with correct badges | C01–C05, F01, F02, F13 |
| Questions follow their lessons | Met | D20, D21 |
| Keys match options | Met. No key letter moved | D08, D24, F10 |
| Learner questions separate from keys | Met | D07 |
| 51 items DRAFT_FOR_REVIEW, active false | Met | D06 |
| No new modules or bulk banks | Met. Still 51 items, IT-10001 to IT-10051 | F10, D05 |
| Diagnostics optional; no auto-skipping | Met in the course plan. The package's `short_runway_mode` text still says "diagnostic first" and is flagged, not edited | F06 |
| No learner sent to unavailable material | Met | F04 |
| Every lesson and question traces to microtopic IDs and sources | Met | C05, F13, D10, E01 |

## 5. Figures

| Measure | v1 | v1.1 |
|---|---|---|
| Notes length | about 15,700 words | about 18,700 words. The bridge adds about 2,600 and the fixes about 400 |
| Bridge sections | 0 (prerequisite check only) | 9, previewing 10 microtopics |
| FACT labels, all sourced | 100 | 120 |
| Sources cited in the notes | 43 | 51 |
| Register entries | 120 | 128 (SRC-121 to SRC-128 new; 8 rows corrected) |
| Items changed | n/a | 4 (IT-10002, IT-10006, IT-10042, IT-10049); 47 byte-identical |
| Key positions | 5-opt 10–11 per position; 4-opt 12–13 per position | Unchanged |
| Key is longest / shortest option | 4/51 and 7/51 | 4/51 and 7/51 |

## 6. Unresolved limitations (please review)

1. **There has still been no independent expert review.** All accuracy checks are self-review against the sources.
2. **How some sources were read.** Sources read through the web-fetch tool came back as model-written summaries with quotes, because direct download from arxiv.org, openai.com, huggingface.co and opensource.org is blocked here. This pass did read the full text for SRC-057, SRC-084, SRC-087 and SRC-092. SRC-121 (OpenAI) and SRC-122 (Firebase) were read as markdown or text versions of the pages through the same tool. The register's notes column records the method for every row.
3. **The bridge is a preview, not the full lesson.** It teaches about L1–L2. S1.C.4.04 and S1.C.4.05 are not previewed, because M09 does not use them. The full depth (for example L4 for S1.C.4.07, S1.C.4.08 and S1.C.4.10) and practice items stay with M07/M08, which are not written yet. The bridge has no practice items, so understanding is checked only by its unscored self-check until M08 exists.
4. **Bridge minutes are a DESIGN estimate** (about 60 min). The package estimates for those microtopics stay with M07 and M08, so the 5,340-minute core total is not double-counted. A learner on the recommended route reads these ideas twice (bridge, then full lesson), which is intended.
5. **The full course is longer than the exam window.** Core is 89 h and P1 alone is 51.7 h, against 62–124 h of total study time for a 4–8 week runway, of which lessons get about 295 min a week. The course does not hide this or skip anything automatically. The learner chooses the time-short pass if needed.
6. **Package rule conflict: resolved by your decision (5 Dec).** `revision_rules.json` stays frozen. The study-course override SC-RR-OVERRIDE-1 produces the effective rules (G01–G10). Remaining limitation: the handoff markdown and `mock_blueprints.json` still contain the old diagnostic-first wording. They are frozen, so the effective configuration lists each superseded statement explicitly (`handoff_statements_superseded`, `assessment_policy.blueprint_statements_not_applied`) instead of editing them.
7. **M10's reuse of BR-M09** is a plan, not yet written. Whether M10 needs more than a recap will be checked when M10 is written.
8. **Vendor-specific facts are VERSIONED** (role field names, penalty parameters). Re-check them before the exam.
9. **Carried from v1:** difficulty is author-set and uncalibrated; the banking share is 31% in topic sets; some teaching examples go above the item ceiling (for understanding only); comparisons and summaries are per unit; H-01 (4 vs 5 options) is still open.

## 7. Files

- **Updated in `study-course/`:**
  - `course_structure.md` (v1.1)
  - `learning_priority_plan.csv` (3 new DESIGN columns)
  - `pilot_learning_notes.md` (v1.1)
  - `pilot_practice_questions.json` (v1.1)
  - `pilot_answer_key.md` (v1.1)
  - `pilot_content_manifest.json` (v1.1)
  - `source_register_additions.csv` (SRC-087 to SRC-128)
  - `CHANGELOG.md` (new)
  - this report
- **Updated in `academic-handoff/`:**
  - `source_register.csv`
  - `CHANGELOG.md` (one section for the register only)
- **Scripts in `_build/`:**
  - `fix_register_rows.py` (new)
  - `append_sources.py`, `new_sources.py`, `build_course_plan.py`, `build_pilot_items.py`, `build_manifest.py`, `validate_pilot.py` (updated)
  - v1 copies in `_build/archive_v1/`

## Addendum, 5 Dec 2026 (afternoon): multi-module and path changes

- **Paths.** `pilot_content_manifest.json` `files` now uses paths relative to the study-course folder: `authoring/pilot_items_full.json` and `../academic/source/source_register.csv` (the local app layout), with a new `path_basis` field. The register history that used to sit inside the path string moved into `path_basis`. `build_pilot_items.py` now also writes `authoring/pilot_items_full.json` (byte-identical to `_build/pilot_items_full.json`). The learner file's `answers_location` and the answer key's register pointer were updated to match. No item, key or note changed.
- **Section headings.** The manifest used to cut `section_heading` at 160 characters, so four long headings ended mid-word (for example "max L"). They are now stored in full.
- **B03 and E02.** Other modules now register sources in reserved ranges (M11, M12, M05, M10, M13, M14: SRC-129..199; M01–M04: SRC-200..269; M06–M08: SRC-270..339; M15–M21: SRC-340..409). B03 now checks that SRC-087..128 are contiguous and that any later ID falls in a reserved range. E02 now checks only the M09 sources (SRC-087..128). Later modules are checked by `_build/validate_module.py`.
- **Re-run:** 68 checks, 68 passed.
