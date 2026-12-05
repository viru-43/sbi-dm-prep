# SBI Deputy Manager (Data Scientist): Academic Handoff

**Document:** SBI_DEPUTY_MANAGER_DATA_SCIENCE_ACADEMIC_HANDOFF.md
**Version:** 1.1.1 (4 December 2026). A targeted correction of v1.1, which Virendra approved as the academic foundation. All corrections are listed in `CHANGELOG.md`.
**Purpose:** The academic source of truth for the engineering team building the exam-preparation platform. Read this document instead of earlier conversations.
**Scope:** Deputy Manager (Data Scientist), MMGS-II, SBI Advertisement **CRPD/SCO/2026-27/31** dated 20.11.2026 (official URL in SRC-001). The Manager and Chief Manager posts are out of scope. Manager content appears only where it is labelled `MANAGER_ADJACENT`.
**Status:** v1.1 approved by Virendra subject to the v1.1.1 corrections included here. The first diagnostic dataset (`diagnostic/`) is delivered for quality review. Bulk item generation waits for that review.

## 0. How to use this package

| File | What it is | Authority |
|---|---|---|
| `SBI_DEPUTY_MANAGER_DATA_SCIENCE_ACADEMIC_HANDOFF.md` | This document: requirements and rationale | Normative |
| `official_syllabus.json` | The 50 official DM bullets, verbatim, with section metadata, per-bullet explicit/implied counts and the prerequisite graph. The Manager syllabus sits in a separate, labelled block. | Official (SRC-001) |
| `microtopics.csv` | 391 micro-topics, each linked to one official bullet. Carries classification and its basis, per-topic cognitive levels, learning minutes, external evidence (record IDs and source IDs), priority components and tier. | Official bullets plus analyst decomposition |
| `exam_pattern.json` | Verified pattern, selection rules, labelled assumptions, format status (4 or 5 options, provisional) and unresolved questions | Official, with labelled assumptions |
| `research_findings.md` | Profiles of comparable exams, the A/B/C similarity split, and the comparative difficulty benchmark | Evidence |
| `external_question_analysis.csv` | 481 records (478 actual exam questions plus 3 official sample questions): GATE DA 2024/25/26, NIELIT 2024, ICERT 2023, STQC 2021, ISRO 2023, plus 3 official samples. Each record is mapped to an SBI micro-topic, with format, transfer class and question-bank tier. | Evidence |
| `source_register.csv` | 82 sources (40 added in v1.1.1 as item references), each with link, year, provenance, access status and what it was used for | Traceability |
| `mock_blueprints.json` | Mock blueprints, the item JSON schema (4 or 5 options), configurable mixes, tier sourcing and bank targets | Design spec |
| `revision_rules.json` | Mastery model, spaced repetition, dynamic priority, phases and a 15.5 h/week time budget | Design spec |
| `CHANGELOG.md` | Every significant change from v1.0 | Change control |
| `diagnostic/diagnostic_stage1_v1.json` (+ `_review.md`) | 50 Stage 1 diagnostic items in the approved item schema, with explanations and source references. Draft for quality review. | Draft content |

**Evidence labels.** These are used everywhere, and the platform UI must preserve them.

| Label | Meaning |
|---|---|
| **FACT-OFFICIAL** | Stated in an official document accessed in this research. Cite the SRC ID. |
| **FACT-DERIVED** | Arithmetic on official facts only |
| **ANALYSIS** | Counted from the coded external records; reproducible from `external_question_analysis.csv` |
| **ASSUMPTION** | A planning prior with no SBI basis, for example even spread within a section |
| **DESIGN (D-xx)** | A platform choice; configurable |
| **HYPOTHESIS (H-xx)** | An inference about the real exam; testable; never shown to the learner as fact |
| **SECONDARY** | From coaching or news sources; not verified |

---

## 1. Examination overview and verified official pattern

All items in this section are **FACT-OFFICIAL** (SRC-001) unless marked otherwise. Page numbers refer to the 20-page notification.

### 1.1 Post and eligibility

| Item | Official value | Page |
|---|---|---|
| Post | Deputy Manager (Data Scientist), MMGS-II, Regular | 3 |
| Vacancies | **4 in total**: Regular UR 2; Backlog SC 1, OBC 1; PwBD (VI) 1, horizontal | 3 |
| Age | 24–32 years as on 31.10.2026, with relaxation per GoI rules | 3 |
| Qualification | B.E./B.Tech/M.Tech (CS/IT/Electronics/EEE/ECE/Data Science/AI & ML or equivalent), M.Sc Data Science, M.Sc (Statistics/CS), MA (Statistics), M.Stat or MCA; minimum 60% in both Graduation and Post Graduation | 6 |
| Experience | 3 years overall after the basic qualification, of which at least 2 years full-time in Analytics/AI/ML/GenAI; at least 1 year full-time developing AI/ML/DL/GenAI models | 6 |
| Preferred certifications | Flutter / Angular / React or equivalent, OR MuleSoft or equivalent | 6 |
| Job profile tracks | **Front end** OR **Integration (EIS/MuleSoft)** | 8–9 |
| Pay | Basic 64820-2340/1-67160-2680/10-93960 | 9 |
| Registration | 20.11.2026 to 10.12.2026 | 1 |
| Online test | Tentatively December 2026 / January 2027 | 10 |

### 1.2 Online written test

| Paper | Test | Questions | Marks | Time | Counts for merit? |
|---|---|---|---|---|---|
| General Aptitude | Test of Reasoning | 15 | 15 | 45 min for all three tests | No, qualifying only |
| | Quantitative Aptitude | 15 | 15 | | No, qualifying only |
| | English Language | 20 | 20 | | No, qualifying only |
| **Professional Knowledge** | AI/ML domain knowledge | **60** | **100** | **75 min** | **Yes** |

- **No negative marking** for wrong answers (p.10).
- **Calculators are not permitted** in the exam premises (p.14).
- Qualifying marks for GA are decided by the Bank, and may be waived.
- To be shortlisted for interview, a candidate must score at or above the PK cut-off and meet the GA qualifying marks. Shortlisting is category-wise, in descending merit order.
- The Bank may dispense with the written test and select by shortlisting and interview only (p.10).

### 1.3 Professional Knowledge: Deputy Manager pattern (p.11, "tentative")

| Sl | Section (official name) | Questions | Marks | Marks/question (FACT-DERIVED) | Official bullets | Even-spread questions per bullet (ASSUMPTION, not a weightage) |
|---|---|---|---|---|---|---|
| i | Programming, Data Science & Machine Learning Fundamentals | 15 | 25 | 1.667 | 12 | 1.25 |
| ii | Generative AI, RAG & Agentic AI Fundamentals | 20 | 33 | 1.650 | 13 | 1.54 |
| iii | Application Development, APIs & Integration Basics | 15 | 25 | 1.667 | 13 | 1.15 |
| iv | Security, Testing, Cloud & Deployment Basics | 10 | 17 | 1.700 | 12 | 0.83 |
| | **Total** | **60** | **100** | | **50** | |

### 1.4 Final selection

- Interview: 100 marks; the Bank sets the qualifying marks.
- **Final merit = Written 70% : Interview 30%**, after normalisation (p.10).
- Ties at the cut-off are broken by age, with the older candidate ranked higher.
- **Unresolved (U-02):** the same section also says the merit list is "based on scores obtained in interview only". Model 70:30, and show the conflict in the "about the exam" view.

### 1.5 Derived pacing facts (FACT-DERIVED)

- PK: 75 seconds per question on average. GA: 54 seconds per question.
- With no negative marking, the optimal number of questions to attempt is **all 60**.
- Per-question marks are almost equal across sections (1.65 to 1.70), so section importance comes from **question count**, not per-question value. SBI publishes nothing below section level; any per-bullet figure is an ASSUMPTION.

### 1.6 Unresolved points (tracked in `exam_pattern.json` → `unresolved`)

U-01 fractional marks; U-02 conflicting merit wording; U-03 number of options (schema supports 4 or 5; default 5 provisional, H-01); U-04 navigation within PK; U-05 paper order and locking; U-06 cut-offs unpublished; U-07 exact exam date; U-08 medium of the paper; U-09 written test may be dropped. **Action:** when SBI publishes the "Acquaint Yourself" booklet with the call letter (SRC-002), re-verify U-03, U-04, U-05 and U-08 and update `exam_pattern.json`.

### 1.7 Timeline implication (FACT-DERIVED from today's date, 4 Dec 2026)

Registration closes on 10 Dec 2026, and the test is tentatively in December 2026 or January 2027, so the realistic preparation window is **about 3 to 8 weeks**. The platform must start in **short-runway mode** (`revision_rules.json` → `short_runway_mode`).

---

## 2. Complete official Deputy Manager Professional Knowledge syllabus

**FACT-OFFICIAL.** The text below is verbatim from pages 12–13 of SRC-001, section "(B) DEPUTY MANAGER (DATA SCIENTIST)". Bullet IDs are platform identifiers. Verification: the text was extracted with `pdftotext -layout`, all **50 bullets** were checked against the PDF, and SBI's own spellings are retained.

