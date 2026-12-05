# SBI Deputy Manager (Data Scientist): study course structure

**Version:** course plan v1.1 (draft), 5 December 2026. v1.1 applies your M09 pilot review: study-first journey, optional diagnostics, foundations bridge before M09. Changes are listed in `CHANGELOG.md`.
**Governing foundation:** academic handoff package v1.1.1 (approved). The official SBI syllabus (SRC-001, advertisement CRPD/SCO/2026-27/31, pp. 12–13) is the final authority.
**Precedence:** (1) official SBI syllabus: scope → (2) academic package v1.1.1: taxonomy, evidence, foundational rules → (3) study-course policy override (`policy/revision_rules_effective.json`): learner workflow and preparation sequence → (4) diagnostic blueprints: optional assessment mechanisms only.
**Scope:** Professional Knowledge paper only, Deputy Manager syllabus only. The Manager syllabus in the same notification is never mixed in. Manager-adjacent and enrichment microtopics stay optional, exactly as classified in the package.
**Companion files:** `learning_priority_plan.csv` (all 391 microtopics in teaching order), `pilot_learning_notes.md`, `pilot_practice_questions.json`, `pilot_answer_key.md`, `pilot_content_manifest.json`, `pilot_content_validation.md`. Build scripts are in `_build/`.

Labels follow your standing convention: **FACT** (official or sourced), **DERIVED** (arithmetic on facts), **ASSUMPTION**, **DESIGN** (a course choice) and **HYPOTHESIS**.

---

## 1. What the analysis of the package established

| Finding | Label | Basis |
|---|---|---|
| 4 sections, 13 subsections, 50 official bullets, 391 microtopics | FACT / package | `official_syllabus.json`, `microtopics.csv` |
| PK paper: 60 Q, 100 marks, 75 min; sections 15/20/15/10 Q; no negative marking; no calculator | FACT | SRC-001 p.11 |
| Classification: 197 explicit (P1), 150 implied (P2), 22 supporting (P3), 14 enrichment + 8 Manager-adjacent (P4) | Package | `microtopics.csv` (tier is set by scope alone, handoff §9.3) |
| Core (explicit + implied) learning time 5,340 min = 89 h: S1 34.5 h, S2 20.8 h, S3 16.4 h, S4 17.3 h. Supporting adds 4.5 h; optional P4 adds 2.2 h | DERIVED from DESIGN estimates | `est_learning_minutes` |
| 59 prerequisite edges among 42 bullets that have prerequisites; no cycles | DESIGN (D-03) | `prerequisite_graph_design_D03` |
| External question evidence touches 16 of 50 bullets, almost all in S1. Section ii has none | ANALYSIS | `research_findings.md` §3 |
| SBI publishes no within-section weightage | FACT | SRC-001; handoff §9.1 |
| Lesson capacity at 15.5 h/week is about 295 min/week, so teaching every core topic from zero takes about 18 weeks | DERIVED | handoff §16.1 |

**Consequence (DESIGN).** The course must be complete (every microtopic has a place and every lesson stays available), and the order must put the highest-value material first, because the full course is longer than the exam window. This plan therefore has two layers: a complete **canonical sequence** (from-zero foundations first) and a **recommended study sequence** (Section ii first) that is set by the package's learning priorities, prerequisites and metadata. Neither depends on a diagnostic. The Stage 1 and Stage 2 diagnostics are optional self-checks (section 5.2).

---

## 2. Design principles (DESIGN)

1. **Lesson = one microtopic.** Every lesson carries its original microtopic ID. No IDs or classifications are changed.
2. **Unit = one official bullet.** Each unit ends with comparisons, misconceptions, banking applications and a revision summary.
3. **Module = 1 to 5 bullets that are taught together.** 21 modules. Every bullet sits in exactly one module.
4. **Tracks follow the package classification, never promote it:**
   - `CORE` = OFFICIAL_EXPLICIT + OFFICIAL_IMPLIED (347 microtopics). Taught and tested.
   - `SUPPORT_AS_NEEDED` = SUPPORTING (22). Taught as background where an official topic needs it; at most 5% of full-mock items.
   - `OPTIONAL_BEYOND_SYLLABUS` = ENRICHMENT (14) and `OPTIONAL_MANAGER_SYLLABUS` = MANAGER_ADJACENT (8). Shown in a clearly labelled optional box; no DM practice questions; excluded from readiness (BP-BEYOND only).
