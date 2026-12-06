# CHANGELOG: SBI DM study course

Every practice item stays `active: false`. Since the delegated review of 5 Dec 2026, items in M01–M08 and M10–M21 are `APPROVED`, except IT-13177 and IT-13200, which are `RETIRED`. M09 pilot items stay `DRAFT_FOR_REVIEW`. The academic package v1.1.1 is unchanged apart from `source_register.csv`, which is logged in `academic-handoff/CHANGELOG.md` as well.

## Delegated review of M01–M08 and M10–M21 (5 December 2026)

Virendra asked Claude to review the drafted modules and proceed if they looked good. The full report is `review/review_report_2026-12-05.md`.

| File | Change |
|---|---|
| `authoring/mXX_items_full.json` (20 modules) | 778 of 780 items set to `APPROVED`, with `reviewer`, `review_date` and `review_note`. IT-13177 (M18) and IT-13200 (M19) are `RETIRED`: they test OWASP lists named only in the Manager syllabus, against Virendra's rule. `active` stays false. |
| M12 `module.py`, notes `p2_unit2.md` | IT-10097 key changed from "label bias" to "selection bias" (approved-only training data). The Lesson 2.1 bias table and use-case line are aligned with it. |
| M20 `module.py` | IT-13258 distractor "Sanity testing" became "Usability testing". IT-13261 distractor "Smoke testing" became "Load testing". ISTQB treats smoke and sanity as synonyms. |
| M19 `module.py` | IT-13204 stem reworded so that excessive functionality is unambiguous. |
| M15 `module.py`, notes `p2_unit2.md`, `p3_unit3.md` | IT-13019 and Lesson 3.5 now cite RBI SRC-142 for maker-checker. Both WCAG `[FLAG]`s resolved (Robust wording, 5.2.1 cumulative conformance). |
| `_build_modules/items_m06.py` | IT-12015 explanation dates the Spark figures (Spark 4.3, `VERSIONED`). |
| `mXX_practice_questions.json`, `mXX_content_manifest.json`, `mXX_answer_key.md` | `review` block added, answer-key Status line updated. |
| New: `review/` | `review_report_2026-12-05.md`, `review_ledger_2026-12-05.json` (decisions) and `pre_review_authoring/` (snapshot). |
| New: `_build/apply_review.py`, `_build/validate_review.py` | Apply and check the review overlay. Run them after any rebuild and its validator. |

Validation: M06 54/54, M12 44/44, M15 51/51, M19 51/51 and M20 51/51 before the overlay; `validate_review.py` passes. No item ID, key position, microtopic, source register row or academic-handoff file changed.

## Modules M15 to M21 v1 (5 December 2026): user interaction, identity, integration, security, testing and cloud operations (S3.B, S3.C, S4)

Written by the M15–M21 thread with its own tools: `_build/modpipe_m15_21.py mXX`, `_build/validate_m15_21.py mXX` (51 checks, including D28, which scans stems and options for Manager-only frameworks, and E06, which rejects a new source whose URL is already in the register under another ID) and `_build/lencheck.py`. Module configs and notes are in `_build/modules/m15..m21/`. Each module has the six M09-style files plus `mXX_source_additions.csv`. Package classification governs: MANAGER_ADJACENT topics go in an "Optional · Manager syllabus" box, ENRICHMENT topics go in an "Optional · Beyond syllabus" box (`ENRICHMENT` badge), neither box has items, and SUPPORTING topics are lessons with items.

| Module | Items | New sources (additions file) | Validation |
|---|---|---|---|
| M15 User interaction for AI applications | 22, IT-13000..13021 | SRC-340..357 (merged) | 51/51 |
| M16 Identity and access, OAuth 2.0, SSO | 19, IT-13050..13068 | SRC-358..368 (merged) | 51/51 |
| M17 APIs and enterprise integration | 53, IT-13080..13132 | SRC-369..380, 382..391 (pending merge) | 51/51 |
| M18 Web, API and data security | 26, IT-13160..13185 | SRC-392..396, 398..409, 620, 621 (pending merge) | 51/51 |
| M19 AI security, guardrails and privacy | 24, IT-13200..13223 | SRC-622, 623, 625..628 (pending merge) | 51/51 |
| M20 Software testing and testing GenAI outputs | 61, IT-13240..13300 | SRC-629..636, 638..645 (pending merge) | 51/51 |
| M21 Cloud, containers, CI/CD and production operations | 58, IT-13310..13367 | SRC-637, 646..677 (pending merge) | 51/51 |

