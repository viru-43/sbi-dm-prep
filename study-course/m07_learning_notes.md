# Module M07: Machine-Learning Core: Learning Types, Validation and Metrics (learning notes)

**Course:** SBI Deputy Manager (Data Scientist) personal study course, Professional Knowledge paper
**Module:** M07. Position 7 of 21 in the canonical order; in Phase 2 of the recommended study sequence (see `course_structure.md` §5.2)
**Official scope:** Section i, subsection S1.C "Machine Learning and Deep Learning": bullets S1.C.1, S1.C.2, S1.C.3 (30 microtopics)
**Version:** module v1 (draft), 5 December 2026. Built to the M09 pilot v1.1 standard.
**Status:** DRAFT_FOR_REVIEW. The academic package v1.1.1 governs. The official SBI syllabus (SRC-001) is the final authority.

---

## How to use these notes

1. **Start from zero.** This module assumes no prior machine-learning knowledge. Every term (feature, label, model, loss, threshold) is defined the first time it is used.
2. **Study one lesson at a time.** Each lesson is one microtopic and carries its ID, for example `S1.C.3.03`. Each lesson tells you what to learn, explains the idea, works an example with no-calculator numbers, and ends with exam takeaways.
3. **Finish the unit.** Each unit (one official bullet) ends with a comparison table, misconceptions, banking applications and a revision summary.
4. **Only then practise.** Open `m07_practice_questions.json` and take the practice set for that unit (PS-M07-U1, U2, U3). Check answers in `m07_answer_key.md` only after you finish the set.
5. **Log every miss** with an error tag (`CONCEPT_GAP`, `CONFUSION_BETWEEN_SIMILAR_TERMS`, `MISREAD_QUESTION`, `CALCULATION_SLIP`, `TIME_PRESSURE_GUESS`, `OVERTHINKING_CHANGED_CORRECT`, `OUT_OF_SYLLABUS_UNKNOWN`). These tags come from `revision_rules.json`.

**References to other modules.** Mentions of other modules (for example "neural networks in M08" or "data cleaning in M04") are pointers for context only. Nothing here requires you to study another module first.

**If you have already studied M09.** M09's foundations bridge (Unit 0, `BR-M09`) previewed two of this module's topics: learning types (Bridge 0.1, `S1.C.1.01`) and loss and gradient descent (Bridge 0.3, `S1.C.1.11`). Lessons 1.1 and 1.3 below are the full lessons for those topics. They repeat the bridge's core ideas, so you lose nothing if you have not studied M09.

### Label legend

| Label | Meaning |
|---|---|
| `[FACT · SRC-xxx]` | Stated in the cited source, which was actually inspected. IDs resolve in `academic-handoff/source_register.csv` or, for SRC-270 onward, in `m07_source_additions.csv` until they are merged. |
| `[EXPLANATION]` | The author's teaching explanation. It is consistent with the cited sources, but the wording, analogy or simplification is the author's own. |
| `[ILLUSTRATIVE]` | An invented example: the numbers, banks and scenarios are made up for teaching. They are not real data or claims about SBI. |
| `[DERIVED]` | Arithmetic on given numbers. |
| `[VERSIONED as of 2026-12-05]` | A fast-moving fact (library defaults, version numbers). Re-check before relying on it. |
| `[DESIGN]` | A course choice, not a fact about the exam. |
| `[HYPOTHESIS]` | An untested inference about the SBI exam. |
| `[FLAG]` | The point is not fully supported by an inspected source. Treat it with caution. |

**Classification badges.** Each lesson heading shows the package classification: `EXPLICIT` (term named in the DM bullet), `IMPLIED` (a necessary part of a named term), `SUPPORTING` (needed background, not named for DM), and `OPTIONAL · MANAGER SYLLABUS` (named only in the Manager syllabus; never required for DM readiness).

**How the sources were read.** `[DESIGN]` New sources for this module (SRC-284 to SRC-311) and the re-checked register entries (SRC-048 to SRC-052, SRC-126) were read with a web-fetch tool that returns quoted passages and a summary of the page, not a line-by-line reading. Each register entry says which parts were read. Where a library's documentation is cited (mostly scikit-learn), it is cited for the **concept**, not because that library's naming is universal. Other libraries may use different parameter names or defaults.

### Exam facts that frame this module

- `[FACT · SRC-001]` The Professional Knowledge paper has 60 questions, 100 marks and 75 minutes. Section i (Programming, Data Science & Machine Learning Fundamentals) has 15 questions and 25 marks. There is no negative marking and **no calculator**, so every worked example here uses numbers you can handle by hand.
- `[FACT · research_findings.md §3]` External papers (GATE DA 2024 to 2026, ISRO 2023) contain questions on these bullets: support vectors, k-means, single and complete linkage, Naive Bayes, information gain, leave-one-out splits, ridge regression, PCA, and precision and recall from confusion counts. They are pattern evidence only, not answer keys. GATE is deeper than the DM syllabus; this module stays at the DM ceilings.
- `[HYPOTHESIS]` DM questions on these bullets are likely to mix definitions with small hand computations (precision, recall, F1, RMSE from counts). Lesson 3.6 practises those computations.
- `[DESIGN]` SBI publishes no topic weightage. Nothing in these notes claims how many questions a topic will get.

---

## Module map

| Unit | Official bullet (verbatim, SRC-001) | Lessons (microtopic IDs, in teaching order) | Est. minutes (package) |
|---|---|---|---|
| 1 | S1.C.1 "Supervised and unsupervised learning; regression, classification and clustering" | S1.C.1.01, (.02 optional), .03, .11, .04, .05, .06, .07, .08, .09, .10, .12 | 171 |
| 2 | S1.C.2 "Training, validation and testing; cross-validation, overfitting and regularization" | S1.C.2.01 to .08 | 150 |
| 3 | S1.C.3 "Common evaluation metrics: accuracy, precision, recall, F1 score, ROC-AUC and RMSE" | S1.C.3.01, .02, .03, .04, .05, .10, .06, .07, .08, .09 | 180 |
| | **Total** | **30 microtopics**: 27 core (14 explicit, 13 implied), 2 supporting (S1.C.1.11, S1.C.3.10), 1 optional Manager-syllabus (S1.C.1.02) | **501** (465 core + 30 supporting + 6 optional) |

`[DESIGN]` **Why the teaching order differs from ID order.** Loss functions and gradient descent (`S1.C.1.11`, supporting) are taught straight after regression (`S1.C.1.03`), because least squares is the first loss you meet and logistic regression (`S1.C.1.04`) needs the idea of minimising a loss. In Unit 3, hand computation of metrics (`S1.C.3.10`, supporting) comes right after the count-based metrics it practises and before the curve-based ones. IDs are unchanged.

`[DESIGN]` **Prerequisites statement.** The package prerequisite graph (`official_syllabus.json` → `prerequisite_graph_design_D03`) gives S1.C.1 the prerequisite S1.B.1 (data preprocessing, module M04), and gives S1.C.2 and S1.C.3 the prerequisite S1.C.1, which is Unit 1 of this module. From S1.B.1 this module uses only three ideas: a dataset is a table of rows (examples) and columns (features); features can be on very different scales; and some values may be missing or extreme (outliers). Each is explained where it is used (Lessons 1.5, 1.10, 2.8, 3.8). M04 teaches data preparation in full; you do not need it before this module.

`[DESIGN]` Suggested schedule at 15.5 hours a week: Unit 1 over 5 to 6 weekday lesson blocks, Unit 2 over 4 to 5, Unit 3 over 5, each followed by its practice set in a practice block. About three weeks of weekday lesson time for the module.

---
## Unit 1. Supervised and unsupervised learning; regression, classification and clustering (S1.C.1)

**Official bullet (verbatim, SRC-001):** "Supervised and unsupervised learning; regression, classification and clustering"

### Unit learning objectives

By the end of this unit you should be able to:

1. Tell supervised, unsupervised, semi-supervised and self-supervised learning apart.
2. Explain linear regression, least squares and its assumptions, and when polynomial terms help.
3. Explain what a loss function is and how gradient descent and the learning rate minimise it.
4. Explain classification, the decision threshold and logistic regression.
5. Recognise how k-NN, Naive Bayes, decision trees and SVMs make predictions.
6. Contrast bagging and boosting, and name random forest, AdaBoost and gradient boosting.
7. Run k-means by hand on a tiny example; choose k with the elbow and silhouette ideas; contrast k-medoids, hierarchical clustering and DBSCAN.
8. Explain PCA and anomaly detection at overview level.
9. Choose regression, classification or clustering for a business problem.

### The big picture

```mermaid
flowchart TD
    A[Business question] --> B{Do we have labelled examples?}
    B -- yes --> C{Is the label a number or a category?}
    C -- number --> D[Regression: linear, polynomial]
    C -- category --> E[Classification: logistic, k-NN, Naive Bayes, tree, SVM, ensembles]
    B -- no --> F{What structure do we want?}
    F -- groups --> G[Clustering: k-means, k-medoids, hierarchical, DBSCAN]
    F -- fewer columns --> H[Dimensionality reduction: PCA]
    F -- rare unusual cases --> I[Anomaly detection: isolation forest, statistical]
```

`[EXPLANATION]` Read this diagram from the top. The first question is always whether you have the right answers (labels) for past examples. If you do, the type of label decides between regression and classification. If you do not, you look for structure: groups, a smaller set of columns, or unusual points. Each lesson below zooms in on one box.

---

### Lesson 1.1 · S1.C.1.01 · Supervised vs unsupervised learning; semi-supervised and self-supervised awareness · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Define supervised and unsupervised learning, with features and labels.
- Recognise semi-supervised and self-supervised learning.
- Identify the learning type from a problem description (L4).

**Concept**

`[FACT · SRC-126]` "Supervised learning uses labeled data to train models that predict outcomes for new, unseen data." **Features** "are the values that a supervised model uses to predict the label", and the **label** is "the 'answer,' or the value we want the model to predict". A **model** is "the complex collection of numbers that define the mathematical relationship" between them.

`[FACT · SRC-310]` "Clustering is an unsupervised machine learning technique designed to group unlabeled examples based on their similarity to each other." Common applications include market segmentation and anomaly detection.

`[FACT · SRC-309]` **Semi-supervised learning** "is a situation in which in your training data some of the samples are not labeled". Semi-supervised estimators use the extra unlabelled data "to better capture the shape of the underlying data distribution and generalize better to new samples".

`[FACT · SRC-107]` LLM pre-training is next-word prediction on a large unlabelled text corpus. `[EXPLANATION]` That is **self-supervised** learning: the labels (the real next words) are created automatically from the data itself, so no human labelling is needed.

**How it works**

| Type | Training data | Goal | Banking example `[ILLUSTRATIVE]` |
|---|---|---|---|
| Supervised | Features + label for every example | Predict the label for new examples | Past loans labelled "defaulted / repaid" → predict default |
| Unsupervised | Features only, no labels | Find structure (groups, unusual points, fewer dimensions) | Group customers into segments by behaviour |
| Semi-supervised | A few labelled, many unlabelled | Use both to predict better than the few labels alone | 500 transactions confirmed fraud/genuine, 5 million unreviewed |
| Self-supervised | Unlabelled; labels made from the data | Learn general representations | Predict a masked word in bank documents |

`[EXPLANATION]` Link to Bridge 0.1 of M09: the bridge introduced the first three rows at overview level. This lesson adds semi-supervised learning and the L4 skill of identifying the type from a description.

**Worked example** `[ILLUSTRATIVE]`

"A bank has three years of credit-card transactions. Only 0.1% were ever investigated, and for those the outcome (fraud or not) is known. The rest were never reviewed." The investigated ones have labels; the rest do not. Using both is **semi-supervised**. If the bank used only the investigated ones it would be supervised; if it ignored the labels and looked for unusual transactions it would be unsupervised.

**Key terms**

| Term | Meaning |
|---|---|
| Feature | An input value the model uses (income, age, transaction amount) |
| Label | The answer to be predicted (default yes/no, loan amount) |
| Supervised learning | Learning from labelled examples to predict labels |
| Unsupervised learning | Finding structure in unlabelled data |
| Semi-supervised learning | Some labelled, many unlabelled examples used together |
| Self-supervised learning | Labels generated automatically from the data itself |

**Common mistakes**
- Calling clustering "classification". Classification predicts **known** categories from labelled data; clustering **discovers** groups without labels.
- Thinking self-supervised means "no training signal". The signal is there; it is created from the data.

**Exam takeaways**
- Labels present → supervised. No labels → unsupervised. Few labels + many unlabelled → semi-supervised. Labels derived from the data → self-supervised.
- Clustering is the classic unsupervised task.

> **Optional · Manager syllabus · S1.C.1.02 · Reinforcement learning** · `MANAGER_ADJACENT` · P4 · recognition only (max L2)
>
> This topic is named only in the Manager syllabus of the same notification. It is **not required for DM readiness**, carries no DM practice questions, and is excluded from the readiness score. It is included only so that the list of learning types is complete.
>
> `[EXPLANATION]` In **reinforcement learning** an agent learns by acting in an environment and receiving numerical rewards or penalties. It is not told the correct action for each situation (unlike supervised learning); it learns by trial and error which actions lead to the most reward over time. Classic examples are game-playing agents and robot control.
> `[FLAG]` No source for this box was fetched in this pass (the textbook PDF could not be retrieved). It is recognition-level background only.
> Recognition-level takeaway: reinforcement learning = learning from rewards through trial and error, not from labelled answers.

