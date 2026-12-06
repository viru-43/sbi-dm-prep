# Module M08: Neural Networks, Deep Learning, Transformers, Tokenisation and Embeddings (learning notes)

**Course:** SBI Deputy Manager (Data Scientist) personal study course, Professional Knowledge paper
**Module:** M08. Position 8 of 21 in the canonical order; in Phase 2 of the recommended study sequence (see `course_structure.md` §5.2)
**Official scope:** Section i, subsection S1.C "Machine Learning and Deep Learning": bullet S1.C.4 (11 microtopics)
**Version:** module v1 (draft), 5 December 2026. Built to the M09 pilot v1.1 standard.
**Status:** DRAFT_FOR_REVIEW. The academic package v1.1.1 governs. The official SBI syllabus (SRC-001) is the final authority.

---

## How to use these notes

1. **Start from zero.** This module assumes no prior knowledge of neural networks. Every term (neuron, weight, activation, token, embedding) is defined the first time it is used.
2. **Study one lesson at a time.** Each lesson is one microtopic and carries its ID, for example `S1.C.4.06`. Each lesson tells you what to learn, explains the idea, works an example with no-calculator numbers, and ends with exam takeaways.
3. **Finish the unit.** The unit ends with a comparison table, misconceptions, banking applications and a revision summary.
4. **Only then practise.** Open `m08_practice_questions.json` and take the practice set PS-M08-U1. Check answers in `m08_answer_key.md` only after you finish the set.
5. **Log every miss** with an error tag (`CONCEPT_GAP`, `CONFUSION_BETWEEN_SIMILAR_TERMS`, `MISREAD_QUESTION`, `CALCULATION_SLIP`, `TIME_PRESSURE_GUESS`, `OVERTHINKING_CHANGED_CORRECT`, `OUT_OF_SYLLABUS_UNKNOWN`). These tags come from `revision_rules.json`.

**References to other modules.** Mentions of other modules (for example "gradient descent in M07" or "RAG in M10") are pointers for context only. Nothing here requires you to study another module first. Where this module uses an idea from M07 (loss, gradient descent, overfitting), it explains it again briefly.

**If you have already studied M09.** M09's foundations bridge (Unit 0, `BR-M09`) previewed eight of this module's topics (Bridge 0.2 to 0.9). The lessons below are the **full** lessons for those topics: each one names its bridge section, repeats its core ideas and then goes further (the parts the bridge marked "Leave for M08"). Nothing here contradicts the bridge, and you lose nothing if you have not studied M09.

### Label legend

| Label | Meaning |
|---|---|
| `[FACT · SRC-xxx]` | Stated in the cited source, which was actually inspected. IDs resolve in `academic-handoff/source_register.csv` or, for SRC-312 onward, in `m08_source_additions.csv` until they are merged. |
| `[EXPLANATION]` | The author's teaching explanation. It is consistent with the cited sources, but the wording, analogy or simplification is the author's own. |
| `[ILLUSTRATIVE]` | An invented example: the numbers, banks and scenarios are made up for teaching. They are not real data or claims about SBI. |
| `[DERIVED]` | Arithmetic on given numbers. |
| `[VERSIONED as of 2026-12-05]` | A fast-moving fact (library defaults, version numbers). Re-check before relying on it. |
| `[DESIGN]` | A course choice, not a fact about the exam. |
| `[HYPOTHESIS]` | An untested inference about the SBI exam. |
| `[FLAG]` | The point is not fully supported by an inspected source. Treat it with caution. |

**Classification badges.** Each lesson heading shows the package classification: `EXPLICIT` (term named in the DM bullet), `IMPLIED` (a necessary part of a named term), `SUPPORTING` (needed background, not named for DM), and `OPTIONAL · MANAGER SYLLABUS` (named only in the Manager syllabus; never required for DM readiness).

**How the sources were read.** `[DESIGN]` New sources for this module (SRC-312 to SRC-323) were read with a web-fetch tool that returns quoted passages and a summary of the page, not a line-by-line reading; arXiv papers were read at abstract level only. Register entries reused from the M09 pilot (SRC-057, SRC-058, SRC-060, SRC-107, SRC-123, SRC-124, SRC-125, SRC-127, SRC-128) are cited only for what their register notes record. Library documentation (PyTorch, scikit-learn) is cited for the **concept**; other libraries may use different names or defaults.

### Exam facts that frame this module

- `[FACT · SRC-001]` The Professional Knowledge paper has 60 questions, 100 marks and 75 minutes. Section i (Programming, Data Science & Machine Learning Fundamentals) has 15 questions and 25 marks. There is no negative marking and **no calculator**, so every worked example here uses numbers you can handle by hand.
- `[FACT · SRC-001]` The DM bullet ends with the word **"overview"**. The package ceilings for this bullet are L2 to L4: recognise, explain, apply simple counts, and (for model families, tokenisation and transfer learning) choose between options. Nothing here asks you to derive backpropagation.
- `[FACT · research_findings.md §3]` External papers (GATE DA 2024 to 2026) contain questions on the sigmoid derivative, ReLU, perceptron updates, gradients through ReLU units and parameter counts in small networks. They are pattern evidence only, not answer keys. GATE is deeper than the DM syllabus; this module stays at the DM ceilings.
- `[HYPOTHESIS]` DM questions here are likely to test definitions (activation ranges, encoder vs decoder, BPE vs word tokenisation) and one small count (parameters, cosine similarity). Lessons 1.4 and 1.9 practise those counts.
- `[DESIGN]` SBI publishes no topic weightage. Nothing in these notes claims how many questions a topic will get.

---

## Module map

| Unit | Official bullet (verbatim, SRC-001) | Lessons (microtopic IDs, in teaching order) | Est. minutes (package) |
|---|---|---|---|
| 1 | S1.C.4 "Neural networks, deep learning, transformers, tokenisation and embeddings - overview" | S1.C.4.01, .02, .03, .04, .05, .06, .07, .08, .09, .10 (.11 optional) | 156 |
| | **Total** | **11 microtopics**: 10 core (5 explicit, 5 implied), 1 optional Manager-syllabus (S1.C.4.11) | **156** (150 core + 6 optional) |

`[DESIGN]` **Teaching order** follows the ID order, which already runs from a single neuron to whole architectures and then to text-specific ideas (tokens, embeddings, transfer).

`[DESIGN]` **Prerequisites statement.** The package prerequisite graph (`official_syllabus.json` → `prerequisite_graph_design_D03`) gives S1.C.4 the prerequisite S1.C.1 (machine-learning types, M07). From S1.C.1 this module uses only three ideas: supervised vs self-supervised learning, a loss function, and one gradient-descent step. Each is explained again where it is used (Lessons 1.3 and 1.10). M07 teaches them in full; you do not need it before this module.