- All 263 items are `DRAFT_FOR_REVIEW`, `active=false`, with 5 options and a 4-option form. The key is the longest option in at most 30% of items per module, and the shortest in at most 30%.
- **Duplicate sources re-pointed.** These IDs were not used because their URLs were already in the register: SRC-381 became SRC-420 (M17), SRC-397 became SRC-431 (M18), SRC-624 became SRC-443 (M19), and SRC-637 became SRC-462 (M20). SRC-637 was then reused in M21 for the AWS shared-responsibility page. SRC-346 (M15, merged) and SRC-190 share a URL; this needs a register clean-up and does not affect items.
- **M21 classification.** S4.C.1.04 serverless is ENRICHMENT (Beyond-syllabus box). S4.C.3.05 shift-left security is MANAGER_ADJACENT (Manager box). S4.C.2.06 hypervisor types is SUPPORTING, so it is a lesson with items.
- `learning_priority_plan.csv`: M21 rows are now `MODULE_DRAFT_v1` (rebuilt with `_build/build_course_plan.py`; only the 22 M21 rows changed). No academic-handoff or M09 file changed in this thread.

## Module M14 v1 (5 December 2026): Model Context Protocol and banking applications of GenAI (S2.C.3, S2.C.4)

| File | Change |
|---|---|
| `m14_learning_notes.md` (new) | 18 lessons in 2 units. Unit 1 (S2.C.3): MCP purpose (N × M → N + M), host, client (one per server), server (local stdio vs remote Streamable HTTP), tools, resources, prompts and who controls each, JSON-RPC 2.0 data layer and transports, `tools/list` / `tools/call` / `resources/read`, and security (OAuth 2.1, audience-checked tokens, no token passthrough, least-privilege scopes, tool poisoning). Unit 2 (S2.C.4): a six-question design checklist and reference designs for the customer-service assistant, document intelligence and KYC, staff policy RAG, fraud/AML alert triage, credit decision support, complaint routing, approval-gated agentic automation and code assistants, and Indic-language support. One `ENRICHMENT` box with no items: S2.C.3.10 client primitives and spec-version differences. MCP facts follow protocol revision 2026-07-28 (`VERSIONED`); no item depends on the version changes. Final revision sheet for the module. |
| `m14_practice_questions.json`, `m14_answer_key.md`, `authoring/m14_items_full.json` (new) | 52 items IT-10257..IT-10308 in 2 sets (PS-M14-U1 27, PS-M14-U2 25), each with a 4-option form; Unit 2 items are banking scenarios up to L5. No stem or option needs a Manager-syllabus framework. All `DRAFT_FOR_REVIEW`, `active=false`. |
| `m14_content_manifest.json`, `m14_content_validation.md`, `m14_source_additions.csv` (new) | 44 of 44 checks pass; SRC-466..SRC-479 (14 sources: MCP server concepts, changelog, tools, stdio, authorization, security best practices and elicitation pages; Elastic Security Labs on tool poisoning; Anthropic MCP announcement and multilingual docs; RBI KYC Master Direction as updated 14 Aug 2025, Fair Practices Code for Lenders, RB-IOS 2026 FAQ; PIB backgrounder on BHASHINI), also appended to the register. The main thread's overflow block SRC-410..479 is now full. |
| `learning_priority_plan.csv` | M14 rows `content_status` = `MODULE_DRAFT_v1`, lesson order from `_build/modules/m14/module.py` (S2.C.3.11 security taught before the optional S2.C.3.10 box). |
| `academic-handoff/source_register.csv` | Register now has 447 entries. |

## Module M13 v1 (5 December 2026): Web and application architecture, APIs and integration basics (S3.A)

