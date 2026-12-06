# Module M10: answer key and explanations

**Status:** Reviewed 2026-12-05 (Claude (delegated review for Virendra)): 48 items APPROVED, 0 RETIRED (none), 0 kept DRAFT_FOR_REVIEW. All items stay inactive (active=false). Do not open this file until you have answered the whole set.

**Version:** m10 v1 (5 Dec 2026).

**How to read it.** Each entry gives the keyed answer for the 5-option form and for the 4-option form (`options_4` in the question file), the explanation with source IDs, why each wrong option is wrong, and the lesson to revisit. Source IDs resolve in the source register.

**After checking:** tag each miss with one error tag (CONCEPT_GAP, CONFUSION_BETWEEN_SIMILAR_TERMS, MISREAD_QUESTION, CALCULATION_SLIP, TIME_PRESSURE_GUESS, OVERTHINKING_CHANGED_CORRECT, OUT_OF_SYLLABUS_UNKNOWN) and re-read the named lesson before re-trying.

## PS-M10-U1: Unit 1: RAG architecture and flow

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-10148 | S2.B.1.02 | B | D | D1 / L1 |
| 2 | IT-10149 | S2.B.1.01 | D | A | D1 / L2 |
| 3 | IT-10150 | S2.B.1.02 | E | C | D2 / L2 |
| 4 | IT-10151 | S2.B.1.03 | B | A | D2 / L2 |
| 5 | IT-10152 | S2.B.1.04 | E | C | D2 / L2 |
| 6 | IT-10153 | S2.B.1.01 | A | C | D2 / L3 |
| 7 | IT-10154 | S2.B.1.01 | D | A | D3 / L3 |
| 8 | IT-10155 | S2.B.1.02 | E | B | D3 / L3 |
| 9 | IT-10156 | S2.B.1.04 | B | C | D3 / L3 |
| 10 | IT-10157 | S2.B.1.01 | D | D | D4 / L4 |
| 11 | IT-10158 | S2.B.1.03 | C | D | D4 / L4 |

### 1. IT-10148 · S2.B.1.02 · conceptual · D1 / L1 · FOUNDATION

**Question.** Which sequence shows the RAG steps in the correct order?

- A. Embed, generate, chunk, retrieve, augment the prompt, index
- B. Chunk, embed, index, retrieve, augment the prompt, generate
- C. Index, generate, augment the prompt, chunk, embed, retrieve
- D. Retrieve, chunk, generate, embed, index, augment the prompt
- E. Generate, retrieve, embed, chunk, index, augment the prompt

**Answer: B** (4-option form: D). Chunk, embed, index, retrieve, augment the prompt, generate

**Explanation.** Documents are chunked, embedded and indexed; at question time chunks are retrieved, added to the prompt and the model generates (SRC-188).

**Why the other options are wrong:**
- A: Generation comes last, after retrieval and augmentation.
- C: Indexing needs embedded chunks first.
- D: Retrieval needs an index built from chunks first.
- E: Generation cannot come before retrieval.

**Sources:** SRC-188. **Revisit:** m10_learning_notes.md Lesson 1.2.

### 2. IT-10149 · S2.B.1.01 · conceptual · D1 / L2 · FOUNDATION

**Question.** What does retrieval-augmented generation change in an LLM application?

- A. It replaces the language model with a search engine that returns whole documents
- B. It raises the temperature so the model explores more possible answers before replying
- C. It retrains the model on the documents each night so that new facts enter its weights
- D. It adds retrieved passages to the prompt at answer time; the weights stay unchanged
- E. It enlarges the context window of the model so that it can read longer questions

**Answer: D** (4-option form: A). It adds retrieved passages to the prompt at answer time; the weights stay unchanged

**Explanation.** RAG combines the model's parametric memory (weights) with a non-parametric memory, a searchable index (SRC-059). Retrieved passages are placed in the prompt; nothing is retrained.

**Why the other options are wrong:**
- A: A model still generates the answer; retrieval only supplies context.
- B: Temperature controls randomness, not knowledge.
- C: That is training or fine-tuning, which RAG avoids.
- E: The window size is a model property; RAG fills it with relevant text.

**Sources:** SRC-059. **Revisit:** m10_learning_notes.md Lesson 1.1.

### 3. IT-10150 · S2.B.1.02 · conceptual · D2 / L2 · FOUNDATION

**Question.** A RAG prompt says: "If the answer is not in the context, reply Not found in the provided documents." What is the main purpose of this instruction?

- A. To reduce the number of tokens the embedding model must process
- B. To force the model to search the internet when the context is empty
- C. To stop users from asking questions outside the banking domain
- D. To make the retriever return more chunks on the next request
- E. To let the model abstain rather than invent facts that are missing

**Answer: E** (4-option form: C). To let the model abstain rather than invent facts that are missing

**Explanation.** Answer-only-from-context plus an explicit "not found" path reduces unsupported (hallucinated) answers; it is one of the core augmentation instructions (Lesson 1.2; SRC-188 on adding retrieved chunks to the prompt).

**Why the other options are wrong:**
- A: Embedding happens before generation and is unaffected.
- B: No search tool is involved.
- C: It handles missing evidence, not topic restriction.
- D: The instruction does not change retrieval.

**Sources:** SRC-188. **Revisit:** m10_learning_notes.md Lesson 1.2.

### 4. IT-10151 · S2.B.1.03 · conceptual · D2 / L2 · FOUNDATION

**Question.** Which RAG step runs in the online query phase rather than in the offline indexing phase?

- A. Building the approximate nearest-neighbour index
- B. Embedding the user's question with the embedding model
- C. Parsing newly added PDF circulars into plain text
- D. Embedding every document chunk and storing the vectors
- E. Splitting long documents into chunks with overlap

**Answer: B** (4-option form: A). Embedding the user's question with the embedding model

**Explanation.** Parsing, chunking, embedding chunks and building the index happen offline (SRC-412). Only the question, which arrives at run time, is embedded online.

**Why the other options are wrong:**
- A: The index is built before queries arrive.
- C: Parsing documents is indexing work.
- D: Chunk embeddings are computed in advance.
- E: Chunking is done when documents are indexed.

**Sources:** SRC-412. **Revisit:** m10_learning_notes.md Lesson 1.3.

### 5. IT-10152 · S2.B.1.04 · conceptual · D2 / L2 · FOUNDATION

**Question.** In the naive, advanced and modular classification of RAG, what does "advanced RAG" add to naive RAG?

- A. Removal of the vector index so that the model answers from its own weights
- B. A rule that every answer must be reviewed by a human before it is released
- C. A larger language model, while the retrieval steps remain exactly the same as before
- D. Fine-tuning of the model on the indexed documents in place of any retrieval
- E. Steps around retrieval such as query rewriting, hybrid search and reranking

**Answer: E** (4-option form: C). Steps around retrieval such as query rewriting, hybrid search and reranking

**Explanation.** The survey by Gao et al. names naive, advanced and modular RAG (SRC-198). Advanced RAG keeps the pipeline but adds pre-retrieval (rewriting), retrieval (hybrid) and post-retrieval (reranking) improvements.

**Why the other options are wrong:**
- A: That would not be RAG at all.
- B: Human review is a governance control, not the RAG paradigm.
- C: Model size is not what defines the paradigm.
- D: Advanced RAG still retrieves.