| Bridge section in M09 | Full lesson here |
|---|---|
| Bridge 0.2 Neurons, weights, bias and layers | Lesson 1.1 (S1.C.4.01) |
| Bridge 0.4 Softmax | Lesson 1.2 (S1.C.4.02) |
| Bridge 0.3 Training: loss, gradient descent and backpropagation | Lesson 1.3 (S1.C.4.03) |
| Bridge 0.5 Transformers and self-attention | Lesson 1.6 (S1.C.4.06) |
| Bridge 0.6 Encoder-only, decoder-only, encoder-decoder | Lesson 1.7 (S1.C.4.07) |
| Bridge 0.7 Tokens and tokenisation | Lesson 1.8 (S1.C.4.08) |
| Bridge 0.8 Embeddings and cosine similarity | Lesson 1.9 (S1.C.4.09) |
| Bridge 0.9 Pre-training and fine-tuning | Lesson 1.10 (S1.C.4.10) |

`[DESIGN]` Suggested schedule at 15.5 hours a week: about 4 weekday lesson blocks for the notes and 1 practice block for the set. About one week of weekday lesson time.

---
## Unit 1. Neural networks, deep learning, transformers, tokenisation and embeddings (S1.C.4)

**Official bullet (verbatim, SRC-001):** "Neural networks, deep learning, transformers, tokenisation and embeddings - overview"

### Unit learning objectives

By the end of this unit you should be able to:

1. Describe a neuron, its weights and bias, and how neurons form layers; explain what a perceptron is.
2. Recognise sigmoid, tanh, ReLU, Leaky ReLU and softmax, their output ranges, and why sigmoid-heavy deep networks suffer vanishing gradients.
3. Describe the training loop (forward pass, loss, backpropagation, update) and contrast batch, stochastic, mini-batch gradient descent and Adam.
4. Count the parameters of a small fully connected network by hand.
5. Explain at concept level what CNNs (convolution, pooling) and RNNs/LSTMs (sequence modelling) do.
6. Explain self-attention, multi-head attention, positional encoding, and the encoder and decoder of a Transformer.
7. Choose between encoder-only, decoder-only and encoder-decoder models for a task.
8. Explain word vs subword tokenisation (BPE, WordPiece, SentencePiece), tokens vs words and vocabulary size.
9. Explain static, contextual and sentence embeddings, dimensionality, and compute cosine similarity.
10. Explain transfer learning, and choose between pre-training, fine-tuning and using a model as it is.

### The big picture

```mermaid
flowchart LR
    A[Neuron: weights, bias, activation] --> B[Layers: fully connected network]
    B --> C[Training: forward, loss, backprop, update]
    B --> D[Specialised architectures]
    D --> D1[CNN: images, local patterns]
    D --> D2[RNN / LSTM: sequences, step by step]
    D --> D3[Transformer: attention over all positions]
    D3 --> E[Encoder-only / decoder-only / encoder-decoder]
    F[Text] --> G[Tokenisation: subword tokens] --> H[Embeddings: vectors] --> D3
    E --> I[Pre-training then fine-tuning: transfer learning]
```

---

### Lesson 1.1 · S1.C.4.01 · Neural network basics: perceptron, neuron, weights, bias, layers · `EXPLICIT` · P1 · max L2

**Bridge link.** This is the full lesson for **Bridge 0.2** in M09 (neurons, weights, bias and layers). The bridge's core idea is repeated below, then extended with the perceptron and with how layers are connected.

**Learning objectives**
- Describe what one neuron computes (L1).
- Explain the roles of weights, bias, layers and the perceptron (L2).

**Concept**

`[FACT · SRC-123]` A multi-layer perceptron (MLP) has an **input layer**, one or more **hidden layers** and an **output layer**. Each neuron in a hidden layer transforms the values from the previous layer with a weighted linear sum followed by a non-linear **activation function**. The learned **weights** and **biases** (intercepts) are stored per layer.

`[EXPLANATION]` One neuron in plain words: multiply each input by its weight, add them up, add the bias, then pass the result through an activation function. A **weight** says how strongly an input pushes the neuron up or down. The **bias** shifts the result, so the neuron can activate even when all inputs are zero. Weights and biases are the network's **parameters**: the numbers training adjusts.

`[EXPLANATION]` The **perceptron** is the simplest neural unit, historically the first: a single neuron with a step activation that outputs 1 if the weighted sum plus bias is at least 0, and 0 otherwise. It separates two classes with a straight line (a hyperplane). When it misclassifies an example during training, its weights are nudged towards the correct answer. A single perceptron can only learn linearly separable patterns; stacking neurons in hidden layers with non-linear activations removes that limit (Lesson 1.2).

`[FACT · SRC-320]` "MLPs are universal approximators": with enough hidden units they can represent essentially any function, "though actually learning that function is the hard part."

**How it works**

```text
z = w₁x₁ + w₂x₂ + … + wₙxₙ + b      (weighted sum plus bias)
output = activation(z)              (e.g. ReLU, sigmoid, step for a perceptron)
fully connected layer: every neuron receives every output of the previous layer
```

**Worked example** `[ILLUSTRATIVE]`

A credit-screening neuron has inputs x₁ = 4 (years of employment, scaled) and x₂ = 1 (has existing loan), weights w₁ = 0.5 and w₂ = −2, and bias b = 1.
- z = 0.5 × 4 + (−2) × 1 + 1 = 2 − 2 + 1 = **1**.
- With a step activation (perceptron): z ≥ 0 → output **1**. With ReLU: output **1**. With z = −1 instead, the perceptron outputs 0 and ReLU outputs 0.

**Key terms**

| Term | Meaning |
|---|---|
| Neuron (unit) | Weighted sum of inputs plus bias, passed through an activation |
| Weight | Learned multiplier for one input |
| Bias | Learned constant added to the weighted sum |
| Layer | A group of neurons that all receive the same inputs |
| Hidden layer | Any layer between input and output |
| Perceptron | Single neuron with a step activation; a linear binary classifier |
| Fully connected (dense) layer | Every neuron connected to every neuron of the previous layer |

**Common mistakes**
- Counting the input layer as a layer of neurons with weights. Inputs are just the data; weights sit on the connections into the next layer.
- Thinking the bias is optional decoration. Without it every decision boundary must pass through the origin.
- Thinking one perceptron can learn any pattern. It is limited to linearly separable classes.

**Exam takeaways**
- Neuron = activation(Σ wᵢxᵢ + b). Parameters = weights + biases.
- Perceptron = one neuron + step function = linear classifier.
- Input → hidden → output layers; "deep" means several hidden layers.

---

### Lesson 1.2 · S1.C.4.02 · Activation functions: sigmoid, tanh, ReLU, Leaky ReLU, softmax; vanishing gradient · `IMPLIED` · P2 · max L3

**Bridge link.** **Bridge 0.4** in M09 covered softmax only. This lesson repeats softmax and adds the other activations and the vanishing-gradient problem that the bridge left for M08.

**Learning objectives**
- State the output range of each activation (L1).
- Explain why non-linear activations are needed and why softmax is used for multi-class outputs (L2).
- Choose an activation for a hidden layer or output layer, and explain vanishing gradients (L3).

