# Module M09: Generative AI and LLM Fundamentals (pilot learning notes)

**Course:** SBI Deputy Manager (Data Scientist) personal study course, Professional Knowledge paper
**Module:** M09. Position 9 of 21 in the canonical order and **first** in the recommended study sequence (see `course_structure.md` §5.2)
**Official scope:** Section ii, subsection S2.A "Generative AI and Large Language Models": bullets S2.A.1, S2.A.2, S2.A.3, S2.A.4 (29 microtopics)
**Version:** pilot v1.1 (draft), 5 December 2026. v1.1 applies your review: a foundations bridge replaces the v1 Unit 0 pointer to M08, provider-aware wording for instruction roles and penalties, and revised wording on model size and knowledge. See `CHANGELOG.md`. Fast-moving facts are dated "as of 2026-12-05".
**Status:** DRAFT_FOR_REVIEW. The academic package v1.1.1 governs. The official SBI syllabus (SRC-001) is the final authority.

---

## How to use these notes

1. **Start with the foundations bridge (Unit 0).** It teaches, from zero, the neural-network, transformer, token and embedding ideas this module uses. No prior machine-learning knowledge is assumed, and no test is needed before you begin.
2. **Study one lesson at a time.** Each lesson is one microtopic and carries its ID, for example `S2.A.1.03`. Each lesson tells you what to learn, explains the idea, works an example, and ends with exam takeaways.
3. **Finish the unit.** Each unit (one official bullet) ends with a comparison table, misconceptions, banking applications and a revision summary.
4. **Only then practise.** Open `pilot_practice_questions.json` and take the practice set for that unit. Check answers in `pilot_answer_key.md` only after you finish the set.
5. **Log every miss** with an error tag (`CONCEPT_GAP`, `CONFUSION_BETWEEN_SIMILAR_TERMS`, `MISREAD_QUESTION`, `CALCULATION_SLIP`, `TIME_PRESSURE_GUESS`, `OVERTHINKING_CHANGED_CORRECT`, `OUT_OF_SYLLABUS_UNKNOWN`). These tags come from `revision_rules.json`.

**References to later modules.** When a lesson mentions another module (for example "RAG in M10" or "the full lesson in M08"), it is a forward pointer for context only. Nothing in this module requires you to study another module first: everything M09 needs is taught here, in Unit 0 or in the lessons.

### Label legend

Every block of teaching text carries one of these labels, so you can always tell what is sourced and what is the author's explanation.

| Label | Meaning |
|---|---|
| `[FACT · SRC-xxx]` | Stated in the cited source, which was actually inspected. IDs resolve in `academic-handoff/source_register.csv`. |
| `[EXPLANATION]` | The author's teaching explanation. It is consistent with the cited sources, but the wording, analogy or simplification is the author's own. |
| `[ILLUSTRATIVE]` | An invented example: the numbers, prompts, banks and scenarios are made up for teaching. They are not real data or claims about SBI. |
| `[DERIVED]` | Arithmetic on sourced numbers. |
| `[VERSIONED as of 2026-12-05]` | A fast-moving fact (model names, context sizes, API parameters). Re-check before relying on it. |
| `[DESIGN]` | A course or platform choice, not a fact about the exam. |
| `[HYPOTHESIS]` | An untested inference about the SBI exam. |
| `[FLAG]` | The point is not fully supported by an inspected source. Treat it with caution. |

**Classification badges.** Each lesson heading shows the package classification: `EXPLICIT` (term named in the DM bullet), `IMPLIED` (a necessary part of a named term), `SUPPORTING` (needed background, not named for DM), and `OPTIONAL · MANAGER SYLLABUS` (named only in the Manager syllabus; never required for DM readiness).

### Exam facts that frame this module

- `[FACT · SRC-001]` The Professional Knowledge paper has 60 questions, 100 marks and 75 minutes. Section ii (Generative AI, RAG and Agentic AI Fundamentals) has 20 questions and 33 marks, which is the largest section. There is no negative marking and no calculator.
- `[DERIVED]` 75 minutes for 60 questions gives 75 seconds per question.
- `[FACT · research_findings.md §3]` No analysed external paper has a single question on Section ii. Every Section ii question in this course is authored from primary technical sources.
- `[HYPOTHESIS H-14]` Section ii questions will be largely definitional and comparative (levels L1 to L3). This module still teaches up to the L4 and L5 ceilings set in `microtopics.csv`, because those ceilings are the package rule.
- `[DESIGN]` SBI publishes no topic weightage. Nothing in these notes claims how many questions a topic will get.

---

## Module map

| Unit | Official bullet (verbatim, SRC-001) | Lessons (microtopic IDs, in teaching order) | Est. minutes (package) |
|---|---|---|---|
| 0 | Foundations bridge BR-M09 (previews of S1.C.1 and S1.C.4 topics; full lessons stay in M07/M08) | Bridge previews of S1.C.1.01, S1.C.1.11, S1.C.4.01, .02, .03, .06, .07, .08, .09, .10 | about 60 (DESIGN; package minutes stay with M07/M08) |
| 1 | S2.A.1 "Large Language Model concepts, prompts, context windows, parameters and model responses" | S2.A.1.01, .04, .08, (.09 optional), .02, .03, .06, .05, .07 | 116 |
| 2 | S2.A.2 "Prompt-engineering basics: zero-shot, few-shot and structured output" | S2.A.2.04, .05, .01, .02, .03, .07, (.06 supporting) | 80 |
| 3 | S2.A.3 "Hallucination, non-determinism, limitations and model-evaluation fundamentals" | S2.A.3.01 to .07 | 110 |
| 4 | S2.A.4 "Open-source and proprietary models; small language models - overview" | S2.A.4.01 to .06 | 90 |
| | **Total** | **29 microtopics**: 27 core (16 explicit, 11 implied), 1 supporting (S2.A.2.06), 1 optional Manager-syllabus (S2.A.1.09) | **396** |

`[DESIGN]` Why this teaching order differs from ID order. The package numbers microtopics by bullet, not by teaching order. Inside Unit 1, decoding strategies (`S2.A.1.06`) are taught before generation parameters (`S2.A.1.05`), because temperature, top-k and top-p only make sense once you know what "sampling" means. Model size (`S2.A.1.04`) and knowledge cut-off (`S2.A.1.08`) come straight after "what an LLM is", because both follow from pre-training. IDs are unchanged.

`[DESIGN]` Suggested schedule at 15.5 hours a week (35-minute weekday lesson block from the package plan): Unit 1 over 3 to 4 weekday blocks, Unit 2 over 2 to 3, Unit 3 over 3, Unit 4 over 2 to 3, then the practice sets in the 25-minute practice blocks. Roughly two weeks of weekday lesson time for the whole module.

---

## Unit 0. Foundations bridge (BR-M09): the ideas from M07 and M08 that this module needs

`[DESIGN]` **Why this unit exists.** The package prerequisite graph (`official_syllabus.json` → `prerequisite_graph_design_D03`) says S2.A.1 depends on S1.C.4 ("Neural networks, deep learning, transformers, tokenisation and embeddings - overview"), and S1.C.4 depends on S1.C.1 (machine-learning types). In the recommended study sequence (`course_structure.md` §5.2) M09 comes **before** M07 and M08, so this unit teaches the minimum of those topics that M09 uses. It assumes no prior knowledge of machine learning.

`[DESIGN]` **How to read the bridge.**
- Each section previews one original microtopic, with its ID and package classification. No ID or classification is changed.
- A bridge section teaches only what M09 needs (about L1–L2). The full lesson, with its full depth and practice questions, stays in its home module (M07 or M08). You will meet these topics again there, and they will feel familiar.
- The bridge has no practice items. The self-check at the end is for your own understanding, not a test, and nothing is skipped or locked based on it.
- Reading time is about 60 minutes (DESIGN estimate). Package minutes stay with M07 and M08.

`[DESIGN]` **What M09 does not need from further back.** Behind S1.C.1 the graph continues to S1.B.1 (data preprocessing) and S1.A.3 (Python). M09 uses neither as a concept. The only code in M09 is one short validation snippet in Lesson 2.5; it is annotated line by line, so you can follow it without knowing Python. M01–M04 are taught in full later in the sequence.

| Bridge section | Previews microtopic | Classification | Full lesson in | Used in M09 lessons |
|---|---|---|---|---|
| 0.1 Learning from data: supervised, unsupervised, self-supervised | S1.C.1.01 | `EXPLICIT` · P1 | M07 | 1.1, 1.2, 4.4 (pre-training is self-supervised) |
| 0.2 Neurons, weights, bias and layers | S1.C.4.01 | `EXPLICIT` · P1 | M08 | 1.2 (parameters, memory sizing), 4.4, 4.5 |
| 0.3 Training: loss, gradient descent and backpropagation | S1.C.4.03 with S1.C.1.11 | `IMPLIED` · P2 / `SUPPORTING` · P3 | M08 / M07 | 1.1, 1.2, 2.3, 2.4 (no weight change in prompting), 4.5 (distillation) |
| 0.4 Softmax: turning scores into probabilities | S1.C.4.02 (softmax only) | `IMPLIED` · P2 | M08 | 1.6, 1.7 (decoding, temperature) |
| 0.5 Transformers and self-attention | S1.C.4.06 | `EXPLICIT` · P1 | M08 | 1.1, 1.5 (context window), 3.4 |
| 0.6 Encoder-only, decoder-only, encoder-decoder | S1.C.4.07 | `IMPLIED` · P2 | M08 | 1.1, 1.6, 3.5 (perplexity) |
| 0.7 Tokens and tokenisation | S1.C.4.08 | `EXPLICIT` · P1 | M08 | 1.5, 1.7, 1.8 (token limits, usage) |
| 0.8 Embeddings and cosine similarity | S1.C.4.09 | `EXPLICIT` · P1 | M08 | Not used directly by an M09 lesson. Included because it is part of S1.C.4 and is the embeddings gate for M10 RAG (S2.B.2), which reuses this section |
| 0.9 Pre-training and fine-tuning | S1.C.4.10 | `IMPLIED` · P2 | M08 | 1.1, 1.3 (knowledge cut-off), 2.3, 4.4, 4.5 |

---

### Bridge 0.1 · S1.C.1.01 · Learning from data: supervised, unsupervised, self-supervised · `EXPLICIT` · P1 · bridge preview (full lesson in M07)

`[FACT · SRC-126]` Supervised learning "uses labeled data to train models that predict outcomes for new, unseen data". **Features** are the values a model uses to predict, and the **label** is "the answer", the value we want the model to predict. In supervised learning a **model** is "the complex collection of numbers that define the mathematical relationship" between features and label.

`[EXPLANATION]`
- **Supervised:** every training example comes with the right answer (a label), for example past loan applications labelled "defaulted" or "repaid".
- **Unsupervised:** no labels; the method finds structure on its own, for example grouping customers into segments.
- **Self-supervised:** the labels are created automatically from the data itself. For text, hide or hold back a word and ask the model to predict it from the surrounding words. The "right answer" is simply the real next (or hidden) word, so no human labelling is needed.

`[FACT · SRC-107]` LLM pre-training is next-word prediction on a large unlabeled text corpus. `[EXPLANATION]` That is self-supervised learning: the text supplies its own labels. This is why LLMs can learn from huge amounts of raw text.

**Leave for M07:** semi-supervised learning, algorithms, and choosing a learning type for a business problem.

---

### Bridge 0.2 · S1.C.4.01 · Neurons, weights, bias and layers · `EXPLICIT` · P1 · bridge preview (full lesson in M08)

`[FACT · SRC-123]` A multi-layer perceptron has an input layer, one or more hidden layers and an output layer. Each neuron in a hidden layer transforms the values from the previous layer with a weighted linear sum followed by a non-linear activation function. The learned **weights** and **biases** (intercepts) are stored per layer.

`[EXPLANATION]` One neuron in plain words: multiply each input by its weight, add them up, add the bias, then pass the result through an activation function.

`[ILLUSTRATIVE]` Inputs 2 and 3, weights 0.5 and 1, bias −1: 2 × 0.5 + 3 × 1 − 1 = 1 + 3 − 1 = **3**. With the activation ReLU (keep positives, turn negatives into 0) the output is 3.

`[EXPLANATION]` **Why this matters for M09.** The weights and biases are the network's **parameters**. When Lesson 1.2 says a model has "7 billion parameters", it means 7 billion of these learned numbers. They are what training adjusts, and they are what must be held in memory to run the model (Lesson 4.5).

**Leave for M08:** the perceptron's history, counting parameters layer by layer (S1.C.4.04), CNNs and RNNs.

---

### Bridge 0.3 · S1.C.4.03 with S1.C.1.11 · Training: loss, gradient descent and backpropagation · `IMPLIED` · P2 (S1.C.4.03) and `SUPPORTING` · P3 (S1.C.1.11) · bridge preview (full lessons in M08 and M07)

`[FACT · SRC-123]` A network is trained by **backpropagation**: it computes how much each weight contributed to the error (the gradient of the loss) and updates the weights by gradient descent, moving each weight a small step against its gradient (the step size is the learning rate). For classification, the loss minimised is **cross-entropy**.

`[EXPLANATION]` The training loop in four steps:
1. **Forward pass:** feed an example through the network and get a prediction.
2. **Loss:** measure how wrong the prediction is (one number; lower is better).
3. **Backpropagation:** work out, for every weight, which direction would reduce the loss.
4. **Update:** nudge every weight a little in that direction. Repeat over many examples.

`[EXPLANATION]` **Why this matters for M09.** "Training" or "fine-tuning" means running this loop, which **changes the weights**. Prompting (Unit 2) does **not** run this loop: the weights stay fixed and only the input changes. Several exam traps rest on this one distinction.

**Leave for M07/M08:** MSE, the choice of loss, SGD vs mini-batch vs Adam.

---

### Bridge 0.4 · S1.C.4.02 (softmax only) · Softmax: turning scores into probabilities · `IMPLIED` · P2 · bridge preview (full lesson in M08)

