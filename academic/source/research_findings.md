# Research findings: comparable exams for SBI Deputy Manager (Data Scientist)

Version 1.1.1, 4 December 2026. v1.1.1 is a targeted correction of v1.1; see `CHANGELOG.md`. Every claim carries a source ID from `source_register.csv` or a record ID from `external_question_analysis.csv`. That file has **481 records: 478 actual examination questions and 3 official sample questions** (SAMPLE-01 to SAMPLE-03).

Labels used below:
- **FACT**: stated in an official document.
- **ANALYSIS**: counted from the coded records (method in section 6).
- **HYPOTHESIS**: an inference about the SBI exam that cannot yet be tested.
- **DESIGN**: a platform decision.

## 0. What changed from v1.0 (research only)

| v1.0 statement | v1.1 correction | Basis |
|---|---|---|
| GATE DA 2024 actual paper unavailable | Accessed and analysed (65 Q), with the official final key | SRC-027, SRC-028 |
| NIELIT does not publish papers | Wrong. The official archive lists 50 papers (2016 to 2024). Analysed: Scientist B 2024, ICERT 2023 and STQC 2021 CS. The MeitY 2022 CS paper is a scanned image and was not analysed. | SRC-029 to SRC-033 |
| "SBI's 75 marks in S2 to S4 have no precedent" | Replaced by a per-section A/B/C analysis (section 3). S2 (33 marks) has no question-level precedent. S3 and S4 have thin but real precedent. | Section 3 |
| IBPS pattern from a coaching blog (SPL-XV) | Taken from the official CRP SPL-XVI notification | SRC-036 |
| ISRO and SEBI not covered | ISRO 2023 CS paper analysed (Q1 to Q74). SEBI 2024 IT Phase II format documented from the official handout. | SRC-034, SRC-037 |

## 1. Three separate kinds of similarity

These are kept apart on purpose, because a source can be strong on one and useless on another.

- **A. Format similarity.** Item type, option count, time per item, and marking or penalty. Stored in `format_similarity_A`.
- **B. Technical knowledge and difficulty similarity.** Depth, cognitive level, computation load and distractor style. Stored in `auto_cognitive_level` and analysed in section 4. B is never inferred from A or C.
- **C. Syllabus overlap.** Whether the concept tested is in SBI DM scope. Stored in `concept_transfer_C` and `transfer_class`, which takes these values:
  - DIRECT_CONCEPT: tests an SBI micro-topic.
  - RELATED_SUPPORTING: tests a prerequisite or neighbour of one.
  - FORMAT_ONLY: similar format, content out of scope.
  - NO_MEANINGFUL_TRANSFER: neither format nor content carries over.
  - OUT_OF_PK_SCOPE_GA: a general aptitude item.

**Comparator status.** NIELIT and ISRO are strong *potential* format comparators. They use single-correct MCQs at a similar pace. Their actual similarity to SBI DM is **provisional**, because SBI has not published the Deputy Manager question format (option count, item types or sample items). Every "closest to SBI" statement below carries this qualification.

**Answer-key limitation.** No official answer keys were found for the NIELIT-family or ISRO papers. These papers are used **only** as evidence of question patterns and for concept mapping. They are never used as verified answer keys, and no answer from them is used in platform content.

A shared syllabus heading is not evidence of a shared question pattern. GATE DA and SBI both list "machine learning", but GATE's 2-mark NAT computations differ in format and depth from a 75-second, no-calculator SBI MCQ.

## 2. Exam profiles

### 2.1 SBI DM (Data Scientist) 2026: the target

**FACT (SRC-001):**
- PK paper: 60 Q / 100 marks / 75 min, which is 75 s and about 1.67 marks per question.
- Sections (questions/marks): S1 15/25, S2 20/33, S3 15/25, S4 10/17.
- No negative marking and no calculator.
- GA is qualifying only: Reasoning 15, Quant 15, English 20, in 45 min.

**Not published:**
- Option count (H-01; SBI 2021 samples used 5, SRC-003).
- Item types.
- Within-section weightage.
- Any previous DM paper. This is the first DM Data Scientist PK under this syllabus.

### 2.2 IBPS SO IT Officer, CRP SPL-XVI (2026)

**Official pattern (FACT, SRC-036 pp. 13 to 15).**
- Prelims PK: 25 Q / 50 marks / 20 min.
- Mains PK: 50 Q / 100 marks / 40 min.
- A wrong answer costs 1/4 of the item's marks, in both stages.
- Option count and PK syllabus are not stated; a handout is to follow.