Official caveat, verbatim: *"Syllabus mentioned below is only indicative and not exhaustive. Syllabus prescribed is for candidates' reference purpose only. Online Examination may contain questions beyond the purview of the syllabus as deemed fit."*

### Section i. Programming, Data Science & Machine Learning Fundamentals (S1): 15 questions, 25 marks

**S1.A Programming Fundamentals**

- `S1.A.1` Programming concepts, data types, operators, control structures, functions and exception handling
- `S1.A.2` Object-Oriented Programming concepts and basic data structures
- `S1.A.3` Python fundamentals and commonly used libraries for data handling and AI/ML
- `S1.A.4` Version control and source-code management using Git

**S1.B Data and Database Basics**

- `S1.B.1` Data preprocessing, data quality, feature preparation and exploratory data analysis
- `S1.B.2` Relational databases, ACID properties, keys, indexes, normalization and joins
- `S1.B.3` SQL basics; NoSQL and vector-database concepts
- `S1.B.4` Batch and real-time data-processing concepts

**S1.C Machine Learning and Deep Learning**

- `S1.C.1` Supervised and unsupervised learning; regression, classification and clustering
- `S1.C.2` Training, validation and testing; cross-validation, overfitting and regularization
- `S1.C.3` Common evaluation metrics: accuracy, precision, recall, F1 score, ROC-AUC and RMSE
- `S1.C.4` Neural networks, deep learning, transformers, tokenisation and embeddings - overview

### Section ii. Generative AI, RAG & Agentic AI Fundamentals (S2): 20 questions, 33 marks

**S2.A Generative AI and Large Language Models**

- `S2.A.1` Large Language Model concepts, prompts, context windows, parameters and model responses
- `S2.A.2` Prompt-engineering basics: zero-shot, few-shot and structured output
- `S2.A.3` Hallucination, non-determinism, limitations and model-evaluation fundamentals
- `S2.A.4` Open-source and proprietary models; small language models - overview

**S2.B Retrieval-Augmented Generation**

- `S2.B.1` RAG architecture and flow
- `S2.B.2` Document ingestion, chunking, embeddings, vector search, retrieval and reranking
- `S2.B.3` Groundedness, relevance, faithfulness and knowledge freshness - basic concepts

**S2.C Agentic AI**

- `S2.C.1` AI-agent concepts, planning, memory and tool/function calling
- `S2.C.2` Human-in-the-loop, task completion and guardrails
- `S2.C.3` Model Context Protocol overview: hosts, clients, servers, tools and resources
- `S2.C.4` Indicative banking applications of GenAI, RAG and agentic AI

**S2.D Responsible AI**

- `S2.D.1` Fairness, transparency, explainability, privacy, safety and human oversight
- `S2.D.2` Bias, toxicity, sensitive-information leakage and appropriate use of AI

### Section iii. Application Development, APIs & Integration Basics (S3): 15 questions, 25 marks

**S3.A Application Development Fundamentals**

- `S3.A.1` Client-server architecture and web-application concepts
- `S3.A.2` Monolithic, layered and microservices architectures
- `S3.A.3` HTTP/HTTPS, JSON, XML and data-serialization concepts
- `S3.A.4` Synchronous, asynchronous and streaming communication
- `S3.A.5` Input validation, error handling, logging, caching and application monitoring

**S3.B API and Integration Fundamentals**

- `S3.B.1` REST and SOAP concepts; methods, status codes and request/response formats
- `S3.B.2` API design, documentation, versioning, authentication, rate limiting and lifecycle management
- `S3.B.3` Enterprise integration, API gateways, service-oriented architecture and message queues
- `S3.B.4` Data transformation, validation, routing, orchestration and event-driven integration
- `S3.B.5` Integration of enterprise applications and AI/ML services through APIs

**S3.C User Interaction Fundamentals**

- `S3.C.1` Basic user-interface and user-experience concepts
- `S3.C.2` Responsive design, accessibility and secure handling of user inputs
- `S3.C.3` Presentation of AI-generated responses, citations, alerts and human-approval steps

### Section iv. Security, Testing, Cloud & Deployment Basics (S4): 10 questions, 17 marks

**S4.A Security Fundamentals**

- `S4.A.1` Authentication and authorisation; IAM, OAuth 2.0, tokens and Single Sign-On
- `S4.A.2` Encryption, hashing, certificates, secrets management and secure data handling
- `S4.A.3` Common web and API risks: injection, Cross-Site Scripting, Cross-Site Request Forgery and insecure access control
- `S4.A.4` AI-security basics: prompt injection, data leakage, insecure tool use and excessive agency
- `S4.A.5` Guardrails, least privilege, audit logging and privacy controls

**S4.B Software and AI Testing**

- `S4.B.1` Software-testing lifecycle; unit, functional, integration, API, regression and User Acceptance Testing
- `S4.B.2` Test cases, test data, defect lifecycle and basic performance testing
- `S4.B.3` Testing AI/ML and GenAI outputs for quality, relevance, groundedness, safety and non-determinism

**S4.C Cloud and Deployment**

- `S4.C.1` Cloud-computing characteristics; public, private and hybrid cloud; IaaS, PaaS and SaaS
- `S4.C.2` Virtual machines, containers and Kubernetes basics
- `S4.C.3` Continuous Integration and Continuous Delivery/Deployment concepts
- `S4.C.4` Availability, scalability, observability, backup, recovery and production-support fundamentals


### 2.1 Do not confuse with the Manager syllabus

The same notification carries a **different** Manager (Data Scientist) syllabus: 6 sections; 10/12/12/9/7/10 questions; 17/20/20/15/11/17 marks. It is kept in `official_syllabus.json` → `manager_syllabus_for_reference_only`, and must never drive the DM mock blueprint. The key differences:

| Theme | Deputy Manager | Manager |
|---|---|---|
| Application development, APIs, integration, UI/UX | **Full section (15 Q / 25 marks)**: SOAP, XML, API design, versioning, rate limiting, gateways, SOA, queues, event-driven, UI/UX, accessibility, AI-response presentation | Only HTTP, REST, JSON, Git, monolith vs microservices |
| MLOps / LLMOps / DevSecOps | CI/CD, containers and Kubernetes basics only | Full section (12 Q / 20 marks) |
| AI governance | Responsible AI principles (fairness … appropriate use) | Named frameworks: NIST AI RMF, EU AI Act, ISO 42001, DPDP, RBI FREE-AI; model risk |
| AI security | Prompt injection, data leakage, insecure tool use, excessive agency | Adversarial attacks, poisoning, model theft/inversion, jailbreaking, OWASP LLM Top 10, red teaming |
| Model training detail | Overview only | LoRA/QLoRA, RLHF, quantization, CNN/RNN/LSTM, PyTorch/TensorFlow |
| Agents | Concepts, HITL, task completion, guardrails, **MCP hosts/clients/servers/tools/resources** | Multi-agent systems, MCP, LangChain/LangGraph/LlamaIndex |
| Infrastructure | Cloud, VMs, containers, K8s, CI/CD, availability/backup/observability | Adds OS (processes, deadlock, scheduling), OSI/TCP-IP networking, firewalls/VPN, hypervisor types |
| Statistics | EDA, data quality, preprocessing | Probability, hypothesis testing |

---

## 3. Topic and micro-topic hierarchy

The hierarchy is **Section (4) → Subsection (13) → Official bullet (50) → Micro-topic (391)**. It is held in `microtopics.csv`; every micro-topic carries its parent official bullet text.

**Coverage guarantee (validated):** every one of the 50 official bullets has at least one `OFFICIAL_EXPLICIT` micro-topic, and every named term in each bullet is represented by an explicit micro-topic. There are no duplicate IDs.

