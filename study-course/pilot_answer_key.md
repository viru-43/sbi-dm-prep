# Module M09 pilot: answer key and explanations

**Status:** DRAFT_FOR_REVIEW. All items inactive. Do not open this file until you have answered the whole set.

**Version:** pilot v1.1 (5 Dec 2026). Changed in v1.1: IT-10002 (provider-aware stem and key; three distractors lengthened so the key is not the longest option), IT-10006 (names the OpenAI API convention), IT-10042 (rationale wording on model capacity), IT-10049 (key and explanation wording on model capacity). Key letters unchanged for every item. All other items are unchanged.

**How to read it.** Each entry gives the keyed answer for the 5-option form and for the 4-option form (`options_4` in the question file), the explanation with source IDs, why each wrong option is wrong, and the lesson to revisit. Source IDs resolve in the source register (`../academic/source/source_register.csv` in the local app folder; `academic-handoff/source_register.csv` in project files).

**After checking:** tag each miss with one error tag (CONCEPT_GAP, CONFUSION_BETWEEN_SIMILAR_TERMS, MISREAD_QUESTION, CALCULATION_SLIP, TIME_PRESSURE_GUESS, OVERTHINKING_CHANGED_CORRECT, OUT_OF_SYLLABUS_UNKNOWN) and re-read the named lesson before re-trying.

## PS-M09-U1: Unit 1: LLM concepts, prompts, context windows, parameters and model responses

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-10001 | S2.A.1.04 | E | C | D1 / L1 |
| 2 | IT-10002 | S2.A.1.02 | E | D | D1 / L1 |
| 3 | IT-10003 | S2.A.1.07 | D | A | D1 / L2 |
| 4 | IT-10004 | S2.A.1.01 | C | C | D2 / L2 |
| 5 | IT-10005 | S2.A.1.02 | E | D | D2 / L2 |
| 6 | IT-10006 | S2.A.1.05 | C | B | D2 / L2 |
| 7 | IT-10007 | S2.A.1.08 | A | A | D2 / L2 |
| 8 | IT-10008 | S2.A.1.05 | B | D | D2 / L2 |
| 9 | IT-10009 | S2.A.1.07 | B | D | D2 / L2 |
| 10 | IT-10010 | S2.A.1.01 | A | A | D3 / L3 |
| 11 | IT-10011 | S2.A.1.04 | D | C | D3 / L3 |
| 12 | IT-10012 | S2.A.1.03 | E | A | D3 / L3 |
| 13 | IT-10013 | S2.A.1.06 | B | B | D3 / L3 |
| 14 | IT-10014 | S2.A.1.05 | B | D | D3 / L3 |
| 15 | IT-10015 | S2.A.1.03 | A | A | D4 / L4 |

### 1. IT-10001 · S2.A.1.04 · conceptual · D1 / L1 · FOUNDATION

**Question.** In the phrase "a 70B model", what does "70B" refer to?

- A. A context window that can hold about 70 billion tokens
- B. A vocabulary of about 70 billion distinct tokens it can produce
- C. A training corpus of about 70 billion separate documents
- D. About 70 billion requests the model can serve per day
- E. About 70 billion learned weights and biases

**Answer: E** (4-option form: C). About 70 billion learned weights and biases

**Explanation.** "7B" or "70B" counts the model's learned parameters: the weights and biases set during training. The Llama 2 family, for example, was released in sizes from 7 billion to 70 billion parameters (SRC-093). Vocabulary size, context window and corpus size are separate quantities.

**Why the other options are wrong:**
- A: Context windows are measured in tokens and are a separate specification from model size.
- B: Vocabulary size is a separate and far smaller number than the parameter count.
- C: Corpus size describes training data, not the model.
- D: Serving capacity depends on infrastructure, not on the parameter label.

**Sources:** SRC-093, SRC-060. **Revisit:** pilot_learning_notes.md Lesson 1.2.

### 2. IT-10002 · S2.A.1.02 · conceptual · D1 / L1 · FOUNDATION

**Question.** In chat-style LLM APIs, which kind of input does the application developer normally use to set the assistant's role, rules and tone for the whole conversation? (Field names differ by provider, for example Anthropic's separate system parameter or OpenAI's developer messages.)

- A. The stop-sequence parameter of the request
- B. A user message sent with each request
- C. An assistant message from earlier turns
- D. The max-tokens parameter
- E. System- or developer-level instructions

**Answer: E** (4-option form: D). System- or developer-level instructions

**Explanation.** Standing instructions from the developer sit at a level above the end user's messages, but each provider names it differently: Anthropic uses a separate system parameter for context and instructions such as a goal or role (SRC-101); OpenAI uses developer messages, prioritised ahead of user messages, or an instructions parameter (SRC-121); Gemini uses a systemInstruction preamble (SRC-122). Setting a role there focuses behaviour and tone (SRC-105). User messages carry requests; assistant messages are the model's earlier replies.

**Why the other options are wrong:**
- A: Stop sequences only end generation when a string appears.
- B: User messages carry the end user's requests, not standing developer rules.
- C: Assistant messages are the model's previous replies sent back as history.
- D: Max tokens only caps output length.

**Sources:** SRC-101, SRC-121, SRC-122, SRC-105. **Revisit:** pilot_learning_notes.md Lesson 1.4.

### 3. IT-10003 · S2.A.1.07 · conceptual · D1 / L2 · FOUNDATION

**Question.** Streaming an LLM response with server-sent events mainly improves which of these?

- A. The maximum size of the context window
- B. The model's knowledge cut-off date
- C. The factual accuracy of the final answer
- D. How soon the user sees the first words
- E. The total number of input and output tokens billed

**Answer: D** (4-option form: A). How soon the user sees the first words

**Explanation.** Streaming sends the response incrementally using server-sent events (SRC-103). It matters for time to first token, the delay before the first output token, which drives perceived responsiveness (SRC-106). It does not change tokens generated or accuracy.

**Why the other options are wrong:**
- A: Context window size is fixed by the model.
- B: The cut-off is fixed at training time.
- C: Streaming does not change what the model writes.
- E: The same tokens are generated and billed with or without streaming.

**Sources:** SRC-103, SRC-106. **Revisit:** pilot_learning_notes.md Lesson 1.8.

### 4. IT-10004 · S2.A.1.01 · conceptual · D2 / L2 · FOUNDATION

**Question.** What is a language model trained to do in its pre-training stage?

- A. Translating sentences using aligned pairs of sentences written in two languages
- B. Classifying documents into categories that human annotators have labelled in advance
- C. Predicting the next token from the preceding text in a large unlabeled corpus
- D. Retrieving the most similar documents from a vector index for each query
- E. Compressing articles into summaries written by editors

**Answer: C** (4-option form: C). Predicting the next token from the preceding text in a large unlabeled corpus

**Explanation.** Pre-training is the first training stage, on a large unlabeled text corpus, where autoregressive models learn to predict the next word or token given the previous text (SRC-107). GPT-3 is described as an autoregressive language model (SRC-060).

**Why the other options are wrong:**
- A: Aligned translation pairs are a supervised setup; LLM pre-training uses unlabeled text.
- B: That is supervised classification on labelled data, not language-model pre-training.
- D: Retrieval from a vector index belongs to RAG pipelines (module M10), not to pre-training.
- E: Editor-written summaries are labelled data; pre-training does not need labels.

**Sources:** SRC-107, SRC-060. **Revisit:** pilot_learning_notes.md Lesson 1.1.

### 5. IT-10005 · S2.A.1.02 · conceptual · D2 / L2 · STANDARD

**Question.** A chatbot built on a chat API "remembers" what the customer said three turns earlier. How is this normally achieved?

- A. The model stores the conversation inside its knowledge cut-off for later turns
- B. The model rewrites its own system prompt after every turn to include new facts
- C. The model updates its internal weights after every turn of the conversation
- D. Streaming keeps the previous answer stored inside the model
- E. The application re-sends the earlier messages with each new request

**Answer: E** (4-option form: D). The application re-sends the earlier messages with each new request

**Explanation.** The model generates the next turn from the conversation turns supplied in the messages parameter (SRC-101). The model keeps nothing between calls, so the application re-sends the history each time, which is why long chats consume the context window.