---

### Lesson 1.2 · S1.C.1.03 · Regression: simple and multiple linear regression, least squares, assumptions, polynomial regression · `EXPLICIT` · P1 · max L3

**Learning objectives**
- Define regression and write the simple and multiple linear regression equations.
- Explain the least-squares criterion and the main assumptions.
- Explain why polynomial regression is still a linear model, and compute a prediction (L3).

**Concept**

`[EXPLANATION]` **Regression** predicts a **number** (a continuous value), such as a loan amount, a house price or next month's deposits. **Simple linear regression** uses one feature: ŷ = w₀ + w₁x (w₀ is the intercept, w₁ the slope). **Multiple linear regression** uses several: ŷ = w₀ + w₁x₁ + w₂x₂ + … + wₚxₚ.

`[FACT · SRC-052]` Ordinary least squares fits a linear model with coefficients w "to minimize the residual sum of squares between the observed targets in the dataset, and the targets predicted by the linear approximation".

`[FACT · SRC-311]` The usual assumptions of simple linear regression are summarised as **LINE**: the relationship is **L**inear; observations are **I**ndependent; for each x the y values are **N**ormally distributed (residuals normal with mean zero); and the variances are **E**qual (homoscedasticity). Violations show up in residual plots.

`[FACT · SRC-052]` **Polynomial regression** builds polynomial features (for example x₁², x₁x₂) and fits a linear model on them. "The (sometimes surprising) observation is that this is *still a linear model*": the model is linear in the coefficients w, so the same fitting techniques apply.

**How it works**

```text
residual for example i  = actual yᵢ − predicted ŷᵢ
residual sum of squares = Σ (yᵢ − ŷᵢ)²      ← least squares chooses w to make this as small as possible
polynomial (degree 2)   : ŷ = w₀ + w₁x + w₂x²  ← still linear in w₀, w₁, w₂
```

**Worked example** `[ILLUSTRATIVE]`

A model predicts monthly credit-card spend (₹ thousand) as ŷ = 5 + 0.2 × income (₹ thousand).
- Income 50 → ŷ = 5 + 0.2 × 50 = 5 + 10 = **15**.
- If the actual spend was 18, the residual is 18 − 15 = 3, and its squared contribution to the residual sum of squares is 9.
- Add a second feature, number of cards: ŷ = 2 + 0.2 × income + 3 × cards. For income 50 and 2 cards: 2 + 10 + 6 = **18**.

**Key terms**

| Term | Meaning |
|---|---|
| Regression | Predicting a continuous number |
| Intercept / slope (coefficient) | w₀ / the change in ŷ for a one-unit change in a feature |
| Residual | Actual minus predicted value |
| Least squares | Choosing coefficients to minimise the sum of squared residuals |
| Homoscedasticity | Equal spread of residuals across x |
| Polynomial regression | Linear model on polynomial features; linear in the coefficients |

**Common mistakes**
- Thinking "linear" means the curve must be a straight line. Polynomial regression fits curves and is still linear in its coefficients.
- Reading a coefficient as a cause. A coefficient describes association in the data, not proof of causation.
- Adding very high-degree polynomial terms "to fit better". It can fit the training data closely and generalise badly (overfitting, Lesson 2.3).

**Exam takeaways**
- Regression = predict a number. Least squares minimises Σ(actual − predicted)².
- Assumptions: LINE (linear, independent, normal residuals, equal variance).
- Polynomial regression is a linear model on transformed features.

---

### Lesson 1.3 · S1.C.1.11 · Loss functions (MSE, cross-entropy) and gradient descent, learning rate · `SUPPORTING` · P3 · max L3

**Classification note.** `[DESIGN]` This microtopic is SUPPORTING in the package: background that the official topics need, not named in the DM bullet. It is taught here because regression, logistic regression and neural networks all rely on it. Practice items on it are allowed but limited.

**Learning objectives**
- Define a loss function and name MSE and cross-entropy.
- Explain one step of gradient descent and the role of the learning rate.
- Predict what happens with a learning rate that is too small or too large (L3).

**Concept**

`[FACT · SRC-287]` **L2 loss** is the sum of the squared differences between predicted and actual values; **MSE** (mean squared error) is the average of L2 losses across N examples. L1 loss and MAE use absolute differences instead.

`[FACT · SRC-123]` A neural network is trained by computing the gradient of the loss and updating the weights by gradient descent, moving each weight a small step against its gradient; for classification the loss minimised is **cross-entropy**.

`[FACT · SRC-303]` "Hyperparameters are values that you control; parameters are values that the model calculates during training." If the learning rate is too low "the model can take a long time to converge"; if it is too high "the model never converges, but instead bounces around the weights and bias that minimize the loss". Stochastic gradient descent "uses only a single example (a batch size of one) per iteration"; mini-batch stochastic gradient descent "is a compromise between full-batch and SGD".

`[EXPLANATION]` Link to Bridge 0.3 of M09: the bridge introduced the training loop. This lesson adds the two standard losses and the learning-rate behaviour.

**How it works**

```text
repeat:
    loss     = average error of the model on the training data   (MSE for regression, cross-entropy for classification)
    gradient = direction in which the loss increases fastest, for each weight
    w        = w − learning_rate × gradient                        (step downhill)
until the loss stops decreasing
```

`[EXPLANATION]` **Cross-entropy (log loss)** for one binary example with true label y (0 or 1) and predicted probability p is −[y log p + (1 − y) log(1 − p)]. It is small when the model gives high probability to the true class and grows very large when the model is confidently wrong.

**Worked example** `[ILLUSTRATIVE]`

Loss as a function of one weight: L(w) = (w − 3)². Its gradient is 2(w − 3). Start at w = 0 with learning rate 0.1.
- Gradient at 0 = 2 × (0 − 3) = −6. New w = 0 − 0.1 × (−6) = **0.6**. The loss fell from 9 to (0.6 − 3)² = 5.76.
- With learning rate 1.1 instead: new w = 0 − 1.1 × (−6) = 6.6, loss (6.6 − 3)² = 12.96, worse than before. Too large a step overshoots the minimum and bounces away.

**Key terms**

| Term | Meaning |
|---|---|
| Loss function | One number measuring how wrong the predictions are; lower is better |
| MSE | Average of squared errors (regression) |
| Cross-entropy / log loss | Penalises low probability on the true class (classification) |
| Gradient descent | Repeatedly step each weight against the gradient of the loss |
| Learning rate | Size of each step; a hyperparameter |
| SGD / mini-batch | One example per update / a small batch per update |

**Common mistakes**
- Thinking a bigger learning rate always trains faster. Past a point it overshoots and diverges.
- Confusing the learning rate (a hyperparameter you set) with weights (parameters the model learns).

**Exam takeaways**
- Regression usually minimises MSE; classification minimises cross-entropy.
- Gradient descent: w ← w − learning rate × gradient.
- Learning rate too small → slow; too large → bounces or diverges.

---

### Lesson 1.4 · S1.C.1.04 · Classification: concept (binary vs multi-class), decision threshold; logistic regression (sigmoid, log-loss) as baseline classifier · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Define classification, binary and multi-class.
- Explain how a threshold turns a probability into a class, and what moving it does.
- Explain logistic regression: sigmoid output and log-loss training (L4: reason about a threshold change).

**Concept**

`[EXPLANATION]` **Classification** predicts a **category**. **Binary** classification has two classes (fraud / not fraud). **Multi-class** has more than two (loan purpose: home, vehicle, education, personal).

`[FACT · SRC-284]` To convert a predicted probability into a class "you choose a threshold probability, called a classification threshold". Scores above it are labelled positive. "Different thresholds usually result in different numbers of true and false positives and true and false negatives": raising the threshold gives fewer predicted positives (fewer false positives, more false negatives); lowering it does the reverse.

`[FACT · SRC-052]` "Despite its name", logistic regression is "a linear model for classification rather than regression". The probability of the positive class is modelled with a logistic function: p̂ = 1 / (1 + exp(−(Xw + w₀))). The binary training objective is the average of −y log p̂ − (1 − y) log(1 − p̂) plus a penalty term, which is the log-loss (cross-entropy) of Lesson 1.3.

**How it works**

```text
score z = w₀ + w₁x₁ + … + wₚxₚ          (a linear combination, any real number)
p = sigmoid(z) = 1 / (1 + e^(−z))       (squashes z into 0..1; z = 0 → p = 0.5)
class = positive if p ≥ threshold (often 0.5 by default), else negative
```

**Worked example** `[ILLUSTRATIVE]`

A default model gives z = 0 for applicant A, so p = 0.5. Applicant B has z = 2, p ≈ 0.88. Applicant C has z = −2, p ≈ 0.12.
- Threshold 0.5: A and B flagged as likely defaulters, C not.
- Threshold 0.8: only B flagged. Fewer good customers are wrongly refused (fewer false positives), but more real defaulters slip through (more false negatives).

**Key terms**

| Term | Meaning |
|---|---|
| Classification | Predicting a category |
| Binary / multi-class | Two classes / more than two classes |
| Decision threshold | Probability cut-off that turns a score into a class |
| Logistic (sigmoid) function | 1 / (1 + e^(−z)); maps any number to 0..1 |
| Log-loss | Cross-entropy loss used to train logistic regression |

**Common mistakes**
- Calling logistic regression a regression algorithm because of its name. It is a classifier that outputs probabilities.
- Assuming 0.5 is always the right threshold. The best threshold depends on the business cost of each error (Lesson 3.9).

**Exam takeaways**
- Logistic regression = linear score → sigmoid → probability → threshold → class. Trained by minimising log-loss.
- Raising the threshold: fewer positives, fewer false positives, more false negatives.

---

### Lesson 1.5 · S1.C.1.05 · Classification algorithms: k-nearest neighbours, Naive Bayes, decision trees (Gini, entropy, information gain), SVM (margin, kernels) · `IMPLIED` · P2 · max L3

**Learning objectives**
- Explain how k-NN, Naive Bayes, decision trees and SVMs classify a new example.
- Compute a k-NN vote, a Gini impurity and an information-gain value by hand (L3).
- State one strength and one weakness of each.

**Concept**

`[FACT · SRC-291]` **k-nearest neighbours** is "instance-based learning or non-generalizing learning: it does not attempt to construct a general internal model, but simply stores instances of the training data". "Classification is computed from a simple majority vote of the nearest neighbors of each point". "A larger k suppresses the effects of noise, but makes the classification boundaries less distinct."

`[FACT · SRC-289]` **Naive Bayes** methods apply Bayes' theorem "with the 'naive' assumption of conditional independence between every pair of features given the value of the class variable". They predict ŷ = argmax over y of P(y) × Π P(xᵢ | y). They "have worked quite well in many real-world situations, famously document classification and spam filtering", need little training data, but their probability outputs "are not to be taken too seriously".

`[FACT · SRC-288]` **Decision trees** are "a non-parametric supervised learning method used for classification and regression" that learn "simple decision rules inferred from the data features". They are easy to interpret and need little data preparation, but can overfit ("over-complex trees that do not generalize the data well") and can be unstable. Impurity of a node with class proportions pₖ: **Gini** = Σ pₖ(1 − pₖ); **entropy** = −Σ pₖ log pₖ. The split chosen is the one that minimises the weighted impurity of the two child nodes. Limiting `max_depth` or pruning controls overfitting.

`[FACT · SRC-290]` **Support vector machines**: a good separation "is achieved by the hyper-plane that has the largest distance to the nearest training data points of any class (so-called functional margin), since in general the larger the margin the lower the generalization error". The decision function depends on a subset of training points called **support vectors**. Kernels (linear, polynomial, RBF, sigmoid) let SVMs draw non-linear boundaries. The parameter C "trades off misclassification of training examples against simplicity of the decision surface". SVMs "are not scale invariant, so it is highly recommended to scale your data".

`[EXPLANATION]` **Information gain** = impurity of the parent − weighted impurity of the children. A split with higher information gain separates the classes better. (Feature scaling, meaning putting features on similar ranges, is taught fully in M04; here you only need to know that distance-based methods such as k-NN and SVM are affected when one feature, like income in rupees, has much larger numbers than another, like age.)

**How it works: three hand computations** `[ILLUSTRATIVE]`

1. **k-NN vote.** The 5 nearest past applicants to a new one are: default, repaid, default, default, repaid. Majority (3 of 5) → predict **default**. With k = 1 the prediction would follow only the single nearest neighbour.
2. **Gini.** A node has 10 loans: 5 default, 5 repaid. Gini = 0.5 × 0.5 + 0.5 × 0.5 = **0.5** (the maximum for two classes). A pure node (10 repaid) has Gini = 1 × 0 = **0**.
3. **Information gain (entropy, log base 2).** Parent: 4 default, 4 repaid → entropy = 1 bit. A split sends 4 default to the left child and 4 repaid to the right: both children pure, entropy 0. Gain = 1 − 0 = **1** (perfect split). A useless split that leaves 2/2 on each side has children with entropy 1 each, gain = 1 − 1 = **0**.