| Bullet | Official bullet (short) | Explicit | Implied | Supporting | Enrichment | Mgr-adjacent | Total |
|---|---|---|---|---|---|---|---|
| S1.A.1 | Programming concepts, data types, operators, control structures, fu... | 6 | 9 | 0 | 1 | 0 | 16 |
| S1.A.2 | Object-Oriented Programming concepts and basic data structures | 2 | 14 | 3 | 1 | 0 | 20 |
| S1.A.3 | Python fundamentals and commonly used libraries for data handling a... | 1 | 10 | 0 | 1 | 0 | 12 |
| S1.A.4 | Version control and source-code management using Git | 2 | 7 | 1 | 0 | 0 | 10 |
| S1.B.1 | Data preprocessing, data quality, feature preparation and explorato... | 4 | 9 | 2 | 0 | 1 | 16 |
| S1.B.2 | Relational databases, ACID properties, keys, indexes, normalization... | 6 | 3 | 1 | 1 | 0 | 11 |
| S1.B.3 | SQL basics; NoSQL and vector-database concepts | 3 | 12 | 1 | 0 | 1 | 17 |
| S1.B.4 | Batch and real-time data-processing concepts | 2 | 6 | 0 | 1 | 0 | 9 |
| S1.C.1 | Supervised and unsupervised learning; regression, classification an... | 4 | 6 | 1 | 0 | 1 | 12 |
| S1.C.2 | Training, validation and testing; cross-validation, overfitting and... | 4 | 4 | 0 | 0 | 0 | 8 |
| S1.C.3 | Common evaluation metrics: accuracy, precision, recall, F1 score, R... | 6 | 3 | 1 | 0 | 0 | 10 |
| S1.C.4 | Neural networks, deep learning, transformers, tokenisation and embe... | 5 | 5 | 0 | 0 | 1 | 11 |
| S2.A.1 | Large Language Model concepts, prompts, context windows, parameters... | 6 | 2 | 0 | 0 | 1 | 9 |
| S2.A.2 | Prompt-engineering basics: zero-shot, few-shot and structured output | 3 | 3 | 1 | 0 | 0 | 7 |
| S2.A.3 | Hallucination, non-determinism, limitations and model-evaluation fu... | 4 | 3 | 0 | 0 | 0 | 7 |
| S2.A.4 | Open-source and proprietary models; small language models - overview | 3 | 3 | 0 | 0 | 0 | 6 |
| S2.B.1 | RAG architecture and flow | 2 | 2 | 0 | 1 | 0 | 5 |
| S2.B.2 | Document ingestion, chunking, embeddings, vector search, retrieval ... | 6 | 1 | 1 | 0 | 0 | 8 |
| S2.B.3 | Groundedness, relevance, faithfulness and knowledge freshness - bas... | 4 | 1 | 0 | 1 | 0 | 6 |
| S2.C.1 | AI-agent concepts, planning, memory and tool/function calling | 4 | 1 | 0 | 0 | 1 | 6 |
| S2.C.2 | Human-in-the-loop, task completion and guardrails | 3 | 1 | 0 | 0 | 0 | 4 |
| S2.C.3 | Model Context Protocol overview: hosts, clients, servers, tools and... | 6 | 3 | 1 | 1 | 0 | 11 |
| S2.C.4 | Indicative banking applications of GenAI, RAG and agentic AI | 1 | 7 | 0 | 0 | 0 | 8 |
| S2.D.1 | Fairness, transparency, explainability, privacy, safety and human o... | 6 | 0 | 1 | 0 | 0 | 7 |
| S2.D.2 | Bias, toxicity, sensitive-information leakage and appropriate use o... | 4 | 0 | 0 | 0 | 0 | 4 |
| S3.A.1 | Client-server architecture and web-application concepts | 2 | 2 | 1 | 0 | 0 | 5 |
| S3.A.2 | Monolithic, layered and microservices architectures | 3 | 2 | 0 | 1 | 0 | 6 |
| S3.A.3 | HTTP/HTTPS, JSON, XML and data-serialization concepts | 5 | 2 | 0 | 0 | 0 | 7 |
| S3.A.4 | Synchronous, asynchronous and streaming communication | 3 | 1 | 0 | 1 | 0 | 5 |
| S3.A.5 | Input validation, error handling, logging, caching and application ... | 5 | 1 | 0 | 0 | 0 | 6 |
| S3.B.1 | REST and SOAP concepts; methods, status codes and request/response ... | 5 | 1 | 0 | 1 | 0 | 7 |
| S3.B.2 | API design, documentation, versioning, authentication, rate limitin... | 6 | 0 | 0 | 0 | 0 | 6 |
| S3.B.3 | Enterprise integration, API gateways, service-oriented architecture... | 4 | 3 | 0 | 0 | 0 | 7 |
| S3.B.4 | Data transformation, validation, routing, orchestration and event-d... | 5 | 1 | 0 | 1 | 0 | 7 |
| S3.B.5 | Integration of enterprise applications and AI/ML services through A... | 2 | 3 | 0 | 0 | 0 | 5 |
| S3.C.1 | Basic user-interface and user-experience concepts | 1 | 3 | 1 | 0 | 0 | 5 |
| S3.C.2 | Responsive design, accessibility and secure handling of user inputs | 3 | 1 | 0 | 0 | 0 | 4 |
| S3.C.3 | Presentation of AI-generated responses, citations, alerts and human... | 4 | 1 | 0 | 0 | 0 | 5 |
| S4.A.1 | Authentication and authorisation; IAM, OAuth 2.0, tokens and Single... | 5 | 3 | 0 | 0 | 0 | 8 |
| S4.A.2 | Encryption, hashing, certificates, secrets management and secure da... | 5 | 0 | 1 | 0 | 0 | 6 |
| S4.A.3 | Common web and API risks: injection, Cross-Site Scripting, Cross-Si... | 4 | 0 | 1 | 1 | 0 | 6 |
| S4.A.4 | AI-security basics: prompt injection, data leakage, insecure tool u... | 4 | 0 | 1 | 0 | 1 | 6 |
| S4.A.5 | Guardrails, least privilege, audit logging and privacy controls | 4 | 0 | 0 | 0 | 0 | 4 |
| S4.B.1 | Software-testing lifecycle; unit, functional, integration, API, reg... | 7 | 2 | 2 | 0 | 0 | 11 |
| S4.B.2 | Test cases, test data, defect lifecycle and basic performance testing | 4 | 2 | 0 | 0 | 0 | 6 |
| S4.B.3 | Testing AI/ML and GenAI outputs for quality, relevance, groundednes... | 5 | 2 | 0 | 0 | 0 | 7 |
| S4.C.1 | Cloud-computing characteristics; public, private and hybrid cloud; ... | 3 | 1 | 0 | 1 | 0 | 5 |
| S4.C.2 | Virtual machines, containers and Kubernetes basics | 3 | 2 | 1 | 0 | 0 | 6 |
| S4.C.3 | Continuous Integration and Continuous Delivery/Deployment concepts | 2 | 2 | 0 | 0 | 1 | 5 |
| S4.C.4 | Availability, scalability, observability, backup, recovery and prod... | 6 | 0 | 0 | 0 | 0 | 6 |
| **Total** | 50 bullets | **197** | **150** | **22** | **14** | **8** | **391** |

**Example: full decomposition of `S2.C.3` (MCP)**

- `S2.C.3.01` [OFFICIAL_EXPLICIT, P1] MCP purpose: open standard for connecting AI applications to tools and data (reduces N x M integrations)
- `S2.C.3.02` [OFFICIAL_EXPLICIT, P1] MCP host: the AI application that coordinates one or more clients
- `S2.C.3.03` [OFFICIAL_EXPLICIT, P1] MCP client: component inside the host; one client per server connection
- `S2.C.3.04` [OFFICIAL_EXPLICIT, P1] MCP server: program exposing context and capabilities, local or remote
- `S2.C.3.05` [OFFICIAL_EXPLICIT, P1] MCP server primitive - tools (model-invoked executable functions)
- `S2.C.3.06` [OFFICIAL_EXPLICIT, P1] MCP server primitive - resources (context data such as files, records)
- `S2.C.3.07` [OFFICIAL_IMPLIED, P2] MCP server primitive - prompts (reusable templates)
- `S2.C.3.08` [OFFICIAL_IMPLIED, P2] MCP data layer (JSON-RPC 2.0) and transports (stdio for local, Streamable HTTP for remote)
- `S2.C.3.09` [OFFICIAL_IMPLIED, P2] MCP discovery and invocation methods (tools/list, tools/call, resources/read)
- `S2.C.3.10` [ENRICHMENT, P4] MCP client primitives (elicitation; sampling deprecated in spec 2026-07-28) and spec-version differences
- `S2.C.3.11` [SUPPORTING, P3] MCP security considerations: authorisation (OAuth), tool poisoning, least-privilege servers

### 3.1 Micro-topic ID scheme

`S{section}.{subsection letter}.{bullet no}.{micro no}`. For example, `S2.C.3.05` is "MCP server primitive - tools". IDs are stable: add new micro-topics with the next number, and never renumber.

### 3.2 Micro-topic columns

`microtopic_id, section_id, section_name, subsection_id, subsection_name, official_bullet_id, official_bullet_text, microtopic, classification, classification_basis, audit_v11_note, in_dm_official_scope, banking_context, target_cognitive_levels, max_cognitive_level, cognitive_basis, prerequisite_bullets, est_learning_minutes, ext_direct_count, ext_related_count, ext_record_ids, ext_source_ids, fact_section_questions, fact_section_marks, assumption_neutral_prior_q_per_bullet, design_prereq_centrality, evidence_score, static_priority_score, priority_tier, hypothesis_job_profile_alignment_H10, source_ids`

Column prefixes show the evidence label: `fact_`, `assumption_`, `design_` and `hypothesis_`.

### 3.3 v1.1 classification audit

Every micro-topic was re-checked against the exact wording of its bullet. A micro-topic stays `OFFICIAL_EXPLICIT` only if its term is named in the bullet. The audit made these changes, and every one is listed in `CHANGELOG.md` and `audit_v11_note`:

