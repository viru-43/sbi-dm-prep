# Module M08: answer key and explanations

**Status:** Reviewed 2026-12-05 (Claude (delegated review for Virendra)): 31 items APPROVED, 0 RETIRED (none), 0 kept DRAFT_FOR_REVIEW. All items stay inactive (active=false). Do not open this file until you have answered the whole set.

**Version:** module-v1 (2026-12-05). Items IT-12200 to IT-12230, authored to the M09 pilot v1.1 standard.

**How to read it.** Each entry gives the keyed answer for the 5-option form and for the 4-option form (`options_4` in the question file), the explanation with source IDs, why each wrong option is wrong, and the lesson to revisit. Source IDs resolve in `academic-handoff/source_register.csv` or, for SRC-270 onward, in `m08_source_additions.csv` until merged.

**After checking:** tag each miss with one error tag (CONCEPT_GAP, CONFUSION_BETWEEN_SIMILAR_TERMS, MISREAD_QUESTION, CALCULATION_SLIP, TIME_PRESSURE_GUESS, OVERTHINKING_CHANGED_CORRECT, OUT_OF_SYLLABUS_UNKNOWN) and re-read the named lesson before re-trying.

## PS-M08-U1: Unit 1: Neural networks, deep learning, transformers, tokenisation and embeddings

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-12200 | S1.C.4.01 | E | C | D1 / L1 |
| 2 | IT-12201 | S1.C.4.02 | A | A | D1 / L1 |
| 3 | IT-12202 | S1.C.4.03 | A | A | D1 / L1 |
| 4 | IT-12203 | S1.C.4.04 | D | A | D1 / L1 |
| 5 | IT-12204 | S1.C.4.05 | A | C | D1 / L1 |
| 6 | IT-12205 | S1.C.4.06 | C | D | D1 / L1 |
| 7 | IT-12206 | S1.C.4.09 | C | A | D1 / L1 |
| 8 | IT-12207 | S1.C.4.01 | B | B | D2 / L2 |
| 9 | IT-12208 | S1.C.4.02 | E | D | D2 / L2 |
| 10 | IT-12209 | S1.C.4.03 | B | B | D2 / L2 |
| 11 | IT-12210 | S1.C.4.05 | E | C | D2 / L2 |
| 12 | IT-12211 | S1.C.4.05 | D | B | D2 / L2 |
| 13 | IT-12212 | S1.C.4.06 | C | C | D2 / L2 |
| 14 | IT-12213 | S1.C.4.07 | A | D | D2 / L2 |
| 15 | IT-12214 | S1.C.4.08 | A | A | D2 / L2 |
| 16 | IT-12215 | S1.C.4.09 | B | D | D2 / L2 |
| 17 | IT-12216 | S1.C.4.10 | D | A | D2 / L2 |
| 18 | IT-12217 | S1.C.4.01 | B | D | D2 / L2 |
| 19 | IT-12218 | S1.C.4.03 | D | B | D2 / L2 |
| 20 | IT-12219 | S1.C.4.02 | C | B | D2 / L3 |
| 21 | IT-12220 | S1.C.4.02 | E | B | D3 / L3 |
| 22 | IT-12221 | S1.C.4.04 | E | A | D3 / L3 |
| 23 | IT-12222 | S1.C.4.04 | A | D | D3 / L3 |
| 24 | IT-12223 | S1.C.4.06 | C | B | D3 / L3 |
| 25 | IT-12224 | S1.C.4.08 | B | C | D3 / L3 |
| 26 | IT-12225 | S1.C.4.09 | D | A | D3 / L3 |
| 27 | IT-12226 | S1.C.4.10 | A | D | D3 / L3 |
| 28 | IT-12227 | S1.C.4.07 | C | C | D3 / L4 |
| 29 | IT-12228 | S1.C.4.07 | E | B | D4 / L4 |
| 30 | IT-12229 | S1.C.4.08 | B | C | D4 / L4 |
| 31 | IT-12230 | S1.C.4.10 | D | C | D4 / L4 |

### 1. IT-12200 · S1.C.4.01 · conceptual · D1 / L1 · FOUNDATION

**Question.** What does a single artificial neuron compute before its activation function is applied?

- A. A probability over all classes that sums to 1
- B. The average of its inputs without weights
- C. The product of all its inputs and the bias
- D. The largest of its inputs, ignoring the rest
- E. A weighted sum of its inputs plus a bias

**Answer: E** (4-option form: C). A weighted sum of its inputs plus a bias

