# CHANGELOG: SBI DM study course

All content stays `DRAFT_FOR_REVIEW`. All 51 items stay `active: false`. Nothing is approved. The academic package v1.1.1 is unchanged apart from `source_register.csv`, which is logged in `academic-handoff/CHANGELOG.md` as well.

## Study-first policy override SC-RR-OVERRIDE-1 v1.0 (5 December 2026)

Virendra adopted study-first as the governing preparation methodology and asked that the frozen package not be edited.

| File | Change |
|---|---|
| `policy/revision_rules_override_v1.json` (new) | A versioned override of 10 operations on the frozen `academic-handoff/revision_rules.json` (base sha256 recorded). It does three things. **Adds** `study_first_policy` (the 5-step sequence), `precedence` (syllabus > package v1.1.1 > study-course override > diagnostic blueprints), `assessment_policy` (Stage 1 and 2 optional; the 4 "must not" rules; permitted uses; blueprint statements not applied), `mastery_model.evidence_sources` (diagnostics excluded from mastery), `dynamic_priority.study_first_application` (revision only; diagnostic signal is a tie-break), `scheduling_access_rule` (no rule hides or locks a lesson) and `handoff_statements_superseded` (8 handoff statements). **Replaces** three conflicting rules: `short_runway_mode.rules`, `mastery_model.initialisation` and `coverage_feasibility.consequence`. **Preserves** 31 listed rule paths unchanged. Each operation records its reason. |
| `policy/build_effective_rules.py` (new) | Builds the effective file from the frozen base plus the override. It stops if the base hash changes, and never writes to `academic-handoff/`. |
| `policy/revision_rules_effective.json` (new, generated) | The effective configuration the platform must use. Its `_provenance` lists every operation and keeps the frozen value of each replaced rule. |
| `policy/effective_preparation_policy.md` (new) | A readable version of the policy, with a table of what changed and why. |
| `course_structure.md` | Adds a precedence line in the header. The §5.2 flag becomes a pointer to the effective rules, and open point 2 is updated. No other change. |
| `_build/validate_pilot.py` | New checks G01–G10: frozen files unchanged; effective file reproducible; **no mandatory diagnostic-first requirement** (forbidden-phrase scan, qualifier check on every diagnostic mention, structural flags); 31 preserved paths deep-equal; every difference documented; sequence and precedence exact; blueprint mastery statements marked not applied; course plan points to the effective file; a negative control showing the scan does catch the frozen rules. **68 of 68 pass.** |

**Not changed:** `academic-handoff/` (`revision_rules.json`, `mock_blueprints.json` and the handoff remain unchanged); notes; questions; answer key; manifest; the research. All diagnostic and practice items stay draft and inactive.

## Pilot v1.1 (5 December 2026): changes from Virendra's M09 review

### 1. Study-first methodology (`course_structure.md`)

| Where | Change |
|---|---|
| §1 Consequence | No longer says the diagnostic decides what you study. Two layers now: the canonical sequence and a **recommended study sequence**. Neither depends on a diagnostic. |
| §2 Principles 5 and 6 | 5: study first, test after. 6: prerequisites set the order and are always taught before they are needed, either as a full module or as a foundations bridge. Modules are never locked or skipped by a test result. |
| §5.2 (rewritten) | The v1 "adaptive route" is replaced by the **recommended study sequence**. The default journey is: study → understand → topic practice → review answers → mistake correction → revision → mixed practice → full mocks. Phase 1 (Section ii block): M09 → M11 → M12 → M05 → M10 → M13 → M14. Phase 2: M01 → M02 → M03 → M04 → M06 → M07 → M08 → M15 → M16 → M17 → M18 → M19 → M20 → M21. Stage 1 and Stage 2 diagnostics are optional and give information only. The `TEACH / PRACTICE_ONLY / GATE_REPAIR` states are withdrawn. The canonical from-zero route and a learner-chosen time-short pass (P1 lessons first) are offered as alternatives. |
| §5.2 flag | `revision_rules.json` → `short_runway_mode` rules 2 and 3 (diagnostic first) are superseded for the course by your 5 Dec instruction. The package file itself is not edited. |
| §5.4 (new) | Foundations bridges: their rules, plus the bridge table. BR-M09 is built; M10 will reuse it. M05 and M13 move into Phase 1 to meet the S1.B.3 and S3.A.3 gates, so no other bridge is needed. |
| §6, §7, §8, §9, §10, §11 | Per-module standard now starts with a prerequisites statement and any bridge. Self-checks are learning prompts, not diagnostics. The time budget is restated honestly: P1 alone is 51.7 h, which is more than a 3–8 week runway, and nothing is auto-skipped. The pilot rationale row is updated. The plan confirms the 21-module architecture and canonical order are unchanged. Open points are updated. |
| `learning_priority_plan.csv` | Three DESIGN columns added: `recommended_module_seq`, `recommended_study_seq` (1–391) and `bridge_preview_in`. `content_status` for M09 rows is now `PILOT_DRAFT_v1.1`. All original columns are unchanged (validator A03). |