`[FACT · SRC-123]` For multi-class output, the network applies **softmax**: softmax(z)ᵢ = exp(zᵢ) / Σₗ exp(zₗ). Each output becomes a probability between 0 and 1, and the outputs sum to 1.

`[EXPLANATION]` The raw scores (called **logits**) can be any numbers. Softmax keeps their order (a bigger score gets a bigger probability), exaggerates gaps between them, and makes them add up to 1.

`[ILLUSTRATIVE]` Three possible next tokens with logits 2, 1 and 0 get probabilities of roughly 0.67, 0.24 and 0.09 (no calculator needed in the exam: just know that the largest logit gets the largest share and all shares sum to 1).

`[EXPLANATION]` **Why this matters for M09.** At every step an LLM produces one score per vocabulary token and softmax turns them into a probability distribution over the next token. Decoding (Lesson 1.6) picks from that distribution, and temperature (Lesson 1.7) changes it before softmax is applied.

**Leave for M08:** sigmoid, tanh, ReLU variants and the vanishing-gradient problem.

---

### Bridge 0.5 · S1.C.4.06 · Transformers and self-attention · `EXPLICIT` · P1 · bridge preview (full lesson in M08)

`[FACT · SRC-057]` The Transformer is built on attention mechanisms alone, with no recurrence or convolution. The original design has an **encoder** and a **decoder**. In **self-attention**, the queries, keys and values all come from the same sequence, so each position can attend to all positions in that sequence. **Multi-head attention** runs several attention operations in parallel so the model can attend to information from different representation subspaces. Because there is no recurrence, **positional encodings** are added to the input so the model knows the order of tokens. In the decoder, a **mask** ensures each position can only attend to earlier positions, so predictions depend only on what came before.

`[EXPLANATION]` Self-attention in plain words: when the model builds its understanding of the word "bank" in "the river bank flooded", it looks at all the other words and gives more weight to "river", so it reads "bank" as a riverside, not a lender.

`[EXPLANATION]` **Why this matters for M09.** Every token attends to every other token in the input, and models are built and trained for a maximum input length: the **context window** (Lesson 1.5). The decoder's mask is what makes text generation work one token at a time (Lesson 1.6).

**Leave for M08:** the query/key/value arithmetic and the scaling factor.

---

### Bridge 0.6 · S1.C.4.07 · Encoder-only, decoder-only and encoder-decoder models · `IMPLIED` · P2 · bridge preview (full lesson in M08)

`[FACT · SRC-127]` BERT ("Bidirectional Encoder Representations from Transformers") is an encoder model, pre-trained on unlabeled text using context from both left and right, and then fine-tuned for a task with one extra output layer.

`[FACT · SRC-060]` GPT-3 is an autoregressive language model: it generates text by predicting the next token from the tokens before it.

| Type | Sees | Typical use | Example family |
|---|---|---|---|
| Encoder-only | The whole input, both directions | Understanding: classification, embeddings, search | BERT (SRC-127) |
| Decoder-only | Only earlier tokens (masked) | Generating text, chat | GPT-style models (SRC-060) |
| Encoder-decoder | Encoder reads input; decoder generates output | Input-to-output tasks such as translation | the original Transformer (SRC-057) |

`[EXPLANATION]` **Why this matters for M09.** The chat LLMs in this module are generative, so they work like the decoder-only row: they produce one token at a time, each based on what came before.

**Leave for M08:** T5 and choosing an architecture for a task (L4).

---

### Bridge 0.7 · S1.C.4.08 · Tokens and tokenisation · `EXPLICIT` · P1 · bridge preview (full lesson in M08)

`[FACT · SRC-107]` Tokens are the smallest units a language model works with. A token can be a word, part of a word, a character or a byte, and how many characters a token covers depends on the model and the language.

`[FACT · SRC-058]` Subword tokenisation methods such as BPE, WordPiece and SentencePiece keep frequent words whole and split rare words into known pieces, so the vocabulary stays compact while any word can still be represented.

`[ILLUSTRATIVE]` "bank" may be one token; "unbelievably" may be split into pieces like "un", "believ", "ably". The exact split depends on the tokeniser.

`[EXPLANATION]` **Why this matters for M09.** Context windows, output limits, pricing and latency are all counted in tokens, not words (Lessons 1.5, 1.8). The same text can be a different number of tokens for different models or languages.

**Leave for M08:** how BPE builds its vocabulary step by step, and vocabulary-size trade-offs.

---

### Bridge 0.8 · S1.C.4.09 · Embeddings and cosine similarity · `EXPLICIT` · P1 · bridge preview (full lesson in M08)

`[FACT · SRC-125]` Embeddings are "lower-dimensional representations of sparse data". `[FACT · SRC-128]` Word2Vec learns continuous vector representations of words and was evaluated on word-similarity tasks.

`[EXPLANATION]` An embedding is a list of numbers (a vector) for a token, sentence or document, learned so that items with similar meaning end up close together. "Loan" and "credit" end up near each other; "loan" and "giraffe" do not.

`[FACT · SRC-124]` **Cosine similarity** of two vectors x and y is x·y / (‖x‖ ‖y‖), the cosine of the angle between them.

`[ILLUSTRATIVE]` x = (1, 0), y = (1, 1): x·y = 1; ‖x‖ = 1; ‖y‖ = √2; cosine = 1/√2 ≈ 0.71. Same direction gives 1; at right angles gives 0; opposite gives −1.

`[EXPLANATION]` **Why this matters next.** M09 itself does not compute embeddings. RAG in M10 finds relevant documents by comparing the embedding of the question with the embeddings of stored text; M10 refers back to this section.

**Leave for M08:** GloVe, contextual vs static embeddings, sentence embeddings and dimensionality choices.

---

### Bridge 0.9 · S1.C.4.10 · Pre-training and fine-tuning · `IMPLIED` · P2 · bridge preview (full lesson in M08)

`[FACT · SRC-127]` BERT is first pre-trained on unlabeled text and then fine-tuned for a specific task with just one additional output layer. `[FACT · SRC-107]` LLM pre-training is next-word prediction on a large unlabeled corpus, and a pre-trained model is not inherently good at following instructions.

`[EXPLANATION]`
- **Pre-training:** expensive, long, general. The model learns language and broad patterns from huge amounts of text (self-supervised, Bridge 0.1).
- **Fine-tuning:** shorter training on a smaller, task-specific or instruction dataset. It **changes the weights** (Bridge 0.3).
- **Transfer learning:** the general idea of reusing what one training run learned as the starting point for another task.

`[EXPLANATION]` **Why this matters for M09.** Lesson 1.1 builds on this two-stage picture, and Lesson 1.3's knowledge cut-off follows from it: what the model learned comes from its pre-training data, which ends at a date.

**Leave for M08:** when to fine-tune vs prompt (L4). LoRA, QLoRA and RLHF as techniques are Manager-syllabus (S1.C.4.11) and stay optional. Quantization appears in M09 only at concept level (Lesson 4.5).

---

### Bridge self-check (for your own understanding, not scored; nothing is skipped or locked by it)

1. In one sentence, why is LLM pre-training called self-supervised?
2. A model has "13 billion parameters". What are those parameters, physically?
3. Does adding examples to a prompt change the model's weights? Why or why not?
4. What does softmax do to a list of scores?
5. Why does a transformer have a maximum input length?
6. Why can "unbelievably" become several tokens but "bank" stay one?
7. What does a cosine similarity close to 1 between two embeddings mean?

If an answer is unclear, re-read that bridge section. Then start Unit 1.

---
## Unit 1. Large Language Model concepts, prompts, context windows, parameters and model responses (S2.A.1)

**Official bullet (verbatim, SRC-001):** "Large Language Model concepts, prompts, context windows, parameters and model responses"

### Unit learning objectives

By the end of this unit you should be able to:

1. Explain how an LLM generates text one token at a time, and why that matters for everything else in Section ii.
2. Tell apart the two meanings of "parameters" in the syllabus: model size (weights) and generation settings.
3. Estimate whether a request fits a context window, and explain the cost and latency effect of long context.
4. Predict the effect of changing temperature, top-k, top-p, max tokens and stop sequences.
5. Read a model response: its content, stop reason, token usage and streaming behaviour.

### The big picture

```mermaid
flowchart LR
    A[Pre-training on a large text corpus] --> B[Trained model: billions of parameters]
    B --> C[Your prompt: system + user + history]
    C --> D{Fits the context window?}
    D -- no --> E[Error or truncation: trim the input]
    D -- yes --> F[Model computes next-token probabilities]
    F --> G[Decoding picks one token: greedy, beam or sampling]
    G --> H{Stop? end of turn, max tokens or stop sequence}
    H -- no --> F
    H -- yes --> I[Response: text + stop reason + token usage]
```

`[EXPLANATION]` Read this diagram left to right. Pre-training produces the model. Your prompt is placed in the context window. The model then loops: it computes probabilities for the next token, a decoding rule picks one, and it checks whether to stop. Each lesson below zooms in on one box.

---

### Lesson 1.1 · S2.A.1.01 · LLM concepts: next-token prediction, autoregressive generation, pre-training · `EXPLICIT` · P1 · max L3

**Learning objectives**
- Define a large language model in one sentence.
- Explain next-token prediction and autoregressive generation.
- Explain what pre-training is and what it does not give the model.

**Concept**

`[FACT · SRC-107]` Pre-training is the first stage of training a language model, on a large unlabeled corpus of text. Autoregressive models are pre-trained to predict the next word given the previous text. A pre-trained model on its own is not inherently good at answering questions or following instructions.

`[FACT · SRC-060]` GPT-3 is an autoregressive language model (175 billion parameters). An autoregressive model generates text by predicting one token at a time, conditioning on everything before it.

`[EXPLANATION]` Put simply, an LLM is a very large neural network (a transformer) that has learned, from huge amounts of text, to answer one question extremely well: *"Given this text so far, what token is likely to come next?"* Everything else (chatting, summarising, writing SQL) is built by asking that question repeatedly.

**How it works**

`[EXPLANATION]` At each step the model outputs a probability for every token in its vocabulary. A decoding rule (Lesson 1.6) picks one token. That token is appended to the input, and the model runs again. "Autoregressive" means exactly this: each new output becomes part of the next input.

```text
# Pseudocode: autoregressive generation (EXPLANATION, simplified)
tokens = tokenize(prompt)
while True:
    probs = model(tokens)              # probability for every vocabulary token
    next_tok = decode(probs)           # greedy, beam or sampling (Lesson 1.6)
    if next_tok == END_OF_TURN or len(output) == max_tokens or hits_stop_sequence():
        break
    tokens.append(next_tok)            # the output becomes part of the next input
    output.append(next_tok)
return detokenize(output)
```

**Worked example** `[ILLUSTRATIVE]`

Prompt: "Customers can reset their net-banking ___"

| Candidate next token | Probability |
|---|---|
| " password" | 0.62 |
| " PIN" | 0.21 |
| " login" | 0.09 |
| (all others) | 0.08 |

With greedy decoding the model writes " password", then predicts again from "Customers can reset their net-banking password", and so on until it stops.

**Key terms**

| Term | Meaning |
|---|---|
| Large language model (LLM) | A transformer-based model with a very large number of parameters, pre-trained to predict the next token |
| Next-token prediction | The training and generation task: predict the probability of the next token from the previous ones |
| Autoregressive | Each generated token is fed back as input for the next step |
| Pre-training | The first, large-scale training stage on unlabeled text |
| Corpus | The body of text used for training |

**Common mistakes**
- Thinking the model "looks up" a stored answer. `[FACT · SRC-060]` It generates token by token. Nothing in the generation loop retrieves a stored response. (Retrieval is added deliberately in RAG, module M10.)
- Thinking it generates the whole answer at once. It does not. That is why streaming (Lesson 1.8) is possible.
- Thinking pre-training alone makes a helpful assistant. `[FACT · SRC-107]` Pre-trained models are not inherently good at following instructions. Further training stages are needed (see the optional box after Lesson 1.3).

**Exam takeaways**
- "Autoregressive" means each generated token is fed back as input, one token at a time.
- Pre-training = next-token prediction on a large unlabeled corpus.
- A question that describes "retrieving a stored answer" or "searching the internet for each word" is describing something an LLM does not do by itself.

---

### Lesson 1.2 · S2.A.1.04 · Parameters (model size): parameter counts such as 7B and 70B and what they imply · `EXPLICIT` · P1 · max L3

**Learning objectives**
- Explain what a model "parameter" is.
- Explain what "7B" or "70B" means.
- Estimate the memory needed to load a model's weights, without a calculator.

**Concept**

`[EXPLANATION]` A parameter is a number inside the network that is learned during training: a weight or a bias. "7B" means about 7 billion such numbers. The syllabus says "parameters" without qualification, and it has **two meanings** in LLM work:

| Meaning | Example | Set by | Lesson |
|---|---|---|---|
| Model parameters (size) | "a 70B model" | Training | This lesson |
| Generation parameters (settings) | temperature, top-p, max tokens | You, at request time | Lesson 1.7 |

Read every exam question carefully to see which one it means.

`[FACT · SRC-093]` The Llama 2 family was released in sizes from 7 billion to 70 billion parameters. `[FACT · SRC-060]` GPT-3 has 175 billion parameters.

**What size implies**

`[EXPLANATION]` More parameters give the model more **capacity**: more learned numbers with which to represent the patterns in its training data. A model's knowledge is not kept as a list of stored facts. It is spread across all the weights at once, and no single parameter holds a single fact. With more capacity, a model can learn and reliably reproduce more patterns, including rarer facts, so larger models tend to be more capable on hard tasks. Larger models also need more memory and compute, so they cost more and respond more slowly. Size is not the only factor: training data and training method matter too.

`[FACT · SRC-094]` In the InstructGPT study, outputs from a 1.3B-parameter model trained to follow instructions were preferred by human evaluators over outputs from the 175B GPT-3, despite having about 100 times fewer parameters. So "bigger is always better" is false.

**Worked example: memory to load the weights** `[FACT · SRC-117]` Loading X billion parameters needs roughly 4 × X GB in float32 precision and roughly 2 × X GB in bfloat16 or float16.

