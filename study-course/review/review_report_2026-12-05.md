# Review of study modules M01–M08 and M10–M21 (5 December 2026)

**Reviewer:** Claude, reviewing on Virendra's behalf ("please you only do the review, and if it looks good please proceed").
**Checked against:** academic handoff v1.1.1 (the source of truth) and the project rules: study first, factual accuracy, one unambiguous key per item, provider-specific facts must name the provider, frameworks named only in the Manager syllabus are not tested, and no lesson sends learners to material that hasn't been built.

## Result

| | |
|---|---|
| Modules reviewed | 20 (M01–M08, M10–M21). M09 is the pilot that Virendra already reviewed. |
| Items reviewed | 780. I read every stem, key and distractor, and re-did every calculation. |
| Items set to `APPROVED` | **778** |
| Items set to `RETIRED` | **2** (IT-13177, IT-13200): OWASP-list items, retired under Virendra's Manager-framework rule (see below) |
| Items changed | 6, across 5 modules. No key moved position, and no item ID changed. |
| `active` | Still `false` everywhere. Approving an item does not switch it on in the app. |

## What changed

| Item / file | Change | Why |
|---|---|---|
| **IT-10097** (M12, S2.D.2.01) | The key changed from "Label bias: the target is unknown for people the old process rejected" to "Selection bias: outcomes are known only for loans that were approved". The explanation now cites SRC-143. | A model trained only on approved loans is the standard case of selection bias (the reject-inference, or selective-labels, problem). Calling it label bias was a factual-framing error. |
| M12 Lesson 2.1 bias table and use-case list | The approved-loans example moved to the Sampling (selection) row. The Label row now uses a flawed-proxy example. | Keeps the lesson consistent with the corrected item. |
| **IT-13258** (M20) | Distractor "Sanity testing" replaced by "Usability testing". | The ISTQB glossary lists sanity test as a synonym of smoke test, so the item had two defensible keys. |
| **IT-13261** (M20) | Distractor "Smoke testing" replaced by "Load testing". | Same reason. Sanity stays the key under the common convention, and the lesson already flags that usage varies. |
| **IT-13204** (M19) | The stem now says the tool "also offers modify and delete functions". | Separates excessive *functionality* (OWASP's own example) from excessive *permissions*. |
| **IT-13019** (M15) and Lesson 3.5 | Maker-checker now cites RBI (SRC-142, Master Circular on Customer Service) alongside the Oracle vendor page. | Fixes the author's flag that the only source was a vendor page. SRC-142 is already in the register. |
| M15 Lesson 2.x (WCAG) | Both `[FLAG]` notes are resolved and relabelled `[FACT · SRC-025]`: the Robust principle's wording, and the cumulative conformance rule (5.2.1: "For Level AA conformance, the web page satisfies all the Level A and Level AA success criteria"). | I checked the wording against W3C's Understanding Conformance page and the GOV.UK Service Manual. |
| **IT-12015** (M06) | The explanation now dates the Spark figures (Spark 4.3 guide, `VERSIONED`) and says newer Spark also has a separate real-time mode. | The author's flag. The 100 ms / exactly-once and 1 ms / at-least-once figures still match the current Spark 4.3 docs, so the key stands. The notes were already labelled `VERSIONED`. |

## Author flags I checked and found correct (no change)

- **M14, MCP version details:** these match the official 2026-07-28 changelog (stateless, no `initialize`, `server/discover`, Sampling, Roots and Logging deprecated). No item depends on them.
- **M14, RBI facts:** all check out. Periodic KYC updation every 2, 8 and 10 years by risk level. No account restriction merely because an STR was filed. The V-CIP definition. The Fair Practices Code: reasons for rejection given in writing for all loans, credit cards included. RB-IOS 2026 is in force from 1 July 2026, with the 30-day window.
- **M20, STLC phases and defect status names:** each item has only one option that fits. The explanations already note ISTQB's "test completion" name for closure. "Reopened" is the conventional status name, and none of the distractors competes with it.

## Retired (2 items)

1. **IT-13200** (M19, S4.A.4.05) asks what "the OWASP Top 10 for LLM Applications" is.
2. **IT-13177** (M18, S4.A.3.05) asks what "the OWASP API Security Top 10" is.

Both microtopics are classified `SUPPORTING`, with `in_dm_official_scope = N`. The only syllabus that names OWASP lists is the Manager syllabus. Your rule says Manager-only frameworks, OWASP Top 10 included, must not be needed to answer a DM item. The M15–M21 validator passed these items because its D28 check exempts a framework when the microtopic title names it. **Decision:** both items are set to `RETIRED`, so they are never served. This applies his standing rule, as the coordinator confirmed on 5 Dec. The OWASP awareness text stays in the lessons, with no questions on it. The lessons around them, and the excessive-agency items (S4.A.4.04 is `OFFICIAL_EXPLICIT`), are fine.

## Notes not changed (for awareness)

- The other `[FLAG]` labels in the notes are honest caveats, such as "usage varies" or "PDF not readable". None of them misstates a fact.
- I found no lesson that sends learners to unbuilt material. All 21 modules now exist.
- I found no stem or option that needs NIST AI RMF, the EU AI Act, ISO/IEC 42001, the DPDP Act, FREE-AI or SHAP/LIME. (IT-13310 mentions NIST, but it is the NIST cloud definition, not the AI RMF.)
- M21 uses the `ENRICHMENT` badge, as M06–M08 do. The local app's parser must accept it.

## Validation

- After the edits I rebuilt each changed module with its own pipeline and validator. Every one passed: M06 54/54, M12 44/44, M15 51/51, M19 51/51, M20 51/51. My first M20 replacement, "Exploratory testing", tripped the D22 check, which matches "LoRA" inside "expLORAtory". I swapped it for "Usability testing".
- The other modules had no file changes, so their delivery validations still stand.
- The review overlay is applied after validation by `_build/apply_review.py`, with the decisions in `review/review_ledger_2026-12-05.json`.
- `_build/validate_review.py review/pre_review_authoring` checks the overlay. Every item is schema-valid, every status matches the ledger, and nothing but review fields differs from before, apart from the 6 changed items. It passes.
- After the overlay, each module validator's "all items DRAFT_FOR_REVIEW" check (for example D06) fails by design. **If a module is rebuilt, run its validator, then re-run `apply_review.py`.**