**Why the other options are wrong:**
- A: The knowledge cut-off is a training-data date, not a storage area.
- B: The developer controls the system prompt; the model does not rewrite it.
- C: Weights are fixed after training; conversations do not change them.
- D: Streaming is a delivery method for one response and stores nothing.

**Sources:** SRC-101. **Revisit:** pilot_learning_notes.md Lesson 1.4.

### 6. IT-10006 · S2.A.1.05 · conceptual · D2 / L2 · STANDARD

**Question.** In the OpenAI Chat Completions API, which statement correctly distinguishes frequency_penalty from presence_penalty?

- A. Both are alternative names for temperature, used by different providers for the same randomness control
- B. Presence penalty scales with how often a token has appeared; frequency penalty applies once it has appeared at all
- C. Frequency penalty scales with how often a token has appeared; presence penalty applies once it has appeared at all
- D. Frequency penalty applies only to the prompt; presence penalty applies only to the system message
- E. Frequency penalty caps the number of output tokens, while presence penalty decides which stop sequence ends the output

**Answer: C** (4-option form: B). Frequency penalty scales with how often a token has appeared; presence penalty applies once it has appeared at all

**Explanation.** In the OpenAI API, positive frequency penalty penalises tokens based on their existing frequency in the text so far, and positive presence penalty penalises tokens based on whether they have appeared at all, encouraging new topics (SRC-112). Memory hook: frequency = how many times; presence = whether at all. These names and definitions are the OpenAI convention; other providers may not offer them or may define them differently.

**Why the other options are wrong:**
- A: Temperature is a separate parameter that rescales the whole distribution.
- B: This reverses the two definitions.
- D: Both penalties act on generated tokens, not on specific prompt sections.
- E: Output length is set by max tokens and endings by stop sequences.

**Sources:** SRC-112, SRC-113. **Revisit:** pilot_learning_notes.md Lesson 1.7.

### 7. IT-10007 · S2.A.1.08 · application · D2 / L2 · STANDARD

**Question.** A model whose training data ends in March is asked in October about a regulation issued in July. No documents are supplied in the prompt. What is the most likely result?

- A. It may give an outdated or invented answer, since July is after its cut-off
- B. It answers correctly only if the temperature is set to 0
- C. It answers correctly, because the context window automatically covers recent months
- D. It answers correctly, because deployed models keep learning from user conversations
- E. It refuses automatically, because it detects that the question is about a recent date

**Answer: A** (4-option form: A). It may give an outdated or invented answer, since July is after its cut-off

**Explanation.** A model knows only what was in its training data, which ends at the published training-data cut-off (SRC-104). A deployed model does not learn from conversations. Current facts must be supplied in the context, for example by RAG, which lets knowledge be updated without retraining (SRC-059).

**Why the other options are wrong:**
- B: Temperature changes randomness, not what the model knows.
- C: The context window holds only what is sent in the request, not recent world events.
- D: Deployed models do not update their weights from user conversations.
- E: Models do not reliably detect that a question falls after their cut-off; they may answer confidently.

**Sources:** SRC-104, SRC-059. **Revisit:** pilot_learning_notes.md Lesson 1.3.

### 8. IT-10008 · S2.A.1.05 · application · D2 / L2 · STANDARD

**Question.** A bank wants its FAQ assistant to give consistent, conservative answers with little variation in wording. Assuming the model exposes the setting, which change best supports this?

- A. Raise the presence penalty
- B. Lower the temperature
- C. Raise the temperature
- D. Increase the max-tokens limit
- E. Raise top-p to 1.0

**Answer: B** (4-option form: D). Lower the temperature

**Explanation.** Lower temperatures give more conservative and deterministic outputs that stick to the most probable phrasing (SRC-107). Raising temperature or top-p widens choices; a presence penalty pushes toward new words and topics (SRC-112).

**Why the other options are wrong:**
- A: A presence penalty encourages new tokens and topics, adding variation.
- C: Higher temperature gives more diverse, creative output.
- D: Max tokens is only a length ceiling.
- E: Top-p of 1.0 keeps the whole distribution, allowing the most variety.

**Sources:** SRC-107, SRC-112. **Revisit:** pilot_learning_notes.md Lesson 1.7.

### 9. IT-10009 · S2.A.1.07 · application · D2 / L2 · STANDARD

**Question.** A KYC field-extraction call returns JSON that is cut off mid-object, and the stop reason shows the output token limit was reached. What is the most appropriate first fix?

- A. Add a stop sequence at the end of the expected JSON object
- B. Raise the max-tokens limit and run it again
- C. Switch to a model with an earlier knowledge cut-off
- D. Raise the temperature so that the model writes faster
- E. Enable streaming so that the full object arrives in chunks

**Answer: B** (4-option form: D). Raise the max-tokens limit and run it again

**Explanation.** A max_tokens stop reason means the response reached your limit; the documented action is to raise max tokens or continue the response (SRC-102). The output is truncated, so it must not be used as a complete extraction.

**Why the other options are wrong:**
- A: A stop sequence would end output even earlier.
- C: The knowledge cut-off is unrelated to output length.
- D: Temperature affects randomness, not the length limit.
- E: Streaming changes delivery, not the token limit.

**Sources:** SRC-102, SRC-101. **Revisit:** pilot_learning_notes.md Lesson 1.8.

### 10. IT-10010 · S2.A.1.01 · application · D3 / L3 · STANDARD

**Question.** Given the prompt "The cheque was", a model assigns " returned" 0.45, " cleared" 0.40 and " lost" 0.15, and greedy decoding outputs " returned". What input does the model use to predict the following token?

- A. The prompt followed by " returned"
- B. The original prompt only, because each token is predicted independently
- C. The prompt followed by all three candidate tokens
- D. The token " returned" only, with the prompt discarded
- E. A similar prompt retrieved from its training data

**Answer: A** (4-option form: A). The prompt followed by " returned"

**Explanation.** Autoregressive generation feeds each generated token back as input: the next prediction is conditioned on the prompt plus everything generated so far (SRC-060, SRC-107). So the input becomes "The cheque was returned".

**Why the other options are wrong:**
- B: Tokens are not predicted independently; each step conditions on earlier outputs.
- C: Only the chosen token is appended, not every candidate.
- D: The prompt is never discarded; the whole sequence so far is the input.
- E: The model does not retrieve prompts from training data during generation.

**Sources:** SRC-060, SRC-107. **Revisit:** pilot_learning_notes.md Lesson 1.1.

### 11. IT-10011 · S2.A.1.04 · application · D3 / L3 · STANDARD

**Question.** Roughly how much GPU memory is needed just to load the weights of a 13-billion-parameter model stored in 16-bit (2-byte) precision?

- A. About 52 GB
- B. About 2.6 GB
- C. About 6.5 GB
- D. About 26 GB
- E. About 13 GB

**Answer: D** (4-option form: C). About 26 GB

**Explanation.** Loading X billion parameters needs roughly 2 × X GB in bfloat16/float16 (SRC-117). 13 × 2 = 26 GB, for the weights alone; running the model needs extra memory.

**Why the other options are wrong:**
- A: 52 GB assumes 4 bytes per parameter (float32).
- B: 2.6 GB matches no standard precision for 13B parameters.
- C: 6.5 GB assumes 4-bit storage (half a byte per parameter).
- E: 13 GB assumes 1 byte per parameter (8-bit), not 16-bit.

**Sources:** SRC-117. **Revisit:** pilot_learning_notes.md Lesson 1.2.

### 12. IT-10012 · S2.A.1.03 · application · D3 / L3 · STANDARD

**Question.** A model has a 16,000-token context window. A request has 9,500 input tokens and asks for up to 8,000 output tokens. Which single change makes the request fit?

- A. Enable streaming
- B. Reduce the maximum output to 7,000 tokens
- C. Shorten the system prompt by 500 tokens
- D. Lower the temperature to 0.2
- E. Reduce the maximum output to 6,000 tokens

**Answer: E** (4-option form: A). Reduce the maximum output to 6,000 tokens

**Explanation.** The context window covers input and output together (SRC-100). 9,500 + 6,000 = 15,500, which fits within 16,000. 9,500 + 7,000 = 16,500 and 9,000 + 8,000 = 17,000 both exceed it.