**Explanation.** Each hidden neuron transforms the previous layer's values with a weighted linear sum (plus a bias) followed by a non-linear activation (SRC-123).

**Why the other options are wrong:**
- A: A probability distribution is what softmax produces at an output layer.
- B: Inputs are multiplied by learned weights, not averaged equally.
- C: Inputs are summed after weighting, not multiplied together.
- D: Taking the maximum describes max pooling, not a neuron.

**Sources:** SRC-123. **Revisit:** m08_learning_notes.md Lesson 1.1.

### 2. IT-12201 · S1.C.4.02 · conceptual · D1 / L1 · FOUNDATION

**Question.** Which activation function outputs values between −1 and 1 and is symmetric about the origin?

- A. tanh
- B. ReLU
- C. Sigmoid
- D. Softmax
- E. Step function

**Answer: A** (4-option form: A). tanh

**Explanation.** tanh maps inputs to the interval between −1 and 1 and is point-symmetric about the origin; the sigmoid maps to (0, 1) (SRC-320).

**Why the other options are wrong:**
- B: ReLU outputs 0 for negatives and is unbounded above.
- C: The sigmoid outputs (0, 1), not (−1, 1).
- D: Softmax outputs probabilities in (0, 1) that sum to 1.
- E: A step function outputs only 0 or 1.

**Sources:** SRC-320. **Revisit:** m08_learning_notes.md Lesson 1.2.

### 3. IT-12202 · S1.C.4.03 · conceptual · D1 / L1 · FOUNDATION

**Question.** In neural-network training, what does backpropagation compute?

- A. The gradient of the loss for every weight
- B. The number of hidden layers to use
- C. The best learning rate for the optimiser
- D. The test-set accuracy after each epoch
- E. The final class label for each example

**Answer: A** (4-option form: A). The gradient of the loss for every weight

**Explanation.** Backpropagation computes how much each weight contributed to the error, the gradient of the loss; gradient descent then updates the weights against those gradients (SRC-123).

**Why the other options are wrong:**
- B: Architecture is chosen before training.
- C: The learning rate is a hyperparameter set by the practitioner.
- D: Accuracy is an evaluation step, not a gradient computation.
- E: Labels come from the forward pass, not backpropagation.

**Sources:** SRC-123. **Revisit:** m08_learning_notes.md Lesson 1.3.

### 4. IT-12203 · S1.C.4.04 · conceptual · D1 / L1 · FOUNDATION

**Question.** A dense layer has n inputs and m neurons, each with a bias. How many trainable parameters does it have?

- A. n × m + n
- B. n + m
- C. n × m
- D. n × m + m
- E. (n + m) × 2

**Answer: D** (4-option form: A). n × m + m

**Explanation.** One weight per connection (n × m) plus one bias per neuron (m), so (n + 1) × m. MLPs store a weight matrix and a bias vector per layer (SRC-123; Lesson 1.4).

**Why the other options are wrong:**
- A: Biases are one per neuron (m), not one per input (n).
- B: n + m adds the sizes instead of counting connections.
- C: n × m forgets the biases.
- E: This formula has no basis in how layers are connected.

**Sources:** SRC-123. **Revisit:** m08_learning_notes.md Lesson 1.4.

### 5. IT-12204 · S1.C.4.05 · conceptual · D1 / L1 · FOUNDATION

**Question.** In a CNN, what does a max-pooling layer do?

- A. It keeps the largest value in each window
- B. It converts the image into word tokens
- C. It applies softmax to each feature map
- D. It learns a new filter for every pixel
- E. It adds padding to enlarge the image

**Answer: A** (4-option form: C). It keeps the largest value in each window

**Explanation.** Pooling layers downsample the feature map; a max-pooling layer selects the maximum element of the window and ignores the others (SRC-323).

**Why the other options are wrong:**
- B: Tokenisation is for text, not CNN pooling.
- C: Softmax is used at a classification output, not for pooling.
- D: Pooling has no learned filters; convolution layers learn filters, shared across positions.
- E: Padding is a convolution setting, not what pooling does.

**Sources:** SRC-323. **Revisit:** m08_learning_notes.md Lesson 1.5.

### 6. IT-12205 · S1.C.4.06 · conceptual · D1 / L1 · FOUNDATION

**Question.** In self-attention, where do the queries, keys and values come from?

- A. Queries from a separate convolution layer
- B. Values from the previous training epoch
- C. All three from the same input sequence
- D. Keys from a fixed dictionary of known words
- E. Queries from labels, keys and values from data

**Answer: C** (4-option form: D). All three from the same input sequence