**Sources:** SRC-198. **Revisit:** m10_learning_notes.md Lesson 1.4.

### 6. IT-10153 · S2.B.1.01 · application · D2 / L3 · STANDARD

**Question.** A bank wants a staff assistant that answers from about 40,000 pages of circulars, updated every week, and shows the circular behind each answer. Which approach fits best?

- A. RAG over an index of the circulars, refreshed whenever they change
- B. Pasting all 40,000 pages into the prompt of every single request
- C. Relying on the base model, which already knows the bank's internal circulars
- D. Fine-tuning the model on all the circulars once and repeating it every year
- E. Training a new language model from scratch on the circulars alone

**Answer: A** (4-option form: C). RAG over an index of the circulars, refreshed whenever they change

**Explanation.** The corpus is large, changes often and answers need sources: these are the cases RAG is built for (SRC-188, SRC-412). Re-indexing changed circulars keeps answers current without retraining.

**Why the other options are wrong:**
- B: Far beyond a context window, and costly on every request.
- C: Internal circulars are not in a public model's training data.
- D: Fine-tuning is poor at adding changing facts (SRC-417) and gives no citations.
- E: Enormous cost and still no freshness or citations.

**Sources:** SRC-188, SRC-412, SRC-417. **Revisit:** m10_learning_notes.md Lesson 1.1.

### 7. IT-10154 · S2.B.1.01 · scenario · D3 / L3 · STANDARD

**Question.** A help tool must answer questions about one 30-page product brochure that changes twice a year. The whole brochure fits comfortably in the model's context window. What is the simplest suitable design?

- A. Build a full RAG pipeline with chunking, a vector index and a reranker
- B. Ask users to paste the relevant page of the brochure into each question
- C. Use an autonomous agent that searches the internet for the brochure
- D. Put the full brochure in the prompt and update it whenever it changes
- E. Fine-tune the model on the brochure and retrain it after each revision

**Answer: D** (4-option form: A). Put the full brochure in the prompt and update it whenever it changes

**Explanation.** When the knowledge base is small enough for the window, including it in the prompt is the simplest option; RAG becomes necessary as the knowledge base grows (SRC-188).

**Why the other options are wrong:**
- A: Works, but adds parts that a small, stable corpus does not need.
- B: Pushes the work onto users and fails when they pick the wrong page.
- C: Adds risk and cost; the document is already available.
- E: Retraining for twice-yearly edits is costly and unnecessary.

**Sources:** SRC-188. **Revisit:** m10_learning_notes.md Lesson 1.1.

### 8. IT-10155 · S2.B.1.02 · scenario · D3 / L3 · STANDARD

**Question.** The circular that answers a question is in the index, but it never appears among the chunks passed to the model, so the answer is "not found". In which part of the pipeline does the failure lie?

- A. Ingestion: the circular was never parsed into the index at all
- B. Citation: the model forgot to add a reference to the source circular
- C. Generation: the model ignored a chunk that was in its prompt context
- D. Augmentation: the prompt template placed the chunks in the wrong order
- E. Retrieval: the circular never reaches the top-k results for the query

**Answer: E** (4-option form: B). Retrieval: the circular never reaches the top-k results for the query

**Explanation.** The document is indexed (so ingestion worked) but not retrieved, so the chunk never reached the prompt: a retrieval failure (embed, search, top-k). Generation and citation come later (Lesson 1.2; SRC-188).

**Why the other options are wrong:**
- A: The stem says the circular is in the index.
- B: Citation cannot fix missing evidence.
- C: The chunk was never in the prompt, so the model could not ignore it.
- D: Order matters little when the chunk is absent.

**Sources:** SRC-188. **Revisit:** m10_learning_notes.md Lesson 1.2.

### 9. IT-10156 · S2.B.1.04 · scenario · D3 / L3 · STANDARD

**Question.** A loan assistant lets the model decide which index to search first, read the results, and search again with a new query when a required figure is still missing. Which RAG variant is this?

- A. Fine-tuned RAG, because the model learned the loan rules in training
- B. Agentic RAG, where the model controls when and what to retrieve
- C. Long-context prompting, because all loan documents are in the prompt
- D. GraphRAG, because it builds community summaries of the documents
- E. Naive RAG, because it uses a single vector search per question

**Answer: B** (4-option form: C). Agentic RAG, where the model controls when and what to retrieve

**Explanation.** When retrieval becomes a tool that the model calls in a loop, deciding whether, what and how often to retrieve, the design is agentic RAG; Azure AI Search, for example, describes agentic retrieval that generates multiple subqueries (SRC-412).

**Why the other options are wrong:**
- A: No training step is described.
- C: Nothing is pasted wholesale; the model searches.
- D: No knowledge graph or community summaries are described.
- E: Naive RAG retrieves once with a fixed query.

**Sources:** SRC-412. **Revisit:** m10_learning_notes.md Lesson 1.4.

### 10. IT-10157 · S2.B.1.01 · scenario · D4 / L4 · CHALLENGING

**Question.** A bank already runs RAG over its policies. Answers are factually right, but they do not follow the bank's fixed complaint-reply structure and tone. Which change addresses this need most directly?

- A. Re-embed the whole corpus with a larger embedding model to improve retrieval
- B. Add more policy documents to the index so that more passages are retrieved per question
- C. Switch from vector search to keyword search so that exact policy words are matched
- D. Change behaviour through instructions or fine-tuning; the gap is style, not facts
- E. Raise top-k from 5 to 50 so that the model sees every policy on each question

**Answer: D** (4-option form: D). Change behaviour through instructions or fine-tuning; the gap is style, not facts

**Explanation.** RAG supplies facts through the prompt; fine-tuning and instructions change behaviour such as format and tone. The facts are already right, so retrieval changes do not help (SRC-417 on fine-tuning being weak for new facts, which is not the need here).

**Why the other options are wrong:**
- A: Retrieval quality is not the problem.
- B: More documents add facts, not a reply structure.
- C: Retrieval method does not control the reply style.
- E: More chunks add noise and cost; format is unaffected.

**Sources:** SRC-417. **Revisit:** m10_learning_notes.md Lesson 1.1.

### 11. IT-10158 · S2.B.1.03 · scenario · D4 / L4 · CHALLENGING

**Question.** Answers from a RAG system are slow. A developer proposes re-embedding all 2 million stored chunks for every question "so the vectors are always fresh". The documents change only weekly. What is the best assessment?

- A. Reject it, because embeddings can only be computed once and never refreshed
- B. Accept it: re-embedding per question is the standard way to keep answers fresh
- C. Reject it: it moves offline work into every single query, with no real gain
- D. Accept it, but only for questions that mention a date or a recent event
- E. Accept it, as long as the embedding model is switched to a smaller one

**Answer: C** (4-option form: D). Reject it: it moves offline work into every single query, with no real gain

**Explanation.** Chunk vectors change only when documents change, so they are computed offline and refreshed on document updates (SRC-412). Re-embedding per question multiplies latency without changing any vector.

**Why the other options are wrong:**
- A: Embeddings can be recomputed when documents change.
- B: Freshness comes from re-indexing changed documents, not per-query embedding.
- D: Still re-embeds unchanged chunks on the online path.
- E: A smaller model still repeats unnecessary work per query and breaks consistency with stored vectors.

