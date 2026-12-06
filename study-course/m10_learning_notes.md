# Module M10: Retrieval-Augmented Generation (RAG) (learning notes)

**Course:** SBI Deputy Manager (Data Scientist) personal study course, Professional Knowledge paper
**Module:** M10. Position 10 of 21 in the canonical order and **fifth** in the recommended study sequence, after M09, M11, M12 and M05 (see `course_structure.md` §5.2)
**Official scope:** Section ii, subsection S2.B "Retrieval-Augmented Generation (RAG)": bullets S2.B.1, S2.B.2 and S2.B.3 (19 microtopics)
**Version:** m10 v1 (draft), 5 December 2026. Fast-moving facts are dated "as of 2026-12-05".
**Status:** DRAFT_FOR_REVIEW. The academic package v1.1.1 governs content; the study-first policy (`policy/revision_rules_effective.json`) governs how you use it. The official SBI syllabus (SRC-001) is the final authority.

---

## How to use these notes

1. **Check the prerequisites (below).** Everything this module needs was taught in M09 and M05, which come earlier in the recommended sequence. Each lesson that uses an earlier idea also gives a short recap, so nothing is assumed silently.
2. **Study one lesson at a time.** Each lesson is one microtopic and carries its ID, for example `S2.B.2.02`.
3. **Finish the unit.** Each unit (one official bullet) ends with a comparison table, misconceptions, banking applications and a revision summary.
4. **Then practise.** Open `m10_practice_questions.json` and take the set for that unit. Check answers in `m10_answer_key.md` only after you finish the set.
5. **Log every miss** with an error tag (`CONCEPT_GAP`, `CONFUSION_BETWEEN_SIMILAR_TERMS`, `MISREAD_QUESTION`, `CALCULATION_SLIP`, `TIME_PRESSURE_GUESS`, `OVERTHINKING_CHANGED_CORRECT`, `OUT_OF_SYLLABUS_UNKNOWN`).

**References to other modules.** Mentions of M09 and M05 are reminders of what you have already studied. A mention of a later module (for example "agentic RAG in M14" or "LLM evaluation in M13") is a forward pointer for context only; nothing here requires it.

### Label legend