**Concept**

`[FACT · SRC-320]` Without activation functions an MLP collapses into a linear model, because "an affine function of an affine function is itself an affine function". With a non-linear activation in place, "it is no longer possible to collapse our MLP into a linear model".

`[FACT · SRC-320]` **ReLU** returns the maximum of its input and 0. Its derivatives "are particularly well behaved: either they vanish or they just let the argument through", and it "mitigated the well-documented problem of vanishing gradients". The **sigmoid** maps inputs to the interval **(0, 1)**. **tanh** maps inputs to the interval **between −1 and 1** and is symmetric about the origin.

`[FACT · SRC-319]` **Leaky ReLU** is LeakyReLU(x) = max(0, x) + negative_slope × min(0, x): x for x ≥ 0 and a small slope times x otherwise. `[VERSIONED as of 2026-12-05]` In PyTorch the default negative_slope is 0.01.

`[EXPLANATION]` Leaky ReLU exists because a plain ReLU outputs exactly 0 for every negative input, so its gradient there is 0; a neuron that only ever receives negative inputs stops learning ("dying ReLU"). The small negative slope keeps a little gradient flowing.

`[FACT · SRC-123]` For multi-class output, the network applies **softmax**: softmax(z)ᵢ = exp(zᵢ) / Σₗ exp(zₗ). Each output is a probability between 0 and 1, and the outputs sum to 1.

`[FACT · SRC-321]` In a deep network, forward activations and backward gradients pass through a **product** over the layers, so signals can "vanish exponentially to zero or explode exponentially to infinity". The derivative of the sigmoid is at most 1/4, so with sigmoid activations every layer shrinks the gradient: this is the **vanishing-gradient** problem.

`[EXPLANATION]` The sigmoid's derivative is σ(z) × (1 − σ(z)). It is largest (0.25) at z = 0, where σ = 0.5, and close to 0 when σ is near 0 or 1 (the neuron is "saturated"). Multiplying many numbers ≤ 0.25 makes the gradient reaching the early layers tiny, so those layers barely learn. ReLU's derivative is exactly 1 for positive inputs, which is why ReLU-family activations are the usual choice for hidden layers of deep networks.

**How it works**

| Activation | Formula (idea) | Output range | Typical use |
|---|---|---|---|
| Step (perceptron) | 1 if z ≥ 0 else 0 | {0, 1} | Historical perceptron |
| Sigmoid | 1 / (1 + e^(−z)) | (0, 1) | Binary output probability |
| tanh | (e^z − e^(−z)) / (e^z + e^(−z)) | (−1, 1), zero-centred | Older hidden layers, RNNs |
| ReLU | max(0, z) | [0, ∞) | Default hidden layers |
| Leaky ReLU | z if z ≥ 0 else a·z (small a) | (−∞, ∞) | Hidden layers; avoids dead units |
| Softmax | exp(zᵢ) / Σ exp(zₗ) | Each in (0, 1), sum = 1 | Multi-class output layer |

**Worked example** `[ILLUSTRATIVE]`
- Inputs z = −3, 0, 2. ReLU → 0, 0, 2. Leaky ReLU (slope 0.01) → −0.03, 0, 2.
- A sigmoid neuron outputs 0.9. Its local derivative is 0.9 × 0.1 = **0.09**. Through 3 such layers the gradient is multiplied by about 0.09 × 0.09 × 0.09 ≈ 0.0007: that is vanishing.
- A 4-class output layer uses softmax so the four outputs are probabilities that add to 1; a binary output can use a single sigmoid.

**Key terms**

| Term | Meaning |
|---|---|
| Activation function | Non-linear function applied to a neuron's weighted sum |
| Saturation | Region where the activation is flat, so its gradient is near 0 |
| Vanishing gradient | Gradients shrink layer by layer until early layers stop learning |
| Exploding gradient | Gradients grow layer by layer and training becomes unstable |
| Logits | Raw scores before softmax |

**Common mistakes**
- Saying tanh outputs (0, 1). That is the sigmoid; tanh outputs (−1, 1).
- Using softmax for a hidden layer or for independent yes/no labels. Softmax is for one-of-many output classes.
- Thinking ReLU has no gradient problems at all. Its gradient is 0 for negative inputs (Leaky ReLU fixes this).

**Exam takeaways**
- Sigmoid (0, 1); tanh (−1, 1); ReLU [0, ∞); Leaky ReLU lets negatives through with a small slope; softmax outputs sum to 1.
- Without non-linear activations, any depth collapses to a linear model.
- Sigmoid derivative ≤ 0.25 → products shrink → vanishing gradient; ReLU-family helps.

---

### Lesson 1.3 · S1.C.4.03 · Forward pass, loss, backpropagation and gradient descent variants (SGD, mini-batch, Adam) - overview · `IMPLIED` · P2 · max L2

**Bridge link.** This is the full lesson for **Bridge 0.3** in M09 (training: loss, gradient descent and backpropagation). The four-step training loop from the bridge is repeated, then the variants of gradient descent that the bridge left for M08 are added.

**Learning objectives**
- Name the four steps of the training loop (L1).
- Explain the difference between batch, stochastic and mini-batch gradient descent and what Adam adds (L2).

**Concept**

`[FACT · SRC-123]` A network is trained by **backpropagation**: it computes how much each weight contributed to the error (the gradient of the loss) and updates the weights by gradient descent, moving each weight a small step against its gradient (the step size is the learning rate). For classification, the loss minimised is **cross-entropy**.

`[EXPLANATION]` The training loop in four steps:
1. **Forward pass:** feed examples through the network and get predictions.
2. **Loss:** measure how wrong the predictions are (one number; lower is better).
3. **Backpropagation:** working backwards from the output layer, compute the gradient of the loss for every weight, using the chain rule.
4. **Update:** move every weight a small step against its gradient: w ← w − learning rate × gradient. Repeat.

`[FACT · SRC-303]` The **batch size** decides how many examples are used per update: full-batch uses all examples; **stochastic gradient descent (SGD)** uses one example per update; **mini-batch** SGD uses a small batch (for example 10 to 1,000). An **epoch** means the model has seen every training example once.

`[FACT · SRC-318]` **Adam** is "an algorithm for first-order gradient-based optimization of stochastic objective functions", "based on adaptive estimates of lower-order moments of the gradients". It "has little memory requirements" and is "well suited for problems that are large in terms of data and/or parameters", and its hyper-parameters "typically require little tuning".

`[EXPLANATION]` In plain words, Adam keeps a running average of recent gradients (like momentum) and of their squared size, and uses them to give **each weight its own adaptive step size**. Weights with consistently large gradients take smaller steps; rarely updated weights take relatively larger ones. It still needs a learning rate.

**How it works**

| Variant | Examples per update | Updates per epoch (N examples, batch B) | Character |
|---|---|---|---|
| Batch (full) gradient descent | All N | 1 | Smooth but slow and memory-heavy |
| Stochastic (SGD) | 1 | N | Noisy, cheap per step |
| Mini-batch | B | N / B | The usual compromise |
| Adam | Usually mini-batches | N / B | Adaptive per-weight step sizes |