| Algorithm | Learns | Strength | Weakness |
|---|---|---|---|
| k-NN | Nothing beyond storing data | Simple, no training step | Slow prediction on big data; sensitive to feature scale |
| Naive Bayes | Class priors and per-feature likelihoods | Fast, works with little data, good for text | Independence assumption; poor probability estimates |
| Decision tree | If-then rules | Interpretable, little preparation | Overfits, unstable |
| SVM | Maximum-margin boundary (support vectors) | Effective in high dimensions; kernels | Needs scaling; less transparent |

**Key terms**

| Term | Meaning |
|---|---|
| k-NN | Classify by majority vote of the k closest training examples |
| Naive Bayes | Bayes' theorem with features assumed independent given the class |
| Gini / entropy | Measures of node impurity (0 = pure) |
| Information gain | Drop in impurity achieved by a split |
| Margin / support vectors | Distance from boundary to nearest points / those nearest points |
| Kernel | Function that lets an SVM fit non-linear boundaries |

**Common mistakes**
- Thinking k-NN "trains a model". It stores the training data and does the work at prediction time.
- Thinking a higher Gini is better. Lower impurity is better; splits aim to reduce it.
- Thinking every training point affects an SVM boundary. Only the support vectors do.

**Exam takeaways**
- k-NN: majority vote; larger k = smoother. Naive Bayes: independence assumption, good for spam/text. Trees: Gini/entropy, information gain, overfit unless limited. SVM: maximum margin, support vectors, kernels, scale features.

---

### Lesson 1.6 · S1.C.1.06 · Ensemble methods: bagging, random forest, boosting (AdaBoost, gradient boosting, XGBoost/LightGBM) · `IMPLIED` · P2 · max L2 · banking context

**Learning objectives**
- Define an ensemble and contrast bagging with boosting.
- Describe random forest, AdaBoost and gradient boosting in one line each.

**Concept**

`[FACT · SRC-285]` Ensemble methods combine several base estimators to improve generalisation and robustness. In **averaging** methods (such as bagging) the estimators are built independently and their predictions combined; bagging is a way to "reduce the variance of a base estimator". Bagging trains each estimator on a **bootstrap sample** (drawn with replacement). **Random forests** use bootstrap samples and also consider a random subset of features when splitting, which decreases variance. In **boosting** methods (AdaBoost, gradient boosting) models are built **sequentially**, and boosting "usually work[s] best with weak models" such as shallow trees. AdaBoost fits a sequence of weak learners on repeatedly modified versions of the data. Gradient boosting fits each new tree to the negative gradients of the loss. scikit-learn's histogram-based gradient boosting is "inspired by LightGBM".

`[EXPLANATION]` In AdaBoost, the "modified versions of the data" give more weight to the examples the previous learners got wrong, so each new learner focuses on the hard cases. **XGBoost** and **LightGBM** are widely used open-source gradient-boosting libraries; they implement the same idea (sequential trees fitted to the errors of the ensemble so far) with engineering for speed and regularisation.

**How it works: bagging vs boosting**

| | Bagging (e.g. random forest) | Boosting (e.g. AdaBoost, gradient boosting) |
|---|---|---|
| How models are built | Independently, in parallel, on bootstrap samples | Sequentially; each corrects the previous ones |
| Main effect | Reduces variance | Reduces bias (and can reduce variance) |
| Typical base model | Deep, full trees | Shallow, weak trees |
| Risk | Less prone to overfitting as trees are added | Can overfit if too many rounds without regularisation |

`[EXPLANATION]` The table rows "main effect" and "risk" are the author's summary of the standard bias-variance view; SRC-285 states the variance-reduction role of bagging and random forests and that boosting combines weak models sequentially.

**Worked example** `[ILLUSTRATIVE]` Three trees vote on a loan: default, repaid, default. A bagging ensemble predicts **default** by majority. In boosting, tree 2 would have been trained to concentrate on the applicants tree 1 misclassified, and the final prediction is a weighted combination.

**Key terms**

| Term | Meaning |
|---|---|
| Ensemble | Combining several models' predictions |
| Bootstrap sample | Random sample drawn with replacement, same size as the data |
| Bagging | Train models independently on bootstrap samples; average or vote |
| Random forest | Bagged trees + random feature subset at each split |
| Boosting | Train models sequentially, each focusing on remaining errors |
| Gradient boosting | Each new tree fits the negative gradient (residual errors) of the loss |

**Common mistakes**
- Mixing up the two: bagging = parallel, independent; boosting = sequential, corrective.
- Thinking a random forest uses all features at every split. It considers a random subset.

**Exam takeaways**
- Bagging → variance down, parallel. Random forest = bagging + random features. Boosting → sequential, weak learners, focuses on errors. XGBoost and LightGBM are gradient-boosting libraries.

---

### Lesson 1.7 · S1.C.1.07 · Clustering: k-means (algorithm steps, choice of k, elbow, silhouette), k-medoids · `EXPLICIT` · P1 · max L4

**Learning objectives**
- List the k-means steps and run one iteration by hand.
- Explain inertia, the elbow method and the silhouette coefficient for choosing k.
- Contrast k-means with k-medoids and decide which suits a dataset with outliers (L4).

**Concept**

`[FACT · SRC-051]` "The K-means algorithm aims to choose centroids that minimise the **inertia**, or **within-cluster sum-of-squares criterion**." Steps: choose initial centroids (most simply, k samples from the data); then loop: assign each sample to its nearest centroid, and create new centroids by taking the mean of the samples assigned to each; repeat until the centroids do not move significantly. "This algorithm requires the number of clusters to be specified." It always converges, but possibly to a local minimum that depends on initialisation; **k-means++** initialisation places initial centroids generally far apart, usually giving better results.

`[FACT · SRC-051]` The **silhouette coefficient** for one sample is s = (b − a) / max(a, b), where a is the mean distance to the other points in its own cluster and b is the mean distance to the points in the next nearest cluster. It is bounded between −1 (incorrect clustering) and +1 (highly dense clustering); scores around zero indicate overlapping clusters. It tends to be higher for convex clusters than for density-based ones.

`[EXPLANATION]` **Elbow method:** run k-means for k = 1, 2, 3, … and plot inertia against k. Inertia always falls as k grows (with k = number of points it is zero), so you look for the "elbow": the k after which adding clusters gives only small improvements.

`[FACT · SRC-305]` In **k-medoids**, each cluster's centre is a **medoid**: "a data point (unlike the centroid) which has the least total distance to the other members of its cluster". This allows any distance metric, and k-medoids "can be more robust to noise and outliers than KMeans". Its cost grows quadratically with the number of samples, so it suits smaller datasets.

**How it works: one k-means iteration** `[ILLUSTRATIVE]`

One-dimensional data (monthly transactions): 1, 2, 3, 10, 11, 12. k = 2, initial centroids 1 and 2.
- Assign: 1 → c₁ (1); 2, 3, 10, 11, 12 are nearer 2 → c₂.
- Update: c₁ = 1; c₂ = (2 + 3 + 10 + 11 + 12) / 5 = 38 / 5 = 7.6.
- Assign again: 1, 2, 3 are nearer 1 than 7.6 → c₁; 10, 11, 12 → c₂.
- Update: c₁ = (1 + 2 + 3) / 3 = 2; c₂ = (10 + 11 + 12) / 3 = 11. Assignments no longer change → **converged** with clusters {1, 2, 3} and {10, 11, 12}.

`[ILLUSTRATIVE]` If the data were 1, 2, 3, 10, 11, 200, the mean of the second cluster would be pulled far towards 200; a medoid would stay at 11, an actual typical point.

**Key terms**

| Term | Meaning |
|---|---|
| Centroid | Mean of the points in a cluster |
| Inertia | Within-cluster sum of squared distances to the centroid |
| k-means++ | Initialisation that spreads the starting centroids apart |
| Elbow method | Choose k where the inertia curve bends |
| Silhouette coefficient | (b − a) / max(a, b); −1 to +1, higher is better |
| Medoid | Actual data point with least total distance to its cluster members |

**Common mistakes**
- Picking the k with the lowest inertia. Inertia always decreases with k; use the elbow or silhouette.
- Thinking k-means finds the number of clusters itself. You must specify k.
- Thinking a centroid must be a real data point. It is a mean; the medoid is the real point.

**Exam takeaways**
- k-means: initialise → assign to nearest centroid → recompute means → repeat. Minimises inertia; needs k; can hit local minima (k-means++ helps).
- Choose k with the elbow (inertia) or silhouette (higher is better, max +1).
- k-medoids uses real points as centres; more robust to outliers; slower on large data.

---

### Lesson 1.8 · S1.C.1.08 · Hierarchical clustering (agglomerative/divisive; single, complete, average linkage) and DBSCAN · `IMPLIED` · P2 · max L2

**Learning objectives**
- Describe agglomerative and divisive hierarchical clustering and the three linkages.
- Describe DBSCAN's parameters and how it labels outliers.

**Concept**

`[FACT · SRC-051]` Agglomerative clustering is "a hierarchical clustering using a bottom up approach: each observation starts in its own cluster, and clusters are successively merged together". The linkage criterion decides which clusters merge: **single** linkage uses the distance between the **closest** observations of two clusters; **complete** (maximum) linkage the **maximum** distance; **average** linkage the average of all pairwise distances; **Ward** minimises the sum of squared differences within clusters.

`[EXPLANATION]` **Divisive** hierarchical clustering works top-down: start with everything in one cluster and split repeatedly. The merge history of either approach can be drawn as a tree (a **dendrogram**); cutting it at a chosen height gives the clusters.

`[FACT · SRC-051]` **DBSCAN** "views clusters as areas of high density separated by areas of low density", so clusters "can be any shape, as opposed to k-means which assumes that clusters are convex shaped". Its two parameters, `min_samples` and `eps`, define what "dense" means. A sample that is not a core sample and is at least `eps` away from every core sample is considered an **outlier**. DBSCAN does not need the number of clusters in advance.

**Worked example** `[ILLUSTRATIVE]` Points on a line at 0, 1, 5, 6, 20. Agglomerative with single linkage: merge 0 and 1 (distance 1) and 5 and 6 (distance 1); then {0,1} with {5,6} (closest pair 1 to 5 = 4); 20 joins last (closest distance 14). With DBSCAN, eps = 1.5, min_samples = 2: {0,1} and {5,6} are dense groups and 20 is labelled noise.

**Key terms**

| Term | Meaning |
|---|---|
| Agglomerative / divisive | Bottom-up merging / top-down splitting |
| Single / complete / average linkage | Closest pair / farthest pair / mean of all pairs |
| Dendrogram | Tree diagram of the merge sequence |
| DBSCAN | Density-based clustering with eps and min_samples; marks noise points |

**Common mistakes**
- Swapping single and complete linkage. Single = **closest** points; complete = **farthest** points.
- Thinking DBSCAN needs k. It needs eps and min_samples, and finds the number of clusters itself.

**Exam takeaways**
- Agglomerative = bottom-up; divisive = top-down; read clusters from a dendrogram.
- Single (min distance), complete (max), average (mean).
- DBSCAN: density-based, any shape, labels outliers, no k needed.

---

### Lesson 1.9 · S1.C.1.09 · Dimensionality reduction: PCA (variance, principal components) - overview · `IMPLIED` · P2 · max L2

**Learning objectives**
- State what PCA does and what a principal component is.
- State two practical points: PCA centres the data, and it is a linear method.

**Concept**

`[FACT · SRC-292]` "PCA is used to decompose a multivariate dataset in a set of successive orthogonal components that explain a maximum amount of the variance." PCA "centers but does not scale the input data for each feature". It can "linearly transform the data while both reducing the dimensionality and preserving most of the explained variance". Kernel PCA is the extension for non-linear dimensionality reduction.

`[EXPLANATION]` In plain words: the **first principal component** is the direction along which the data varies most. The second is the direction of most remaining variance that is at right angles (orthogonal) to the first, and so on. Keeping the first few components gives a smaller set of new columns that still carries most of the information. PCA uses no labels, so it is an unsupervised technique. Because it only centres the data, features measured on large scales (income in rupees) can dominate unless they are standardised first.

**Worked example** `[ILLUSTRATIVE]` A bank has 40 correlated spending features per customer. PCA shows that the first 5 components explain about 90% of the variance. A segmentation model can use these 5 instead of 40, at the cost of components that are harder to explain to business users than the original features.

**Key terms**

| Term | Meaning |
|---|---|
| Dimensionality reduction | Representing data with fewer features |
| Principal component | Orthogonal direction of maximum remaining variance |
| Explained variance | Share of the total variance captured by a component |

**Common mistakes**
- Thinking PCA selects some of the original features. It creates **new** features (combinations of the originals).
- Thinking principal components are correlated with each other. They are orthogonal.