- **22 micro-topics moved from explicit to implied.** These are the OOP pillars, the individual data structures, the named libraries (NumPy, pandas, scikit-learn), the confusion matrix and the specific banking applications.
- **5 anchor micro-topics were renamed** so that each named term keeps an explicit home.
- **1 text fix** was made (S4.C.2.01).
- **1 new supporting micro-topic** was added (S4.C.2.06, hypervisor types), split out of S4.C.2.01.
- **S1.C.4.05** (deep learning overview) was reviewed as a borderline case and kept explicit.

All 50 bullets still have at least one explicit micro-topic, and no IDs were renumbered.

---

## 4. Official syllabus vs supporting knowledge vs enrichment

| Class | Definition | Count | Use in platform |
|---|---|---|---|
| `OFFICIAL_EXPLICIT` | The term is named in a DM bullet | 197 | Core. Must be taught and tested. Full mocks draw at least 65% of items from here (DESIGN) |
| `OFFICIAL_IMPLIED` | A necessary decomposition of a named term (for example, "control structures" → loops, break/continue) | 150 | Core. Taught and tested |
| `SUPPORTING` | Prerequisite knowledge not named for DM but needed to answer official items (for example Big-O, Bayes theorem, ER diagrams, OWASP LLM Top 10 as vocabulary for "excessive agency") | 22 | Taught as needed; at most 5% of full-mock items |
| `ENRICHMENT` | Beyond the DM syllabus. Justified only by the official "beyond the purview" clause | 14 | Optional `BP-BEYOND` drill only. Excluded from the readiness score |
| `MANAGER_ADJACENT` | Named only in the Manager syllabus of the same notification | 8 | Same as enrichment. Labelled "Manager syllabus" in the UI |

**Rule:** content may never be promoted into the official classes without a new SBI document. The classification of any item must be visible to the learner.

---

## 5. Research findings from external examinations (summary)

Full detail, including per-exam profiles, is in `research_findings.md`. Evidence is kept in three separate dimensions, which are never merged:

- **A** is format similarity.
- **B** is technical depth and difficulty.
- **C** is syllabus overlap.

1. **Papers actually analysed (FACT-OFFICIAL sources, ANALYSIS counts).**
   - GATE DA 2024, 2025 and 2026, 65 Q each. 2024 uses the official paper and final key (SRC-027, SRC-028), 2025 a third-party host of the official paper (SRC-006), and 2026 the official paper (SRC-004).
   - From the official NIELIT archive (SRC-029):
     - NIELIT Scientist B 2024, Q28–80 (SRC-030)
     - ICERT Scientist B 2023, Q43–120 (SRC-031)
     - STQC Scientist B CS 2021, Q43–120 (SRC-033)
   - ISRO Scientist/Engineer SC (CS) 2023, Q1–74 (SRC-034).
   - 3 official PK samples: SBI 2021 (SRC-003) and IBPS 2024 (SRC-014).
   - That makes **481 records: 478 actual examination questions and 3 official sample questions**.
2. **Accessed but not analysed.** The MeitY 2022 Scientist B CS paper is a scanned image with no text layer (SRC-032). Older NIELIT papers from 2016–2018 are listed but queued (SRC-039).
3. **Not available at all.**
   - IBPS PK papers: IBPS does not publish them. The official CRP SPL-XVI pattern is SRC-036.
   - SEBI IT papers: none are published. The Phase II coding-test format is SRC-037.
   - Any SBI DM paper: this is the first DM Data Scientist PK.
   - Memory-based compilations stay excluded (SRC-026).
4. **Syllabus overlap (C).**
   - S1 (25 marks): strong precedent. 90 direct items (after the v1.1.1 manual audit) cover 10 of 12 bullets.
   - S2 (33 marks): **no question-level precedent in any source**.
   - S3 (25 marks): thin precedent. 2 direct items, 9 related.
   - S4 (17 marks): thin but real precedent. 9 direct items covering public-key crypto, testing types, cloud deployment and elasticity, and virtualisation (ICERT 2023, STQC 2021, ISRO 2023).
   - GATE DA overlaps only S1. Direct subject marks are 30, 24 and 27 out of 85 for 2024, 2025 and 2026.
5. **Format (A).** NIELIT and ISRO are strong *potential* format comparators, but their similarity to SBI is **provisional** because SBI has not published the DM question format. NIELIT-family and ISRO papers use 4-option single-correct MCQs with negative marking. SBI and IBPS samples use 5 options. GATE uses MCQ, MSQ and NAT. SEBI Phase II is a coding test.
6. **Depth (B).**
   - NIELIT-family items are L2-dominant (59%), with one third L3.
   - ISRO is 69% L2.
   - GATE has the highest L3 share (45%) and is computational, at about 166 s per item.
   - The likely SBI level (H-13, provisional) sits nearer NIELIT/ISRO than GATE.

---

## 6. Actual question-paper analysis

The source of truth is `external_question_analysis.csv`, which has these columns:

`record_id, exam, year, source_id, evidence_type, question_no, section, question_type, type_basis, marks, subject_area, concept_tested_paraphrase, auto_cognitive_level, format_similarity_A, concept_transfer_C, transfer_class, sbi_microtopic_id, sbi_bullet_id, sbi_section_id, sbi_qbank_tier`

- **Question text is paraphrased, never reproduced.** Use the SRC link for the full text.
- **Type basis.**
  - GATE 2024 types and marks come from the official key.
  - GATE 2026 types come from the paper.
  - GATE 2025 types are inferred from wording.
  - NIELIT-family and ISRO items are all single-correct MCQs.
- **Answer keys.** There are none for NIELIT-family or ISRO. These papers are used only for question-pattern and concept-mapping evidence, never as verified answer keys.
- **Record composition.** 481 records = 478 actual examination questions (GATE 195, NIELIT-family 209, ISRO 74) + 3 official sample questions.
- **Mapping review.** S3/S4 mappings were reviewed by hand in v1.1; all 94 direct S1 mappings were reviewed by hand in v1.1.1 (9 changed). See `mapping_review`.
- **Traceability.** Every DIRECT or RELATED record points to one `sbi_microtopic_id`. `microtopics.csv` lists the reverse links in `ext_record_ids` and `ext_source_ids`.

### 6.1 Transfer summary (ANALYSIS)

| Source | Items | Direct | Related | Format only | No transfer / GA | Format A |
|---|---|---|---|---|---|---|
| GATE DA 2024 | 65 | 21 (30 marks) | 10 (16) | – | 34 (39 + 15 GA) | MEDIUM 27, LOW 38 |
| GATE DA 2025 | 65 | 16 (24) | 10 (16) | – | 39 (45 + 15 GA) | MEDIUM 26, LOW 39 |
| GATE DA 2026 | 65 | 17 (27) | 13 (22) | – | 35 (36 + 15 GA) | MEDIUM 25, LOW 40 |
| NIELIT 2024 | 53 | 9 | 12 | 32 | – | HIGH |
| ICERT 2023 | 78 | 14 | 29 | 35 | – | HIGH |
| STQC 2021 | 78 | 7 | 22 | 49 | – | HIGH |
| ISRO 2023 | 74 | 15 | 14 | 45 | – | HIGH |
| SBI/IBPS samples | 3 | 2 | 1 | – | – | HIGH |

### 6.2 Examples of actual patterns mapped to the DM syllabus

| Record | Format | Pattern (paraphrase) | SBI micro-topic | Tier |
|---|---|---|---|---|
| GATE2026-Q016 | MCQ, 1 mark | Mutable default argument behaviour across calls | S1.A.1.12 | CHALLENGING |
| GATE2024-Q019 | MCQ, 1 mark | k-means: which point must share a cluster | S1.C.1.07 | CHALLENGING |
| GATE2026-Q017 | MCQ, 1 mark | Candidate keys from FDs | S1.B.2.04 | CHALLENGING |
| GATE2025-Q033 | NAT, 1 mark | Rows returned by a nested MAX subquery | S1.B.3.05 | STRETCH |
| GATE2025-Q030 | MSQ, 1 mark | Single vs complete linkage | S1.C.1.08 | STRETCH |
| NIELIT2024-Q042 | 4-option MCQ | Return value of a recursive digit-sum function | S1.A.1.13 | CHALLENGING |
| NIELIT2024-Q072 | 4-option MCQ | Purpose of COALESCE | S1.B.3.04 | FOUNDATION |
| ICERT2023-Q062 | 4-option MCQ | Why B-trees suit disk-based indexing | S1.B.2.06 | STANDARD |
| ICERT2023-Q076 | 4-option MCQ | Which key a sender uses in public-key encryption | S4.A.2.01 | FOUNDATION |
| ICERT2023-Q073 | 4-option MCQ | Order of UI design stages | S3.C.1.03 | CHALLENGING |
| STQC2021-Q045 | 4-option MCQ | Matching testing types to definitions | S4.B.1.05 | STANDARD |
| ISRO2023-Q067 | 4-option MCQ | Cloud deployed for one organisation | S4.C.1.02 | STANDARD |
| ISRO2023-Q069 | 4-option MCQ | Virtualisation versus dual boot | S4.C.2.01 | STANDARD |
| ISRO2023-Q074 | 4-option MCQ | When asymmetric encryption is unsuitable | S4.A.2.01 | STANDARD |
| SAMPLE-02 | SBI 2021, 5-option blank | Insecure deserialization → remote code execution | S3.A.3.07 | FOUNDATION (anchor) |
| SAMPLE-03 | IBPS 2024, 5-option MCQ | Access to public base-class members | S1.A.2.04 | FOUNDATION (anchor) |