### 2. Prerequisite accessibility (`pilot_learning_notes.md`)

- **Unit 0 replaced.** The v1 "prerequisite check" told learners to "study M08 first", but M08 is not built. It is now **Foundations bridge BR-M09**: 9 sections that teach from zero the ten S1.C.1 and S1.C.4 microtopics M09 relies on. Each section keeps its original ID and classification badge, is marked "bridge preview", names its home module (M07 or M08), states what it leaves for the full lesson, and cites accessed sources. The bridge ends with a self-check that is not scored.
  - Previewed: S1.C.1.01, S1.C.1.11 (SUPPORTING), S1.C.4.01, .02 (softmax only), .03, .06, .07, .08, .09, .10.
  - Not previewed: S1.C.4.04 (parameter counting by layer) and S1.C.4.05 (CNN/RNN). M09 does not use them.
  - Upstream S1.B.1 and S1.A.3 are not concepts M09 uses. The one Python snippet (Lesson 2.5) now has a plain-language reading note.
- The header says M09 is first in the recommended sequence. A new note explains that mentions of later modules are forward pointers only. Module map row 0 and "How to use" step 1 are updated. Package minutes for the previewed microtopics stay with M07/M08, so there is no double count.

### 3. Question and lesson refinements

| Item / lesson | Change | Why |
|---|---|---|
| **IT-10002** (S2.A.1.02) | The stem now says "system- or developer-level instructions" is a concept whose field name differs by provider, for example Anthropic's separate `system` parameter or OpenAI's developer messages. The key changed from "The system prompt" to "System- or developer-level instructions". Three distractors were lengthened so the key is not the longest option. The explanation cites SRC-101, SRC-121 (OpenAI developer role, `instructions`) and SRC-122 (Gemini `systemInstruction`). | Your item 3: provider-aware, not one universal field |
| **IT-10006** (S2.A.1.05) | The stem now reads "In the OpenAI Chat Completions API, which statement correctly distinguishes frequency_penalty from presence_penalty?". The explanation adds that these names and definitions are the OpenAI convention. | Your item 3 |
| **IT-10042** (S2.A.4.04) | Wording only, in the explanation and the rationale for option "broader world knowledge": "less capacity to store factual knowledge" becomes "less capacity to learn and reliably recall broad factual knowledge, seen in low TriviaQA scores". | Consequence of the SLM wording fix (an actual factual-framing issue) |
| **IT-10049** (S2.A.4.04) | Key wording changed from "Small models hold less knowledge and reason less well; use a larger or grounded model" to "Less capacity for broad factual recall and complex reasoning; use a larger or grounded model". The explanation now says knowledge is distributed across weights, and adds that newly issued regulations must be supplied in context. | Same |
| Every item | **Key letters unchanged** for every item, in both the 5-option and 4-option forms. The other 47 items are byte-identical to v1 (validator F10). | |
| Lesson 1.2 | "Capacity to store patterns and knowledge" is rewritten. Knowledge is spread across all the weights, not kept as a list of facts. More parameters means more capacity to learn and reliably reproduce patterns, including rarer facts. | Your item 3 (SLM claim) |
| Lesson 1.4 | The roles table now says "System / developer level". A provider table is added (Anthropic `system`, OpenAI `developer` role and `instructions`, Gemini `systemInstruction`), labelled VERSIONED. The takeaway is updated. | Consistency with IT-10002 |
| Lesson 1.7 | The temperature mechanism is now cited to the primary sources: Holtzman et al. §3.3 (logits divided by t before softmax) and Hinton et al. Eq. 1. Top-k and top-p are cited to Holtzman §3.1–3.2 (smallest set with cumulative probability ≥ p, rescaled). Penalties are labelled as the OpenAI API convention, with a note that other providers differ. | Your item 4 (spot-check) and item 3 |
| Lesson 3.1 | Cites SRC-084 §2.1 (extrinsic content is not always wrong), §2.2 (in open QA the source is world knowledge) and §2.3 (factuality and faithfulness may or may not coincide, depending on what serves as the "fact"). Adds faithful-but-not-factual and factual-but-not-faithful examples. | Your item 4 (spot-check) |
| Lesson 4.4 and Unit 4 summary, comparison and revision rows | The limitation is now "less capacity to learn and reliably recall broad factual knowledge, especially rarer facts". A paragraph explains how to read Phi-3's phrase "capacity to store" without treating parameters as a fact database. | Your item 3 |
| Lesson 2.5 | Adds a plain-language reading note before the Python snippet. | Item 2: no silent Python prerequisite |
| Revision sheet | The roles row now notes that field names vary by provider. | Consistency |