**Exam takeaways**
- PCA = unsupervised, linear, orthogonal components ordered by explained variance; first component explains the most.
- Standardise features first if their scales differ.

---

### Lesson 1.10 · S1.C.1.10 · Anomaly detection basics (isolation forest, statistical methods) · `IMPLIED` · P2 · max L2 · banking context

**Learning objectives**
- Distinguish outlier detection from novelty detection.
- Explain how an isolation forest scores anomalies and how a statistical method flags them.

**Concept**

`[FACT · SRC-286]` In **outlier detection** the training data contains outliers ("observations that are far from the others") and the method fits the regions where the data is most concentrated. In **novelty detection** the training data is clean and the task is to decide whether a **new** observation is an outlier (a "novelty").

`[FACT · SRC-286]` **Isolation Forest** "'isolates' observations by randomly selecting a feature and then randomly selecting a split value between the maximum and minimum values of the selected feature". The number of splits needed to isolate a sample is its path length in the tree. "Random partitioning produces noticeably shorter paths for anomalies", so samples with short average path lengths across the forest are likely anomalies.

`[FACT · SRC-286]` A **statistical** approach assumes the regular data come from a known distribution (for example Gaussian), estimates its shape robustly, and flags observations that lie far from it (for example by Mahalanobis distance).

`[EXPLANATION]` A simple statistical rule is the z-score: flag a value more than about 3 standard deviations from the mean. It assumes roughly normal data and is itself affected by extreme values, which is why robust estimates are preferred.

**Worked example** `[ILLUSTRATIVE]` A customer usually spends ₹2,000 to ₹5,000 per transaction. A ₹4,80,000 transaction at 3 a.m. from a new device is isolated after very few random splits (it is far from everything else on several features), so it gets a short path length and a high anomaly score and is routed for review.

**Key terms**

| Term | Meaning |
|---|---|
| Anomaly / outlier | An observation far from the rest |
| Novelty detection | Training on clean data, flagging unusual new observations |
| Isolation forest | Random splits; anomalies isolated in fewer splits (shorter paths) |
| z-score | (value − mean) / standard deviation |

**Common mistakes**
- Thinking anomalies need a long path in an isolation forest. They are isolated quickly: **short** paths.
- Treating every anomaly as fraud. Anomaly detection flags unusual cases; investigation decides.

**Exam takeaways**
- Isolation forest: anomalies = short path lengths. Statistical: assume a distribution, flag points far from it.
- Anomaly detection is usually unsupervised, which suits fraud and AML where labels are scarce.

---

### Lesson 1.11 · S1.C.1.12 · Choosing regression vs classification vs clustering for a business problem · `IMPLIED` · P2 · max L5 · banking context

**Learning objectives**
- Map a business question to regression, classification, clustering or anomaly detection.
- Justify the choice from the type of target and the availability of labels (L5: evaluate competing framings).

**Concept**

`[EXPLANATION]` Use the decision tree in "The big picture" at the top of this unit. Two questions settle most cases:
1. **Is there a known target with past answers (labels)?** If not, the task is unsupervised: clustering (groups), PCA (fewer features) or anomaly detection (rare unusual cases).
2. **If there is a target, is it a number or a category?** Number → regression. Category → classification.

`[FACT · SRC-126]` Supervised learning needs labelled data; `[FACT · SRC-310]` clustering groups unlabelled examples by similarity.

`[EXPLANATION]` **The same business goal can be framed more than one way.** "Reduce loan losses" can be classification (will this applicant default: yes/no), regression (how much will be lost), or clustering (which groups of borrowers behave alike). The right framing depends on the **decision** the business must make and the **labels** available. Choosing well is an L5 skill: evaluate the options, then pick and justify one.

**Worked example** `[ILLUSTRATIVE]`

| Business question | Target | Labels? | Task |
|---|---|---|---|
| Predict next quarter's deposit balance for each branch | Number | Yes (past balances) | Regression |
| Will this card transaction be fraudulent? | Category (yes/no) | Yes (past confirmed cases) | Binary classification |
| Group customers for differentiated product offers | None given | No | Clustering |
| Find unusual wire transfers when almost none are labelled | Unusual vs normal | Very few | Anomaly detection (unsupervised) |
| Assign incoming complaints to one of 6 departments | Category (6 classes) | Yes (past routing) | Multi-class classification |
| Estimate the probability of default for pricing | Probability of a category | Yes | Classification (probability output, e.g. logistic regression) |

`[EXPLANATION]` The last row is a classic trap: the output is a number (a probability), but the target is a category (default or not), so it is a **classification** problem whose model outputs probabilities.

**Key terms**

| Term | Meaning |
|---|---|
| Target | What the business wants predicted |
| Framing | Choosing the ML task type for a business goal |

**Common mistakes**
- Choosing regression because the output is a probability. A probability of a class is a classification output.
- Choosing classification when no labels exist. Without labels, start with unsupervised methods or get labels.

**Exam takeaways**
- Number target → regression; category target → classification; no target → clustering / anomaly detection / PCA.
- Probability of default is classification. Customer segmentation is clustering.

---

### Unit 1 comparisons

| Commonly confused pair | Difference |
|---|---|
| Supervised vs unsupervised | Labels present vs no labels (SRC-126, SRC-310) |
| Semi-supervised vs self-supervised | Few human labels + unlabelled data vs labels generated from the data itself (SRC-309, SRC-107) |
| Regression vs classification | Number vs category |
| Classification vs clustering | Known categories from labels vs discovered groups without labels |
| MSE vs cross-entropy | Regression loss vs classification loss (SRC-287, SRC-123) |
| Parameter vs hyperparameter | Learned by the model vs set by you (SRC-303) |
| Gini vs entropy | Two impurity measures, both 0 for a pure node (SRC-288) |
| **Bagging vs boosting** | Parallel, independent, variance down vs sequential, corrective, weak learners (SRC-285) |
| Random forest vs bagged trees | Random forest also samples features at each split (SRC-285) |
| k-means vs k-medoids | Mean centre vs actual data point; medoids more robust to outliers (SRC-051, SRC-305) |
| Single vs complete linkage | Closest pair vs farthest pair (SRC-051) |
| k-means vs DBSCAN | Needs k, convex clusters vs density-based, any shape, labels noise (SRC-051) |
| Outlier vs novelty detection | Contaminated training data vs clean training data, new points judged (SRC-286) |

### Unit 1 misconceptions checklist

| Misconception | Correction |
|---|---|
| "Logistic regression is a regression method." | It is a linear classifier that outputs probabilities (SRC-052). |
| "Polynomial regression is non-linear, so it is not linear regression." | It is linear in its coefficients (SRC-052). |
| "A higher learning rate always trains faster." | Too high overshoots and may never converge (SRC-303). |
| "k-NN builds a model during training." | It stores the training data (SRC-291). |
| "Choose the k with the lowest inertia." | Inertia always falls with k; use elbow or silhouette. |
| "In an isolation forest, anomalies have long paths." | Anomalies have short paths (SRC-286). |
| "PCA picks the best original features." | It builds new orthogonal components (SRC-292). |

### Banking applications `[ILLUSTRATIVE]`

| Scenario | Unit 1 concept | Sensible choice |
|---|---|---|
| Loan default prediction | Binary classification | Logistic regression baseline; gradient boosting for accuracy; interpretable tree for explanation |
| Deposit forecasting by branch | Regression | Multiple linear regression with seasonal features |
| Customer segmentation for offers | Clustering | k-means on standardised features; silhouette to pick k |
| Card fraud with few labels | Anomaly detection, semi-supervised | Isolation forest scores plus the few confirmed labels |
| Complaint routing | Multi-class classification | Naive Bayes or logistic regression on text features |
| Reducing 200 credit-bureau variables | PCA | Keep components covering most variance; check explainability needs |

### Unit 1 revision summary

- **Learning types:** supervised (labels), unsupervised (no labels), semi-supervised (few labels + many unlabelled), self-supervised (labels from data). Reinforcement learning is Manager-syllabus only.
- **Regression:** predict a number; least squares; LINE assumptions; polynomial = linear in coefficients.
- **Loss and gradient descent:** MSE (regression), cross-entropy (classification); w ← w − η × gradient; η too high bounces, too low crawls.
- **Classification:** binary or multi-class; threshold turns probability into class; logistic regression = sigmoid + log-loss.
- **Algorithms:** k-NN (vote, larger k smoother), Naive Bayes (independence), trees (Gini/entropy, information gain, overfit), SVM (margin, support vectors, kernels, scale).
- **Ensembles:** bagging/random forest (parallel, variance down) vs boosting/AdaBoost/gradient boosting (sequential, errors).
- **Clustering:** k-means steps, inertia, elbow, silhouette, k-means++; k-medoids (real points, robust); hierarchical (single/complete/average); DBSCAN (density, noise, no k).
- **PCA:** orthogonal components of maximum variance; unsupervised, linear; scale first.
- **Anomaly detection:** isolation forest (short paths), statistical (distance from a fitted distribution).
- **Choosing a task:** labels? number or category? Probability of default is classification.

---
## Unit 2. Training, validation and testing; cross-validation, overfitting and regularization (S1.C.2)

**Official bullet (verbatim, SRC-001):** "Training, validation and testing; cross-validation, overfitting and regularization"

### Unit learning objectives

By the end of this unit you should be able to:

1. State the purpose of training, validation and test sets and why the test set is used last.
2. Choose between k-fold, stratified k-fold, leave-one-out and time-series splits, and count folds and splits.
3. Diagnose overfitting and underfitting from training and validation error.
4. Explain bias, variance and learning curves.
5. Contrast L1, L2 and Elastic Net regularisation and predict the effect of λ.
6. Name the regularisation methods used in deep learning: dropout, early stopping, weight decay, data augmentation.
7. Tell parameters from hyperparameters and grid search from random search.
8. Detect data leakage: preprocessing before the split and target leakage.

### The big picture

```mermaid
flowchart LR
    A[All labelled data] --> B[Split first]
    B --> C[Training set: fit parameters]
    B --> D[Validation set or cross-validation: choose hyperparameters, compare models]
    B --> E[Test set: locked away]
    C --> F{Train error vs validation error}
    F -- both high --> G[Underfitting: more capacity, better features]
    F -- train low, validation high --> H[Overfitting: regularise, simplify, more data]
    F -- both low and close --> I[Good fit]
    I --> J[Final check once on the test set]
```

`[EXPLANATION]` Read this diagram from the left. The data is split **before** anything is learned from it. The model's parameters are fitted on training data; choices (model type, hyperparameters) are made on validation data or by cross-validation; the test set is used only once at the end. Comparing training and validation error tells you whether to make the model more or less flexible.

---

### Lesson 2.1 · S1.C.2.01 · Training, validation and test sets: purpose and typical splits · `EXPLICIT` · P1 · max L3

**Learning objectives**
- State the role of each set.
- Explain why the test set must not guide model choices.
- Apply a typical split to a dataset size (L3).

**Concept**

`[FACT · SRC-050]` "Learning the parameters of a prediction function and testing it on the same data is a methodological mistake": a model that repeats the labels it has seen would score perfectly but fail on unseen data. This is **overfitting**, and to avoid it part of the data is held out as a **test set**.

`[FACT · SRC-301]` The **training set** is what the model trains on; the **validation set** is used during development to evaluate results and guide changes; the **test set** is used last, to double-check the final model. Doing many rounds of tuning against the test set "might cause the model to implicitly fit the peculiarities of the test set", and test and validation sets "wear out" with repeated use. The course's illustrated split is 70% training, 15% validation, 15% test.

`[FACT · SRC-295]` The test set "should be held-out from all procedures that make choices about a model". An 80/10/10 split is also common, but "there's no real justification for using any fixed set of percentages"; use as much data as possible for training while keeping enough for reliable validation and testing.

**Worked example** `[ILLUSTRATIVE]` 20,000 labelled loan applications with a 70/15/15 split: training 14,000, validation 3,000, test 3,000. The team tries five models on the validation set, picks the best, and only then evaluates it **once** on the 3,000 test applications to report expected performance.

**Key terms**

| Term | Meaning |
|---|---|
| Training set | Data used to fit the model's parameters |
| Validation set | Data used to compare models and tune hyperparameters |
| Test set | Held-out data used once for the final, unbiased estimate |
| Generalisation | Performance on new, unseen data |

**Common mistakes**
- Tuning on the test set and then reporting the test score as "unseen" performance. It is no longer unbiased.
- Treating 70/15/15 or 80/10/10 as rules. They are conventions; the right sizes depend on the data volume.

**Exam takeaways**
- Train = fit; validation = choose; test = final check, once.
- Testing on training data hides overfitting.

---

### Lesson 2.2 · S1.C.2.02 · Cross-validation: k-fold, stratified k-fold, leave-one-out, time-series (forward-chaining) split · `EXPLICIT` · P1 · max L3

**Learning objectives**
- Describe k-fold cross-validation and compute how many models it trains.
- Choose stratified, leave-one-out or time-series splits for a dataset (L3).

**Concept**