**Sources:** SRC-412. **Revisit:** m10_learning_notes.md Lesson 1.3.

## PS-M10-U2: Unit 2: Document ingestion, chunking, embeddings, vector search, retrieval and reranking

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-10159 | S2.B.2.01 | B | B | D1 / L1 |
| 2 | IT-10160 | S2.B.2.07 | A | D | D1 / L1 |
| 3 | IT-10161 | S2.B.2.01 | C | C | D2 / L2 |
| 4 | IT-10162 | S2.B.2.02 | C | B | D2 / L2 |
| 5 | IT-10163 | S2.B.2.03 | C | B | D2 / L2 |
| 6 | IT-10164 | S2.B.2.05 | B | A | D2 / L2 |
| 7 | IT-10165 | S2.B.2.06 | B | D | D2 / L2 |
| 8 | IT-10166 | S2.B.2.08 | A | A | D2 / L2 |
| 9 | IT-10167 | S2.B.2.04 | A | A | D2 / L2 |
| 10 | IT-10168 | S2.B.2.07 | D | D | D2 / L2 |
| 11 | IT-10169 | S2.B.2.01 | D | B | D2 / L2 |
| 12 | IT-10170 | S2.B.2.02 | C | B | D3 / L3 |
| 13 | IT-10171 | S2.B.2.04 | D | B | D3 / L3 |
| 14 | IT-10172 | S2.B.2.03 | E | B | D3 / L3 |
| 15 | IT-10173 | S2.B.2.05 | A | C | D3 / L3 |
| 16 | IT-10174 | S2.B.2.08 | C | D | D3 / L3 |
| 17 | IT-10175 | S2.B.2.08 | A | C | D3 / L3 |
| 18 | IT-10176 | S2.B.2.05 | B | A | D3 / L3 |
| 19 | IT-10177 | S2.B.2.04 | E | B | D3 / L4 |
| 20 | IT-10178 | S2.B.2.02 | C | D | D4 / L4 |
| 21 | IT-10179 | S2.B.2.03 | E | A | D4 / L4 |
| 22 | IT-10180 | S2.B.2.05 | D | B | D4 / L4 |
| 23 | IT-10181 | S2.B.2.06 | A | B | D4 / L4 |

### 1. IT-10159 · S2.B.2.01 · conceptual · D1 / L1 · FOUNDATION

**Question.** During ingestion, when is optical character recognition (OCR) needed?

- A. For every PDF, because PDF text cannot be read directly
- B. When a PDF is a scanned image with no embedded text layer
- C. For HTML pages, to remove menus and navigation links
- D. For Word files, to convert tracked changes into text
- E. Only after chunking, to check each chunk for typing errors

**Answer: B** (4-option form: B). When a PDF is a scanned image with no embedded text layer

**Explanation.** OCR converts images of text into text. Unstructured, for example, applies OCR "only if the text is not already available in the PDF document" (SRC-414).

**Why the other options are wrong:**
- A: Digital PDFs have a text layer that can be extracted without OCR.
- C: HTML cleaning is parsing, not OCR.
- D: Word files contain text already.
- E: OCR is part of ingestion, before chunking.

**Sources:** SRC-414. **Revisit:** m10_learning_notes.md Lesson 2.1.

### 2. IT-10160 · S2.B.2.07 · conceptual · D1 / L1 · FOUNDATION

**Question.** In HyDE (Hypothetical Document Embeddings), what is embedded and used for the vector search?

- A. A hypothetical answer document written by an LLM for the query
- B. The reranker's relevance scores for the top candidates
- C. Every document in the corpus, embedded again per query
- D. The final answer after it has been shown to the user
- E. The list of keywords extracted from the original query

**Answer: A** (4-option form: D). A hypothetical answer document written by an LLM for the query

**Explanation.** HyDE asks an instruction-following model to write a hypothetical document for the query, embeds it, and retrieves real documents near that vector (SRC-199).

**Why the other options are wrong:**
- B: Scores are not embedded.
- C: Corpus vectors are computed offline.
- D: Retrieval happens before any answer is shown.
- E: Keywords are not the HyDE input.

**Sources:** SRC-199. **Revisit:** m10_learning_notes.md Lesson 2.7.

### 3. IT-10161 · S2.B.2.01 · conceptual · D2 / L2 · FOUNDATION

**Question.** Why should ingestion capture metadata such as circular number, effective date, page number and department for each chunk?

- A. To replace the chunk text, so that only metadata is sent to the model
- B. Because the language model cannot generate text without page numbers
- C. To support filtering, citations and freshness checks further on
- D. To make each chunk's embedding vector longer and therefore more accurate
- E. Because metadata removes the need for chunking long documents

**Answer: C** (4-option form: C). To support filtering, citations and freshness checks further on

**Explanation.** Metadata drives metadata filters (SRC-186), lets answers cite a specific location, and supports keeping only current versions (Lesson 2.1). It does not change the embedding length.

**Why the other options are wrong:**
- A: The model still needs the chunk text to answer.
- B: Generation does not require page numbers.
- D: Vector length is fixed by the embedding model.
- E: Long documents still need splitting.

**Sources:** SRC-186, SRC-414. **Revisit:** m10_learning_notes.md Lesson 2.1.

### 4. IT-10162 · S2.B.2.02 · conceptual · D2 / L2 · FOUNDATION

**Question.** What is the main purpose of overlap between neighbouring chunks?

- A. It reduces the total number of chunks that must be embedded
- B. It guarantees that every chunk has exactly the same token count
- C. A sentence near a boundary appears whole in at least one chunk
- D. It lets the retriever skip chunks that share text with others
- E. It removes the need to choose a chunk size for each document

**Answer: C** (4-option form: B). A sentence near a boundary appears whole in at least one chunk

**Explanation.** Overlap repeats some text across boundaries so that facts cut at a boundary survive intact in one chunk; Microsoft's guidance gives example overlaps of 10-15% and 25% (SRC-411). The cost is more chunks.

**Why the other options are wrong:**
- A: Overlap increases the number of chunks.
- B: Overlap does not set chunk length.
- D: Retrievers do not skip overlapping chunks.
- E: Chunk size still has to be chosen.

**Sources:** SRC-411. **Revisit:** m10_learning_notes.md Lesson 2.2.

### 5. IT-10163 · S2.B.2.03 · conceptual · D2 / L2 · FOUNDATION

**Question.** Which rule must a RAG system follow when embedding the user's query?

- A. Use the chat model's output tokens as the query vector for the search
- B. Use random vectors of the same length to protect the privacy of the query
- C. Use the same embedding model that produced the stored document vectors
- D. Use the largest embedding model available, whatever embedded the documents
- E. Use a different model from the documents so that the vectors stay diverse

**Answer: C** (4-option form: B). Use the same embedding model that produced the stored document vectors

**Explanation.** Each embedding model defines its own vector space; distances are only meaningful within one space. Anthropic's Voyage example embeds documents and queries with the same model (SRC-189).

**Why the other options are wrong:**
- A: Output tokens are not an embedding.
- B: Random vectors carry no meaning.
- D: A different model, even a better one, gives incomparable vectors.
- E: Mixing models breaks similarity.