**Paper availability.** IBPS publishes no PK papers. The only official item is one sample in the SPL-XIV handout (SRC-014, recorded as SAMPLE-03). Memory-based compilations remain excluded (SRC-026).

**Format (A).** 5-option single-correct MCQ (SAMPLE-03). At 48 s per item, 2 marks each and a penalty, it is faster and more punitive than SBI DM.

**Depth (B).** Not measurable from one item. SAMPLE-03 is L1 (OOP access control).

**Scenario reasoning.** No evidence.

**Overlap (C).** The IT Officer PK syllabus is not in SRC-036. The single sample maps to S1.A.2.04.

**Similarity to SBI DM.** A is HIGH (bank recruitment MCQ with 5 options). B and C are UNKNOWN.

**Relevant SBI sections.** S1 (OOP); possibly S3 and S4, unverified.

**Do not transfer:**
- Negative-marking strategy (SBI DM has none).
- 48 s pacing.
- Any unverified "IBPS-style" memory-based items.

### 2.3 NIELIT-family Scientist B CS (NIELIT 2024, ICERT 2023, STQC 2021)

**Official pattern.** 120 OMR MCQs in 3 h, technical plus generic, with −0.25 per wrong answer (SRC-010, 2021 advertisement). In the papers themselves the generic block comes first (Q1–27 or Q1–42), then CS.

**Paper availability (FACT, SRC-029).** Official archive.
- Analysed: 2024 Q28–80 (SRC-030; Q81–100 not machine-extractable), ICERT 2023 Q43–120 (SRC-031) and STQC 2021 Q43–120 (SRC-033).
- Not analysed: MeitY 2022 CS (SRC-032) is a scan with no text layer. Older 2016–2018 CS/IT papers are listed (SRC-039) but queued.
- No answer keys were found. Concepts and types are coded, but answers are not verified.

**Format (A).** 4-option single-correct MCQ. HIGH for all 209 items.

**Depth (B), ANALYSIS.**
- All 209 items: L1 15 (7%), L2 124 (59%), L3 70 (33%).
- Direct-concept items only: L1 2, L2 18, L3 10.
- Typical items test one concept, either by code-output tracing (NIELIT2024-Q042 recursive digit-sum; STQC2021-Q072) or by definitional matching (STQC2021-Q045, testing types).

**Scenario reasoning.** Minimal, and no business or banking scenarios. Applied items are code tracing or "which structure suits X" (NIELIT2024-Q047).

**Overlap (C), ANALYSIS.**
- **Direct: 30 of 209 (14%).**
  - S1: 24.
  - S3: 1 (ICERT2023-Q073, UI design stages).
  - S4: 5. ICERT2023-Q060 and Q076 (public-key cryptography); STQC2021-Q045 and Q119 (testing types and levels); ICERT2023-Q117 (cyclomatic complexity as white-box).
- **Related: 63.**
  - S1: 47 (includes STQC2021-Q048, moved from direct by the v1.1.1 audit).
  - S3: 9 (OSI/TCP, CSS, HTML, modularity).
  - S4: 7 (digital signature, firewall, malware, SDLC/agile).
- **Format-only: 116.**