`[FACT · SRC-050]` Splitting into three sets "drastically reduce[s] the number of samples which can be used for learning", and results can depend on one random split. In **k-fold cross-validation** the training data is split into k folds; for each fold, a model is trained on the other k − 1 folds and validated on the remaining one; the reported score is the **average** over the k runs.

`[FACT · SRC-050]` **Stratified k-fold** returns folds in which "each set contains approximately the same percentage of samples of each target class as the complete set". **Leave-one-out (LOO)** uses every sample once as a one-sample test set, so "for n samples, we have n different training sets and n different test sets"; it is expensive and often a high-variance estimate, and 5- or 10-fold is generally preferred. **TimeSeriesSplit** trains on the first folds and tests on the next one, so "successive training sets are supersets of those that come before them". For time-ordered data, shuffling can inflate validation scores because test samples are artificially similar to training samples; a time-series-aware scheme is safer.

**How it works**

```text
5-fold CV on data D split into F1..F5:
  run 1: train F2 F3 F4 F5 → validate F1
  run 2: train F1 F3 F4 F5 → validate F2
  ...  (5 models trained)       score = mean of the 5 validation scores

Time-series (forward chaining), months 1..6:
  train [1,2,3] → test [4];  train [1,2,3,4] → test [5];  train [1..5] → test [6]
```

**Worked example** `[ILLUSTRATIVE]`
- 1,000 loans, 10-fold CV: 10 models, each trained on 900 and validated on 100.
- Fraud data with 1% positives: plain k-fold could leave a fold with almost no fraud cases. **Stratified** k-fold keeps about 1% fraud in every fold.
- 50 samples, LOO: **50** models, each trained on 49 and tested on 1.
- Monthly deposits for 36 months: use a **forward-chaining** split so the model is never validated on months earlier than those it trained on.

**Key terms**

| Term | Meaning |
|---|---|
| k-fold CV | k train/validate runs; each fold validates once; scores averaged |
| Stratified k-fold | Folds keep the class proportions of the full data |
| Leave-one-out | k = n; each sample is its own test set |
| Time-series split | Train on the past, test on the next period; training sets grow |

**Common mistakes**
- Shuffling time-ordered data before cross-validation. It lets the model "see the future" and inflates scores.
- Thinking LOO is always best because it uses the most training data. It is costly and can have high variance.

**Exam takeaways**
- k-fold trains k models; LOO trains n models.
- Imbalanced classes → stratified. Time order → forward-chaining split, no shuffling.

---

### Lesson 2.3 · S1.C.2.03 · Overfitting vs underfitting; symptoms on train vs validation error · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Define overfitting and underfitting.
- Diagnose each from training and validation error or loss curves.
- Recommend a remedy for each (L4).

**Concept**

`[FACT · SRC-299]` "If the training score and the validation score are both low, the estimator will be underfitting. If the training score is high and the validation score is low, the estimator is overfitting and otherwise it is working very well."

`[FACT · SRC-302]` On loss curves, overfitting shows as validation loss that "begins to rise after a certain number of training steps" while training loss keeps improving. Suggested responses: make the model simpler (for example fewer features), increase the regularisation rate, and make sure training and test sets are statistically equivalent.

`[EXPLANATION]` **Overfitting:** the model memorises noise and quirks of the training data, so it does very well on training data and worse on new data. **Underfitting:** the model is too simple to capture the real pattern, so it does poorly on both. (Note the wording: a **score** such as accuracy is high-is-good; an **error** or **loss** is low-is-good. Read the axis carefully in exam questions.)

| Symptom (error) | Training error | Validation error | Diagnosis | Typical remedies |
|---|---|---|---|---|
| Both high | High | High | Underfitting | More features, more flexible model, less regularisation, train longer |
| Big gap | Low | High | Overfitting | Regularise, simplify, more data, early stopping, fewer features |
| Both low, close | Low | Low | Good fit | Confirm on the test set |

**Worked example** `[ILLUSTRATIVE]` A deep decision tree has 99% training accuracy and 71% validation accuracy: **overfitting**; limit `max_depth` or use a random forest. A linear model has 62% training and 61% validation accuracy on a clearly non-linear problem: **underfitting**; add features or use a more flexible model.

**Key terms**

| Term | Meaning |
|---|---|
| Overfitting | Fits training data well, generalises poorly (large train-validation gap) |
| Underfitting | Too simple; poor on training and validation |
| Loss curve | Loss plotted against training steps for training and validation data |

**Common mistakes**
- Diagnosing from training error alone. You need training **and** validation error.
- Adding model complexity to fix overfitting. Overfitting needs less complexity or more regularisation.

**Exam takeaways**
- Low train error + high validation error → overfitting. Both high → underfitting.
- Validation loss rising while training loss falls → overfitting; stop early or regularise.

---

### Lesson 2.4 · S1.C.2.04 · Bias-variance trade-off; learning curves · `IMPLIED` · P2 · max L4

**Learning objectives**
- Define bias and variance and link them to underfitting and overfitting.
- Read a learning curve and decide whether more data will help (L4).

**Concept**

`[FACT · SRC-299]` An estimator's generalisation error "can be decomposed in terms of bias, variance and noise". "The **bias** of an estimator is its average error for different training sets. The **variance** of an estimator indicates how sensitive it is to varying training sets. Noise is a property of the data."

`[FACT · SRC-299]` "A learning curve shows the validation and training score of an estimator for varying numbers of training samples", and shows "whether the estimator suffers more from a variance error or a bias error". If both scores converge to a low value as data grows, more data will probably not help much. If the training score is much higher than the validation score, adding training samples will most likely improve generalisation. More data reduces variance.

`[EXPLANATION]` **Trade-off:** simple models have high bias and low variance (underfit); very flexible models have low bias and high variance (overfit). Increasing flexibility lowers bias but raises variance; the best model balances the two. Regularisation (Lessons 2.5 and 2.6) deliberately adds a little bias to cut variance.

**Worked example** `[ILLUSTRATIVE]`
- Curve A: training and validation accuracy both flatten at 65% as data grows from 1,000 to 50,000 rows → **high bias**. More data will not help; change the model or features.
- Curve B: training accuracy 98%, validation 80% at 5,000 rows, and the gap narrows as rows increase → **high variance**. More data (or regularisation) should help.

**Key terms**

| Term | Meaning |
|---|---|
| Bias | Error from overly simple assumptions; systematic error across training sets |
| Variance | Sensitivity of the model to the particular training set |
| Noise | Irreducible randomness in the data |
| Learning curve | Training and validation score vs training-set size |

**Common mistakes**
- Thinking more data fixes every problem. It mainly reduces variance; high bias needs a better model or features.
- Linking high bias with overfitting. High bias goes with underfitting; high variance goes with overfitting.

**Exam takeaways**
- High bias ↔ underfitting; high variance ↔ overfitting.
- Learning curve with a persistent big gap → variance → more data or regularisation helps. Both curves low and flat → bias.

---

### Lesson 2.5 · S1.C.2.05 · Regularization: L1 (Lasso, sparsity), L2 (Ridge, weight shrinkage), Elastic Net; effect of lambda · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Write the L1 and L2 penalties and say what each does to the weights.
- Predict the effect of increasing or decreasing λ (alpha).
- Choose Lasso, Ridge or Elastic Net for a situation (L4).

**Concept**

`[FACT · SRC-052]` **Ridge** minimises the residual sum of squares plus α‖w‖₂² (the sum of squared coefficients); "the larger the value of α, the greater the amount of shrinkage". **Lasso** adds α‖w‖₁ (the sum of absolute coefficients); it "estimates sparse coefficients, i.e., it is able to set coefficients exactly to zero", so it can be used for feature selection. **Elastic-net** combines both penalties, giving a sparse model "while still maintaining the regularization properties of Ridge"; the mix is set by `l1_ratio`, and it is useful when several features are correlated (Lasso tends to pick one at random, Elastic-net is likely to keep both).

`[FACT · SRC-296]` L2 regularisation = w₁² + w₂² + … + wₙ². A high regularisation rate (λ) "strengthens the influence of regularization, thereby reducing the chances of overfitting"; a low rate increases the chances of overfitting.

`[EXPLANATION]` If λ is too large, the weights are forced towards zero and the model becomes too simple: **underfitting**. λ = 0 means no regularisation (plain least squares). λ is a hyperparameter chosen by validation or cross-validation. (Libraries name it differently: scikit-learn uses `alpha` for Ridge and Lasso and `C`, its inverse, for logistic regression and SVMs. The concept is the same.)

**How it works: contrast table (L1 vs L2)**

| | L1 (Lasso) | L2 (Ridge) |
|---|---|---|
| Penalty | λ Σ|wᵢ| | λ Σ wᵢ² |
| Effect on weights | Some become exactly 0 (sparse) | All shrink towards 0, rarely exactly 0 |
| Feature selection | Yes, built in | No |
| Correlated features | Tends to keep one, drop others | Shares weight among them |
| Elastic Net | | Mix of both via a ratio |

**Worked example** `[ILLUSTRATIVE]` Weights w = (3, −1, 0, 2). L1 penalty = λ × (3 + 1 + 0 + 2) = 6λ. L2 penalty = λ × (9 + 1 + 0 + 4) = 14λ. With λ = 0.5: L1 adds 3 to the loss, L2 adds 7. A credit model with 300 bureau variables, many irrelevant: Lasso can zero out most of them, leaving a short list that is easier to explain.

**Key terms**

| Term | Meaning |
|---|---|
| Regularisation | Adding a penalty on weight size to reduce overfitting |
| L1 / Lasso | Absolute-value penalty; produces sparse weights |
| L2 / Ridge | Squared penalty; shrinks weights |
| Elastic Net | Combination of L1 and L2 |
| λ (lambda, alpha) | Regularisation strength; higher = simpler model |

**Common mistakes**
- Swapping them: **L1 → sparsity (zeros)**, **L2 → shrinkage**.
- Thinking more regularisation is always safer. Too much causes underfitting.

**Exam takeaways**
- L1 = Lasso = zeros = feature selection. L2 = Ridge = shrink all. Elastic Net = both.
- λ ↑ → weights ↓, variance ↓, bias ↑ (risk of underfitting). λ ↓ → risk of overfitting.

---

### Lesson 2.6 · S1.C.2.06 · Regularization in deep learning: dropout, early stopping, weight decay, data augmentation · `IMPLIED` · P2 · max L4

**Learning objectives**
- Explain how each of the four methods reduces overfitting.
- Choose a method for a described situation (L4).

**Concept**

`[FACT · SRC-294]` **Dropout**: "The key idea is to randomly drop units (along with their connections) from the neural network during training." This prevents units from relying too much on one another. At test time the full network is used with scaled-down weights, approximating an average of the many thinned networks. It "significantly reduces overfitting".

`[FACT · SRC-296]` **Early stopping** is a regularisation method that does not compute a complexity penalty: training is ended "when the loss curve for the validation set starts to increase". It usually increases training loss but can decrease test loss.

`[FACT · SRC-306]` **Weight decay** restricts the values the parameters can take; with minibatch SGD it is the same as L2 regularisation. The penalty makes the optimiser "decay" each weight at every step. Its strength λ is a non-negative hyperparameter tuned on validation data, and deep-learning frameworks build weight decay into their optimisers.

`[FACT · SRC-307]` **Data augmentation** (for images) "generates similar but distinct training examples after a series of random changes to the training images", such as flipping, cropping and colour changes. This expands the training set and lets models "rely less on certain attributes". It is applied to training examples only, not to test data.

`[EXPLANATION]` "Neural network", "unit" and "layer" are taught fully in M08. For this lesson you only need: a neural network is a model with very many weights arranged in layers of units, which makes it very flexible and therefore prone to overfitting.

| Method | What it changes | When it is a natural choice `[EXPLANATION]` |
|---|---|---|
| Dropout | Randomly switches off units during training | Large networks that memorise training data |
| Early stopping | When training stops | Validation loss starts rising while training loss falls |
| Weight decay | Adds an L2-type penalty in the optimiser | Weights growing large; general default |
| Data augmentation | The training data (more varied copies) | Few training images or documents; label-preserving changes exist |

**Worked example** `[ILLUSTRATIVE]` A cheque-image classifier reaches 99% training accuracy but 85% validation accuracy, and validation loss starts rising after epoch 8. Reasonable steps: stop at about epoch 8 (early stopping), add small random rotations and brightness changes to training images (augmentation), and add dropout. Do not augment the test images.

**Key terms**

| Term | Meaning |
|---|---|
| Dropout | Randomly dropping units during training |
| Early stopping | Stopping when validation loss stops improving |
| Weight decay | L2-style shrinkage built into the optimiser |
| Data augmentation | Label-preserving random changes to training data |

**Common mistakes**
- Applying dropout or augmentation at test time. Both are training-time techniques.
- Thinking early stopping lowers training loss. It usually leaves training loss higher, in exchange for better validation and test loss.

**Exam takeaways**
- Dropout = drop random units in training. Early stopping = stop when validation loss rises. Weight decay ≈ L2. Augmentation = varied training copies, training only.

---

### Lesson 2.7 · S1.C.2.07 · Hyperparameters vs parameters; grid search, random search · `IMPLIED` · P2 · max L4