**Sources:** SRC-189, SRC-125. **Revisit:** m10_learning_notes.md Lesson 2.3.

### 6. IT-10164 · S2.B.2.05 · conceptual · D2 / L2 · FOUNDATION

**Question.** Staff often search for exact identifiers such as "RBI/2026-27/41" or an IFSC code. Why does adding BM25 keyword search help?

- A. BM25 reranks chunks by reading the query and chunk together
- B. BM25 matches exact terms, which dense embeddings can miss
- C. BM25 converts identifiers into vectors with more dimensions
- D. BM25 needs no index, so it searches the documents directly
- E. BM25 understands synonyms better than any embedding model

**Answer: B** (4-option form: A). BM25 matches exact terms, which dense embeddings can miss

**Explanation.** Embeddings capture meaning but "can miss crucial exact matches"; BM25 uses lexical matching and is effective for unique identifiers (SRC-188; BM25 weighting in SRC-192).

**Why the other options are wrong:**
- A: That describes a cross-encoder.
- C: BM25 is sparse, not dense.
- D: BM25 uses an inverted index.
- E: Synonyms are a strength of dense retrieval, not BM25.

**Sources:** SRC-188, SRC-192. **Revisit:** m10_learning_notes.md Lesson 2.5.

### 7. IT-10165 · S2.B.2.06 · conceptual · D2 / L2 · FOUNDATION

**Question.** How does a cross-encoder reranker differ from the bi-encoder used for first-stage retrieval?

- A. It embeds documents in advance so that search over millions is fast
- B. It reads the query and a candidate together and scores the pair
- C. It generates a hypothetical answer and searches with its embedding
- D. It matches exact keywords only, using term frequency and length
- E. It splits documents into chunks before they are stored in the index

**Answer: B** (4-option form: D). It reads the query and a candidate together and scores the pair

**Explanation.** A bi-encoder embeds queries and documents independently (pre-computable); a cross-encoder passes the query and document together through the transformer and is more accurate but slower (SRC-193).

**Why the other options are wrong:**
- A: That describes the bi-encoder.
- C: That describes HyDE.
- D: That describes BM25.
- E: That is chunking.

**Sources:** SRC-193. **Revisit:** m10_learning_notes.md Lesson 2.6.

### 8. IT-10166 · S2.B.2.08 · conceptual · D2 / L2 · FOUNDATION

**Question.** What does nDCG@k take into account that precision@k does not?

- A. Graded relevance and position, scaled so a perfect ranking scores 1
- B. The number of relevant documents in the whole index that were never retrieved at all
- C. The share of answer claims that are supported by the retrieved context passages
- D. Only whether at least one relevant result appears anywhere among the first k results
- E. The time taken by the search engine to return the first k results for the query

**Answer: A** (4-option form: A). Graded relevance and position, scaled so a perfect ranking scores 1

**Explanation.** DCG uses both rank and rating, and the normalised version divides by the ideal DCG so a perfect ranking is 1 (SRC-418, SRC-191). Precision@k only counts relevant results in the top k.

**Why the other options are wrong:**
- B: That relates to recall.
- C: That is faithfulness, a generation measure.
- D: That is closer to a hit rate.
- E: Latency is not a ranking metric.

**Sources:** SRC-418, SRC-191. **Revisit:** m10_learning_notes.md Lesson 2.8.

### 9. IT-10167 · S2.B.2.04 · application · D2 / L2 · FOUNDATION

**Question.** A vector search uses Euclidean (L2) distance. Three chunks are at distances 0.35, 0.12 and 0.64 from the query. Which chunk is the top-1 result?

- A. The chunk at 0.12
- B. All three tie at top-1
- C. The chunk at 0.35
- D. It cannot be decided
- E. The chunk at 0.64

**Answer: A** (4-option form: A). The chunk at 0.12

**Explanation.** L2 is a distance: smaller means closer. 0.12 is the nearest (Lesson 2.4; pgvector lists L2 distance as one of its operators, SRC-182).

**Why the other options are wrong:**
- B: The distances differ.
- C: Middle distance.
- D: Distance alone decides the ranking.
- E: Largest distance means least similar.

**Sources:** SRC-182. **Revisit:** m10_learning_notes.md Lesson 2.4.

### 10. IT-10168 · S2.B.2.07 · application · D2 / L2 · FOUNDATION

**Question.** After asking about fixed-deposit rates, a customer types "What about for seniors?". Which query transformation helps retrieval most?

- A. Lower top-k so that fewer chunks are retrieved
- B. Embed it exactly as typed, since shorter queries retrieve better
- C. Apply MMR so that the results become more diverse
- D. Rewrite it as "fixed deposit interest rates for senior citizens"
- E. Expand it with the word "seniors" repeated several times

**Answer: D** (4-option form: D). Rewrite it as "fixed deposit interest rates for senior citizens"

**Explanation.** Query rewriting turns a follow-up that depends on the conversation into a self-contained search query (Lesson 2.7). Azure AI Search's agentic mode similarly rewrites questions into targeted subqueries (SRC-412).

**Why the other options are wrong:**
- A: Fewer results do not fix a vague query.
- B: The bare follow-up lacks the topic.
- C: Diversity does not supply the topic.
- E: Repetition adds no missing context.

**Sources:** SRC-412. **Revisit:** m10_learning_notes.md Lesson 2.7.

### 11. IT-10169 · S2.B.2.01 · scenario · D2 / L2 · FOUNDATION

**Question.** A fee schedule table is ingested as one flat line of text: "Service Charge Metro Rural NEFT 2 1 RTGS 25 20". What is the main risk for retrieval and answering?

- A. The model will refuse to read any text that contains numbers
- B. The table will be embedded with more dimensions than plain text
- C. The chunk will automatically be removed from the vector index
- D. The link between each number and its row and column is lost
- E. OCR will be needed later because the table has become an image

**Answer: D** (4-option form: B). The link between each number and its row and column is lost

**Explanation.** Flattening loses table structure, so the model may pair the wrong number with the wrong service or area. Keeping tables as structured elements, for example HTML in Unstructured's table metadata, preserves it (SRC-414).

**Why the other options are wrong:**
- A: Models read numbers in text.
- B: Dimensions are fixed by the embedding model.
- C: Nothing removes it automatically.
- E: It is already text, not an image.

**Sources:** SRC-414. **Revisit:** m10_learning_notes.md Lesson 2.1.

### 12. IT-10170 · S2.B.2.02 · conceptual · D3 / L3 · STANDARD

**Question.** A team makes each chunk a whole 40-page chapter so that "no context is lost". What problem is this most likely to cause?

- A. Chunks become too short to carry meaning, so retrieval returns isolated sentence fragments
- B. The model can no longer cite sources, because chapters have no page numbers
- C. Each vector blurs many topics, and retrieved chunks fill the prompt with irrelevant text
- D. The embedding model returns vectors of different lengths for each of the chapters
- E. Overlap between chapters becomes impossible, so the index can no longer be built

**Answer: C** (4-option form: B). Each vector blurs many topics, and retrieved chunks fill the prompt with irrelevant text

**Explanation.** Very large chunks average many topics into one vector and waste tokens; inputs may also exceed embedding limits. Chunking exists partly because content is "poorly represented as a single vector" (SRC-411).