| Model | float16 / bfloat16 (2 bytes per parameter) | float32 (4 bytes per parameter) |
|---|---|---|
| 7B | 7 × 2 = **14 GB** | 7 × 4 = 28 GB |
| 70B | 70 × 2 = **140 GB** | 70 × 4 = 280 GB |

`[DERIVED]` These are weights only. Running the model needs extra memory for the input and intermediate values. The rule is easy without a calculator: billions of parameters × bytes per parameter = GB.

**Common mistakes**
- Confusing model parameters with generation parameters.
- Assuming parameter count equals the number of words the model knows. Vocabulary size is a separate, much smaller number.
- Assuming a bigger model is always the right choice. It may be too slow, too costly, or impossible to host on-premises (Unit 4).

**Exam takeaways**
- "7B" = about 7 billion learned weights.
- Memory (GB) ≈ billions of parameters × bytes per parameter (2 for 16-bit, 4 for 32-bit).
- Larger means more capability potential, more memory, more cost and more latency.

---

### Lesson 1.3 · S2.A.1.08 · Knowledge cut-off and training-data recency · `IMPLIED` · P2 · max L2

**Learning objectives**
- Define knowledge cut-off.
- Explain why a model can give out-of-date answers, and what fixes this.

**Concept**

`[EXPLANATION]` A model learns only from the data it was trained on. The **training-data cut-off** is the date after which no data was included. The model has no built-in knowledge of anything that happened later.

`[FACT · SRC-104]` `[VERSIONED as of 2026-12-05]` Model providers publish this date. For example, Anthropic's models overview lists a "reliable knowledge cutoff" and a "training data cutoff" for each model (for its current models, both are given as June 2026).

`[EXPLANATION]` Two consequences follow:
1. Questions about events after the cut-off may get an outdated or invented answer.
2. A deployed model does not update itself. It stays frozen until a new version is trained.

**How to fix it.** Give the model current information in the prompt at request time. Retrieval-augmented generation (RAG) does this automatically. `[FACT · SRC-059]` RAG combines a model's parametric memory with a non-parametric memory (a retrievable document index), which makes it possible to update the model's knowledge without retraining.

**Worked example** `[ILLUSTRATIVE]` A bank's assistant runs a model whose training data ends before a new circular was issued. A branch officer asks about the new limits. The model may answer with the old limits, confidently. The fix is not "ask it more politely". The fix is to retrieve the new circular and put it in the context (module M10, knowledge freshness).

**Exam takeaways**
- The knowledge cut-off is fixed at training time. The model does not learn from your conversations.
- Current facts come from the context (for example via RAG), not from the weights.

> **Optional · Manager syllabus · S2.A.1.09 · Instruction tuning and RLHF** · `MANAGER_ADJACENT` · P4 · recognition only (max L2)
>
> This topic is named only in the Manager syllabus of the same notification. It is **not required for DM readiness**, carries no DM practice questions, and is excluded from the readiness score. It is included only because it explains Lesson 1.1's warning that pre-trained models do not follow instructions well.
>
> `[FACT · SRC-094]` InstructGPT was produced in two steps: supervised fine-tuning on demonstrations written by human labelers, then reinforcement learning from human feedback (RLHF), in which humans rank model outputs and the model is trained toward preferred outputs.
> `[FACT · SRC-107]` RLHF is a method for training a pre-trained model to behave in ways consistent with human preferences.
> Recognition-level takeaway: instruction tuning teaches a model to follow instructions; RLHF uses human preference rankings to shape its behaviour.

---

### Lesson 1.4 · S2.A.1.02 · Prompts: system, user and assistant roles; prompt templates · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Define a prompt.
- Distinguish the system (or developer), user and assistant roles, and know that providers name and place the instruction level differently.
- Explain what a prompt template is.

**Concept**

`[EXPLANATION]` A **prompt** is all the input text you give the model for one request. Chat-style APIs split it into **messages**, each with a **role**:

| Role | Who writes it | Purpose | Example `[ILLUSTRATIVE]` |
|---|---|---|---|
| System / developer level | The application developer | Sets the goal, role, rules and tone for the whole conversation | "You are a helpful assistant for retail banking FAQs. Answer only from the provided policy text." |
| User | The end user (or the application on their behalf) | The question or task | "What is the minimum balance for a basic savings account?" |
| Assistant | The model (earlier replies) | Prior model turns, sent back so the model sees the conversation history | "According to the policy, …" |

`[EXPLANATION]` "System prompt" is the general concept: standing instructions from the developer that apply to the whole conversation and rank above the end user's messages. **There is no single universal field for it.** Each provider names and places it differently:

| Provider (API) | Where the developer-level instructions go | Source |
|---|---|---|
| Anthropic (Messages API) | A separate top-level `system` parameter, outside the `messages` list. `messages` carries alternating `user` and `assistant` turns | `[FACT · SRC-101]` |
| OpenAI (text generation guide) | Messages with the `developer` role, described as instructions from the application developer that are prioritised ahead of user messages; the guide also describes an `instructions` parameter for the same purpose | `[FACT · SRC-121]` |
| Google Gemini (via Firebase AI Logic) | A `systemInstruction`, described as a "preamble" applied before any end-user instructions (persona, format, rules) | `[FACT · SRC-122]` |

`[VERSIONED as of 2026-12-05]` These names change over time and between API versions. Learn the concept, not one vendor's field name.

`[FACT · SRC-101]` In the Anthropic Messages API, the system prompt is described as a way of giving the model context and instructions such as a particular goal or role, and the model generates the next assistant turn.

`[FACT · SRC-105]` Setting a role in the system prompt focuses the model's behaviour and tone for the use case.

`[EXPLANATION]` **The model has no memory between API calls.** To continue a conversation, the application re-sends the earlier user and assistant turns every time. That is why long chats use up the context window (Lesson 1.5).

**Prompt templates**

`[EXPLANATION]` A prompt template is a fixed prompt with placeholders that the application fills in at run time. It keeps prompts consistent across thousands of requests.

```text
SYSTEM: You are an assistant for {bank_name} branch staff. Answer only from the context.
        If the context does not contain the answer, say "Not found in the provided documents."
USER:   Context:
        <context>{retrieved_text}</context>
        Question: {staff_question}
```

**Common mistakes**
- Thinking the system prompt is a security boundary that users can never override. It strongly guides behaviour, but it is not a guarantee (prompt injection is covered in module M19, S4.A.4).
- Thinking the model remembers yesterday's chat. It only sees what is sent in this request.

**Exam takeaways**
- System / developer level = the developer's standing instructions and role (field name depends on the provider). User = the request. Assistant = the model's previous replies.
- Conversation "memory" in a plain chat API is just re-sent history.
- Template = reusable prompt with variables.

---

### Lesson 1.5 · S2.A.1.03 · Context window: token limits, truncation, input + output tokens, long-context cost and latency trade-offs · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Define the context window.
- Check whether a request fits, counting input and output tokens.
- Explain what happens when a request does not fit.
- Analyse the trade-offs of putting more text into the context.

**Concept**

`[FACT · SRC-100]` The context window is all the text a language model can reference when generating a response, **including the response itself**. It is different from the training corpus. It acts as the model's "working memory".

`[FACT · SRC-100]` More context is not automatically better. As token count grows, accuracy and recall degrade, which the source calls "context rot". Curating what goes into the context matters as much as how much space is available.

`[FACT · SRC-097]` In the "Lost in the Middle" study, models used information best when it was at the beginning or end of a long input, and performance dropped when the relevant information was in the middle, including for models designed for long contexts.

**The fit rule** `[EXPLANATION, consistent with SRC-100]`

```text
system prompt + conversation history + documents + user question   (input tokens)
                         + maximum output tokens requested           (output tokens)
                         ≤ context window
```

**Worked example** `[ILLUSTRATIVE numbers]`

A model has an 8,000-token context window. A request contains:

| Part | Tokens |
|---|---|
| System prompt | 600 |
| Conversation history | 3,400 |
| Retrieved policy text | 2,500 |
| User question | 100 |
| **Input total** | **6,600** |
| Max output tokens requested | 2,000 |
| **Input + output** | **8,600 > 8,000** |

It does not fit. Options: (a) cut the output budget to 1,400 or less; (b) summarise or drop old history; (c) retrieve fewer, more relevant chunks. Option (c) usually improves answers too, because of the degradation effects above.

**What happens when a request does not fit.** `[FACT · SRC-100]` `[VERSIONED as of 2026-12-05]` Behaviour depends on the provider and model version. In Anthropic's current API, a request whose input fits is accepted, and if generation then reaches the window limit it stops with a specific stop reason; earlier models returned a validation error instead. `[EXPLANATION]` Applications commonly truncate (drop the oldest messages) or summarise history to stay inside the limit. Truncation is silent data loss: the model cannot use what was cut.

**Long-context trade-offs** `[EXPLANATION]`

| More context gives | More context costs |
|---|---|
| The model can see more documents and history | More input tokens, so higher cost (most APIs bill per token) |
| Fewer retrieval misses | Higher latency: more input to process before the first output token |
| | Possible quality loss: context rot, "lost in the middle" (SRC-100, SRC-097) |

**Common mistakes**
- Forgetting that output tokens count too.
- Equating tokens with words. `[FACT · SRC-107]` The characters per token depend on the model and the language.
- Assuming the largest window is always best. It costs more, is slower, and can reduce accuracy.

**Exam takeaways**
- Context window = input + output tokens, measured in tokens.
- Overflow → error or truncation, depending on the system.
- Bigger context → more cost and latency, and not automatically better answers.

---

### Lesson 1.6 · S2.A.1.06 · Decoding strategies: greedy, beam search, sampling · `IMPLIED` · P2 · max L3

**Learning objectives**
- Describe greedy decoding, beam search and sampling.
- Explain why greedy decoding can miss the best overall sentence.
- Match each strategy to the kind of task it suits.

**Concept**

`[EXPLANATION]` The model gives probabilities. A **decoding strategy** is the rule that turns them into an actual token.

`[FACT · SRC-088]` Greedy search selects the most likely next token at each step. It is the default strategy in the Hugging Face Transformers library, and it tends to repeat itself on longer text. Beam search keeps track of several candidate sequences (beams) at each step and is suited to input-grounded tasks such as speech recognition; with one beam it is the same as greedy search. Multinomial sampling picks a token at random according to the probability distribution, which reduces repetition and gives more diverse output.

`[FACT · SRC-087]` Holtzman et al. found that decoding by maximising likelihood produces bland, repetitive text, and that the decoding strategy alone can change output quality greatly even with the same model. They proposed nucleus (top-p) sampling (Lesson 1.7).

**Worked example: greedy can miss the best sentence** `[ILLUSTRATIVE]`

```text
Step 1:  "Your"   0.5            "The"   0.4
Step 2:  after "Your": best next 0.4      after "The": best next 0.9
Sequence probability:  Your → 0.5 × 0.4 = 0.20      The → 0.4 × 0.9 = 0.36
```

Greedy takes "Your" at step 1 (0.5 > 0.4) and ends with 0.20. Beam search with 2 beams keeps both openings and finds "The …" with 0.36. `[DERIVED]` Multiply probabilities along the path; the arithmetic is no-calculator friendly.

| Strategy | How it picks | Deterministic? | Suits |
|---|---|---|---|
| Greedy | Highest-probability token every step | Yes, given the same probabilities | Short, factual, extraction answers |
| Beam search | Keeps the k best partial sequences | Yes | Input-grounded tasks such as translation or transcription |
| Sampling | Random draw weighted by probability | No | Creative or varied text |

**Exam takeaways**
- Greedy = locally best token each step; can miss the globally best sequence.
- Beam search = keep several candidates; width 1 = greedy.
- Sampling = random, weighted draw; source of non-determinism (Unit 3).

---

### Lesson 1.7 · S2.A.1.05 · Generation parameters: temperature, top-p, top-k, max tokens, stop sequences, frequency and presence penalties · `EXPLICIT` · P1 · max L3

**Learning objectives**
- State what each generation parameter controls.
- Predict how output changes when a parameter is raised or lowered.
- Apply top-k and top-p to a small probability table without a calculator.

**The parameters at a glance**

| Parameter | Controls | Raise it → | Source |
|---|---|---|---|
| Temperature | Randomness of token choice | More random, diverse output | SRC-087, SRC-092 (mechanism); SRC-107, SRC-112 (API use) |
| Top-k | Sample only from the k most likely tokens | More candidates allowed | SRC-087 (mechanism); SRC-113 |
| Top-p (nucleus) | Sample only from the smallest set whose cumulative probability reaches p | More candidates allowed | SRC-087 (mechanism); SRC-112, SRC-113 |
| Max tokens | Upper limit on generated tokens | Longer answers allowed (not forced) | SRC-101, SRC-112 |
| Stop sequences | Strings that end generation | (list, not a number) | SRC-101, SRC-112 |
| Frequency penalty (OpenAI convention) | Penalises tokens in proportion to how often they already appeared | Less verbatim repetition | SRC-112 |
| Presence penalty (OpenAI convention) | Penalises any token that has already appeared at all | More new topics | SRC-112 |

**Temperature**

`[FACT · SRC-107]` Temperature controls the randomness of the model's predictions. Higher temperatures give more creative and diverse output. Lower temperatures give more conservative and deterministic output that sticks to the most probable phrasing.

`[FACT · SRC-112]` In the OpenAI Chat Completions API, temperature ranges from 0 to 2; higher values such as 0.8 make output more random, and the provider recommends altering temperature or top_p, not both.

`[FACT · SRC-087 §3.3]` How it works: the logits are divided by the temperature t before the softmax (Bridge 0.4). Setting t between 0 and 1 skews the distribution towards high-probability tokens. `[FACT · SRC-092 Eq. 1]` The same formula, qᵢ = exp(zᵢ/T) / Σⱼ exp(zⱼ/T), is used in knowledge distillation, where a higher T produces a softer probability distribution.

`[EXPLANATION]` In plain words: dividing by a small number stretches the gaps, so the top token dominates. Dividing by a large number shrinks the gaps, so probabilities even out.