5. **Study first, test after.** Every module follows the cycle in section 7: study material, understanding, topic practice, answer review, mistake correction, revision, mixed practice, full mocks. Nothing requires a test before studying.
6. **Prerequisites set the order, and are always taught before they are needed.** The recommended sequence places every prerequisite bullet before the module that needs it, either as its full home module or as a **foundations bridge** inside the dependent module (section 5.4). No lesson assumes prior knowledge silently, and no lesson points a learner to material that is not yet available. Modules are never locked or skipped by a test result.

---

## 3. Course map: 4 parts, 21 modules

`[DESIGN]` Modules are numbered in canonical sequence (section 5). "Core / support / optional" are package minutes for that track.

### Part A. Programming, data and machine learning foundations (Section i, 15 Q)

| Seq | Module | Official bullets | Prerequisite modules | Microtopics (E / I / S / P4) | Core / support / optional min |
|---|---|---|---|---|---|
| 1 | **M01** Programming fundamentals: constructs, OOP and data structures | S1.A.1, S1.A.2 | none | 36 (8 / 23 / 3 / 2) | 470 / 50 / 12 |
| 2 | **M02** Python and libraries for data handling and AI/ML | S1.A.3 | M01 | 12 (1 / 10 / 0 / 1) | 145 / 0 / 6 |
| 3 | **M03** Version control with Git | S1.A.4 | none | 10 (2 / 7 / 1 / 0) | 135 / 10 / 0 |
| 4 | **M04** Data preprocessing, data quality and EDA | S1.B.1 | M02 | 16 (4 / 9 / 2 / 1) | 185 / 20 / 6 |
| 5 | **M05** Relational databases, SQL, NoSQL and vector databases | S1.B.2, S1.B.3 | none | 28 (9 / 15 / 2 / 2) | 385 / 25 / 12 |
| 6 | **M06** Batch and real-time data processing | S1.B.4 | none | 9 (2 / 6 / 0 / 1) | 135 / 0 / 6 |
| 7 | **M07** Machine-learning core: learning types, validation and metrics | S1.C.1, S1.C.2, S1.C.3 | M04 | 30 (14 / 13 / 2 / 1) | 465 / 30 / 6 |
| 8 | **M08** Neural networks, transformers, tokenisation and embeddings | S1.C.4 | M07 | 11 (5 / 5 / 0 / 1) | 150 / 0 / 6 |

### Part B. Generative AI, RAG, agents and responsible AI (Section ii, 20 Q)

| Seq | Module | Official bullets | Prerequisite modules | Microtopics (E / I / S / P4) | Core / support / optional min |
|---|---|---|---|---|---|
| 9 | **M09** Generative AI and LLM fundamentals ★ pilot | S2.A.1, S2.A.2, S2.A.3, S2.A.4 | M08 | 29 (16 / 11 / 1 / 1) | 380 / 10 / 6 |
| 10 | **M10** Retrieval-Augmented Generation | S2.B.1, S2.B.2, S2.B.3 | M05, M08, M09 | 19 (12 / 4 / 1 / 2) | 280 / 15 / 12 |
| 11 | **M11** AI agents, tool calling and human-in-the-loop | S2.C.1, S2.C.2 | M09 | 10 (7 / 2 / 0 / 1) | 160 / 0 / 6 |
| 12 | **M12** Responsible AI | S2.D.1, S2.D.2 | M09 | 11 (10 / 0 / 1 / 0) | 175 / 10 / 0 |
| 14 | **M14** Model Context Protocol and banking applications of GenAI | S2.C.3, S2.C.4 | M10, M11, M13 | 19 (7 / 10 / 1 / 1) | 250 / 10 / 6 |

### Part C. Application development, APIs and integration (Section iii, 15 Q)

| Seq | Module | Official bullets | Prerequisite modules | Microtopics (E / I / S / P4) | Core / support / optional min |
|---|---|---|---|---|---|
| 13 | **M13** Application architecture and communication | S3.A.1 to S3.A.5 | none | 29 (18 / 8 / 1 / 2) | 385 / 10 / 12 |
| 15 | **M15** User interaction for AI applications | S3.C.1, S3.C.2, S3.C.3 | M10, M11 | 14 (8 / 5 / 1 / 0) | 175 / 10 / 0 |
| 17 | **M17** APIs and enterprise integration | S3.B.1 to S3.B.5 | M13, M16 | 32 (22 / 8 / 0 / 2) | 425 / 0 / 12 |