**Why the other options are wrong:**
- A: Streaming changes delivery, not the number of tokens.
- B: 9,500 + 7,000 = 16,500, still over 16,000.
- C: 9,000 + 8,000 = 17,000, still over 16,000.
- D: Temperature does not change token counts.

**Sources:** SRC-100. **Revisit:** pilot_learning_notes.md Lesson 1.5.

### 13. IT-10013 · S2.A.1.06 · application · D3 / L3 · STANDARD

**Question.** First-token probabilities: "Dear" 0.6, "Hello" 0.4. After "Dear", the best second token has probability 0.3; after "Hello", 0.8. Which two-token sequence does greedy decoding produce, and is it the most probable one?

- A. "Hello …" (0.32); no, "Dear …" is more probable
- B. "Dear …" (0.18); no, "Hello …" (0.32) is more probable
- C. "Dear …" (0.18); yes, it is the most probable
- D. Greedy compares whole sequences, so it outputs the 0.32 sequence
- E. "Hello …" (0.32); yes, it is the most probable

**Answer: B** (4-option form: B). "Dear …" (0.18); no, "Hello …" (0.32) is more probable

**Explanation.** Greedy picks the most likely token at each step (SRC-088), so it takes "Dear" (0.6) and ends with 0.6 × 0.3 = 0.18. The sequence starting "Hello" has 0.4 × 0.8 = 0.32. Beam search with 2 beams would keep both openings and find it.

**Why the other options are wrong:**
- A: Greedy does not pick "Hello", and 0.32 is higher than 0.18.
- C: 0.18 is lower than 0.32, so it is not the most probable sequence.
- D: Comparing whole candidate sequences describes beam search, not greedy.
- E: Greedy never chooses "Hello" at step 1, because 0.4 < 0.6.

**Sources:** SRC-088. **Revisit:** pilot_learning_notes.md Lesson 1.6.

### 14. IT-10014 · S2.A.1.05 · application · D3 / L3 · STANDARD

**Question.** Next-token probabilities are A 0.40, B 0.30, C 0.15, D 0.10 and E 0.05. With top-p (nucleus) sampling at p = 0.8, which tokens remain candidates?

- A. A, B, C and D
- B. A, B and C
- C. All five tokens
- D. A and B
- E. A only

**Answer: B** (4-option form: D). A, B and C

**Explanation.** Top-p keeps the smallest set of most-likely tokens whose cumulative probability reaches p (SRC-087, SRC-113). A = 0.40, A+B = 0.70 (below 0.8), A+B+C = 0.85 (reaches 0.8). So {A, B, C}.

**Why the other options are wrong:**
- A: Adding D is unnecessary; the set already reaches 0.8 with C.
- C: Top-p deliberately cuts off the low-probability tail.
- D: A + B = 0.70, which has not yet reached 0.8.
- E: A alone (0.40) is far below 0.8.

**Sources:** SRC-087, SRC-113, SRC-112. **Revisit:** pilot_learning_notes.md Lesson 1.7.

### 15. IT-10015 · S2.A.1.03 · scenario · D4 / L4 · CHALLENGING

**Question.** A bank's policy assistant normally receives 5 retrieved text chunks per question. To "be safe", the team raises this to 40. Answers become slower and costlier, and sometimes miss a key clause that is present among the chunks. What best explains this?

- A. Longer inputs cost more, take longer, and are used less reliably, especially mid-context
- B. Large requests disable streaming, which reduces accuracy
- C. Adding chunks pushed the model's knowledge cut-off to an earlier date, so newer clauses are ignored
- D. The context window overflowed, so the model quietly retrained itself on the extra chunks before answering
- E. A larger context automatically raises the temperature, which makes the model skip clauses at random

**Answer: A** (4-option form: A). Longer inputs cost more, take longer, and are used less reliably, especially mid-context

**Explanation.** Most APIs bill per token and more input takes longer to process. The context-window documentation notes accuracy and recall degrade as token count grows ("context rot") (SRC-100), and the Lost in the Middle study found models use mid-context information less well (SRC-097). The fix is fewer, more relevant chunks.

**Why the other options are wrong:**
- B: Streaming is a delivery choice and does not affect accuracy.
- C: The knowledge cut-off is fixed at training time.
- D: Models never retrain during a request; an overflow gives an error or truncation.
- E: Temperature is a separate setting and is not changed by input length.

**Sources:** SRC-100, SRC-097. **Revisit:** pilot_learning_notes.md Lesson 1.5.

## PS-M09-U2: Unit 2: Prompt-engineering basics

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-10016 | S2.A.2.04 | A | C | D1 / L1 |
| 2 | IT-10017 | S2.A.2.01 | D | B | D1 / L1 |
| 3 | IT-10018 | S2.A.2.06 | D | D | D1 / L1 |
| 4 | IT-10019 | S2.A.2.04 | E | B | D2 / L2 |
| 5 | IT-10020 | S2.A.2.05 | A | D | D2 / L2 |
| 6 | IT-10021 | S2.A.2.02 | D | D | D2 / L2 |
| 7 | IT-10022 | S2.A.2.03 | A | B | D2 / L2 |
| 8 | IT-10023 | S2.A.2.07 | C | A | D2 / L2 |
| 9 | IT-10024 | S2.A.2.03 | A | D | D2 / L2 |
| 10 | IT-10025 | S2.A.2.02 | B | A | D4 / L4 |

### 1. IT-10016 · S2.A.2.04 · conceptual · D1 / L1 · FOUNDATION

**Question.** Which prompt component tells the model what shape its answer should take, for example "Reply with the category name only"?

- A. Output format
- B. Input data
- C. Delimiter
- D. Context
- E. Temperature

**Answer: A** (4-option form: C). Output format

**Explanation.** A well-formed prompt has an instruction, context, input data and an output format. The output-format component specifies the shape of the answer (Lesson 2.1, author explanation consistent with SRC-105).

**Why the other options are wrong:**
- B: Input data is the text to work on, such as the complaint.
- C: Delimiters mark boundaries between parts; they do not specify the answer shape.
- D: Context supplies background such as the list of categories.
- E: Temperature is a generation setting, not a prompt component.

**Sources:** SRC-105. **Revisit:** pilot_learning_notes.md Lesson 2.1.

### 2. IT-10017 · S2.A.2.01 · conceptual · D1 / L1 · FOUNDATION

**Question.** A prompt contains only the instruction "Translate the following sentence into Hindi" and the sentence, with no examples. Which technique is this?

- A. Few-shot prompting
- B. Chain-of-thought prompting
- C. Fine-tuning
- D. Zero-shot prompting
- E. Retrieval-augmented generation

**Answer: D** (4-option form: B). Zero-shot prompting

**Explanation.** In the zero-shot setting no demonstrations are given; the model receives only a natural-language instruction describing the task (SRC-060). SRC-061 makes the same zero-shot versus few-shot distinction.

**Why the other options are wrong:**
- A: Few-shot prompting includes example demonstrations.
- B: Chain-of-thought asks for intermediate reasoning steps, usually shown in examples.
- C: Fine-tuning changes model weights through training.
- E: RAG adds retrieved documents to the prompt.

**Sources:** SRC-060, SRC-061. **Revisit:** pilot_learning_notes.md Lesson 2.3.

### 3. IT-10018 · S2.A.2.06 · conceptual · D1 / L1 · FOUNDATION

**Question.** Including worked examples that show step-by-step reasoning, so that the model writes intermediate steps before its final answer, is called:

- A. Knowledge distillation
- B. Zero-shot prompting
- C. Beam search
- D. Chain-of-thought prompting
- E. Quantization

**Answer: D** (4-option form: D). Chain-of-thought prompting

**Explanation.** Chain-of-thought prompting elicits intermediate reasoning steps by including a few worked examples that demonstrate step-by-step reasoning in the prompt (SRC-090). Classified SUPPORTING in the package: recognition level only.

**Why the other options are wrong:**
- A: Distillation trains a smaller model from a larger one.
- B: Zero-shot uses no examples.
- C: Beam search is a decoding strategy, not a prompting technique.
- E: Quantization stores weights with fewer bits.

**Sources:** SRC-090. **Revisit:** pilot_learning_notes.md Lesson 2.7.