`[ILLUSTRATIVE]` `[DERIVED]` Three candidate tokens with logits 2, 1 and 0:

| Temperature | P(token A) | P(token B) | P(token C) | Effect |
|---|---|---|---|---|
| 0.5 | 0.87 | 0.12 | 0.02 | Sharper: A almost always chosen |
| 1.0 | 0.67 | 0.24 | 0.09 | The model's own distribution |
| 2.0 | 0.51 | 0.31 | 0.19 | Flatter: more variety |

You will not need to compute softmax in the exam. You only need the direction: **lower temperature → sharper distribution → more predictable; higher → flatter → more varied.**

**Top-k and top-p, worked without a calculator** `[ILLUSTRATIVE]`

Next-token probabilities: A 0.50, B 0.20, C 0.15, D 0.10, E 0.05.

- **Top-k = 2:** keep the 2 most likely tokens {A, B}. Renormalise so they sum to 1: A 0.50/0.70 ≈ 0.71, B ≈ 0.29. Then sample.
- **Top-p = 0.8:** add probabilities from the top until the total reaches 0.8. A 0.50 → +B 0.70 (not yet) → +C 0.85 (reached). Keep {A, B, C}.
- **Top-p = 0.5:** A alone reaches 0.50, so only A is kept, and the output is effectively greedy.

`[FACT · SRC-087 §3.1–3.2]` Top-k sampling keeps the k most probable tokens and samples from them after rescaling. Nucleus (top-p) sampling keeps the smallest set of tokens whose cumulative probability is at least p, and rescales those probabilities by the kept total before sampling. `[FACT · SRC-113]` Top-k = 1 is greedy decoding. `[FACT · SRC-112]` In the OpenAI API, a top_p of 0.1 means only the tokens in the top 10% probability mass are considered.

`[EXPLANATION]` Why top-p is "adaptive": when the model is confident, a few tokens reach p, so the set is small; when it is unsure, more tokens are needed, so the set is larger. Top-k always keeps exactly k.

**Max tokens and stop sequences**

`[FACT · SRC-101]` `max_tokens` is the maximum number of tokens to generate before stopping, and the model may stop before reaching it. `stop_sequences` are custom strings that make the model stop when generated. `[FACT · SRC-112]` In the OpenAI API, up to 4 stop sequences may be given, and the returned text does not contain the stop sequence.

**Frequency and presence penalties (OpenAI API convention)**

`[VERSIONED as of 2026-12-05]` The two parameter names `frequency_penalty` and `presence_penalty` and the definitions below come from the OpenAI Chat Completions API reference. Other providers may not offer them, may use other names (for example a "repetition penalty"), or may define them differently (SRC-113 lists both these and a repetition penalty). An exam question about them should name the provider; if it does not, answer with this convention.

`[FACT · SRC-112]` Both range from −2.0 to 2.0 in the OpenAI API. Positive frequency penalty penalises new tokens based on their existing frequency in the text so far, reducing verbatim repetition. Positive presence penalty penalises new tokens based on whether they have appeared at all, increasing the chance of new topics.

`[EXPLANATION]` Memory hook: **frequency = how many times; presence = whether at all.**

**Versioned caution** `[VERSIONED as of 2026-12-05]` Parameter names, ranges and support differ between providers and models. `[FACT · SRC-061]` Google's prompt-design page notes that its newest Gemini models ignore a custom temperature setting. `[FACT · SRC-112]` The OpenAI reference marks some parameters as unsupported on certain models. Learn the concepts; do not memorise one vendor's numbers as universal.

**Common mistakes**
- Thinking temperature 0 guarantees identical output every time. It makes output much more deterministic, but providers do not guarantee bit-for-bit repeatability (Unit 3, Lesson 3.3).
- Thinking max tokens forces a long answer. It is a ceiling only.
- Thinking a higher temperature makes the model more accurate or "smarter". It changes randomness, not knowledge.
- Mixing up frequency and presence penalties.

**Exam takeaways**
- Low temperature / low top-p / small top-k → focused, predictable. High → diverse, creative.
- Top-k keeps a fixed number of tokens; top-p keeps a variable number set by cumulative probability.
- Max tokens = ceiling; stop sequence = custom end marker.
- In the OpenAI convention, frequency penalty scales with count; presence penalty applies once a token has appeared.

---

### Lesson 1.8 · S2.A.1.07 · Model responses: completion structure, finish/stop reasons, streaming, token usage, latency · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Identify the parts of an API response.
- Interpret common stop reasons and what to do about each.
- Explain streaming and why it improves perceived speed.

**Concept: what comes back** `[ILLUSTRATIVE, field names from SRC-101 and SRC-102]`

```json
{
  "role": "assistant",
  "content": [{"type": "text", "text": "The minimum balance for a basic savings account is ..."}],
  "stop_reason": "end_turn",
  "usage": {"input_tokens": 2095, "output_tokens": 503}
}
```

| Part | What it tells you |
|---|---|
| Content | The generated text (or a tool request, in agent systems) |
| Stop / finish reason | Why generation ended |
| Usage | Input and output token counts, which drive billing |

**Stop reasons** `[FACT · SRC-102]` `[VERSIONED as of 2026-12-05]` The Anthropic API documents these values, among others:

| Value | Meaning | What to do |
|---|---|---|
| `end_turn` | The model finished its response naturally | Use the response |
| `max_tokens` | The response reached your max tokens limit | Raise max tokens or continue; the answer may be cut off |
| `stop_sequence` | The model produced one of your stop sequences | Check which one fired |
| `tool_use` | The model is requesting a tool call | Run the tool and return the result (module M11) |
| `refusal` | The model declined to respond | Handle as a refusal |

`[FACT · SRC-112]` OpenAI's Chat Completions API calls this field `finish_reason` (its examples show the value `"stop"`) and reports usage as `prompt_tokens`, `completion_tokens` and `total_tokens`. `[EXPLANATION]` The names differ by provider; the idea is the same.

**Streaming**

`[FACT · SRC-103]` With streaming, the response is sent incrementally using server-sent events (SSE), instead of waiting for the full message.

`[FACT · SRC-106]` Time to first token (TTFT) is the time from sending the prompt to the first generated token. It matters most when streaming, for a responsive user experience.

`[EXPLANATION]` Streaming does not make the model finish sooner. It lets the user start reading as soon as the first tokens arrive, so the wait *feels* shorter. Total generation time is roughly TTFT plus (output tokens ÷ output speed). `[ILLUSTRATIVE]` TTFT 0.8 s, 400 output tokens at 50 tokens per second → 0.8 + 8 = about 8.8 s total; with streaming, the user sees text after 0.8 s.

**Common mistakes**
- Treating a `max_tokens` stop as a complete answer. It may be cut off mid-sentence, or produce invalid JSON.
- Thinking streaming reduces total cost or total tokens. It changes delivery, not the amount generated.

**Exam takeaways**
- Response = content + stop reason + usage.
- A "max tokens" stop reason means truncated output.
- Streaming (SSE) improves perceived latency (TTFT), not total generation work.

---

### Unit 1 comparisons

| Commonly confused pair | Difference |
|---|---|
| Model parameters vs generation parameters | Learned weights (size, fixed after training) vs request-time settings (temperature, top-p, max tokens) |
| Context window vs training data | Working memory for one request vs the corpus learned from during training (SRC-100) |
| Knowledge cut-off vs context window | When the model's training data ends vs how much text it can read in one request |
| Top-k vs top-p | Fixed count of candidates vs variable set reaching a cumulative probability |
| Frequency vs presence penalty | Scales with how often a token appeared vs applies once it appeared at all (SRC-112) |
| Greedy vs beam search | One best token per step vs several best partial sequences kept |
| Latency vs TTFT | Total time to the full response vs time to the first token (SRC-106) |
| `end_turn` vs `max_tokens` stop | Finished naturally vs cut off by your limit (SRC-102) |

### Unit 1 misconceptions checklist

| Misconception | Correction |
|---|---|
| "The LLM retrieves stored answers." | It generates token by token from learned probabilities. |
| "The model remembers earlier conversations." | Only what is re-sent in the current request is visible. |
| "Temperature 0 always gives identical output." | Much more deterministic, not guaranteed identical (Lesson 3.3). |
| "Context window counts only my input." | Input and output both count (SRC-100). |
| "A bigger context window always gives better answers." | Accuracy can degrade with more tokens (SRC-100, SRC-097). |
| "Bigger model = always better." | A small instruction-tuned model was preferred over a much larger base model in one study (SRC-094); cost and latency rise with size. |

### Banking applications `[ILLUSTRATIVE]`

| Scenario | Unit 1 concept | Sensible choice |
|---|---|---|
| FAQ chatbot answering product questions | Temperature, context window | Low temperature for consistent factual answers; keep only relevant policy text in context |
| Drafting varied marketing taglines for a deposit scheme | Temperature, top-p | Higher temperature or top-p for variety; human review before use |
| Summarising a long loan file | Context window, cost | Check input + output fits; trim irrelevant pages to cut cost and latency |
| Extracting fields from a KYC form into JSON | Max tokens, stop reason | Set enough max tokens; treat a `max_tokens` stop as a failed extraction |
| Branch staff assistant with live chat | Streaming, TTFT | Stream responses so staff see text quickly |

### Unit 1 revision summary

- An LLM is a transformer pre-trained on a large corpus to **predict the next token**. It generates **autoregressively**, one token at a time.
- **Model parameters** = learned weights (7B, 70B). Memory ≈ billions × bytes per parameter (2 for 16-bit).
- **Knowledge cut-off** = end of training data. Fresh facts must come through the context (RAG).
- **Prompt roles:** system (developer rules and role), user (request), assistant (previous replies). History is re-sent each call.
- **Context window** = input + output tokens. Overflow → error or truncation. More context → more cost and latency, and not always better quality.
- **Decoding:** greedy (top token), beam (several candidates), sampling (random, weighted).
- **Generation parameters:** temperature, top-k, top-p control randomness; max tokens is a ceiling; stop sequences end output; frequency (count) and presence (at all) penalties reduce repetition.
- **Response** = content + stop reason + token usage. **Streaming** (SSE) cuts perceived wait (TTFT).

---
## Unit 2. Prompt-engineering basics: zero-shot, few-shot and structured output (S2.A.2)

**Official bullet (verbatim, SRC-001):** "Prompt-engineering basics: zero-shot, few-shot and structured output"

### Unit learning objectives

1. Build a prompt from its components and separate them clearly with delimiters.
2. Use the system prompt to set a role.
3. Choose between zero-shot and few-shot prompting, and select and order examples sensibly.
4. Get reliable machine-readable output (JSON, schema-constrained output) and validate it.
5. Manage prompts as versioned templates.

### The big picture

```mermaid
flowchart TD
    T[Task] --> Q{Is the task clear from instructions alone?}
    Q -- yes --> Z[Zero-shot: instruction + input]
    Q -- no, format or labels are subtle --> F[Few-shot: add 2-5 worked examples]
    Z --> O{Does a program consume the output?}
    F --> O
    O -- no --> H[Free text for a human]
    O -- yes --> S[Structured output: JSON / JSON Schema]
    S --> V[Validate against the schema]
    V -- fails --> R[Retry or route to a human]
    V -- passes --> U[Use in the application]
```

`[EXPLANATION]` "Prompt engineering" is designing the input so the model produces the output you need, reliably. No model weights change. It is the cheapest and fastest lever you have.

---

### Lesson 2.1 · S2.A.2.04 · Prompt components: instruction, context, input data, output format; delimiters · `IMPLIED` · P2 · max L2

**Learning objectives**
- Name the four components of a well-formed prompt.
- Explain why delimiters help.

**Concept** `[EXPLANATION]`

| Component | Question it answers | Example `[ILLUSTRATIVE]` |
|---|---|---|
| Instruction | What should the model do? | "Classify the complaint into one category." |
| Context | What background does it need? | "Categories: ATM, Card, Loan, Net-banking, Other." |
| Input data | What should it work on? | The complaint text |
| Output format | What shape should the answer take? | "Reply with the category name only." |

**Delimiters.** `[FACT · SRC-105]` Wrapping each type of content in its own tag (for example `<instructions>`, `<context>`, `<input>`) helps the model parse a prompt that mixes instructions, context, examples and variable inputs, and reduces misinterpretation.

`[EXPLANATION]` Delimiters (XML-style tags, triple quotes, `###` headings) mark where the customer's text starts and ends. This also helps the model not to confuse the customer's words with your instructions (useful background for prompt-injection defences in M19, but delimiters alone are not a security control).

```text
<instructions>Classify the complaint into exactly one category from the list.</instructions>
<categories>ATM, Card, Loan, Net-banking, Other</categories>
<complaint>My debit card was charged twice at the petrol pump.</complaint>
Reply with the category name only.
```

**Exam takeaways**
- Components: instruction, context, input data, output format.
- Delimiters separate parts and reduce misinterpretation.

---

### Lesson 2.2 · S2.A.2.05 · Role prompting and system prompts · `IMPLIED` · P2 · max L2

**Learning objectives**
- Explain role prompting.
- Explain where the role is usually set.

**Concept**

`[FACT · SRC-105]` Setting a role in the system prompt focuses the model's behaviour and tone for the use case; even a single sentence makes a difference. `[FACT · SRC-101]` The system prompt provides context and instructions such as a particular goal or role.

`[ILLUSTRATIVE]`
- Without a role: "Explain this loan clause."
- With a role: System: "You are a credit officer explaining loan terms to first-time borrowers in plain language. Avoid jargon." User: "Explain this loan clause."

`[EXPLANATION]` The role does not give the model new knowledge. It changes focus, vocabulary, tone and what the model treats as important.

**Common mistake.** "Assigning an expert role makes the answers factually correct." It changes style and focus, not the model's knowledge. Facts still need grounding (Unit 3).

**Exam takeaways**
- Role prompting = telling the model who it is acting as; usually in the system prompt.
- It shapes tone and focus; it does not add knowledge.

---

### Lesson 2.3 · S2.A.2.01 · Zero-shot prompting · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Define zero-shot prompting.
- Recognise when it is enough.