**Explanation.** In self-attention the queries, keys and values all come from the same sequence, so each position can attend to every position in it (SRC-057).

**Why the other options are wrong:**
- A: The Transformer uses no convolution.
- B: Values come from the current input, not from earlier epochs.
- D: Keys are computed from the input tokens, not from a fixed dictionary.
- E: Attention uses no labels to form queries.

**Sources:** SRC-057. **Revisit:** m08_learning_notes.md Lesson 1.6.

### 7. IT-12206 · S1.C.4.09 · conceptual · D1 / L1 · FOUNDATION

**Question.** GloVe learns word vectors mainly from which kind of information?

- A. The pixel values of scanned documents
- B. Human labels assigned to every word
- C. Global word-word co-occurrence counts
- D. Attention masks from a decoder model
- E. Customer transaction amounts over time

**Answer: C** (4-option form: A). Global word-word co-occurrence counts

**Explanation.** GloVe is an unsupervised learning algorithm for word vectors, trained on aggregated global word-word co-occurrence statistics from a corpus (SRC-314).

**Why the other options are wrong:**
- A: GloVe works on text, not images.
- B: GloVe is unsupervised; it needs no human labels.
- D: Attention masks belong to Transformer decoders.
- E: Transaction data is not text co-occurrence.

**Sources:** SRC-314. **Revisit:** m08_learning_notes.md Lesson 1.9.

### 8. IT-12207 · S1.C.4.01 · conceptual · D2 / L2 · FOUNDATION

**Question.** What is the main limitation of a single perceptron (one neuron with a step activation)?

- A. It outputs probabilities that must sum to 1
- B. It can only separate classes with a straight boundary
- C. It needs at least two hidden layers to produce output
- D. It cannot have a bias term, only weights
- E. It can only be used for regression, not classification

**Answer: B** (4-option form: B). It can only separate classes with a straight boundary

**Explanation.** A perceptron outputs 1 or 0 depending on the sign of a weighted sum plus bias, so its decision boundary is a straight line (hyperplane); it can learn only linearly separable patterns. Hidden layers with non-linear activations remove this limit (Lesson 1.1; SRC-320 on MLPs).

**Why the other options are wrong:**
- A: Its output is 0 or 1, not a probability distribution.
- C: A perceptron is a single neuron; it has no hidden layers.
- D: A perceptron has a bias; it shifts the boundary.
- E: The perceptron is a binary classifier.

**Sources:** SRC-320. **Revisit:** m08_learning_notes.md Lesson 1.1. **Pattern evidence (not an answer key):** GATE2025-Q022.

### 9. IT-12208 · S1.C.4.02 · conceptual · D2 / L2 · FOUNDATION

**Question.** Why must hidden layers use a non-linear activation function?

- A. It turns the network into an unsupervised learner
- B. It removes the need for biases in every hidden neuron
- C. It makes the network train with fewer epochs in all cases
- D. It guarantees that every output lies between 0 and 1
- E. Without it, stacked layers collapse into one linear model

**Answer: E** (4-option form: D). Without it, stacked layers collapse into one linear model

**Explanation.** An affine function of an affine function is itself affine, so without activations an MLP collapses into a linear model; with a non-linear activation it no longer can (SRC-320).

**Why the other options are wrong:**
- A: Activations do not change whether learning is supervised.
- B: Biases are still needed with activations.
- C: Activations are about expressiveness, not a guaranteed speed-up.
- D: Only some activations (sigmoid, softmax) bound outputs to (0, 1); ReLU does not.

**Sources:** SRC-320. **Revisit:** m08_learning_notes.md Lesson 1.2.

### 10. IT-12209 · S1.C.4.03 · conceptual · D2 / L2 · FOUNDATION

**Question.** Which statement best describes the Adam optimiser?

- A. It removes the need for any learning rate at all
- B. It adapts step sizes using gradient moment estimates
- C. It replaces backpropagation for computing gradients
- D. It computes exact second derivatives for every weight
- E. It updates weights only once, after the final epoch

**Answer: B** (4-option form: B). It adapts step sizes using gradient moment estimates

**Explanation.** Adam is a first-order gradient-based optimiser based on adaptive estimates of lower-order moments of the gradients; it needs little memory and little tuning (SRC-318). It still uses a learning rate and still relies on gradients from backpropagation.

**Why the other options are wrong:**
- A: Adam still has a learning-rate hyperparameter.
- C: Backpropagation still computes the gradients Adam uses.
- D: Adam is first-order; it does not compute exact second derivatives.
- E: Adam updates weights at every step, typically every mini-batch.

