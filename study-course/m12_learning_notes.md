# Module M12: Responsible AI, Bias, Privacy and Safe Use (learning notes)

**Course:** SBI Deputy Manager (Data Scientist) personal study course, Professional Knowledge paper
**Module:** M12. Position 12 of 21 in the canonical order and **third** in the recommended study sequence, after M09 and M11 (see `course_structure.md` §5.2)
**Official scope:** Section ii, subsection S2.D: bullets S2.D.1 and S2.D.2 (11 microtopics)
**Version:** m12 v1 (draft), 5 December 2026. Fast-moving facts are dated "as of 2026-12-05".
**Status:** DRAFT_FOR_REVIEW. The academic package v1.1.1 governs content; the study-first policy (`policy/revision_rules_effective.json`) governs how you use it. The official SBI syllabus (SRC-001) is the final authority.

---

## How to use these notes

1. **Check the prerequisites (below).** Everything this module needs was taught in M09 or is taught here. No other module is needed first.
2. **Study one lesson at a time.** Each lesson is one microtopic and carries its ID, for example `S2.D.1.01`.
3. **Finish the unit.** Each unit (one official bullet) ends with a comparison table, misconceptions, banking applications and a revision summary.
4. **Then practise.** Open `m12_practice_questions.json` and take the set for that unit. Check answers in `m12_answer_key.md` only after you finish the set.
5. **Log every miss** with an error tag (`CONCEPT_GAP`, `CONFUSION_BETWEEN_SIMILAR_TERMS`, `MISREAD_QUESTION`, `CALCULATION_SLIP`, `TIME_PRESSURE_GUESS`, `OVERTHINKING_CHANGED_CORRECT`, `OUT_OF_SYLLABUS_UNKNOWN`).

**References to other modules.** When a lesson mentions another module (for example "classification metrics in M05" or "AI governance in M13"), it is a forward pointer for context only. Nothing in this module requires you to study that module first. Where a Section i idea is needed (for example the true positive rate), it is explained here in a short box.

### Label legend