| File | Change |
|---|---|
| `m13_learning_notes.md` (new) | 27 lessons in 5 units covering S3.A.1 (client-server, thin vs thick clients, tiers, URL and DNS, SPA vs MPA, sessions and statelessness), S3.A.2 (monolith vs microservices, bounded contexts, database per service, API gateway, service discovery, saga), S3.A.3 (HTTP methods and status codes, MIME types, TLS, JSON, XML and namespaces, Protocol Buffers and Avro, safe deserialisation), S3.A.4 (sync vs async, queues and load levelling, polling vs webhooks, streaming with SSE and WebSockets, 202 asynchronous request-reply) and S3.A.5 (server-side validation, idempotency keys, retries with backoff and jitter, circuit breaker, caching including semantic caches, structured logging, SLI/SLO/error budget and health endpoints), plus a final revision sheet. Two `ENRICHMENT` boxes with no items: S3.A.2.06 serverless and event-driven, S3.A.4.05 backpressure. |
| `m13_practice_questions.json`, `m13_answer_key.md`, `authoring/m13_items_full.json` (new) | 61 items IT-10196..IT-10256 in 5 sets (PS-M13-U1..U5), each with a 4-option form; 20 banking-framed. All `DRAFT_FOR_REVIEW`, `active=false`. Provider-specific streaming facts name Anthropic. |
| `m13_content_manifest.json`, `m13_content_validation.md`, `m13_source_additions.csv` (new) | 44 of 44 checks pass; SRC-419..SRC-465 (47 sources: MDN HTTP pages, W3C XML/XSD, Protobuf, Avro, Python docs, OWASP cheat sheets, Azure architecture patterns, microservices.io, Stripe idempotency, Redis, GPTCache, Google SRE book, Node.js backpressure, Anthropic streaming, gRPC), also appended to the register. |
| `learning_priority_plan.csv` | M13 rows `content_status` = `MODULE_DRAFT_v1`, lesson order from `_build/modules/m13/module.py` (URL/DNS S3.A.1.05 taught before SPA; MIME and TLS before JSON/XML). |
| `academic-handoff/source_register.csv` | Register now has 433 entries. |

## Module M04 v1 (5 December 2026): Data preprocessing, data quality, feature preparation and EDA (S1.B.1)

- New files: `m04_learning_notes.md` (15 lessons + optional Manager-syllabus box on hypothesis testing, unit wrap-up, final revision sheet), `m04_practice_questions.json` (PS-M04-U1, learner view), `authoring/m04_items_full.json`, `m04_answer_key.md`, `m04_content_manifest.json`, `m04_content_validation.md` (43/43), `m04_source_additions.csv` (SRC-266..269 and overflow SRC-480..504, pending merge).
- 29 draft items IT-11107..IT-11135, all DRAFT_FOR_REVIEW, active=false; 5 PATTERN_FROM_EXTERNAL. All worked numbers were rerun.
- Teaching order differs from ID order (statistics and probability first); IDs unchanged. `_build/modpipe_m01_04.py` and `validate_module_m01_04.py` now accept a list of source ranges.
- `learning_priority_plan.csv` rebuilt: M04 lessons now MODULE_DRAFT_v1. No academic-handoff or M09 file changed.

## Module M03 v1 (5 December 2026): Version control and source-code management with Git (S1.A.4)

- New files: `m03_learning_notes.md` (10 lessons, unit wrap-up, final revision sheet), `m03_practice_questions.json` (PS-M03-U1, learner view), `authoring/m03_items_full.json`, `m03_answer_key.md`, `m03_content_manifest.json`, `m03_content_validation.md` (43/43), `m03_source_additions.csv` (SRC-245..SRC-265, pending merge).
- 20 draft items IT-11087..IT-11106, all DRAFT_FOR_REVIEW, active=false, all ORIGINAL. Git behaviour checked in a scratch repository.
- `learning_priority_plan.csv` rebuilt: M03 lessons now MODULE_DRAFT_v1. No academic-handoff or M09 file changed.

## Modules M06, M07, M08 v1 (5 December 2026): data processing, machine-learning core, neural networks and representations

| Module | Files (new) | Items | Sources | Validation |
|---|---|---|---|---|
| M06 (S1.B.4, batch and real-time processing) | `m06_learning_notes.md`, `m06_practice_questions.json`, `m06_answer_key.md`, `authoring/m06_items_full.json`, `m06_content_manifest.json`, `m06_content_validation.md`, `m06_source_additions.csv` | 18 (IT-12000..IT-12017), PS-M06-U1 | SRC-270..283 (merged) | 54/54 |
| M07 (S1.C.1-S1.C.3, learning types, validation, metrics) | same pattern, `m07_*` | 75 (IT-12100..IT-12174), PS-M07-U1..U3; 4 PATTERN_FROM_EXTERNAL | SRC-284..311 (merged) | 54/54 |
| M08 (S1.C.4, neural networks, transformers, tokenisation, embeddings) | same pattern, `m08_*` | 31 (IT-12200..IT-12230), PS-M08-U1; 3 PATTERN_FROM_EXTERNAL | SRC-312..323 (pending merge) | 54/54 |