Labels are the same as in M09: `[FACT · SRC-xxx]` (stated in an inspected source), `[EXPLANATION]` (the author's teaching explanation), `[ILLUSTRATIVE]` (invented example), `[DERIVED]` (worked out from sourced facts), `[VERSIONED as of 2026-12-05]` (fast-moving product fact), `[DESIGN]` (a course choice), `[HYPOTHESIS]` (untested inference about the exam), `[FLAG]` (not fully supported; treat with caution). Badges: `EXPLICIT`, `IMPLIED`, `SUPPORTING`; P4 topics beyond the syllabus are in "Optional · Beyond syllabus" boxes with no questions.

**Vendor and framework neutrality.** RAG has no single standard. Product names (Azure AI Search, Elasticsearch, Weaviate, Qdrant, Voyage AI, Anthropic, Unstructured) appear only as examples of a general idea and are always named. Evaluation terms (groundedness, faithfulness, relevance) are taught as general concepts. One library's way of scoring them (for example Ragas) is shown as one example, never as the universal definition, and no practice question needs a library's name or formula.

### Exam facts that frame this module

- `[FACT · SRC-001]` Section ii (Generative AI, RAG and Agentic AI Fundamentals) has 20 questions and 33 marks, the largest section. There is no negative marking and no calculator.
- `[FACT · research_findings.md §3]` No analysed external paper has a Section ii question. Every question here is authored from primary sources.
- `[DESIGN]` SBI publishes no topic weightage. Nothing here claims how many questions a topic will get.

---

## Prerequisites (taught in M09 and M05)

`[DESIGN]` The package graph (`prerequisite_graph_design_D03`) says S2.B.1 depends on S2.A.1 (LLM fundamentals) and S2.A.3 (hallucination); S2.B.2 depends on S2.B.1, S1.C.4 (embeddings) and S1.B.3 (vector databases); S2.B.3 depends on S2.B.2. S2.A.1 and S2.A.3 are taught in full in M09. The embeddings part of S1.C.4 was previewed in M09 Bridge 0.8 (its home module, M08, comes later). S1.B.3 is taught in full in M05. The lessons this module builds on:

| Idea used here | Where you learned it | Recap in this module |
|---|---|---|
| Tokens, context window, knowledge cut-off | M09 Lessons 1.5 and 1.8 (S2.A.1.03, S2.A.1.07) | Lesson 1.1 |
| Hallucination and grounding | M09 Lessons 3.1 and 3.2 (S2.A.3.01, S2.A.3.02) | Lesson 1.1 and Unit 3 |
| Embeddings and cosine similarity | M09 Bridge 0.8 (S1.C.4.09) | Lesson 2.3 |
| Vector databases, top-k, distance metrics, ANN indexes, metadata filters, hybrid search | M05 Lessons 2.12 to 2.16 (S1.B.3.13 to S1.B.3.17) | Lessons 2.4 and 2.5 |

If one of these feels unclear, re-read that lesson. It is already available to you.

---

## Module map

| Unit | Official bullet (verbatim, SRC-001) | Lessons (microtopic IDs, in teaching order) | Est. minutes (package) |
|---|---|---|---|
| 1 | S2.B.1 "RAG architecture and flow" | S2.B.1.01, .02, .03, .04, (.05 optional) | 76 |
| 2 | S2.B.2 "Document ingestion, chunking, embeddings, vector search, retrieval and reranking" | S2.B.2.01, .02, .03, .04, .05, .06, .07, .08 | 135 |
| 3 | S2.B.3 "Groundedness, relevance, faithfulness and knowledge freshness - basic concepts" | S2.B.3.01, .02, .03, .05, .04, (.06 optional) | 96 |
| | **Total** | **19 microtopics**: 17 core (12 explicit, 4 implied, 1 supporting), 2 optional beyond-syllabus (S2.B.1.05, S2.B.3.06) | **307** |

`[DESIGN]` Why this order. Unit 1 gives the whole pipeline first, so that every Unit 2 lesson has a place in it. Unit 2 follows the pipeline from left to right: ingest, chunk, embed, search, retrieve, rerank, then query transformation and retrieval metrics. In Unit 3, citation (`S2.B.3.05`) is taught before knowledge freshness (`S2.B.3.04`) because it follows directly from groundedness and faithfulness. IDs are unchanged.

---
## Unit 1. RAG architecture and flow (S2.B.1)

**Official bullet (verbatim, SRC-001):** "RAG architecture and flow"

### Unit learning objectives

By the end of this unit you can:
- Explain why RAG is used and choose between RAG, fine-tuning and putting everything in a long context.
- List the steps of a RAG pipeline in order and say what each step does.
- Separate the offline indexing phase from the online query phase.
- Recognise the main RAG variants: naive, advanced, modular and agentic.

### The big picture

```mermaid
flowchart LR
    subgraph Offline[Indexing phase - offline]
      D[Documents] --> P[Parse] --> C[Chunk] --> E[Embed] --> I[(Vector index + metadata)]
    end
    subgraph Online[Query phase - online]
      Q[User question] --> QE[Embed query] --> R[Retrieve top-k]
      I --> R
      R --> RR[Rerank] --> A[Augment prompt] --> G[LLM generates] --> CT[Answer with citations]
    end
```

`[EXPLANATION]` RAG has two halves. Offline, documents are prepared once (and refreshed when they change) and stored as searchable chunks. Online, every question triggers a search over those chunks, and the best chunks are pasted into the prompt so that the model answers from them.

---

### Lesson 1.1 · S2.B.1.01 · Why RAG: proprietary/fresh knowledge, reduced hallucination, citations; RAG vs fine-tuning vs long context · `EXPLICIT` · P1 · max L4

**Learning objectives**
- State the problems RAG solves.
- Compare RAG with fine-tuning and with long-context prompting.
- Choose the right approach for a described requirement.

**Recap from M09.** `[EXPLANATION]` A model's knowledge comes from its training data and stops at its knowledge cut-off. It cannot know a bank's internal circulars, and it can produce fluent but unsupported text (hallucination). Facts the model needs at answer time must come through the context window.

**Concept**

`[FACT · SRC-059]` Lewis et al. introduced RAG as models that combine **parametric memory** (knowledge stored in the model's weights) with **non-parametric memory**, in their case "a dense vector index of Wikipedia, accessed with a pre-trained neural retriever". They describe providing provenance and updating world knowledge as open problems that explicit non-parametric memory can help with.

`[FACT · SRC-412]` Microsoft's Azure AI Search documentation describes RAG as "a pattern that extends LLM capabilities by grounding responses in your proprietary content." `[VERSIONED as of 2026-12-05]`

`[EXPLANATION]` So RAG addresses four needs:

| Need | How RAG helps |
|---|---|
| Proprietary knowledge | The bank's own documents are searched; the model never had to be trained on them |
| Fresh knowledge | Update the index when a circular changes; no retraining |
| Fewer hallucinations | The model is told to answer from the retrieved text, not from memory (reduced, not eliminated) |
| Citations | Each answer can point to the chunk it came from, so a human can verify it |

**RAG vs fine-tuning vs long context**

| | RAG | Fine-tuning | Long context (paste everything) |
|---|---|---|---|
| What changes | The prompt (retrieved chunks) | The model's weights | The prompt (whole corpus) |
| Best for | Large, changing knowledge; answers that need sources | Style, format, tone, specialised behaviour | Small, stable knowledge that fits the window |
| Updating knowledge | Re-index the changed documents | Train again | Edit the prompt |
| Citations | Natural (chunk IDs) | Hard (knowledge is in the weights) | Possible |
| Cost driver | Retrieval infrastructure + prompt tokens | Training runs | Many input tokens on every request |

`[FACT · SRC-417]` Ovadia et al. compared unsupervised fine-tuning with RAG for injecting knowledge and found that "RAG consistently outperforms it", for both knowledge seen in training and entirely new knowledge; they report that LLMs "struggle to learn new factual information through unsupervised fine-tuning." `[EXPLANATION]` This is one study, but it matches the usual guidance: use RAG to add facts, fine-tuning to change behaviour.

`[FACT · SRC-188]` Anthropic's engineering post notes that if a knowledge base is smaller than 200,000 tokens (about 500 pages), "you can just include the entire knowledge base in the prompt", with no need for RAG; as the knowledge base grows, a more scalable solution is needed. `[VERSIONED as of 2026-12-05]` The 200,000-token figure is tied to that provider's context window at the time, not a universal rule.

**Worked example (L4: choose an approach)** `[ILLUSTRATIVE]`
- A staff assistant must answer from 40,000 pages of circulars that change every week, and must show which circular it used. **RAG**: too large for the window, changes often, needs citations.
- A model must always reply in the bank's formal complaint-response format. **Fine-tuning** (or a good prompt): this is behaviour, not knowledge.
- A tool answers questions about one 30-page product brochure that changes twice a year. **Long context** is simplest; RAG adds parts that are not needed.

**Common mistakes**
- Saying RAG "retrains" the model. It does not touch the weights.
- Saying RAG removes hallucination. It reduces it; the model can still ignore or misread the context (Unit 3).

---

### Lesson 1.2 · S2.B.1.02 · RAG flow: ingest -> chunk -> embed -> index -> retrieve -> rerank -> augment prompt -> generate -> cite · `EXPLICIT` · P1 · max L3

**Learning objectives**
- List the nine steps in order.
- Say what goes in and what comes out of each step.
- Identify which step a described failure belongs to.

**Concept**

`[FACT · SRC-188]` Anthropic's description of a standard RAG system: break the knowledge base into chunks, "usually no more than a few hundred tokens"; use an embedding model to convert the chunks into vector embeddings; store them in a vector database that allows searching by semantic similarity; at run time, find the most relevant chunks for the query and add them to the prompt sent to the generative model.

| # | Step | Input → output | Taught in |
|---|---|---|---|
| 1 | Ingest | Files (PDF, HTML, Office, scans) → clean text + metadata | Lesson 2.1 |
| 2 | Chunk | Long text → passages of a few hundred tokens | Lesson 2.2 |
| 3 | Embed | Each chunk → a vector | Lesson 2.3 |
| 4 | Index | Vectors + text + metadata → searchable index | Lesson 2.4 |
| 5 | Retrieve | Query (embedded) → top-k candidate chunks | Lessons 2.4, 2.5 |
| 6 | Rerank | Candidates → reordered, best few kept | Lesson 2.6 |
| 7 | Augment | Question + chosen chunks → one prompt | This lesson |
| 8 | Generate | Prompt → answer | M09 |
| 9 | Cite | Answer → answer with references to chunks | Lesson 3.4 |

**Augmenting the prompt** `[ILLUSTRATIVE]`

```text
System: Answer only from the context below. If the answer is not in the context,
say "Not found in the provided documents". Cite the chunk ID for every fact.

<context>
[C-17] Circular 2026/41, para 3: The daily UPI limit for ... is ...
[C-22] Circular 2026/41, para 5: ...
</context>

Question: What is the new daily limit for ...?
```

`[EXPLANATION]` Three instructions do most of the work: answer only from the context, say when the answer is missing (abstention), and cite the source. Labelling each chunk with an ID makes citation possible.

**Locate the failure (L3)** `[ILLUSTRATIVE]`
- The right circular is in the index but never appears in the top-k → retrieval (steps 3 to 5).
- The right chunk is retrieved but the answer contradicts it → generation (step 8), a faithfulness problem.
- The scanned annexure's table text is empty in the index → ingestion (step 1).

---

### Lesson 1.3 · S2.B.1.03 · Indexing (offline) phase vs query (online) phase · `IMPLIED` · P2 · max L4

**Learning objectives**
- Assign each pipeline step to its phase.
- Explain why the split matters for cost, speed and freshness.

**Concept**

`[FACT · SRC-412]` Azure AI Search's RAG guidance separates the two sides: "During indexing, use chunking to subdivide large documents ... Include a vectorization step to create embeddings used for vector queries", and lists query-side techniques (hybrid queries, semantic ranking, vector query tuning) separately.

| | Indexing phase (offline) | Query phase (online) |
|---|---|---|
| Steps | Ingest, chunk, embed documents, build index | Embed query, retrieve, rerank, augment, generate, cite |
| When it runs | Once, then whenever documents change | On every user question |
| What matters most | Throughput, completeness, correct metadata | Latency, relevance |
| Cost | Embedding every chunk (one-off, plus updates) | Embedding one query, search, LLM tokens per question |

`[EXPLANATION]` The split has three consequences:
1. **Speed.** Expensive work (parsing, embedding thousands of chunks) is done before anyone asks. The online path embeds only the short question.
2. **Consistency.** The query must be embedded with the **same** embedding model as the documents (Lesson 2.3). Changing the model means re-indexing everything.
3. **Freshness.** A new document is only searchable after the indexing phase has processed it (Lesson 3.5).

**Worked example (L4)** `[ILLUSTRATIVE]` A team says answers are slow, and proposes re-embedding all 2 million chunks for every question "to be safe". This moves offline work into the online path: the latency would grow enormously and nothing would improve, because the stored chunk vectors do not change between questions. The fix for slowness lies in the query phase (an ANN index, fewer chunks to rerank, a smaller prompt).

---

### Lesson 1.4 · S2.B.1.04 · RAG variants: naive, advanced (query rewriting, hybrid search), modular, agentic RAG · `IMPLIED` · P2 · max L3

**Learning objectives**
- Describe the four variants and what each adds.
- Match an improvement to the variant it belongs to.

**Concept**

`[FACT · SRC-198]` Gao et al.'s survey of RAG for large language models organises the field into three paradigms, "Naive RAG, the Advanced RAG, and the Modular RAG", built on the "tripartite foundation" of retrieval, generation and augmentation techniques.

| Variant | What it is `[EXPLANATION]` | Typical additions |
|---|---|---|
| **Naive RAG** | The basic pipeline: index, retrieve top-k by similarity, paste into the prompt, generate | None |
| **Advanced RAG** | Naive RAG with improvements before and after retrieval | Before: query rewriting or expansion (Lesson 2.7), better chunking. During: hybrid search (Lesson 2.5). After: reranking (Lesson 2.6), context compression |
| **Modular RAG** | The pipeline is split into swappable modules that can be rearranged, added or skipped | Routing to different indexes, a search module for SQL tables, a memory module, iterative retrieval |
| **Agentic RAG** | An agent decides whether, what and how often to retrieve, using retrieval as one of its tools | Breaking a question into sub-queries, retrieving again when evidence is missing, checking its own answer |

`[FACT · SRC-412]` Azure AI Search describes an agentic retrieval mode in which an "LLM analyzes the question and generates multiple targeted subqueries" and "decomposes complex questions into focused searches", while the classic RAG pattern sends a single query. `[VERSIONED as of 2026-12-05]`

`[EXPLANATION]` "Agentic RAG" combines this module with agents (M11): the retriever becomes a tool the model can call in a loop. It handles multi-part questions better but costs more calls and is less predictable.

**Match the improvement (L3)** `[ILLUSTRATIVE]`
- Adding a cross-encoder after vector search → advanced RAG.
- Letting the model decide to search the loan-policy index first and the fee schedule second, then search again if a figure is missing → agentic RAG.
- Replacing the single vector index with a router that sends tabular questions to SQL and policy questions to the vector index → modular RAG.

---

> **Optional · Beyond syllabus · S2.B.1.05 · GraphRAG / knowledge-graph-augmented retrieval** · P4 · recognition only
>
> This topic is classified ENRICHMENT in the package: beyond the DM syllabus, no DM practice questions, excluded from the readiness score.
>
> `[FACT · SRC-410]` Edge et al. (Microsoft Research) note that plain RAG "fails on global questions directed at an entire text corpus", such as "what are the main themes?". Their GraphRAG approach uses an LLM to "derive an entity knowledge graph from the source documents", then pregenerates "community summaries for all groups of closely related entities"; each summary gives a partial answer, and the partial answers are summarised into a final one. `[EXPLANATION]` Use the idea for corpus-wide summary questions; ordinary RAG remains the default for specific fact look-ups.

---

### Unit 1 comparisons

| Pair | Difference |
|---|---|
| Parametric vs non-parametric memory | Knowledge in the weights vs knowledge in a searchable index (SRC-059) |
| RAG vs fine-tuning | Adds facts through the prompt vs changes behaviour through the weights (SRC-417) |
| RAG vs long context | Retrieve the relevant part vs paste the whole corpus (SRC-188) |
| Indexing vs query phase | Offline, per document vs online, per question |
| Naive vs advanced RAG | Plain top-k vs added rewriting, hybrid search, reranking (SRC-198) |
| Modular vs agentic RAG | Swappable pipeline parts vs a model that decides when and what to retrieve |

### Unit 1 misconceptions checklist

- [ ] RAG retrains the model. (It changes the prompt, not the weights.)
- [ ] RAG eliminates hallucination. (It reduces it.)
- [ ] Fine-tuning is the best way to add frequently changing facts. (RAG is.)
- [ ] Documents are embedded again for every question. (Offline, once per change.)
- [ ] The query can use a different embedding model from the documents. (Same model.)
- [ ] Agentic RAG always beats naive RAG. (More capable, but slower, costlier, less predictable.)

### Banking applications `[ILLUSTRATIVE]`

- **Circular assistant** for branch staff: answers from the latest RBI and internal circulars with citations.
- **Product FAQ bot** grounded in current fee schedules and terms.
- **Credit-policy helper** for officers: retrieves the relevant clause of the lending policy for a case.
- **Audit support:** finds the paragraphs of past inspection reports that match a new observation.

### Unit 1 revision summary

- Why RAG: proprietary and fresh knowledge, fewer hallucinations, citations; no retraining.
- RAG vs fine-tuning vs long context: facts vs behaviour vs small stable corpus.
- Nine steps: ingest, chunk, embed, index, retrieve, rerank, augment, generate, cite.
- Offline indexing vs online query; same embedding model in both.
- Variants: naive, advanced, modular, agentic.

---

## Unit 2. Document ingestion, chunking, embeddings, vector search, retrieval and reranking (S2.B.2)

**Official bullet (verbatim, SRC-001):** "Document ingestion, chunking, embeddings, vector search, retrieval and reranking"

### Unit learning objectives

By the end of this unit you can:
- Explain what ingestion must extract from PDFs, HTML, Office files and scans.
- Choose a chunking strategy and reason about chunk size and overlap.
- Apply the embedding rules for RAG (same model, dimensions, normalisation).
- Compare similarity measures, exact and approximate search, dense and sparse retrieval, hybrid search, filters and MMR.
- Explain why a cross-encoder reranks better than a bi-encoder retrieves, and why it is used only on a short list.
- Recognise query rewriting, expansion and HyDE.
- Compute precision@k, recall@k, reciprocal rank and read nDCG.

---

### Lesson 2.1 · S2.B.2.01 · Document ingestion: parsing PDF/HTML/Office, OCR for scans, table extraction, metadata capture · `EXPLICIT` · P1 · max L2

**Learning objectives**
- List what ingestion produces.
- Say when OCR is needed and why tables need special handling.

**Concept**

`[EXPLANATION]` Ingestion turns raw files into clean text plus metadata. Everything downstream depends on it: text that ingestion misses can never be retrieved.

`[FACT · SRC-414]` The open-source Unstructured library describes partitioning as extracting "structured content from a raw unstructured document", splitting it into elements such as `Title`, `NarrativeText` and `ListItem`. For PDFs, a fast strategy extracts embedded text, while a `hi_res` strategy uses document layout analysis. "OCR is only applied if the text is not already available in the PDF document"; an `ocr_only` strategy sends the document through the Tesseract OCR engine. Tables become `Table` elements, with an HTML version of the table kept in the element metadata. `[VERSIONED as of 2026-12-05]`

| Source | What ingestion must do `[EXPLANATION]` |
|---|---|
| Digital PDF | Extract the text layer; keep reading order, headings, page numbers |
| Scanned PDF or image | **OCR** (optical character recognition): there is no text layer, only pixels |
| HTML | Strip navigation, menus and scripts; keep headings and body text |
| Word, Excel, PowerPoint | Extract text, tables, slide titles |
| Tables | Keep row and column structure (for example as HTML or Markdown); flattened tables lose which number belongs to which column |

**Metadata to capture** `[EXPLANATION]` Source file name, title, section heading, page number, document date, version or circular number, department, access level. Metadata is used later for filtering (Lesson 2.5), citations (Lesson 3.4) and freshness (Lesson 3.5).

**Banking example** `[ILLUSTRATIVE]` Old circulars exist only as scanned PDFs. Without OCR they enter the index as empty text and are never retrieved, so the assistant answers "not found" even though the bank holds the document.

---

### Lesson 2.2 · S2.B.2.02 · Chunking: fixed-size, overlap, recursive/structure-aware, semantic chunking; chunk-size trade-offs · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Explain why documents are chunked.
- Compare fixed-size, recursive or structure-aware, and semantic chunking.
- Reason about chunk size and overlap.

**Concept**

`[FACT · SRC-411]` Microsoft's chunking guidance gives two reasons to chunk: chunks keep you "under the maximum token input limits" of embedding and chat models, and chunking also helps when content "is poorly represented as a single vector". `[VERSIONED as of 2026-12-05]`

| Strategy | How it splits | Strength | Weakness |
|---|---|---|---|
| **Fixed-size** | Every N tokens or characters | Simple, predictable | Cuts sentences, tables and clauses in half |
| **Fixed-size with overlap** | Same, but neighbouring chunks share some text | A fact near a boundary appears whole in at least one chunk | More chunks to store and embed; repeated text |
| **Recursive / structure-aware** | Try the largest natural unit first (section, paragraph), split further (sentence, word) only if still too big; or follow headings in HTML/Markdown | Keeps meaningful units together | Chunk sizes vary |
| **Semantic** | Start a new chunk where the meaning changes (for example, where neighbouring sentence embeddings become dissimilar) | Coherent topics per chunk | Costlier to compute |

`[FACT · SRC-411]` The same guidance suggests a fixed size "sufficient for semantically meaningful paragraphs (for example, 200 words or 600 characters)" with some overlap "(for example, 10-15% of the content)", and elsewhere recommends starting at 512 tokens with 25% overlap. Structure-aware chunking can use "end-of-sentence punctuation marks, end-of-line markers" or heading syntax in HTML or Markdown; semantic chunking keeps "meaningful units that preserve context and semantic relationships". `[EXPLANATION]` The two overlap figures on the same page show that there is no universal correct value: chunk size and overlap are settings you tune with retrieval tests.

**Chunk-size trade-off** `[EXPLANATION]`

| Chunks too small | Chunks too large |
|---|---|
| Lose context ("the limit is ₹2 lakh", but for which product?) | Mix several topics, so the vector is a blurred average |
| Need many chunks to answer one question | Waste prompt tokens on irrelevant text |
| Precise matching | Fewer chunks fit in the prompt |

`[FACT · SRC-188]` Anthropic's contextual-retrieval post illustrates the small-chunk problem: chunks can lack sufficient context on their own, and it lists chunk size, chunk boundary and chunk overlap as choices that "can affect retrieval performance". `[EXPLANATION]` Its remedy, prepending a short document-level description to each chunk before embedding, is one example of fixing lost context.

**Worked example (L4)** `[ILLUSTRATIVE]` A loan policy is split into fixed 100-token chunks with no overlap. The clause "Maximum tenure: 30 years, subject to the borrower's age not exceeding 70 at maturity" is cut after "30 years,". Questions about the age condition retrieve a chunk that no longer says it applies to tenure. Better: split by clause or section (structure-aware), or add overlap so the full clause appears in one chunk.

---

### Lesson 2.3 · S2.B.2.03 · Embeddings for RAG: embedding model choice, dimensions, same model for query and documents, normalisation · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Apply the "same model" rule.
- Explain what dimensions are and their trade-off.
- Explain why normalised vectors make cosine similarity and dot product equal.

**Recap from M09 Bridge 0.8.** `[FACT · SRC-125]` An embedding is a lower-dimensional representation of data. `[EXPLANATION]` In RAG, an embedding model maps a piece of text to a fixed-length list of numbers so that texts with similar meaning get nearby vectors.

**Rules for RAG embeddings** `[EXPLANATION]`

1. **Same model for queries and documents.** Each model builds its own vector space. A query vector from model B cannot be compared with document vectors from model A; their distances mean nothing. Changing the model means re-embedding the whole corpus.
2. **Dimensions are fixed per model.** All vectors in one index must have the same length. More dimensions can capture more detail but cost more storage and slower search.
3. **Model choice** depends on language (Hindi, English, mixed), domain vocabulary, document length limit, cost and whether it can run inside the bank's infrastructure. Test on your own questions.
4. **Normalisation.** A vector normalised to length 1 has only direction. For such vectors, the dot product equals cosine similarity.

`[FACT · SRC-189]` Anthropic's documentation states that "Anthropic does not offer its own embedding model" and uses Voyage AI as an example provider. In its example each embedding has 1024 numbers, documents are embedded with `input_type="document"` and queries with `input_type="query"`, and a code comment notes that Voyage AI embeddings "are normalized to length 1, so dot-product and cosine similarity are the same." `[VERSIONED as of 2026-12-05]` The `input_type` field is that provider's feature, not a universal one.

`[FACT · SRC-124]` Cosine similarity is x·y / (‖x‖ ‖y‖), the cosine of the angle between the vectors. `[DERIVED]` If ‖x‖ = ‖y‖ = 1, the denominator is 1, so cosine similarity = x·y.

**Worked example (L3)** `[ILLUSTRATIVE]` Normalised vectors a = (0.6, 0.8) and b = (0.8, 0.6). Dot product = 0.48 + 0.48 = 0.96. Both lengths are 1 (0.36 + 0.64 = 1), so cosine similarity is also 0.96.

**Worked example (L4)** `[ILLUSTRATIVE]` A team upgrades its query embedding model to a newer version but leaves 5 lakh stored chunks embedded with the old model. Retrieval quality collapses. Cause: query and documents are in different vector spaces. Fix: re-embed all chunks with the new model (or keep using the old model for queries until re-indexing finishes).

---

### Lesson 2.4 · S2.B.2.04 · Vector search: cosine/dot/L2 similarity, top-k, exact k-NN vs ANN · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Rank results by cosine, dot product or L2 distance correctly.
- Explain top-k.
- Choose between exact k-NN and approximate nearest neighbour (ANN) search.

**Recap from M05 Lessons 2.12 to 2.14.** `[EXPLANATION]` A vector database stores embeddings with their text and metadata and returns the k stored vectors nearest to a query vector.

| Measure | Formula idea | Better match is | Note |
|---|---|---|---|
| Cosine similarity | Angle only | **Higher** (max 1) | Ignores length (SRC-124) |
| Dot product | Angle × lengths | **Higher** | Equals cosine for normalised vectors |
| Euclidean (L2) distance | Straight-line distance | **Lower** (min 0) | A distance, not a similarity |

`[FACT · SRC-182]` The pgvector extension for PostgreSQL supports exact and approximate nearest-neighbour search: it performs exact search by default, and adding an approximate index trades some recall for speed. `[FACT · SRC-184]` The Faiss library describes the same trade-off: giving up some precision for speed or memory. `[VERSIONED as of 2026-12-05]`

| | Exact k-NN | ANN (for example HNSW, IVF) |
|---|---|---|
| How | Compare the query with every vector | Search a graph or a few clusters only |
| Recall | 100% of the true nearest neighbours | Slightly less (may miss some) |
| Speed at millions of vectors | Slow | Fast |
| Use when | Small collections, or measuring the ANN's recall | Large collections, low latency |

**top-k** `[EXPLANATION]` k is how many nearest chunks to return. Too small and the right chunk may be missed; too large and the prompt fills with noise and costs more. A common pattern is to retrieve a larger k (say 50 to 150) and let a reranker keep the best few (Lesson 2.6).

**Worked example (L3)** `[ILLUSTRATIVE]` Three chunks have L2 distances 0.42, 0.18 and 0.77 from a query. Top-1 is the chunk at 0.18, because for a distance, smaller is closer. With cosine similarities 0.42, 0.18 and 0.77, top-1 would be 0.77.

---

### Lesson 2.5 · S2.B.2.05 · Retrieval: dense vs sparse (BM25/keyword), hybrid search, metadata filtering, MMR diversity · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Contrast dense and sparse retrieval and say what each misses.
- Explain hybrid search and rank fusion.
- Use metadata filters and MMR.

**Dense vs sparse**

| | Dense (vector) retrieval | Sparse (keyword) retrieval, e.g. BM25 |
|---|---|---|
| Representation | Embedding with hundreds of dimensions, all non-zero | One weight per vocabulary word; mostly zeros |
| Matches | Meaning: "home loan" ↔ "housing finance" | Exact terms: "Form 15G", "RBI/2026-27/41", an IFSC code |
| Misses | Rare codes, IDs, exact numbers | Synonyms and paraphrases |

`[FACT · SRC-188]` Anthropic's post notes that embedding models "can miss crucial exact matches", while BM25 "uses lexical matching to find precise word or phrase matches" and is "particularly effective for queries that include unique identifiers or technical terms". It builds on TF-IDF.

`[FACT · SRC-192]` In Manning, Raghavan and Schütze's *Introduction to Information Retrieval* (§11.4.3), Okapi BM25 weights terms using term frequency and document length: a parameter k1 calibrates how term frequency is scaled (0 gives a binary model; a large value approaches raw term frequency) and a parameter b sets how much the weight is scaled by document length. `[EXPLANATION]` In plain words: a word that appears more often counts more, but with diminishing returns, and long documents are not rewarded just for being long.

**Hybrid search** combines both. `[FACT · SRC-188]` The described pipeline runs BM25 and embedding search, then combines and de-duplicates the two result lists "using rank fusion techniques". `[FACT · SRC-415]` Elasticsearch documents **reciprocal rank fusion (RRF)** as "a method for combining multiple result sets with different relevance indicators" into one: each list adds 1 / (k + rank) to a document's score, with the rank constant defaulting to 60, and "RRF requires no tuning". `[FACT · SRC-185]` Weaviate's hybrid search instead uses a weight alpha, where 1 is pure vector and 0 is pure keyword. `[VERSIONED as of 2026-12-05]`

`[DERIVED]` RRF example with k = 60. Chunk X is rank 1 in BM25 and rank 3 in vector search: 1/61 + 1/63 ≈ 0.0164 + 0.0159 = 0.0323. Chunk Y is rank 2 in vector search only: 1/62 ≈ 0.0161. X ranks above Y because both methods found it. `[EXPLANATION]` RRF uses ranks, not raw scores, so it does not matter that BM25 scores and cosine similarities are on different scales.

**Metadata filtering** `[FACT · SRC-186]` Qdrant combines database-style conditions on JSON metadata ("payload") with vector similarity, for example `must` (all conditions), `should` (at least one) and `must_not`. `[FACT · SRC-187]` Pinecone's guide distinguishes pre-filtering and post-filtering. `[EXPLANATION]` Filters such as `doc_type = circular AND status = current AND department = retail` stop the search from returning superseded or irrelevant documents, and access-level filters keep users from retrieving documents they may not see.

**MMR (maximal marginal relevance)** `[FACT · SRC-416]` Carbonell and Goldstein (SIGIR 1998) select each next document to maximise λ × (similarity to the query) − (1 − λ) × (highest similarity to any document already selected). With λ = 1 the result is the standard relevance ranking; with λ = 0 it is a maximal-diversity ranking. `[EXPLANATION]` MMR stops the top-k from being five near-identical copies of the same paragraph (for example the same clause repeated across yearly versions of a circular).

**Worked example (L4)** `[ILLUSTRATIVE]` Staff ask "What does circular RBI/2026-27/41 say about KYC updates?" Pure vector search returns general KYC paragraphs from other circulars; the exact circular number has little semantic weight. Hybrid search (BM25 catches the number) plus a filter `status = current` fixes it.

---

### Lesson 2.6 · S2.B.2.06 · Reranking: bi-encoder vs cross-encoder, reranking top-k candidates · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Contrast bi-encoders and cross-encoders.
- Explain the retrieve-then-rerank pattern and its cost.

**Concept**

`[FACT · SRC-193]` The Sentence Transformers documentation explains: a **bi-encoder** "produces embeddings independently for your paragraphs and for your search queries", so document vectors can be computed in advance. In a **cross-encoder**, "the query and a possible document is passed simultaneously to transformer network", which outputs a relevance score. Cross-encoders give "higher performance, as they perform attention across the query and the document", but "scoring thousands or millions of (query, document)-pairs would be rather slow". So a fast retriever first returns about 100 candidates, and the cross-encoder reranks them.

| | Bi-encoder (retriever) | Cross-encoder (reranker) |
|---|---|---|
| Input | Query and document encoded separately | Query and document together |
| Pre-compute documents? | Yes (offline index) | No: must run per query-document pair |
| Accuracy | Good | Higher |
| Speed | Fast, scales to millions | Slow; use on a short list only |
| Role | Stage 1: retrieve top-N | Stage 2: rerank N, keep top-K |

`[FACT · SRC-188]` In Anthropic's experiments, initial retrieval took the top 150 chunks, a reranker scored them, and the top 20 went to the model. Reranking "inevitably adds a small amount of latency", giving a trade-off between reranking more chunks for quality and fewer for latency and cost. `[VERSIONED as of 2026-12-05]`

**Worked example (L4)** `[ILLUSTRATIVE]` A team proposes replacing the vector index with a cross-encoder that scores all 3 million chunks for every question, "because it is more accurate". Each question would need 3 million model runs: far too slow. Keep the bi-encoder for stage 1 and rerank only the top 100.

---

### Lesson 2.7 · S2.B.2.07 · Query transformation: rewriting, expansion, HyDE awareness · `IMPLIED` · P2 · max L2

**Learning objectives**
- Recognise query rewriting, expansion, decomposition and HyDE.

**Concept** `[EXPLANATION]`

| Technique | What it does | Example `[ILLUSTRATIVE]` |
|---|---|---|
| **Rewriting** | Turn a vague or conversational question into a clear search query | "What about for seniors?" (after a question on FD rates) → "fixed deposit interest rate for senior citizens" |
| **Expansion** | Add synonyms, abbreviations or related terms | "NEFT limit" → also "National Electronic Funds Transfer limit", "transfer cap" |
| **Decomposition** | Split a multi-part question into sub-queries (used in agentic RAG) | "Compare home-loan and car-loan prepayment charges" → two searches |

`[FACT · SRC-412]` As one product example, Azure AI Search's agentic retrieval has an LLM analyse the question and generate "multiple targeted subqueries", decomposing complex questions into focused searches. `[VERSIONED as of 2026-12-05]`

**HyDE** asks an LLM to write a hypothetical answer, embeds that, and searches with it.

`[FACT · SRC-199]` HyDE (Hypothetical Document Embeddings; Gao, Ma, Lin and Callan, 2022) instructs an instruction-following language model to write a hypothetical document for the query, encodes it into an embedding vector, and uses that vector to find the neighbourhood of real documents in the corpus embedding space. `[EXPLANATION]` The idea: a fake answer looks more like the real answer passages than a short question does. The fake document's facts may be wrong; only its embedding is used for search, never its content as an answer.

---

### Lesson 2.8 · S2.B.2.08 · Retrieval metrics: precision@k, recall@k, MRR, nDCG · `SUPPORTING` · P3 · max L3

**Learning objectives**
- Compute precision@k, recall@k and reciprocal rank.
- Explain what nDCG adds.

**Concept**

`[FACT · SRC-418]` Elasticsearch's ranking-evaluation documentation defines precision at k as "the proportion of relevant results in the top k search results"; mean reciprocal rank takes, for every query, "the reciprocal of the rank of the first relevant document" and averages it across all queries; DCG "takes both the rank and the rating of the search results into account", with a normalised version. `[FACT · SRC-191]` Manning et al. (§8.4) describe nDCG as summing graded relevance discounted by the logarithm of rank over the top k results, with a normalisation factor so that a perfect ranking scores 1.

| Metric | Formula | Answers |
|---|---|---|
| **Precision@k** | relevant in top k ÷ k | How much of what I retrieved is useful? |
| **Recall@k** | relevant in top k ÷ all relevant | How much of what exists did I find? |
| **Reciprocal rank** | 1 ÷ rank of first relevant result (0 if none) | How soon does the first good result appear? |
| **MRR** | Mean of reciprocal ranks over queries | Average of the above |
| **nDCG@k** | DCG ÷ ideal DCG | Is the ranking good, using graded relevance and position? (1 = perfect order) |

`[EXPLANATION]` In RAG, recall@k matters most for the retriever: if the needed chunk is not in the top k, the model cannot use it. Precision@k matters for the prompt: irrelevant chunks waste tokens and can distract the model. `[FACT · SRC-188]` Anthropic's experiments report retrieval failure as 1 minus recall@20.

**Worked example (L3)** `[ILLUSTRATIVE]` A query has 4 relevant chunks in the index. The top 5 results are: R, N, R, N, N (R = relevant).
- Precision@5 = 2/5 = 0.4.
- Recall@5 = 2/4 = 0.5.
- Reciprocal rank = 1/1 = 1 (first result relevant).
- For three queries whose first relevant results are at ranks 1, 2 and 4: MRR = (1 + 0.5 + 0.25) / 3 ≈ 0.583.

---

### Unit 2 comparisons

| Pair | Difference |
|---|---|
| Fixed vs structure-aware chunking | Every N tokens vs follow sections, paragraphs, sentences (SRC-411) |
| Small vs large chunks | Precise but context lost vs context kept but blurred and costly |
| Cosine vs L2 | Higher is closer vs lower is closer |
| Exact k-NN vs ANN | Full recall, slow vs slightly lower recall, fast (SRC-182) |
| Dense vs sparse | Meaning vs exact terms (SRC-188) |
| RRF vs alpha weighting | Rank-based, no tuning vs score weight between vector and keyword (SRC-415, SRC-185) |
| Bi-encoder vs cross-encoder | Separate, pre-computable, fast vs joint, more accurate, slow (SRC-193) |
| Precision@k vs recall@k | Share of retrieved that is relevant vs share of relevant that is retrieved |

### Unit 2 misconceptions checklist

- [ ] OCR is needed for every PDF. (Only when there is no text layer.)
- [ ] Bigger chunks are always better because they hold more context. (They blur the vector and waste tokens.)
- [ ] There is one correct overlap percentage. (Tune it.)
- [ ] Query and documents may use different embedding models. (Same model.)
- [ ] A higher L2 distance means a better match. (Lower.)
- [ ] Dense retrieval finds exact codes reliably. (BM25 does that better; use hybrid.)
- [ ] A cross-encoder should replace the vector index. (Too slow; rerank a short list.)
- [ ] HyDE's hypothetical answer is shown to the user. (Only its embedding is used for search.)

### Banking applications `[ILLUSTRATIVE]`

- **Scanned legacy circulars:** OCR at ingestion so they become searchable.
- **Circular numbers, IFSC codes, form names:** hybrid search so exact identifiers are matched.
- **Current vs superseded rules:** metadata filters on status and effective date.
- **Branch-wise access:** filters on access level so users retrieve only permitted documents.

### Unit 2 revision summary

- Ingestion: parse, OCR scans, keep tables, capture metadata.
- Chunking: fixed, overlap, recursive/structure-aware, semantic; size and overlap are tuned.
- Embeddings: same model, fixed dimensions, normalised → dot = cosine.
- Vector search: cosine/dot higher is closer, L2 lower is closer; exact vs ANN; top-k.
- Retrieval: dense vs BM25, hybrid with RRF, filters, MMR.
- Reranking: bi-encoder retrieves, cross-encoder reranks the short list.
- Query transformation: rewriting, expansion, decomposition, HyDE.
- Metrics: precision@k, recall@k, MRR, nDCG.

---

## Unit 3. Groundedness, relevance, faithfulness and knowledge freshness - basic concepts (S2.B.3)

**Official bullet (verbatim, SRC-001):** "Groundedness, relevance, faithfulness and knowledge freshness - basic concepts"

### Unit learning objectives

By the end of this unit you can:
- Define groundedness, faithfulness and relevance, and tell them apart.
- Judge whether an answer is grounded and faithful to given context, claim by claim.
- Distinguish answer relevance from context relevance, context precision and context recall.
- Explain why citations matter and what makes them verifiable.
- Keep a RAG index fresh: re-indexing, incremental updates, versioning, TTL and removing superseded documents.

### The big picture `[EXPLANATION]`

| Question you ask of a RAG answer | Quality | Which part it tests |
|---|---|---|
| Did we fetch the right material? | Context relevance, context precision, context recall | Retriever |
| Does every claim come from that material? | Groundedness, faithfulness | Generator |
| Does the answer address the question? | Answer relevance | Generator |
| Can a human check where each claim came from? | Citation / attribution | Generator + pipeline |
| Is the material current? | Knowledge freshness | Indexing pipeline |

`[DESIGN]` These terms have no single official definition. The notes use general definitions supported by research (SRC-084) and show one library's scoring only as an example. No practice question requires a library's name or formula.

---

### Lesson 3.1 · S2.B.3.01 · Groundedness: answer supported by retrieved context · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Define groundedness.
- Explain why a correct answer can still be ungrounded.

**Concept**

`[EXPLANATION]` An answer is **grounded** when its content is supported by the retrieved context supplied to the model, rather than by the model's own memory. Groundedness is judged against the context, not against the world.

`[FACT · SRC-084]` Ji et al.'s survey of hallucination calls output that cannot be verified from the source an **extrinsic hallucination**, and notes that such content is not always wrong: it may be true but simply not supported by the source.

`[EXPLANATION]` This gives the key exam point: **grounded ≠ true** and **true ≠ grounded**.

| Case | Grounded? | Correct in the world? |
|---|---|---|
| Answer copies the retrieved (current) circular correctly | Yes | Yes |
| Answer copies a retrieved but **outdated** circular correctly | Yes | No (freshness problem, Lesson 3.5) |
| Answer gives the right figure from the model's memory; the context does not contain it | **No** | Yes |
| Answer invents a figure | No | No |

**Worked example (L4)** `[ILLUSTRATIVE]` Context: "Locker rent for a medium locker in metro branches is ₹4,000 a year." Answer: "Medium locker rent in metro branches is ₹4,000 a year, and it is waived for senior citizens." The first part is grounded. The waiver is not in the context, so the answer as a whole is **not fully grounded**, even if such a waiver exists somewhere in the bank.

---

### Lesson 3.2 · S2.B.3.02 · Faithfulness: no claims beyond the context; claim-level verification · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Define faithfulness and how it is checked claim by claim.
- Compute a claim-level faithfulness score.

**Concept**

`[FACT · SRC-084]` In Ji et al.'s framework, faithfulness means staying consistent and truthful to the provided source; the survey also notes that there is no single faithfulness metric (statistical, model-based and human evaluation are all used).

`[EXPLANATION]` Groundedness and faithfulness overlap heavily, and many sources use them almost interchangeably. A useful distinction for study: groundedness asks whether the answer is **based on** the context; faithfulness asks whether it **adds or contradicts** anything relative to the context. The standard check is **claim-level verification**:

1. Split the answer into individual factual claims.
2. For each claim, check whether the context supports it.
3. Faithfulness = supported claims ÷ total claims.

`[FACT · SRC-063]` The Ragas library is one example that computes faithfulness in exactly this way, as claims in the response supported by the retrieved context divided by the total claims, giving a score from 0 to 1. `[DESIGN]` It is shown only as one implementation; other tools and human reviewers use their own methods.

**Worked example (L3)** `[ILLUSTRATIVE]` An answer makes 5 claims. The context supports claims 1, 2, 4 and 5; claim 3 is not in the context. Faithfulness = 4/5 = 0.8. If claim 3 had **contradicted** the context, the score would be the same 0.8, but the error is worse (intrinsic: it conflicts with the source), so review the failing claim, not just the number.

**Improving faithfulness** `[EXPLANATION]` Instruct the model to answer only from the context and to say when information is missing; ask for a citation per claim; add a verification step that checks each claim against the context before the answer is shown.

---

### Lesson 3.3 · S2.B.3.03 · Relevance: answer relevance and context relevance/precision/recall · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Separate answer relevance from the retrieval-side measures.
- Diagnose a failure from a pattern of scores.

**Concept** `[EXPLANATION]`

| Measure | Question | Needs a reference answer? |
|---|---|---|
| **Answer relevance** | Does the answer address what was asked? | No |
| **Context relevance** | Is the retrieved context about the question? | No |
| **Context precision** | Are the relevant chunks ranked at the top of what was retrieved? | Usually yes (or judged against the answer) |
| **Context recall** | Does the retrieved context contain everything needed for the correct answer? | Yes |

`[FACT · SRC-196]` As one example, Ragas computes answer ("response") relevancy by having an LLM generate a few questions that the response could be answering and comparing their embeddings with the original question; the documentation states that it measures how well the answer matches the intent of the question, "without evaluating factual accuracy." `[FACT · SRC-194]` Its context precision evaluates whether relevant chunks are ranked higher than irrelevant ones, as a mean of precision@k. `[FACT · SRC-195]` Its context recall is the share of claims in the reference answer that the retrieved context supports. `[VERSIONED as of 2026-12-05]`

`[EXPLANATION]` Key point: **an answer can be relevant and still wrong or unfaithful**. Relevance is about addressing the question; faithfulness is about support in the context; correctness is about the world.

**Diagnose (L4)** `[ILLUSTRATIVE]`

| Pattern | Likely problem | Fix |
|---|---|---|
| Low context recall, high faithfulness | The retriever missed needed chunks; the model faithfully answered from incomplete context | Improve retrieval: hybrid search, larger k, better chunking |
| High context recall, low faithfulness | The right chunks were there, but the model added unsupported claims | Tighter instructions, citations, verification |
| High faithfulness, low answer relevance | Accurate text about the wrong thing (for example answers about savings when asked about FDs) | Query rewriting; check retrieval of the right topic |
| Low context precision, good recall | Right chunks found but buried under irrelevant ones | Reranking |

---

### Lesson 3.4 · S2.B.3.05 · Citation and source attribution · `IMPLIED` · P2 · max L2

**Learning objectives**
- Explain why RAG answers should cite sources.
- Describe what makes a citation verifiable.

**Concept**

`[EXPLANATION]` A citation links each claim to the chunk or document it came from. It lets a human verify the answer, shows when a document is out of date, and supports audit. Good citations point to a specific location (document, section or page, ideally the quoted text), not just "internal policy".

`[FACT · SRC-190]` As one provider example, Anthropic's API offers a citations feature that returns "the exact passages that support each claim"; for PDFs a citation gives the cited text with start and end page numbers, and the documentation states that because the API extracts the cited text directly, citations "are guaranteed to contain valid pointers to the provided documents." `[VERSIONED as of 2026-12-05]` `[EXPLANATION]` A pointer being valid means it points to real text in the documents; whether that text truly supports the claim still needs checking.

`[FACT · SRC-412]` Azure AI Search's agentic retrieval mode advertises "built-in citation tracking" that "shows provenance". `[VERSIONED as of 2026-12-05]`

**Banking example** `[ILLUSTRATIVE]` "The minimum balance for a basic savings account is zero [Circular 2026/12, para 4, p. 2]." A branch officer can open page 2 and confirm before telling a customer.

---

### Lesson 3.5 · S2.B.3.04 · Knowledge freshness: re-indexing, incremental updates, document versioning, TTL, removing superseded documents · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Explain how a RAG index goes stale.
- Choose between incremental updates and a full rebuild.
- Prevent superseded documents from being retrieved.

**Concept**

`[EXPLANATION]` A RAG system is only as current as its index. Stale answers come from three gaps: new documents not yet indexed, changed documents still indexed in their old form, and withdrawn or superseded documents still in the index.

`[FACT · SRC-413]` Microsoft's Azure AI Search documentation calls incremental indexing and synchronising an index against changes in source data "fundamental to most search applications". Some changes (for example renaming a field or changing its type) "require an index drop and rebuild"; adding a field does not. Removing a document needs an explicit `delete` action, which "removes the entire document from the index". `[VERSIONED as of 2026-12-05]` `[EXPLANATION]` So if a source document is deleted and nothing sends a delete to the index, the old chunks stay searchable.

| Technique | What it does `[EXPLANATION]` |
|---|---|
| **Incremental update** | Re-process only new or changed documents (detected by modified date or content hash) |
| **Full re-index** | Rebuild everything; needed after changing the embedding model or chunking strategy |
| **Document versioning** | Store version and effective-date metadata; filter to the current version |
| **Remove superseded documents** | Delete (or mark inactive and filter out) chunks of withdrawn circulars |
| **TTL (time to live)** | An expiry time after which a chunk or a cached answer must be refreshed or dropped; useful for fast-changing data such as rates |

**Worked example (L4)** `[ILLUSTRATIVE]` A new circular raises a limit from ₹1 lakh to ₹2 lakh and supersedes the old one. The pipeline adds the new circular but leaves the old one. Both are retrieved; sometimes the model quotes ₹1 lakh. The answer is **grounded** (it is in the context) but **wrong**. Fix: when a circular is superseded, delete or deactivate the old chunks, store `status` and `effective_from` metadata, and filter to `status = current`.

**Worked example (L4)** `[ILLUSTRATIVE]` The team switches to a new embedding model. An incremental update would re-embed only changed documents, leaving most vectors from the old model. A **full re-index** is needed (Lesson 2.3).

---

> **Optional · Beyond syllabus · S2.B.3.06 · RAG evaluation frameworks (e.g., RAGAS) awareness** · P4 · recognition only
>
> This topic is classified ENRICHMENT in the package: beyond the DM syllabus, no DM practice questions, excluded from the readiness score.
>
> `[FACT · SRC-197]` Ragas is an open-source evaluation library whose list of Retrieval Augmented Generation metrics includes Context Precision, Context Recall, Context Entities Recall, Noise Sensitivity, Response Relevancy and Faithfulness, among others. `[VERSIONED as of 2026-12-05]` `[EXPLANATION]` Frameworks like this often use an LLM as the judge, so their scores are themselves estimates and need spot checks by people. Treat any one framework's formula as one implementation of the general concepts in Lessons 3.1 to 3.3, not as the definition.

---

### Unit 3 comparisons

| Pair | Difference |
|---|---|
| Grounded vs correct | Supported by the context vs true in the world (SRC-084) |
| Groundedness vs faithfulness | Based on the context vs nothing added or contradicted (claim-level) |
| Answer relevance vs faithfulness | Addresses the question vs supported by the context |
| Context precision vs context recall | Relevant chunks ranked high vs all needed information retrieved |
| Incremental update vs full re-index | Changed documents only vs everything (model or chunking change) |
| Versioning vs deletion | Keep old versions but filter vs remove from the index |

### Unit 3 misconceptions checklist

- [ ] A grounded answer is always correct. (Not if the context is outdated.)
- [ ] A correct answer is always grounded. (Not if it came from memory.)
- [ ] A relevant answer is a faithful answer. (Relevance ignores support.)
- [ ] High faithfulness means the retriever is fine. (Context recall may be low.)
- [ ] Adding the new circular is enough. (Remove or filter the superseded one.)
- [ ] One framework's score is the official definition of faithfulness. (No single standard.)

### Banking applications `[ILLUSTRATIVE]`

- **Circular assistant:** claim-level checks plus citations before staff rely on an answer.
- **Rate and fee bot:** TTL and daily incremental updates so changed rates appear quickly.
- **Superseded rules:** status and effective-date metadata with a `current` filter.
- **Quality dashboard:** track context recall (retriever) and faithfulness (generator) separately on a fixed test set of staff questions.

### Unit 3 revision summary

- Groundedness: supported by the retrieved context. Grounded ≠ true.
- Faithfulness: no claims beyond or against the context; supported claims ÷ total claims.
- Relevance: answer relevance (addresses the question) vs context relevance, precision, recall (retriever).
- Citations: specific, verifiable pointers to the source passage.
- Freshness: incremental updates, full re-index on model change, versioning, TTL, remove superseded documents.

---

## Module M10 final revision sheet (one page)

| Topic | Remember |
|---|---|
| Why RAG | Proprietary + fresh knowledge, fewer hallucinations, citations, no retraining |
| RAG vs fine-tuning vs long context | Facts vs behaviour vs small stable corpus |
| Pipeline | Ingest → chunk → embed → index → retrieve → rerank → augment → generate → cite |
| Phases | Offline indexing; online query; same embedding model |
| Variants | Naive, advanced (rewrite, hybrid, rerank), modular, agentic |
| Ingestion | OCR only for scans; keep tables; capture metadata |
| Chunking | Fixed, overlap, recursive/structure-aware, semantic; tune size and overlap |
| Embeddings | Same model; fixed dimensions; normalised → dot = cosine |
| Similarity | Cosine/dot higher = closer; L2 lower = closer; exact vs ANN |
| Retrieval | Dense (meaning) vs BM25 (exact terms); hybrid + RRF 1/(k+rank); filters; MMR λ |
| Reranking | Bi-encoder retrieves (fast); cross-encoder reranks short list (accurate, slow) |
| Query transformation | Rewrite, expand, decompose, HyDE (embed a hypothetical answer) |
| Metrics | P@k = rel in k ÷ k; R@k = rel in k ÷ all rel; RR = 1/first rank; nDCG graded, 1 = perfect |
| Groundedness / faithfulness | Supported by context; claim-level; grounded ≠ true |
| Relevance | Answer relevance ≠ correctness; context precision vs recall |
| Freshness | Incremental vs full re-index; versioning; TTL; delete superseded |

---

## Sources cited in this module

All IDs resolve in the source register (`academic-handoff/source_register.csv`). Existing sources reused: SRC-001, SRC-059, SRC-063, SRC-084, SRC-124, SRC-125, SRC-182, SRC-184, SRC-185, SRC-186, SRC-187. New sources added for this module: SRC-188 to SRC-199 and SRC-410 to SRC-418 (see `m10_content_manifest.json` → `sources` for what each supports and how it was accessed).

*End of module M10 notes.*