**Sources:** SRC-318. **Revisit:** m08_learning_notes.md Lesson 1.3.

### 11. IT-12210 · S1.C.4.05 · conceptual · D2 / L2 · FOUNDATION

**Question.** Why does a convolution layer need far fewer weights than a fully connected layer on the same image?

- A. It works on word tokens instead of pixel values
- B. It has no weights at all, only fixed pooling rules
- C. It uses one weight for the whole image in total
- D. It skips every other pixel, so half the weights go
- E. Each filter's weights are shared across all positions

**Answer: E** (4-option form: C). Each filter's weights are shared across all positions

**Explanation.** Parameter sharing means every spatial position uses the same filter weights, and local connectivity restricts each neuron to a small region, so there are fewer weights to learn (SRC-323).

**Why the other options are wrong:**
- A: CNNs work on grids such as pixels, not tokens.
- B: Convolution filters have learned weights; pooling is the part with none.
- C: Each filter has several weights (for example 3 × 3), not one for the whole image.
- D: Weight savings come from sharing, not from skipping pixels.

**Sources:** SRC-323. **Revisit:** m08_learning_notes.md Lesson 1.5.

### 12. IT-12211 · S1.C.4.05 · conceptual · D2 / L2 · FOUNDATION

**Question.** A team models customers' transaction sequences with an LSTM rather than a plain RNN. What is the main advantage?

- A. It processes all time steps fully in parallel
- B. It removes the hidden state, so it is faster
- C. It works only on images, giving extra accuracy
- D. Gates let it keep information over longer spans
- E. It needs no training data, only the sequence order

**Answer: D** (4-option form: B). Gates let it keep information over longer spans

**Explanation.** Plain RNNs lose signal and gradients over tens of steps; the LSTM's memory cell, controlled by input, forget and output gates, lets information persist (SRC-322).

**Why the other options are wrong:**
- A: LSTMs are still computed one time step at a time.
- B: LSTMs keep a hidden state and add a memory cell.
- C: LSTMs are sequence models, not image models.
- E: LSTMs are trained on data like any network.

**Sources:** SRC-322. **Revisit:** m08_learning_notes.md Lesson 1.5.

### 13. IT-12212 · S1.C.4.06 · conceptual · D2 / L2 · FOUNDATION

**Question.** Why does the Transformer add positional encodings to its input?

- A. They reduce the vocabulary to fewer distinct tokens
- B. They mask future tokens during text generation
- C. Without recurrence, attention has no sense of order
- D. They replace the need for any embedding layer
- E. They split the input into separate attention heads

**Answer: C** (4-option form: C). Without recurrence, attention has no sense of order

**Explanation.** The Transformer has no recurrence or convolution, so positional encodings are added to the input to give the model information about token order (SRC-057).

**Why the other options are wrong:**
- A: Vocabulary size is set by the tokeniser, not by positional encodings.
- B: Hiding future tokens is the decoder mask.
- D: Positional encodings are added to embeddings; they do not replace them.
- E: Splitting into heads is multi-head attention.

**Sources:** SRC-057. **Revisit:** m08_learning_notes.md Lesson 1.6.

### 14. IT-12213 · S1.C.4.07 · conceptual · D2 / L2 · FOUNDATION

**Question.** Which pairing of architecture and example model family is correct?

- A. Encoder-only: BERT; decoder-only: GPT-style; encoder-decoder: T5
- B. Encoder-only: BERT; decoder-only: T5; encoder-decoder: GPT-style
- C. Encoder-only: T5; decoder-only: GPT-style; encoder-decoder: BERT
- D. All three families are encoder-only text classifiers
- E. Encoder-only: GPT-style; decoder-only: BERT; encoder-decoder: T5

**Answer: A** (4-option form: D). Encoder-only: BERT; decoder-only: GPT-style; encoder-decoder: T5

**Explanation.** BERT is a bidirectional encoder (SRC-127); GPT-3 is an autoregressive decoder-style model (SRC-060); T5 frames every task as text-to-text with an encoder-decoder (SRC-317).

**Why the other options are wrong:**
- B: This swaps T5 and GPT-style.
- C: This swaps BERT and T5.
- D: GPT-style and T5 models generate text; they are not encoder-only.
- E: This swaps BERT and GPT-style.

**Sources:** SRC-127, SRC-060, SRC-317. **Revisit:** m08_learning_notes.md Lesson 1.7.

### 15. IT-12214 · S1.C.4.08 · conceptual · D2 / L2 · FOUNDATION

**Question.** What is the main advantage of subword tokenisation over word-level tokenisation?