**Worked example** `[ILLUSTRATIVE]` 12,000 training transactions, mini-batch size 100: 12,000 / 100 = **120** weight updates per epoch. Ten epochs = 1,200 updates. With full-batch gradient descent the same ten epochs give only 10 updates; with pure SGD, 120,000.

**Key terms**

| Term | Meaning |
|---|---|
| Forward pass | Computing outputs from inputs with the current weights |
| Backpropagation | Computing all weight gradients backwards through the layers (chain rule) |
| Epoch | One full pass over the training data |
| Batch size | Examples used per weight update |
| Adam | Optimiser with adaptive per-weight step sizes from gradient moment estimates |

**Common mistakes**
- Thinking backpropagation is the optimiser. Backpropagation computes gradients; gradient descent (or Adam) uses them to update weights.
- Mixing up epoch and iteration. An iteration is one update; an epoch is one pass over all data.
- Thinking Adam removes the learning rate. It adapts step sizes but still has one.

**Exam takeaways**
- Forward → loss → backprop (gradients) → update. Repeat.
- SGD = 1 example, mini-batch = small batch, batch = all data. Updates per epoch = N / batch size.
- Adam = adaptive moment estimates, per-weight steps, little tuning.

---

### Lesson 1.4 · S1.C.4.04 · Parameter counting in fully connected networks · `IMPLIED` · P2 · max L3

**Learning objectives**
- State the parameter count of one dense layer (L1).
- Explain why biases are counted per neuron (L2).
- Count the parameters of a small network by hand (L3).

**Concept**

`[FACT · SRC-123]` An MLP stores its learned weights and biases per layer (in scikit-learn, `coefs_` holds the weight matrices and `intercepts_` the bias vectors). `[EXPLANATION]` A dense layer with n inputs and m neurons has an n × m weight matrix (one weight per connection) and m biases (one per neuron). So:

```text
parameters of one dense layer = n × m + m = (n + 1) × m
total = sum over all layers (input layer has no parameters)
bias-free network: drop the "+ m" terms
```

`[EXPLANATION]` Parameter counts matter because each parameter is a number to store and to train. M09 Lesson 1.2 uses the same idea at a much larger scale (billions of parameters).

**Worked example** `[ILLUSTRATIVE]` A network for card-fraud scoring: 10 input features → hidden layer of 8 → hidden layer of 4 → 1 output.
- Layer 1: 10 × 8 + 8 = 80 + 8 = **88**.
- Layer 2: 8 × 4 + 4 = 32 + 4 = **36**.
- Output: 4 × 1 + 1 = **5**.
- Total = 88 + 36 + 5 = **129**. `[DERIVED]` Without biases: 80 + 32 + 4 = 116.

**Key terms**

| Term | Meaning |
|---|---|
| Weight matrix | n × m weights connecting n inputs to m neurons |
| Bias vector | One bias per neuron in the layer |
| Trainable parameters | All weights and biases that training updates |

**Common mistakes**
- Counting the input features as parameters.
- Forgetting the biases, or adding one bias per layer instead of per neuron.
- Multiplying all layer sizes together (10 × 8 × 4 × 1) instead of summing layer by layer.

**Exam takeaways**
- Dense layer: (inputs + 1) × neurons. Sum layer by layer. Bias-free: inputs × neurons.

---

### Lesson 1.5 · S1.C.4.05 · Deep learning overview: CNN (convolution, pooling) and RNN/LSTM (sequence modelling) at concept level · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Name what convolution, pooling, RNNs and LSTMs do (L1).
- Explain which kind of data each architecture suits and why (L2).

**Concept**

`[FACT · SRC-323]` "Convolutional layers perform the core operation of CNNs using filters/kernels that slide across the input to produce feature maps." Each output map "represents the feature the filter detects (e.g., edges, colors, patterns)". **Local connectivity** "restricts each neuron to a small region of the input", and **parameter sharing** "means every spatial position in a layer uses the same weights", so "we have fewer weights to learn". "Pooling layers downsample the feature map"; a **max-pooling** layer "selects the maximum element of the kernel window". Larger **strides** reduce the output size; **padding** can keep the output the same size as the input.

`[EXPLANATION]` A **recurrent neural network (RNN)** reads a sequence one step at a time and carries a **hidden state** from step to step, like a running memory of what it has read. The same weights are reused at every step. This suits text, transaction histories and time series, where order matters.

`[FACT · SRC-322]` In plain RNNs, "both the forward signal and the backward gradient decay rapidly over tens of steps": gradients "either explode (which gradient clipping can cap) or vanish", so long-range dependencies are hard to learn. The **LSTM** adds a memory **cell** updated by gating and addition, with three gates: the **input gate** controls how much new content is written, the **forget gate** controls how much of the cell is kept (near 1 preserves it, near 0 flushes it), and the **output gate** "controls what the rest of the network sees". An LSTM is still computed "one time step at a time", which forces sequential training.

`[EXPLANATION]` That sequential bottleneck is one reason Transformers (Lesson 1.6) replaced RNNs for most language tasks: attention lets every position look at every other position in parallel.

**How it works**

| Architecture | Built for | Key idea | Typical banking use `[ILLUSTRATIVE]` |
|---|---|---|---|
| Dense (MLP) | Fixed-length tabular features | Every input connected to every neuron | Credit score from 30 features |
| CNN | Grid data: images, also signals | Shared sliding filters + pooling | Cheque or KYC-document image checks |
| RNN | Sequences | Hidden state carried step by step | Next transaction in a customer's history |
| LSTM | Longer sequences | Gated memory cell (input, forget, output) | Multi-month transaction patterns |

**Worked example** `[ILLUSTRATIVE]` A 2 × 2 max-pooling window with stride 2 over a 4 × 4 feature map produces a 2 × 2 map. The window over values (1, 5, 3, 2) outputs **5**. A dense layer connecting a 100 × 100 grey-scale (single-channel) image to 100 neurons would need 1,000,000 weights; a convolution layer with 100 filters of size 3 × 3 needs 900 weights (plus biases), because each filter is shared across all positions.

**Key terms**

| Term | Meaning |
|---|---|
| Convolution filter (kernel) | Small weight grid slid over the input to detect one pattern |
| Feature map | Output of one filter across the input |
| Pooling | Downsampling a feature map (max or average over a window) |
| Stride / padding | Step size of the filter / border added to control output size |
| Hidden state | The RNN's running summary of the sequence so far |
| LSTM gates | Input, forget and output gates controlling the memory cell |

**Common mistakes**
- Thinking pooling has many weights to learn. Max pooling has none; it just picks the maximum.
- Saying CNNs cannot be used for anything except images. The idea applies to any grid-like or local-pattern data.
- Thinking an LSTM processes all steps in parallel like a Transformer. It is still step by step.