**Why the other options are wrong:**
- A: That is the small-chunk problem, the opposite case.
- B: Page metadata can still be stored.
- D: One model always gives the same vector length.
- E: Overlap is optional and does not block indexing.

**Sources:** SRC-411. **Revisit:** m10_learning_notes.md Lesson 2.2.

### 13. IT-10171 · S2.B.2.04 · conceptual · D3 / L3 · STANDARD

**Question.** A RAG index holds 50 million chunks and must answer within a second. What is the usual trade-off when an approximate nearest-neighbour (ANN) index replaces exact k-NN search?

- A. Exact keyword matching, at the cost of losing semantic similarity
- B. Perfect recall, at the cost of much slower search on every query
- C. Stronger security, at the cost of exposing chunk text to every user
- D. Much faster search, but some true nearest neighbours may be missed
- E. Smaller vectors, at the cost of having to retrain the embedding model

**Answer: D** (4-option form: B). Much faster search, but some true nearest neighbours may be missed

**Explanation.** Exact search compares the query with every vector; ANN indexes such as HNSW or IVF search a subset, trading some recall for speed (SRC-182, SRC-184).

**Why the other options are wrong:**
- A: ANN is still vector (semantic) search.
- B: That describes exact search.
- C: Security is unrelated to the index type.
- E: ANN does not change the embedding model.

**Sources:** SRC-182, SRC-184. **Revisit:** m10_learning_notes.md Lesson 2.4.

### 14. IT-10172 · S2.B.2.03 · application · D3 / L3 · STANDARD

**Question.** Two embeddings are normalised to length 1: a = (0.28, 0.96) and b = (0.6, 0.8). What is their cosine similarity?

- A. 0.880
- B. 0.168
- C. 0.768
- D. 1.000
- E. 0.936

**Answer: E** (4-option form: B). 0.936

**Explanation.** For unit vectors, cosine similarity equals the dot product (SRC-124; SRC-189): 0.28 × 0.6 + 0.96 × 0.8 = 0.168 + 0.768 = 0.936.

**Why the other options are wrong:**
- A: Arithmetic slip in the sum.
- B: Only the first product.
- C: Only the second product.
- D: Only identical directions give 1.

**Sources:** SRC-124, SRC-189. **Revisit:** m10_learning_notes.md Lesson 2.3.

### 15. IT-10173 · S2.B.2.05 · application · D3 / L3 · STANDARD

**Question.** Hybrid search fuses two ranked lists with reciprocal rank fusion, score = sum of 1/(60 + rank). Chunk X is rank 1 in the keyword list only. Chunk Y is rank 2 in both lists. Chunk Z is rank 3 in the vector list only. Which chunk ranks first after fusion?

- A. Y
- B. X and Y tie for first place
- C. X and Z tie for first place
- D. Z
- E. X

**Answer: A** (4-option form: C). Y

**Explanation.** Y = 2/62 ≈ 0.0323; X = 1/61 ≈ 0.0164; Z = 1/63 ≈ 0.0159. Appearing in both lists wins (RRF formula and default constant 60, SRC-415).

**Why the other options are wrong:**
- B: Y scores almost twice X.
- C: X and Z differ slightly, and both are below Y.
- D: Lowest score.
- E: Rank 1 in one list scores only about half of Y.

**Sources:** SRC-415, SRC-188. **Revisit:** m10_learning_notes.md Lesson 2.5.

### 16. IT-10174 · S2.B.2.08 · application · D3 / L3 · STANDARD

**Question.** For one query the index holds 6 relevant chunks. The top 5 results are, in order: not relevant, relevant, relevant, not relevant, relevant. What are precision@5 and recall@5?

- A. 0.6 and 0.6
- B. 0.5 and 0.6
- C. 0.6 and 0.5
- D. 0.4 and 0.5
- E. 0.5 and 0.5

**Answer: C** (4-option form: D). 0.6 and 0.5

**Explanation.** 3 relevant in the top 5: precision@5 = 3/5 = 0.6; recall@5 = 3/6 = 0.5 (definitions, SRC-418).

**Why the other options are wrong:**
- A: Recall divides by all 6 relevant chunks.
- B: Precision and recall swapped.
- D: Counts the non-relevant results instead.
- E: Precision divides by k = 5.

**Sources:** SRC-418. **Revisit:** m10_learning_notes.md Lesson 2.8.

### 17. IT-10175 · S2.B.2.08 · application · D3 / L3 · STANDARD

**Question.** Over three test queries, the first relevant result appears at rank 2, rank 1, and not at all in the returned list. What is the mean reciprocal rank (MRR)?

- A. 0.50
- B. 1.50
- C. 0.75
- D. 0.67
- E. 0.33

**Answer: A** (4-option form: C). 0.50

**Explanation.** Reciprocal ranks are 1/2, 1/1 and 0; mean = 1.5 / 3 = 0.50 (SRC-418).

**Why the other options are wrong:**
- B: The sum, not the mean.
- C: Averages over two queries only, ignoring the miss.
- D: Treats the miss as rank 2.
- E: Counts only the query at rank 1.

**Sources:** SRC-418. **Revisit:** m10_learning_notes.md Lesson 2.8.

### 18. IT-10176 · S2.B.2.05 · scenario · D3 / L3 · STANDARD

**Question.** A staff assistant keeps returning paragraphs from withdrawn circulars alongside current ones. Each chunk carries a status field in its metadata. Which retrieval change fixes this most directly?

- A. Use a larger embedding model so that withdrawn text gets lower scores
- B. Apply a metadata filter such as status = current to every search
- C. Switch to a cross-encoder so that withdrawn chunks are never retrieved
- D. Increase the chunk overlap from 10% to 25% in the ingestion step
- E. Add the word "current" to every user question before it is embedded

**Answer: B** (4-option form: A). Apply a metadata filter such as status = current to every search

**Explanation.** Vector databases combine metadata conditions with similarity search (Qdrant must/must_not clauses, SRC-186; pre- vs post-filtering, SRC-187). A status filter excludes withdrawn documents regardless of similarity.

**Why the other options are wrong:**
- A: Similarity does not encode whether a circular is withdrawn.
- C: Rerankers score relevance, not status.
- D: Overlap affects boundaries, not document status.
- E: One word in the query does not exclude documents.

**Sources:** SRC-186, SRC-187. **Revisit:** m10_learning_notes.md Lesson 2.5.

### 19. IT-10177 · S2.B.2.04 · scenario · D3 / L4 · STANDARD

**Question.** A policy assistant retrieves only the top 3 chunks. Testing shows the needed chunk is often ranked 10th to 40th. Prompts must stay small. Which change fits best?

- A. Switch from ANN to exact search, which always ranks the needed chunk first
- B. Shorten each user question so that its embedding matches more chunks
- C. Put all 50 retrieved chunks straight into the prompt for every question
- D. Lower top-k to 1 so that only the most similar chunk ever reaches the model
- E. Retrieve a larger top-k, such as 50, then rerank and keep the best 5

**Answer: E** (4-option form: B). Retrieve a larger top-k, such as 50, then rerank and keep the best 5