- A. Rare words split into known pieces, so few are unknown
- B. Sequences become as long as character-level ones
- C. It removes the need for embeddings entirely
- D. Every word always becomes exactly one token
- E. The vocabulary must include every word in the language

**Answer: A** (4-option form: A). Rare words split into known pieces, so few are unknown

**Explanation.** Subword methods such as BPE, WordPiece and SentencePiece keep frequent words whole and split rare words into known pieces, keeping the vocabulary compact while any word can be represented (SRC-058; SRC-312 on rare and unknown words).

**Why the other options are wrong:**
- B: Subwords give shorter sequences than characters.
- C: Tokens are still mapped to embeddings.
- D: Rare words become several tokens under subword schemes.
- E: That is the problem of word-level vocabularies that subwords avoid.

**Sources:** SRC-058, SRC-312. **Revisit:** m08_learning_notes.md Lesson 1.8.

### 16. IT-12215 · S1.C.4.09 · conceptual · D2 / L2 · FOUNDATION

**Question.** In "the river bank flooded" and "the bank approved my loan", how does a contextual embedding treat the word "bank", compared with a Word2Vec embedding?

- A. Neither produces a vector for a word like "bank"
- B. Contextual gives two vectors; Word2Vec gives one
- C. Word2Vec gives two vectors; contextual gives one
- D. Contextual drops the word; Word2Vec keeps it
- E. Both give the same single vector in each sentence

**Answer: B** (4-option form: D). Contextual gives two vectors; Word2Vec gives one

**Explanation.** Word2Vec learns one continuous vector per word (SRC-128), so "bank" is the same in both sentences. A contextual embedding from a bidirectional encoder such as BERT depends on the surrounding words (SRC-127), so the two uses differ.

**Why the other options are wrong:**
- A: Both methods produce vectors for common words.
- C: This reverses the two methods.
- D: Contextual models keep every token.
- E: Only static embeddings ignore context.

**Sources:** SRC-128, SRC-127. **Revisit:** m08_learning_notes.md Lesson 1.9.

### 17. IT-12216 · S1.C.4.10 · conceptual · D2 / L2 · FOUNDATION

**Question.** When a pre-trained network is fine-tuned for a new classification task, what usually happens to its output layer?

- A. It is deleted, and the model outputs embeddings only
- B. It is kept exactly and frozen, with no changes
- C. It is copied many times, once per training example
- D. It is replaced by a new, randomly initialised layer
- E. It is trained first, before the model is pre-trained

**Answer: D** (4-option form: A). It is replaced by a new, randomly initialised layer

**Explanation.** Fine-tuning copies all layers and parameters except the output layer, adds a new output layer sized to the target classes with random initial weights, trains it from scratch, and fine-tunes the other layers (SRC-316).

**Why the other options are wrong:**
- A: A classifier still needs an output layer for its classes.
- B: The old output layer matches the source task's classes, not the new ones.
- C: The model has one output layer, not one per example.
- E: Pre-training comes first; the new head is added afterwards.

**Sources:** SRC-316. **Revisit:** m08_learning_notes.md Lesson 1.10.

### 18. IT-12217 · S1.C.4.01 · application · D2 / L2 · FOUNDATION

**Question.** A neuron has inputs 2 and 3, weights 1 and −1, and bias 0.5. It uses a step activation that outputs 1 if the weighted sum plus bias is at least 0, else 0. What is its output?

- A. −0.5
- B. 0
- C. 5.5
- D. 0.5
- E. 1

**Answer: B** (4-option form: D). 0

**Explanation.** z = 1 × 2 + (−1) × 3 + 0.5 = 2 − 3 + 0.5 = −0.5. Since z < 0, the step activation outputs 0 (Lesson 1.1; neuron as weighted sum plus bias, SRC-123).

**Why the other options are wrong:**
- A: −0.5 is z itself, before the step activation.
- C: 5.5 adds the inputs and the bias without applying the weights.
- D: 0.5 is just the bias.
- E: 1 would need z ≥ 0; here z = −0.5.

**Sources:** SRC-123. **Revisit:** m08_learning_notes.md Lesson 1.1.

### 19. IT-12218 · S1.C.4.03 · application · D2 / L2 · FOUNDATION

**Question.** A fraud model trains on 24,000 transactions with a mini-batch size of 200. How many weight updates happen in one epoch?

- A. 24,000
- B. 1
- C. 4,800,000
- D. 120
- E. 200

**Answer: D** (4-option form: B). 120