**Learning objectives**
- Tell parameters from hyperparameters with examples.
- Contrast grid search and random search and count grid combinations.
- Choose a search strategy for a budget (L4).

**Concept**

`[FACT · SRC-303]` "Hyperparameters are values that you control; parameters are values that the model calculates during training", such as the weights and bias.

`[FACT · SRC-300]` Hyper-parameters are "parameters that are not directly learnt within estimators"; examples include C, kernel and gamma for a support vector classifier and alpha for Lasso. **Grid search** "exhaustively considers all parameter combinations" from a given grid. **Randomized search** samples a given number of candidates from a parameter space with specified distributions; its benefits are that "a budget can be chosen independent of the number of parameters and possible values" and that adding parameters that do not influence performance does not decrease efficiency.

`[FACT · SRC-297]` Bergstra and Bengio (JMLR 2012) report that "randomly chosen trials are more efficient for hyper-parameter optimization than trials on a grid", because for most datasets "only a few of the hyper-parameters really matter", and which ones matter differs across datasets.

**How it works**

```text
Grid:   C ∈ {0.1, 1, 10, 100}  ×  gamma ∈ {0.01, 0.1, 1}  → 4 × 3 = 12 combinations
        with 5-fold CV → 12 × 5 = 60 model fits
Random: fix a budget, e.g. 20 candidates sampled from distributions over C and gamma → 20 × 5 = 100 fits,
        regardless of how many hyperparameters are searched
```

**Worked example** `[ILLUSTRATIVE]` A team has time for about 30 model fits and wants to tune 6 hyperparameters. A grid with just 3 values each would need 3⁶ = 729 combinations, far over budget. Random search with 30 candidates fits the budget and, if only 2 of the 6 really matter, explores those 2 much more finely than a coarse grid would.

| Parameter (learned) | Hyperparameter (set before training) |
|---|---|
| Regression coefficients, neural-network weights and biases | Learning rate, λ/alpha, k in k-NN, tree max_depth, number of trees, C and kernel in SVM, k in k-means |

**Key terms**

| Term | Meaning |
|---|---|
| Parameter | Value learned from data during training |
| Hyperparameter | Value set by you that controls training or model structure |
| Grid search | Try every combination of listed values |
| Random search | Try a fixed number of randomly sampled combinations |

**Common mistakes**
- Calling the weights hyperparameters. Weights are learned parameters.
- Tuning hyperparameters on the test set. Use validation data or cross-validation.

**Exam takeaways**
- Grid size = product of the number of values per hyperparameter (× folds for CV fits).
- Random search: fixed budget, efficient when few hyperparameters matter.

---

### Lesson 2.8 · S1.C.2.08 · Data leakage during validation (scaling before split, target leakage) · `IMPLIED` · P2 · max L4 · banking context

**Learning objectives**
- Define data leakage.
- Spot preprocessing leakage and target leakage in a pipeline description.
- Fix a leaky pipeline (L4).

**Concept**

`[FACT · SRC-048]` "Data leakage occurs when information that would not be available at prediction time is used when building the model. This results in overly optimistic performance estimates", and worse performance on genuinely new data. For example, a normalisation step that divides by the average should use the average of the training subset, not of all the data. The rule: "Always split the data into train and test subsets first, particularly before any preprocessing steps", and never include test data when fitting transformers. Pipelines prevent leakage in cross-validation because each fold refits the preprocessing on its own training part.

`[FACT · SRC-050]` Preprocessing such as standardisation and feature selection "should be learnt from a training set and applied to held-out data for prediction".

`[EXPLANATION]` Two families of leakage:
- **Preprocessing (train-test contamination):** scaling, imputing missing values, selecting features or balancing classes using statistics from the whole dataset before splitting. The test set has "leaked" into training.
- **Target leakage:** a feature that contains information about the label that would not exist at prediction time. Example: using "number of collection calls made" to predict loan default. Collection calls happen **after** a default starts, so the model looks excellent in validation and fails in production.

**Worked example** `[ILLUSTRATIVE]`

| Pipeline step | Leaky? | Fix |
|---|---|---|
| Standardise all 10,000 rows, then split 80/20 | Yes | Split first; fit the scaler on the 8,000 training rows; apply it to the 2,000 test rows |
| Select the 25 features most correlated with the label on all data, then cross-validate | Yes | Put feature selection inside a pipeline so it is refit in each fold |
| Feature "account_closed_flag" set when a loan is written off | Yes (target leakage) | Remove features created after the outcome |
| Feature "applicant income at application date" | No | Available at prediction time |

**Key terms**

| Term | Meaning |
|---|---|
| Data leakage | Using information unavailable at prediction time during model building |
| Train-test contamination | Preprocessing fitted on data that includes the test set |
| Target leakage | A feature that encodes the outcome or is created after it |
| Pipeline | Chained preprocessing and model, refit per training fold |

**Common mistakes**
- Thinking leakage only means copying test rows into training. Fitting a scaler on all rows is leakage too.
- Celebrating a suspiciously perfect validation score. Check for target leakage first.

**Exam takeaways**
- Split first, then fit preprocessing on training data only; use pipelines inside cross-validation.
- A feature recorded after the outcome is target leakage.

---

### Unit 2 comparisons

| Commonly confused pair | Difference |
|---|---|
| Validation set vs test set | Used repeatedly to choose vs used once at the end (SRC-301, SRC-295) |
| k-fold vs stratified k-fold | Random folds vs folds keeping class proportions (SRC-050) |
| k-fold vs leave-one-out | k models vs n models (SRC-050) |
| Random k-fold vs time-series split | Shuffled folds vs train on past, test on next period (SRC-050) |
| Overfitting vs underfitting | Train good, validation poor vs both poor (SRC-299) |
| Bias vs variance | Systematic error vs sensitivity to the training set (SRC-299) |
| **L1 vs L2 regularisation** | Sparse (zeros), feature selection vs shrinkage of all weights (SRC-052) |
| Dropout vs early stopping | Random units dropped during training vs stop when validation loss rises (SRC-294, SRC-296) |
| Weight decay vs L2 | Same idea, implemented in the optimiser (SRC-306) |
| Parameter vs hyperparameter | Learned vs set by you (SRC-303) |
| Grid vs random search | All combinations vs fixed budget of samples (SRC-300, SRC-297) |
| Preprocessing leakage vs target leakage | Test statistics used in fitting vs feature carrying the outcome |

### Unit 2 misconceptions checklist

| Misconception | Correction |
|---|---|
| "High training accuracy means a good model." | Check validation accuracy; a big gap is overfitting. |
| "More data always helps." | It helps variance, not bias (SRC-299). |
| "L2 regularisation removes features." | L2 shrinks; L1 sets weights to zero (SRC-052). |
| "A large λ is always safer." | Too large underfits. |
| "Dropout is applied at prediction time." | Training only; the full network is used at test time (SRC-294). |
| "Shuffle before every cross-validation." | Not for time-ordered data (SRC-050). |
| "Scaling before splitting is harmless." | It leaks test statistics into training (SRC-048). |

### Banking applications `[ILLUSTRATIVE]`

| Scenario | Unit 2 concept | Sensible choice |
|---|---|---|
| Fraud model with 0.2% positives | Stratified k-fold | Keep fraud share equal in every fold |
| Monthly NPA forecasting | Time-series split | Forward chaining; never validate on the past |
| Credit model with 400 bureau variables | L1 / Elastic Net | Sparse, explainable model |
| Default model that scores 99.8% AUC in validation | Target leakage check | Look for post-outcome features (collections, write-off flags) |
| Signature-image model overfitting | Augmentation, dropout, early stopping | Augment training images; stop when validation loss rises |
| Tuning a gradient-boosting model on a tight compute budget | Random search | Fixed budget of sampled settings with CV |

### Unit 2 revision summary

- **Splits:** train (fit), validation (choose), test (once, last). 70/15/15 and 80/10/10 are conventions.
- **Cross-validation:** k-fold (k models, average score); stratified (class proportions); LOO (n models, costly, high variance); time-series (train on past, test on next; no shuffle).
- **Over/underfitting:** train low + validation high error = overfit; both high = underfit.
- **Bias-variance:** bias = systematic error (underfit), variance = sensitivity (overfit). Learning curves: big gap → more data helps; both flat and low → change the model.
- **Regularisation:** L1/Lasso (zeros, selection), L2/Ridge (shrink), Elastic Net (both). λ up → simpler.
- **Deep learning:** dropout, early stopping, weight decay (≈ L2), data augmentation (training only).
- **Hyperparameters:** set by you; grid = all combinations; random = fixed budget, efficient when few matter.
- **Leakage:** split first, fit preprocessing on training only, pipelines in CV; remove post-outcome features.

---
## Unit 3. Common evaluation metrics: accuracy, precision, recall, F1 score, ROC-AUC and RMSE (S1.C.3)

**Official bullet (verbatim, SRC-001):** "Common evaluation metrics: accuracy, precision, recall, F1 score, ROC-AUC and RMSE"

### Unit learning objectives

By the end of this unit you should be able to:

1. Build a confusion matrix and name TP, FP, TN, FN and Type I / Type II errors.
2. Compute accuracy, precision, recall, specificity, F1 and F-beta by hand, without a calculator.
3. Explain why accuracy misleads on imbalanced data.
4. Read a ROC curve and interpret ROC-AUC; explain when a precision-recall curve is better.
5. Compute MAE, MSE, RMSE and interpret R², including the effect of outliers.
6. Choose a metric from the business cost of each error (fraud, loan default, AML).

### The big picture

```mermaid
flowchart TD
    A[Model output] --> B{Task type}
    B -- classification --> C[Pick a threshold → confusion matrix TP FP TN FN]
    C --> D[Count metrics: accuracy, precision, recall, specificity, F1, F-beta]
    A --> E[Scores before thresholding] --> F[Curves over all thresholds: ROC-AUC, PR curve / PR-AUC]
    B -- regression --> G[Error metrics: MAE, MSE, RMSE, R²]
    D --> H{Which error costs more?}
    F --> H
    G --> H
    H --> I[Choose the metric and the threshold the business needs]
```

`[EXPLANATION]` Read this diagram from the top. A classifier's scores become classes once you pick a threshold; counting right and wrong predictions gives the confusion matrix and the count metrics. Curves summarise behaviour over **all** thresholds. Regression uses error metrics instead. In every case the business cost of each kind of error decides which metric matters.

---

### Lesson 3.1 · S1.C.3.01 · Confusion matrix: TP, FP, TN, FN; Type I vs Type II error · `IMPLIED` · P2 · max L4

**Learning objectives**
- Define TP, FP, TN, FN and arrange them in a confusion matrix.
- Map FP and FN to Type I and Type II errors.
- Fill a confusion matrix from a scenario and read off which error is worse (L4).

**Concept**

`[FACT · SRC-284]` There are four possible outcomes for each output of a binary classifier. In a spam example: **true positive** = spam correctly classified as spam; **false positive** = not-spam misclassified as spam; **false negative** = spam misclassified as not-spam; **true negative** = not-spam correctly classified as not-spam.

`[FACT · SRC-049]` In scikit-learn's `confusion_matrix`, each row corresponds to the **true** class and each column to the **predicted** class; the documentation notes that other references may use a different convention for the axes. `[FACT · SRC-284]` Google's Machine Learning Crash Course draws its matrix the other way round (predictions in rows, ground truth in columns).

`[EXPLANATION]` So never assume the layout: read the row and column labels. In statistics, a **Type I error** is a false positive (raising an alarm when nothing is there) and a **Type II error** is a false negative (missing something real).

**How it works**

| | Predicted positive | Predicted negative |
|---|---|---|
| **Actually positive** | TP | FN (Type II) |
| **Actually negative** | FP (Type I) | TN |

`[EXPLANATION]` Layout here: actual in rows, predicted in columns (the scikit-learn convention).

**Worked example** `[ILLUSTRATIVE]` A fraud model reviews 1,000 transactions; 20 are really fraud. It flags 30. Of those 30, 15 are real fraud.
- TP = 15 (flagged and fraud); FP = 30 − 15 = 15 (flagged, genuine); FN = 20 − 15 = 5 (fraud missed); TN = 1,000 − 15 − 15 − 5 = **965**.
- The 5 FNs are Type II errors (missed fraud, money lost). The 15 FPs are Type I errors (genuine customers inconvenienced).

**Key terms**

| Term | Meaning |
|---|---|
| TP / TN | Correct positive / correct negative prediction |
| FP (Type I) | Predicted positive, actually negative (false alarm) |
| FN (Type II) | Predicted negative, actually positive (miss) |
| Confusion matrix | 2×2 (or k×k) table of actual vs predicted counts |

**Common mistakes**
- Reading a matrix with the wrong orientation. Check which axis is "actual".
- Swapping Type I and II. Type I = false **positive**; Type II = false **negative**.

**Exam takeaways**
- TP + FP = predicted positives; TP + FN = actual positives; total = TP + FP + TN + FN.
- Type I = FP (false alarm); Type II = FN (miss).

---

### Lesson 3.2 · S1.C.3.02 · Accuracy and why it misleads on imbalanced data · `EXPLICIT` · P1 · max L4 · banking context