### 4. Source traceability

- **New sources SRC-121 to SRC-128**, appended through `_build/append_sources.py` (`NEW_V11`):
  - SRC-121: OpenAI text generation guide
  - SRC-122: Firebase AI Logic system instructions (Gemini)
  - SRC-123: scikit-learn neural network models
  - SRC-124: scikit-learn pairwise metrics (cosine similarity)
  - SRC-125: Google MLCC Embeddings
  - SRC-126: Google Intro to ML, supervised learning
  - SRC-127: BERT
  - SRC-128: Word2Vec
- **Metadata corrections** through `_build/fix_register_rows.py`. Only the named rows and columns change, and old notes are kept as the prefix:
  - SRC-083 access_status changed from ACCESSED_V1.1.1 to **ACCESSED_DIAG_V1.1_DRAFT**.
  - Re-access details appended to SRC-057 (Vaswani full PDF), SRC-060, SRC-062, SRC-084 (Ji et al. full text §2.1–2.3), SRC-086, SRC-087 (Holtzman full PDF §3.1–3.3) and SRC-092 (Hinton full PDF Eq. 1).
- `pilot_content_manifest.json` (v1.1) now maps:
  - every bridge section to its previewed microtopic IDs, classification, home module, line range, cited sources and labels;
  - every source to its register access method and notes, where it was added (`added_in`), and the bridge sections that cite it.
- `source_register_additions.csv` now holds SRC-087 to SRC-128. The full register `academic-handoff/source_register.csv` is delivered too.

### 5. Validation

- `_build/validate_pilot.py`: **58 checks, 58 passed**.
  - B01 now allows `CHANGELOG.md`.
  - B02 is now a row-level comparison against archived snapshots, with a whitelist of the 8 corrected rows and the columns allowed to change.
  - New checks F01–F13: bridge IDs and badges; plan CSV matches the bridge; no "study module X first" text; recommended sequence honours every gate; study-first wording; IT-10002/IT-10006 provider wording; SLM wording; key positions unchanged and only 4 items changed; SRC-083 status; Python reading note; manifest bridge mapping.
- v1 files are archived in `_build/archive_v1/` for comparison.

### Not changed

- No microtopic ID, classification, tier, ceiling or estimate.
- The 21 modules and their numbering, and the canonical order.
- The diagnostic.
- Any other package file.
- Any other item. No new modules or items were added.

## Pilot v1 (5 December 2026)

First delivery:
- `course_structure.md`: 21 modules, canonical order, adaptive route, content standard and methodology.
- `learning_priority_plan.csv`: 391 rows.
- The M09 pilot: notes for 29 microtopics, and 51 items (IT-10001 to IT-10051) in 4 practice sets, with a separate answer key.
- `pilot_content_manifest.json` and `pilot_content_validation.md` (45 of 45 checks passed).
- SRC-087 to SRC-120 appended to the register.