**Concept**

`[FACT · SRC-060]` In the GPT-3 paper's terms, zero-shot means the model is given only a natural-language description of the task, with no demonstrations. `[FACT · SRC-061]` Google's prompt-design guidance likewise distinguishes zero-shot prompts (no examples) from few-shot prompts (with examples).

`[ILLUSTRATIVE]`

```text
Classify the sentiment of this customer review as Positive, Negative or Neutral.
Review: "The new UPI limit change is confusing and nobody at the branch could explain it."
Sentiment:
```

`[EXPLANATION]` Zero-shot works well for common tasks the model already handles (summarise, translate, simple classification). Use it first: it is shorter, cheaper and easier to maintain. Move to few-shot when output format or labels are inconsistent.

**Exam takeaways**
- Zero-shot = instruction only, no examples, no weight change.

---

### Lesson 2.4 · S2.A.2.02 · Few-shot prompting and in-context learning; selecting and ordering examples · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Define few-shot prompting and in-context learning.
- Explain why it works without changing weights.
- Choose and order examples, and diagnose problems caused by poor examples.

**Concept**

`[FACT · SRC-060]` In few-shot learning, the model is given a few demonstrations of the task in the prompt at inference time, with **no gradient updates or fine-tuning**. The GPT-3 paper showed that large models can perform tasks this way ("in-context learning").

`[EXPLANATION]` The examples act as a pattern for the model to continue. The model infers the task, the labels and the output format from them.

`[ILLUSTRATIVE]`

```text
Classify each complaint into: ATM, Card, Loan, Net-banking, Other.

Complaint: "Cash was not dispensed but my account was debited."   -> ATM
Complaint: "My EMI was deducted twice this month."                -> Loan
Complaint: "OTP is not arriving when I log in."                   -> Net-banking

Complaint: "My credit card shows a transaction I did not make."   ->
```

**Selecting examples**

`[FACT · SRC-105]` Examples are one of the most reliable ways to steer output format, tone and structure. They should be **relevant** (mirror the real use case), **diverse** (cover edge cases and vary enough that the model does not pick up unintended patterns) and **structured** (clearly marked). The source suggests 3 to 5 examples.

**Ordering examples**

`[FACT · SRC-095]` Lu et al. showed that the **order** of the same few-shot examples can swing performance from near state-of-the-art to near random guessing, and that a good order for one model does not transfer to another.

`[EXPLANATION]` Practical consequences:
- Do not put all examples of one label together, or at the end. The model may over-predict that label.
- Keep examples balanced across labels.
- Test the prompt on a held-out set (Lesson 3.6). A change in example order is a prompt change and needs re-testing.

**Diagnosis example (L4)** `[ILLUSTRATIVE]` A few-shot classifier labels almost every complaint "Card". The five examples were: four Card complaints followed by one Loan complaint. Most likely cause: unbalanced examples (and Card-heavy ordering). Fix: balance the labels, mix the order, add edge cases, and re-test.

**Few-shot vs fine-tuning** `[EXPLANATION, consistent with SRC-060]`

| | Few-shot prompting | Fine-tuning |
|---|---|---|
| Changes model weights? | No | Yes |
| Data needed | A handful of examples in the prompt | A training dataset |
| Cost to change | Edit the prompt | Retrain |
| Per-request cost | More input tokens every call | Shorter prompts possible |

**Common mistakes**
- "Few-shot prompting trains the model." It does not; weights are unchanged.
- "More examples are always better." They use context tokens and cost, and badly chosen examples can bias outputs.

**Exam takeaways**
- Few-shot = examples in the prompt; in-context learning; no weight updates (SRC-060).
- Example choice and order matter (SRC-095, SRC-105).
- Biased outputs → check example balance and order.

---

### Lesson 2.5 · S2.A.2.03 · Structured output: JSON output, JSON Schema-constrained output, output parsers, validation and retry · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Explain why applications need structured output.
- Distinguish "valid JSON" from "JSON that matches a schema".
- Describe the validate-and-retry pattern.

**Concept**

`[EXPLANATION]` When a program consumes the model's answer (to fill a database, call an API or route a ticket), free text is fragile. Structured output asks for a fixed machine-readable format, usually JSON.

`[FACT · SRC-114]` JSON Schema is a declarative language for defining the structure and constraints of JSON data. Validating a JSON document against a schema needs a JSON Schema validator.

**Three levels of reliability** `[EXPLANATION, consistent with SRC-110 and SRC-111]`

| Level | How | Guarantee |
|---|---|---|
| 1. Ask in the prompt | "Reply in JSON with keys name, pan, amount" | None. The model usually complies, but can add text or miss keys. |
| 2. JSON mode | Provider setting that forces syntactically valid JSON | Valid JSON, but **not** necessarily your fields and types. `[FACT · SRC-111]` OpenAI states that JSON mode and Structured Outputs both produce valid JSON, but only Structured Outputs ensure schema adherence. |
| 3. Schema-constrained output | Provider enforces your JSON Schema during generation | `[FACT · SRC-110]` Anthropic's structured outputs use constrained decoding to guarantee schema-compliant responses with required fields and field types. |

`[FACT · SRC-111]` Even with schema adherence, the application must still handle refusals, incomplete responses (for example a max-tokens cut-off) and business rules that a schema cannot express.

**Worked example: KYC field extraction** `[ILLUSTRATIVE]`

```json
{
  "type": "object",
  "properties": {
    "customer_name": {"type": "string"},
    "pan":           {"type": "string", "pattern": "^[A-Z]{5}[0-9]{4}[A-Z]$"},
    "annual_income": {"type": "number", "minimum": 0}
  },
  "required": ["customer_name", "pan", "annual_income"],
  "additionalProperties": false
}
```

`[EXPLANATION]` **Reading the code without Python.** You do not need Python for this module (it is taught in M02). Read the snippet as a recipe: (1) ask the model for JSON, up to three times; (2) check that the reply is valid JSON; (3) check that it matches the schema; (4) if both checks pass, use the data; (5) if a check fails, tell the model what was wrong and try again; (6) after three failures, send the case to a person. The comments on the right say the same thing line by line.

```python
# Validate-and-retry pattern (EXPLANATION; uses the open-source jsonschema validator)
import json, jsonschema

def extract(document, schema, call_model, max_attempts=3):
    for attempt in range(max_attempts):
        raw = call_model(document)                  # model asked to return JSON only
        try:
            data = json.loads(raw)                  # 1. is it valid JSON?
            jsonschema.validate(data, schema)       # 2. does it match the schema?
            return data
        except (json.JSONDecodeError, jsonschema.ValidationError) as err:
            document += f"\nYour previous output was invalid: {err}. Return only valid JSON."
    return route_to_human(document)                 # 3. never silently accept bad data
```

`[EXPLANATION]` An **output parser** is the code that turns the model's text into a program object (step 1 and 2 above). Notice the last line: in a bank, data that still fails validation goes to a person, not into the system.

**Common mistakes**
- "Valid JSON means correct data." A perfectly valid JSON object can still contain a wrong PAN or an invented income. Schema validation checks shape, not truth.
- "JSON mode guarantees my fields." It guarantees valid JSON, not your schema (SRC-111).

**Exam takeaways**
- Structured output = machine-readable output (JSON) for programs.
- JSON mode → valid JSON. Schema-constrained output → valid JSON that matches your schema.
- Always validate; on failure retry or escalate; check business rules separately.

---

### Lesson 2.6 · S2.A.2.07 · Prompt templates and prompt versioning · `IMPLIED` · P2 · max L2

**Learning objectives**
- Explain why prompts are managed like code.
- Describe what prompt versioning records.

**Concept** `[EXPLANATION]`

A **prompt template** (Lesson 1.4) separates the fixed instructions from the variables. **Prompt versioning** treats each change to the template as a new version, with an ID, a date, an author, the reason for the change and its test results. The reasons:

1. **Prompts change behaviour.** `[FACT · SRC-095]` Even reordering the same examples can change accuracy sharply, so every edit can change results.
2. **Re-testing.** `[FACT · SRC-109]` Anthropic's evaluation guidance describes a cycle: develop test cases, engineer a prompt, test against the cases, refine, then test against held-out evaluations before shipping.
3. **Audit and rollback.** `[EXPLANATION]` In a regulated bank you need to know which prompt produced which answer on which date, and to roll back a bad change quickly.

`[ILLUSTRATIVE]` A prompt registry entry:

| Field | Value |
|---|---|
| prompt_id | complaint-classifier |
| version | v1.3 |
| model | (model name and version pinned) |
| change | Added two "Other" examples; balanced labels |
| eval result | 94% on 300-ticket golden set (v1.2: 89%) |
| approved by | (reviewer) |

**Exam takeaways**
- Template = fixed text + variables. Versioning = track every change, test it, be able to roll back.
- Pin the model version together with the prompt version: both change behaviour.

---

### Lesson 2.7 · S2.A.2.06 · Chain-of-thought prompting · `SUPPORTING` · P3 · max L2

> **Classification note.** The package classifies this as SUPPORTING: chain-of-thought is named explicitly only in the Manager syllabus, and is taught here only as background that helps with DM topics (reasoning limitations in Lesson 3.4). It is not promoted to core. It may appear in at most 5% of full-mock items under the package rules, and it carries one recognition-level practice question.

`[FACT · SRC-090]` Chain-of-thought prompting asks the model to produce intermediate reasoning steps before its final answer. Wei et al. elicited it by including a few worked examples that show step-by-step reasoning in the prompt, with no extra training, and reported gains on arithmetic, commonsense and symbolic reasoning tasks. They reported that the ability emerged in sufficiently large models.

`[ILLUSTRATIVE]`

```text
Q: A customer deposits ₹12,000 and withdraws ₹4,500, then deposits ₹2,000. What is the net change?
A: Start with +12,000. Withdrawal: 12,000 − 4,500 = 7,500. Deposit: 7,500 + 2,000 = 9,500. Net change: +₹9,500.
Q: <new question>
A:
```

`[EXPLANATION]` Caution: the written reasoning can still contain errors, so outputs in high-stakes uses still need verification (Lesson 3.2).

**Takeaway:** chain-of-thought = prompt for intermediate steps before the answer; recognition level only for DM.

---

### Unit 2 comparisons

| Pair | Difference |
|---|---|
| Zero-shot vs few-shot | No examples vs a few examples in the prompt; neither changes weights (SRC-060) |
| Few-shot vs fine-tuning | Examples in the prompt, no weight change vs training that changes weights |
| JSON mode vs schema-constrained output | Valid JSON only vs valid JSON matching your schema (SRC-111, SRC-110) |
| Schema validation vs fact checking | Checks shape and types vs checks truth |
| System prompt vs user prompt | Developer's standing role and rules vs the end user's request |
| Prompt template vs prompt version | Reusable text with variables vs a tracked, tested revision of that template |

### Unit 2 misconceptions checklist

| Misconception | Correction |
|---|---|
| "Few-shot examples train the model." | No gradient updates; examples only condition the current request (SRC-060). |
| "Example order doesn't matter." | It can swing results widely (SRC-095). |
| "JSON mode means my required fields are present." | Only schema-constrained output enforces fields (SRC-111). |
| "A valid schema output is correct." | Validation checks structure, not truth. |
| "An expert role adds expertise." | It changes focus and tone, not knowledge. |

### Banking applications `[ILLUSTRATIVE]`

| Scenario | Technique |
|---|---|
| Routing complaints to the right team | Few-shot classification with balanced, diverse examples; versioned prompt |
| Extracting KYC or ITR fields into a loan system | Schema-constrained JSON + validation + human review on failure |
| Explaining a product to customers in plain language | Role prompt in the system message |
| Standard summary of each branch audit report | Template with fixed sections and delimiters around the report text |

### Unit 2 revision summary

- A good prompt has **instruction, context, input data and output format**, separated by **delimiters**.
- **Role prompting** in the system prompt shapes tone and focus, not knowledge.
- **Zero-shot** = instructions only. **Few-shot** = a few examples in the prompt (in-context learning), no weight updates.
- Choose examples that are **relevant, diverse and structured**; balance and order matter.
- **Structured output:** JSON mode gives valid JSON; schema-constrained output also enforces fields and types. Always **validate, retry or escalate**, and check business rules separately.
- **Templates and versioning:** treat prompts like code: version, test against a golden set, pin the model version, roll back if needed.
- **Chain-of-thought** (supporting): ask for intermediate steps; verify the result anyway.

---
## Unit 3. Hallucination, non-determinism, limitations and model-evaluation fundamentals (S2.A.3)

**Official bullet (verbatim, SRC-001):** "Hallucination, non-determinism, limitations and model-evaluation fundamentals"

### Unit learning objectives

1. Define hallucination, distinguish its main types, and explain why it happens.
2. Choose suitable mitigations for a given hallucination problem.
3. Explain where non-determinism comes from and what it means for testing.
4. List the main limitations of LLMs and recognise them in a scenario.
5. Explain reference-based metrics (exact match, BLEU, ROUGE) and perplexity, and compute simple cases by hand.
6. Describe LLM-as-a-judge, human evaluation, golden datasets and benchmarks, and the cost, latency and throughput measures.

### The big picture

```mermaid
flowchart LR
    subgraph Risks
      H[Hallucination]
      N[Non-determinism]
      L[Other limitations: cut-off, context, reasoning, bias, prompt sensitivity, sycophancy]
    end
    subgraph Controls
      G[Grounding: RAG + citations]
      C[Lower temperature, constrained output]
      V[Verification and abstention]
    end
    subgraph Evaluation
      E1[Reference metrics: EM, BLEU, ROUGE]
      E2[Perplexity]
      E3[LLM-as-a-judge and human review]
      E4[Golden datasets and benchmarks]
      E5[Cost, latency, throughput]
    end
    Risks --> Controls --> Evaluation
```

---

### Lesson 3.1 · S2.A.3.01 · Hallucination: definition, types, causes · `EXPLICIT` · P1 · max L4 · banking context

**Learning objectives**
- Define hallucination.
- Distinguish intrinsic from extrinsic hallucination, and factuality from faithfulness errors.
- Explain the main causes.