### 4. IT-10019 · S2.A.2.04 · conceptual · D2 / L2 · STANDARD

**Question.** Why are tags such as <complaint> ... </complaint> often placed around customer text inside a prompt?

- A. To encrypt the customer text so that the model provider cannot read or store it
- B. To reduce the token count of the customer text to zero
- C. To change the model's knowledge cut-off
- D. To guarantee that instructions hidden in the customer text can never affect the model
- E. To mark where each part of the prompt starts and ends, reducing misreading

**Answer: E** (4-option form: B). To mark where each part of the prompt starts and ends, reducing misreading

**Explanation.** Wrapping each type of content in its own tag helps the model parse prompts that mix instructions, context and inputs, and reduces misinterpretation (SRC-105). Delimiters help but are not a security guarantee.

**Why the other options are wrong:**
- A: Tags are plain text; they provide no encryption.
- B: Tags add a few tokens; they never remove the text's tokens.
- C: Prompt formatting cannot change training data.
- D: Delimiters reduce confusion but cannot guarantee protection against injected instructions (an absolute claim).

**Sources:** SRC-105. **Revisit:** pilot_learning_notes.md Lesson 2.1.

### 5. IT-10020 · S2.A.2.05 · conceptual · D2 / L2 · STANDARD

**Question.** A developer adds "You are a credit officer explaining loan terms to first-time borrowers in plain language" to the system prompt. What is the main expected effect?

- A. Answers are focused and phrased for that audience; no new facts are learned
- B. The model's weights are fine-tuned for credit tasks for the rest of the conversation
- C. The model gains up-to-date knowledge of the bank's current loan products and interest rates
- D. Hallucinations on credit questions are eliminated because the model now acts as an expert
- E. The context window doubles in size

**Answer: A** (4-option form: D). Answers are focused and phrased for that audience; no new facts are learned

**Explanation.** Setting a role in the system prompt focuses behaviour and tone for the use case (SRC-105). It does not add knowledge or change weights; facts still need grounding.

**Why the other options are wrong:**
- B: Prompting never changes weights.
- C: A role adds no knowledge; current product data must be supplied in context.
- D: No prompt technique eliminates hallucination.
- E: The context window is fixed by the model.

**Sources:** SRC-105, SRC-101. **Revisit:** pilot_learning_notes.md Lesson 2.2.

### 6. IT-10021 · S2.A.2.02 · conceptual · D2 / L2 · STANDARD

**Question.** Which statement about few-shot prompting is correct?

- A. It works only with open-weight models, because API models cannot read examples
- B. It removes the need to describe the task at all
- C. The model's weights are updated with the examples before it answers the new input
- D. Examples are given in the prompt and the weights are not changed
- E. It needs at least 1,000 labelled examples to work reliably on a classification task

**Answer: D** (4-option form: D). Examples are given in the prompt and the weights are not changed

**Explanation.** In the few-shot setting the model gets a few demonstrations at inference time as conditioning, and no weight updates are allowed (SRC-060).

**Why the other options are wrong:**
- A: Proprietary API models support few-shot prompting too.
- B: A clear task instruction is still normally included.
- C: Updating weights is fine-tuning, not few-shot prompting.
- E: Few-shot uses a handful of examples; guidance suggests 3 to 5 (SRC-105).

**Sources:** SRC-060, SRC-105. **Revisit:** pilot_learning_notes.md Lesson 2.4.

### 7. IT-10022 · S2.A.2.03 · conceptual · D2 / L2 · STANDARD

**Question.** What is the key difference between a "JSON mode" setting and schema-constrained structured output?

- A. JSON mode gives valid JSON; schema-constrained output also enforces your fields and types
- B. JSON mode works only when the input is XML, while schema-constrained output works only with plain text
- C. There is no real difference, because both settings simply lower the temperature to make output tidy
- D. Schema-constrained output removes the need for any error handling
- E. JSON mode guarantees the values are correct; schema-constrained output only guarantees valid syntax

**Answer: A** (4-option form: B). JSON mode gives valid JSON; schema-constrained output also enforces your fields and types

**Explanation.** OpenAI states that JSON mode and Structured Outputs both produce valid JSON, but only Structured Outputs ensure schema adherence (SRC-111). Anthropic describes schema-compliant output with required fields and types via constrained decoding (SRC-110). Refusals and cut-off responses still need handling (SRC-111).

**Why the other options are wrong:**
- B: Neither depends on XML input.
- C: Both concern output format, not temperature.
- D: Applications must still handle refusals, incomplete outputs and business rules (SRC-111).
- E: Neither guarantees that values are true; this reverses the guarantees.

**Sources:** SRC-111, SRC-110. **Revisit:** pilot_learning_notes.md Lesson 2.5.

### 8. IT-10023 · S2.A.2.07 · conceptual · D2 / L2 · STANDARD

**Question.** Why should a production prompt template be versioned and re-tested whenever it changes?

- A. Regulations require every production prompt to be written in XML with a version tag
- B. Versioning automatically updates the knowledge cut-off
- C. Small edits, even reordering examples, can change results, so each version must be tested and traceable
- D. A versioned prompt cannot hallucinate because its wording has been approved
- E. Versioning lowers the price charged per token because providers discount repeated prompts

**Answer: C** (4-option form: A). Small edits, even reordering examples, can change results, so each version must be tested and traceable

**Explanation.** Example order alone can move few-shot accuracy from near state-of-the-art to near random (SRC-095), so any edit can change behaviour. Evaluation guidance describes testing prompt changes against test cases and held-out evaluations before shipping (SRC-109).

**Why the other options are wrong:**
- A: No such general rule exists; XML tags are an optional formatting aid.
- B: The knowledge cut-off is fixed at training time.
- D: Versioning tracks changes; it cannot prevent hallucination.
- E: Pricing is set by the provider, not by versioning.

**Sources:** SRC-095, SRC-109. **Revisit:** pilot_learning_notes.md Lesson 2.6.

### 9. IT-10024 · S2.A.2.03 · application · D2 / L2 · STANDARD

**Question.** A model returns schema-valid JSON for a KYC form, but the PAN value in it does not match the uploaded document. What does this show?

- A. Schema validation checks structure and types, not truth, so a separate check is needed
- B. The temperature must be raised so that the model reconsiders the values it extracted
- C. JSON mode must be switched off for KYC documents so that the model reads the image more carefully
- D. The model's context window was exceeded
- E. The schema must be wrong, because output that passes schema validation is always factually correct

**Answer: A** (4-option form: D). Schema validation checks structure and types, not truth, so a separate check is needed

**Explanation.** JSON Schema defines the structure and constraints of JSON data (SRC-114); a validator checks conformance, not truth. Business rules and facts need separate validation (SRC-111), with human review on failure.

**Why the other options are wrong:**
- B: Higher temperature adds randomness and would not improve accuracy.
- C: Switching modes would not make values correct.
- D: An overflow would cause an error or cut-off, not a wrong value in complete JSON.
- E: Valid structure says nothing about whether the values are correct.

**Sources:** SRC-114, SRC-111. **Revisit:** pilot_learning_notes.md Lesson 2.5.

### 10. IT-10025 · S2.A.2.02 · scenario · D4 / L4 · CHALLENGING

**Question.** A complaint classifier uses five examples in its prompt: four "Card" complaints followed by one "Loan" complaint. In testing it labels most new complaints "Card", including ATM and net-banking complaints. What is the most likely cause and best first fix?

- A. The knowledge cut-off is too old; retrain the model on complaints received this year
- B. Grouped, unbalanced examples bias the labels; balance and mix them, then re-test
- C. The temperature is too low; raise it to 1.5 so that the other labels have a chance to appear
- D. Few-shot prompting cannot classify text; use zero-shot only
- E. The context window is too small for five examples; switch to the largest available model

**Answer: B** (4-option form: A). Grouped, unbalanced examples bias the labels; balance and mix them, then re-test

**Explanation.** Examples should be relevant, diverse and cover edge cases so the model does not pick up unintended patterns (SRC-105), and example order alone can swing few-shot accuracy widely (SRC-095). Four of five examples share one label, so the fix is balance, variety and order, then re-testing.