**Exam takeaways**
- CNN: convolution (shared filters, local patterns) + pooling (downsample). Fewer parameters than dense.
- RNN: sequential, hidden state; vanishing gradients over long sequences. LSTM: gated cell (input, forget, output) for longer memory.

---
### Lesson 1.6 · S1.C.4.06 · Transformers overview: self-attention, multi-head attention, positional encoding, encoder/decoder · `EXPLICIT` · P1 · max L3

**Bridge link.** This is the full lesson for **Bridge 0.5** in M09 (Transformers and self-attention). The bridge's description is repeated, then the query/key/value idea that the bridge left for M08 is added.

**Learning objectives**
- Name the parts of a Transformer (L1).
- Explain self-attention, multi-head attention, positional encoding and decoder masking (L2).
- Apply these ideas to explain a model's behaviour, for example why order information must be added (L3).

**Concept**

`[FACT · SRC-057]` The Transformer is built on attention mechanisms alone, with no recurrence or convolution. The original design has an **encoder** and a **decoder**. In **self-attention**, the queries, keys and values all come from the same sequence, so each position can attend to all positions in that sequence. **Multi-head attention** runs several attention operations in parallel so the model can attend to information from different representation subspaces. Because there is no recurrence, **positional encodings** are added to the input so the model knows the order of tokens. In the decoder, a **mask** ensures each position can attend only to earlier positions, so predictions depend only on what came before.

`[EXPLANATION]` **Queries, keys and values.** Each token's vector is turned into three vectors. The **query** says what this token is looking for; each **key** says what a token offers; each **value** is the content passed on. A token's query is compared with every key (a dot product: larger means more relevant), the scores are turned into weights with softmax (Lesson 1.2), and the token's new representation is the weighted average of the values. In the Transformer paper the scores are also divided by the square root of the key dimension before the softmax, to keep them in a stable range. `[FLAG]` The register records the M09 re-reading of SRC-057 sections 3, 3.1, 3.2.2, 3.2.3 and 3.5; the scaling detail is in section 3.2.1, which was not recorded as re-read, so it is given here as explanation only and no question depends on it.

`[EXPLANATION]` Self-attention in plain words: when the model builds its understanding of "bank" in "the river bank flooded", it gives more weight to "river", so it reads "bank" as a riverside, not a lender. Because every token can attend to every other token directly, distant words are one step apart (unlike an RNN), and all positions can be computed in parallel during training.

`[EXPLANATION]` Without positional encoding, self-attention treats the input as an unordered set: "customer paid bank" and "bank paid customer" would give each word the same attention inputs. Adding position information makes word order visible.

**How it works**

```text
encoder layer = multi-head self-attention → feed-forward network   (each with residual connection + normalisation)
decoder layer = masked multi-head self-attention → attention over encoder output → feed-forward network
attention(token) = Σ softmax(query · keyⱼ) × valueⱼ    over all allowed positions j
```

**Worked example** `[ILLUSTRATIVE]` Attention scores (after softmax) for the token "it" in "The bank froze the account because it was flagged": account 0.7, bank 0.2, others 0.1 in total. The new vector for "it" is mostly the value vector of "account", so the model links "it" to the account. In a decoder generating text, the token at position 5 may attend to positions 1 to 5 only; positions 6 onwards are masked.

**Key terms**

| Term | Meaning |
|---|---|
| Self-attention | Each position attends to all positions of the same sequence |
| Query / key / value | Vectors used to score relevance (query · key) and pass content (value) |
| Multi-head attention | Several attention operations in parallel, each in its own subspace |
| Positional encoding | Order information added to token vectors |
| Masked (causal) attention | A position may attend only to earlier positions |
| Encoder / decoder | Stack that reads the input / stack that generates the output |

**Common mistakes**
- Saying Transformers process tokens one at a time like RNNs during training. Attention over all positions runs in parallel.
- Thinking positional encoding is optional. Without it, word order is invisible to self-attention.
- Thinking multi-head attention means several separate models. It is several attention operations inside one layer.

**Exam takeaways**
- Attention only, no recurrence. Self-attention: Q, K, V from the same sequence. Multi-head: parallel subspaces.
- Positional encoding supplies order. Decoder masking hides future tokens.

---

### Lesson 1.7 · S1.C.4.07 · Encoder-only (BERT) vs decoder-only (GPT-style) vs encoder-decoder (T5) models · `IMPLIED` · P2 · max L4

**Bridge link.** This is the full lesson for **Bridge 0.6** in M09. The bridge's comparison table is repeated and extended with T5 and with choosing an architecture for a task, which the bridge left for M08.

**Learning objectives**
- Name an example model family for each architecture (L2).
- Explain what each architecture can see and what it is good at (L3).
- Choose an architecture for a banking task and justify it (L4).

**Concept**

`[FACT · SRC-127]` BERT ("Bidirectional Encoder Representations from Transformers") is an encoder model, pre-trained on unlabeled text using context from both left and right, and then fine-tuned for a task with one extra output layer.

`[FACT · SRC-060]` GPT-3 is an autoregressive language model: it generates text by predicting the next token from the tokens before it.

`[FACT · SRC-317]` T5 uses "a unified framework that converts all text-based language problems into a text-to-text format": every task (translation, summarisation, classification) is posed as input text in, output text out, which suits an encoder-decoder.

| Type | Sees | Typical use | Example family |
|---|---|---|---|
| Encoder-only | The whole input, both directions | Understanding: classification, entity extraction, embeddings, search | BERT (SRC-127) |
| Decoder-only | Only earlier tokens (masked) | Generating text, chat, completion | GPT-style models (SRC-060) |
| Encoder-decoder | Encoder reads the full input; decoder generates the output | Input-to-output tasks: translation, summarisation | Original Transformer (SRC-057), T5 (SRC-317) |

`[EXPLANATION]` How to choose (L4):
- The output is a **label or a vector** for a given text (complaint category, sentiment, embedding for search): an encoder-only model is efficient, because it reads the whole input in both directions and does not need to generate.
- The output is **free text** whose length is not fixed (drafting replies, chat): a decoder-only model.
- The task is **transforming one text into another** (translate a Hindi notice to English, summarise a long credit memo): encoder-decoder is the classic fit. `[EXPLANATION]` In practice large decoder-only models are also used for these tasks by putting the input in the prompt; the exam-level rule above is about the natural fit of each architecture, not the only option.

**Worked example** `[ILLUSTRATIVE]`

| Task | Natural fit | Reason |
|---|---|---|
| Route 20,000 customer emails into 8 departments | Encoder-only (e.g. a fine-tuned BERT-style model) | Needs a label, benefits from reading the whole email both ways |
| Chat assistant answering policy questions | Decoder-only | Generates open-ended text token by token |
| Summarise 30-page loan appraisal notes into one page | Encoder-decoder (e.g. T5-style) or a decoder-only LLM with the notes in the prompt | Text in, different text out |

**Key terms**