---

## 7. External patterns compared with SBI

| Attribute | SBI DM PK | IBPS SO IT Mains PK (SPL-XVI) | NIELIT-family Sci B | ISRO SC CS 2023 | GATE DA | SEBI IT Phase II P2 |
|---|---|---|---|---|---|---|
| Q / marks / time | 60 / 100 / 75 min | 50 / 100 / 40 min (Prelims PK 25 / 50 / 20) | 120 / – / 180 min (2021 advt) | ≥74 seen; "2" per item | 65 / 100 / 180 min | 6 problems / 100 / 3 h + 30 min |
| Seconds per item | 75 | 48 | ≈90 | not verified | ≈166 | – |
| Negative marking | None | −1/4 of the item's marks | −0.25 | not verified | MCQ only | None (test cases) |
| Options | Not stated (H-01) | Not stated; sample has 5 | 4 | 4 | MCQ 4; MSQ; NAT | Coding |
| Evidence base | Notification only | Notification and 1 sample | 3 official papers | 1 official paper | 3 official papers | Handout only |
| A (format) to SBI, provisional | – | HIGH | HIGH | HIGH | LOW–MEDIUM | NONE |
| B (depth) to SBI | – | UNKNOWN | MEDIUM-HIGH | MEDIUM-HIGH | Above SBI (H-13) | UNKNOWN |
| C (overlap) to SBI | – | UNKNOWN (no syllabus) | LOW (14% direct) | LOW–MEDIUM (20%) | S1 only (28–35% of subject marks) | LOW (S1.A only) |

Sources: SRC-001, SRC-010, SRC-027 to SRC-031, SRC-033, SRC-034, SRC-036, SRC-037.

**Conclusion.** No single external exam predicts the SBI DM paper.
- Format and pace appear closest to NIELIT/ISRO and the IBPS samples. This is provisional until SBI publishes the DM format.
- S1 concepts are best evidenced by GATE DA and the NIELIT-family.
- S4 has small but useful NIELIT and ISRO precedent.
- S2 and most of S3 must be built from the official syllabus wording and primary technical sources.

---

## 8. SBI-specific question-pattern hypotheses

**None of these is an established fact.** Each hypothesis states its evidence and how to test it. Hypotheses that v1.0 listed but which are really design choices (old H-05, H-06, H-07) are now labelled DESIGN in `mock_blueprints.json`.

| ID | Hypothesis | Evidence | Confidence | Test / update trigger |
|---|---|---|---|---|
| H-01 | Single-correct MCQ; 5 options is the provisional default | 5 options in SBI 2021 and IBPS 2024 samples (SRC-003, SRC-014); 4 options in NIELIT and ISRO papers (SRC-030, 031, 033, 034). The schema allows 4 or 5. | Medium | Acquaint Yourself booklet (SRC-002) |
| H-02 | Mostly short conceptual items with few multi-step numericals | 75 s per item and no calculator (FACT-DERIVED) | Medium | First paper |
| H-03 | S2 items track the exact syllabus vocabulary (RAG flow, groundedness vs faithfulness, MCP roles, HITL) | The syllabus is unusually specific, and there is no external precedent (research_findings §3) | Medium | First paper |
| H-04 | Free navigation across the 4 PK sections within 75 min | Common SBI/IBPS online practice; not stated | Medium | Booklet |
| H-08 | GATE DA direct items are suitable CHALLENGING/STRETCH templates for S1 only, after conversion to single-correct no-calculator MCQs | ANALYSIS: 54 direct GATE items, all in S1; depth exceeds NIELIT/ISRO | Medium | Platform item statistics |
| H-09 | S1 and S4 items resemble NIELIT/ISRO style: one-liners, code output, "which is NOT", term matching | ANALYSIS of 283 NIELIT-family and ISRO items (format A HIGH, L2-dominant) | Medium | First paper |
| H-10 | S3 leans towards integration and front-end themes | The DM job profile is "Front end OR Integration" (SRC-001 pp. 8–9). v1.1: this is **not** used in the priority score; shown as a hypothesis column only. | Low-medium | First paper |
| H-11 | MCP questions may reflect pre-2026 spec concepts | Exams are set months in advance, and the spec changed (SRC-016) | Medium | Teach the stable roles and primitives; label version-specific details |
| H-12 | The PK cut-off for the 2 UR seats will be high; the platform targets ≥75/100 | 4 vacancies (FACT); cut-offs unpublished | Low | Results notice |
| H-13 | Typical items are single-concept L2–L3, nearer NIELIT/ISRO than GATE in depth | Pace of 75 s vs ≈90 s (NIELIT) vs ≈166 s (GATE); no calculator; ANALYSIS in research_findings §4 | Medium | First paper |
| H-14 | S2 items are largely definitional or comparative (L1–L3) | Bullets are phrased as fundamentals, basics and overview (SRC-001) | Low-medium | First paper |
| H-15 | Banking-scenario framing is limited to S2.C.4 and a minority of items | No analysed source has banking scenarios. The syllabus names banking only in S2.C.4. | Low-medium | First paper |

---

## 9. Topic prioritisation and score optimisation

### 9.1 What is known and what is not

- **FACT-OFFICIAL:** section question counts and marks.
- **Not known:** how questions are distributed **within** a section. SBI publishes no topic weightages, and this package **invents none**.

### 9.2 Inputs to the priority model, by label

| Input | Label | Value / source |
|---|---|---|
| Section question count (15/20/15/10) | FACT-OFFICIAL | SRC-001 |
| Explicit vs implied scope | Analyst classification, audited in v1.1 | `classification`, `classification_basis`, `audit_v11_note` |
| Prerequisite centrality: how many subsections depend on this one | DESIGN (D-03 graph) | `official_syllabus.json` → `prerequisite_graph_design_D03` |
| External paper evidence | ANALYSIS | `ext_direct_count`, `ext_related_count` |
| Banking relevance | Analyst flag | `banking_context` |
| Even spread of questions per bullet (S1 1.25, S2 1.54, S3 1.15, S4 0.83) | **ASSUMPTION: a neutral prior only, not a weightage** | `assumption_neutral_prior_q_per_bullet` |
| Job-profile alignment | HYPOTHESIS H-10; **excluded from the score** | `hypothesis_job_profile_alignment_H10` |
| Diagnostic result, retention and learning time | Learner data plus DESIGN estimates | Dynamic priority (9.3), `est_learning_minutes` |

### 9.3 Static priority (DESIGN D-01; orders study, never claims weightage)

```
static_priority_score =
    0.35 × (section questions ÷ 20)             # FACT-derived: S2 1.0, S1/S3 0.75, S4 0.5
  + 0.25 × scope weight                         # explicit 1.0, implied 0.8, supporting 0.5, enrichment 0.15, manager 0.1
  + 0.15 × prerequisite centrality              # DESIGN: dependents of the subsection ÷ max
  + 0.15 × external evidence                    # ANALYSIS: min(1, direct/3 + 0.5 × related/3)
  + 0.10 × banking-context flag
```

- **Tier is set by scope alone:** P1 is explicit (197), P2 is implied (150), P3 is supporting (22), and P4 is enrichment plus Manager-adjacent (22). Supporting material is never promoted.
- **Evidence term caveat.** Only S1 and a few S4 topics have external evidence, so this term measures "a known exam-style pattern exists". It does not measure importance. It is capped at 0.15 so that it cannot outweigh section size. S2 still ranks first because it has the most questions.
- **Resulting mean score of explicit micro-topics, by subsection (highest first):**
  - S2.D 0.66, S2.B 0.62, S2.C 0.61, S2.A 0.61
  - S1.B 0.59, S1.A 0.55, S3.C 0.54, S1.C 0.54, S3.B 0.53, S3.A 0.53
  - S4.C 0.46, S4.A 0.46, S4.B 0.45

### 9.4 Dynamic priority (adaptive; replaces the static order once the diagnostic is done)

```
dynamic = static_priority_score × (1 − p_mastery_effective) × (1 + 0.5 × overdue_ratio) × section_gap_boost
```

- `p_mastery_effective` is the BKT mastery after retention decay.
- `section_gap_boost` comes from the last 2 mocks.
- Full detail is in `revision_rules.json` → `dynamic_priority`.
- **No section is assumed mastered.** The two-stage diagnostic decides, for every section.
  - Stage 1 (BP-DIAG-1) screens each of the 50 bullets with one item.
  - Stage 2 (BP-DIAG-2) probes micro-topics adaptively for weak and uncertain bullets, plus a verification sample for strong ones.
  - Mastery is never inferred across a bullet's micro-topics from one question.

### 9.5 Score-optimisation rules for exam day