**Explanation.** A larger first-stage k raises recall; a reranker then keeps a few strong chunks so the prompt stays small. Anthropic's experiments retrieved 150 and kept 20 after reranking (SRC-188).

**Why the other options are wrong:**
- A: Exact search finds the true nearest vectors, but the needed chunk may still not be the nearest.
- B: Shorter questions usually lose information.
- C: Recall rises but the prompt becomes large and noisy.
- D: Recall falls further.

**Sources:** SRC-188. **Revisit:** m10_learning_notes.md Lesson 2.4.

### 20. IT-10178 · S2.B.2.02 · scenario · D4 / L4 · CHALLENGING

**Question.** A loan policy is split into fixed 100-token chunks with no overlap. The clause "Maximum tenure 30 years, subject to age not exceeding 70 at maturity" is split after "30 years,". Questions about the age condition get wrong answers. Which fix addresses the cause?

- A. Raise the temperature of the model so it infers the missing part of the clause
- B. Remove the metadata from each chunk so that more text fits into the vector
- C. Split by clause or section, or add overlap, so that each clause stays whole
- D. Switch from cosine similarity to Euclidean distance for the vector search
- E. Reduce the chunk size to 50 tokens so that more chunks are retrieved per query

**Answer: C** (4-option form: D). Split by clause or section, or add overlap, so that each clause stays whole

**Explanation.** The cause is a chunk boundary cutting a clause. Structure-aware chunking (split on sentence or section boundaries) or overlap keeps it together (SRC-411; SRC-188 on boundaries and overlap affecting retrieval).

**Why the other options are wrong:**
- A: Temperature cannot restore text that is not in the context.
- B: Metadata is not the cause.
- D: The metric does not join split text.
- E: Smaller chunks cut clauses more often.

**Sources:** SRC-411, SRC-188. **Revisit:** m10_learning_notes.md Lesson 2.2.

### 21. IT-10179 · S2.B.2.03 · scenario · D4 / L4 · CHALLENGING

**Question.** A team switches its query embedding to a newer model but keeps 5 lakh document chunks that were embedded with the old model. Retrieval quality collapses. What should they do?

- A. Increase top-k so that the correct chunks appear somewhere in the longer result list
- B. Add a reranker, which will correct for the mismatch between the two embedding models
- C. Lower the temperature of the generator so that answers become more deterministic
- D. Switch the similarity measure from cosine to dot product for the new query vectors
- E. Re-embed every stored chunk with the new model before using it

**Answer: E** (4-option form: A). Re-embed every stored chunk with the new model before using it

**Explanation.** Vectors from different models are not comparable, so similarity scores are meaningless. All stored vectors must come from the query model (SRC-189); this needs a full re-embedding.

**Why the other options are wrong:**
- A: Larger k does not make incomparable scores meaningful.
- B: A reranker only sees the poor candidates retrieval found.
- C: Generation cannot fix retrieval.
- D: Changing the metric does not align two vector spaces.

**Sources:** SRC-189. **Revisit:** m10_learning_notes.md Lesson 2.3.

### 22. IT-10180 · S2.B.2.05 · scenario · D4 / L4 · CHALLENGING

**Question.** The top 5 chunks for a question are near-identical copies of the same KYC clause from five yearly versions of a circular, crowding out other useful passages. Which retrieval technique targets this problem?

- A. Raising top-k to 5,000 so that other passages eventually appear in the list
- B. Exact k-NN search, because ANN indexes create duplicate chunks during search
- C. A larger embedding dimension, so the five copies receive more distinct vectors
- D. Maximal marginal relevance, penalising similarity to chunks already chosen
- E. Pure keyword search, because duplicates only appear with vector retrieval

**Answer: D** (4-option form: B). Maximal marginal relevance, penalising similarity to chunks already chosen

**Explanation.** MMR selects each next document by balancing relevance to the query against similarity to documents already chosen; λ = 1 is plain relevance ranking (SRC-416). A metadata filter on current versions would also help.

**Why the other options are wrong:**
- A: Floods the pipeline without fixing the ranking.
- B: ANN does not create duplicates; the corpus contains them.
- C: Near-identical text still gets near-identical vectors.
- E: Keyword search returns duplicates too.

**Sources:** SRC-416. **Revisit:** m10_learning_notes.md Lesson 2.5.

### 23. IT-10181 · S2.B.2.06 · scenario · D4 / L4 · CHALLENGING

**Question.** Because a cross-encoder is more accurate, a developer proposes scoring all 3 million chunks with it for every question and dropping the vector index. What is the best response?

- A. Keep the index as a fast first stage, and rerank only its top 100 or so hits
- B. Agree, but run the cross-encoder only once a day for all expected questions
- C. Disagree, because a cross-encoder is less accurate than a bi-encoder retriever
- D. Agree, because accuracy matters more than latency in every banking application
- E. Disagree, because a cross-encoder cannot score text that comes from PDF files

**Answer: A** (4-option form: B). Keep the index as a fast first stage, and rerank only its top 100 or so hits

**Explanation.** Scoring millions of query-document pairs with a cross-encoder "would be rather slow"; the standard design retrieves about 100 candidates quickly and reranks them (SRC-193; SRC-188 notes reranking adds latency).

**Why the other options are wrong:**
- B: Questions are unknown in advance; pairs cannot be pre-scored.
- C: Cross-encoders are more accurate, not less.
- D: Millions of model runs per question are impractical.
- E: Ingested PDF text is plain text.

**Sources:** SRC-193, SRC-188. **Revisit:** m10_learning_notes.md Lesson 2.6.

## PS-M10-U3: Unit 3: Groundedness, relevance, faithfulness and knowledge freshness

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-10182 | S2.B.3.05 | C | D | D1 / L1 |
| 2 | IT-10183 | S2.B.3.01 | B | C | D2 / L2 |
| 3 | IT-10184 | S2.B.3.02 | B | A | D2 / L2 |
| 4 | IT-10185 | S2.B.3.03 | E | C | D2 / L2 |
| 5 | IT-10186 | S2.B.3.05 | A | C | D2 / L2 |
| 6 | IT-10187 | S2.B.3.04 | C | A | D2 / L2 |
| 7 | IT-10188 | S2.B.3.02 | D | C | D3 / L3 |
| 8 | IT-10189 | S2.B.3.01 | B | A | D3 / L3 |
| 9 | IT-10190 | S2.B.3.03 | A | A | D3 / L3 |
| 10 | IT-10191 | S2.B.3.04 | E | D | D3 / L3 |
| 11 | IT-10192 | S2.B.3.01 | A | D | D4 / L4 |
| 12 | IT-10193 | S2.B.3.02 | C | C | D4 / L4 |
| 13 | IT-10194 | S2.B.3.03 | E | B | D4 / L4 |
| 14 | IT-10195 | S2.B.3.04 | D | D | D4 / L4 |

### 1. IT-10182 · S2.B.3.05 · conceptual · D1 / L1 · FOUNDATION

**Question.** Why should a RAG answer cite the passages it used?

- A. So that the retriever returns the same chunks next time
- B. So that the answer uses fewer output tokens than usual
- C. So that a person can check each claim against its source
- D. So that the model no longer needs any retrieved context
- E. So that the embedding model can re-index the source later

**Answer: C** (4-option form: D). So that a person can check each claim against its source