| Term | Meaning |
|---|---|
| Bidirectional | Uses context on both sides of each token |
| Autoregressive | Generates one token at a time, each conditioned on earlier tokens |
| Text-to-text | Every task framed as input text → output text (T5) |

**Common mistakes**
- Calling BERT a text generator. It is an encoder; it produces representations, not free text.
- Thinking GPT-style models see future tokens. Their attention is masked to earlier tokens.
- Treating "encoder-decoder" as the same thing as "decoder-only". Encoder-decoder has a separate stack that reads the full input.

**Exam takeaways**
- Encoder-only = BERT = understand/classify/embed. Decoder-only = GPT-style = generate. Encoder-decoder = original Transformer, T5 = text-to-text.

---

### Lesson 1.8 · S1.C.4.08 · Tokenisation: word vs subword (BPE, WordPiece, SentencePiece); tokens vs words; vocabulary · `EXPLICIT` · P1 · max L4

**Bridge link.** This is the full lesson for **Bridge 0.7** in M09. The bridge's facts about tokens are repeated, then BPE's merge procedure and vocabulary-size trade-offs, which the bridge left for M08, are added.

**Learning objectives**
- Define a token and a vocabulary (L2).
- Explain word, character and subword tokenisation and how BPE builds a vocabulary (L3).
- Judge the effect of a tokeniser choice on cost, context use and unknown words (L4).

**Concept**

`[FACT · SRC-107]` Tokens are the smallest units a language model works with. A token can be a word, part of a word, a character or a byte, and how many characters a token covers depends on the model and the language.

`[FACT · SRC-058]` Subword tokenisation methods such as BPE, WordPiece and SentencePiece keep frequent words whole and split rare words into known pieces, so the vocabulary stays compact while any word can still be represented.

`[FACT · SRC-312]` Sennrich, Haddow and Birch treat translation as "an open-vocabulary problem" and propose "encoding rare and unknown words as sequences of subword units", using "a segmentation based on the byte pair encoding compression algorithm".

`[FACT · SRC-313]` SentencePiece is "a language-independent subword tokenizer and detokenizer" that "can train subword models directly from raw sentences", without first splitting text into words.

`[EXPLANATION]` **How BPE builds its vocabulary.** Start with single characters as the vocabulary. Count every adjacent pair of symbols in the training text; merge the most frequent pair into a new symbol and add it to the vocabulary. Repeat until the vocabulary reaches the chosen size (a hyperparameter). To tokenise new text, apply the learned merges. **WordPiece** (used by BERT) works similarly but picks merges by a likelihood score rather than raw frequency, and marks word-internal pieces (for example "##ing"). SentencePiece works on the raw text stream, treating the space as an ordinary symbol, which helps languages that do not separate words with spaces.

`[EXPLANATION]` **Why not whole words?** A word-level vocabulary must be huge to cover names, spellings and inflections, and any unseen word becomes an "unknown" token. **Why not characters?** Sequences become very long and each token carries little meaning. Subwords sit in between: common words are one token, rare words are a few pieces, and nothing is unknown.

`[EXPLANATION]` **Vocabulary size trade-off.** A larger vocabulary means fewer tokens per sentence (shorter sequences, more text fits in the context window) but a bigger embedding table (more parameters). A smaller vocabulary means more tokens per sentence. Text in languages or scripts that were rare in the tokeniser's training data usually splits into more tokens, so the same message can cost more tokens in, say, Hindi than in English for a given model.

**Worked example** `[ILLUSTRATIVE]` Training text: "low lower lowest". Characters: l, o, w, e, r, s, t. The most frequent pair is (l, o) → merge to "lo"; next (lo, w) → "low". Now "lower" = "low" + "e" + "r" and "lowest" = "low" + "e" + "s" + "t". If (e, r) is merged next, "lower" becomes "low" + "er". An unseen word "lowering" can still be tokenised as "low" + "er" + "i" + "n" + "g": no unknown token. Exact splits always depend on the tokeniser and its training data.

**Key terms**

| Term | Meaning |
|---|---|
| Token | Unit the model reads and writes (word, subword, character or byte) |
| Vocabulary | The fixed set of tokens a tokeniser can produce |
| BPE | Byte pair encoding: repeatedly merge the most frequent symbol pair |
| WordPiece | BERT's subword method; merges chosen by likelihood |
| SentencePiece | Subword tokeniser trained directly on raw text, space as a symbol |
| OOV (out-of-vocabulary) | A word a word-level tokeniser cannot represent |

**Common mistakes**
- Assuming one token = one word. Token counts differ by model and language.
- Thinking subword tokenisers produce unknown tokens for new words. They fall back to smaller pieces.
- Thinking a bigger vocabulary is always better. It enlarges the embedding table.

**Exam takeaways**
- Word-level: huge vocabulary, OOV problem. Character-level: long sequences. Subword (BPE, WordPiece, SentencePiece): the compromise.
- BPE = start from characters, merge most frequent pair, repeat to target vocabulary size.
- Limits, cost and latency of LLMs are counted in tokens (M09).

---

### Lesson 1.9 · S1.C.4.09 · Embeddings: word embeddings (Word2Vec, GloVe), contextual embeddings, sentence embeddings, dimensionality, cosine similarity · `EXPLICIT` · P1 · max L3

**Bridge link.** This is the full lesson for **Bridge 0.8** in M09. The bridge's definition and cosine formula are repeated; GloVe, contextual vs static and sentence embeddings, and dimensionality, which the bridge left for M08, are added. M10 (RAG) refers back to this lesson.

**Learning objectives**
- Define an embedding and name Word2Vec and GloVe (L1).
- Explain static vs contextual vs sentence embeddings (L2).
- Compute cosine similarity for small vectors and interpret it (L3).

**Concept**

`[FACT · SRC-125]` Embeddings are "lower-dimensional representations of sparse data". `[FACT · SRC-128]` Word2Vec learns continuous vector representations of words and was evaluated on word-similarity tasks.

`[FACT · SRC-314]` "GloVe is an unsupervised learning algorithm for obtaining vector representations for words", trained "on aggregated global word-word co-occurrence statistics from a corpus". The Euclidean distance or cosine similarity between word vectors measures their similarity. `[VERSIONED as of 2026-12-05]` The published GloVe vectors come in 50, 100, 200 and 300 dimensions.

`[EXPLANATION]` Word2Vec and GloVe give each word **one fixed (static) vector**, whatever the sentence. "Bank" has the same vector in "river bank" and "bank loan". A **contextual embedding**, produced by a Transformer encoder such as BERT (Lesson 1.7), gives each token a vector that depends on the whole sentence, so the two "bank"s get different vectors.

`[FACT · SRC-315]` Using BERT to compare sentence pairs directly requires feeding both sentences into the network together; finding the most similar pair among 10,000 sentences needs about 50 million inference computations (about 65 hours). Sentence-BERT (SBERT) produces **sentence embeddings** that can be compared with cosine similarity, cutting this to about 5 seconds.