### Part D. Security, testing, cloud and deployment (Section iv, 10 Q)

| Seq | Module | Official bullets | Prerequisite modules | Microtopics (E / I / S / P4) | Core / support / optional min |
|---|---|---|---|---|---|
| 16 | **M16** Identity and access: authentication, authorisation, OAuth 2.0, SSO | S4.A.1 | M13 | 8 (5 / 3 / 0 / 0) | 130 / 0 / 0 |
| 18 | **M18** Web, API and data security | S4.A.2, S4.A.3 | M05, M13 | 12 (9 / 0 / 2 / 1) | 150 / 20 / 6 |
| 19 | **M19** AI security, guardrails and privacy controls | S4.A.4, S4.A.5 | M09, M11, M16 | 10 (8 / 0 / 1 / 1) | 150 / 10 / 6 |
| 20 | **M20** Software testing and AI/GenAI testing | S4.B.1, S4.B.2, S4.B.3 | M09, M10 | 24 (16 / 6 / 2 / 0) | 325 / 20 / 0 |
| 21 | **M21** Cloud, containers, CI/CD and production operations | S4.C.1 to S4.C.4 | M03 | 22 (14 / 5 / 1 / 2) | 285 / 20 / 12 |

**Totals:** 50 bullets, 391 microtopics, 5,340 core minutes + 270 supporting + 132 optional = 5,742 package minutes. Every bullet and microtopic is placed once (checked in `pilot_content_validation.md`).

Two placements cross section lines on purpose, without changing any ID or section:
- `S4.A.1` (authentication, OAuth 2.0) is module M16, taught **before** M17 because the package graph makes S3.B.2 (API authentication) depend on S4.A.1.
- `S2.C.3` (MCP) is module M14, taught **after** M13 because the graph makes MCP depend on S3.A.3 (HTTP, JSON). S2.C.4 (banking applications) joins it as the Section ii capstone, because it depends on RAG (S2.B.1) and agents (S2.C.1).

---

## 4. Module-level prerequisite graph (derived from D-03)

```mermaid
flowchart LR
    M01 --> M02 --> M04 --> M07 --> M08 --> M09
    M09 --> M10 & M11 & M12 & M19 & M20
    M05 --> M10
    M08 --> M10
    M10 --> M14 & M15 & M20
    M11 --> M14 & M15 & M19
    M13 --> M14 & M16 & M17 & M18
    M16 --> M17 & M19
    M05 --> M18
    M03 --> M21
    M06
```

`[DESIGN]` Module edges are the union of the bullet edges in `prerequisite_graph_design_D03` that cross module boundaries. Edges inside a module set the unit order within it (for example S1.A.1 before S1.A.2; S3.A.1 before S3.A.3 before S3.A.4).

---

## 5. Learning sequence

### 5.1 Canonical sequence (complete, from-zero order)

`[DESIGN]` A topological sort of the module graph. When several modules are open at once, the one from the section with more exam questions goes first (FACT: S2 20 > S1 = S3 15 > S4 10), then module number. Result:

**M01 → M02 → M03 → M04 → M05 → M06 → M07 → M08 → M09 → M10 → M11 → M12 → M13 → M14 → M15 → M16 → M17 → M18 → M19 → M20 → M21**

Within each module, lessons run core first (in ID order, after in-module prerequisites), then supporting, then optional. The pilot module M09 uses a hand-set pedagogical order inside each unit (explained in its notes). `learning_priority_plan.csv` gives the exact global position of all 391 microtopics.

This is the order of the course book. It is also the route for any topic you are genuinely new to.

### 5.2 Recommended study sequence (DESIGN, study-first; replaces the v1 adaptive route)

**Default learner journey for every module:** Study material → Understand concepts → Topic-wise practice → Review answers → Mistake correction → Revision → Mixed practice → Full mocks (the cycle in section 7). A learner opens the first recommended module and starts reading. No diagnostic, quiz or placement step comes first.

**How the order is set (no diagnostic input):**