- All items `DRAFT_FOR_REVIEW`, `active: false`. Manager-adjacent topics (S1.C.1.02 reinforcement learning, S1.C.4.11 LoRA/QLoRA/RLHF/quantization) are optional boxes with no items; S1.B.4.09 is an optional Beyond-syllabus box with an `ENRICHMENT` badge (the local app parser may need to accept this badge).
- M07 lessons 1.1 and 1.3 and M08 lessons 1.1-1.3 and 1.6-1.10 name their M09 bridge section (BR-M09 0.1-0.9) and are consistent with it.
- Tools: `_build_modules/build_module.py`, `validate_module.py` (groups C, D, E, F; F05d checks that register changes are append-only), `items_mXX.py`, `sources_mXX.py`. No `module.py`, so the course plan uses ID order for M06-M08 lessons.
- No academic-handoff or M09 file was written by this work.

## Module M02 v1 (5 December 2026): Python fundamentals and libraries for data handling and AI/ML (S1.A.3)

- New files: `m02_learning_notes.md` (11 lessons + optional asyncio ENRICHMENT box, unit wrap-up, final revision sheet), `m02_practice_questions.json` (PS-M02-U1, learner view), `authoring/m02_items_full.json`, `m02_answer_key.md`, `m02_content_manifest.json`, `m02_content_validation.md` (43/43), `m02_source_additions.csv` (SRC-217..SRC-244, pending merge).
- 24 draft items IT-11063..IT-11086, all DRAFT_FOR_REVIEW, active=false; 2 PATTERN_FROM_EXTERNAL (GATE2025-Q023, GATE2025-Q047). Every code output in notes and items was run.
- `learning_priority_plan.csv` rebuilt: M02 lessons now MODULE_DRAFT_v1. No academic-handoff or M09 file changed.

## Module M10 v1 (5 December 2026): Retrieval-Augmented Generation (RAG)