**Definition**

`[FACT · SRC-108]` Language models sometimes generate text that is factually incorrect or inconsistent with the given context; this is called hallucination.

`[FACT · SRC-084]` Ji et al.'s survey defines hallucination in natural language generation as generated content that is nonsensical or unfaithful to the provided source content.

**Types** `[FACT · SRC-084 §2.1]`

| Type | Meaning | Example `[ILLUSTRATIVE]` |
|---|---|---|
| Intrinsic hallucination | Output **contradicts** the source | Source: "Processing fee 0.5%." Summary: "Processing fee 1%." |
| Extrinsic hallucination | Output **cannot be verified** from the source (neither supported nor contradicted) | Summary adds "The offer is valid till 31 March", which the source never mentions |

`[FACT · SRC-084 §2.1]` Extrinsic content is not always wrong: it may be correct information from outside the source. It is still flagged, because it cannot be checked against the source, and in tasks such as summarising a loan agreement any unsupported addition is a risk. `[FACT · SRC-084 §2.2]` In open-ended question answering, the "source" is world knowledge rather than a given document.

`[EXPLANATION]` A second, widely used way to slice the problem:

| Lens | Question | Example `[ILLUSTRATIVE]` |
|---|---|---|
| Factuality error | Is the output true about the world? | "The RBI was founded in 1990." (wrong in fact) |
| Faithfulness error | Does the output stay consistent with the provided source or instructions? | A summary that adds a claim not in the document, even if the claim happens to be true |

`[FACT · SRC-084 §2.3]` The survey describes faithfulness as staying consistent with and truthful to the provided source. It notes that papers disagree on what counts as the "fact": some take it to be world knowledge, others the source input. Depending on that choice, factuality and faithfulness may or may not be the same thing. The survey itself follows the world-knowledge reading for factuality.

`[EXPLANATION]` So taxonomies differ between papers and tools. Learn the ideas (contradicts the source; not supported by the source; untrue about the world), not one framework's labels as a universal standard. A summary can be faithful to a document that is itself out of date (faithful but not factual), or add a true outside fact the document never stated (factual but not faithful).

**Causes**

`[FACT · SRC-118]` Kalai et al. argue that models hallucinate partly because training and evaluation reward confident guessing over admitting uncertainty: when a model cannot reliably tell true from false, statistical pressure in pre-training produces plausible but wrong statements, and most benchmarks score a guess above an "I don't know".

`[EXPLANATION]` Further causes that follow from Unit 1:
- The model generates **plausible** continuations, not verified facts (Lesson 1.1).
- The answer is after the **knowledge cut-off** (Lesson 1.3).
- The needed information is **not in the context**, or is lost in a long context (Lesson 1.5).
- **Sampling** at higher temperature can pick lower-probability, wrong tokens (Lesson 1.7).

**Why it matters in banking** `[ILLUSTRATIVE]` An assistant invents an interest rate, a penalty clause or a non-existent RBI rule, and states it fluently. Fluency makes hallucinations dangerous: they sound right.

**Exam takeaways**
- Hallucination = fluent output that is false or not supported by the source.
- Intrinsic = contradicts the source. Extrinsic = cannot be verified from the source.
- Causes include training that rewards guessing, missing or outdated knowledge, missing context and sampling.

---

### Lesson 3.2 · S2.A.3.02 · Hallucination mitigation: grounding with RAG, citations, lower temperature, verification steps, constrained output, abstention · `IMPLIED` · P2 · max L4

**Learning objectives**
- Match each mitigation to the cause it addresses.
- Select the best mitigation for a scenario.

**Mitigations and what they address**

| Mitigation | What it addresses | Source |
|---|---|---|
| **Grounding with retrieval (RAG)** | Missing or outdated knowledge | `[FACT · SRC-059]` RAG adds retrieved documents (non-parametric memory) to generation, supports provenance, and lets knowledge be updated without retraining. Full detail in module M10. |
| **Restrict to provided documents** | Model filling gaps from general knowledge | `[FACT · SRC-108]` Explicitly instruct the model to use only the provided documents. |
| **Citations and direct quotes** | Unsupported claims | `[FACT · SRC-108]` Ask the model to extract word-for-word quotes first, and to cite a supporting quote for each claim; retract any claim without one. |
| **Abstention ("I don't know")** | Guessing | `[FACT · SRC-108]` Explicitly permitting the model to say it does not know can drastically reduce false information. `[FACT · SRC-118]` Evaluation that does not penalise abstention reduces the incentive to guess. |
| **Lower temperature** | Random low-probability tokens | `[EXPLANATION]` Reduces sampling randomness (Lesson 1.7). It does **not** add missing knowledge. |
| **Verification steps** | Errors that slip through | `[FACT · SRC-108]` Best-of-N comparison (inconsistent answers to the same prompt can signal hallucination) and iterative self-checking. |
| **Constrained (structured) output** | Free-form drift, invented fields | `[EXPLANATION]` Forces a fixed format and allowed values (Lesson 2.5). Shape only, not truth. |
| **Human review** | Residual risk in high-stakes outputs | `[FACT · SRC-108]` These techniques reduce hallucinations but do not eliminate them; critical information must still be validated. |

**Scenario analysis (L4)** `[ILLUSTRATIVE]`

A branch assistant answers questions about a gold-loan scheme. It gives last year's interest rate after a rate revision.

- Lower temperature? No. The model is confidently using old knowledge; randomness is not the problem.
- Few-shot examples? No. Format is not the problem.
- **Ground the answer in the current scheme document (RAG), require a citation, and allow "not found".** Yes: the cause is outdated knowledge, so the fix is fresh context.

**Exam takeaways**
- Match mitigation to cause: missing knowledge → grounding; guessing → abstention; randomness → lower temperature; unsupported claims → citations and verification.
- No technique eliminates hallucination; keep humans in the loop for high-stakes decisions.

---

### Lesson 3.3 · S2.A.3.03 · Non-determinism: sampling, temperature, seeds; reproducibility and testing implications · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Explain why the same prompt can give different outputs.
- Explain what seeds and temperature 0 do and do not guarantee.
- Design tests that cope with non-determinism.

**Concept**

`[EXPLANATION]` With sampling (Lesson 1.6), each token is a random draw. Run the same prompt twice and different draws give different wording, and sometimes different answers. That is **non-determinism**.

`[FACT · SRC-107]` Lower temperatures give more conservative and deterministic outputs.

`[FACT · SRC-112]` The OpenAI API offers a `seed` parameter: with the same seed and parameters, the system makes a best effort to return the same result, but **determinism is not guaranteed**; the `system_fingerprint` field helps detect backend changes. `[FACT · SRC-113]` Together AI's documentation likewise describes seeded determinism as best-effort, possibly not holding across model or backend updates.

`[EXPLANATION]` So, even at temperature 0 with a fixed seed, plan for occasional differences. Model version changes (Lesson 2.6: pin the version) are another source of change over time.

**Testing implications** `[EXPLANATION]`

| Traditional software test | LLM test |
|---|---|
| Same input → same output; assert exact equality | Same input → possibly different wording; exact equality is often the wrong check |
| One run is enough | Run several times and measure the pass rate |
| Expected output | Expected **properties**: correct category, required fields present, cites a source, no forbidden content |

`[FACT · SRC-109]` Evaluation guidance lists grading options: code-based checks (exact match, string match), human grading, and LLM-based grading with clear rubrics.

**Worked example** `[ILLUSTRATIVE]` A complaint classifier returns "Card" 9 times and "Other" once for the same ticket across 10 runs. A sensible test reports a 90% agreement rate per ticket, and checks that the label is always from the allowed list. A test that runs once and asserts exact text would be flaky.

**Exam takeaways**
- Non-determinism comes mainly from sampling; temperature, top-p and top-k control it.
- Seeds and temperature 0 improve repeatability; they do not guarantee it.
- Test LLMs with repeated runs, property checks and rubric-based grading, not single exact-match runs on free text.

---

### Lesson 3.4 · S2.A.3.04 · Limitations: knowledge cut-off, context limits, arithmetic and reasoning errors, bias, prompt sensitivity, sycophancy · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Name the main limitations and recognise each in a scenario.
- Choose a sensible control for each.

| Limitation | What it looks like | Evidence | Typical control |
|---|---|---|---|
| Knowledge cut-off | Outdated answers about recent changes | `[FACT · SRC-104]` providers publish training-data cut-off dates | Ground with current documents (RAG) |
| Context limits | Ignores part of a long document; truncation | `[FACT · SRC-100]` accuracy degrades as tokens grow; `[FACT · SRC-097]` "lost in the middle" | Retrieve less but more relevant text; put key facts first |
| Arithmetic and reasoning errors | Wrong interest or EMI totals; broken multi-step logic | `[FACT · SRC-090]` step-by-step reasoning improved arithmetic benchmarks, which shows plain answers often fail on such tasks | Do calculations in code or a calculator tool (module M11); verify |
| Bias | Uneven or stereotyped treatment of groups in generated text | `[FACT · SRC-086]` NIST AI RMF §3.7 names three categories of AI bias (systemic, computational and statistical, human-cognitive) and notes each can occur without any discriminatory intent; `[EXPLANATION]` a model can reproduce biased patterns present in its training text | Responsible-AI testing (module M12) |
| Prompt sensitivity | Small wording or example-order changes swing results | `[FACT · SRC-095]` example order alone can move accuracy from near state-of-the-art to near random | Versioned prompts and regression tests on a golden set |
| Sycophancy | Agrees with the user's wrong belief | `[FACT · SRC-096]` sycophancy = matching user beliefs over truthful ones; likely driven in part by human preference judgements that favour agreeable answers | Ground in sources; instruct to correct the user; test with leading questions |

`[DESIGN]` Bias is only named here as a limitation. Bias concepts, fairness and testing are taught in module M12 (S2.D.1, S2.D.2).

**Scenario (L4)** `[ILLUSTRATIVE]` A user writes: "I'm sure the penalty for early closure of a fixed deposit is zero, right?" The model replies "Yes, there is no penalty", although the provided policy states a penalty. Limitation shown: **sycophancy**. Control: system instruction to correct the user when the document disagrees, plus grounding with a required citation.

**Exam takeaways**
- Six limitations to know: cut-off, context limits, arithmetic/reasoning, bias, prompt sensitivity, sycophancy.
- Each has a matching control; none is fixed by "a bigger model" alone.

---

### Lesson 3.5 · S2.A.3.05 · Model-evaluation fundamentals: reference-based metrics (exact match, BLEU, ROUGE), perplexity · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Explain what a reference-based metric is.
- Distinguish exact match, BLEU and ROUGE.
- Explain perplexity and what a lower value means.

**Reference-based metrics** `[EXPLANATION]` compare the model's output with one or more human-written **reference** answers.

**Exact match (EM)**

`[FACT · SRC-109]` Exact match checks whether the output equals a predefined correct answer, usually after normalising whitespace and case. It suits categorical answers such as sentiment labels.

**BLEU**