1. **Section ii first.** It carries the most questions (FACT: 20 Q, 33 marks) and the highest static priorities (S2 core microtopics average 0.59 to 0.66 against 0.42 to 0.54 elsewhere; DERIVED from `static_priority_score`). It has no external question precedent, so prior exposure is least likely (package `short_runway_mode` default "S2 first"). Section i is **not** presumed known: it is taught in full in Phase 2.
2. **Prerequisites before the module that needs them.** A prerequisite is met either by teaching its full home module earlier in the sequence, or by a foundations bridge (section 5.4) inside the dependent module. The bridge teaches the minimum needed, mapped by microtopic ID, and the full lessons stay in their home module.
3. **Within a module:** lessons in the module's teaching order (P1 explicit and P2 implied core lessons in prerequisite order, then supporting lessons, then the optional boxes).

**The sequence:**

| Phase | Order | Why each module sits here |
|---|---|---|
| **Phase 1: Section ii block** (33.6 h core) | **M09** (with foundations bridge) → **M11** → **M12** → **M05** → **M10** → **M13** → **M14** | M09 is the root of Section ii (16 bullets depend on S2.A.1). Its S1.C.4 gate (and the transitive S1.C.1 ideas it uses) is taught by the bridge `BR-M09` at the start of M09. M11 and M12 need only M09. M05 is pulled forward because RAG (S2.B.2) needs vector databases (S1.B.3), and its own prerequisite S1.B.2 is inside M05. M10's other gate, S1.C.4 (embeddings), is met by `BR-M09`. M13 is pulled forward because MCP (S2.C.3) needs HTTP/JSON (S3.A.3). M14 closes Section ii. |
| **Phase 2: remaining modules** (55.4 h core) | **M01 → M02 → M03 → M04 → M06 → M07 → M08 → M15 → M16 → M17 → M18 → M19 → M20 → M21** | The canonical order (section 5.1) with the Phase 1 modules removed. Every gate is already met: M15 needs M10 and M11; M17 needs M13 and M16; M18 needs M05 and M13; M19 needs M09, M11 and M16; M20 needs M09 and M10; M21 needs M03. M07 and M08 complete the foundations that `BR-M09` only previewed. |