**Why the other options are wrong:**
- A: Complaint categories are not recent world knowledge; the examples are the problem.
- C: Raising temperature adds randomness; it does not correct a biased pattern.
- D: Few-shot classification is a standard, working technique.
- E: Five short examples fit easily; context size is not the issue.

**Sources:** SRC-105, SRC-095. **Revisit:** pilot_learning_notes.md Lesson 2.4.

## PS-M09-U3: Unit 3: Hallucination, non-determinism, limitations and evaluation

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-10026 | S2.A.3.02 | A | B | D2 / L2 |
| 2 | IT-10027 | S2.A.3.03 | B | A | D2 / L2 |
| 3 | IT-10028 | S2.A.3.04 | D | C | D2 / L2 |
| 4 | IT-10029 | S2.A.3.05 | A | C | D2 / L2 |
| 5 | IT-10030 | S2.A.3.05 | C | C | D2 / L2 |
| 6 | IT-10031 | S2.A.3.06 | B | A | D2 / L2 |
| 7 | IT-10032 | S2.A.3.06 | E | A | D2 / L2 |
| 8 | IT-10033 | S2.A.3.07 | D | D | D2 / L2 |
| 9 | IT-10034 | S2.A.3.01 | C | D | D2 / L2 |
| 10 | IT-10035 | S2.A.3.07 | B | B | D2 / L2 |
| 11 | IT-10036 | S2.A.3.04 | A | B | D3 / L3 |
| 12 | IT-10037 | S2.A.3.04 | C | C | D3 / L4 |
| 13 | IT-10038 | S2.A.3.01 | E | A | D4 / L4 |
| 14 | IT-10039 | S2.A.3.02 | E | B | D4 / L4 |
| 15 | IT-10040 | S2.A.3.03 | A | A | D4 / L4 |

### 1. IT-10026 · S2.A.3.02 · conceptual · D2 / L2 · STANDARD

**Question.** Which mitigation most directly addresses a model's tendency to guess an answer when it does not know?

- A. Explicitly allowing it to say "I don't know"
- B. Switching to a larger context window alone
- C. Raising the temperature so it explores more answers
- D. Increasing the max-tokens limit for longer answers
- E. Enabling streaming

**Answer: A** (4-option form: B). Explicitly allowing it to say "I don't know"

**Explanation.** Explicitly allowing the model to admit uncertainty can drastically reduce false information (SRC-108). Kalai et al. argue that training and evaluation reward guessing over abstaining (SRC-118).

**Why the other options are wrong:**
- B: A bigger window does not supply missing knowledge by itself.
- C: Higher temperature increases randomness and can make guessing worse.
- D: Allowing longer output does not discourage guessing.
- E: Streaming only changes how the answer is delivered.

**Sources:** SRC-108, SRC-118. **Revisit:** pilot_learning_notes.md Lesson 3.2.

### 2. IT-10027 · S2.A.3.03 · conceptual · D2 / L2 · STANDARD

**Question.** A team sends identical requests with a fixed seed and temperature 0. What should it expect?

- A. Bit-for-bit identical output on every call, permanently, across all model versions
- B. Highly repeatable output, but identical results are not guaranteed
- C. An error, because a seed cannot be combined with temperature 0
- D. Identical output only when streaming is enabled
- E. Completely random output on every call, because seeds are ignored at temperature 0

**Answer: B** (4-option form: A). Highly repeatable output, but identical results are not guaranteed

**Explanation.** Lower temperature gives more deterministic output (SRC-107). With the same seed and parameters, OpenAI makes a best effort to sample deterministically, but determinism is not guaranteed and backend changes can alter results (SRC-112); Together AI likewise calls seeded determinism best-effort (SRC-113).

**Why the other options are wrong:**
- A: Providers explicitly do not guarantee determinism.
- C: The settings can be combined.
- D: Streaming does not affect which tokens are chosen.
- E: Temperature 0 and a seed make output much more repeatable, not random.

**Sources:** SRC-107, SRC-112, SRC-113. **Revisit:** pilot_learning_notes.md Lesson 3.3.

### 3. IT-10028 · S2.A.3.04 · conceptual · D2 / L2 · STANDARD

**Question.** Which of the following is NOT a typical limitation of large language models?

- A. Sensitivity to prompt wording and to the order of few-shot examples
- B. Errors in multi-step arithmetic such as interest calculations
- C. Using information in the middle of a long input less reliably
- D. Reliable awareness of events after the training cut-off
- E. A tendency to agree with a user's incorrect belief when pressed

**Answer: D** (4-option form: C). Reliable awareness of events after the training cut-off

**Explanation.** Models do not know events after their training-data cut-off (SRC-104), so "reliable awareness" of them is not a limitation but a false capability. The others are documented limitations: prompt sensitivity (SRC-095), sycophancy (SRC-096), arithmetic errors (SRC-090) and lost-in-the-middle (SRC-097).

**Why the other options are wrong:**
- A: Prompt and example-order sensitivity is documented (SRC-095).
- B: Arithmetic and reasoning errors are a known limitation (SRC-090).
- C: Documented in the Lost in the Middle study (SRC-097).
- E: This is sycophancy (SRC-096).

**Sources:** SRC-104, SRC-095, SRC-096, SRC-090, SRC-097. **Revisit:** pilot_learning_notes.md Lesson 3.4.

### 4. IT-10029 · S2.A.3.05 · conceptual · D2 / L2 · STANDARD

**Question.** Which pairing of evaluation metric and description is correct?

- A. ROUGE-N: n-gram recall against reference summaries
- B. Perplexity: a higher value means the model predicts the test text better
- C. ROUGE-L: counts only exact repeats of the whole sentence
- D. BLEU: n-gram recall against references, with no adjustment for short outputs
- E. Exact match: partial credit for each overlapping word between output and reference

**Answer: A** (4-option form: C). ROUGE-N: n-gram recall against reference summaries

**Explanation.** ROUGE-N is n-gram recall between a candidate and reference summaries (SRC-099). BLEU is modified n-gram precision with a brevity penalty (SRC-098). Lower perplexity is better (SRC-089). Exact match is all-or-nothing (SRC-109). ROUGE-L uses the longest common subsequence (SRC-099).

**Why the other options are wrong:**
- B: Lower perplexity indicates better prediction.
- C: ROUGE-L is based on the longest common subsequence, which allows non-consecutive matches.
- D: BLEU is precision-based and has a brevity penalty for short outputs.
- E: Exact match gives no partial credit.

**Sources:** SRC-099, SRC-098, SRC-089, SRC-109. **Revisit:** pilot_learning_notes.md Lesson 3.5.

### 5. IT-10030 · S2.A.3.05 · conceptual · D2 / L2 · STANDARD

**Question.** On the same test text and with the same tokeniser, model A has a perplexity of 12 and model B has 30. Which conclusion is correct?

- A. Model A's answers are guaranteed to be more factually accurate
- B. Model B predicts the test text better, because higher perplexity is better
- C. Model A predicts the test text better than model B
- D. Model B has a larger context window
- E. The values cannot be compared even with the same tokeniser and text

**Answer: C** (4-option form: C). Model A predicts the test text better than model B

**Explanation.** Perplexity is the exponentiated average negative log-likelihood; lower is better (SRC-089). Comparisons are fair only with the same tokenisation (SRC-089), which is given here. Perplexity measures prediction, not factual accuracy.

**Why the other options are wrong:**
- A: Perplexity does not measure whether answers are factually correct.
- B: Lower, not higher, perplexity is better.
- D: Perplexity says nothing about context window size.
- E: With the same text and tokeniser, the comparison is meaningful.

**Sources:** SRC-089. **Revisit:** pilot_learning_notes.md Lesson 3.5.

### 6. IT-10031 · S2.A.3.06 · conceptual · D2 / L2 · STANDARD

**Question.** An LLM used as a judge tends to prefer whichever of two answers is longer, regardless of quality. What is this called?

- A. Position bias
- B. Verbosity bias
- C. Sycophancy
- D. Hallucination
- E. Self-enhancement bias

**Answer: B** (4-option form: A). Verbosity bias

**Explanation.** Zheng et al. identified position, verbosity and self-enhancement biases in LLM judges (SRC-091). Preferring longer answers is verbosity bias.