**Explanation.** One update per mini-batch: 24,000 / 200 = 120 updates per epoch. Mini-batch uses a small batch per update; an epoch is one pass over all training data (SRC-303).

**Why the other options are wrong:**
- A: 24,000 updates would be pure SGD (one example per update).
- B: One update per epoch is full-batch gradient descent.
- C: This multiplies instead of dividing.
- E: 200 is the batch size, not the number of batches.

**Sources:** SRC-303. **Revisit:** m08_learning_notes.md Lesson 1.3.

### 20. IT-12219 · S1.C.4.02 · application · D2 / L3 · STANDARD

**Question.** A model must assign each loan document to exactly one of 6 types. Which output-layer activation fits best?

- A. tanh on a single output
- B. ReLU on each of 6 outputs
- C. Softmax over 6 outputs
- D. A step function per output
- E. Leaky ReLU on one output

**Answer: C** (4-option form: B). Softmax over 6 outputs

**Explanation.** For multi-class output the network applies softmax, giving probabilities between 0 and 1 that sum to 1 across the classes (SRC-123).

**Why the other options are wrong:**
- A: One tanh output cannot represent six classes.
- B: ReLU outputs are unbounded and do not form probabilities.
- D: Independent steps can switch on several classes or none.
- E: One Leaky ReLU output gives an unbounded score, not a class distribution.

**Sources:** SRC-123. **Revisit:** m08_learning_notes.md Lesson 1.2.

### 21. IT-12220 · S1.C.4.02 · application · D3 / L3 · STANDARD

**Question.** A sigmoid neuron outputs σ = 0.8. Using σ′ = σ(1 − σ), what is its local derivative, and what does this suggest when many such layers are stacked?

- A. 0.64; gradients stay roughly constant
- B. 0.2; the gradient is always exactly 1 − σ
- C. 0.16; gradients grow layer after layer
- D. 0.8; the derivative equals the output
- E. 0.16; gradients shrink layer after layer

**Answer: E** (4-option form: B). 0.16; gradients shrink layer after layer

**Explanation.** σ′ = 0.8 × 0.2 = 0.16. The sigmoid derivative is at most 1/4, so multiplying such factors over many layers shrinks the gradient: the vanishing-gradient problem (SRC-321).

**Why the other options are wrong:**
- A: 0.64 is σ², not σ(1 − σ).
- B: 0.2 is only (1 − σ); the derivative also multiplies by σ.
- C: Factors below 1 make the product smaller, not larger.
- D: The output and the derivative are different quantities.

**Sources:** SRC-321. **Revisit:** m08_learning_notes.md Lesson 1.2. **Pattern evidence (not an answer key):** GATE2024-Q033.

### 22. IT-12221 · S1.C.4.04 · application · D3 / L3 · STANDARD

**Question.** A fully connected network has 6 inputs, one hidden layer of 5 neurons and 2 output neurons, with a bias on every neuron. How many trainable parameters does it have?

- A. 42
- B. 37
- C. 60
- D. 40
- E. 47

**Answer: E** (4-option form: A). 47

**Explanation.** Hidden layer: 6 × 5 + 5 = 35. Output layer: 5 × 2 + 2 = 12. Total = 35 + 12 = 47 (weights and biases stored per layer, SRC-123; method in Lesson 1.4).

**Why the other options are wrong:**
- A: 42 adds only one bias per layer instead of one per neuron.
- B: 37 forgets the output layer's weights or biases in the sum.
- C: 60 multiplies 6 × 5 × 2 instead of summing layer by layer.
- D: 40 counts only the weights (30 + 10) and forgets the 7 biases.

**Sources:** SRC-123. **Revisit:** m08_learning_notes.md Lesson 1.4. **Pattern evidence (not an answer key):** GATE2026-Q056.

### 23. IT-12222 · S1.C.4.04 · application · D3 / L3 · STANDARD

**Question.** A credit model's network is 20 inputs → 10 hidden → 1 output, with biases. The team widens the hidden layer to 20 neurons. By how many parameters does the model grow?

- A. 220
- B. 210
- C. 10
- D. 231
- E. 200

**Answer: A** (4-option form: D). 220

**Explanation.** Before: (20 + 1) × 10 + (10 + 1) × 1 = 210 + 11 = 221. After: (20 + 1) × 20 + (20 + 1) × 1 = 420 + 21 = 441. Growth = 441 − 221 = 220 (Lesson 1.4; SRC-123).

**Why the other options are wrong:**
- B: 210 counts only the first layer's growth and misses the 10 new output weights.
- C: 10 counts only the new neurons, not their parameters.
- D: 231 does not follow from the two totals (221 and 441).
- E: 200 counts only the new input weights and misses the biases and output weights.