`[DERIVED]` Phase 1 core = 1,240 P1 + 775 P2 = 2,015 min; Phase 2 core = 1,860 + 1,465 = 3,325 min; total 5,340 min (unchanged). The order is checked by `validate_pilot.py` (every module's prerequisite modules come earlier, or are bridged). `learning_priority_plan.csv` now carries `recommended_study_seq` and `bridge_preview_in` for all 391 microtopics.

**Alternative routes (the learner chooses; none is imposed):**

- **Canonical from-zero route** (section 5.1, M01 → M21). For a learner who prefers to build every foundation before Section ii. All gates are met by full modules, so no bridge is needed.
- **Time-short pass.** If the remaining days are too few for the whole course (section 8), the learner may choose to read P1 (explicit) lessons of each module first, in the same sequence, and return for P2 lessons. This is the learner's choice, shown with the minutes involved; the course never hides or skips P2 lessons on its own.

**Diagnostics are optional (your rule, 5 Dec 2026).**

- Stage 1 (50 items) and Stage 2 (micro-topic probes) are **optional self-checks**. They can be taken at any time, before, during or after study, or never.
- A diagnostic result is **information only**. It may highlight lessons the learner might want to revisit, and it may feed revision scheduling once the learner has studied a topic. It **never** marks a module `PRACTICE_ONLY`, never skips or hides a lesson, and never locks a module. The v1 states `TEACH / PRACTICE_ONLY / GATE_REPAIR` are withdrawn.
- No module or lesson needs a diagnostic result to open. If the learner skips the diagnostic entirely, the recommended sequence is unchanged.
- **Effective revision rules (adopted by you, 5 Dec 2026).** The frozen package file `academic-handoff/revision_rules.json` stays byte-identical. A versioned study-course override, `policy/revision_rules_override_v1.json` (SC-RR-OVERRIDE-1), is applied to a copy to produce `policy/revision_rules_effective.json`. That effective configuration replaces the diagnostic-first rules (`short_runway_mode` rules 2–4, mastery initialisation from the diagnostic, and the "diagnostic is essential" consequence) and records which handoff and blueprint statements it supersedes. Everything else is preserved unchanged: time budget, mastery thresholds, retention, SRS intervals, error taxonomy and mock limits. The platform build must use the effective file. See `policy/effective_preparation_policy.md`.

**Jumping ahead.** A learner can open any module at any time. If they open a module before its prerequisites, the module start page lists the prerequisite lessons by ID and where they are taught (a full module or the bridge). It warns but does not block.

### 5.3 Topics taught together (DESIGN, from the package metadata)

| Cluster | Why together | Microtopics / bullets |
|---|---|---|
| Two meanings of "parameters" | Same word in one bullet; different concepts | S2.A.1.04 (model size) with S2.A.1.05 (generation settings), contrasted in M09 |
| Decoding and non-determinism | Sampling explains randomness and its testing impact | S2.A.1.06, S2.A.1.05 → S2.A.3.03 → S4.B.3 (M20 back-reference) |
| Hallucination → grounding → groundedness | The problem, the fix, and how to measure the fix | S2.A.3.01–02 (M09) → S2.B.1–3 (M10) → S4.B.3 (M20) |
| Few-shot / structured output → tool calling | Structured output is the basis of function calls | S2.A.2.03 (M09) → S2.C.1 (M11) |
| Agents → MCP → AI security | Tools need protocols and least privilege | S2.C.1 (M11) → S2.C.3 (M14) → S4.A.4–5 (M19) |
| Authentication before API design | Package edge S3.B.2 ← S4.A.1 | M16 before M17 |
| Model choice and cloud | Open-weight on-premises vs API; deployment models | S2.A.4.03, S2.A.4.06 (M09) ↔ S4.C.1 (M21) |
| SQL basics → vector databases → retrieval | Vector search depends on database concepts | S1.B.3 (M05) → S2.B.2 (M10) |

**Contrast pairs** (from `revision_rules.json` → `interleaving.contrast_pairs`) each get a side-by-side table in the module where the second term is taught: precision/recall (M07), L1/L2 regularisation (M07), bagging/boosting (M07), zero-shot/few-shot (M09), open-weight/proprietary (M09), groundedness/relevance (M10), MCP host/client and tools/resources (M14), REST/SOAP, PUT/PATCH, 401/403, queue/topic, orchestration/choreography (M17), authentication/authorisation (M16), hashing/encryption, XSS/CSRF (M18), IaaS/PaaS, VM/container, Continuous Delivery/Deployment, RPO/RTO (M21).

### 5.4 Foundations bridges (DESIGN)

A **foundations bridge** is a short block at the start of a module that teaches the prerequisite ideas the module needs from a module that comes later in the recommended sequence. Rules:

- Each bridge section carries the original microtopic ID and classification of the topic it previews. No ID, classification, tier or estimate changes. The full lesson stays in its home module; the bridge is marked "bridge preview" and names that home module.
- A bridge teaches only to the depth the dependent module needs (usually L1–L2), and states what it leaves to the full lesson.
- A bridge has no practice items of its own. The home module's practice sets test the microtopic in full.
- Bridges are listed in `learning_priority_plan.csv` (`bridge_preview_in`) and in the module's manifest.

**Bridges in the recommended sequence:**

| Bridge | In module | Covers (prerequisite edge) | Microtopics previewed | Status |
|---|---|---|---|---|
| `BR-M09` | M09, Unit 0 | S2.A.1 ← S1.C.4 (and S1.C.4 ← S1.C.1) | S1.C.1.01, S1.C.1.11, S1.C.4.01, S1.C.4.02, S1.C.4.03, S1.C.4.06, S1.C.4.07, S1.C.4.08, S1.C.4.09, S1.C.4.10 | **Built** (in `pilot_learning_notes.md`) |
| `BR-M09` reused | M10 | S2.B.2 ← S1.C.4 (embeddings, similarity) | S1.C.4.09 (and S1.C.4.08) | M10 will open with a one-paragraph recap that points back to Bridge 0.8 in M09, which the learner has already studied |

The other cross-phase gates in Phase 1 (S2.B.2 ← S1.B.3, S2.C.3 ← S3.A.3) are met by moving the full modules M05 and M13 into Phase 1, so no further bridge is needed. **Why no bridge for the deeper chain:** S1.C.4 ← S1.C.1 ← S1.B.1 ← S1.A.3. M09 uses S1.C.1 only for "learning from data" and the supervised / self-supervised distinction (bridged as S1.C.1.01) and the loss and gradient-descent idea (S1.C.1.11). It uses nothing from data preprocessing (S1.B.1) or Python (S1.A.3) as concepts. The few Python snippets in M09 are illustrations, and each is annotated line by line so that it can be read without Python (checked in `pilot_content_validation.md`).

---

## 6. The reusable content standard (set by the pilot)

`[DESIGN]` Every future module copies this structure, which the pilot M09 demonstrates.

**Per lesson (one microtopic):** heading with ID, classification badge, tier and cognitive ceiling → learning objectives → concept explanation → how it works (pseudocode, formula or diagram where useful) → worked example (no-calculator numbers) → key terms → common mistakes → exam takeaways.

**Per unit (one bullet):** objectives → big-picture diagram → lessons → comparison table of confusable pairs → misconceptions checklist → banking applications (illustrative) → revision summary.

**Per module:** prerequisites statement (which earlier modules or which bridge lessons cover each prerequisite edge) → foundations bridge where the recommended sequence needs one (section 5.4) → module map → units → one-page final revision sheet → source list. A module never sends a learner to material that is not yet available.

**Evidence labelling in notes:** `[FACT · SRC-xxx]`, `[EXPLANATION]`, `[ILLUSTRATIVE]`, `[DERIVED]`, `[VERSIONED as of date]`, `[DESIGN]`, `[HYPOTHESIS]`, `[FLAG]`. Only inspected sources are cited. Fast-moving facts are dated.

**Depth rule:** teach up to each microtopic's `max_cognitive_level`; never Manager-level depth. Supporting topics carry a classification note; Manager-syllabus topics sit in an optional box with no DM questions.

**Question standard:** single-correct MCQ, 5 options plus a pre-computed 4-option form (H-01 unresolved), one microtopic per item, cognitive level ≤ the microtopic's ceiling, plausible misconception-based distractors, a rationale for every wrong option, at least one accessed source per key, stems ≤ 60 words (L1–L3) or ≤ 120 words (L4–L5), negative stems ≤ 15%, no "all/none of the above", status `DRAFT_FOR_REVIEW` and `active: false` until you approve. Learner file and answer key are separate files.

---

## 7. Learning methodology per module

`[DESIGN]` The cycle you asked for, mapped to package blueprints and rules:

| Step | What happens | Package hook |
|---|---|---|
| 1. Study material | Read the unit's lessons in order | Lesson standard above |
| 2. Understanding check | Self-check prompts in the notes, before any scored item. These are learning prompts, not a diagnostic | handoff §11.7 (retrieval first) |
| 3. Topic-wise practice | One practice set per unit, ordered foundation → standard → challenging | `qbank_tier`, D1–D5 |
| 4. Answer explanations | Answer key with explanation, wrong-option rationales, sources and lesson link | item schema `explanation`, `distractor_rationales` |
| 5. Mistake review | Tag each miss; re-read the named lesson; contrast card for confusions | `error_taxonomy`, `error_actions`, W1–W6 flags |
| 6. Revision | Spaced review of due items and the revision sheet | `spaced_repetition` (SM-2 variant, exam compression) |
| 7. Mixed practice | Sessions mixing ≥ 3 subsections, ≤ 5 consecutive items from one bullet | `interleaving` |
| 8. Full mocks | BP-PK-FULL at 60 Q / 75 min; max 2 full PK mocks a week | `mock_blueprints.json`, handoff §13 |

Mixed practice and mocks can only start once at least three subsections have taught content and approved items. The pilot provides step 1 to 5 for M09.

**Practice volume per module (DESIGN, scalable):** roughly one item per 8 core minutes in the first pass (the pilot has 51 items for 380 core minutes), at least one item per core and supporting microtopic, and up to two or three for L4–L5 microtopics. This builds toward the package's MVP bank target (about 400 items) without bulk generation.

---

## 8. Time budget (DERIVED from package DESIGN estimates)

- Full core course: 89 h of lessons. Lesson capacity: about 295 min/week (handoff §16.1). Teaching everything from zero would take about 18 weeks, which does not fit a December 2026 / January 2027 exam.
- The **recommended sequence** (section 5.2) is the default, because it puts Section ii, the highest-value block, first. Phase 1 core is 2,015 min (33.6 h, about 7 weeks of lesson capacity, including M05 and M13, which Section ii needs). Phase 2 core is 3,325 min (55.4 h).
- `[DERIVED]` P1 lessons alone total 3,100 min (51.7 h, about 10.5 weeks of lesson capacity). So even a P1-only first pass of the whole course does not fit a 3–8 week runway. This is stated plainly instead of being hidden by automatic skipping: the learner sees the sequence, the minutes and the remaining days, and decides whether to take the time-short pass. No lesson is skipped automatically.
- On the package's indicative 6-week allocation (handoff §16), Section ii gets about 24 h, which covers M09–M12 and M14 core (about 20.8 h) with room for practice; M05 and M13 then take time from the Section i and iii allocations they belong to.
- The pilot M09 is 380 core minutes ≈ 6.3 h, about 1.3 weeks of weekday lesson blocks, plus about 1 h for its 51 practice items and review. The foundations bridge adds about 60 min of reading (DESIGN estimate; its microtopics keep their package estimates in M07/M08, so the 5,340-minute total is not double-counted).

---

## 9. Pilot selection: why M09 (Generative AI and LLM fundamentals)

| Criterion | Evidence | Label |
|---|---|---|
| Syllabus relevance | Section ii has the most questions (20 Q, 33 marks). S2.A explicit microtopics average a static priority of 0.606, in the top group (S2 subsections rank first in handoff §9.3). | FACT / package |
| Educational value | S2.A.1 is the root of Section ii: 16 of the 50 bullets depend on it directly or transitively (all other S2 bullets plus S3.C.3, S4.A.4, S4.A.5, S4.B.3). Nothing in RAG, agents, MCP, AI security or GenAI testing makes sense without it. | DERIVED from D-03 |
| Prerequisite coverage | Only one external prerequisite edge (S1.C.4, with S1.C.1 behind it). v1.1 teaches it in a foundations bridge (Unit 0) mapped to the S1.C.4 and S1.C.1 microtopic IDs, instead of v1's prerequisite check that pointed to the unbuilt M08. The module is otherwise self-contained. RAG (M10) was the other strong candidate, but it needs M09, M05 and M08 first. | DERIVED |
| Source availability | No external exam precedent exists for Section ii, so content must come from primary sources. Those are plentiful and inspectable: original papers (GPT-3, nucleus sampling, BLEU, ROUGE, chain-of-thought, LLM-as-a-judge) and official vendor documentation. | ANALYSIS |
| Reusable standard | M09 exercises every element of the standard in one module: definitions, no-calculator computation (memory sizing, context budgets, top-p, BLEU/ROUGE), L4–L5 scenarios, banking framing, versioned facts, a supporting topic (chain-of-thought) and a Manager-syllabus topic handled as optional. | DESIGN |

Alternatives considered: S1.C.3 metrics (strong for computation, but Section i already has external evidence and fewer questions), and M10 RAG (high priority but not self-contained).

---

## 10. What this plan does not change

- No official bullet, microtopic ID, classification, priority tier, cognitive ceiling or time estimate is changed. `learning_priority_plan.csv` copies them verbatim and adds only DESIGN columns.
- No package file is modified except `source_register.csv`, which has new rows appended (SRC-087 onward).
- The Stage 1 diagnostic is untouched and is not used as teaching material. It is optional and never gates study.
- The 21-module architecture and module numbering are unchanged. v1.1 changes only the recommended order (section 5.2) and adds bridges (section 5.4). The canonical order (section 5.1) is unchanged.

## 11. Open points

1. Module boundaries and the canonical order are DESIGN choices. They can be adjusted without touching the taxonomy.
2. The recommended sequence does not depend on the diagnostic. The diagnostic-first package rules are superseded by `policy/revision_rules_effective.json` (SC-RR-OVERRIDE-1); the package file is not edited.
5. Bridges for later modules are planned only where the recommended sequence needs one. Today only `BR-M09` is built; M10 reuses it. Whether M10 needs more than a recap will be checked when M10 is written.
3. Practice-volume ratios are first estimates, to be tuned after you use the pilot.
4. The package's rule-based cognitive levels still need the human calibration pass noted in `research_findings.md` §4.3.