**Learning objectives**
- Compute accuracy.
- Explain with numbers why accuracy misleads on imbalanced data, and name better alternatives (L4).

**Concept**

`[FACT · SRC-304]` Accuracy = (TP + TN) / (TP + TN + FP + FN). For imbalanced data, "a model that predicts negative 100% of the time would score 99% on accuracy, despite being useless". `[FACT · SRC-284]` A dataset is **imbalanced** "when the total of actual positives is not close to the total of actual negatives".

`[FACT · SRC-049]` Balanced accuracy "avoids inflated performance estimates on imbalanced datasets"; in the binary case it is the average of sensitivity (true positive rate) and specificity (true negative rate): ½ × (TP/(TP + FN) + TN/(TN + FP)).

**Worked example** `[ILLUSTRATIVE]`
- 10,000 loans, 100 defaults (1%). A "model" that predicts "no default" for everyone: TP = 0, FN = 100, TN = 9,900, FP = 0. Accuracy = 9,900 / 10,000 = **99%**, recall = 0 / 100 = **0**. It catches no defaulters.
- Balanced accuracy = ½ × (0 + 1) = **0.5**, the same as random guessing. This exposes the problem that accuracy hides.
- Using the fraud example of Lesson 3.1: accuracy = (15 + 965) / 1,000 = **98%**, even though a quarter of the fraud was missed.

**Key terms**

| Term | Meaning |
|---|---|
| Accuracy | Share of all predictions that are correct |
| Class imbalance | One class far rarer than the other |
| Balanced accuracy | Mean of recall and specificity (binary) |

**Common mistakes**
- Reporting accuracy alone for fraud, AML or default models, where positives are rare.
- Thinking 99% accuracy must be good. Compare with the share of the majority class first.

**Exam takeaways**
- On imbalanced data, a do-nothing model gets accuracy equal to the majority-class share.
- Use recall, precision, F1, balanced accuracy or PR-AUC instead.

---

### Lesson 3.3 · S1.C.3.03 · Precision · `EXPLICIT` · P1 · max L3

**Learning objectives**
- Define and compute precision.
- Explain when precision is the metric to protect (L3).

**Concept**

`[FACT · SRC-049]` "Intuitively, precision is the ability of the classifier not to label as positive a sample that is negative": precision = TP / (TP + FP).

`[FACT · SRC-304]` Use precision "when it's very important for positive predictions to be accurate". Precision and recall "often show an inverse relationship, where improving one of them worsens the other". Raising the threshold generally lowers false positives (precision tends to rise) and raises false negatives.

**Worked example** `[ILLUSTRATIVE]` From Lesson 3.1: precision = 15 / (15 + 15) = 15 / 30 = **0.5**. Half of the flagged transactions were really fraud. If the bank blocks cards automatically on every flag, low precision means many genuine customers are blocked.

**Key terms**

| Term | Meaning |
|---|---|
| Precision (positive predictive value) | Of the predicted positives, the share that are truly positive |

**Common mistakes**
- Using the wrong denominator. Precision divides by **predicted** positives (TP + FP), not actual positives.

**Exam takeaways**
- Precision = TP / (TP + FP): "when it says yes, how often is it right?"
- Protect precision when false positives are costly (blocking genuine customers, unnecessary investigations).

---

### Lesson 3.4 · S1.C.3.04 · Recall (sensitivity, true positive rate); specificity · `EXPLICIT` · P1 · max L3

**Learning objectives**
- Define and compute recall and specificity, and the false positive rate.
- Explain when recall is the metric to protect (L3).

**Concept**

`[FACT · SRC-049]` Recall "is the ability of the classifier to find all the positive samples": recall = TP / (TP + FN); recall is also called **sensitivity**. Specificity (true negative rate) = TN / (TN + FP).

`[FACT · SRC-304]` Recall (TPR) = TP / (TP + FN); false positive rate FPR = FP / (FP + TN). Use recall "when false negatives are more expensive than false positives"; use FPR when false positives are more expensive than false negatives.

`[EXPLANATION]` Note that FPR = 1 − specificity, because FP/(FP + TN) + TN/(TN + FP) = 1.

**Worked example** `[ILLUSTRATIVE]` From Lesson 3.1: recall = 15 / (15 + 5) = 15 / 20 = **0.75**. Specificity = 965 / (965 + 15) = 965 / 980 ≈ **0.985**. FPR = 15 / 980 ≈ **0.015**.

**Precision vs recall (contrast table)**

| | Precision | Recall |
|---|---|---|
| Question it answers | When the model says positive, how often is it right? | Of all real positives, how many did it find? |
| Formula | TP / (TP + FP) | TP / (TP + FN) |
| Hurt by | False positives | False negatives |
| Raising the threshold usually | Increases it | Decreases it |
| Protect it when | False alarms are costly | Misses are costly |

**Key terms**

| Term | Meaning |
|---|---|
| Recall / sensitivity / TPR | Share of actual positives that were found |
| Specificity / TNR | Share of actual negatives correctly left alone |
| FPR | Share of actual negatives wrongly flagged = 1 − specificity |

**Common mistakes**
- Mixing up recall and precision denominators: recall divides by **actual** positives.
- Mixing up specificity and precision. Specificity is about actual negatives; precision is about predicted positives.

**Exam takeaways**
- Recall = TP / (TP + FN); specificity = TN / (TN + FP); FPR = 1 − specificity.
- Protect recall when missing a positive is costly (fraud, AML, serious default).

---

### Lesson 3.5 · S1.C.3.05 · F1 score (harmonic mean); F-beta · `EXPLICIT` · P1 · max L3

**Learning objectives**
- Compute F1 from precision and recall.
- Explain why a harmonic mean is used and what β does in F-beta (L3).

**Concept**

`[FACT · SRC-049]` The F-measure "can be interpreted as a weighted harmonic mean of the precision and recall". Fβ = (1 + β²) × precision × recall / (β² × precision + recall). It reaches its best value at 1 and worst at 0. "With β = 1, Fβ and F1 are equivalent, and the recall and the precision are equally important."

`[FACT · SRC-304]` "The F1 score is the harmonic mean (a kind of average) of precision and recall."

`[EXPLANATION]` F1 = 2PR / (P + R). The harmonic mean is pulled towards the smaller of the two numbers, so a model cannot hide a terrible recall behind an excellent precision. In Fβ, **β > 1 gives recall more weight** (F2 is common when misses are costly), and **β < 1 gives precision more weight** (F0.5).

**Worked example** `[ILLUSTRATIVE]`
- P = 0.5, R = 0.75 (Lesson 3.1): F1 = 2 × 0.5 × 0.75 / (0.5 + 0.75) = 0.75 / 1.25 = **0.6**. The arithmetic mean would be 0.625.
- P = 1.0, R = 0.1: F1 = 2 × 0.1 / 1.1 = 0.2 / 1.1 ≈ **0.18**, while the arithmetic mean would be 0.55. The harmonic mean punishes the poor recall.
- F2 with P = 0.5, R = 1: (1 + 4) × 0.5 × 1 / (4 × 0.5 + 1) = 2.5 / 3 ≈ **0.83**; F1 for the same model is 2 × 0.5 / 1.5 ≈ 0.67. F2 rewards the perfect recall more.

**Key terms**

| Term | Meaning |
|---|---|
| F1 | Harmonic mean of precision and recall: 2PR / (P + R) |
| Fβ | Weighted harmonic mean; β > 1 favours recall, β < 1 favours precision |

**Common mistakes**
- Using the arithmetic mean. F1 is the harmonic mean and is always ≤ the arithmetic mean.
- Getting β backwards. Larger β = more weight on **recall**.

**Exam takeaways**
- F1 = 2PR / (P + R); if P = R then F1 = P = R.
- F2 favours recall; F0.5 favours precision.

---

### Lesson 3.6 · S1.C.3.10 · Hand computation of metrics from counts without a calculator · `SUPPORTING` · P3 · max L3

**Classification note.** `[DESIGN]` This microtopic is SUPPORTING in the package: a skill the official metrics need because the exam has no calculator. Practice items on it are allowed but limited.

**Learning objectives**
- Compute all count metrics from one confusion matrix quickly by hand.
- Use fraction shortcuts to avoid long division (L3).

**Concept**

`[FACT · SRC-001]` The PK paper does not allow a calculator. `[DERIVED]` 75 minutes for 60 questions gives 75 seconds per question, so a metric computation must take well under a minute.

`[EXPLANATION]` Shortcuts that work in an exam:
1. **Write the four counts first** and check they add to the total.
2. **Keep fractions as fractions** until the end: 15/20 = 3/4 = 0.75.
3. **F1 from counts directly:** F1 = 2TP / (2TP + FP + FN). This avoids computing P and R first.
4. **Compare, do not compute,** when options are far apart: 45/50 is clearly 0.9.
5. **Specificity and FPR add to 1**, so compute one and subtract.

**Worked example** `[ILLUSTRATIVE]` TP = 40, FP = 10, FN = 10, TN = 140 (total 200).
- Accuracy = (40 + 140) / 200 = 180 / 200 = **0.9**.
- Precision = 40 / 50 = **0.8**. Recall = 40 / 50 = **0.8**. F1 = 2 × 40 / (80 + 10 + 10) = 80 / 100 = **0.8** (P = R, so F1 equals both).
- Specificity = 140 / 150 = 14/15 ≈ **0.93**; FPR = 10 / 150 = 1/15 ≈ **0.07**.

**Key terms**

| Term | Meaning |
|---|---|
| F1 count formula | 2TP / (2TP + FP + FN) |

**Common mistakes**
- Converting to decimals too early and making rounding slips (`CALCULATION_SLIP`).
- Forgetting to check that the four counts sum to the total.

**Exam takeaways**
- Use F1 = 2TP / (2TP + FP + FN). Keep fractions until the last step. Specificity + FPR = 1.

---

### Lesson 3.7 · S1.C.3.06 · ROC curve (TPR vs FPR) and ROC-AUC interpretation; threshold selection · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Describe how a ROC curve is drawn and what its axes are.
- Interpret AUC values (1.0, 0.5) and its ranking meaning.
- Choose an operating threshold on the curve from error costs (L4).

**Concept**

`[FACT · SRC-293]` "The ROC curve is a visual representation of model performance across all thresholds": it plots the true positive rate (TPR) against the false positive rate (FPR) at each threshold. The area under it, **AUC**, represents the probability that the model, given a randomly chosen positive and a randomly chosen negative example, ranks the positive higher. A perfect model has AUC 1.0; random guessing gives 0.5. The best threshold depends on the relative costs of errors: if false positives are costly, choose a point with lower FPR even if TPR drops; if missed positives are costlier, favour higher TPR. ROC-AUC works best on roughly balanced data; for imbalanced data, precision-recall curves may compare models better.

**How it works**

```text
For each threshold t from high to low:
    predict positive if score ≥ t
    compute TPR = TP/(TP+FN) and FPR = FP/(FP+TN)
    plot the point (FPR, TPR)
Threshold very high → (0, 0): nothing flagged.   Threshold very low → (1, 1): everything flagged.
Diagonal from (0,0) to (1,1) = random ranking (AUC 0.5).
```

**Worked example** `[ILLUSTRATIVE]` Four applicants with default scores: A 0.9 (defaulted), B 0.7 (repaid), C 0.6 (defaulted), D 0.2 (repaid). Positive-negative pairs: (A, B), (A, D), (C, B), (C, D). The positive outranks the negative in (A,B), (A,D) and (C,D), but not in (C,B), because C's 0.6 is below B's 0.7. AUC = 3 / 4 = **0.75**.

**Key terms**

| Term | Meaning |
|---|---|
| ROC curve | TPR (y-axis) vs FPR (x-axis) over all thresholds |
| ROC-AUC | Area under ROC; probability a random positive outranks a random negative |
| Operating point | The threshold chosen for deployment |

**Common mistakes**
- Thinking AUC depends on one chosen threshold. It summarises all thresholds.
- Treating AUC 0.5 as "half right". It means no better than random ranking.
- Putting precision on the ROC axes. ROC uses TPR and FPR.

**Exam takeaways**
- ROC: TPR vs FPR. AUC 1.0 perfect, 0.5 random; AUC = ranking probability.
- Pick the threshold by error cost; on heavily imbalanced data also look at the PR curve.

---

### Lesson 3.8 · S1.C.3.07 · Precision-recall curve and PR-AUC for imbalanced data · `IMPLIED` · P2 · max L4

**Learning objectives**
- Describe the precision-recall curve and average precision.
- Explain why PR curves are more informative than ROC curves on imbalanced data, using the baselines (L4).

**Concept**

`[FACT · SRC-049]` The precision-recall curve is computed "from the ground truth label and a score given by the classifier by varying a decision threshold". **Average precision** AP = Σₙ (Rₙ − Rₙ₋₁) Pₙ summarises it; "with random predictions, the AP is the fraction of positive samples", and higher is better (0 to 1).