**Sources:** SRC-123. **Revisit:** m08_learning_notes.md Lesson 1.4.

### 24. IT-12223 · S1.C.4.06 · application · D3 / L3 · STANDARD

**Question.** A decoder is generating the 7th token of a reply. Under masked self-attention, which positions may that token attend to?

- A. Positions 7 onwards only
- B. None; it uses no attention
- C. Positions 1 to 7 only
- D. Position 6 only
- E. Every position in the reply

**Answer: C** (4-option form: B). Positions 1 to 7 only

**Explanation.** In the decoder a mask ensures each position can attend only to earlier positions (and itself), so predictions depend only on what came before (SRC-057).

**Why the other options are wrong:**
- A: Later positions are exactly what the mask hides.
- B: Decoder layers use masked self-attention.
- D: Attention is not limited to the immediately previous token.
- E: Seeing every position would reveal future tokens.

**Sources:** SRC-057. **Revisit:** m08_learning_notes.md Lesson 1.6.

### 25. IT-12224 · S1.C.4.08 · application · D3 / L3 · STANDARD

**Question.** A BPE tokeniser starts from single characters. In its training text, the adjacent pair (e, r) occurs 40 times, (l, o) 25 times and (o, w) 30 times. What does the next training step do?

- A. Merge all three pairs at the same time
- B. Merge (e, r) into one new symbol "er"
- C. Remove the least frequent pair from the text
- D. Split every word back into single bytes
- E. Merge (l, o), the first pair in the text

**Answer: B** (4-option form: C). Merge (e, r) into one new symbol "er"

**Explanation.** BPE repeatedly merges the most frequent adjacent pair of symbols into a new vocabulary symbol until the target vocabulary size is reached (Lesson 1.8; BPE segmentation from SRC-312). (e, r) is the most frequent pair here.

**Why the other options are wrong:**
- A: The standard procedure merges one pair per step and recounts.
- C: BPE adds merged symbols; it does not delete text.
- D: Training builds larger symbols; it does not split back.
- E: BPE picks the most frequent pair, not the first one seen.

**Sources:** SRC-312. **Revisit:** m08_learning_notes.md Lesson 1.8.

### 26. IT-12225 · S1.C.4.09 · application · D3 / L3 · STANDARD

**Question.** Two sentence embeddings are a = (1, 2, 2) and b = (2, 1, 2). What is their cosine similarity?

- A. 8/3
- B. 2/3
- C. 0
- D. 8/9
- E. 1

**Answer: D** (4-option form: A). 8/9

**Explanation.** a·b = 1×2 + 2×1 + 2×2 = 8. ‖a‖ = √(1 + 4 + 4) = 3 and ‖b‖ = 3. Cosine = 8 / (3 × 3) = 8/9 (formula from SRC-124).

**Why the other options are wrong:**
- A: 8/3 divides by one norm only.
- B: 2/3 does not follow from the dot product 8 and norms 3 and 3.
- C: Cosine 0 needs a dot product of 0.
- E: Cosine 1 needs the vectors to point the same way; these differ.

**Sources:** SRC-124. **Revisit:** m08_learning_notes.md Lesson 1.9.

### 27. IT-12226 · S1.C.4.10 · application · D3 / L3 · STANDARD

**Question.** During fine-tuning, why is a small learning rate usually used for the pre-trained layers?

- A. Their weights are already good and should change gently
- B. Small rates make the new output layer train from scratch
- C. It turns fine-tuning into pre-training on the new data
- D. Large rates are not allowed by any deep-learning library
- E. A small rate prevents the model from seeing new data

**Answer: A** (4-option form: D). Their weights are already good and should change gently

**Explanation.** Pre-trained parameters already encode useful features, so generally only a small learning rate is needed to fine-tune them, while the new output layer may use a larger one (SRC-316). A large rate risks overwriting what was learned.

**Why the other options are wrong:**
- B: The output layer is trained from scratch whatever the rate of other layers.
- C: Fine-tuning remains fine-tuning; it starts from pre-trained weights.
- D: Libraries allow any learning rate; this is a design choice.
- E: The learning rate does not control which data the model sees.

**Sources:** SRC-316. **Revisit:** m08_learning_notes.md Lesson 1.10.

### 28. IT-12227 · S1.C.4.07 · scenario · D3 / L4 · CHALLENGING

**Question.** A bank wants to label each incoming customer email with one of 8 departments. It has 15,000 labelled emails and wants fast, cheap inference. Which architecture is the most natural fit?