**Similarity to SBI DM (provisional).** A is HIGH. B is MEDIUM-HIGH (about 90 s per item versus SBI's 75 s, single concept). C is LOW (14%). The A and B ratings remain provisional until SBI publishes the DM format.

**Relevant SBI sections.** Direct: S1.A.1, S1.A.2, S1.B.2, S1.B.3. Thin direct: S4.A.2, S4.B.1, S3.C.1.

**Do not transfer:**
- Operating systems (19 items).
- Computer organisation (14).
- Digital logic (11).
- Theory of computation (11).
- Compilers (11).
- Networks beyond the S3.A.3 basics (10).
- Communications (7).
- Discrete and numerical maths.
- C pointer trivia beyond S1.A.1.
- The generic section.

### 2.4 ISRO Scientist/Engineer SC (Computer Science) 2023

**Official pattern.** The paper shows 4-option MCQs with "2" printed beside each item (probably marks; not stated). Duration and negative marking are not verified from an official document. SRC-035 was located but is not used for pattern claims.

**Paper availability (FACT).** Official PDF, Set A (SRC-034). The text extract ends at Q74, and the file has no answer key.

**Format (A).** 4-option single-correct MCQ. HIGH for all 74 items.

**Depth (B), ANALYSIS.**
- L1 2, L2 51 (69%), L3 21 (28%). Direct items: L2 12, L3 3.
- The paper mixes GATE-like algorithm items (ISRO2023-Q001, MST weight) with short definitional ones (ISRO2023-Q067, private cloud).

**Scenario reasoning.** Light applied framing, as in ISRO2023-Q068 (renting capacity for load spikes) and ISRO2023-Q074 (when asymmetric encryption is unsuitable). This is the closest any source comes to SBI-style "which choice suits this situation" items in S4.

**Overlap (C), ANALYSIS.**
- Direct: 15 of 74 (20%). S1: 11 (BST traversals, stack/RPN, priority queue, SQL). S4: 4 (ISRO2023-Q067, Q068, Q069, Q074).
- Related: 14. S1: 10 (includes ISRO2023-Q063 HDFS, moved from direct by the v1.1.1 audit). S4: 4 (paravirtualisation, ping-of-death, firewall and attack matching).
- Format-only: 45.

**Similarity to SBI DM (provisional).** A is HIGH, B is MEDIUM-HIGH and C is LOW-MEDIUM (20%). It is the best single source of S4 cloud and virtualisation precedent.

**Relevant SBI sections.** S1.A.2, S1.B.2, S1.B.3, S4.A.2, S4.C.1, S4.C.2.

**Do not transfer:**
- TOC (8 items).
- OS (8).
- Digital logic (6).
- COA (3).
- Compilers (2).
- Graph theory.
- Graph algorithms beyond S1.A.2 scope (for example ISRO2023-Q001 to Q003).

### 2.5 GATE Data Science and AI (2024, 2025, 2026)

**Official pattern (FACT).**
- 65 Q / 100 marks / 180 min, including GA (10 Q / 15 marks).
- MCQ, MSQ and NAT items worth 1 or 2 marks. Negative marking applies to MCQ only.
- Item types (MCQ/MSQ/NAT):

| Year | MCQ | MSQ | NAT | Basis |
|---|---|---|---|---|
| 2024 | 37 | 12 | 16 | Official key (SRC-028) |
| 2025 | 36 | 17 | 12 | Inferred from wording (SRC-006) |
| 2026 | 35 | 12 | 18 | SRC-004 |

**Paper availability.** All three years are official papers or copies of them: SRC-027/028 (2024), SRC-006 (2025, official paper on a third-party host) and SRC-004 (2026).

**Format (A).** MEDIUM for the 1-mark MCQ subset and LOW for MSQ, NAT and 2-mark items (2024: 27 MEDIUM, 38 LOW). About 166 s per item, against SBI's 75 s.

**Depth (B), ANALYSIS.**
- L3 share is the highest of any source: 2024 28 of 65, 2025 26 of 65, 2026 33 of 65.
- Items are computational: parameter counts (GATE2024-Q020), PCA geometry (GATE2026-Q011), FD and key derivation (GATE2026-Q017), probing bounds (GATE2024-Q021).

**Scenario reasoning.** Mathematical, not business. No banking or application scenarios.

**Overlap (C), ANALYSIS (marks out of 85 subject marks).**

| Year | Direct | Related | No transfer |
|---|---|---|---|
| 2024 | 30 | 16 | 39 |
| 2025 | 24 | 16 | 45 |
| 2026 | 27 | 22 | 36 |

- All direct items are in S1.
- Direct items by bullet: S1.C.1 16, S1.B.2 8, S1.A.2 7, S1.A.1 7, S1.C.4 5, others 1 to 3 each.

**Similarity to SBI DM.**
- A is LOW-MEDIUM.
- B is likely higher than SBI (HYPOTHESIS H-13).
- C is MEDIUM for S1 only, and zero for S2 to S4.

**Relevant SBI sections.** S1.C (ML), S1.B.2 and S1.B.3 (DB/SQL), S1.A.1 and S1.A.2 (Python, DSA).

**Do not transfer:**
- Linear algebra (17 items).
- Probability (about 26).
- Calculus (10).
- AI logic and search (13).
- Graphical models.
- NAT workflows that need a calculator.
- The MSQ format.

### 2.6 SEBI Grade A (IT stream) 2024: programming benchmark only

**Official pattern (FACT, SRC-037).** Phase II Paper 2 is an online programming test on the Parikshak platform.
- Time: 3 h to solve, plus 30 min reading time.
- Questions: 3 of 4 simple (10 marks each), 2 of 3 medium (20) and 1 of 2 high (30), for 100 marks.
- Languages: C++ 9.3, Java 1.8 or Python 3.5.
- Auto-graded against 5 or more test cases.

**Paper availability.** No papers or sample questions are published (SRC-037, SRC-038). Phase I IT MCQ papers were not found from official sources.

**Format (A).** None. It is a coding test, not MCQs.

**Depth (B).** Not measurable without items. The format tests implementation fluency rather than recognition.

**Overlap (C).** Indirect, to S1.A.1–S1.A.3 (Python, DSA) only.

**Similarity to SBI DM.** A is NONE, B is UNKNOWN and C is LOW.

**Use.** Optional fluency practice only. Writing small Python functions sharpens code-output tracing, which NIELIT and GATE show is a common MCQ style. It is not a source of SBI-level items.

**Do not transfer:**
- The coding format.
- C++ and Java specifics.
- Phase I finance and law content.

## 3. Syllabus overlap by SBI section (C), all sources combined (ANALYSIS)

| SBI section (marks) | Direct | Related | Bullets with direct evidence | Assessment |
|---|---|---|---|---|
| S1 Programming, DS, ML (25) | 90 (GATE 54, NIELIT-family 24, ISRO 11, sample 1) | 90 | 10 of 12 | Strong precedent |
| S2 GenAI, RAG, Agentic (33) | 0 | 0 | 0 of 13 | No question-level precedent in any source. Items must be authored from primary technical sources (SRC-016, SRC-017, SRC-018). |
| S3 App dev, APIs, integration (25) | 2 (ICERT2023-Q073, SAMPLE-02) | 9 | 2 of 13 | Thin. OSI/TCP, HTML and CSS items are related only. |
| S4 Security, testing, cloud (17) | 9 (ICERT 3, STQC 2, ISRO 4) | 12 | 4 of 12 | Thin but real: public-key cryptography, testing types, cloud deployment and elasticity, virtualisation |

Direct evidence touches 16 of the 50 official bullets, so 34 bullets have no external item pattern. This describes what the sources cover. It says nothing about SBI weightage.

## 4. Comparative difficulty benchmark (B)

### 4.1 Evidence

| Source | Items coded | L1 | L2 | L3 | Time per item | Penalty | Computation | Evidence quality |
|---|---|---|---|---|---|---|---|---|
| SBI DM 2026 (target) | none exist | – | – | – | 75 s (FACT) | none | no calculator | pattern only |
| SBI/IBPS samples | 3 | 3 | 0 | 0 | 75 s SBI / 48 s IBPS | IBPS 1/4 | none | 3 items; format anchor only |
| NIELIT-family | 209 | 7% | 59% | 33% | about 90 s (SRC-010) | −0.25 | light | official papers, no keys |
| ISRO 2023 | 74 | 3% | 69% | 28% | not verified | not verified | light to moderate | official paper, no key, Q75+ missing |
| GATE DA 2024–26 | 195 | 2% | 53% | 45% | about 166 s | MCQ only | heavy, includes NAT | official papers; 2024 key used |
| SEBI IT Phase II | 0 | – | – | – | about 30 min per problem | none | implementation | format handout only |

### 4.2 Calibrated tiers for the SBI question bank (DESIGN, derived from 4.1)

External items are reference patterns only. They are never copied into the bank.

| Tier | Intended SBI level | Reference sources | Example records |
|---|---|---|---|
| FOUNDATION | Below SBI average: warm-up and diagnostic floor | SBI/IBPS samples; NIELIT-family L1 direct | SAMPLE-01 to 03, NIELIT2024-Q072 (COALESCE), ICERT2023-Q076 |
| STANDARD | Typical SBI item (HYPOTHESIS H-13) | NIELIT-family and ISRO L2 direct | ICERT2023-Q062 (B-tree indexing), ISRO2023-Q067 (private cloud), STQC2021-Q045 (testing types) |
| CHALLENGING | Upper SBI range, which separates top ranks | NIELIT-family and ISRO L3 direct; GATE 1-mark MCQ direct | NIELIT2024-Q042, ISRO2023-Q017, GATE2026-Q016 (mutable defaults), GATE2024-Q019 (k-means) |
| STRETCH | Above the likely SBI level: rank-1 depth | GATE 2-mark, MSQ or NAT direct. Convert to single-correct MCQ and cut computation to no-calculator level. | GATE2025-Q030 (linkage), GATE2025-Q033 (nested MAX subquery), GATE2026-Q025 (tree reconstruction) |
| PREREQUISITE_PRACTICE | Repair drills only | RELATED_SUPPORTING items | 110 records |
| EXCLUDE | Never used | FORMAT_ONLY, NO_MEANINGFUL_TRANSFER and GA items | 269 records |

Tier counts by family (ANALYSIS):

| Family | FOUNDATION | STANDARD | CHALLENGING | STRETCH | PREREQUISITE | EXCLUDE |
|---|---|---|---|---|---|---|
| GATE | – | – | 16 | 38 | 33 | 108 |
| NIELIT-family | 2 | 18 | 10 | – | 63 | 116 |
| ISRO | – | 12 | 3 | – | 14 | 45 |

In addition, the 3 SBI/IBPS samples are tagged FOUNDATION as format anchors.

### 4.3 Limitations

1. **Cognitive levels are rule-based, not expert-rated.** They come from keyword and verb regexes plus question type, so treat them as ±1 level. A human calibration pass on about 50 items is recommended before authoring.
2. **No answer keys for NIELIT-family or ISRO.** These papers are evidence for question patterns and concept mapping only, never verified answer keys. "Difficulty" here means structural depth, not observed pass rates.
3. **ISRO is incomplete.** Its pattern (duration, penalty) is unverified, and Q75 onwards is not analysed.
4. **GATE 2025 item types are inferred.** They come from question wording, because SRC-006 has no key.
5. **There is no SBI DM paper or published DM format.** NIELIT and ISRO are strong potential comparators, but their similarity is provisional. Anchoring STANDARD to NIELIT/ISRO L2 is HYPOTHESIS H-13, based on similar pace (75–90 s per item), single-correct format and the no-calculator rule. Re-test it when the first SBI DM paper or official booklet appears.
6. **S2 has no external calibration at all.** Its tiers are DESIGN assumptions.

## 5. Hypotheses raised or revised by this research

- **H-01 (revised): 5 options per item.** The evidence is split: SBI/IBPS samples have 5, NIELIT/ISRO papers have 4. The schema allows both, and the default stays provisional.
- **H-13 (new): typical items match NIELIT/ISRO, not GATE.** The claim is that typical SBI DM PK items are single-concept L2–L3 MCQs, answerable in 75 s without calculation. Test: the first actual paper or the Acquaint Yourself booklet.
- **H-14 (new): S2 items will be largely definitional and comparative (L1–L3).** The S2 bullets are phrased as fundamentals, overviews and basics (SRC-001). Test: the first actual paper.
- **H-15 (new): little banking framing.** No analysed source contains any banking scenario. The mock banking share is therefore lowered to 10–20% (DESIGN).

## 6. Method

**Transcription.** Records were transcribed as paraphrased concepts, never verbatim stems.

**Mapping.** Each record was mapped by `map_record()` in `_build/build_v11.py`, in this order:
1. Explicit PRE_RULES.
2. An out-of-scope area guard covering OS, COA, TOC, compilers, digital logic, communications, maths, AI search and logic, probability, linear algebra and calculus.
3. Regex RULES against SBI micro-topics.

**Traceability.** Every DIRECT and RELATED mapping can be traced both ways:
- forward from `record_id` to `sbi_microtopic_id`;
- back from `microtopics.csv` through `ext_record_ids` and `ext_source_ids`.

**Manual review (column `mapping_review`).**
- v1.1: all 32 S3 and S4 DIRECT/RELATED mappings were reviewed by hand. They are retained unchanged.
- v1.1.1: all 94 DIRECT S1 mappings were reviewed by hand. 85 were confirmed. 9 were changed: 4 moved to a better micro-topic, 4 downgraded to RELATED, and 1 re-tiered to STRETCH. Each change carries a reason in `mapping_review`, and all are listed in `CHANGELOG.md`. After the audit there are 90 direct S1 records.
- RELATED S1 records and FORMAT_ONLY/NO_TRANSFER records remain rule-mapped (`AUTO_RULES`). They do not feed tier sourcing for SBI-level items.