`[FACT · SRC-298]` Saito and Rehmsmeier (PLoS ONE, 2015) found that "the visual interpretability of ROC plots in the context of imbalanced datasets can be deceptive" and recommend precision-recall plots as the most informative visual tool for imbalanced data. The PR baseline is "determined by the ratio of positives (P) and negatives (N) as y = P / (P + N)", while a random classifier on a ROC plot is the diagonal from (0, 0) to (1, 1).

`[EXPLANATION]` Why: FPR divides by the number of negatives. When negatives vastly outnumber positives, even thousands of false positives give a tiny FPR, so the ROC curve still looks excellent. Precision divides by predicted positives, so those false positives show up immediately.

**Worked example** `[ILLUSTRATIVE]` 100,000 transactions, 100 fraud. A model at some threshold finds 80 frauds (TP = 80) and flags 1,920 genuine ones (FP = 1,920). FPR = 1,920 / 99,900 ≈ **0.02**, which looks excellent on a ROC curve. Precision = 80 / 2,000 = **0.04**: only 4% of alerts are real. The PR baseline is 100 / 100,000 = 0.001, so the PR curve shows both how much better than random the model is and how many alerts investigators must work through.

**Key terms**

| Term | Meaning |
|---|---|
| PR curve | Precision (y) vs recall (x) over all thresholds |
| Average precision / PR-AUC | Summary of the PR curve; random baseline = positive share |

**Common mistakes**
- Thinking the PR random baseline is 0.5. It equals the share of positives.
- Trusting a high ROC-AUC alone on rare-event data.

**Exam takeaways**
- Rare positives (fraud, AML) → PR curve / PR-AUC is more informative than ROC-AUC.
- PR baseline = P / (P + N); ROC baseline = diagonal, AUC 0.5.

---

### Lesson 3.9 · S1.C.3.08 · RMSE; MAE, MSE, R-squared; effect of outliers on RMSE vs MAE · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Compute MAE, MSE and RMSE by hand.
- Interpret R², including 0 and negative values.
- Explain and use the effect of outliers on RMSE vs MAE (L4).

**Concept**

`[FACT · SRC-287]` MAE is "the average of L1 losses across a set of N examples" (absolute errors); MSE is "the average of L2 losses" (squared errors); RMSE is "the square root of the mean squared error". Because squaring makes large errors grow much faster, "MSE moves the model more toward the outliers, while MAE doesn't"; MAE is more robust when significant outliers should not dominate, and MSE suits cases where large errors must be penalised heavily.

`[FACT · SRC-308]` For R² (coefficient of determination): "Best possible score is 1.0 and it can be negative (because the model can be arbitrarily worse)." A constant model that always predicts the average y gets R² = 0.0.

`[EXPLANATION]` R² = 1 − (sum of squared residuals) / (sum of squared deviations of y from its mean). RMSE is in the **same units** as the target (rupees, days), which makes it easier to explain than MSE.

**Worked example** `[ILLUSTRATIVE]` Actual loan amounts (₹ lakh): 10, 12, 14, 20. Predicted: 11, 12, 13, 16. Errors: −1, 0, 1, 4.
- MAE = (1 + 0 + 1 + 4) / 4 = 6 / 4 = **1.5**.
- MSE = (1 + 0 + 1 + 16) / 4 = 18 / 4 = **4.5**. RMSE = √4.5 ≈ **2.12**.
- The single error of 4 contributes 16 of the 18 in MSE: RMSE (2.12) sits well above MAE (1.5) because of that one large error. With all four errors equal to 1.5, MAE and RMSE would both be 1.5. **RMSE ≥ MAE always**, and the gap grows with outliers.
- R²: mean of actuals = 56 / 4 = 14. Squared deviations: 16, 4, 0, 36 → 56. R² = 1 − 18 / 56 = 38 / 56 ≈ **0.68**.

**Key terms**

| Term | Meaning |
|---|---|
| MAE | Mean of absolute errors |
| MSE | Mean of squared errors |
| RMSE | √MSE; same units as the target |
| R² | 1 − residual SS / total SS; 1 is perfect, 0 = predicting the mean, can be negative |

**Common mistakes**
- Thinking R² cannot be negative. On new data a bad model can do worse than predicting the mean.
- Thinking MAE and RMSE react equally to outliers. RMSE reacts far more.

**Exam takeaways**
- RMSE ≥ MAE; a big gap signals large errors or outliers.
- Use MAE when outliers should not dominate; RMSE when big errors are especially bad.
- R² = 1 perfect, 0 = mean-only model, negative = worse than the mean.

---

### Lesson 3.10 · S1.C.3.09 · Metric choice by business cost (fraud detection, loan default, AML) · `IMPLIED` · P2 · max L5 · banking context

**Learning objectives**
- Identify which error (FP or FN) is costlier in a banking scenario.
- Choose the primary metric and threshold direction, and justify it (L5: evaluate trade-offs).

**Concept**

`[FACT · SRC-304]` Use recall when false negatives are more expensive than false positives; use precision when it is very important for positive predictions to be accurate; use FPR when false positives are more expensive than false negatives. `[FACT · SRC-293]` The threshold on the ROC curve should be chosen from the relative cost of errors. `[FACT · SRC-298]` For imbalanced data, precision-recall analysis is more informative.

`[EXPLANATION]` A practical method:
1. Name the positive class (fraud, default, suspicious transaction).
2. Write the cost of a FN (miss) and of a FP (false alarm) in business terms.
3. If FN cost ≫ FP cost → maximise recall (or Fβ with β > 1) subject to a workable precision; lower the threshold.
4. If FP cost ≫ FN cost → protect precision or keep FPR low; raise the threshold.
5. If positives are rare, judge models with PR-AUC, not accuracy.
6. Often the constraint is capacity: "investigators can review 500 alerts a day" fixes how many positives you can afford, so you maximise recall (or precision) at that alert volume.

**Worked example** `[ILLUSTRATIVE]`

| Scenario | Costlier error | Primary metric | Threshold direction |
|---|---|---|---|
| Card fraud, losses large, a quick SMS check resolves false alarms | FN (missed fraud) | Recall at acceptable precision; PR-AUC | Lower |
| Automatic loan rejection with no human review | FP (good customer rejected: lost business, fairness concerns) and FN (bad loan) both matter | Precision of the "reject" decision, plus recall; cost-weighted | Set from expected profit per decision |
| AML suspicious-transaction alerts with limited investigators | FN is serious (regulatory and criminal risk), but FPs consume scarce analyst time | Recall at a fixed alert capacity; precision of alerts | Lower, within capacity |
| Marketing cross-sell offer | FP cheap (an unwanted offer), FN cheap (a missed sale) | Precision at top-k or lift | Rank and target the top |

**Key terms**

| Term | Meaning |
|---|---|
| Cost of error | Business impact of a FP or FN |
| Operating constraint | A fixed review capacity or budget that limits positives |

**Common mistakes**
- Choosing accuracy for rare-event problems.
- Choosing a metric without stating which error is costlier.

**Exam takeaways**
- Fraud and AML: misses are costly → recall (with precision kept workable), PR-AUC.
- When false alarms are costly or capacity is limited → precision / low FPR.
- Always justify the metric from the cost of FP vs FN.

---

### Unit 3 comparisons

| Commonly confused pair | Difference |
|---|---|
| Type I vs Type II | False positive vs false negative |
| **Precision vs recall** | TP/(TP+FP), hurt by false alarms vs TP/(TP+FN), hurt by misses (SRC-049) |
| Recall vs specificity | Share of positives found vs share of negatives correctly left alone (SRC-049) |
| Specificity vs FPR | TN/(TN+FP) vs FP/(FP+TN) = 1 − specificity |
| Accuracy vs balanced accuracy | All correct / total vs mean of recall and specificity (SRC-049) |
| F1 vs F2 | Equal weight vs recall weighted more (SRC-049) |
| ROC vs PR curve | TPR vs FPR (baseline diagonal) vs precision vs recall (baseline = positive share) (SRC-293, SRC-298) |
| MAE vs RMSE | Robust to outliers vs penalises large errors more (SRC-287) |
| MSE vs RMSE | Squared units vs target units |
| R² = 0 vs R² < 0 | As good as predicting the mean vs worse than the mean (SRC-308) |

### Unit 3 misconceptions checklist

| Misconception | Correction |
|---|---|
| "99% accuracy means a great fraud model." | With 1% fraud, predicting "no fraud" always gets 99% (SRC-304). |
| "The confusion matrix always has actual values in rows." | Conventions differ (SRC-049 vs SRC-284). Read the labels. |
| "F1 is the average of precision and recall." | It is the harmonic mean, pulled towards the smaller value. |
| "AUC 0.5 is half-good." | It is random ranking. |
| "A high ROC-AUC is enough for rare events." | Check precision-recall too (SRC-298). |
| "R² is always between 0 and 1." | It can be negative (SRC-308). |
| "RMSE and MAE are interchangeable." | RMSE grows faster with large errors (SRC-287). |

### Banking applications `[ILLUSTRATIVE]`

| Scenario | Unit 3 concept | Sensible choice |
|---|---|---|
| Card fraud monitoring | Recall, PR-AUC, threshold | Maximise recall at a tolerable alert rate |
| Credit default scorecard | ROC-AUC for ranking; precision/recall at the cut-off | Report AUC and the confusion matrix at the approval threshold |
| AML alerting with 300 alerts/day capacity | Recall at fixed alert volume | Rank by score; take the top 300 |
| Loan-amount prediction | MAE vs RMSE | MAE if a few huge loans should not dominate; RMSE if large errors are especially harmful |
| Branch cash-demand forecasting | RMSE, R² | RMSE in rupees for operations; R² for model comparison |

### Unit 3 revision summary

- **Confusion matrix:** TP, FP (Type I), FN (Type II), TN; check the orientation.
- **Accuracy** = (TP + TN)/total; misleading on imbalanced data; balanced accuracy = mean of recall and specificity.
- **Precision** = TP/(TP + FP); **recall** = TP/(TP + FN); **specificity** = TN/(TN + FP); FPR = 1 − specificity.
- **F1** = 2PR/(P + R) = 2TP/(2TP + FP + FN); Fβ: β > 1 favours recall.
- **ROC:** TPR vs FPR over thresholds; AUC 1 perfect, 0.5 random; ranking probability.
- **PR curve:** precision vs recall; baseline = positive share; better for rare events.
- **Regression:** MAE (robust), MSE, RMSE (≥ MAE; outlier-sensitive; target units), R² (1 perfect, 0 mean, can be negative).
- **Metric choice:** name the costlier error; misses costly → recall; false alarms costly → precision / low FPR; capacity limits → recall or precision at fixed volume.

---

## Module M07 final revision sheet (one page)

| Topic | Remember |
|---|---|
| Learning types | Supervised (labels), unsupervised (none), semi-supervised (few + many unlabelled), self-supervised (labels from data) |
| Regression | Number; least squares; LINE; polynomial is linear in coefficients |
| Loss and GD | MSE / cross-entropy; w ← w − η × gradient; η too big bounces |
| Classification | Category; threshold; logistic = sigmoid + log-loss |
| k-NN / NB / tree / SVM | Vote / independence / Gini-entropy-gain / margin-support vectors-kernels |
| Ensembles | Bagging, random forest (parallel, variance) vs boosting (sequential, errors) |
| k-means | Assign, recompute means, repeat; needs k; elbow, silhouette (−1..1); k-medoids robust |
| Hierarchical / DBSCAN | Single (min), complete (max), average; DBSCAN density, noise, no k |
| PCA | Orthogonal max-variance components; unsupervised; scale first |
| Anomaly | Isolation forest short paths; statistical distance |
| Splits | Train fit, validation choose, test once |
| CV | k-fold (k fits), stratified, LOO (n fits), time-series forward chaining |
| Over/underfit | Train low + val high error = overfit; both high = underfit |
| Bias/variance | Underfit/overfit; learning curve gap → more data helps |
| L1 / L2 | Zeros, selection / shrink; λ up → simpler |
| DL regularisation | Dropout, early stopping, weight decay, augmentation (training only) |
| Hyperparameters | Set by you; grid = product of values; random = fixed budget |
| Leakage | Split first; fit preprocessing on train only; drop post-outcome features |
| Count metrics | Acc, P = TP/(TP+FP), R = TP/(TP+FN), Spec = TN/(TN+FP), F1 = 2TP/(2TP+FP+FN) |
| Curves | ROC TPR vs FPR (AUC 0.5 random); PR curve for rare events (baseline = positive share) |
| Regression metrics | MAE robust; RMSE ≥ MAE, outlier-sensitive; R² can be negative |
| Metric choice | Costlier error decides; fraud/AML → recall; false alarms → precision |

## Sources cited in this module

Existing register entries cited: SRC-001, SRC-048, SRC-049, SRC-050, SRC-051, SRC-052, SRC-107, SRC-123, SRC-126 (SRC-048 to SRC-052 and SRC-126 re-checked for this module). New sources for this module: SRC-284 to SRC-311, listed in `m07_source_additions.csv` (to be merged into `academic-handoff/source_register.csv` by the register thread). See `m07_content_manifest.json` → `sources` for what each supports and how it was accessed.

*End of module M07 learning notes.*