**Why the other options are wrong:**
- A: Position bias is preferring an answer because of where it appears (first or second).
- C: Sycophancy is agreeing with a user's stated belief.
- D: Hallucination is false or unsupported generated content.
- E: Self-enhancement bias is favouring answers produced by the judge itself or a similar model.

**Sources:** SRC-091. **Revisit:** pilot_learning_notes.md Lesson 3.6.

### 7. IT-10032 · S2.A.3.06 · conceptual · D2 / L2 · STANDARD

**Question.** What is the main purpose of a golden dataset when developing an LLM application?

- A. The large text corpus used to pre-train the model before any fine-tuning
- B. A public leaderboard that ranks models on general knowledge across many subjects
- C. A cache of earlier responses that is served to users to save cost
- D. The list of tokens in the model's vocabulary
- E. A fixed test set with agreed answers, re-run after every prompt or model change

**Answer: E** (4-option form: A). A fixed test set with agreed answers, re-run after every prompt or model change

**Explanation.** Evaluation guidance stresses developing test cases (including edge cases) and testing prompt changes against them and held-out evaluations (SRC-109). A golden dataset is that fixed test collection for your own task.

**Why the other options are wrong:**
- A: The pre-training corpus is training data, not an evaluation set.
- B: A public benchmark measures general capability, not your task (SRC-119).
- C: A response cache is a performance optimisation.
- D: The vocabulary belongs to the tokeniser.

**Sources:** SRC-109, SRC-119. **Revisit:** pilot_learning_notes.md Lesson 3.6.

### 8. IT-10033 · S2.A.3.07 · conceptual · D2 / L2 · STANDARD

**Question.** After scaling out, an LLM service handles more requests per second in total, but each individual user waits as long as before. Which measure improved?

- A. Perplexity
- B. Time to first token
- C. Context window
- D. Throughput
- E. Latency

**Answer: D** (4-option form: D). Throughput

**Explanation.** Latency is the time between submitting a prompt and receiving the output (SRC-107), and TTFT is the time to the first token (SRC-106); neither changed. Throughput, total work completed per unit time, improved.

**Why the other options are wrong:**
- A: Perplexity is a language-modelling metric, unrelated to serving capacity.
- B: TTFT is part of the individual wait, which did not change.
- C: Scaling out does not change the model's context window.
- E: Each user's wait is unchanged, so latency did not improve.

**Sources:** SRC-107, SRC-106. **Revisit:** pilot_learning_notes.md Lesson 3.7.

### 9. IT-10034 · S2.A.3.01 · application · D2 / L2 · STANDARD

**Question.** A sanction letter states "processing fee 0.5%". The model's summary of the letter says "processing fee 1%". How is this best classified?

- A. A tokenisation error
- B. Extrinsic hallucination: the output cannot be verified from the source
- C. Intrinsic hallucination: the output contradicts the source
- D. Not a hallucination, because the summary mentions a fee
- E. A non-determinism error

**Answer: C** (4-option form: D). Intrinsic hallucination: the output contradicts the source

**Explanation.** Intrinsic hallucination is output that contradicts the source; extrinsic hallucination is output that cannot be verified from the source (SRC-084). The summary directly contradicts the stated 0.5%.

**Why the other options are wrong:**
- A: Tokenisation splits text; it does not change stated numbers.
- B: The source does address the fee, and the summary contradicts it, so it is intrinsic.
- D: Mentioning the right topic with a wrong value is still a hallucination.
- E: Non-determinism is variation across runs, not a contradiction within one output.

**Sources:** SRC-084. **Revisit:** pilot_learning_notes.md Lesson 3.1.

### 10. IT-10035 · S2.A.3.07 · application · D2 / L2 · STANDARD

**Question.** A high-volume summariser uses an API model billed per token. Without changing the model, which change most directly reduces the monthly cost?

- A. Raising the temperature to shorten the answers
- B. Sending fewer, more relevant input tokens
- C. Adding more few-shot examples to every prompt
- D. Raising the max-tokens limit
- E. Enabling streaming so that responses arrive sooner

**Answer: B** (4-option form: B). Sending fewer, more relevant input tokens

**Explanation.** Token-billed cost scales with input and output tokens; trimming prompt tokens is also a documented way to reduce latency (SRC-106). Streaming changes delivery only.

**Why the other options are wrong:**
- A: Temperature does not change token counts in a predictable, cost-saving way.
- C: More examples add input tokens and cost.
- D: A higher ceiling can only allow more output tokens.
- E: Streaming does not reduce the tokens generated or billed.

**Sources:** SRC-106. **Revisit:** pilot_learning_notes.md Lesson 3.7.

### 11. IT-10036 · S2.A.3.04 · application · D3 / L3 · STANDARD

**Question.** An assistant calculates EMI totals inside its text answers and is occasionally wrong by small amounts. Which control is most reliable?

- A. Compute the figures in code or a calculator tool
- B. Ask the model in the prompt to be careful, and change nothing else
- C. Switch to a model with a larger context window
- D. Raise the temperature so the model double-checks its own figures
- E. Turn on JSON mode

**Answer: A** (4-option form: B). Compute the figures in code or a calculator tool

**Explanation.** LLMs make arithmetic and multi-step reasoning errors; even prompting for step-by-step reasoning only improved arithmetic benchmarks, it did not make them exact (SRC-090). Deterministic code gives exact results; tool use is covered in module M11.

**Why the other options are wrong:**
- B: A request to be careful does not make arithmetic exact.
- C: Context size does not affect arithmetic accuracy.
- D: More randomness makes errors more likely.
- E: JSON mode controls format, not calculation correctness.

**Sources:** SRC-090. **Revisit:** pilot_learning_notes.md Lesson 3.4.

### 12. IT-10037 · S2.A.3.04 · scenario · D3 / L4 · STANDARD

**Question.** A customer writes: "I'm sure there is no processing fee on this personal loan, right?" The policy document in the prompt states a 1% fee, but the assistant replies "Yes, there is no processing fee." Which limitation does this show most directly?

- A. Tokenisation
- B. Non-determinism
- C. Sycophancy
- D. Context-window truncation
- E. Knowledge cut-off

**Answer: C** (4-option form: C). Sycophancy

**Explanation.** Sycophancy is producing responses that match user beliefs over truthful ones (SRC-096). The correct fee was in the context, so cut-off and truncation are not the cause.

**Why the other options are wrong:**
- A: Tokenisation does not reverse meaning.
- B: Non-determinism is variation across runs; the error here follows the user's framing.
- D: The policy was present in context; nothing indicates it was cut.
- E: The correct fact was supplied in the prompt, so missing training knowledge is not the cause.

**Sources:** SRC-096. **Revisit:** pilot_learning_notes.md Lesson 3.4.

### 13. IT-10038 · S2.A.3.01 · scenario · D4 / L4 · CHALLENGING

**Question.** A model summarising a deposit-scheme brochure adds "Offer valid till 31 March". The brochure never mentions any date, although the bank's website does show that date. Judged against the brochure as the source, how is the added sentence best described?

- A. A context-window overflow that inserted text from elsewhere
- B. Sycophancy
- C. Intrinsic hallucination, because it contradicts what the brochure says
- D. Acceptable output, because the added claim happens to be true
- E. Extrinsic (unfaithful) hallucination, even if true

**Answer: E** (4-option form: A). Extrinsic (unfaithful) hallucination, even if true

**Explanation.** Faithfulness means staying consistent with the provided source, and extrinsic hallucination is content that cannot be verified from the source (SRC-084). A true but unsupported claim is still unfaithful to the given document, and in a grounded application it is risky because it was not drawn from the source.

**Why the other options are wrong:**
- A: An overflow causes errors or truncation, not added claims.
- B: Sycophancy is agreeing with a user's belief; no user belief is involved.
- C: The brochure says nothing about dates, so nothing is contradicted.
- D: Truth does not make it faithful; the summary should reflect the source.

**Sources:** SRC-084. **Revisit:** pilot_learning_notes.md Lesson 3.1.

### 14. IT-10039 · S2.A.3.02 · scenario · D4 / L4 · CHALLENGING

**Question.** After a revision of home-loan interest rates, a staff assistant keeps quoting the old rate confidently. The current rate circular exists on the intranet. Which response best addresses the cause?