Labels are the same as in M09: `[FACT · SRC-xxx]` (stated in an inspected source), `[EXPLANATION]` (the author's teaching explanation), `[ILLUSTRATIVE]` (invented example), `[DERIVED]` (arithmetic on sourced facts), `[VERSIONED as of 2026-12-05]` (fast-moving fact), `[DESIGN]` (a course choice), `[HYPOTHESIS]` (untested inference about the exam), `[FLAG]` (not fully supported; treat with caution). Badges: `EXPLICIT`, `IMPLIED`, `SUPPORTING`, `OPTIONAL · MANAGER SYLLABUS`.

**Framework neutrality.** Responsible-AI vocabulary differs between bodies. This module uses several sources (NIST, Google, Fairlearn, OWASP, the DPDP Act, RBI) and says whose term each one is. No single framework's list or metric is presented as the universal standard. Indian law (the DPDP Act 2023) and RBI material are named as such; foreign material (NIST, the EU AI Act) is used for general concepts only and is not an SBI or RBI requirement. Named frameworks and regulations (NIST AI RMF, EU AI Act, DPDP Act, RBI FREE-AI) are listed in the **Manager** syllabus, so no DM practice question here requires recalling a framework's name, sections or lists; questions test the general principles.

### Exam facts that frame this module

- `[FACT · SRC-001]` Section ii (Generative AI, RAG and Agentic AI Fundamentals) has 20 questions and 33 marks. There is no negative marking and no calculator.
- `[FACT · research_findings.md §3]` No analysed external paper has a Section ii question. Every question here is authored from primary sources.
- `[DESIGN]` SBI publishes no topic weightage. Nothing here claims how many questions a topic will get.

---

## Prerequisites

`[DESIGN]` The package graph (`prerequisite_graph_design_D03`) says S2.D.1 depends on S2.A.3 (hallucination and its mitigation), and S2.D.2 depends on S2.D.1 (Unit 1 of this module). You studied S2.A.3 in M09. Lessons this module builds on:

| Idea used here | Where you learned it |
|---|---|
| Hallucination and grounding | M09 Lessons 3.1 and 3.2 (S2.A.3.01, S2.A.3.02) |
| System instructions and why they are not a security boundary | M09 Lesson 1.4 (S2.A.1.02), M11 Lesson 2.4 (S2.C.2.04) |
| Guardrails, PII redaction, least privilege | M11 Lesson 2.4 (S2.C.2.04) |
| Human-in-the-loop, human-on-the-loop, escalation | M11 Lessons 2.1 and 2.2 (S2.C.2.01, S2.C.2.02) |
| Supervised learning, labels and features | M09 Bridge 0.1 (BR-M09, S1.C.1.01) |

If one of these feels unclear, re-read that lesson. All of them are already available to you.

---

## Module map

| Unit | Official bullet (verbatim, SRC-001) | Lessons (microtopic IDs, in teaching order) | Est. minutes (package) |
|---|---|---|---|
| 1 | S2.D.1 "Fairness, transparency, explainability, privacy, safety and human oversight" | S2.D.1.01 to .06, (.07 optional) | 115 |
| 2 | S2.D.2 "Bias, toxicity, sensitive-information leakage and appropriate use of AI" | S2.D.2.01 to .04 | 70 |
| | **Total** | **11 microtopics**: 10 explicit core, 1 optional Manager-syllabus box (S2.D.1.07, RBI FREE-AI; package tier P3 supporting, not in DM scope) | **185** |

`[DESIGN]` Lessons follow the ID order, which already runs from principles (Unit 1) to the specific harms and controls (Unit 2). RBI's FREE-AI framework (S2.D.1.07) is not named in any DM bullet and is named in the Manager syllabus, so, following your diagnostic ruling, it is an optional box with no questions at the end of Unit 1.

---
## Unit 1. Fairness, transparency, explainability, privacy, safety and human oversight (S2.D.1)

Official bullet S2.D.1 (verbatim, SRC-001): "Fairness, transparency, explainability, privacy, safety and human oversight"

### Unit learning objectives

- Compute and compare two group-fairness notions on a small example.
- Explain what transparency documents such as model cards contain and why AI use is disclosed.
- Classify an explanation method as global or local, intrinsic or post-hoc.
- Apply data minimisation, consent, purpose limitation and storage limitation to an AI use case, with awareness of India's DPDP Act 2023.
- Describe harmful-output prevention and robustness, and design oversight with override and escalation.

### The big picture

`[FACT · SRC-086]` The NIST AI Risk Management Framework lists the characteristics of trustworthy AI as: valid and reliable; safe; secure and resilient; accountable and transparent; explainable and interpretable; privacy-enhanced; and fair with harmful bias managed. `[EXPLANATION]` The official bullet names six of these ideas (fairness, transparency, explainability, privacy, safety, oversight). NIST is one well-known framework, used here as a map; it is not an Indian or SBI requirement. RBI's own framework (FREE-AI) is in an optional Manager-syllabus box at the end of the unit.

| Principle | Question it answers `[EXPLANATION]` | Typical control |
|---|---|---|
| Fairness | Does the system treat groups equitably? | Group metrics, bias mitigation |
| Transparency | Do people know AI is used and how it was built? | Disclosure, model cards |
| Explainability | Can a decision be explained? | Interpretable models, local or global explanations |
| Privacy | Is personal data used lawfully and minimally? | Consent, minimisation, redaction |
| Safety | Can it cause harm or break under stress? | Filters, testing, robustness |
| Human oversight | Who is accountable and can intervene? | Approval, override, escalation |

---

### Lesson 1.1 · S2.D.1.01 · Fairness: protected attributes, group fairness notions (demographic parity, equal opportunity) · `EXPLICIT` · P1 · max L4 · banking context

**Learning objectives**
- Define a protected (sensitive) attribute.
- Compute demographic parity and equal opportunity on a small table.
- Choose between them for a scenario and state each one's limitation.

**Protected attributes** `[EXPLANATION]` A protected or sensitive attribute is a personal characteristic on which unfair treatment is unacceptable or unlawful, such as gender, religion, caste or disability. `[FACT · SRC-150]` Hardt, Price and Srebro frame fairness as "a criterion for discrimination against a specified sensitive attribute in supervised learning". `[EXPLANATION]` Simply deleting the attribute does not guarantee fairness, because other features (PIN code, surname, type of phone) can act as **proxies** for it.

> **Box: the true positive rate (a Section i idea, explained here).** For a yes/no model, take everyone who truly belongs to the positive class (for example, applicants who would repay). The **true positive rate (TPR)** is the share of them that the model predicts positive. If 50 applicants would repay and the model approves 40 of them, TPR = 40/50 = 80%. The full set of classification metrics is a Section i topic (module M05); this is all you need here.

**Two group-fairness notions**

| Notion | Definition | Source |
|---|---|---|
| Demographic parity | The chance of a positive prediction is the same for every group, regardless of the true label | `[FACT · SRC-144]` Google: an applicant's "chance of being admitted to the university doesn't vary by demographic group". `[FACT · SRC-147]` Fairlearn: predictions "independent of membership in a sensitive group" |
| Equal opportunity | Among people who truly have the preferred label, the chance of a positive prediction is the same for every group (equal TPR) | `[FACT · SRC-145]` Google: people with the preferred label "have an equal chance of being admitted". `[FACT · SRC-147]` Fairlearn: "a relaxed version of equalized odds that only considers conditional expectations with respect to positive labels" |

`[FACT · SRC-147]` **Equalized odds** is the stricter cousin: the model should perform equally well for different groups, meaning the prediction "is conditionally independent of the sensitive feature A given the label Y" (equal true positive rates and equal false positive rates). `[FACT · SRC-149]` The Mehrabi et al. survey states the same: equal opportunity means "the protected and unprotected groups should have equal true positive rates".

**Worked example (L4)** `[ILLUSTRATIVE]` A loan model scores 200 applicants: 100 in group A, 100 in group B.

| | Group A | Group B |
|---|---|---|
| Applicants | 100 | 100 |
| Would truly repay | 60 | 30 |
| Approved | 30 | 30 |
| Approved among those who would repay | 30 | 24 |

- Demographic parity: approval rate A = 30/100 = 30%; B = 30/100 = 30%. **Satisfied.** `[DERIVED]`
- Equal opportunity: TPR A = 30/60 = 50%; TPR B = 24/30 = 80%. **Not satisfied**: a creditworthy applicant in A is much less likely to be approved. `[DERIVED]`

`[FACT · SRC-144]` Google notes that demographic parity "does not take the distribution of predictions for each demographic group" into account and so "can overlook differences in the qualifications of individuals within each group". `[FACT · SRC-145]` Equal opportunity "allows the model's ratio of positive to negative predictions to vary across demographic groups", but "it is designed for use cases where there is a clear-cut preferred label". `[FACT · SRC-145]` Google also notes that a model can satisfy both notions at once in some cases. `[EXPLANATION]` Often, though, when base rates differ between groups (60% vs 30% above), meeting one notion forces a violation of the other, so choosing a metric is a policy decision, not a purely technical one.

**Which notion fits?** `[EXPLANATION]`
- When the goal is that qualified people are treated alike and the label is trustworthy (for example "repaid"), equal opportunity fits.
- When the label itself may carry past discrimination, or when access to an opportunity should be spread equally, demographic parity may be argued for.
- In both cases, document the choice and its trade-off (Lesson 1.2).

**Common mistakes**
- "Removing the protected attribute makes the model fair." Proxies remain.
- Confusing equal opportunity (equal TPR among the truly positive) with demographic parity (equal positive rate overall).
- Treating one metric as "the" fairness standard.

**Exam takeaways**
- Demographic parity = equal positive-prediction rate across groups.
- Equal opportunity = equal TPR across groups; equalized odds = equal TPR and equal FPR.
- The choice depends on context; different notions can conflict.

---

### Lesson 1.2 · S2.D.1.02 · Transparency: disclosure of AI use, documentation (model cards) · `EXPLICIT` · P1 · max L2

**Learning objectives**
- State what transparency means for an AI system.
- List what a model card contains.

**Concept** `[FACT · SRC-086]` NIST describes transparency as reflecting "the extent to which information about an AI system and its outputs is available" to the people interacting with it, and notes that "accountability presupposes transparency". NIST also separates three ideas: transparency answers "what happened", explainability answers "how" a decision was made, and interpretability answers "why" it was made in context.

**Disclosure of AI use** `[FACT · SRC-159]` Anthropic's Usage Policy (effective 12 Nov 2026) requires that "consumer-facing chatbots or AI agents that communicate directly with external users must disclose to users that they are interacting with AI rather than a human", at a minimum at the beginning of each session or in the interface. For high-risk uses such as decisions about finances, the person who receives advice or is the subject of a decision "must be clearly told that AI was used to produce it". `[VERSIONED as of 2026-12-05]` `[EXPLANATION]` This is one provider's policy, not law, but it shows the common rule: people should know when they are dealing with AI.

**Documentation: model cards** `[FACT · SRC-151]` Mitchell et al. (FAT* 2019) proposed model cards: short documents accompanying trained models that provide benchmarked evaluation in a variety of conditions, including across demographic groups, and that disclose the context in which a model is intended to be used.

| Model card section `[EXPLANATION]` | Example for a loan-default model `[ILLUSTRATIVE]` |
|---|---|
| Model details | Gradient-boosted trees, version 3.2, owner: credit risk analytics |
| Intended use and out-of-scope uses | Retail personal loans up to ₹10 lakh; not for business loans |
| Training and evaluation data | 2021–2025 applications; known gaps (few rural applicants) |
| Metrics, overall and by group | AUC overall and by gender and region; TPR by group |
| Ethical considerations and limitations | Proxy risk from PIN code; review needed after policy changes |

**Common mistakes**
- Thinking transparency means publishing source code. It means giving the right information to the right people.
- Confusing a model card (documents a model) with a privacy notice (documents data use).

**Exam takeaways**
- Transparency = information about the system and its outputs is available; it underpins accountability.
- Disclose AI use to users; model cards document intended use, data, metrics by group and limitations.

---

### Lesson 1.3 · S2.D.1.03 · Explainability: global vs local, intrinsic vs post-hoc; SHAP and LIME (named in Manager syllabus) · `EXPLICIT` · P1 · max L4 · banking context

**Learning objectives**
- Classify an explanation as global or local, and a model or method as intrinsic or post-hoc.
- Choose an explanation approach for a scenario.

**Two distinctions** `[FACT · SRC-152]` From Molnar's *Interpretable Machine Learning*:

| Distinction | Meaning | Examples (SRC-152) |
|---|---|---|
| **Intrinsic** (interpretable by design) | "we train inherently interpretable models" | Linear and logistic regression, decision trees, decision rules |
| **Post-hoc** | "we use an interpretability method after the model is trained" | Methods applied to any trained model |
| **Local** | "Local interpretation methods explain individual predictions" | Counterfactual explanations, Shapley values, LIME, SHAP |
| **Global** | "Global methods describe the average behavior of a machine learning model across a dataset" | Permutation feature importance, partial dependence plots, surrogate models |

`[FACT · SRC-152]` Post-hoc methods can be **model-agnostic** ("we ignore what's inside the model and only analyze how the model output changes") or **model-specific** (for example saliency maps for neural networks). The book notes that the lines blur in practice. `[FACT · SRC-083]` The same source places LIME, Shapley values and counterfactual explanations among local methods and permutation feature importance and partial dependence among global ones.

`[EXPLANATION]` **SHAP and LIME** are two popular post-hoc, model-agnostic, local methods: each assigns contributions to features for one prediction. They are named in the Manager syllabus of the same notification; for DM, know the categories above. DM practice questions in this course test the categories, not these tool names.

**Worked example (L4)** `[ILLUSTRATIVE]`

| Need | Type of explanation | Why |
|---|---|---|
| A declined applicant asks why | Local | One decision; for example "debt-to-income ratio above the limit was the main factor" or a counterfactual "approved if monthly EMI were ₹4,000 lower" |
| The model-risk team asks which features drive the model overall | Global | Average behaviour across the portfolio |
| Regulators want a model whose logic can be read directly | Intrinsic | A scorecard or shallow tree may be preferred over a complex model with post-hoc explanations |

**Explainability is not hallucination-proof** `[EXPLANATION]` Linking back to M09 Lesson 3.1: if you ask an LLM to "explain its reasoning", the text it returns is generated output, not a guaranteed record of how the answer was computed. Treat it as a claim to verify.

**Common mistakes**
- Calling feature importance across the whole dataset a "local" explanation.
- Assuming post-hoc means less accurate. It means the method is applied after training.
- Treating an LLM's self-explanation as a faithful account of its computation.

**Exam takeaways**
- Local = one prediction; global = whole model.
- Intrinsic = interpretable by design; post-hoc = method applied after training (model-agnostic or model-specific).

---

### Lesson 1.4 · S2.D.1.04 · Privacy: PII, data minimisation, consent, purpose limitation; DPDP Act 2023 awareness · `EXPLICIT` · P1 · max L4 · banking context

**Learning objectives**
- Identify personal data in an AI pipeline.
- Apply minimisation, consent and purpose limitation.
- Recall the key roles and duties under India's DPDP Act 2023 at awareness level.

**Personal data and PII** `[FACT · SRC-153]` The Digital Personal Data Protection Act, 2023 (Act 22 of 2023) defines personal data as "any data about an individual who is identifiable by or in relation to such data". `[EXPLANATION]` PII (personally identifiable information) is the common industry term: name, mobile number, PAN, Aadhaar number, account number, address, and combinations that identify a person.

**DPDP Act roles** `[FACT · SRC-153]`

| Role | Meaning (s. 2) |
|---|---|
| Data Principal | The individual to whom the personal data relates |
| Data Fiduciary | Any person who "determines the purpose and means of processing of personal data" (a bank is a Data Fiduciary for its customers' data) |
| Data Processor | Any person who "processes personal data on behalf of a Data Fiduciary" (for example a cloud or AI vendor) |

**Core principles in the Act** `[FACT · SRC-153]`
- **Lawful purpose and grounds** (s. 4): process only for a lawful purpose, on the basis of consent or certain legitimate uses.
- **Notice** (s. 5): a consent request must be accompanied or preceded by a notice describing the data and purpose.
- **Consent** (s. 6(1)): "free, specific, informed, unconditional and unambiguous with a clear affirmative action", and "limited to such personal data as is necessary for such specified purpose".
- **Security** (s. 8(5)): "reasonable security safeguards to prevent personal data breach".
- **Erasure** (s. 8(7)): erase once it is reasonable to assume the specified purpose is no longer being served, or on withdrawal of consent, unless law requires retention.
- **Rights** (ss. 11–14): access to a summary of data processed, correction and erasure, grievance redressal, nomination.
- **Penalties** (Schedule): up to ₹250 crore for failing to take reasonable security safeguards. A Data Protection Board of India (s. 18) inquires into breaches.

`[DESIGN]` The DM microtopic names "DPDP Act 2023 awareness", while detailed frameworks and regulations (including the DPDP Act) are named in the Manager syllabus. So DM practice questions in this course test the general privacy principles (minimisation, purpose limitation, consent, storage limitation, security), not recall of the Act's sections, roles or penalties. The details above are for awareness.

`[FLAG]` Many provisions of the Act commence on staggered dates under the DPDP Rules. Know the principles; do not memorise commencement dates from these notes.

**Data minimisation and purpose limitation** `[EXPLANATION]` Collect and keep only the data needed for the stated purpose, and do not reuse it for an unrelated purpose without a fresh lawful basis. **Storage limitation**: do not keep personal data longer than the purpose needs; `[FACT · SRC-153]` the Act's erasure duty (s. 8(7)) is an example of this principle. `[FACT · SRC-086]` NIST lists data-minimising methods "such as de-identification and aggregation" and privacy-enhancing technologies among the ways to build privacy-enhanced AI.

**Worked example (L4)** `[ILLUSTRATIVE]` A team wants to fine-tune a complaint-classification model on three years of chat transcripts.
1. Purpose: classify complaints. Does the model need names, account numbers or PAN? No. **Redact** them before training (minimisation).
2. Were customers told their chats could be used for model training? Check the notice and consent; if training was not a stated purpose, get legal review before reuse (purpose limitation).
3. Keep the redacted dataset only as long as needed; secure it; record who has access.
4. Send data to an external model provider only under a contract that makes it a Data Processor acting on the bank's instructions.

**Common mistakes**
- "The data is internal, so privacy rules do not apply." They apply to processing, wherever it happens.
- Treating consent as unlimited. It is tied to a specified purpose and the data necessary for it.
- Keeping training copies forever "in case they are useful".

**Exam takeaways**
- Minimise, tie use to a stated purpose, obtain valid consent or another lawful basis, secure and erase.
- DPDP roles: Data Principal, Data Fiduciary, Data Processor; consent must be free, specific, informed, unconditional and unambiguous.

---

### Lesson 1.5 · S2.D.1.05 · Safety: harmful output prevention, robustness · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Name the layers that prevent harmful output.
- Define robustness and design tests for it.

**Safety** `[FACT · SRC-086]` NIST describes safe AI systems as those that should "not under defined conditions, lead to a state in which human life, health, property, or the environment is endangered", and says safe operation benefits from the ability to have human intervention in systems that deviate from intended functionality.

**Harmful output prevention: layers** `[EXPLANATION]`

| Layer | What it does | Source |
|---|---|---|
| Model-level safety training | The provider trains the model to refuse clearly harmful requests | `[EXPLANATION]` Vendor-specific; not under your control |
| Input screening | Classify user input before it reaches the main model | `[FACT · SRC-135]` Anthropic suggests a lightweight model as a "harmlessness screen" |
| Output moderation | Classify the model's reply before showing it | `[FACT · SRC-155]` OpenAI's moderation models "identify harmful content in text and images" and return a `flagged` value, per-category flags and category scores between 0 and 1 `[VERSIONED as of 2026-12-05]` |
| Safeguard model for both | One classifier checks prompts and responses against a taxonomy | `[FACT · SRC-156]` Llama Guard (Meta, 2023) is "an LLM-based input-output safeguard model" with a safety risk taxonomy used for both prompts and responses |
| Application rules | Topic restriction, permissions, human approval for risky actions | M11 Lesson 2.4 |

**Robustness** `[FACT · SRC-086]` NIST (citing ISO/IEC TS 5723:2022) defines robustness or generalizability as the "ability of a system to maintain its level of performance under a variety of circumstances", and resilience as the ability to "withstand unexpected adverse events or unexpected changes in their environment or use". `[FACT · SRC-040]` For LLMs, a key robustness threat is prompt injection, where crafted input changes the model's behaviour.

**Testing for robustness** `[EXPLANATION]`
- Typos, Hinglish and regional-language input, very long input.
- Paraphrased versions of the same question: do answers stay consistent?
- Adversarial (red-team) prompts: injection attempts, requests for prohibited content.
- Data drift: does performance hold on this month's data, not only last year's?

**Common mistakes**
- Relying only on the provider's safety training.
- Testing only on clean, typical inputs.
- Treating a moderation score as a final verdict; thresholds must be tuned and reviewed.

**Exam takeaways**
- Safety = not endangering life, health, property or environment; layered prevention (input screen, output moderation, app rules, humans).
- Robustness = performance maintained under varied circumstances; test with noisy, paraphrased and adversarial inputs.

---

### Lesson 1.6 · S2.D.1.06 · Human oversight: accountability, override and escalation · `EXPLICIT` · P1 · max L3 · banking context

**Learning objectives**
- State who is accountable for an AI-assisted decision.
- List the abilities a human overseer needs.

**Accountability** `[FACT · SRC-159]` For high-risk recommendations (for example decisions about finances), Anthropic's Usage Policy requires that "a qualified person must meaningfully review a High-risk AI Recommendation, with the authority to change or modify it", and that this person "remains responsible for the accuracy and appropriateness of what is delivered or decided". `[FACT · SRC-086]` NIST's GOVERN function asks organisations to "define and differentiate roles and responsibilities for human-AI configurations and oversight of AI systems". `[EXPLANATION]` The principle: an AI system is never the accountable party. A named role is.

**What an overseer must be able to do** `[FACT · SRC-160]` Article 14 of the EU AI Act (an EU law, used here only as a clear statement of general principles) says people overseeing high-risk AI should be able to:
1. understand the system's capacities and limitations and monitor its operation;
2. remain aware of the tendency of "automatically relying or over-relying on the output" (automation bias, Lesson 2.4);
3. correctly interpret the output;
4. decide not to use the system, or "disregard, override or reverse the output";
5. intervene or interrupt the system "through a 'stop' button or a similar procedure".

**Override and escalation in practice** `[ILLUSTRATIVE]`
- A credit officer can override a model's "decline" with a recorded reason; overrides are reviewed monthly for patterns.
- A chatbot escalates to a human agent when the customer asks, when confidence is low, or when a complaint mentions fraud.
- A kill switch lets operations disable an AI feature quickly if it misbehaves.

`[EXPLANATION]` Oversight that is only a rubber stamp (approving every recommendation in seconds) is not meaningful oversight. Track override rates and review time.

**Common mistakes**
- "The model decided" as an answer to "who is accountable?"
- An override button that nobody is trained or authorised to use.

**Exam takeaways**
- A named, qualified human stays accountable.
- Overseers need understanding, awareness of over-reliance, correct interpretation, override and stop.

---

> **Optional · Manager syllabus · S2.D.1.07 · RBI FREE-AI framework (Aug 2025): 7 Sutras, 6 pillars, 26 recommendations** · `OPTIONAL · MANAGER SYLLABUS` · package tier P3 SUPPORTING; recognition only
>
> `[DESIGN]` FREE-AI is **not named in any DM official bullet**. The package marks this microtopic `in_dm_official_scope = N` (supporting, "not named for DM"), and the Manager syllabus of the same notification names it under "Frameworks and Regulations: ... RBI guidelines on AI/ML (FREE-AI)". Following your diagnostic ruling that FREE-AI is Manager-only material, it sits in this optional box: not required for DM readiness, no DM practice questions, excluded from the readiness score. The package file is unchanged.
>
> `[FACT · SRC-018]` In August 2025 RBI released the report of the committee on a "Framework for Responsible and Ethical Enablement of Artificial Intelligence (FREE-AI) in the Financial Sector": "7 Sutras" as foundational principles and "26 actionable recommendations under six strategic pillars". `[FACT · SRC-021]` Sutras: Trust is the Foundation; People First; Innovation over Restraint; Fairness and Equity; Accountability; Understandable by Design; Safety, Resilience and Sustainability. Pillars: Infrastructure, Policy, Capacity, Governance, Protection, Assurance.
>
> Recognition-level takeaway: RBI's own responsible-AI framework for finance echoes this unit's principles (fairness, understandability, accountability, safety). `[FLAG]` The full report PDF could not be read from this course's environment.

---

### Unit 1 comparisons

| Pair | Difference |
|---|---|
| Demographic parity vs equal opportunity | Equal positive rate overall vs equal TPR among the truly positive (SRC-144, SRC-145) |
| Equal opportunity vs equalized odds | Equal TPR vs equal TPR and FPR (SRC-147) |
| Transparency vs explainability vs interpretability | What happened vs how vs why (SRC-086) |
| Local vs global explanation | One prediction vs whole model (SRC-152) |
| Intrinsic vs post-hoc | Interpretable by design vs method applied after training (SRC-152) |
| Data Fiduciary vs Data Processor | Decides purpose and means vs processes on its behalf (SRC-153) |
| Robustness vs resilience | Performance under varied conditions vs withstanding unexpected adverse events (SRC-086) |

### Unit 1 misconceptions checklist

- [ ] Dropping the protected attribute makes a model fair. (Proxies.)
- [ ] One fairness metric is the standard. (Context decides; notions can conflict.)
- [ ] A model card is a privacy notice. (It documents the model.)
- [ ] Feature importance over the dataset is a local explanation. (Global.)
- [ ] Consent covers any future use. (Specified purpose only.)
- [ ] The provider's safety training is enough. (Layer your own controls.)
- [ ] The model is accountable. (A named person is.)

### Banking applications `[ILLUSTRATIVE]`

- **Credit scoring:** TPR by gender and region checked each quarter; local explanations for declined applicants; officer override with reasons.
- **Chatbot:** AI disclosure at session start; output moderation; escalation to a human on request.
- **Model inventory:** a model card for every production model, reviewed by model risk management.
- **Analytics on customer data:** redact before training; purpose and consent checked against the DPDP Act.

### Unit 1 revision summary

- Fairness: protected attributes and proxies; demographic parity, equal opportunity, equalized odds.
- Transparency: disclosure of AI use; model cards.
- Explainability: local or global; intrinsic or post-hoc.
- Privacy: minimisation, consent, purpose limitation; DPDP Act roles, duties and rights.
- Safety: layered harmful-output prevention; robustness testing.
- Oversight: accountable person; understand, interpret, override, stop.
- (Optional, Manager syllabus) FREE-AI: 7 Sutras, 6 pillars, 26 recommendations.

---
## Unit 2. Bias, toxicity, sensitive-information leakage and appropriate use of AI (S2.D.2)

Official bullet S2.D.2 (verbatim, SRC-001): "Bias, toxicity, sensitive-information leakage and appropriate use of AI"

### Unit learning objectives

- Diagnose the source of bias in a dataset or model and pick a mitigation stage.
- Explain toxicity, how classifiers score it, and how moderation uses them.
- Find where sensitive information can leak in an LLM application and close each path.
- Decide when AI should not be used, or should only assist a human.

### The big picture

`[EXPLANATION]` Unit 1 set the principles. Unit 2 covers four ways systems go wrong in practice and the controls for each:

| Harm | Where it comes from | Main controls |
|---|---|---|
| Bias | Data, labels, design choices, human use | Measure by group; pre-, in- or post-processing mitigation |
| Toxicity | Model output, user input | Classifiers, moderation, human review |
| Sensitive-information leakage | Prompts, logs, outputs, training data, system prompts | Redaction, access control, no secrets in prompts |
| Inappropriate use | Using AI where it should not decide | Acceptable-use policy, human decision, disclosure |

---

### Lesson 2.1 · S2.D.2.01 · Bias: sources (historical, sampling, measurement, label) and mitigation (pre-, in-, post-processing) · `EXPLICIT` · P1 · max L4 · banking context

**Learning objectives**
- Name and recognise four sources of bias.
- Match a mitigation technique to its stage.

**Sources of bias**

| Source | Definition | Banking example `[ILLUSTRATIVE]` |
|---|---|---|
| Historical | `[FACT · SRC-143]` "Historical bias occurs when historical data reflects inequities that existed in the world at that time." `[FACT · SRC-149]` It "can seep into from the data generation process even given a perfect sampling and feature selection" | Past loan approvals reflect old lending practices that disadvantaged some areas |
| Sampling (selection) | `[FACT · SRC-143]` Selection bias occurs "if a dataset's examples are chosen in a way that is not reflective of their real-world distribution"; sampling bias specifically "if proper randomization is not used during data collection" | A churn model trained only on customers who answered an app survey (mostly young urban users). Also: a credit model trained only on past approved loans, because rejected applicants never got a chance to repay (in credit scoring this is called the reject-inference or selective-labels problem) |
| Measurement | `[FACT · SRC-149]` "Measurement, or reporting, bias arises from how we choose, utilize, and measure particular features" | Using "number of digital transactions" as a measure of financial activity penalises cash-heavy rural customers |
| Label | `[EXPLANATION]` The target variable is a flawed proxy for what you really want, or labels were assigned inconsistently. A special case of measurement bias applied to the label | Using "loan was restructured" as the label for "customer was in financial distress": some distressed customers were never offered restructuring, so the label measures the bank's past actions as much as the customer's situation |

`[FACT · SRC-143]` Google's list also includes **automation bias** ("a tendency to favor results generated by automated systems over those generated by non-automated systems"), covered in Lesson 2.4, and **reporting bias**, where a dataset's frequencies do not reflect real-world frequencies. `[FACT · SRC-086]` NIST groups bias into systemic, computational and statistical, and human-cognitive, and notes each "can occur in the absence of prejudice, partiality, or discriminatory intent".

**Mitigation by stage** `[FACT · SRC-149]` The Mehrabi et al. survey: "Pre-processing techniques try to transform the data so that the underlying discrimination is removed"; in-processing techniques "modify and change state-of-the-art learning algorithms" to remove discrimination during training; post-processing "is performed after training by accessing a holdout set which was not involved during the training of the model".

| Stage | Examples |
|---|---|
| Pre-processing (data) | `[FACT · SRC-146]` Collect more data for under-represented groups ("the most straightforward way to address the problem is often to collect additional data"). `[FACT · SRC-148]` Fairlearn's CorrelationRemover "removes correlation between sensitive features and non-sensitive features through linear transformations". `[EXPLANATION]` Reweighting or resampling examples |
| In-processing (training) | `[FACT · SRC-146]` Adjust the loss function, for example MinDiff, which "aims to balance the errors for two different slices of data", or counterfactual logit pairing. `[FACT · SRC-148]` Fairlearn's reduction methods (ExponentiatedGradient, GridSearch) wrap a learner with fairness constraints |
| Post-processing (outputs) | `[FACT · SRC-150]` Hardt et al. "show how to optimally adjust any learned predictor so as to remove discrimination according to our definition". `[FACT · SRC-148]` Fairlearn's ThresholdOptimizer is a post-processing algorithm based on that paper. `[EXPLANATION]` Typically: different decision thresholds per group to equalise TPR |

**Worked example (L4)** `[ILLUSTRATIVE]` A fraud model flags 9% of transactions from senior citizens but 3% from others, and investigators find most senior-citizen flags are false alarms.
- Diagnose: is the training data mostly from younger, app-using customers (sampling)? Are "unusual" patterns defined relative to younger customers' behaviour (measurement)?
- Mitigate: add representative data (pre-processing); add a fairness constraint on false positive rates (in-processing); or, if retraining is not possible soon, adjust thresholds per segment and add human review (post-processing), documented in the model card.

**Common mistakes**
- Assuming bias needs prejudiced intent. It does not (SRC-086).
- Treating label bias as noise. It is systematic.
- Applying post-processing without documenting that thresholds differ by group.

**Exam takeaways**
- Historical, sampling, measurement and label bias; also reporting and automation bias.
- Pre-processing = fix data; in-processing = constrain training; post-processing = adjust outputs or thresholds.

---

### Lesson 2.2 · S2.D.2.02 · Toxicity: definition, classifiers, content moderation · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Define toxicity.
- Describe how classifiers support moderation, and their limits.

**Definition** `[FACT · SRC-154]` The Perspective API (Jigsaw) model card defines toxic as "a rude, disrespectful, or unreasonable comment that is likely to make people leave a discussion".

**Classifiers** `[EXPLANATION]` A toxicity classifier takes text and returns a score per category (for example harassment, hate, violence); the application compares scores with thresholds. `[FACT · SRC-155]` OpenAI's moderation output, for example, has a `flagged` decision, per-category booleans and `category_scores` from 0 to 1, with categories including harassment, hate, illicit, self-harm, sexual and violence (and sub-categories). `[VERSIONED as of 2026-12-05]` `[FACT · SRC-156]` Llama Guard classifies both prompts and responses against a safety risk taxonomy.

**Content moderation and its limits** `[FACT · SRC-154]` The Perspective model card lists "human-assisted moderation" (prioritising comments for human moderators) as an intended use and says "Perspective is not intended to be used for fully automated moderation". It reports that the model can predict "higher toxicity scores than it should for non-toxic examples mentioning the identity" (identity-term bias), and that "machine learning models will always make some mistakes".

`[EXPLANATION]` So in a bank's chatbot: block or rewrite high-scoring outputs, send borderline cases to a human queue, and monitor false positives on identity terms (for example a customer naming their community or religion in a legitimate complaint).

**Common mistakes**
- Treating a toxicity score as a fact. It is a probability-like estimate with errors.
- Fully automating moderation decisions on people.

**Exam takeaways**
- Toxic = rude, disrespectful or unreasonable content likely to make people leave a discussion (Perspective's definition).
- Classifiers score categories; moderation combines thresholds with human review; watch identity-term false positives.

---

### Lesson 2.3 · S2.D.2.03 · Sensitive-information leakage: PII in prompts/logs/outputs, memorisation, system-prompt leakage · `EXPLICIT` · P1 · max L4 · banking context

**Learning objectives**
- List the leakage paths in an LLM application.
- Choose controls for each path.

**Leakage paths**

| Path | Example `[ILLUSTRATIVE]` | Control |
|---|---|---|
| PII in prompts | Staff paste full customer records into a public chatbot | Approved tools only; redact before sending; data-processing contract |
| PII in logs | Full prompts with account numbers stored in plain-text logs | `[FACT · SRC-065]` OWASP: sanitisation, redaction and access control. Mask before logging; limit retention |
| PII in outputs | The assistant reveals another customer's details | Access control on retrieval (only this customer's data); output filters |
| Memorisation | A model fine-tuned on raw transcripts repeats a phone number from training data | `[FACT · SRC-157]` Carlini et al. showed "a training data extraction attack to recover individual training examples" from GPT-2, recovering "(public) personally identifiable information (names, phone numbers, and email addresses)", and found "larger models are more vulnerable than smaller models". Redact training data; do not fine-tune on raw PII |
| System-prompt leakage | A user tricks the bot into printing its instructions, which include an internal API key and a transaction limit | `[FACT · SRC-158]` OWASP LLM07: "the system prompt should not be considered a secret, nor should it be used as a security control". Keep secrets and permission logic out of prompts; enforce controls outside the model |

`[FACT · SRC-158]` OWASP lists the risks of a leaked system prompt as exposure of sensitive functionality (keys, credentials), internal rules (such as transaction limits), filtering criteria, and permissions and user roles. Its mitigations: separate sensitive data from system prompts; avoid relying on system prompts for strict behaviour control; use independent guardrails; enforce security controls independently of the LLM. `[EXPLANATION]` This repeats M11's lesson: rules that matter live in code, not in the prompt.

**Worked example (L4)** `[ILLUSTRATIVE]` An internal "policy assistant" for branch staff has three issues: (a) its system prompt contains a database password; (b) prompts are logged in full for debugging; (c) it was fine-tuned on raw email threads containing customer mobile numbers.
- (a) Remove the password; the retrieval service authenticates itself, not the prompt (SRC-158).
- (b) Mask PII before logging; restrict log access; set a retention period (SRC-065; DPDP security duty, Lesson 1.4).
- (c) Retrain on redacted data; test for memorised numbers with extraction probes (SRC-157).

**Common mistakes**
- "The system prompt is hidden, so secrets there are safe." It can be extracted.
- Forgetting logs and analytics copies when thinking about privacy.
- Assuming a model cannot repeat its training data.

**Exam takeaways**
- Leakage paths: prompts, logs, outputs, training data (memorisation), system prompts.
- Controls: redact and mask, access control, retention limits, no secrets in prompts, controls outside the model.

---

### Lesson 2.4 · S2.D.2.04 · Appropriate use of AI: acceptable-use policies, high-risk decisions, automation bias, when not to use AI · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Explain what an acceptable-use policy covers.
- Recognise high-risk decisions and automation bias.
- Decide when not to use AI, or when to use it only as an assistant.

**Acceptable-use policies** `[EXPLANATION]` An acceptable-use policy (AUP) says what an AI system may and may not be used for, by whom and under what controls. Providers publish AUPs for their models, and organisations write internal ones for staff (for example: approved tools, no customer data in public chatbots, human review of AI-drafted customer letters).

`[FACT · SRC-159]` Anthropic's Usage Policy (effective 12 Nov 2026) is one example. It defines high-risk uses as those that "can impact an individual's health, legal rights, finances, livelihoods, or access to housing, education, or essential services", and for them requires a qualified human-in-the-loop who reviews recommendations before they are delivered or used, and disclosure to the affected individual that AI was used. `[VERSIONED as of 2026-12-05]`

**Automation bias** `[FACT · SRC-143]` "a tendency to favor results generated by automated systems over those generated by non-automated systems". `[FACT · SRC-160]` The EU AI Act asks overseers to remain aware of the tendency of "automatically relying or over-relying on the output". `[EXPLANATION]` Counter-measures: show confidence and key factors; require the reviewer to record a reason; sample-check approvals; train staff on known failure modes; measure override rates.

**When not to use AI (or only to assist)** `[EXPLANATION]`
- The decision is high-stakes and cannot be explained or contested (loan rejection, account freezing): use AI to assist, with a human deciding.
- There is no reliable data or ground truth to test against.
- A simple rule or lookup is enough (exact balance, interest rate on a product): use deterministic code; an LLM adds hallucination risk (M09 Lesson 3.1).
- The error cost is high and errors cannot be caught before they reach the customer.
- Use would breach law, consent or the provider's AUP.

**Worked example (L4)** `[ILLUSTRATIVE]` Proposals:
1. Draft replies to customer emails for agents to edit: appropriate, with human review (assist).
2. Automatically reject loan applications whose LLM-summarised documents "look suspicious": not appropriate as an automatic decision; use as a flag for an officer, with explanation and an appeal route.
3. Tell customers their exact outstanding balance via an LLM that "remembers" it: inappropriate; fetch from the core system with deterministic code.
4. Summarise internal circulars for staff, with links to the source: appropriate, with citations and a disclaimer.

**Common mistakes**
- "AI is accurate on average, so it can decide alone." High-stakes individual decisions need a human.
- Using an LLM where a database query is the right tool.
- Rubber-stamp review (automation bias).

**Exam takeaways**
- AUPs set permitted uses and controls; high-risk decisions need a qualified human and disclosure.
- Automation bias = over-trust in automated output; counter it by design.
- Do not use AI where a deterministic lookup suffices, where stakes are high without human review, or where use breaches law or policy.

---

### Unit 2 comparisons

| Pair | Difference |
|---|---|
| Historical vs sampling bias | Inequity in the world captured faithfully vs non-representative selection of examples (SRC-143) |
| Measurement vs label bias | Flawed features vs flawed target |
| Pre- vs in- vs post-processing | Fix data vs constrain training vs adjust outputs (SRC-149) |
| Toxicity classifier vs moderation | A model that scores text vs the process that acts on scores, including humans (SRC-154) |
| Memorisation vs system-prompt leakage | Training data reproduced by the model vs instructions extracted at run time (SRC-157, SRC-158) |
| Assist vs decide | AI drafts or flags, a human decides vs AI decision applied directly |

### Unit 2 misconceptions checklist

- [ ] Bias requires intent. (No.)
- [ ] More data always removes bias. (Not if it has the same historical bias.)
- [ ] Toxicity scores are reliable enough for fully automatic action. (Perspective says not intended for that.)
- [ ] A hidden system prompt can hold secrets. (OWASP: not a secret, not a control.)
- [ ] Models never repeat training data. (Extraction attacks show they can.)
- [ ] If AI is usually right, reviewers can approve quickly. (Automation bias.)

### Banking applications `[ILLUSTRATIVE]`

- **Credit model review:** check for selection bias from training only on past approvals and for flawed proxy labels; per-group TPR; post-processing thresholds documented.
- **Customer chatbot:** output moderation, human queue for borderline replies, masked logs.
- **Staff AI policy:** approved tools only, no customer data in public chatbots, AI-drafted letters reviewed.
- **Fraud alerts:** AI flags, analysts decide; override reasons recorded to counter automation bias.

### Unit 2 revision summary

- Bias sources: historical, sampling, measurement, label; mitigation: pre-, in-, post-processing.
- Toxicity: definition, category scores, human-assisted moderation, identity-term false positives.
- Leakage: prompts, logs, outputs, memorisation, system prompts; redact, restrict, keep secrets out of prompts.
- Appropriate use: AUPs, high-risk decisions with a qualified human, automation bias, when not to use AI.

---

## Module M12 final revision sheet (one page)

| Topic | Remember |
|---|---|
| Fairness | Protected attributes and proxies; demographic parity = equal positive rate; equal opportunity = equal TPR; equalized odds adds FPR |
| Transparency | Information about the system and outputs available; disclose AI use; model cards |
| Explainability | Local (one prediction) vs global (whole model); intrinsic vs post-hoc |
| Privacy | Minimise; specified purpose; valid consent; secure; erase when the purpose is served; DPDP (awareness): Principal, Fiduciary, Processor |
| Safety | Layered prevention: input screen, output moderation, app rules, humans; robustness = performance under varied conditions |
| Oversight | Named accountable person; understand, interpret, override, stop |
| FREE-AI (optional, Manager syllabus) | RBI, Aug 2025: 7 Sutras, 6 pillars, 26 recommendations |
| Bias | Historical, sampling, measurement, label; pre-, in-, post-processing |
| Toxicity | Rude, disrespectful, unreasonable; classifiers + human review |
| Leakage | Prompts, logs, outputs, memorisation, system prompt; no secrets in prompts |
| Appropriate use | AUP; high-risk = qualified human + disclosure; automation bias; deterministic code where it suffices |

---

## Sources cited in this module

All IDs resolve in the source register (`academic-handoff/source_register.csv`). Existing sources reused: SRC-001, SRC-018, SRC-021, SRC-040, SRC-065, SRC-083, SRC-086, SRC-135. New sources added for this module: SRC-143 to SRC-160 (see `m12_content_manifest.json` → `sources` for what each supports and how it was accessed).

*End of module M12 notes.*