- A. A plain perceptron on the raw email text
- B. An encoder-decoder model translating each email
- C. A fine-tuned encoder-only classification model
- D. A decoder-only model generating a free-text answer
- E. A CNN trained on photographs of the emails

**Answer: C** (4-option form: C). A fine-tuned encoder-only classification model

**Explanation.** The output is one label for a given text, so an encoder-only model that reads the input in both directions and is fine-tuned with one extra output layer fits naturally (SRC-127; choice rules in Lesson 1.7).

**Why the other options are wrong:**
- A: A single perceptron cannot read raw text and is limited to linear boundaries.
- B: There is nothing to translate; the task is classification.
- D: Generating free text is unnecessary when only a label is needed, and costs more.
- E: The emails are text; image models are the wrong tool.

**Sources:** SRC-127. **Revisit:** m08_learning_notes.md Lesson 1.7.

### 29. IT-12228 · S1.C.4.07 · scenario · D4 / L4 · CHALLENGING

**Question.** A team must convert long Hindi circulars into short English summaries. A colleague insists only a BERT-style encoder can do this. Which assessment is best?

- A. Correct: encoders are the only models that generate text
- B. Correct: BERT translates and summarises without any decoder
- C. Use an LSTM only, since Transformers cannot handle Hindi
- D. Use a CNN, since summaries are spatial patterns in text
- E. Text-in, text-out suits an encoder-decoder or decoder model

**Answer: E** (4-option form: B). Text-in, text-out suits an encoder-decoder or decoder model

**Explanation.** Summarising and translating are text-to-text tasks: an encoder-decoder such as T5 (SRC-317) or a generative decoder-only model fits. BERT is an encoder that produces representations; it does not generate free text (SRC-127).

**Why the other options are wrong:**
- A: Encoders produce representations; generation is done by a decoder.
- B: BERT alone has no decoder to produce the summary text.
- C: Transformers handle any language their tokeniser covers.
- D: CNNs are not the natural choice for summarisation.

**Sources:** SRC-317, SRC-127. **Revisit:** m08_learning_notes.md Lesson 1.7.

### 30. IT-12229 · S1.C.4.08 · scenario · D4 / L4 · CHALLENGING

**Question.** A bank estimates LLM costs for a chatbot that answers in English and Hindi, assuming one token per word in both languages. Which critique is most accurate?

- A. Token counts depend only on the number of sentences
- B. Tokens per word vary by model and language; measure them
- C. Correct: every tokeniser maps one word to exactly one token
- D. Costs are charged per character, so tokens are irrelevant
- E. Hindi will always use fewer tokens than English, so halve it

**Answer: B** (4-option form: C). Tokens per word vary by model and language; measure them

**Explanation.** A token can be a word, part of a word, a character or a byte, and how much text a token covers depends on the model and the language (SRC-107). Cost and limits are counted in tokens, so token counts should be measured per language with the actual tokeniser.

**Why the other options are wrong:**
- A: Token counts depend on the text and the tokeniser, not just the sentence count.
- C: Subword tokenisers often split one word into several tokens.
- D: LLM usage is typically counted in tokens, not characters (M09).
- E: There is no rule that Hindi always needs fewer tokens; it often needs more on tokenisers trained mostly on English.

**Sources:** SRC-107. **Revisit:** m08_learning_notes.md Lesson 1.8.

### 31. IT-12230 · S1.C.4.10 · scenario · D4 / L4 · CHALLENGING

**Question.** A bank has 2,500 labelled images of altered and genuine cheques. Training a CNN from scratch overfits badly. What is the most sensible next step?

- A. Train from scratch for many more epochs at a high rate
- B. Pre-train a new model from zero on the 2,500 images
- C. Switch to a decoder-only language model for the images
- D. Fine-tune a pre-trained CNN with a new 2-class head
- E. Remove the labels and cluster the images instead

**Answer: D** (4-option form: C). Fine-tune a pre-trained CNN with a new 2-class head

**Explanation.** Transfer learning reuses knowledge from a source dataset: copy a pre-trained network, replace the output layer with one for the target classes, and fine-tune with a small learning rate, optionally freezing early layers (SRC-316). This suits small labelled datasets.

**Why the other options are wrong:**
- A: More epochs on too little data worsens overfitting.
- B: Pre-training needs large data; 2,500 images is the small-data problem itself.
- C: Text-generation models are not built for image classification.
- E: Dropping the labels discards the information the task needs.

**Sources:** SRC-316. **Revisit:** m08_learning_notes.md Lesson 1.10.