- A. Lower the temperature to 0 so that the answer stops changing
- B. Raise the presence penalty so that the model avoids repeating the old rate
- C. Add more few-shot examples of past answers about the home-loan rate
- D. Increase the max-tokens limit
- E. Retrieve the current circular, require a citation, allow "not found"

**Answer: E** (4-option form: B). Retrieve the current circular, require a citation, allow "not found"

**Explanation.** The cause is outdated knowledge, not randomness or format. Grounding with retrieved documents lets knowledge be updated without retraining (SRC-059); citations and permission to say "I don't know" reduce unsupported answers (SRC-108).

**Why the other options are wrong:**
- A: Lower temperature reduces randomness but cannot supply the new rate.
- B: A presence penalty affects word repetition, not facts.
- C: Past answers contain the old rate and would reinforce the error.
- D: Length is not the problem.

**Sources:** SRC-059, SRC-108. **Revisit:** pilot_learning_notes.md Lesson 3.2.

### 15. IT-10040 · S2.A.3.03 · scenario · D4 / L4 · CHALLENGING

**Question.** During UAT of a GenAI complaint summariser, an automated test runs each prompt once and asserts that the output text exactly equals a stored expected text. The test passes and fails unpredictably without any code change. What is the best redesign?

- A. Run each case several times; check properties and the pass rate
- B. Enable streaming during tests
- C. Delete the test cases that fail intermittently so the suite becomes stable
- D. Keep exact-match checks and re-run the whole suite until every test passes
- E. Raise the temperature so that the failures become consistent and easier to debug

**Answer: A** (4-option form: A). Run each case several times; check properties and the pass rate

**Explanation.** Sampling makes outputs vary between runs, and determinism is not guaranteed even with seeds (SRC-112). Evaluation guidance offers code-based property checks, human grading and rubric-based LLM grading (SRC-109). Testing properties and pass rates over repeated runs fits non-deterministic systems.

**Why the other options are wrong:**
- B: Streaming does not change the generated text.
- C: Deleting tests removes coverage instead of fixing the method.
- D: Re-running until green hides real failures.
- E: Higher temperature increases variation.

**Sources:** SRC-112, SRC-109. **Revisit:** pilot_learning_notes.md Lesson 3.3.

## PS-M09-U4: Unit 4: Open-source, proprietary and small language models

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-10041 | S2.A.4.02 | D | B | D1 / L1 |
| 2 | IT-10042 | S2.A.4.04 | E | D | D1 / L2 |
| 3 | IT-10043 | S2.A.4.01 | B | A | D2 / L2 |
| 4 | IT-10044 | S2.A.4.01 | C | C | D2 / L2 |
| 5 | IT-10045 | S2.A.4.05 | C | C | D2 / L2 |
| 6 | IT-10046 | S2.A.4.05 | C | B | D2 / L2 |
| 7 | IT-10047 | S2.A.4.06 | E | C | D2 / L2 |
| 8 | IT-10048 | S2.A.4.03 | B | C | D3 / L4 |
| 9 | IT-10049 | S2.A.4.04 | C | B | D4 / L4 |
| 10 | IT-10050 | S2.A.4.03 | D | B | D4 / L5 |
| 11 | IT-10051 | S2.A.4.06 | D | C | D4 / L5 |

### 1. IT-10041 · S2.A.4.02 · conceptual · D1 / L1 · FOUNDATION

**Question.** Which is a typical characteristic of a proprietary API model?

- A. It can be used without any usage charges
- B. It must be deployed inside the customer's own data centre
- C. Its versions are never retired once released
- D. The vendor keeps the weights; access is via a paid API
- E. Its weights can be downloaded and run on the customer's own servers

**Answer: D** (4-option form: B). The vendor keeps the weights; access is via a paid API

**Explanation.** Proprietary models are accessed through the vendor's service while the vendor retains the weights (Lesson 4.2). Vendors publish lifecycle details such as retirement dates (SRC-104).

**Why the other options are wrong:**
- A: API use is normally billed.
- B: On-premises deployment is a self-hosting option for open-weight models.
- C: Vendors publish retirement dates for model versions (SRC-104).
- E: Downloadable weights describe open-weight models.

**Sources:** SRC-104. **Revisit:** pilot_learning_notes.md Lesson 4.2.

### 2. IT-10042 · S2.A.4.04 · conceptual · D1 / L2 · FOUNDATION

**Question.** Which is a main benefit of a small language model compared with the largest LLMs?

- A. Immunity to hallucination on factual questions
- B. Broader world knowledge than the largest models
- C. No need for any task-specific evaluation before use
- D. A guaranteed larger context window
- E. Lower cost and latency; can run on-device

**Answer: E** (4-option form: D). Lower cost and latency; can run on-device

**Explanation.** Small models are cheaper and faster and can run locally: phi-3-mini (3.8B) is small enough to be deployed on a phone (SRC-062). Its report also notes that the small model has limited capacity for factual knowledge, seen in low TriviaQA scores (SRC-062).

**Why the other options are wrong:**
- A: Smaller models can hallucinate too.
- B: With fewer parameters, an SLM has less capacity to learn and reliably recall broad factual knowledge, seen in low fact-recall (TriviaQA) scores (SRC-062).
- C: Every model needs task-specific evaluation.
- D: Context window size is unrelated to being small.

**Sources:** SRC-062. **Revisit:** pilot_learning_notes.md Lesson 4.4.

### 3. IT-10043 · S2.A.4.01 · conceptual · D2 / L2 · STANDARD

**Question.** Which statement best describes an open-weight model?

- A. It is available only through the vendor's hosted, paid API
- B. Weights are published; licensed users can self-host and adapt it
- C. Its weights cannot be fine-tuned by users
- D. Its complete training data must always be published alongside it
- E. It can be used for any purpose with no licence conditions of any kind

**Answer: B** (4-option form: A). Weights are published; licensed users can self-host and adapt it

**Explanation.** Open-weight means the parameters are released for others to run and adapt. Licences can still impose conditions: the Llama 2 Community License requires a separate licence above 700 million monthly active users and an Acceptable Use Policy (SRC-116). Training data is often not fully released, which is why OSI's Open Source AI Definition asks for more (SRC-115).

**Why the other options are wrong:**
- A: API-only access describes proprietary models.
- C: Holding the weights is what makes fine-tuning possible.
- D: Many open-weight releases do not publish full training data (SRC-115 asks for data information).
- E: Licences such as Llama 2's impose conditions (SRC-116).

**Sources:** SRC-116, SRC-115, SRC-093. **Revisit:** pilot_learning_notes.md Lesson 4.1.

### 4. IT-10044 · S2.A.4.01 · conceptual · D2 / L2 · STANDARD

**Question.** Under the Open Source Initiative's Open Source AI Definition 1.0, what must be made available in addition to the model parameters?

- A. Hosting only through cloud providers approved by the model's publisher
- B. At least 70 billion parameters, so that the model is broadly capable
- C. Training-data information and the complete training and running code
- D. A context window of at least one million tokens
- E. A paid vendor support contract covering the model's production use

**Answer: C** (4-option form: C). Training-data information and the complete training and running code

**Explanation.** The OSAID 1.0 preferred form for modification includes data information, complete training and running code, and the parameters, alongside the freedoms to use, study, modify and share (SRC-115).

**Why the other options are wrong:**
- A: The definition requires freedom to use and share, not restricted hosting.
- B: The definition sets no size requirement.
- D: Context window size is irrelevant to openness.
- E: Support contracts are not part of the definition.

**Sources:** SRC-115. **Revisit:** pilot_learning_notes.md Lesson 4.1. Standards-detail item: a miss here alone does not mark the bullet weak.

### 5. IT-10045 · S2.A.4.05 · conceptual · D2 / L2 · STANDARD

**Question.** Which statement correctly distinguishes knowledge distillation from quantization?

- A. Distillation needs no training at all, while quantization adds new layers to the network
- B. Quantization trains a smaller student model; distillation stores the same weights in fewer bits
- C. Distillation trains a smaller student; quantization stores weights in fewer bits
- D. Both are prompt-engineering techniques
- E. Both techniques increase the number of parameters so that the model can store more knowledge

**Answer: C** (4-option form: C). Distillation trains a smaller student; quantization stores weights in fewer bits