| File | Change |
|---|---|
| `m10_learning_notes.md` (new) | 17 lessons covering S2.B.1 (why RAG; RAG vs fine-tuning vs long context; the nine-step flow; indexing vs query phase; naive, advanced, modular and agentic RAG), S2.B.2 (ingestion and OCR, chunking strategies and size/overlap trade-offs, embedding rules, cosine/dot/L2, exact vs ANN, dense vs BM25, hybrid search with RRF, metadata filters, MMR, bi-encoder vs cross-encoder reranking, query rewriting/expansion/HyDE, precision@k, recall@k, MRR, nDCG) and S2.B.3 (groundedness, faithfulness with claim-level checks, answer vs context relevance/precision/recall, citations, knowledge freshness). Plus 2 optional Beyond-syllabus boxes (S2.B.1.05 GraphRAG, S2.B.3.06 RAG evaluation frameworks), no questions. Recaps of M09 and M05 ideas in place; no new bridge. |
| `m10_practice_questions.json`, `m10_answer_key.md`, `authoring/m10_items_full.json` (new) | 48 items IT-10148..IT-10195 in 3 sets (PS-M10-U1 11, PS-M10-U2 23, PS-M10-U3 14), each with a 4-option form. No stem or option needs a library name or formula (Ragas only in explanations). All `DRAFT_FOR_REVIEW`, `active=false`. |
| `m10_content_manifest.json`, `m10_content_validation.md`, `m10_source_additions.csv` (new) | Manifest with line ranges; 44 of 44 checks pass; SRC-188..SRC-199 and SRC-410..SRC-418 (21 sources; first use of the main thread's overflow block), also appended to the register. |
| `learning_priority_plan.csv` | M10 rows `content_status` = `MODULE_DRAFT_v1`, lesson order from `_build/modules/m10/module.py` (citation S2.B.3.05 taught before freshness S2.B.3.04). |
| `academic-handoff/source_register.csv` | Also merged M08 (SRC-312..323) and M03 (SRC-245..265). Register now has 357 entries. |

## Module M05 v1 (5 December 2026): Relational databases, SQL, NoSQL and vector databases

| File | Change |
|---|---|
| `m05_learning_notes.md` (new) | 26 lessons covering S1.B.2 (relational model, keys, integrity constraints, ACID, transactions and isolation, indexes, normalization 1NF to BCNF, joins) and S1.B.3 (SQL DDL/DML/DCL/TCL, SELECT with WHERE/GROUP BY/HAVING/ORDER BY, subqueries and EXISTS, NULL logic, views, NoSQL families, CAP and eventual consistency, embeddings and vector databases, ANN indexes, similarity search). Plus 1 optional Beyond-syllabus box (S1.B.2.11, P4) and 1 optional Manager-syllabus box (S1.B.3.09), neither with questions. M09 format; worked examples are original. |
| `m05_practice_questions.json`, `m05_answer_key.md`, `authoring/m05_items_full.json` (new) | 45 items IT-10103..IT-10147 in 2 sets (PS-M05-U1 for S1.B.2, PS-M05-U2 for S1.B.3), each with a 4-option form. All `DRAFT_FOR_REVIEW`, `active=false`. Oracle-specific behaviour (implicit commit around DDL) names Oracle. |
| `m05_content_manifest.json`, `m05_content_validation.md`, `m05_source_additions.csv` (new) | Manifest with line ranges; 44 of 44 checks pass; SRC-161..SRC-187 (27 sources), also appended to the register. |
| `learning_priority_plan.csv` | M05 rows `content_status` = `MODULE_DRAFT_v1`, lesson order from `_build/modules/m05/module.py`. |
| `academic-handoff/source_register.csv` | Also merged M06 (SRC-270..283), M01 (SRC-200..216), M07 (SRC-284..311), M02 (SRC-217..244) and M16 (SRC-358..368) additions with `_build/merge_additions.py`. Register now has 303 entries. |

## Module M01 v1 (5 December 2026): Programming fundamentals: constructs, OOP and data structures

| File | Change |
|---|---|
| `m01_learning_notes.md` (new) | 34 lessons + 2 optional Beyond-syllabus boxes covering S1.A.1 (paradigms, compiled vs interpreted, data types, mutability, typing, operators, precedence, short-circuit, control flow, loop tracing, functions, LEGB scope and closures, mutable defaults, recursion, lambda/map/filter/reduce/comprehensions, exceptions) and S1.A.2 (classes and objects, the four pillars, dunder methods, composition vs inheritance, Big-O, arrays/lists, linked lists, stacks, queues, hash tables, sets, trees, heaps, graphs, search, sorting). M09 format; every code output was run in CPython 3.13. Big-O (supporting) is taught as Lesson 2.8, before the data-structure lessons. |
| `m01_practice_questions.json`, `m01_answer_key.md`, `authoring/m01_items_full.json` (new) | 63 items IT-11000..IT-11062 in 2 sets (PS-M01-U1 30 items, PS-M01-U2 33 items), each with a 4-option form. 15 items are PATTERN_FROM_EXTERNAL (format only, content original). All `DRAFT_FOR_REVIEW`, `active=false`. |
| `m01_content_manifest.json`, `m01_content_validation.md` (new) | Manifest with line ranges; 43 of 43 checks pass with `_build/validate_module_m01_04.py`. |
| `m01_source_additions.csv` (new) | SRC-200..SRC-216 (17 sources: Python documentation pages and the NIST Dictionary of Algorithms and Data Structures). **Not appended to the register**; pending merge by the main course thread. |
| `learning_priority_plan.csv` | Rebuilt with `_build/build_course_plan.py`: M01 rows `content_status` = `MODULE_DRAFT_v1`, lesson order from `_build/modules/m01/module.py` (Big-O moved before the data-structure lessons; IDs and classifications unchanged). |
| `_build/modpipe_m01_04.py`, `_build/validate_module_m01_04.py`, `_build/write_module_report_m01_04.py` (new) | Copies of the shared tools for M01–M04: two-digit lesson numbers, PATTERN_FROM_EXTERNAL items, pending additions files read for source checks, no register writes. |

## Module M12 v1 (5 December 2026): Responsible AI, bias, privacy and safe use

| File | Change |
|---|---|
| `m12_learning_notes.md` (new) | 10 lessons plus 1 optional Manager-syllabus box, covering S2.D.1 (fairness, transparency, explainability, privacy with DPDP Act awareness, safety, human oversight; RBI FREE-AI in the optional box with no questions, because it is not in any DM bullet and is named in the Manager syllabus) and S2.D.2 (bias sources and mitigation, toxicity, sensitive-information leakage, appropriate use). M09 format. |
| `m12_practice_questions.json`, `m12_answer_key.md`, `authoring/m12_items_full.json` (new) | 26 items IT-10077..IT-10102 in 2 sets (PS-M12-U1, PS-M12-U2); no stem requires recall of a framework named only in the Manager syllabus (NIST AI RMF, EU AI Act, DPDP Act, FREE-AI, OWASP Top 10, SHAP/LIME), each with a 4-option form. All `DRAFT_FOR_REVIEW`, `active=false`. |
| `m12_content_manifest.json`, `m12_content_validation.md`, `m12_source_additions.csv` (new) | Manifest with line ranges; 44 of 44 checks pass (new D05b); SRC-143..SRC-160 (18 sources), also appended to the register. |
| `learning_priority_plan.csv` | M12 rows `content_status` = `MODULE_DRAFT_v1` (lesson order = ID order). |
| `academic-handoff/source_register.csv` | Also merged M15's additions (SRC-340..357) from the M15–M21 thread with `_build/merge_additions.py` (append-only, range and duplicate checks). |
| `_build/modpipe.py`, `_build/validate_module.py` | Accept the "Optional · Beyond syllabus" box for P4 ENRICHMENT topics (used from M17) and two-digit lesson numbers. |

## Module M11 v1 (5 December 2026): AI agents, tool calling and human-in-the-loop

| File | Change |
|---|---|
| `m11_learning_notes.md` (new) | 9 lessons + 1 optional Manager-syllabus box covering S2.C.1 (agent concepts, tool calling, tool-call errors, planning, memory) and S2.C.2 (approval gates, HITL vs HOTL vs HOOTL, task completion, guardrails). Same format as M09: lesson IDs, classification badges, evidence labels, worked examples, banking applications, revision sheet. |
| `m11_practice_questions.json`, `m11_answer_key.md`, `authoring/m11_items_full.json` (new) | 25 items IT-10052..IT-10076 in 2 practice sets (PS-M11-U1, PS-M11-U2), each with a 4-option form. All `DRAFT_FOR_REVIEW`, `active=false`. |
| `m11_content_manifest.json` (new) | Microtopic → lesson (start/end lines) → items → sources. Paths relative to the study-course folder. |
| `m11_content_validation.md` (new) | 43 of 43 checks pass (`_build/validate_module.py`). |
| `m11_source_additions.csv` (new) | SRC-129..SRC-142 (14 sources), also appended to the register. |
| `learning_priority_plan.csv` | M11 rows: lesson order follows the notes (DESIGN, pedagogical) and `content_status` = `MODULE_DRAFT_v1`. No other row changed. `build_course_plan.py` now reads a module's lesson order from `_build/modules/<m>/module.py` and marks a module drafted once its manifest exists. |
| `_build/modpipe.py`, `_build/validate_module.py`, `_build/write_module_report.py` (new) | Shared pipeline, validator and report writer for M11 onward. |

## M09 housekeeping (5 December 2026)

| File | Change |
|---|---|
| `pilot_content_manifest.json` | `files` paths corrected: `authoring/pilot_items_full.json` (was `_build/...`) and `../academic/source/source_register.csv` (was `../academic-handoff/...`), plus a `path_basis` field. Section headings are no longer cut at 160 characters. |
| `authoring/pilot_items_full.json` (new copy) | Written by `build_pilot_items.py`; byte-identical to `_build/pilot_items_full.json`. |
| `pilot_practice_questions.json`, `pilot_answer_key.md` | Only the pointer to the author records / register changed. No item, key or explanation changed. |
| `_build/validate_pilot.py` | B03 and E02 made multi-module safe (M09 owns SRC-087..128; later IDs must fall in a reserved range). Still 68 of 68. Addendum added to `pilot_content_validation.md`. |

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