`[FACT · SRC-124]` **Cosine similarity** of two vectors x and y is x·y / (‖x‖ ‖y‖), the cosine of the angle between them.

`[EXPLANATION]` **Dimensionality** is the length of the vector (for example 300 for a GloVe vector, often several hundred or more for sentence embeddings). More dimensions can capture finer distinctions but cost more storage and computation; this is a trade-off, not a rule that bigger is always better. Cosine similarity ignores vector length and compares direction only: 1 = same direction, 0 = unrelated (at right angles), −1 = opposite.

**How it works**

```text
x · y   = x₁y₁ + x₂y₂ + … + xₙyₙ
‖x‖     = √(x₁² + x₂² + … + xₙ²)
cos(x,y) = (x · y) / (‖x‖ × ‖y‖)
```

**Worked example** `[ILLUSTRATIVE]` Embeddings for "loan" = (3, 4) and "credit" = (4, 3).
- Dot product = 3 × 4 + 4 × 3 = 24. Norms: √(9 + 16) = 5 and 5.
- Cosine = 24 / (5 × 5) = 24 / 25 = **0.96**: very similar.
- "loan" = (3, 4) vs "festival" = (4, −3): dot = 12 − 12 = 0 → cosine **0**, unrelated.

**Key terms**

| Term | Meaning |
|---|---|
| Embedding | Dense vector representing a token, sentence or document |
| Static (word) embedding | One vector per word regardless of context (Word2Vec, GloVe) |
| Contextual embedding | Token vector that depends on the surrounding sentence (BERT-style) |
| Sentence embedding | One vector for a whole sentence, compared by cosine (SBERT) |
| Dimensionality | Number of values in the vector |
| Cosine similarity | Angle-based similarity in [−1, 1] |

**Common mistakes**
- Saying Word2Vec gives different vectors for "bank" in different sentences. It is static.
- Thinking cosine similarity depends on vector length. Doubling a vector does not change it.
- Confusing embeddings with one-hot vectors. One-hot is sparse and huge; embeddings are dense and much shorter.

**Exam takeaways**
- Static (Word2Vec, GloVe) vs contextual (BERT) vs sentence (SBERT) embeddings.
- cos = x·y / (‖x‖‖y‖); 1 same, 0 unrelated, −1 opposite. Used for semantic search and RAG (M10).

---

### Lesson 1.10 · S1.C.4.10 · Transfer learning; pre-training vs fine-tuning - overview · `IMPLIED` · P2 · max L4

**Bridge link.** This is the full lesson for **Bridge 0.9** in M09. The bridge's two-stage picture is repeated, then the fine-tuning procedure and the choice of when to fine-tune, which the bridge left for M08, are added.

**Learning objectives**
- Define transfer learning, pre-training and fine-tuning (L2).
- Explain the fine-tuning procedure: reuse layers, replace the output layer, train with a small learning rate (L3).
- Choose between using a pre-trained model as is, fine-tuning it, or training from scratch (L4).

**Concept**

`[FACT · SRC-316]` "Transfer learning transfers knowledge learned from the source dataset to the target dataset." Fine-tuning: pre-train a source model on a source dataset; create a target model that copies all model designs and parameters except the output layer; add a new output layer sized to the target classes, randomly initialised; then train on the target dataset, where "the output layer will be trained from scratch, while the parameters of all the other layers are fine-tuned". Generally "only a small learning rate is needed" for the pre-trained layers. The earlier layers can also be **frozen** (not updated at all).

`[FACT · SRC-317]` In the T5 paper's words, transfer learning is where "a model is first pre-trained on a data-rich task before being fine-tuned on a downstream task".

`[FACT · SRC-127]` BERT is first pre-trained on unlabeled text and then fine-tuned for a specific task with just one additional output layer. `[FACT · SRC-107]` LLM pre-training is next-word prediction on a large unlabeled corpus, and a pre-trained model is not inherently good at following instructions.

`[EXPLANATION]`
- **Pre-training:** expensive, long, general. The model learns language (or visual patterns) from huge amounts of data, usually self-supervised.
- **Fine-tuning:** shorter training on a smaller, task-specific labelled dataset. It **changes the weights** (Lesson 1.3).
- **Using a model as it is** (with a prompt, M09) changes no weights.