**Explanation.** Distillation compresses the knowledge of a large model or ensemble into a smaller model (SRC-092). Quantization stores weights at lower precision, cutting memory with a possible accuracy trade-off (SRC-117).

**Why the other options are wrong:**
- A: Distillation requires training the student.
- B: This swaps the two definitions.
- D: Both change models, not prompts.
- E: Distillation yields fewer parameters; quantization keeps the count.

**Sources:** SRC-092, SRC-117. **Revisit:** pilot_learning_notes.md Lesson 4.5.

### 6. IT-10046 · S2.A.4.05 · conceptual · D2 / L2 · STANDARD

**Question.** A model is quantized from 16-bit to 4-bit weights. Which statement is correct?

- A. The number of parameters falls to one quarter of the original count
- B. The memory needed to store the weights increases fourfold
- C. Same parameter count, less weight memory, possible accuracy loss
- D. Accuracy always improves because the weights become simpler
- E. The context window becomes four times larger

**Answer: C** (4-option form: B). Same parameter count, less weight memory, possible accuracy loss

**Explanation.** Quantization lowers bits per weight, not the number of weights. Hugging Face reports large memory savings at 8-bit and 4-bit and warns that quantization trades memory efficiency against accuracy, with 4-bit sometimes giving different results (SRC-117).

**Why the other options are wrong:**
- A: Parameter count is unchanged; each parameter uses fewer bits.
- B: Fewer bits per weight reduce memory.
- D: Accuracy may fall, not rise (SRC-117).
- E: Quantization does not change the context window.

**Sources:** SRC-117. **Revisit:** pilot_learning_notes.md Lesson 4.5.

### 7. IT-10047 · S2.A.4.06 · conceptual · D2 / L2 · STANDARD

**Question.** Which practice best supports the auditability of a GenAI assistant used by bank staff?

- A. Removing human review to speed up responses
- B. Raising the temperature so that staff see more varied answers
- C. Disabling all logging so that no customer data is ever retained
- D. Always using the newest model release without pinning a version
- E. Logging model and prompt versions, inputs and outputs, with masking

**Answer: E** (4-option form: C). Logging model and prompt versions, inputs and outputs, with masking

**Explanation.** The NIST AI RMF treats accountability as depending on transparency, with appropriate information about the system and its outputs available (SRC-086). Traceable logs of model and prompt versions (Lesson 2.6) provide that, with privacy controls applied to the logged data.

**Why the other options are wrong:**
- A: Removing review reduces oversight.
- B: Temperature has nothing to do with auditability.
- C: With no records, decisions cannot be traced or explained; masking is the better privacy control.
- D: Unpinned versions make it impossible to know which model produced an answer.

**Sources:** SRC-086. **Revisit:** pilot_learning_notes.md Lesson 4.6.

### 8. IT-10048 · S2.A.4.03 · scenario · D3 / L4 · STANDARD

**Question.** A team runs a low-volume internal pilot that needs high capability quickly. It has no infrastructure team and uses no restricted data. Which option is most appropriate?

- A. A rule-based keyword bot
- B. A proprietary API model
- C. Training a new LLM from scratch
- D. Quantizing an open-weight model to 2-bit precision and hosting it locally
- E. Buying a GPU cluster to self-host a 70B open-weight model

**Answer: B** (4-option form: C). A proprietary API model

**Explanation.** With no restricted data and no infrastructure team, the proprietary API offers top capability, no infrastructure and pay-per-use cost at low volume (Lesson 4.3). A 70B model needs about 140 GB for weights in 16-bit (SRC-117), a heavy investment for a pilot.

**Why the other options are wrong:**
- A: A keyword bot lacks the needed capability.
- C: Training from scratch is far slower and costlier than the need.
- D: Aggressive quantization risks accuracy loss (SRC-117) and still needs hosting skills.
- E: Large up-front hardware and operations work for a low-volume pilot.

**Sources:** SRC-117. **Revisit:** pilot_learning_notes.md Lesson 4.3.

### 9. IT-10049 · S2.A.4.04 · scenario · D4 / L4 · CHALLENGING

**Question.** A bank's 3B-parameter on-premises model classifies complaints well, but when asked to draft detailed opinions on newly issued regulations it gives shallow, error-prone answers. What best explains this, and what is a sensible remedy?

- A. Its temperature is too low; raise it so that the answers become deeper and more detailed
- B. The context window is too large; shrinking it will improve the model's reasoning on regulations
- C. Less capacity for broad factual recall and complex reasoning; use a larger or grounded model
- D. Quantizing it further will always increase its accuracy
- E. Small models cannot perform classification, so the earlier classification results must be wrong

**Answer: C** (4-option form: B). Less capacity for broad factual recall and complex reasoning; use a larger or grounded model

**Explanation.** The Phi-3 report notes the small model does not have the capacity for much factual knowledge (low TriviaQA scores) and suggests augmenting it with search (SRC-062). Knowledge is spread across the weights rather than stored as records, so fewer parameters mean less capacity to learn and reliably reproduce specific facts; newly issued regulations also need to be supplied in the context. Narrow tasks suit SLMs; broad, novel, reasoning-heavy tasks need a larger model or grounding, plus human review for high-stakes output.

**Why the other options are wrong:**
- A: Higher temperature adds randomness, not knowledge or depth.
- B: Window size is not the cause of shallow reasoning.
- D: Quantization trades memory for possible accuracy loss (SRC-117).
- E: Narrow classification is a good fit for small models.

**Sources:** SRC-062, SRC-117. **Revisit:** pilot_learning_notes.md Lesson 4.4.

### 10. IT-10050 · S2.A.4.03 · scenario · D4 / L5 · CHALLENGING

**Question.** A bank must keep customer documents inside its own data centre, wants to fine-tune a model on internal data, and has a capable infrastructure team. Which option fits best?

- A. Any model, because data-location rules never apply to AI systems
- B. A free public consumer chatbot
- C. A proprietary API model whose processing happens outside the bank
- D. An open-weight model, self-hosted on-premises
- E. A proprietary API model used with a higher temperature

**Answer: D** (4-option form: B). An open-weight model, self-hosted on-premises

**Explanation.** The binding constraint is that data must stay in the bank's data centre. Self-hosting an open-weight model keeps data on-premises and, because the bank holds the weights, permits fine-tuning (Lesson 4.3). Licence terms must still be checked (SRC-116).

**Why the other options are wrong:**
- A: Data-location requirements can apply; for example RBI requires payment-system data to be stored only in India (SRC-120).
- B: Consumer services fail both the residency and the control requirements.
- C: Processing outside the bank violates the stated constraint.
- E: Temperature has nothing to do with data location.

**Sources:** SRC-116, SRC-120. **Revisit:** pilot_learning_notes.md Lesson 4.3.

### 11. IT-10051 · S2.A.4.06 · scenario · D4 / L5 · CHALLENGING

**Question.** Bank policy requires loan files containing personal data to be processed inside the bank. Option A: proprietary API processed outside the bank, highest quality. Option B: 70B open-weight model on-premises, high quality, high hardware cost. Option C: 8B open-weight model on-premises with retrieval, slightly lower quality, much lower cost and latency, and it meets the quality bar on the bank's golden set. Which is most defensible?

- A. Option A, provided the temperature is set to 0 for every request
- B. Option B, because a larger model is always the safer choice for regulated data
- C. None, because banks cannot use generative AI
- D. Option C: it meets the residency rule and quality bar at lower cost
- E. Option A, because the highest quality score outweighs an internal data policy

**Answer: D** (4-option form: C). Option C: it meets the residency rule and quality bar at lower cost

**Explanation.** Apply hard constraints first: A fails residency and is eliminated. Between B and C, both satisfy residency; C meets the quality bar on the bank's own golden set (SRC-109) at lower cost and latency, so it is the most defensible (Lesson 4.6 decision method).

**Why the other options are wrong:**
- A: Temperature does not change where data is processed.
- B: B is acceptable but costlier with no stated need for the extra quality; "always" is an absolute claim.
- C: No such blanket prohibition is stated or implied.
- E: A hard policy constraint cannot be traded for quality.

**Sources:** SRC-109. **Revisit:** pilot_learning_notes.md Lesson 4.6.