**Explanation.** Citations let users verify claims and surface sources; one provider describes citations as returning the exact passages that support each claim (SRC-190).

**Why the other options are wrong:**
- A: Retrieval is not changed by citing.
- B: Token use is not the purpose.
- D: Citations depend on retrieved context.
- E: Indexing does not depend on citations.

**Sources:** SRC-190. **Revisit:** m10_learning_notes.md Lesson 3.4.

### 2. IT-10183 · S2.B.3.01 · conceptual · D2 / L2 · FOUNDATION

**Question.** In a RAG system, when is an answer called grounded?

- A. When it is written in a confident tone with no hedging words
- B. When its content is supported by the retrieved context given to the model
- C. When the user rates the answer as helpful in a feedback survey
- D. When it matches what the model learned during its original training
- E. When it is shorter than the retrieved context it was based on

**Answer: B** (4-option form: C). When its content is supported by the retrieved context given to the model

**Explanation.** Groundedness is judged against the supplied context, not the model's memory. Content that cannot be verified from the source is an extrinsic hallucination, even if it happens to be true (SRC-084).

**Why the other options are wrong:**
- A: Tone says nothing about support.
- C: Helpfulness is a different quality.
- D: Memory is exactly what grounding avoids relying on.
- E: Length is irrelevant.

**Sources:** SRC-084. **Revisit:** m10_learning_notes.md Lesson 3.1.

### 3. IT-10184 · S2.B.3.02 · conceptual · D2 / L2 · FOUNDATION

**Question.** How is faithfulness usually checked at claim level?

- A. Compare the answer's length with the total length of the retrieved context
- B. Split the answer into claims and check each against the retrieved context
- C. Check whether the answer repeats the user's question word for word
- D. Count how many chunks were retrieved before the answer was generated
- E. Ask the user whether the answer sounded confident and well written

**Answer: B** (4-option form: A). Split the answer into claims and check each against the retrieved context

**Explanation.** Faithfulness means staying consistent with the provided source (SRC-084). Claim-level checks split the answer into claims and test each against the context; Ragas is one library that scores it this way (SRC-063).

**Why the other options are wrong:**
- A: Length ratio says nothing about support.
- C: Repeating the question is unrelated.
- D: Retrieval count is not a faithfulness check.
- E: Confidence is not evidence.

**Sources:** SRC-084, SRC-063. **Revisit:** m10_learning_notes.md Lesson 3.2.

### 4. IT-10185 · S2.B.3.03 · conceptual · D2 / L2 · FOUNDATION

**Question.** What does answer relevance measure in a RAG evaluation?

- A. Whether the retrieved context contains everything a correct answer needs
- B. Whether the documents in the index are the latest versions available
- C. Whether the retriever ranked relevant chunks at the top of its results
- D. Whether every claim in the answer is supported by the retrieved context
- E. Whether the answer addresses the question, not whether it is factually correct

**Answer: E** (4-option form: C). Whether the answer addresses the question, not whether it is factually correct

**Explanation.** Answer relevance is about matching the question's intent; one library notes its measure works "without evaluating factual accuracy" (SRC-196). Support in context is faithfulness; ranking is context precision; completeness is context recall.

**Why the other options are wrong:**
- A: That is context recall.
- B: That is freshness.
- C: That is context precision.
- D: That is faithfulness.

**Sources:** SRC-196. **Revisit:** m10_learning_notes.md Lesson 3.3.

### 5. IT-10186 · S2.B.3.05 · conceptual · D2 / L2 · FOUNDATION

**Question.** Which citation best supports verification of the claim "the minimum balance for a basic savings account is zero"?

- A. Circular 2026/12, paragraph 4, page 2, with the quoted sentence
- B. "Source: retrieved context" with no document named
- C. "Source: internal bank policy documents and related material"
- D. A link to the bank's home page for further reading
- E. "Source: the language model's general banking knowledge"

**Answer: A** (4-option form: C). Circular 2026/12, paragraph 4, page 2, with the quoted sentence

**Explanation.** A verifiable citation points to a specific location and ideally the quoted text; page-level citations with the cited text are one provider's example (SRC-190).

**Why the other options are wrong:**
- B: Does not say which passage.
- C: Too vague to check.
- D: Does not locate the claim.
- E: Model memory is not a citable source.

**Sources:** SRC-190. **Revisit:** m10_learning_notes.md Lesson 3.4.

### 6. IT-10187 · S2.B.3.04 · conceptual · D2 / L2 · FOUNDATION

**Question.** In keeping a RAG knowledge base fresh, what does a TTL (time to live) on an indexed item or cached answer mean?

- A. The time the model takes to generate the first answer token
- B. The maximum length of a chunk measured in tokens or words
- C. An expiry time after which it must be refreshed or dropped
- D. The delay before a newly written chunk receives its embedding
- E. The number of times a chunk may be retrieved before deletion

**Answer: C** (4-option form: A). An expiry time after which it must be refreshed or dropped

**Explanation.** TTL sets how long an item stays valid before it must be refreshed or removed; useful for fast-changing data such as rates (Lesson 3.5). Index updates and deletes are explicit operations in search services (SRC-413).

**Why the other options are wrong:**
- A: That is time to first token, a latency measure.
- B: That is chunk size.
- D: That is indexing lag.
- E: TTL is time-based, not count-based.

**Sources:** SRC-413. **Revisit:** m10_learning_notes.md Lesson 3.5.

### 7. IT-10188 · S2.B.3.02 · application · D3 / L3 · STANDARD

**Question.** A generated reply contains six factual statements. Four are backed by the passages supplied to the model, one contradicts a passage, and one concerns something the passages never mention. Using supported ÷ total, what is the faithfulness score?

- A. About 0.83
- B. About 0.50
- C. Exactly 1.00
- D. About 0.67
- E. About 0.80

**Answer: D** (4-option form: C). About 0.67

**Explanation.** Supported claims ÷ total claims = 4/6 ≈ 0.67 (SRC-063 as one implementation; general concept SRC-084). Both the contradicting and the unmentioned claim count as unsupported.

**Why the other options are wrong:**
- A: Counts the unmentioned claim as supported.
- B: Counts only three supported claims.
- C: Two claims are unsupported.
- E: Divides by 5, dropping one claim.

**Sources:** SRC-063, SRC-084. **Revisit:** m10_learning_notes.md Lesson 3.2.

### 8. IT-10189 · S2.B.3.01 · scenario · D3 / L3 · STANDARD

**Question.** The retrieved context does not mention a scheme's maximum loan amount, but the answer states the correct figure from the model's own training. How should the answer be judged?

- A. Grounded but incorrect, because the model used its own training data
- B. Correct but not grounded, because the context does not support the figure
- C. Irrelevant, because the question was about a loan scheme figure
- D. Grounded and correct, because the figure matches the official scheme
- E. Neither correct nor grounded, because any figure from memory is wrong

**Answer: B** (4-option form: A). Correct but not grounded, because the context does not support the figure

**Explanation.** Groundedness is about support in the given context; truth is about the world. Content not verifiable from the source is extrinsic and not always wrong (SRC-084). Here the figure is true but unsupported.

**Why the other options are wrong:**
- A: The figure is correct, so it is not "incorrect".
- C: It addresses the question, so it is relevant.
- D: Matching reality does not make it grounded.
- E: Memory can be right; the issue is lack of support.