1. **Attempt all 60.** There is no negative marking (FACT), so a blank is always worse than a guess.
2. **Three-pass timing (D-02).**
   - Pass 1, 0–45 min: answer every item you are sure of within about 45 s, and mark the rest.
   - Pass 2, 45–68 min: work through the marked items using elimination.
   - Pass 3, 68–75 min: answer anything left blank.
3. **Elimination heuristics** (taught explicitly):
   - absolute words;
   - option pairs that are opposites;
   - matching the syllabus vocabulary (H-03);
   - "which is NOT" polarity checks.
4. **Per-question value is nearly flat** (1.65–1.70, FACT-DERIVED). Do the fast items first.
5. **GA is qualifying.** Aim for a safe margin (DESIGN target ≥60% per test) using as little time as possible.

### 9.6 Expected-gain allocation (used by the scheduler)

```
gain_per_hour(bullet) = marks_per_question(section) × prior_questions(bullet) × Δaccuracy_expected ÷ hours_to_learn
```

- `prior_questions` is the ASSUMPTION neutral prior until the learner's own mock data replaces it.
- `hours_to_learn` is the sum of `est_learning_minutes` (DESIGN) ÷ 60, scaled by the diagnostic result.
- `Δaccuracy_expected` is 0.8 − current accuracy, floored at 0.

---

## 10. Difficulty and cognitive-level framework

### 10.1 Cognitive levels (Bloom-aligned)

| Level | Name | What the item demands | Example stem pattern (illustrative, written for this spec, **not** a previous-year question) |
|---|---|---|---|
| L1 | Remember | Recall a definition, term or fact | "Which HTTP status code indicates too many requests?" |
| L2 | Understand | Explain, distinguish, classify | "Which statement best distinguishes groundedness from answer relevance?" |
| L3 | Apply | Use a concept in a given situation, or compute | "From these confusion-matrix counts, what is recall?" |
| L4 | Analyse | Diagnose cause/effect from a scenario | "A RAG bot cites outdated circulars after a policy change. Which pipeline stage is most likely at fault?" |
| L5 | Evaluate | Choose the best option under constraints | "For an on-premises loan-document assistant with strict data residency, which model option is most appropriate?" |

### 10.2 Difficulty levels (DESIGN)

| Level | Definition (author intent) |
|---|---|
| D1 | Single fact, no distractor traps |
| D2 | Single concept, plausible distractors |
| D3 | Two linked concepts, or light computation |
| D4 | Scenario with a misconception-based distractor |
| D5 | Multi-step reasoning, or a fine distinction between two near-correct options |

**Single-user platform (v1.1.1).** D-levels are set by the author and checked in review. They are **not** recalibrated from response data. With one learner, an item's proportion correct reflects that learner's state, not the item's difficulty, so cohort p-values, point-biserial and IRT/Elo calibration are not used. Personal analytics are defined in `revision_rules.json` → `single_user_analytics`.

### 10.3 Per-topic cognitive targets (v1.1)

v1.0 applied a blanket L1–L4 range to every topic. v1.1 sets cognitive targets per micro-topic, by rule, in `microtopics.csv`.

| Field | What it holds |
|---|---|
| `target_cognitive_levels` | The levels an item on this micro-topic may test |
| `max_cognitive_level` | The ceiling. No item may exceed it. |
| `cognitive_basis` | The rule that set the level |

The rules:

| Topic type | Max level |
|---|---|
| Definition or distinction topics | L2 |
| Tracing, computation, query-reading or procedural topics | L3 |
| Comparison, trade-off, risk or diagnosis topics | L4 |
| Explicit selection-under-constraints topics | L5 |
| Enrichment and Manager-adjacent topics | L2 (recognition only) |

Current distribution of max levels: L2 159, L3 80, L4 135, L5 17.

The mock cognitive mix is DESIGN (`mock_blueprints.json` → `cognitive_mix`: L1 15%, L2 40%, L3 30%, L4 12%, L5 3%). It is calibrated between NIELIT/ISRO (L2-dominant) and GATE (45% L3) by the ANALYSIS in research_findings §4. The rule-based levels need a human review pass before authoring.

---

## 11. Learning methodology and teaching requirements

Teaching is **not** to start until the user approves this package. These are requirements for content authors.

1. **Atomic lessons:** one lesson per micro-topic, 10–20 minutes depending on `max_cognitive_level`. Structure: hook (a banking scenario) → core concept → contrast with confusable terms → 3 check questions → 1-line takeaway → source ID.
2. **Exact syllabus vocabulary:** use SBI's terms (for example "insecure tool use", "excessive agency", "knowledge freshness") as headings, so recognition transfers to the exam (H-03).
3. **Contrast pairs:** every confusable pair (list in `revision_rules.json` → `contrast_pairs`) gets a side-by-side table card.
4. **Worked computation without a calculator:** metrics, parameter counts, hashing slots and SQL row counts, all with exam-friendly numbers.
5. **Versioned facts:** fast-moving topics (MCP spec, OWASP lists, model names, RBI guidance) carry `as_of` dates and version labels (H-11).
6. **Banking framing:** used where it fits the topic, mainly S2.C.4. This is DESIGN; there is no exam evidence for heavy banking framing (H-15).
7. **Retrieval first:** each lesson ends with recall questions before any re-reading. Every item answered feeds the spaced-repetition queue.
8. **Diagnostic first, no presumed mastery:** the learner has 3+ years in AI/ML, but no section (including Section 1) is skipped by assumption. Stage 1 screens every bullet with one item. Stage 2 probes the micro-topics of weak and uncertain bullets, plus a sample from strong ones. Lessons are then skipped only where evidence shows mastery (p_mastery ≥ 0.8 with ≥4 attempts, including ≥1 at D3+).
9. **No unsourced content:** every factual claim in a lesson or item cites a source ID from `source_register.csv`, or a new source added to it.

---

## 12. Question-bank design and quality standards

### 12.1 Item schema

The normative JSON Schema is `mock_blueprints.json` → `item_schema`. Blueprints draw only items that are valid under it. Key fields:

- `item_id`, `microtopic_id`, `bullet_id`, `section_id`, `stem`.
- **`options`: an array of 4 to 5 strings.** The default of 5 is PROVISIONAL under H-01.
- `answer_index`.
- `drop_if_4`: required when 5 options are authored. It names the distractor to drop when the item is served with 4 options.
- `difficulty` (D1–D5), `cognitive_level` (L1–L5, at most the micro-topic's `max_cognitive_level`), `qbank_tier`, `classification`, `banking_context`.
- **Traceability:** `source_basis` (ORIGINAL or PATTERN_FROM_EXTERNAL). When the pattern comes from an external paper, `ext_pattern_record_ids` (record IDs from `external_question_analysis.csv`) and `ext_source_ids` (SRC IDs) are required.
- `explanation` and `reference_source_ids`.
- Operational fields for the content pipeline: rationale per distractor, author, reviewer, status and as-of date.
- Personal response history (single learner): attempts, correct/incorrect, response time, confidence, error tag and exposure count. No cohort statistics.

### 12.2 Writing rules

1. Exactly one correct answer, defensible from the cited source.
2. Distractors come from real misconceptions (logged learner errors, or known confusions). No joke options.
3. Avoid "all of the above". Use "none of the above" in at most 5% of items.
4. Negative stems ("NOT", "EXCEPT") are capitalised, and make up at most 15% of items.
5. Stems are self-contained, run to at most 60 words for L1–L3 and 120 for L4–L5, and are readable within the 75 s budget.
6. No copying of external exam text. External items are patterns only (research_findings §4.2). GATE items must be converted to single-correct MCQs at no-calculator level. Record the pattern source in `ext_pattern_record_ids`.
7. Every item is tagged to exactly one micro-topic, which keeps the analytics clean.

### 12.3 Quality workflow

Draft → automated checks (schema, duplicate stem similarity < 0.85, option-length balance) → subject review → source verification → live (provisional) → live. Single-user quality flags replace cohort statistics: **KEY_CHECK** (confidently wrong twice on the same item, or the key is disputed: re-verify against the cited source), **AMBIGUITY_REPORT** (suspend until reviewed), **MEMORISED** (correct 3 times in a row in under 30 s: retire from mocks) and **EXPOSURE** (no reuse in mocks within 21 days).

### 12.4 Bank size targets (DESIGN; scalable, not blockers)

| Stage | Items | Full PK mocks | Rule |
|---|---|---|---|
| MVP (initial) | about 400 | 2 + two-stage diagnostic | 50 Stage 1 items (1 per bullet), at least 1 Stage 2 probe per P1 micro-topic (197) plus top P2 probes, and the rest as practice across FOUNDATION, STANDARD and CHALLENGING |
| Phase 2 | 900 | 5 | Add STRETCH items for S1 and depth for S2 |
| Long-term | 1,735+ | 10 | ceil(est_learning_minutes ÷ 4) per in-scope micro-topic |

Preparation starts as soon as the MVP is ready. The 1,735-item and 10-mock figures are long-term targets only. Tier sourcing is in `mock_blueprints.json` → `qbank_tier_sourcing` and research_findings §4.2. External items are patterns only and are never copied.


---

## 13. Professional Knowledge mock-test blueprint

The full specification is in `mock_blueprints.json`. The core blueprint is **BP-PK-FULL**. Its section counts are FACT and never change. Its subsection priors are an ASSUMPTION.

| Section | Questions | Marks | Subsection minimum | Neutral prior per subsection (ASSUMPTION, planning only) |
|---|---|---|---|---|
| i | 15 | 25 | 1 each | A 5.0, B 5.0, C 5.0 |
| ii | 20 | 33 | 1 each | A 6.15, B 4.62, C 6.15, D 3.08 |
| iii | 15 | 25 | 1 each | A 5.77, B 5.77, C 3.46 |
| iv | 10 | 17 | 1 each | A 4.17, B 2.5, C 3.33 |

**Configurable mixes.** All are labelled DESIGN, and each cites its calibration evidence.

| Mix | v1.1 default | Change from v1.0 and evidence |
|---|---|---|
| Difficulty | D1 15%, D2 35%, D3 30%, D4 15%, D5 5% | D2 up and D3 down: the closest-format papers (provisional comparators) are L2-dominant. D-levels are author intent, not cohort-calibrated. |
| Cognitive | L1 15%, L2 40%, L3 30%, L4 12%, L5 3% | Recalibrated between NIELIT/ISRO and GATE |
| Scope | ≥65% explicit, ≤30% implied, ≤5% supporting, 0 beyond-syllabus | The audit moved 30 topics from explicit to implied |
| Banking scenarios | 10–20% | Lowered from 15–30%: no external evidence (H-15) |
| Format | 100% single-correct MCQ | 4 or 5 options per H-01; one option count per mock |
| Rotation | No reuse within 21 days; ≤20% previously seen items | Every bullet appears across any 3 consecutive mocks |
| Stretch cap | ≤10% of a full mock | Rank-1 depth without distorting the score signal |

**Fixed settings.** Marks are fractional, so section totals match exactly (U-01). There is no negative marking, no calculator and a 75-minute timer.

**Other blueprints:**
- full exam simulation with GA (120 min);
- GA qualifying mock;
- 4 sectional mocks;
- the two-stage diagnostic: Stage 1 (50 items, one per bullet) and Stage 2 (adaptive micro-topic probes);
- a 15-item adaptive drill;
- a 30-item speed sprint;
- the beyond-syllabus drill.

**Mock schedule (v1.1.1, reconciled with the budget).** Mocks plus their review must fit inside the **300 min/week** weekend mock block.

| Unit | Minutes incl. review |
|---|---|
| Full PK mock | 150 (75 + 75) |
| Full exam simulation (GA + PK) | 210 |
| Sectional mock | 45 |
| Diagnostic Stage 1 | 95 |

- This allows **at most 2 full PK mocks a week**.
- A third needs an explicit swap of the 120-min repair block, and the plan must show it.
- **4-week runway:** W1 diagnostic + 4 sectionals; W2 1 full + 3 sectionals; W3 2 full; W4 1 full exam simulation + 2 sectionals. That is 4 full-length PK attempts.
- **6-week runway:** 8 full-length PK attempts.
- The phase mixes in `revision_rules.json` now hold the mock share at 300/930 = 0.32. The v1.1 values of 2.5–3 full mocks a week exceeded the budget and are withdrawn.
- 10 full mocks stays a long-term bank target, not a schedule requirement.

---

## 14. Revision and spaced-repetition methodology

The full rules are in `revision_rules.json`. In summary:

- **SM-2 variant** with 5 grades that combine correctness, confidence and response time. The base intervals are 1, 3, 7, 14 and 30 days.
- **Exam compression:** `interval = min(computed, max(1, floor(days_to_exam / 3)))`. This gives every active item at least 3 more exposures before the exam.
- **Leeches** (4 or more lapses) are sent to a concept-repair lesson, and the card is rewritten.
- **Interleaving:** each session mixes at least 3 subsections, with at most 5 consecutive items from one bullet. Contrast pairs are scheduled together.
- **Phases:** Foundation (>42 days), Consolidation (21–42), Exam mode (7–21) and Final week (≤7). Each phase has its own mix of new material, review and mocks.
- **Short-runway mode** is on by default for this exam window. It skips Foundation, runs Diagnostic Stage 1 (50 bullets) in the first 2 days and Stage 2 micro-topic probes over days 2–7, then teaches by dynamic priority: P1 before P2, and S2 first by default. Section 1 is scheduled from its diagnostic result like any other section.
- **Dynamic priority** includes retention through the decay of p_mastery and the overdue ratio (`revision_rules.json` → `dynamic_priority`).

---

## 15. Adaptive learning and weakness detection

1. **Mastery model:** two-stage diagnostic initialisation (Stage 1 bullet screen, Stage 2 adaptive micro-topic probes; one question never establishes mastery), then Bayesian Knowledge Tracing per micro-topic (defaults are in `revision_rules.json`; p_guess = 1/options: 0.20 for 5 options, 0.25 for 4), with difficulty-weighted evidence. Mastery rolls up to bullet, subsection and section as a mean weighted by micro-topic priority.
2. **Weakness flags** (each is a rule):
   - **W1:** bullet mastery < 0.6 after ≥ 6 attempts.
   - **W2:** accuracy at D3+ is more than 25 percentage points below accuracy at D1–D2 (a shallow-understanding signal).
   - **W3:** median time > 100 s on a subsection (a pace risk).
   - **W4:** the same error tag 3 or more times in 7 days.
   - **W5:** confident-wrong rate > 20% (a misconception signal; highest severity).
   - **W6:** any official bullet with fewer than 3 attempts within 14 days of the exam (a coverage gap).
3. **Responses:** W1 → re-teach; W2 → more L3–L4 items; W3 → speed sprint; W4 → error-specific action (`error_actions`); W5 → contrast card plus misconception lesson; W6 → forced coverage drill.
4. **Item selection:** pick the micro-topic by `dynamic_priority`, then choose an item one D-level above the learner's current band on that bullet. The band is the highest D-level with ≥70% personal accuracy over the last 5 attempts. Items are challenging but not crushing.
5. **Error tagging** after each wrong answer, from a one-tap list: `CONCEPT_GAP`, `CONFUSION_BETWEEN_SIMILAR_TERMS`, `MISREAD_QUESTION`, `CALCULATION_SLIP`, `TIME_PRESSURE_GUESS`, `OVERTHINKING_CHANGED_CORRECT`, `OUT_OF_SYLLABUS_UNKNOWN`.

---

## 16. Performance analytics and score-improvement framework

| Metric | Definition | Use |
|---|---|---|
| Predicted PK score | Σ sections (section marks × predicted accuracy), calibrated on the last 3 full mocks | Headline readiness |
| Section accuracy and pace | % correct and median seconds per section | Find the bottleneck section |
| Coverage | % of the 50 bullets attempted ≥3 times; % of micro-topics with ≥1 attempt | Prevents blind spots |
| Mastery heatmap | 50 bullets × mastery state | Daily planning |
| Calibration | Confidence vs correctness (Brier score) | Detect over- and under-confidence |
| Answer-change ratio | Right→wrong vs wrong→right changes | Exam-day coaching |
| Marks-at-risk | Σ (1 − mastery) × marks per question × prior questions per bullet | Ranks what to fix next |
| Mock trend | Personal score across mocks, with a 3-mock moving average (no percentiles: single learner) | Progress |

**Go/no-go targets** (DESIGN; SBI cut-offs are unknown):

- Predicted PK ≥ 75 (DESIGN target; not an SBI cut-off).
- Every section ≥ 65%.
- 100% of bullets attempted ≥ 3 times.
- Last 3 full mocks ≥ 70.

**Score-improvement loop (weekly):** take a mock → review every wrong and guessed item → tag errors → run the marks-at-risk ranking → schedule the top 5 bullets → re-test with a micro-drill within 72 hours.

### 16.1 Plan for a working professional with limited daily time (DESIGN; user-adjustable)

**Budget (user-confirmed):**
- 90 minutes on each of 5 weekdays, plus 240 minutes on each of 2 weekend days.
- **5 × 90 + 2 × 240 = 450 + 480 = 930 min = 15.5 hours a week.**
- v1.0 said 13.5 h. That was an arithmetic error.

| Day type | Block | Minutes | Weekly minutes |
|---|---|---|---|
| Weekday (×5) | Spaced review of due cards | 25 | 125 |
| | New micro-topic lessons | 35 | 175 |
| | Practice set (10–15 Q at 75 s per Q) | 25 | 125 |
| | Error log | 5 | 25 |
| Weekend day (×2) | Full PK mock or 2 sectionals, plus review | 150 | 300 |
| | Weak-area repair lessons | 60 | 120 |
| | GA practice set | 30 | 60 |
| | **Total** | | **930 = 15.5 h** |

**Runway totals (FACT-DERIVED from the budget):** 4 weeks is 62 h, 6 weeks is 93 h, and 8 weeks is 124 h.

**Feasibility check (ARITHMETIC on DESIGN estimates):**
- Teaching every in-scope micro-topic from zero would take 5,340 min, or 89 h of lessons: S1 34.5 h, S2 20.8 h, S3 16.4 h, S4 17.3 h.
- Lesson capacity is 295 min a week, so teaching everything would take about 18 weeks.
- **A complete from-zero course does not fit the Dec 2026/Jan 2027 window.**
- The diagnostic therefore decides the plan. Topics it shows as known get practice items only. Lesson time goes to diagnosed gaps in dynamic-priority order.
- S2 is the default first teaching block because it has the most questions and no external precedent. It is not skipped or reordered unless the diagnostic justifies it.

**Indicative 6-week allocation (≈93 h).** This applies only if the diagnostic shows typical gaps. The diagnostic recomputes it.

| Area | Hours |
|---|---|
| Section ii (GenAI, RAG, agents, MCP, Responsible AI) | 24 |
| Section i (programming, data, ML), as set by the diagnostic | 16 |
| Section iii (application development, APIs, integration, UI) | 17 |
| Section iv (security, testing, cloud) | 11 |
| Full and sectional mocks, plus reviews | 20 |
| GA | 5 |

For a **4-week runway** (≈62 h): keep the ratios and drop P3 lessons. Mocks follow the reconciled schedule in §13: 4 full-length PK attempts, including 1 full exam simulation.


---

## 17. Banking application scenarios mapped to the syllabus

These are framing scenarios for lessons and items. They are illustrative and are not claims about SBI's internal systems.

| # | Scenario | Syllabus nodes exercised |
|---|---|---|
| B1 | Customer-service chatbot answering product FAQs in multiple Indian languages | S2.A.1–3, S2.B.1–3, S3.C.3, S4.B.3 |
| B2 | RAG assistant for branch staff over RBI circulars and internal policies; superseded circulars must not be cited | S2.B.1–3 (knowledge freshness), S1.B.3 (vector DB), S3.C.3 (citations) |
| B3 | Loan-document intelligence: OCR of KYC/ITR documents, field extraction to structured JSON | S2.B.2 (ingestion), S2.A.2 (structured output), S3.A.3 (JSON/XML), S1.B.1 (data quality) |
| B4 | Credit-underwriting decision support with human approval (maker-checker) | S2.C.2 (HITL), S3.C.3 (approval steps), S2.D.1 (explainability, fairness), S1.C.3 (metrics) |
| B5 | Fraud-alert triage agent that queries transaction systems via tools | S2.C.1 (tool calling), S2.C.3 (MCP), S4.A.4 (excessive agency, insecure tool use), S4.A.5 (least privilege, audit logs) |
| B6 | Real-time card-fraud scoring vs overnight batch credit scoring | S1.B.4, S3.A.4, S1.C.3 (precision/recall trade-off), S4.C.4 (availability) |
| B7 | Exposing an ML model to core banking via an API gateway with OAuth 2.0 and rate limits | S3.B.2, S3.B.3, S3.B.5, S4.A.1 |
| B8 | Integrating a legacy SOAP service with a new REST/JSON microservice through MuleSoft-style API-led connectivity | S3.B.1, S3.B.3, S3.B.4 |
| B9 | Payment API retries without double debit | S3.A.5 (idempotency, retries), S1.B.2 (ACID) |
| B10 | Prompt-injection attempt hidden in an uploaded customer document | S4.A.4, S2.D.2, S4.B.3 |
| B11 | PII masking in chatbot logs to comply with the DPDP Act | S4.A.5, S3.A.5 (logging), S2.D.1 (privacy) |
| B12 | Accessible net-banking AI assistant for visually impaired users (WCAG) | S3.C.2, S3.C.1 |
| B13 | On-premises small language model vs proprietary API under data-residency constraints | S2.A.4, S4.C.1 |
| B14 | DR drill for the AI platform: RPO/RTO targets and backups | S4.C.4 |
| B15 | UAT of a GenAI complaint-classification system with non-deterministic outputs | S4.B.1, S4.B.3, S2.A.3 |
| B16 | Kubernetes deployment of an inference service with a canary rollout via CI/CD | S4.C.2, S4.C.3 |
| B17 | Event-driven alerting: transaction events on a Kafka topic consumed by an AML scoring service | S3.B.3, S3.B.4, S1.B.4 |
| B18 | Responsible-AI review of a loan model for bias against protected groups, framed with RBI FREE-AI awareness | S2.D.1, S2.D.2 |

---

## 18. Source register, assumptions, limitations and open questions

### 18.1 Source register

The complete register is `source_register.csv`, with 82 entries. SRC-043 to SRC-082 are the references for the Stage 1 diagnostic items. Each has a URL, year, provenance class, access status and what it was used for. The core sources:

| ID | Source | Provenance | Status |
|---|---|---|---|
| SRC-001 | SBI Advt CRPD/SCO/2026-27/31 (official sbi.bank.in URL) | Primary official | Full text verified |
| SRC-003 | SBI SCO Acquaint Yourself booklet (2021) | Primary official | 2 samples |
| SRC-004 / SRC-027 + SRC-028 / SRC-006 | GATE DA 2026 / 2024 paper and key / 2025 | Official / official / third-party host of official | 195 Q analysed |
| SRC-029 to SRC-033 | NIELIT archive and Scientist B papers 2024, 2023 (ICERT), 2022 (MeitY, scanned), 2021 (STQC) | Primary official | 209 Q analysed; 2022 not machine-readable |
| SRC-034 | ISRO SC (CS) 2023 paper | Primary official | 74 Q analysed |
| SRC-036 | IBPS CRP SPL-XVI detailed notification | Primary official | Pattern verified (pp. 13–15) |
| SRC-037 / SRC-038 | SEBI Grade A 2024 IT Phase II handout and careers page | Primary official | Format verified |
| SRC-016 / SRC-018 | MCP architecture / RBI FREE-AI press release | Primary official | Accessed |
| SRC-017, SRC-040, SRC-041 | OWASP Top 10 for LLM Apps 2025; LLM01; LLM06 (genai.owasp.org) | Primary official | Accessed in v1.1.1 |
| SRC-021 | RBI FREE-AI report details page (Sutras, pillars, chair) | Primary official | Accessed in v1.1.1; full PDF not read |
| SRC-022 / SRC-023 / SRC-025 | NIST SP 800-145 / RFC 6749 §1 / WCAG 2.2 | Primary standard | Accessed in v1.1.1 |
| SRC-024 | RFC 9110 | Primary standard | Partial: sections 9.2 and 15 not retrievable; cross-checked via SRC-042 |
| SRC-026 | Memory-based compilations | Unverified | Deliberately excluded |

### 18.2 Assumptions

- **A-01:** the DM pattern, which SBI calls "tentative", will hold.
- **A-02:** the learner is eligible. **No section is presumed mastered**; the diagnostic decides.
- **A-03:** the study budget is 90 min × 5 weekdays plus 240 min × 2 weekend days, or 15.5 h a week (user-confirmed).
- **A-04:** the exam falls 3–8 weeks from 4 Dec 2026.
- **A-05:** SBI questions are in English. The medium is unresolved (U-08).
- **A-06:** questions are spread evenly within a section. This is the neutral prior only.

### 18.3 Limitations

- There is no SBI DM PK previous-year paper. Every SBI-specific pattern claim is a hypothesis.
- NIELIT and ISRO are strong potential format comparators, but their similarity to SBI DM is provisional: SBI has not published the DM question format.
- Cognitive levels for both micro-topics and external items are rule-based, and need a human calibration pass.
- There are no answer keys for the NIELIT-family or ISRO papers. They are used only for question-pattern and concept-mapping evidence, never as verified answer keys. ISRO is analysed only to Q74, and NIELIT 2024 only Q28–80.
- GATE 2025 item types were inferred from wording.
- The MeitY 2022 paper was not analysed (scanned). The 2016–2018 NIELIT papers are queued.
- The IBPS IT Officer PK syllabus and option count are not in SRC-036.
- S2 has no external calibration.
- **Primary-source gate before authoring lessons and items** (v1.1.1 status):
  - Done: OWASP LLM Top 10 2025 plus LLM01 and LLM06 pages; RFC 6749 §1; NIST SP 800-145; WCAG 2.2 core criteria; RBI FREE-AI Sutras and pillars.
  - Still open: RFC 9110 §9.2 and §15 (fetch failed; read directly); the full FREE-AI report PDF; the remaining OWASP entries; WCAG SC 3.3.8.
  - Rule: an item may cite only a source marked ACCESSED for the specific fact it tests.

### 18.4 Open questions for the user

1. Confirm the expected exam date once the call letter arrives.
2. Review the Stage 1 diagnostic dataset (`diagnostic/`) for quality before any bulk item generation.
3. Decide whether the queued NIELIT 2016–2018 papers and OCR of the 2022 scan are worth the time, given they predate GenAI and would add mainly S1 evidence.

### 18.5 Change control

- Any change to official facts must cite a new SBI document and bump the package version.
- Hypotheses are updated in place with a dated note.
- Every v1.0 → v1.1 change is in `CHANGELOG.md`.