`[EXPLANATION]` How to choose (L4):
- Few labelled examples, a task close to what the model already does → use it as it is (prompting) or fine-tune only the output layer with the rest frozen.
- A few thousand labelled examples of a specific task (for example classifying complaints into the bank's own categories) → fine-tune; it usually beats training from scratch.
- Training from scratch makes sense only with very large data and compute, or a domain unlike anything available pre-trained.
- Fine-tuning with too large a learning rate, or too long on a tiny dataset, can overwrite useful pre-trained knowledge and overfit.

**Worked example** `[ILLUSTRATIVE]` A bank has 3,000 labelled cheque images (genuine / altered). Training a CNN from scratch overfits. Instead it takes a CNN pre-trained on a large general image dataset, replaces the final layer with a 2-class output layer, freezes most early layers, and fine-tunes the rest with a small learning rate. Validation accuracy is much higher than from scratch, and training takes hours instead of weeks.

**Key terms**

| Term | Meaning |
|---|---|
| Transfer learning | Reusing knowledge from a source task for a target task |
| Pre-training | Large, general first-stage training |
| Fine-tuning | Further training of a pre-trained model on target data (changes weights) |
| Freezing | Keeping some layers' weights fixed during fine-tuning |
| Downstream task | The specific task the pre-trained model is adapted to |

**Common mistakes**
- Thinking fine-tuning trains a new model from zero. It starts from the pre-trained weights.
- Thinking prompting is a kind of fine-tuning. Prompting changes no weights (M09).
- Using the same large learning rate for pre-trained layers as for the new output layer.

**Exam takeaways**
- Pre-train (big, general, self-supervised) → fine-tune (small, specific, labelled; weights change).
- Fine-tuning recipe: copy layers, new output layer, small learning rate, optionally freeze early layers.
- Small labelled data + related task → fine-tune rather than train from scratch.

> **Optional · Manager syllabus · S1.C.4.11 · LoRA/QLoRA, RLHF and quantization** · `MANAGER_ADJACENT` · P4 · recognition only (max L2)
>
> These techniques are named only in the Manager syllabus of the same notification. They are **not required for DM readiness**, carry no DM practice questions, and are excluded from the readiness score. They are included only so that the fine-tuning picture is complete.
>
> `[EXPLANATION]` **LoRA** (low-rank adaptation) fine-tunes a large model by freezing its original weights and training small extra matrices, so far fewer parameters are updated; **QLoRA** combines this with a quantized (lower-precision) base model to save memory. **RLHF** (reinforcement learning from human feedback) further trains a model using human preference judgements, to make its answers more helpful and safe. **Quantization** stores weights with fewer bits (for example 8-bit or 4-bit instead of 16- or 32-bit) to cut memory, at some cost in accuracy.
> `[FACT · SRC-117]` Loading X billion parameters takes about 4 × X GB in float32 and about 2 × X GB in bf16/fp16; 8-bit and 4-bit quantization reduce this, trading memory against accuracy and sometimes speed. (M09 Lesson 4.5 covers this at concept level.)
> `[FLAG]` The LoRA paper was not fetched in this pass; the LoRA and RLHF lines are recognition-level explanation only.
> Recognition-level takeaway: LoRA/QLoRA = cheap fine-tuning by training small add-on matrices; RLHF = training on human preferences; quantization = fewer bits per weight.

---

### Unit 1 comparisons

| Pair | Key difference |
|---|---|
| Perceptron vs MLP | One neuron, step function, linear boundary vs layers of neurons with non-linear activations (SRC-123, SRC-320) |
| Sigmoid vs tanh | Output (0, 1) vs (−1, 1), zero-centred (SRC-320) |
| ReLU vs Leaky ReLU | 0 for negatives vs small slope for negatives (SRC-320, SRC-319) |
| Softmax vs sigmoid output | One-of-many classes, sum to 1 vs one yes/no probability (SRC-123) |
| Backpropagation vs gradient descent | Computes gradients vs uses them to update weights (SRC-123) |
| SGD vs mini-batch vs Adam | 1 example vs small batch vs adaptive per-weight steps (SRC-303, SRC-318) |
| CNN vs RNN | Shared filters over grids vs hidden state over sequences (SRC-323, SRC-322) |
| RNN vs LSTM | Plain hidden state vs gated memory cell (SRC-322) |
| RNN/LSTM vs Transformer | Step by step vs attention over all positions in parallel (SRC-322, SRC-057) |
| Encoder-only vs decoder-only | Both directions, understanding vs earlier tokens only, generation (SRC-127, SRC-060) |
| BPE vs WordPiece vs SentencePiece | Frequency merges vs likelihood merges vs raw-text training (SRC-312, SRC-058, SRC-313) |
| Static vs contextual embedding | One vector per word vs vector depends on sentence (SRC-314, SRC-127) |
| Pre-training vs fine-tuning | General, huge, self-supervised vs specific, small, labelled (SRC-316, SRC-317) |

### Unit 1 misconceptions checklist

| Misconception | Correction |
|---|---|
| "More layers without activations make a model more powerful." | Without non-linear activations, any depth is still linear (SRC-320). |
| "tanh outputs between 0 and 1." | That is the sigmoid; tanh is (−1, 1) (SRC-320). |
| "Backpropagation is an optimiser like Adam." | It computes gradients; the optimiser applies them (SRC-123). |
| "Biases are one per layer." | One per neuron (Lesson 1.4). |
| "Pooling layers learn many weights." | Max pooling has no weights (SRC-323). |
| "Transformers read text left to right like RNNs." | Attention covers all positions in parallel; only decoders mask the future (SRC-057). |
| "BERT generates chat replies." | BERT is an encoder; generation is the decoder's job (SRC-127). |
| "A token is a word." | Tokens can be words, subwords, characters or bytes (SRC-107). |
| "Word2Vec gives context-dependent vectors." | Word2Vec and GloVe are static (Lesson 1.9). |
| "Fine-tuning and prompting both change the model." | Only fine-tuning changes weights (Lesson 1.10). |

### Banking applications `[ILLUSTRATIVE]`

- **Fraud scoring on tabular features:** a small dense network (or a tree ensemble from M07); parameter count tells you model size.
- **Cheque and KYC image checks:** CNNs, usually fine-tuned from a pre-trained image model.
- **Transaction-sequence models:** LSTMs or Transformers over a customer's transaction history to flag unusual next events.
- **Complaint routing and sentiment:** a fine-tuned encoder-only model (BERT-style) gives a label per message.
- **Policy Q&A assistant:** a decoder-only LLM, often with retrieval (M10) that uses sentence embeddings and cosine similarity to find relevant circulars.
- **Hindi and regional-language text:** check token counts per language before estimating cost and context use.

### Unit 1 revision summary

- **Neuron:** activation(Σ wᵢxᵢ + b); perceptron = step activation, linear classifier; layers input → hidden → output.
- **Activations:** sigmoid (0, 1), tanh (−1, 1), ReLU [0, ∞), Leaky ReLU small negative slope, softmax sums to 1; sigmoid derivative ≤ 0.25 → vanishing gradients.
- **Training:** forward → loss → backprop → update; SGD (1), mini-batch (B), batch (all); updates per epoch = N / B; Adam adaptive per-weight steps.
- **Parameters:** dense layer (n + 1) × m; sum over layers.
- **CNN / RNN / LSTM:** shared filters + pooling; hidden state step by step; gated memory cell.
- **Transformer:** self-attention (Q, K, V), multi-head, positional encoding, decoder masking.
- **Model families:** encoder-only BERT (understand), decoder-only GPT-style (generate), encoder-decoder T5 (text-to-text).
- **Tokenisation:** subword (BPE merges, WordPiece, SentencePiece); tokens ≠ words; vocabulary size trade-off.
- **Embeddings:** static (Word2Vec, GloVe), contextual (BERT), sentence (SBERT); cosine similarity.
- **Transfer learning:** pre-train → fine-tune (new output layer, small learning rate, optional freezing).

---

## Module revision sheet (one page)

| Topic | Remember |
|---|---|
| Neuron | z = Σ wᵢxᵢ + b, output = activation(z) |
| Perceptron | Step activation; linear boundary only |
| Activation ranges | Sigmoid (0,1); tanh (−1,1); ReLU [0,∞); softmax sums to 1 |
| Vanishing gradient | Sigmoid derivative ≤ 0.25, multiplied over layers; ReLU helps |
| Training loop | Forward, loss, backprop, update |
| GD variants | Batch (all), SGD (1), mini-batch (B); Adam adaptive |
| Parameter count | Σ (inputs + 1) × neurons |
| CNN | Convolution (shared filters) + pooling (downsample) |
| RNN / LSTM | Hidden state; gates: input, forget, output |
| Transformer | Self-attention, multi-head, positional encoding, masked decoder |
| Families | BERT encoder; GPT decoder; T5 encoder-decoder |
| Tokenisation | BPE merges frequent pairs; subwords avoid OOV |
| Embeddings | Static vs contextual vs sentence; cos = x·y/(‖x‖‖y‖) |
| Transfer | Pre-train → fine-tune; new head, small learning rate, freeze |

## Sources cited in this module

Existing register entries cited: SRC-001, SRC-057, SRC-058, SRC-060, SRC-107, SRC-117, SRC-123, SRC-124, SRC-125, SRC-127, SRC-128, and SRC-303 (from `m07_source_additions.csv`, pending merge). New sources for this module: SRC-312 to SRC-323, listed in `m08_source_additions.csv` (to be merged into `academic-handoff/source_register.csv` by the register thread). See `m08_content_manifest.json` → `sources` for what each supports and how it was accessed.

*End of module M08 learning notes.*