**Sources:** SRC-084. **Revisit:** m10_learning_notes.md Lesson 3.1.

### 9. IT-10190 · S2.B.3.03 · scenario · D3 / L3 · STANDARD

**Question.** Evaluation shows that the retrieved context usually contains all the information needed, but the useful chunks sit at positions 17 to 20 out of 20. Which measure is weak, and what usually helps?

- A. Context precision; add a reranker so useful chunks move to the top
- B. Faithfulness; lower the temperature so the model adds fewer claims
- C. Context recall; retrieve fewer chunks so that the useful ones stand out
- D. Freshness; re-index the corpus so that the chunk order is refreshed
- E. Answer relevance; rewrite every answer in shorter, simpler sentences

**Answer: A** (4-option form: A). Context precision; add a reranker so useful chunks move to the top

**Explanation.** Needed information is present (recall is fine) but ranked low, so context precision is weak; reranking improves ranking (SRC-194 on precision as ranking relevant chunks higher; reranking in Unit 2).

**Why the other options are wrong:**
- B: The problem is ranking, not the generator.
- C: Recall is fine; the information is there.
- D: Re-indexing does not change query-time ranking.
- E: Answer style is not the issue.

**Sources:** SRC-194, SRC-195. **Revisit:** m10_learning_notes.md Lesson 3.3.

### 10. IT-10191 · S2.B.3.04 · scenario · D3 / L3 · STANDARD

**Question.** A new circular supersedes an old one. The pipeline indexes the new circular but leaves the old one, so both are retrieved and answers sometimes quote the old rule. What fixes the cause?

- A. Add more overlap between chunks of the two circulars during ingestion
- B. Raise top-k so that the new circular is always among the retrieved chunks
- C. Lower the temperature so that the model picks the same circular each time
- D. Fine-tune the model so that it learns to prefer newer circular numbers
- E. Delete or deactivate the old chunks and filter on a current status field

**Answer: E** (4-option form: D). Delete or deactivate the old chunks and filter on a current status field

**Explanation.** Superseded documents must be removed or excluded. In Azure AI Search a document is removed only by an explicit delete action (SRC-413); status metadata plus a filter keeps old versions out of retrieval.

**Why the other options are wrong:**
- A: Overlap does not affect versions.
- B: Both versions would still be retrieved.
- C: Determinism does not remove the wrong source.
- D: Training cannot reliably resolve conflicting context.

**Sources:** SRC-413. **Revisit:** m10_learning_notes.md Lesson 3.5.

### 11. IT-10192 · S2.B.3.01 · scenario · D4 / L4 · CHALLENGING

**Question.** The index still holds a withdrawn circular with an old limit of ₹1 lakh. It is retrieved, and the answer quotes ₹1 lakh exactly as written. The current limit is ₹2 lakh. Which description is accurate?

- A. The answer is grounded in its context but incorrect, which points to a freshness problem
- B. The answer is ungrounded, because grounded answers are by definition always correct
- C. The answer is irrelevant, because it addresses a different question from the one asked
- D. The answer is a hallucination by the model, which a lower temperature would have fixed
- E. The answer is correct, because the model faithfully reproduced the retrieved circular

**Answer: A** (4-option form: D). The answer is grounded in its context but incorrect, which points to a freshness problem

**Explanation.** The answer is supported by its context (grounded and faithful) but wrong in the world, because the context is outdated. Groundedness is judged against the source, which is not always the world (SRC-084). The fix is in the index (Lesson 3.5).

**Why the other options are wrong:**
- B: Grounded does not mean correct.
- C: It answers the question asked.
- D: The model copied its context accurately; temperature is not the cause.
- E: Faithful to the context is not the same as correct.

**Sources:** SRC-084. **Revisit:** m10_learning_notes.md Lesson 3.1.

### 12. IT-10193 · S2.B.3.02 · scenario · D4 / L4 · CHALLENGING

**Question.** Audits show that the right passages are retrieved, but answers often add details not found in them. Which change most directly improves faithfulness?

- A. Replace hybrid search with pure vector search to reduce keyword noise in results
- B. Increase top-k so that the model has more passages to draw additional details from
- C. Answer from context only and verify each claim before release
- D. Switch the embedding model to one with more dimensions for better semantic search
- E. Shorten the chunks so that each retrieved passage contains fewer sentences overall

**Answer: C** (4-option form: C). Answer from context only and verify each claim before release

**Explanation.** Retrieval is fine; the generator adds unsupported claims. Context-only instructions, citations and a claim-by-claim verification step target faithfulness directly (SRC-084 on faithfulness to the source).

**Why the other options are wrong:**
- A: Retrieval method is not the cause.
- B: More passages do not stop invented details.
- D: Retrieval is already working.
- E: Chunk size does not address added claims.

**Sources:** SRC-084. **Revisit:** m10_learning_notes.md Lesson 3.2.

### 13. IT-10194 · S2.B.3.03 · scenario · D4 / L4 · CHALLENGING

**Question.** A loan-policy assistant scores high on faithfulness but low on context recall: answers match the retrieved text, yet often miss conditions that exist in the policy. Where should the team look first?

- A. The citation format: page numbers so users can find the missing conditions
- B. The generator: tighter instructions so the model stops adding unsupported claims
- C. The user interface: ask staff to rephrase their questions more politely
- D. The temperature setting: lower it so that answers become more complete
- E. The retriever: hybrid search, a larger top-k or better chunking of policies

**Answer: E** (4-option form: B). The retriever: hybrid search, a larger top-k or better chunking of policies

**Explanation.** High faithfulness means the generator sticks to its context; low context recall means the context lacks needed information (recall as share of reference claims supported by the context, SRC-195). Fix retrieval.

**Why the other options are wrong:**
- A: Citations cannot add missing passages.
- B: Faithfulness is already high.
- C: Politeness does not affect retrieval.
- D: Temperature does not change what was retrieved.

**Sources:** SRC-195. **Revisit:** m10_learning_notes.md Lesson 3.3.

### 14. IT-10195 · S2.B.3.04 · scenario · D4 / L4 · CHALLENGING

**Question.** A team changes its embedding model. Its nightly job normally re-processes only documents modified that day. What should it do about freshness of the index?

- A. Re-embed only the user queries, since stored document vectors never need updating
- B. Delete all documents older than one year, since only recent vectors matter for search
- C. Keep the nightly incremental job, which will gradually update every document anyway
- D. Run a full re-index, since unchanged documents still hold old-model vectors
- E. Raise the TTL on every chunk so that old vectors stay valid for a longer period

**Answer: D** (4-option form: D). Run a full re-index, since unchanged documents still hold old-model vectors

**Explanation.** Incremental updates touch only changed documents, so most vectors would stay in the old model's space. A model change needs a full re-index (Lessons 2.3 and 3.5; incremental sync vs rebuild, SRC-413).

**Why the other options are wrong:**
- A: Query and document vectors must come from one model.
- B: Age is not the problem; the vector space is.
- C: Unchanged documents would never be re-embedded.
- E: TTL does not make old-model vectors comparable.

**Sources:** SRC-413. **Revisit:** m10_learning_notes.md Lesson 3.5.