`[FACT · SRC-098]` BLEU (Papineni et al., 2002) was proposed for machine translation. It computes **modified n-gram precision** of the candidate against one or more reference translations (each n-gram's count is capped at its count in a reference), for n-grams up to length 4, combines them with a geometric mean, and applies a **brevity penalty** to candidates shorter than the references. Scores range from 0 to 1; higher means closer to the references.

**ROUGE**

`[FACT · SRC-099]` ROUGE (Lin, 2004), "Recall-Oriented Understudy for Gisting Evaluation", scores summaries against human reference summaries by counting overlapping units. **ROUGE-N** is n-gram **recall** (the denominator is the number of n-grams in the references). **ROUGE-L** uses the longest common subsequence.

**Worked example (no calculator)** `[ILLUSTRATIVE]`

- Reference: "the loan has been approved" (5 words)
- Candidate: "the loan is approved" (4 words)
- Matching unigrams: "the", "loan", "approved" = 3

| Metric | Calculation | Value |
|---|---|---|
| Unigram precision (the core of BLEU-1, before the brevity penalty) | matches ÷ candidate words = 3 ÷ 4 | 0.75 |
| ROUGE-1 recall | matches ÷ reference words = 3 ÷ 5 | 0.60 |
| Exact match | strings identical? | 0 |

`[DERIVED]` BLEU would then also apply its brevity penalty, because the candidate (4 words) is shorter than the reference (5).

`[EXPLANATION]` Memory hook: **BLEU = precision (translation); ROUGE = recall (summaries).** Both reward word overlap, so a correct paraphrase with different words can score low, and a fluent answer with one wrong number can score high.

**Perplexity**

`[FACT · SRC-089]` Perplexity is the exponentiated average negative log-likelihood of a sequence: `PPL = exp(−(1/t) Σ log p(xᵢ | x<ᵢ))`. Lower is better. It is defined for autoregressive (causal) language models and is not well defined for masked models such as BERT. Tokenisation directly affects perplexity, so scores from models with different tokenisers are not directly comparable.

`[DERIVED]` Intuition: if the model gives every actual next token probability 1/4, PPL = exp(−log(1/4)) = 4. The model is "as uncertain as choosing among 4 equally likely tokens". Perfect prediction gives PPL = 1.

`[EXPLANATION]` Perplexity measures how well a model predicts text; it does not directly measure whether answers are helpful, correct or safe.

**Exam takeaways**
- EM = identical answer. BLEU = n-gram precision + brevity penalty (translation). ROUGE = n-gram recall, LCS for ROUGE-L (summaries).
- Perplexity: lower = better prediction; causal LMs only; tokeniser-dependent.
- Overlap metrics miss paraphrases and factual errors.

---

### Lesson 3.6 · S2.A.3.06 · Model evaluation: LLM-as-a-judge, human evaluation, golden datasets, benchmarks awareness · `IMPLIED` · P2 · max L2

**Learning objectives**
- Describe LLM-as-a-judge and its known biases.
- Explain the role of human evaluation and golden datasets.
- Explain what a public benchmark can and cannot tell you.

**LLM-as-a-judge**

`[FACT · SRC-091]` Zheng et al. studied strong LLMs as judges of chat-assistant answers. They found strong judges reached over 80% agreement with human preferences, about the level of agreement between humans, and identified **position bias**, **verbosity bias** and **self-enhancement bias**, plus limited reasoning ability.

`[FACT · SRC-109]` LLM-based grading is fast, flexible and scalable for complex judgements, but should be tested for reliability first and given detailed, clear rubrics.

`[EXPLANATION]` Bias meanings: **position** = preferring the answer shown first (or second); **verbosity** = preferring longer answers; **self-enhancement** = preferring answers written by itself or a similar model.

**Human evaluation**

`[FACT · SRC-109]` Human grading is the most flexible and highest quality, but slow and expensive.

**Golden datasets** `[EXPLANATION, consistent with SRC-109]` A golden dataset (or "golden set") is a fixed collection of test inputs with agreed correct answers or grading rubrics, including edge cases, that you run every time the prompt or model changes. `[FACT · SRC-109]` The guidance emphasises developing test cases, not forgetting edge cases, and testing against held-out evaluations.

**Benchmarks awareness**

`[FACT · SRC-119]` MMLU is a public benchmark of multiple-choice questions across 57 subjects (for example mathematics, history, computer science and law) that measures broad knowledge and problem-solving.

`[EXPLANATION]` A high public benchmark score says a model is generally capable. It does not show that the model handles **your** documents, languages, formats and risk rules. For a bank, a task-specific golden dataset is what decides.

| Method | Strength | Weakness |
|---|---|---|
| Code-based checks (EM, schema) | Fast, cheap, objective | Only for clear-cut answers |
| Overlap metrics (BLEU, ROUGE) | Automatic, reference-based | Miss paraphrases and factual errors |
| LLM-as-a-judge | Scalable for open-ended answers | Position, verbosity, self-enhancement bias (SRC-091) |
| Human evaluation | Highest quality | Slow, expensive (SRC-109) |
| Public benchmarks | Compare general capability | Not your task or data |

**Exam takeaways**
- LLM-as-a-judge scales; watch position, verbosity and self-enhancement bias.
- Human evaluation = gold standard but costly.
- Golden dataset = fixed test set with known answers, re-run after every change.
- Benchmarks = general capability, not task fitness.

---

### Lesson 3.7 · S2.A.3.07 · Evaluating cost, latency and throughput · `IMPLIED` · P2 · max L2

**Learning objectives**
- Define cost per request, latency, TTFT and throughput.
- Estimate monthly token cost from simple numbers.

**Definitions**

`[FACT · SRC-107]` Latency is the time between submitting a prompt and receiving the generated output; it is affected by model size, hardware, network conditions and prompt complexity. TTFT is the time to the first output token, important for interactive applications.

`[FACT · SRC-106]` Baseline latency is the time to process the prompt and generate the response. Ways to reduce latency include choosing a faster model, trimming prompt and output tokens, and streaming.

`[EXPLANATION]` **Throughput** is how much work the system completes per unit of time, for example requests per second or output tokens per second across all users. Latency is about one user's wait; throughput is about total capacity.

`[EXPLANATION]` **Cost** for API models is usually billed per token, with separate rates for input and output tokens. Self-hosted models cost hardware and operations instead.

**Worked example (no calculator)** `[ILLUSTRATIVE prices, not real rates]`

A complaint assistant handles 10,000 requests a month. Each request: 1,500 input tokens and 300 output tokens. Prices: ₹0.10 per 1,000 input tokens and ₹0.40 per 1,000 output tokens.

| Item | Calculation | Monthly |
|---|---|---|
| Input | 10,000 × 1.5 thousand tokens × ₹0.10 | ₹1,500 |
| Output | 10,000 × 0.3 thousand tokens × ₹0.40 | ₹1,200 |
| **Total** | | **₹2,700** |

Halving the retrieved context (input 1,500 → 750 tokens) saves ₹750 a month and also reduces latency. `[DERIVED]`

**Exam takeaways**
- Latency = one request's wait; TTFT = wait until the first token; throughput = system capacity.
- Cost scales with tokens (input and output, often priced differently).
- Trim tokens, pick a smaller or faster model, and stream to improve speed.

---

### Unit 3 comparisons

| Pair | Difference |
|---|---|
| Intrinsic vs extrinsic hallucination | Contradicts the source vs cannot be verified from the source (SRC-084) |
| Factuality vs faithfulness | True about the world vs consistent with the given source |
| BLEU vs ROUGE | Precision-oriented with brevity penalty, translation (SRC-098) vs recall-oriented, summaries (SRC-099) |
| Exact match vs ROUGE | All-or-nothing equality vs partial overlap credit |
| Perplexity vs accuracy | How well the model predicts text vs whether the task answer is right |
| LLM-as-a-judge vs human evaluation | Scalable, has known biases vs highest quality, slow and costly |
| Golden dataset vs public benchmark | Your task, your data vs general capability comparison |
| Latency vs throughput | One user's wait vs total work per unit time |
| Lower temperature vs grounding | Less randomness vs adds missing knowledge |

### Unit 3 misconceptions checklist

| Misconception | Correction |
|---|---|
| "Lowering temperature stops hallucination." | It reduces randomness but cannot add missing or updated knowledge. |
| "RAG eliminates hallucination." | It reduces it; validation is still needed (SRC-108). |
| "Temperature 0 + seed = guaranteed identical output." | Best effort only (SRC-112). |
| "A high BLEU or ROUGE score means the answer is correct." | They measure word overlap, not truth. |
| "Lower perplexity means the answers are more helpful." | It means better next-token prediction. |
| "An LLM judge is neutral." | It shows position, verbosity and self-enhancement biases (SRC-091). |
| "Top benchmark score = best model for our bank." | Test on your own golden dataset. |

### Banking applications `[ILLUSTRATIVE]`

| Scenario | Concept |
|---|---|
| Assistant quotes an outdated rate after a revision | Knowledge cut-off → grounding with current documents |
| Summary of a sanction letter adds a clause not in the letter | Extrinsic hallucination (faithfulness) → quote-and-cite, human review |
| UAT of a complaint classifier gives different labels on repeat runs | Non-determinism → repeated runs, agreement rate, property checks |
| Customer pressures the bot to confirm a wrong fee | Sycophancy → instruction to correct, grounding |
| Choosing between two models for a call-centre summariser | Golden dataset + ROUGE screen + human review sample + cost and latency |

### Unit 3 revision summary

- **Hallucination** = fluent but false or unsupported output. **Intrinsic** contradicts the source; **extrinsic** cannot be verified from it. Causes: training that rewards guessing, cut-off, missing context, sampling.
- **Mitigation by cause:** grounding (RAG) and "use only these documents"; citations and quotes; permission to abstain; lower temperature; verification; constrained output; human review. None eliminates it.
- **Non-determinism** comes from sampling. Temperature 0 and seeds help but do not guarantee identical output. Test with repeated runs and property checks.
- **Limitations:** cut-off, context limits, arithmetic/reasoning, bias, prompt sensitivity, sycophancy.
- **Metrics:** EM (identical), BLEU (n-gram precision + brevity penalty), ROUGE (n-gram recall; ROUGE-L uses LCS), perplexity (lower is better; causal LMs; tokeniser-dependent).
- **Evaluation methods:** LLM-as-a-judge (scalable; biased), human (best; slow), golden datasets (your task), benchmarks (general capability).
- **Operations:** latency, TTFT, throughput, token cost.

---
## Unit 4. Open-source and proprietary models; small language models (overview) (S2.A.4)

**Official bullet (verbatim, SRC-001):** "Open-source and proprietary models; small language models - overview"

### Unit learning objectives

1. Describe open-weight models and proprietary API models, and explain why "open weights" is not the same as "open source".
2. Compare them on privacy, cost, customisation, licensing, support and latency.
3. Define a small language model and explain its benefits and limits.
4. Explain, at concept level, how distillation and quantization produce smaller or lighter models.
5. Apply selection criteria for a regulated bank and choose a defensible option under constraints.

### The big picture

```mermaid
flowchart TD
    A[Model options] --> B[Proprietary API model<br/>weights stay with vendor]
    A --> C[Open-weight model<br/>weights downloadable, licence applies]
    C --> D[Self-hosted on-premises or private cloud]
    C --> E[Hosted by a third party]
    A --> F[Small language model<br/>a few billion parameters]
    F --> D
    G[Distillation: teacher → student] --> F
    H[Quantization: fewer bits per weight] --> D
```

`[VERSIONED as of 2026-12-05]` Model names change quickly. The families named in the package (open-weight: Llama, Mistral, Gemma, Qwen, Phi; proprietary: GPT, Claude, Gemini) are examples, not a fixed list. The exam is more likely to test the **characteristics** than a specific release. `[HYPOTHESIS H-14]`

---

### Lesson 4.1 · S2.A.4.01 · Open-source and open-weight models: characteristics · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Define an open-weight model.
- Explain what the Open Source AI Definition requires and why many "open" models are better called "open-weight".

**Concept**

`[EXPLANATION]` An **open-weight** model is one whose trained parameters (weights) are published, so anyone allowed by the licence can download, run and adapt it on their own hardware.

`[FACT · SRC-115]` The Open Source Initiative's Open Source AI Definition 1.0 requires an Open Source AI system to grant the freedoms to **use** it for any purpose without asking permission, **study** how it works, **modify** it for any purpose, and **share** it. For machine-learning systems, the preferred form for making modifications includes sufficiently detailed **data information**, the complete training and running **code**, and the model **parameters**.

`[FACT · SRC-116]` Meta's Llama 2 is distributed under the "Llama 2 Community License Agreement". It requires licensees whose products had more than 700 million monthly active users in the preceding month to request a separate licence from Meta, and requires adherence to an Acceptable Use Policy.

`[EXPLANATION]` So a model can have downloadable weights but a licence with use restrictions, and without full training data information or code. That is why "open-weight" is the more precise everyday term. Whether a particular model meets the OSI definition depends on its licence and what is released. Exam questions may use "open-source" loosely; read the options for the characteristic being tested.

**Characteristics** `[EXPLANATION]`
- Can be **self-hosted** (on-premises or private cloud), so prompts and data need not leave the organisation.
- Can be **customised** (fine-tuned, quantized) because you hold the weights.
- **You** carry the hosting, scaling, security patching and monitoring work.
- **Licence terms** vary model by model and must be checked.

`[FACT · SRC-093]` Llama 2 was released in sizes from 7B to 70B parameters, including chat-tuned versions.

**Exam takeaways**
- Open-weight = weights published; you can self-host and adapt, subject to the licence.
- Open Source AI (OSI) = freedoms to use, study, modify and share, plus data information, code and parameters.
- "Open" licences can still restrict use (example: Llama 2's 700M MAU clause).

---

### Lesson 4.2 · S2.A.4.02 · Proprietary API models: characteristics · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Describe how proprietary models are accessed.
- List their typical strengths and constraints.

**Concept** `[EXPLANATION]`

A **proprietary** model's weights are kept by the vendor. You use it through the vendor's API (or a cloud platform that resells it). You send the prompt; the vendor runs the model; you pay per use.

| Typical strengths | Typical constraints |
|---|---|
| Often the most capable frontier models | Data is sent to the provider's service (check where it is processed and stored) |
| No infrastructure to run; scales on demand | Per-token cost grows with volume |
| Vendor support, documentation and managed features (structured outputs, streaming, tools) | Limited customisation: no access to weights |
| Fast access to new versions | Vendor lock-in; model versions are retired on the vendor's schedule |

`[FACT · SRC-104]` `[VERSIONED as of 2026-12-05]` Vendors publish model lifecycles. For example, Anthropic's models overview lists, per model, the context window, maximum output, knowledge cut-off and a retirement date ("not sooner than" a given date). `[EXPLANATION]` Retirement dates matter to a bank: an application built on a model version must be re-tested and migrated before that version is withdrawn.

**Exam takeaways**
- Proprietary = vendor keeps weights; access by API; pay per token.
- Strengths: capability, no infrastructure, managed features. Constraints: data leaves your premises, lock-in, less customisation, vendor-controlled lifecycle.

---

### Lesson 4.3 · S2.A.4.03 · Open vs proprietary trade-offs: data privacy and on-premises deployment, cost, customisation, licensing, support, latency · `IMPLIED` · P2 · max L5 · banking context

**Learning objectives**
- Compare the two options across six criteria.
- Choose the better option for a stated constraint, and justify it.

**Comparison** `[EXPLANATION]`

| Criterion | Open-weight, self-hosted | Proprietary API |
|---|---|---|
| Data privacy / location | Data can stay on-premises or in your private cloud | Data goes to the provider; location and retention depend on the contract and the provider's options |
| Cost profile | Up-front hardware and staff; low marginal cost per request at high volume | No up-front cost; pay per token, rising with volume |
| Customisation | Full: fine-tune, quantize, modify | Limited to what the vendor offers |
| Licensing | Model-specific licence; check use restrictions (SRC-116) | Vendor terms of service |
| Support | Community or third-party; you own operations | Vendor support and SLAs |
| Latency | Depends on your hardware; no internet round-trip; can be low for small models | Network round-trip plus vendor load; often very optimised serving |
| Capability | Varies; largest frontier capability is often proprietary | Often the most capable models |

`[ILLUSTRATIVE]` `[DERIVED]` A 7B model in 16-bit needs about 14 GB just for weights (Lesson 1.2), which fits on a single data-centre GPU. A 70B model needs about 140 GB, which needs several GPUs. So "on-premises" is far easier with smaller models.

**Selection under constraints (L5)** `[ILLUSTRATIVE]`

| Constraint stated in the question | Usually points to |
|---|---|
| "Customer data must not leave the bank's data centre" | Open-weight model self-hosted on-premises (often a small model) |
| "Best possible quality, no infrastructure team, low volume" | Proprietary API |
| "Must fine-tune deeply on internal data and control the full stack" | Open-weight |
| "Need vendor SLA and managed support" | Proprietary API (or a supported enterprise distribution) |
| "Very high, steady volume; cost per request must be minimal" | Self-hosted open-weight often wins on marginal cost (check total cost) |

`[EXPLANATION]` In a scenario question, find the **binding constraint** (the one that cannot be traded off, such as data residency) and eliminate options that violate it first. Then compare the rest on cost and capability.

**Exam takeaways**
- Privacy/on-premises and deep customisation → open-weight self-hosted.
- Fastest start, top capability, managed support → proprietary API.
- Always check licence terms; "open" does not mean "no conditions".

---

### Lesson 4.4 · S2.A.4.04 · Small language models: definition, benefits, limitations · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Define a small language model (SLM).
- Explain the benefits and limitations, and diagnose when an SLM is or is not appropriate.

**Concept**

`[EXPLANATION]` There is no single official size cut-off. "Small language model" usually means a model with a few billion parameters or fewer, small enough to run on a single GPU, a laptop or a phone.

`[FACT · SRC-062]` The Phi-3 technical report describes phi-3-mini, a 3.8-billion-parameter model trained on 3.3 trillion tokens and small enough to be deployed on a phone. The authors report academic-benchmark performance rivalling much larger models of the time (Mixtral 8x7B and GPT-3.5) and attribute it to the training data: heavily filtered public web data and synthetic data.

| Benefits | Limitations |
|---|---|
| Lower cost per request | Less capacity to learn and reliably recall broad factual knowledge, especially rarer facts |
| Lower latency | Weaker on complex, multi-step reasoning than the largest models |
| Runs on-device or on-premises: data stays local | May need fine-tuning or grounding to reach required quality |
| Easier to fine-tune and host | Benchmark parity on some tests does not mean parity on your task |

`[FACT · SRC-062]` In its "Weakness" section the same report says the model "simply does not have the capacity to store too much factual knowledge" (shown by low TriviaQA performance), and suggests this can be resolved by augmenting it with a search engine. `[EXPLANATION]` How to read "capacity to store" correctly. The phrase is the report's, and it is shorthand. A model does not keep facts as records in a database, one per parameter. What it learned is encoded in a distributed way across all its weights (Bridge 0.2, Lesson 1.2). With fewer parameters there is less capacity to learn and reliably reproduce many specific facts, particularly rare ones, and that shows up as lower scores on fact-recall tests such as TriviaQA. The model can still reason well over facts that are given to it in the prompt. That is why pairing an SLM with retrieval (RAG), which supplies the facts at request time, is a common design.

**Diagnosis (L4)** `[ILLUSTRATIVE]` A bank deploys a 3B SLM on-premises for classifying complaints into 12 categories. Accuracy on the golden set is 93%, close to a large API model's 95%, at a fraction of the cost and latency. Good fit: narrow, well-defined task. The same SLM is then asked to draft detailed legal opinions on new regulations and gives shallow, error-prone answers. Poor fit: needs broad factual recall and complex reasoning. Remedy: use a larger model for that task, or ground the SLM with retrieved documents and keep human review.

**Exam takeaways**
- SLM = few billion parameters or fewer; cheaper, faster, deployable locally.
- Best for narrow, well-defined tasks; weaker at broad factual recall and complex reasoning (less capacity, not a smaller fact database).
- Often paired with RAG, which supplies facts in the context instead of relying on what the weights can recall.

---

### Lesson 4.5 · S2.A.4.05 · Knowledge distillation and quantization as routes to smaller models (concept level) · `IMPLIED` · P2 · max L2

**Learning objectives**
- Explain knowledge distillation in one sentence.
- Explain quantization in one sentence, and its trade-off.
- Tell them apart.

**Knowledge distillation**

`[FACT · SRC-092]` Hinton, Vinyals and Dean (2015) describe distillation as compressing the knowledge of a large model, or an ensemble of models, into a single smaller model that is easier to deploy.

`[EXPLANATION]` The large model is the **teacher**; the small model is the **student**. The student is trained to imitate the teacher's outputs, so it learns more than it would from the raw labels alone. Result: a genuinely smaller model (fewer parameters).

**Quantization**

`[FACT · SRC-117]` Quantization stores the model's weights with fewer bits. In Hugging Face's example, moving a model from bfloat16 to 8-bit reduced required GPU memory from about 32 GB to about 15 GB, and 4-bit reduced it to a little over 9 GB. The documentation notes that quantization trades memory efficiency against accuracy (4-bit can give different results from 16-bit), and in some cases inference speed.

`[EXPLANATION]` Quantization does **not** reduce the number of parameters. It makes each parameter take less memory. `[DERIVED]` Weights-only memory for a 7B model: 16-bit (2 bytes) ≈ 14 GB; 8-bit (1 byte) ≈ 7 GB; 4-bit (0.5 byte) ≈ 3.5 GB.

| | Distillation | Quantization |
|---|---|---|
| What changes | A new, smaller student model is trained | Same model, weights stored with fewer bits |
| Parameter count | Fewer | Unchanged |
| Needs training? | Yes (student training) | Not necessarily (can be applied after training) |
| Main trade-off | Student may lose some capability | Some accuracy loss, especially at very low bit-widths |

> Scope note. The package also lists quantization under S1.C.4.11 as a Manager-syllabus topic (with LoRA/QLoRA and RLHF). For DM, quantization is taught only at the concept level above, as classified in S2.A.4.05. Fine-tuning methods such as LoRA/QLoRA are out of DM scope and not taught here.

**Exam takeaways**
- Distillation = teacher → smaller student (fewer parameters).
- Quantization = fewer bits per weight (same parameters, less memory, possible accuracy loss).

---

### Lesson 4.6 · S2.A.4.06 · Model selection criteria for a regulated bank: data residency, auditability, vendor lock-in · `IMPLIED` · P2 · max L5 · banking context

**Learning objectives**
- List selection criteria that matter in a regulated bank.
- Apply a structured comparison and pick the most defensible option.

**Criteria** `[EXPLANATION unless labelled]`

| Criterion | Question to ask | Why it matters |
|---|---|---|
| **Data residency and protection** | Where are prompts, documents and outputs processed and stored? | `[FACT · SRC-120]` For one data class, RBI's 2018 circular "Storage of Payment System Data" requires payment system operators to store the entire payment-system data (full end-to-end transaction details) only in India. `[EXPLANATION]` Other data classes fall under other laws and policies; the general lesson is that location of processing is a hard constraint to check first. |
| **Auditability and transparency** | Can we log which model version and prompt version produced each output, and explain how a decision was reached? | `[FACT · SRC-086]` The NIST AI RMF treats accountability as depending on transparency: appropriate information about the system and its outputs must be available to those who need it. |
| **Vendor lock-in and exit** | Can we switch models without rebuilding the application? What happens when the vendor retires a version? | Lifecycle dates are set by the vendor (SRC-104) |
| **Security** | Access control, encryption, isolation of the model service | Taught in M16, M18, M19 |
| **Quality on our task** | Score on our golden dataset, not just public benchmarks | `[FACT · SRC-109]` evaluation should use your own test cases, including edge cases and held-out evaluations (Lesson 3.6) |
| **Cost and latency** | Cost per request at expected volume; TTFT and throughput | Lesson 3.7 |
| **Licence terms** | Any use restrictions for open-weight models | SRC-116 |
| **Human oversight** | Can outputs be reviewed or approved before action? | Modules M11 and M12 |

`[DESIGN]` This pilot cites the 2018 RBI payment-data circular only as one concrete, verified example of a residency rule. It does not claim that this circular governs every GenAI deployment, and it does not cite any banking AI framework as an exam standard.

**Worked example: weighted decision matrix (L5)** `[ILLUSTRATIVE scores and weights]`

A bank wants an assistant that summarises customer loan files containing personal data. Policy (illustrative): such files must be processed inside the bank's own data centre.

Step 1. Apply the hard constraint. Option A (proprietary API processed outside the bank) fails the residency requirement and is eliminated, whatever its quality.

Step 2. Score the remaining options (1 = poor, 5 = good):

| Criterion (weight) | B: 70B open-weight, on-premises | C: 8B open-weight SLM, on-premises + RAG |
|---|---|---|
| Quality on golden set (0.35) | 5 | 4 |
| Cost and hardware (0.25) | 2 | 5 |
| Latency (0.20) | 3 | 5 |
| Auditability and control (0.20) | 5 | 5 |
| **Weighted score** | 0.35×5 + 0.25×2 + 0.20×3 + 0.20×5 = **3.85** | 0.35×4 + 0.25×5 + 0.20×5 + 0.20×5 = **4.65** |

`[DERIVED]` Option C wins on these illustrative weights. The method matters more than the numbers: **eliminate on hard constraints first, then score trade-offs, then confirm on your own golden set.**

**Exam takeaways**
- In a regulated bank, data residency and protection are checked first and can eliminate options outright.
- Auditability: log model and prompt versions and keep outputs explainable and reviewable.
- Plan for lock-in and version retirement.
- Decide on your own task data, cost and latency, not on hype or public benchmarks.

---

### Unit 4 comparisons

| Pair | Difference |
|---|---|
| Open-weight vs Open Source AI (OSI) | Weights downloadable (licence may restrict use) vs freedoms to use, study, modify, share plus data information, code and parameters (SRC-115) |
| Open-weight vs proprietary | You hold and host the weights vs vendor keeps weights; API access |
| SLM vs LLM | Few billion parameters or fewer; cheaper, faster, local vs larger; more capacity for broad factual recall and complex reasoning; costlier |
| Distillation vs quantization | New smaller student model vs same model with fewer bits per weight |
| Hard constraint vs trade-off criterion | Must be met (residency) vs can be balanced (cost vs quality) |

### Unit 4 misconceptions checklist

| Misconception | Correction |
|---|---|
| "Open-weight means no licence conditions." | Licences can restrict use (SRC-116). |
| "Open-weight = Open Source AI." | OSI also requires data information and code (SRC-115). |
| "Proprietary is always more accurate." | Often more capable at the frontier, but a small model can match it on a narrow task; test on your own data. |
| "Quantization removes parameters." | It reduces bits per parameter; the count is unchanged. |
| "An SLM is just a worse LLM." | It is the right tool for narrow, latency- or privacy-sensitive tasks. |
| "Pick the model with the best benchmark score." | Apply hard constraints first, then task-specific evaluation. |

### Banking applications `[ILLUSTRATIVE]`

| Scenario | Likely choice and why |
|---|---|
| On-device assistant for field officers with poor connectivity | SLM on the device: works offline, low latency |
| Branch-staff policy assistant over internal circulars, data must stay in-house | Open-weight model on-premises + RAG |
| Public marketing copy generation, no customer data | Proprietary API: capability and speed; human review |
| Very high-volume complaint tagging | Fine-tuned or few-shot SLM: low cost per request |

### Unit 4 revision summary

- **Open-weight**: weights published; self-host and customise; licence applies (example: Llama 2 Community Licence, 700M MAU clause). **Open Source AI (OSI 1.0)**: use, study, modify, share, plus data information, code and parameters.
- **Proprietary**: vendor keeps weights; API access; pay per token; managed features; lock-in; vendor-set retirement dates.
- **Trade-offs**: privacy/on-premises, cost profile, customisation, licensing, support, latency, capability.
- **SLM**: few billion parameters or fewer (phi-3-mini 3.8B runs on a phone); cheap, fast, local; less capacity for broad factual recall; often paired with RAG.
- **Distillation** (teacher → student) makes a smaller model; **quantization** (fewer bits) makes the same model lighter.
- **Bank selection**: hard constraints first (data residency, protection), then auditability, lock-in, security, task quality, cost and latency, licence, human oversight.

---

## Module M09 final revision sheet (one page)

| Topic | Remember |
|---|---|
| LLM | Transformer pre-trained on a large corpus to predict the next token; generates autoregressively |
| Model size | 7B = 7 billion weights; memory ≈ billions × bytes per weight |
| Cut-off | Model knowledge is frozen at training; fresh facts via context (RAG) |
| Roles | System / developer level (rules, role; field name varies by provider), user (request), assistant (previous replies); history re-sent |
| Context window | Input + output tokens; overflow → error or truncation; more context → more cost and latency, not always better |
| Decoding | Greedy (top token), beam (k candidates), sampling (random, weighted) |
| Parameters | Temperature, top-k (fixed count), top-p (cumulative probability); max tokens (ceiling); stop sequences; frequency (count) vs presence (at all) |
| Response | Content + stop reason + usage; streaming (SSE) improves TTFT |
| Prompting | Instruction, context, input, format; delimiters; role in system prompt |
| Zero/few-shot | No examples vs examples in the prompt; no weight change; example choice and order matter |
| Structured output | JSON mode (valid JSON) vs schema-constrained (your fields); always validate, retry or escalate |
| Versioning | Version prompts with the model version; test on a golden set |
| Hallucination | Intrinsic (contradicts source) vs extrinsic (unverifiable); mitigate by cause |
| Non-determinism | Sampling; temperature 0 and seed help, no guarantee; test with repeated runs |
| Limitations | Cut-off, context, arithmetic/reasoning, bias, prompt sensitivity, sycophancy |
| Metrics | EM; BLEU (precision + brevity penalty); ROUGE (recall; ROUGE-L = LCS); perplexity (lower better) |
| Evaluation | LLM-as-a-judge (position, verbosity, self-enhancement bias); human; golden set; benchmarks |
| Operations | Latency, TTFT, throughput, token cost |
| Open vs proprietary | Control, privacy, customisation vs capability, convenience, support |
| SLM | Small, cheap, fast, local; narrow tasks; pair with RAG |
| Distillation vs quantization | Smaller student vs fewer bits |
| Bank selection | Hard constraints first; then audit, lock-in, quality, cost, latency, licence |

## Sources cited in this module

All IDs resolve in `academic-handoff/source_register.csv`. Existing sources reused: SRC-001, SRC-057, SRC-058, SRC-059, SRC-060, SRC-061, SRC-062, SRC-084, SRC-086. New sources added for this pilot: SRC-087 to SRC-120, plus SRC-121 to SRC-128 in v1.1 (provider instruction roles and the foundations bridge) (see `pilot_content_manifest.json` → `sources` for what each supports and how it was accessed).

*End of module M09 pilot notes.*
