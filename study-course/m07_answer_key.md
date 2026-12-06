# Module M07: answer key and explanations

**Status:** Reviewed 2026-12-05 (Claude (delegated review for Virendra)): 75 items APPROVED, 0 RETIRED (none), 0 kept DRAFT_FOR_REVIEW. All items stay inactive (active=false). Do not open this file until you have answered the whole set.

**Version:** module-v1 (2026-12-05). Items IT-12100 to IT-12174, authored to the M09 pilot v1.1 standard.

**How to read it.** Each entry gives the keyed answer for the 5-option form and for the 4-option form (`options_4` in the question file), the explanation with source IDs, why each wrong option is wrong, and the lesson to revisit. Source IDs resolve in `academic-handoff/source_register.csv` or, for SRC-270 onward, in `m07_source_additions.csv` until merged.

**After checking:** tag each miss with one error tag (CONCEPT_GAP, CONFUSION_BETWEEN_SIMILAR_TERMS, MISREAD_QUESTION, CALCULATION_SLIP, TIME_PRESSURE_GUESS, OVERTHINKING_CHANGED_CORRECT, OUT_OF_SYLLABUS_UNKNOWN) and re-read the named lesson before re-trying.

## PS-M07-U1: Unit 1: Supervised and unsupervised learning; regression, classification and clustering

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-12100 | S1.C.1.03 | B | B | D1 / L1 |
| 2 | IT-12101 | S1.C.1.11 | E | B | D1 / L1 |
| 3 | IT-12102 | S1.C.1.05 | A | A | D1 / L1 |
| 4 | IT-12103 | S1.C.1.06 | A | D | D1 / L1 |
| 5 | IT-12104 | S1.C.1.09 | D | A | D1 / L1 |
| 6 | IT-12105 | S1.C.1.10 | C | D | D1 / L1 |
| 7 | IT-12106 | S1.C.1.11 | A | A | D1 / L2 |
| 8 | IT-12107 | S1.C.1.01 | D | A | D1 / L2 |
| 9 | IT-12108 | S1.C.1.01 | D | B | D2 / L2 |
| 10 | IT-12109 | S1.C.1.03 | A | A | D2 / L2 |
| 11 | IT-12110 | S1.C.1.04 | A | D | D2 / L2 |
| 12 | IT-12111 | S1.C.1.05 | E | C | D2 / L2 |
| 13 | IT-12112 | S1.C.1.06 | A | A | D2 / L2 |
| 14 | IT-12113 | S1.C.1.07 | E | C | D2 / L2 |
| 15 | IT-12114 | S1.C.1.08 | C | A | D2 / L2 |
| 16 | IT-12115 | S1.C.1.08 | C | A | D2 / L2 |
| 17 | IT-12116 | S1.C.1.09 | D | D | D2 / L2 |
| 18 | IT-12117 | S1.C.1.10 | C | C | D2 / L2 |
| 19 | IT-12118 | S1.C.1.03 | C | A | D2 / L2 |
| 20 | IT-12119 | S1.C.1.11 | E | C | D2 / L3 |
| 21 | IT-12120 | S1.C.1.05 | C | B | D2 / L3 |
| 22 | IT-12121 | S1.C.1.01 | D | C | D2 / L3 |
| 23 | IT-12122 | S1.C.1.03 | B | C | D3 / L3 |
| 24 | IT-12123 | S1.C.1.04 | E | C | D3 / L3 |
| 25 | IT-12124 | S1.C.1.05 | D | D | D3 / L3 |
| 26 | IT-12125 | S1.C.1.07 | A | C | D3 / L3 |
| 27 | IT-12126 | S1.C.1.04 | B | C | D3 / L4 |
| 28 | IT-12127 | S1.C.1.12 | A | C | D3 / L4 |
| 29 | IT-12128 | S1.C.1.07 | A | B | D4 / L4 |
| 30 | IT-12129 | S1.C.1.12 | E | C | D4 / L5 |

### 1. IT-12100 · S1.C.1.03 · conceptual · D1 / L1 · FOUNDATION

**Question.** Ordinary least squares chooses the regression coefficients so as to minimise which quantity?

- A. The largest single residual in the data
- B. The sum of squared residuals
- C. The correlation between pairs of features
- D. The sum of absolute coefficient values
- E. The number of misclassified examples

**Answer: B** (4-option form: B). The sum of squared residuals

**Explanation.** Ordinary least squares fits a linear model with coefficients that minimise the residual sum of squares between observed and predicted targets (SRC-052).

**Why the other options are wrong:**
- A: OLS sums all squared residuals; it does not minimise only the largest one.
- C: Feature correlation is a property of the data, not the quantity OLS minimises.
- D: The sum of absolute coefficients is the L1 (Lasso) penalty, not the OLS objective.
- E: Counting misclassifications applies to classification, not linear regression.

**Sources:** SRC-052. **Revisit:** m07_learning_notes.md Lesson 1.2.

### 2. IT-12101 · S1.C.1.11 · conceptual · D1 / L1 · FOUNDATION

**Question.** Which loss is usually minimised when training a classifier such as logistic regression or a neural-network classifier?

- A. Mean squared error of class IDs
- B. R-squared of the predictions
- C. Silhouette coefficient
- D. Mean absolute error of the inputs
- E. Cross-entropy (log loss)

**Answer: E** (4-option form: B). Cross-entropy (log loss)

**Explanation.** For classification, the loss minimised in gradient-based training is cross-entropy (SRC-123); MSE is the usual regression loss (SRC-287).

**Why the other options are wrong:**
- A: Class IDs are labels, not quantities; squared error on them is the wrong loss.
- B: R-squared is a regression evaluation metric, not a classification loss.
- C: Silhouette scores clustering quality and uses no labels.
- D: Inputs are not predicted, so their error is not a training loss.

**Sources:** SRC-123, SRC-287. **Revisit:** m07_learning_notes.md Lesson 1.3.

### 3. IT-12102 · S1.C.1.05 · conceptual · D1 / L1 · FOUNDATION

**Question.** What is the "naive" assumption in Naive Bayes classifiers?

- A. Features are independent of each other given the class
- B. Each prediction uses only the single nearest example
- C. The decision boundary must have the maximum margin
- D. All classes have exactly equal prior probabilities
- E. Every feature has been standardised to unit variance

**Answer: A** (4-option form: A). Features are independent of each other given the class

**Explanation.** Naive Bayes applies Bayes' theorem with the "naive" assumption of conditional independence between every pair of features given the class (SRC-289).

**Why the other options are wrong:**
- B: Using the nearest example describes 1-nearest-neighbour classification.
- C: Maximum margin describes support vector machines.
- D: Priors are estimated from the data; they need not be equal.
- E: Standardisation is a preprocessing step, not the naive assumption.

**Sources:** SRC-289. **Revisit:** m07_learning_notes.md Lesson 1.5.

### 4. IT-12103 · S1.C.1.06 · conceptual · D1 / L1 · FOUNDATION

**Question.** Which description best defines a random forest?

- A. Bagged decision trees using random feature subsets at splits
- B. Linear models trained one after another on residuals
- C. One deep decision tree pruned using cross-validation
- D. k-means clustering repeated on random subsets of rows
- E. A single neural network initialised with random weights

**Answer: A** (4-option form: D). Bagged decision trees using random feature subsets at splits

**Explanation.** A random forest builds each tree from a bootstrap sample and considers a random subset of features at each split, then combines the trees; this reduces variance (SRC-285).

**Why the other options are wrong:**
- B: Sequential training on residuals describes boosting.
- C: A random forest is many trees, not one pruned tree.
- D: Random forests are supervised tree ensembles, not repeated clustering.
- E: Random weight initialisation of one network is not an ensemble of trees.

**Sources:** SRC-285. **Revisit:** m07_learning_notes.md Lesson 1.6.

### 5. IT-12104 · S1.C.1.09 · conceptual · D1 / L1 · FOUNDATION

**Question.** What are the principal components produced by PCA?

- A. Random projections that all carry equal importance
- B. Decision rules learned from the labelled examples
- C. Original features, ranked by correlation with the label
- D. Orthogonal directions, ordered by variance explained
- E. Clusters of customers, ordered by their size

**Answer: D** (4-option form: A). Orthogonal directions, ordered by variance explained

**Explanation.** PCA decomposes a multivariate dataset into successive orthogonal components that explain a maximum amount of the variance (SRC-292). The first component explains the most.

**Why the other options are wrong:**
- A: Components are ordered: the first explains the most variance.
- B: PCA is unsupervised and learns no decision rules.
- C: Components are new combined directions, and PCA does not use a label.
- E: PCA does not form clusters.

**Sources:** SRC-292. **Revisit:** m07_learning_notes.md Lesson 1.9.

### 6. IT-12105 · S1.C.1.10 · conceptual · D1 / L1 · FOUNDATION

**Question.** Which description fits a statistical approach to anomaly detection?

- A. Reduce the data with PCA and drop the first component
- B. Train a classifier on thousands of labelled anomalies
- C. Fit an assumed distribution; flag points far from it
- D. Isolate each point with random splits and count the depth
- E. Group the data with k-means and keep the largest cluster

**Answer: C** (4-option form: D). Fit an assumed distribution; flag points far from it

**Explanation.** A statistical approach assumes the regular data come from a known distribution (for example Gaussian), estimates it robustly, and flags observations far from it, for example by Mahalanobis distance (SRC-286).

**Why the other options are wrong:**
- A: Dropping a component is not an anomaly rule.
- B: A labelled classifier is supervised learning, which anomaly detection usually lacks.
- D: Random splits and path depth describe isolation forest, not a statistical method.
- E: Keeping the largest cluster is not a rule for flagging anomalies.

**Sources:** SRC-286. **Revisit:** m07_learning_notes.md Lesson 1.10.

### 7. IT-12106 · S1.C.1.11 · conceptual · D1 / L2 · FOUNDATION

**Question.** What typically happens if the learning rate in gradient descent is set much too large?

- A. Steps overshoot, so the loss bounces or diverges
- B. Training always reaches the same minimum faster
- C. The loss switches from MSE to cross-entropy
- D. Only the bias term is updated in each step
- E. The weights stop changing after the first step

**Answer: A** (4-option form: A). Steps overshoot, so the loss bounces or diverges

**Explanation.** The learning rate controls step size. Too low makes training slow; too high makes the loss oscillate or diverge instead of converging (SRC-303).

**Why the other options are wrong:**
- B: Large steps can jump past the minimum, so faster convergence is not guaranteed.
- C: The loss function is a modelling choice; the learning rate does not change it.
- D: All weights, not just the bias, are updated with the same rule.
- E: Large steps make weights change a lot, not stop.

**Sources:** SRC-303. **Revisit:** m07_learning_notes.md Lesson 1.3.

### 8. IT-12107 · S1.C.1.01 · application · D1 / L2 · FOUNDATION

**Question.** A model is trained on past loan applications, each tagged "defaulted" or "repaid", to predict the tag for new applications. Which type of learning is this?

- A. Self-supervised learning
- B. Anomaly detection without any labels
- C. Semi-supervised learning
- D. Supervised learning
- E. Unsupervised learning

**Answer: D** (4-option form: A). Supervised learning

**Explanation.** Every training example has a known outcome (a label), and the model learns to map features to that label: this is supervised learning (SRC-126).

**Why the other options are wrong:**
- A: Self-supervised learning creates its labels automatically from the data itself; these tags are real recorded outcomes.
- B: Unlabelled anomaly detection ignores outcomes; this task uses them.
- C: Semi-supervised learning mixes a few labelled examples with many unlabelled ones; here all are labelled.
- E: Unsupervised learning has no labels; here every example is tagged.

**Sources:** SRC-126. **Revisit:** m07_learning_notes.md Lesson 1.1.

### 9. IT-12108 · S1.C.1.01 · conceptual · D2 / L2 · FOUNDATION

**Question.** Large language models are pre-trained to predict the next word in huge amounts of unlabelled text. Which description of this learning setup is most accurate?

- A. Supervised: humans label the correct next word for each position
- B. Semi-supervised: a few labelled sentences guide many unlabelled ones
- C. Anomaly detection: rare words are treated as outliers to remove
- D. Self-supervised: the targets come from the text itself
- E. Unsupervised clustering of words into topic groups

**Answer: D** (4-option form: B). Self-supervised: the targets come from the text itself

**Explanation.** Pre-training is next-word prediction on a large unlabelled corpus (SRC-107). The "label" for each position is simply the real next word, generated automatically from the data, which is what the notes call self-supervised learning.

**Why the other options are wrong:**
- A: No human labels each next word; the text supplies the target automatically.
- B: There is no small human-labelled subset driving the training.
- C: Next-word prediction is not about finding or removing outliers.
- E: The objective is to predict a specific next word, not to group words into clusters.

**Sources:** SRC-107. **Revisit:** m07_learning_notes.md Lesson 1.1.

### 10. IT-12109 · S1.C.1.03 · conceptual · D2 / L2 · FOUNDATION

**Question.** A model is written as ŷ = w₀ + w₁x + w₂x². Which statement about it is correct?

- A. It is still a linear model, as it is linear in w
- B. It is a classifier, because the fitted curve bends
- C. It is invalid, because x and x² are related
- D. It is a clustering model with two centres
- E. It is non-linear, so least squares cannot fit it

**Answer: A** (4-option form: A). It is still a linear model, as it is linear in w

**Explanation.** Polynomial regression builds features such as x² and fits a linear model on them; it is "still a linear model" because it is linear in the coefficients, so the same least-squares fitting applies (SRC-052).

**Why the other options are wrong:**
- B: The output is a continuous number, so it is regression, whatever the curve shape.
- C: Using x and x² together is the standard polynomial feature construction.
- D: Nothing here groups points into clusters.
- E: Least squares fits it exactly as before, because the coefficients enter linearly.

**Sources:** SRC-052. **Revisit:** m07_learning_notes.md Lesson 1.2.

### 11. IT-12110 · S1.C.1.04 · conceptual · D2 / L2 · FOUNDATION

**Question.** In logistic regression, an applicant's linear score z is a large negative number. What probability does the sigmoid give for the positive class?

- A. Close to 0
- B. Close to 1
- C. Undefined, so a class is picked at random
- D. Exactly 0.5
- E. A negative probability

**Answer: A** (4-option form: D). Close to 0

**Explanation.** The sigmoid 1 / (1 + e^(−z)) squashes any score into 0..1. A large negative z makes e^(−z) huge, so p is close to 0; z = 0 gives 0.5 (Lesson 1.4; logistic regression in SRC-052).

**Why the other options are wrong:**
- B: Large positive scores give probabilities near 1.
- C: The sigmoid is defined for every real z.
- D: 0.5 corresponds to z = 0 exactly.
- E: The sigmoid output always lies between 0 and 1.

**Sources:** SRC-052. **Revisit:** m07_learning_notes.md Lesson 1.4.

### 12. IT-12111 · S1.C.1.05 · conceptual · D2 / L2 · FOUNDATION

**Question.** In a support vector machine, what are the support vectors?

- A. Cluster centres found before the classifier is trained
- B. The features with the largest learned coefficients
- C. Random points chosen to start the optimisation
- D. All test points that the model misclassifies
- E. Training points nearest the boundary, which fix the margin

**Answer: E** (4-option form: C). Training points nearest the boundary, which fix the margin

**Explanation.** An SVM seeks the hyperplane with the largest distance to the nearest training points of any class; the decision function depends only on a subset of training points, the support vectors (SRC-290).

**Why the other options are wrong:**
- A: SVMs do not run a clustering step.
- B: Support vectors are data points, not features.
- C: They are determined by the optimisation, not chosen at random.
- D: Support vectors come from the training data, not from errors on test data.

**Sources:** SRC-290. **Revisit:** m07_learning_notes.md Lesson 1.5.

### 13. IT-12112 · S1.C.1.06 · conceptual · D2 / L2 · FOUNDATION

**Question.** A credit team compares a random forest with a gradient-boosting model for default prediction. Which statement about the two methods is correct?

- A. Boosting builds trees in sequence, each fixing earlier errors
- B. Random forest trains each tree on the previous tree's mistakes
- C. Boosting trains independent trees in parallel on bootstrap samples
- D. Both use a single deep tree tuned with a different loss
- E. Random forest is a form of boosting that uses random features

**Answer: A** (4-option form: A). Boosting builds trees in sequence, each fixing earlier errors

**Explanation.** Boosting builds estimators sequentially, each one trying to correct its predecessors; bagging methods such as random forests build independent estimators on random subsets and average them (SRC-285).

**Why the other options are wrong:**
- B: Learning from the previous tree's mistakes is boosting, not random forest.
- C: Independent trees on bootstrap samples is bagging (random forest), not boosting.
- D: Both are ensembles of many trees, not a single tree.
- E: Random forest is a bagging method, not boosting.

**Sources:** SRC-285. **Revisit:** m07_learning_notes.md Lesson 1.6.

### 14. IT-12113 · S1.C.1.07 · conceptual · D2 / L2 · FOUNDATION

**Question.** In k-means, after every point has been assigned to its nearest centroid, what is the next step?

- A. Merge the two closest clusters into a single cluster
- B. Increase k by one and restart from the beginning
- C. Label every low-density point as noise
- D. Pick, per cluster, the real point with least total distance
- E. Recompute each centroid as the mean of its points

**Answer: E** (4-option form: C). Recompute each centroid as the mean of its points

**Explanation.** k-means alternates two steps: assign each sample to its nearest centroid, then create new centroids as the mean of the samples assigned to each, repeating until the centroids stop moving (SRC-051).

**Why the other options are wrong:**
- A: Merging closest clusters is agglomerative hierarchical clustering.
- B: k is fixed in advance for a k-means run.
- C: Labelling noise is what DBSCAN does.
- D: Choosing an actual data point as the centre is k-medoids.

**Sources:** SRC-051. **Revisit:** m07_learning_notes.md Lesson 1.7.

### 15. IT-12114 · S1.C.1.08 · conceptual · D2 / L2 · FOUNDATION

**Question.** In agglomerative clustering, how do single linkage and complete linkage measure the distance between two clusters?

- A. Single needs k in advance; complete never needs k
- B. Both use the distance between the two cluster medoids
- C. Single: closest pair of points; complete: farthest pair
- D. Single: farthest pair of points; complete: closest pair
- E. Single: centroid distance; complete: mean of all pairs

**Answer: C** (4-option form: A). Single: closest pair of points; complete: farthest pair

**Explanation.** Single linkage uses the minimum distance between observations of the two clusters; complete (maximum) linkage uses the maximum distance; average linkage uses the mean of all pairwise distances (SRC-051).

**Why the other options are wrong:**
- A: Linkage is about measuring cluster distance, not whether k is needed.
- B: Medoids belong to k-medoids, not to these linkage criteria.
- D: This swaps the two definitions.
- E: The mean of all pairwise distances is average linkage, and centroid distance is neither of these.

**Sources:** SRC-051. **Revisit:** m07_learning_notes.md Lesson 1.8. **Pattern evidence (not an answer key):** GATE2025-Q030.

### 16. IT-12115 · S1.C.1.08 · conceptual · D2 / L2 · FOUNDATION

**Question.** Which property distinguishes DBSCAN from k-means?

- A. It always returns exactly k round clusters of equal size
- B. It projects the data onto orthogonal components
- C. It finds dense regions of any shape and marks noise
- D. It requires labelled data for every training point
- E. It merges clusters bottom-up into a dendrogram

**Answer: C** (4-option form: A). It finds dense regions of any shape and marks noise

**Explanation.** DBSCAN views clusters as areas of high density separated by low-density areas, so clusters can be any shape; samples that are not in a dense region are labelled noise, and the number of clusters is not set in advance (SRC-051).

**Why the other options are wrong:**
- A: Fixed k and roughly convex clusters describe k-means, not DBSCAN.
- B: Projecting onto orthogonal components is PCA.
- D: DBSCAN is unsupervised and uses no labels.
- E: Building a dendrogram is hierarchical clustering.

**Sources:** SRC-051. **Revisit:** m07_learning_notes.md Lesson 1.8.

### 17. IT-12116 · S1.C.1.09 · conceptual · D2 / L2 · FOUNDATION

**Question.** A dataset has annual income in rupees (values in lakhs) and number of cards (values 0 to 5). Why should the features be standardised before PCA?

- A. It guarantees that the first component explains 100%
- B. PCA can only be run on features that take integer values
- C. Standardising turns PCA into a supervised method
- D. Otherwise the large-scale feature dominates the variance
- E. PCA fails with an error if any feature has a mean above 0

**Answer: D** (4-option form: D). Otherwise the large-scale feature dominates the variance

**Explanation.** PCA looks for directions of maximum variance (SRC-292). A feature measured in much larger units has a much larger variance, so without scaling it would dominate the first component (Lesson 1.9).

**Why the other options are wrong:**
- A: Scaling does not make any component explain all the variance.
- B: PCA works on continuous values; integers are not required.
- C: PCA stays unsupervised after scaling.
- E: PCA centres the data itself; a non-zero mean causes no error.

**Sources:** SRC-292. **Revisit:** m07_learning_notes.md Lesson 1.9.

### 18. IT-12117 · S1.C.1.10 · conceptual · D2 / L2 · FOUNDATION

**Question.** An isolation forest is used to screen card transactions. Why do anomalous transactions receive high anomaly scores?

- A. They carry fraud labels that the forest was trained on
- B. They have the highest silhouette coefficient in the data
- C. Few random splits isolate them, so their paths are short
- D. They need the most random splits, so their paths are longest
- E. They sit at the centre of the densest transaction cluster

**Answer: C** (4-option form: C). Few random splits isolate them, so their paths are short

**Explanation.** Isolation Forest isolates observations by randomly choosing a feature and a split value; anomalies are isolated in fewer splits, so a short average path length signals an anomaly (SRC-286).

**Why the other options are wrong:**
- A: Isolation forest is unsupervised and needs no fraud labels.
- B: Silhouette measures clustering quality, not anomaly scores.
- D: Long paths indicate normal points that are hard to isolate.
- E: Points in dense regions take many splits to isolate; they look normal.

**Sources:** SRC-286. **Revisit:** m07_learning_notes.md Lesson 1.10.

### 19. IT-12118 · S1.C.1.03 · application · D2 / L2 · FOUNDATION

**Question.** In a residual plot, the spread of the residuals grows steadily wider as the predicted value increases (a fan shape). Which regression assumption does this most directly question?

- A. Inclusion of an intercept term in the model
- B. A linear relationship in the coefficients
- C. Equal variance of the residuals
- D. Independence of the observations
- E. Normality of the input feature values

**Answer: C** (4-option form: A). Equal variance of the residuals

**Explanation.** The LINE assumptions include Equal variance (homoscedasticity): the residual spread should be about the same at every level. Violations show up in residual plots (SRC-311). A widening fan means the variance changes with the level.

**Why the other options are wrong:**
- A: An intercept is a modelling choice, not one of the LINE assumptions.
- B: Linearity problems show as a curved pattern in the residuals, not a fan.
- D: Independence concerns how observations relate to each other (for example over time), not a widening spread.
- E: The normality assumption is about the residuals, not the input features.

**Sources:** SRC-311. **Revisit:** m07_learning_notes.md Lesson 1.2.

### 20. IT-12119 · S1.C.1.11 · application · D2 / L3 · STANDARD

**Question.** A loss is L(w) = (w − 5)², with gradient 2(w − 5). Starting at w = 1 with learning rate 0.25, what is w after one gradient-descent step?

- A. 2
- B. −1
- C. 9
- D. 5
- E. 3

**Answer: E** (4-option form: C). 3

**Explanation.** Gradient at w = 1: 2 × (1 − 5) = −8. Update: w ← w − learning rate × gradient = 1 − 0.25 × (−8) = 1 + 2 = 3. Gradient descent moves each weight a small step against its gradient (SRC-123).

**Why the other options are wrong:**
- A: 2 uses the gradient (w − 5) = −4 without the factor 2.
- B: −1 adds the step in the wrong direction (moves with the gradient, not against it).
- C: 9 forgets to multiply the gradient by the learning rate.
- D: 5 is the minimum; one step of size 0.25 × 8 = 2 does not reach it.

**Sources:** SRC-123. **Revisit:** m07_learning_notes.md Lesson 1.3.

### 21. IT-12120 · S1.C.1.05 · application · D2 / L3 · STANDARD

**Question.** For a new applicant, the five nearest past applicants, from nearest to fifth nearest, are: repaid, default, repaid, default, default. What does k-NN predict with k = 3 and with k = 5?

- A. k = 3: default; k = 5: default
- B. k = 3: default; k = 5: repaid
- C. k = 3: repaid; k = 5: default
- D. k = 3: repaid; k = 5: repaid
- E. No prediction for either, due to a tie

**Answer: C** (4-option form: B). k = 3: repaid; k = 5: default

**Explanation.** k-NN predicts by majority vote of the k nearest stored examples (SRC-291). k = 3: repaid, default, repaid → 2 of 3 repaid. k = 5: two repaid, three default → default.

**Why the other options are wrong:**
- A: With k = 3 only the first three count, and two of them are repaid.
- B: This reverses both majority votes.
- D: With k = 5 the default votes win 3 to 2.
- E: With odd k and two classes there is no tie here.

**Sources:** SRC-291. **Revisit:** m07_learning_notes.md Lesson 1.5.

### 22. IT-12121 · S1.C.1.01 · scenario · D2 / L3 · STANDARD

**Question.** A bank has 50,000 customer emails. Staff have tagged 800 of them with a complaint category; the rest are untagged. The team trains one model using both the 800 tagged emails and the untagged ones. Which learning type is this?

- A. Clustering with k chosen by the elbow method
- B. Self-supervised learning
- C. Unsupervised learning
- D. Semi-supervised learning
- E. Supervised learning on the 800 tags

**Answer: D** (4-option form: C). Semi-supervised learning

**Explanation.** Semi-supervised learning is the situation where some training samples are not labelled, and the unlabelled data is used together with the labelled data (SRC-309). A few labels plus many unlabelled examples is the textbook case.

**Why the other options are wrong:**
- A: Clustering ignores labels and needs no tags; this model uses the 800 tags.
- B: Self-supervised learning generates labels from the data itself; here the labels were written by staff.
- C: Unsupervised learning would ignore the staff tags completely.
- E: Plain supervised learning would use only the 800 tagged emails; the team also uses the untagged ones.

**Sources:** SRC-309. **Revisit:** m07_learning_notes.md Lesson 1.1.

### 23. IT-12122 · S1.C.1.03 · application · D3 / L3 · STANDARD

**Question.** A model predicts monthly EMI capacity (₹ thousand) as ŷ = 4 + 0.5 × income + 2 × existing_loans. A customer has income 30 and 3 existing loans; the actual value is 22. What are the prediction and the squared residual?

- A. Prediction 25; squared residual 3
- B. Prediction 25; squared residual 9
- C. Prediction 22; squared residual 0
- D. Prediction 19; squared residual 9
- E. Prediction 21; squared residual 1

**Answer: B** (4-option form: C). Prediction 25; squared residual 9

**Explanation.** ŷ = 4 + 0.5 × 30 + 2 × 3 = 4 + 15 + 6 = 25. Residual = actual − predicted = 22 − 25 = −3; squared residual = 9. Least squares adds up these squared residuals (SRC-052).

**Why the other options are wrong:**
- A: 3 is the absolute residual; the question asks for its square.
- C: 22 is the actual value, not the model's prediction.
- D: 19 drops the 2 × existing_loans term; its residual 22 − 19 = 3 has the same square, but the prediction is wrong.
- E: 21 comes from adding only 15 + 6 and dropping the intercept.

**Sources:** SRC-052. **Revisit:** m07_learning_notes.md Lesson 1.2.

### 24. IT-12123 · S1.C.1.04 · application · D3 / L3 · STANDARD

**Question.** A binary classifier's threshold is raised from 0.5 to 0.7, with the model itself unchanged. What is the expected effect?

- A. No effect, since the predicted probabilities are unchanged
- B. The model must be retrained to learn new weights first
- C. More positives: fewer false negatives, more false positives
- D. Fewer false positives and also fewer false negatives
- E. Fewer positives: fewer false positives, more false negatives

**Answer: E** (4-option form: C). Fewer positives: fewer false positives, more false negatives

**Explanation.** The threshold converts probabilities into classes (SRC-284). A higher threshold labels fewer examples positive, so false positives fall and false negatives rise.

**Why the other options are wrong:**
- A: The probabilities stay the same, but the class decisions change.
- B: The threshold is applied after the model; no retraining is needed.
- C: That is the effect of lowering the threshold.
- D: Moving the threshold trades one error type for the other; it cannot reduce both.

**Sources:** SRC-284. **Revisit:** m07_learning_notes.md Lesson 1.4.

### 25. IT-12124 · S1.C.1.05 · application · D3 / L3 · STANDARD

**Question.** A decision-tree node has entropy 1.0. A split sends half of its samples to a pure child (entropy 0) and the other half to a child with entropy 0.8. What is the information gain of the split?

- A. 1.0
- B. 0.2
- C. 0.8
- D. 0.6
- E. 0.4

**Answer: D** (4-option form: D). 0.6

**Explanation.** Information gain = parent impurity − weighted impurity of the children. Weighted child entropy = 0.5 × 0 + 0.5 × 0.8 = 0.4, so gain = 1.0 − 0.4 = 0.6 (Lesson 1.5; entropy as a tree impurity criterion in SRC-288).

**Why the other options are wrong:**
- A: 1.0 would need both children to be pure.
- B: 0.2 subtracts the unweighted 0.8 from 1.0.
- C: 0.8 is the entropy of one child only.
- E: 0.4 is the weighted child entropy, not the gain.

**Sources:** SRC-288. **Revisit:** m07_learning_notes.md Lesson 1.5. **Pattern evidence (not an answer key):** GATE2024-Q062.

### 26. IT-12125 · S1.C.1.07 · application · D3 / L3 · STANDARD

**Question.** For one sample, the mean distance to the other points in its own cluster is a = 2, and the mean distance to the points of the next-nearest cluster is b = 6. What is its silhouette coefficient?

- A. 2/3 (about 0.67)
- B. 1/3 (about 0.33)
- C. −2/3 (about −0.67)
- D. 3
- E. 4

**Answer: A** (4-option form: C). 2/3 (about 0.67)

**Explanation.** s = (b − a) / max(a, b) = (6 − 2) / 6 = 4/6 = 2/3. Silhouette values lie between −1 and +1 (SRC-051).

**Why the other options are wrong:**
- B: 1/3 divides b − a by a + b (4/12); the formula divides by max(a, b).
- C: The sign is negative only when a > b; here the sample is closer to its own cluster.
- D: 3 is b / a, not the silhouette formula.
- E: 4 is only the numerator b − a; silhouette cannot exceed 1.

**Sources:** SRC-051. **Revisit:** m07_learning_notes.md Lesson 1.7.

### 27. IT-12126 · S1.C.1.04 · scenario · D3 / L4 · CHALLENGING

**Question.** A logistic-regression model flags loan applications for manual review when p(default) ≥ 0.5. It flags about 200 applications a day, but the review team can handle only 50. The bank wants reviewers to see the riskiest cases. What is the most reasonable first adjustment?

- A. Drop the default label and retrain without supervision
- B. Raise the threshold, flagging only higher-probability cases
- C. Replace logistic regression with k-means clustering
- D. Retrain the model with mean squared error as the loss
- E. Lower the threshold so the model flags more applications

**Answer: B** (4-option form: C). Raise the threshold, flagging only higher-probability cases

**Explanation.** A higher threshold produces fewer positive predictions, and the ones that remain have higher predicted probability (SRC-284). That matches a fixed review capacity and the aim of seeing the riskiest cases.

**Why the other options are wrong:**
- A: Removing the label throws away the information the model needs.
- C: Clustering has no default label and does not rank applicants by risk.
- D: Changing the training loss does not address the volume of flags; MSE is the regression loss.
- E: Lowering the threshold increases the flagged volume, making the capacity problem worse.

**Sources:** SRC-284. **Revisit:** m07_learning_notes.md Lesson 1.4.

### 28. IT-12127 · S1.C.1.12 · scenario · D3 / L4 · CHALLENGING

**Question.** A collections team wants to (a) estimate the rupee amount it will recover on each defaulted loan, using past recoveries, and (b) group defaulted loans into collection strategies, with no predefined groups. Which pairing of tasks is right?

- A. (a) regression; (b) clustering
- B. (a) anomaly detection; (b) regression
- C. (a) regression; (b) classification
- D. (a) classification; (b) regression
- E. (a) clustering; (b) classification

**Answer: A** (4-option form: C). (a) regression; (b) clustering

**Explanation.** (a) has a numeric target with past examples: regression. (b) has no labels or predefined groups: clustering, which groups unlabelled examples by similarity (SRC-310; Lesson 1.11 decision rule).

**Why the other options are wrong:**
- B: Recovery amount is an ordinary numeric target, not an unusual-point search.
- C: Classification needs predefined classes, which (b) does not have.
- D: A rupee amount is a number, so (a) is regression, and (b) has no target to regress.
- E: Past recoveries give a numeric label for (a); (b) has no class labels for classification.

**Sources:** SRC-310. **Revisit:** m07_learning_notes.md Lesson 1.11.

### 29. IT-12128 · S1.C.1.07 · scenario · D4 / L4 · CHALLENGING

**Question.** An analyst segments retail customers by monthly spend. A handful of corporate accounts spend about 100 times more than everyone else. The analyst wants each cluster centre to be an actual, typical customer that is not dragged towards these extreme accounts. Which method fits best?

- A. k-medoids, as each centre is a real data point
- B. k-means with k equal to the number of customers
- C. k-means run for many more iterations
- D. PCA, reading the first component as the segments
- E. Logistic regression on spend with a 0.5 threshold

**Answer: A** (4-option form: B). k-medoids, as each centre is a real data point

**Explanation.** In k-medoids each centre is a medoid, an actual data point with the least total distance to its cluster members, and k-medoids can be more robust to noise and outliers than k-means (SRC-305). A k-means centroid is a mean and can be pulled towards extreme values.

**Why the other options are wrong:**
- B: One cluster per customer gives no segmentation at all.
- C: More iterations do not change the fact that centroids are means, which outliers pull.
- D: PCA reduces dimensions; it does not produce clusters or typical members.
- E: Logistic regression needs a label and does not segment customers.

**Sources:** SRC-305. **Revisit:** m07_learning_notes.md Lesson 1.7.

### 30. IT-12129 · S1.C.1.12 · scenario · D4 / L5 · CHALLENGING

**Question.** A team wants to predict which savings customers will close their accounts next quarter. It has three years of history showing, for each customer, whether they closed their account. One member proposes k-means clustering for this. Which evaluation of the proposal is best?

- A. Clustering is best, as account closure is group behaviour
- B. Use PCA alone, as component 1 gives the closure risk
- C. Use anomaly detection, as closures have no labels here
- D. Use regression, as the output can be a probability
- E. Use classification, as past closures provide labels

**Answer: E** (4-option form: C). Use classification, as past closures provide labels

**Explanation.** The target (closed or not) is a category, and three years of outcomes provide labels, so this is supervised classification, possibly with probability outputs (SRC-126; Lesson 1.11). Clustering groups unlabelled examples and would not use the known outcomes (SRC-310).

**Why the other options are wrong:**
- A: Clusters may describe segments but do not learn the known closure outcome.
- B: PCA is unsupervised dimensionality reduction and predicts nothing.
- C: The closure outcomes are recorded, so labels do exist.
- D: A probability output does not make it regression; the target is a category (the classic trap in Lesson 1.11).

**Sources:** SRC-126, SRC-310. **Revisit:** m07_learning_notes.md Lesson 1.11.

## PS-M07-U2: Unit 2: Training, validation and testing; cross-validation, overfitting and regularization

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-12130 | S1.C.2.01 | B | A | D1 / L1 |
| 2 | IT-12131 | S1.C.2.02 | D | C | D1 / L2 |
| 3 | IT-12132 | S1.C.2.07 | E | C | D1 / L2 |
| 4 | IT-12133 | S1.C.2.01 | B | D | D2 / L2 |
| 5 | IT-12134 | S1.C.2.03 | D | B | D2 / L2 |
| 6 | IT-12135 | S1.C.2.04 | C | B | D2 / L2 |
| 7 | IT-12136 | S1.C.2.05 | C | B | D2 / L2 |
| 8 | IT-12137 | S1.C.2.06 | D | D | D2 / L2 |
| 9 | IT-12138 | S1.C.2.06 | A | B | D2 / L2 |
| 10 | IT-12139 | S1.C.2.08 | E | A | D2 / L2 |
| 11 | IT-12140 | S1.C.2.02 | D | A | D2 / L2 |
| 12 | IT-12141 | S1.C.2.01 | C | B | D2 / L3 |
| 13 | IT-12142 | S1.C.2.02 | D | B | D3 / L3 |
| 14 | IT-12143 | S1.C.2.03 | A | C | D3 / L3 |
| 15 | IT-12144 | S1.C.2.05 | B | C | D3 / L3 |
| 16 | IT-12145 | S1.C.2.06 | C | D | D3 / L3 |
| 17 | IT-12146 | S1.C.2.07 | E | D | D3 / L3 |
| 18 | IT-12147 | S1.C.2.08 | D | C | D3 / L3 |
| 19 | IT-12148 | S1.C.2.04 | A | B | D3 / L4 |
| 20 | IT-12149 | S1.C.2.03 | B | D | D4 / L4 |
| 21 | IT-12150 | S1.C.2.05 | B | B | D4 / L4 |
| 22 | IT-12151 | S1.C.2.07 | C | C | D4 / L4 |
| 23 | IT-12152 | S1.C.2.08 | D | A | D4 / L4 |

### 1. IT-12130 · S1.C.2.01 · conceptual · D1 / L1 · FOUNDATION

**Question.** Which data split should be used only once, at the very end, to estimate the final model's performance?

- A. Each cross-validation fold
- B. The test set
- C. The full dataset before any split
- D. The validation set
- E. The training set

**Answer: B** (4-option form: A). The test set

**Explanation.** The training set fits the model, the validation set guides changes during development, and the test set is used last to double-check the final model (SRC-301).

**Why the other options are wrong:**
- A: Folds are reused across many fits during cross-validation.
- C: Evaluating on all data includes the training data and hides overfitting.
- D: The validation set is used many times while choosing models and settings.
- E: The training set is used repeatedly to fit the model.

**Sources:** SRC-301. **Revisit:** m07_learning_notes.md Lesson 2.1.

### 2. IT-12131 · S1.C.2.02 · conceptual · D1 / L2 · FOUNDATION

**Question.** What does stratified k-fold cross-validation guarantee that plain k-fold does not?

- A. Each fold contains only examples of a single class
- B. The number of folds equals the number of classes
- C. Folds are always taken in time order without shuffling
- D. Each fold keeps roughly the overall class proportions
- E. Every sample is used as a one-sample test set once

**Answer: D** (4-option form: C). Each fold keeps roughly the overall class proportions

**Explanation.** Stratified k-fold returns folds in which each set contains approximately the same percentage of samples of each target class as the complete set (SRC-050).

**Why the other options are wrong:**
- A: Single-class folds would make validation meaningless.
- B: k is chosen freely; it is not tied to the number of classes.
- C: Time order is the property of time-series splits.
- E: One-sample test sets describe leave-one-out.

**Sources:** SRC-050. **Revisit:** m07_learning_notes.md Lesson 2.2.

### 3. IT-12132 · S1.C.2.07 · conceptual · D1 / L2 · FOUNDATION

**Question.** Which of the following is a hyperparameter rather than a learned parameter?

- A. A weight learned in training
- B. A fitted regression coefficient
- C. A split value chosen by a tree
- D. The bias term learned in training
- E. The learning rate

**Answer: E** (4-option form: C). The learning rate

**Explanation.** Hyperparameters are values you control; parameters, such as weights and bias, are values the model calculates during training (SRC-303). The learning rate is set before training.

**Why the other options are wrong:**
- A: Weights are calculated during training.
- B: Regression coefficients are fitted from the data.
- C: A tree learns its split values from the data.
- D: The bias is calculated during training.

**Sources:** SRC-303. **Revisit:** m07_learning_notes.md Lesson 2.7.

### 4. IT-12133 · S1.C.2.01 · conceptual · D2 / L2 · FOUNDATION

**Question.** Why should hyperparameters not be tuned by checking scores on the test set?

- A. The test set has no labels, so scores cannot be computed
- B. The test score becomes optimistic, as choices fit it
- C. Test labels cannot legally be viewed by the analyst
- D. Tuning on the test set makes training much slower
- E. The test set is always smaller than the training set

**Answer: B** (4-option form: D). The test score becomes optimistic, as choices fit it

**Explanation.** The test set should be held out from all procedures that make choices about a model (SRC-295). If choices are tuned to it, its score no longer estimates performance on genuinely new data.

**Why the other options are wrong:**
- A: A labelled test set does have labels; that is how it is scored.
- C: There is no legal rule here; the issue is statistical.
- D: Speed is not affected by which set you score.
- E: Size is not the reason; the problem is reuse for choices.

**Sources:** SRC-295. **Revisit:** m07_learning_notes.md Lesson 2.1.

### 5. IT-12134 · S1.C.2.03 · conceptual · D2 / L2 · FOUNDATION

**Question.** While a neural network trains, its training loss keeps falling, but its validation loss starts rising after epoch 12. What does this indicate?

- A. Underfitting throughout the run
- B. Labels leaked from the test set
- C. Convergence to the best model
- D. Overfitting begins around epoch 12
- E. The learning rate is much too small

**Answer: D** (4-option form: B). Overfitting begins around epoch 12

**Explanation.** On loss curves, overfitting shows as validation loss that begins to rise after a certain number of steps while training loss keeps improving (SRC-302).

**Why the other options are wrong:**
- A: Underfitting would keep both losses high; here training loss is low and falling.
- B: Leakage tends to make validation look too good, not worse.
- C: Rising validation loss means generalisation is getting worse.
- E: A too-small learning rate makes both curves fall slowly; it does not make validation loss rise.

**Sources:** SRC-302. **Revisit:** m07_learning_notes.md Lesson 2.3.

### 6. IT-12135 · S1.C.2.04 · conceptual · D2 / L2 · FOUNDATION

**Question.** In the bias-variance trade-off, a model with high bias is most likely to be:

- A. Perfectly fitted, with low error on all data sets
- B. Using a learning rate that is far too large
- C. Underfitting, too simple to capture the pattern
- D. Leaking test information into its training data
- E. Overfitting, sensitive to the training sample

**Answer: C** (4-option form: B). Underfitting, too simple to capture the pattern

**Explanation.** Generalisation error can be decomposed into bias, variance and noise (SRC-299). High bias is systematic error from an overly simple model: underfitting. High variance corresponds to overfitting.

**Why the other options are wrong:**
- A: High bias means systematic error, not a perfect fit.
- B: Learning-rate problems are an optimisation issue, not bias.
- D: Leakage is a validation error, not the bias component.
- E: Sensitivity to the training sample is high variance.

**Sources:** SRC-299. **Revisit:** m07_learning_notes.md Lesson 2.4.

### 7. IT-12136 · S1.C.2.05 · conceptual · D2 / L2 · FOUNDATION

**Question.** Which statement correctly contrasts L1 (Lasso) and L2 (Ridge) regularisation?

- A. Neither changes the weights; both alter the labels
- B. L1 is only for classifiers and L2 only for regression
- C. L1 can set weights to exactly zero; L2 shrinks all
- D. L2 sets weights to zero; L1 shrinks them evenly
- E. Both remove features by setting weights to zero

**Answer: C** (4-option form: B). L1 can set weights to exactly zero; L2 shrinks all

**Explanation.** Ridge adds an L2 penalty that shrinks coefficients; Lasso's L1 penalty produces sparse coefficients, some exactly zero, which acts as feature selection (SRC-052).

**Why the other options are wrong:**
- A: Both penalties act on the weights, not on the labels.
- B: Both penalties are used with regression and classification models.
- D: This swaps the two behaviours.
- E: Only L1 tends to produce exact zeros.

**Sources:** SRC-052. **Revisit:** m07_learning_notes.md Lesson 2.5.

### 8. IT-12137 · S1.C.2.06 · conceptual · D2 / L2 · FOUNDATION

**Question.** How does dropout regularise a neural network?

- A. It deletes rows with missing values
- B. It drops the output layer at test time
- C. It removes the least important features
- D. It randomly drops units during training
- E. It stops training at a fixed epoch

**Answer: D** (4-option form: D). It randomly drops units during training

**Explanation.** The key idea of dropout is to randomly drop units, along with their connections, from the network during training, which prevents units from co-adapting too much (SRC-294).

**Why the other options are wrong:**
- A: Removing data rows is data cleaning, not dropout.
- B: At test time the full network is used; nothing is dropped.
- C: Feature removal is feature selection.
- E: Stopping when validation loss rises is early stopping.

**Sources:** SRC-294. **Revisit:** m07_learning_notes.md Lesson 2.6.

### 9. IT-12138 · S1.C.2.06 · conceptual · D2 / L2 · FOUNDATION

**Question.** In deep learning, "weight decay" with minibatch SGD is equivalent to which technique?

- A. L2 regularisation of the weights
- B. Randomly dropping units in training
- C. Generating altered copies of the inputs
- D. Ending training when validation loss rises
- E. L1 regularisation that zeroes weights

**Answer: A** (4-option form: B). L2 regularisation of the weights

**Explanation.** Weight decay restricts the values parameters can take; with minibatch SGD it is the same as L2 regularisation (SRC-306).

**Why the other options are wrong:**
- B: That is dropout.
- C: That is data augmentation.
- D: That is early stopping.
- E: Zeroing weights is the characteristic effect of L1, not weight decay.

**Sources:** SRC-306. **Revisit:** m07_learning_notes.md Lesson 2.6.

### 10. IT-12139 · S1.C.2.08 · conceptual · D2 / L2 · FOUNDATION

**Question.** Which pipeline step leaks information from the test data into training?

- A. Refitting preprocessing inside each CV training fold
- B. Splitting first, then fitting the scaler on training rows
- C. Applying the training-fitted scaler to the test rows
- D. Keeping only features known at prediction time
- E. Fitting the scaler on all rows, then splitting

**Answer: E** (4-option form: A). Fitting the scaler on all rows, then splitting

**Explanation.** Preprocessing such as standardisation should be learnt from the training set and applied to held-out data (SRC-050). Fitting it on all rows lets test statistics influence training, an example of data leakage (SRC-048).

**Why the other options are wrong:**
- A: Refitting within each fold is the leak-free pipeline approach.
- B: That is the correct order.
- C: Applying the training-fitted scaler is the correct practice.
- D: That prevents target leakage.

**Sources:** SRC-048, SRC-050. **Revisit:** m07_learning_notes.md Lesson 2.8.

### 11. IT-12140 · S1.C.2.02 · application · D2 / L2 · FOUNDATION

**Question.** A model forecasts monthly branch deposits from 48 months of history. Which validation scheme is most appropriate?

- A. Stratified k-fold with each month treated as a class
- B. Shuffled 10-fold cross-validation over all months
- C. Train on the latest months and test on the earliest
- D. Forward-chaining: train on earlier months, test on later
- E. Leave-one-out with the months taken in random order

**Answer: D** (4-option form: A). Forward-chaining: train on earlier months, test on later

**Explanation.** For time-ordered data, a time-series split trains on earlier folds and tests on the next one, so successive training sets are supersets of earlier ones; shuffling can inflate scores (SRC-050).

**Why the other options are wrong:**
- A: Stratification is for class proportions, not time order.
- B: Shuffling lets the model train on the future and test on the past.
- C: Testing on the past after training on the future is backwards.
- E: Random order breaks time order in the same way.

**Sources:** SRC-050. **Revisit:** m07_learning_notes.md Lesson 2.2.

### 12. IT-12141 · S1.C.2.01 · application · D2 / L3 · STANDARD

**Question.** A team splits 40,000 labelled records 80/10/10 into training, validation and test sets. How many records go into each?

- A. 30,000 / 5,000 / 5,000
- B. 36,000 / 2,000 / 2,000
- C. 32,000 / 4,000 / 4,000
- D. 32,000 / 8,000 / 0
- E. 28,000 / 6,000 / 6,000

**Answer: C** (4-option form: B). 32,000 / 4,000 / 4,000

**Explanation.** 80% of 40,000 = 32,000; 10% = 4,000 each for validation and test. The three sets have distinct roles (SRC-301).

**Why the other options are wrong:**
- A: 30,000 / 5,000 / 5,000 is a 75/12.5/12.5 split.
- B: 36,000 / 2,000 / 2,000 is a 90/5/5 split.
- D: This leaves no test set at all.
- E: 28,000 / 6,000 / 6,000 is a 70/15/15 split.

**Sources:** SRC-301. **Revisit:** m07_learning_notes.md Lesson 2.1.

### 13. IT-12142 · S1.C.2.02 · application · D3 / L3 · STANDARD

**Question.** A dataset has 120 samples. With 5-fold cross-validation, how many models are trained and on how many samples each? How many models would leave-one-out need?

- A. 24 models on 5 each; LOO needs 60
- B. 5 models on 96 each; LOO needs 119
- C. 96 models on 5 each; LOO needs 120
- D. 5 models on 96 each; LOO needs 120
- E. 5 models on 24 each; LOO needs 1

**Answer: D** (4-option form: B). 5 models on 96 each; LOO needs 120

**Explanation.** k-fold trains k models, each on k − 1 folds: 5 models, each on 4 × 24 = 96 samples. Leave-one-out uses each sample once as the test set, so for n samples there are n training sets: 120 models (SRC-050).

**Why the other options are wrong:**
- A: Neither figure follows from 5 folds or from LOO on 120 samples.
- B: Each of the 120 samples is left out once, giving 120 models, not 119.
- C: This swaps the number of models with the training size.
- E: Each model trains on four folds (96), and LOO needs one model per sample.

**Sources:** SRC-050. **Revisit:** m07_learning_notes.md Lesson 2.2. **Pattern evidence (not an answer key):** GATE2026-Q012.

### 14. IT-12143 · S1.C.2.03 · application · D3 / L3 · STANDARD

**Question.** A linear model reaches 58% training accuracy and 57% validation accuracy on a problem that is known to be strongly non-linear. What is the best diagnosis and response?

- A. Underfitting; try a more flexible model or better features
- B. A good fit; the small gap means it is ready to deploy
- C. Overfitting; collect many more training examples
- D. Data leakage; re-split the data and train again
- E. Overfitting; add dropout and stronger regularisation

**Answer: A** (4-option form: C). Underfitting; try a more flexible model or better features

**Explanation.** If the training score and the validation score are both low, the estimator is underfitting (SRC-299). The fix is more capacity: a more flexible model or better features.

**Why the other options are wrong:**
- B: A small gap with low scores on both sets is underfitting, not a good fit.
- C: More data helps high variance; it does not fix a model that is too simple.
- D: Leakage produces suspiciously high scores, not uniformly low ones.
- E: Overfitting needs a high training score with a much lower validation score.

**Sources:** SRC-299. **Revisit:** m07_learning_notes.md Lesson 2.3.

### 15. IT-12144 · S1.C.2.05 · application · D3 / L3 · STANDARD

**Question.** A model has weights w = (2, −2, 1, 0) and λ = 1. What are the L1 and L2 penalty terms?

- A. L1 = 1, L2 = 1
- B. L1 = 5, L2 = 9
- C. L1 = 9, L2 = 5
- D. L1 = 1, L2 = 9
- E. L1 = 5, L2 = 3

**Answer: B** (4-option form: C). L1 = 5, L2 = 9

**Explanation.** L1 = λ × (|2| + |−2| + |1| + |0|) = 5. L2 = λ × (4 + 4 + 1 + 0) = 9; the L2 term is the sum of squared weights (SRC-296; Lasso and Ridge in SRC-052).

**Why the other options are wrong:**
- A: Both use signed sums, which is wrong for each.
- C: This swaps L1 and L2.
- D: L1 uses absolute values; summing signed weights gives 1.
- E: 3 is the square root of 9; the L2 penalty is the sum of squares itself.

**Sources:** SRC-296, SRC-052. **Revisit:** m07_learning_notes.md Lesson 2.5.

### 16. IT-12145 · S1.C.2.06 · application · D3 / L3 · STANDARD

**Question.** A cheque-image classifier is augmented with random flips, crops and brightness changes. To which data should these random changes be applied?

- A. Test data only, so the final evaluation is harder
- B. Validation data only, to choose hyperparameters
- C. Training data only; validation and test stay as they are
- D. All three sets equally, before splitting the data
- E. None; augmentation is applied to the weights

**Answer: C** (4-option form: D). Training data only; validation and test stay as they are

**Explanation.** Image augmentation generates similar but distinct training examples through random changes to the training images (SRC-307). Evaluation sets are kept unchanged so that scores reflect real inputs.

**Why the other options are wrong:**
- A: Altering test images changes what is measured; the test should reflect real inputs.
- B: Validation should also reflect real inputs.
- D: Augmenting before splitting can put near-copies of one image in both training and evaluation sets.
- E: Augmentation changes the inputs, not the weights.

**Sources:** SRC-307. **Revisit:** m07_learning_notes.md Lesson 2.6.

### 17. IT-12146 · S1.C.2.07 · application · D3 / L3 · STANDARD

**Question.** A grid search tries 4 values of one hyperparameter, 3 of a second and 5 of a third, scoring each combination with 5-fold cross-validation. How many combinations and how many model fits are there?

- A. 300 combinations; 1,500 fits
- B. 12 combinations; 60 fits
- C. 20 combinations; 100 fits
- D. 60 combinations; 60 fits
- E. 60 combinations; 300 fits

**Answer: E** (4-option form: D). 60 combinations; 300 fits

**Explanation.** Grid search tries every combination: 4 × 3 × 5 = 60 (SRC-300). Each combination is fitted once per fold: 60 × 5 = 300 fits.

**Why the other options are wrong:**
- A: This multiplies by the folds twice.
- B: 12 adds the value counts (4 + 3 + 5) instead of multiplying them.
- C: 20 multiplies only two of the three counts.
- D: Each combination needs 5 fits under 5-fold cross-validation.

**Sources:** SRC-300. **Revisit:** m07_learning_notes.md Lesson 2.7.

### 18. IT-12147 · S1.C.2.08 · application · D3 / L3 · STANDARD

**Question.** During 5-fold cross-validation, where should the step "select the 20 features most correlated with the label" be performed to avoid leakage?

- A. Once on the full dataset, before cross-validation
- B. On the final test set, before training
- C. On the validation part of each fold
- D. Inside each fold, on that fold's training part only
- E. After cross-validation, using all scores

**Answer: D** (4-option form: C). Inside each fold, on that fold's training part only

**Explanation.** Feature selection, like scaling, "should be learnt from a training set and applied to held-out data" (SRC-050). In cross-validation that means refitting it inside each fold, typically with a pipeline (SRC-048).

**Why the other options are wrong:**
- A: Selecting on all data lets the validation labels influence which features are kept.
- B: Using test labels leaks the final evaluation data.
- C: Using validation labels for selection leaks them.
- E: Selecting after scoring cannot influence the fits already made, and it peeks at results.

**Sources:** SRC-050, SRC-048. **Revisit:** m07_learning_notes.md Lesson 2.8.

### 19. IT-12148 · S1.C.2.04 · scenario · D3 / L4 · CHALLENGING

**Question.** A learning curve for a branch-footfall model shows training and validation scores both levelling off near 70%, close together, as the data grows from 2,000 to 60,000 rows. A manager proposes buying more data. Which assessment is best?

- A. More data is unlikely to help; the curves show high bias
- B. The model is overfitting, so more data will close the gap
- C. The test set must be leaking, so the curves are wrong
- D. Both curves at 70% prove the model is the best possible
- E. More data will help, as the curves show high variance

**Answer: A** (4-option form: B). More data is unlikely to help; the curves show high bias

**Explanation.** A learning curve shows whether an estimator suffers more from variance or bias error (SRC-299). Both curves flat, low and close together indicate high bias; adding rows will not help. A more flexible model or better features is needed.

**Why the other options are wrong:**
- B: There is no train-validation gap, so this is not overfitting.
- C: Nothing in the curves suggests leakage.
- D: A plateau at 70% shows a limit of this model, not of the problem.
- E: High variance shows as a large gap that narrows with more data; here there is no gap.

**Sources:** SRC-299. **Revisit:** m07_learning_notes.md Lesson 2.4.

### 20. IT-12149 · S1.C.2.03 · scenario · D4 / L4 · CHALLENGING

**Question.** Three default models score (training AUC / validation AUC): A 0.97 / 0.71, B 0.84 / 0.82, C 0.61 / 0.60. Which model should be taken forward, and why?

- A. A: it has by far the highest training AUC
- B. B: high validation AUC with a small gap
- C. C: the simplest model always generalises best
- D. C: it has the smallest train-validation gap
- E. A: a large gap shows it learned more patterns

**Answer: B** (4-option form: D). B: high validation AUC with a small gap

**Explanation.** A overfits (high training, much lower validation); C underfits (both low); B has the best validation score and a small gap (SRC-299). Validation, not training, performance guides the choice.

**Why the other options are wrong:**
- A: Training AUC rewards memorisation; A's validation AUC is much lower.
- C: Simplicity helps only if the model still fits the pattern; C does not.
- D: A small gap with low scores is underfitting.
- E: A large gap signals overfitting, not useful learning.

**Sources:** SRC-299. **Revisit:** m07_learning_notes.md Lesson 2.3.

### 21. IT-12150 · S1.C.2.05 · scenario · D4 / L4 · CHALLENGING

**Question.** As λ in a ridge model is raised from 0.01 to 100, validation error first falls and then rises sharply at large λ. What best explains the rise?

- A. Large λ leaks validation data into training
- B. Weights shrink too far, so the model underfits
- C. Validation error must fall as λ increases
- D. Large λ sets weights to zero, as in Lasso
- E. Variance grows with λ, so the model overfits

**Answer: B** (4-option form: B). Weights shrink too far, so the model underfits

**Explanation.** A higher regularisation rate pushes weights towards zero and makes the model simpler (SRC-296). Small λ allows overfitting; very large λ adds so much bias that the model underfits, so validation error rises again.

**Why the other options are wrong:**
- A: λ is a penalty strength; it does not move data between sets.
- C: The typical curve is U-shaped, as described in the stem.
- D: Ridge (L2) shrinks weights but does not usually set them exactly to zero.
- E: Increasing λ reduces variance; it does not cause overfitting.

**Sources:** SRC-296. **Revisit:** m07_learning_notes.md Lesson 2.5.

### 22. IT-12151 · S1.C.2.07 · scenario · D4 / L4 · CHALLENGING

**Question.** A team must tune 8 hyperparameters but has budget for only about 40 model fits. Experience suggests only two or three of them really matter. Which search strategy is most sensible?

- A. Skip tuning and use the largest value of each
- B. A full grid with 3 values per hyperparameter
- C. Random search with about 40 sampled settings
- D. Tune by checking each setting on the test set
- E. A grid over the first two hyperparameters only

**Answer: C** (4-option form: C). Random search with about 40 sampled settings

**Explanation.** Bergstra and Bengio report that randomly chosen trials are more efficient than a grid because only a few hyperparameters really matter for most datasets (SRC-297). Random search fits a fixed budget; a 3-value grid over 8 would need 3⁸ = 6,561 fits.

**Why the other options are wrong:**
- A: Largest values are arbitrary and can cause underfitting or divergence.
- B: A 3-value grid over 8 hyperparameters needs 6,561 combinations, far over budget.
- D: Tuning on the test set makes the final estimate optimistic.
- E: Nobody knows in advance which two matter; fixing the others risks missing the important ones.

**Sources:** SRC-297. **Revisit:** m07_learning_notes.md Lesson 2.7.

### 23. IT-12152 · S1.C.2.08 · scenario · D4 / L4 · CHALLENGING

**Question.** A loan-default model reaches validation AUC 0.99. One feature is "number of collection calls in the 90 days after disbursement", and default is defined as missing payments within the first 90 days. What is the most likely problem and fix?

- A. Class imbalance; switch to stratified cross-validation
- B. Underfitting; add more features like collection calls
- C. Overfitting from too many trees; reduce model depth
- D. Target leakage; drop features recorded after the outcome
- E. Nothing; 0.99 shows the feature is very predictive

**Answer: D** (4-option form: A). Target leakage; drop features recorded after the outcome

**Explanation.** Data leakage occurs when information that would not be available at prediction time is used to build the model, giving overly optimistic estimates (SRC-048). Collection calls happen after missed payments, so the feature encodes the outcome.

**Why the other options are wrong:**
- A: Stratification keeps class proportions but does not remove a post-outcome feature.
- B: A near-perfect score is the opposite of underfitting.
- C: Depth limits do not fix a feature that is unavailable at decision time.
- E: The feature would not exist when the loan is approved, so the score will not hold.

**Sources:** SRC-048. **Revisit:** m07_learning_notes.md Lesson 2.8.

## PS-M07-U3: Unit 3: Common evaluation metrics

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-12153 | S1.C.3.03 | A | B | D1 / L1 |
| 2 | IT-12154 | S1.C.3.01 | C | C | D1 / L2 |
| 3 | IT-12155 | S1.C.3.10 | E | B | D1 / L2 |
| 4 | IT-12156 | S1.C.3.04 | B | D | D2 / L2 |
| 5 | IT-12157 | S1.C.3.05 | A | D | D2 / L2 |
| 6 | IT-12158 | S1.C.3.06 | B | D | D2 / L2 |
| 7 | IT-12159 | S1.C.3.07 | B | A | D2 / L2 |
| 8 | IT-12160 | S1.C.3.08 | A | B | D2 / L2 |
| 9 | IT-12161 | S1.C.3.01 | E | A | D2 / L3 |
| 10 | IT-12162 | S1.C.3.02 | C | B | D2 / L3 |
| 11 | IT-12163 | S1.C.3.04 | B | C | D2 / L3 |
| 12 | IT-12164 | S1.C.3.05 | E | D | D2 / L3 |
| 13 | IT-12165 | S1.C.3.06 | B | A | D3 / L3 |
| 14 | IT-12166 | S1.C.3.03 | C | B | D3 / L3 |
| 15 | IT-12167 | S1.C.3.10 | E | D | D3 / L3 |
| 16 | IT-12168 | S1.C.3.06 | E | A | D3 / L3 |
| 17 | IT-12169 | S1.C.3.08 | D | D | D3 / L3 |
| 18 | IT-12170 | S1.C.3.09 | B | D | D3 / L4 |
| 19 | IT-12171 | S1.C.3.02 | E | B | D4 / L4 |
| 20 | IT-12172 | S1.C.3.07 | C | A | D4 / L4 |
| 21 | IT-12173 | S1.C.3.08 | D | A | D4 / L4 |
| 22 | IT-12174 | S1.C.3.09 | B | D | D4 / L5 |

### 1. IT-12153 · S1.C.3.03 · conceptual · D1 / L1 · FOUNDATION

**Question.** Which formula defines precision?

- A. TP / (TP + FP)
- B. TN / (TN + FP)
- C. (TP + TN) / all
- D. TP / (TP + FN)
- E. FP / (FP + TN)

**Answer: A** (4-option form: B). TP / (TP + FP)

**Explanation.** Precision is the ability of the classifier not to label a negative sample as positive: precision = TP / (TP + FP) (SRC-049).

**Why the other options are wrong:**
- B: TN / (TN + FP) is specificity.
- C: (TP + TN) / all is accuracy.
- D: TP / (TP + FN) is recall.
- E: FP / (FP + TN) is the false positive rate.

**Sources:** SRC-049. **Revisit:** m07_learning_notes.md Lesson 3.3.

### 2. IT-12154 · S1.C.3.01 · conceptual · D1 / L2 · FOUNDATION

**Question.** A fraud model flags a genuine customer's transaction as fraud. Which kind of error is this?

- A. Regression residual
- B. True positive
- C. False positive (Type I error)
- D. True negative
- E. False negative (Type II error)

**Answer: C** (4-option form: C). False positive (Type I error)

**Explanation.** The model predicted positive (fraud) but the truth is negative (genuine): a false positive (SRC-284). In the notes' convention, a false positive is a Type I error and a false negative a Type II error.

**Why the other options are wrong:**
- A: Residuals belong to regression, not classification outcomes.
- B: A true positive would need the transaction to be real fraud.
- D: A true negative would need the model to say genuine.
- E: A false negative is a missed fraud, a real positive predicted negative.

**Sources:** SRC-284. **Revisit:** m07_learning_notes.md Lesson 3.1.

### 3. IT-12155 · S1.C.3.10 · conceptual · D1 / L2 · FOUNDATION

**Question.** A model's precision and recall are both exactly 0.7. What is its F1 score?

- A. 1.0
- B. 0.35
- C. 0.49
- D. 1.4
- E. 0.7

**Answer: E** (4-option form: B). 0.7

**Explanation.** When precision equals recall, their harmonic mean equals that same value: 2 × 0.7 × 0.7 / 1.4 = 0.7 (F1 as harmonic mean, SRC-049).

**Why the other options are wrong:**
- A: F1 = 1 needs perfect precision and recall.
- B: 0.35 halves the value.
- C: 0.49 is the product P × R.
- D: 1.4 is the sum P + R; F1 cannot exceed 1.

**Sources:** SRC-049. **Revisit:** m07_learning_notes.md Lesson 3.6.

### 4. IT-12156 · S1.C.3.04 · conceptual · D2 / L2 · FOUNDATION

**Question.** Recall is also known by which other name?

- A. Balanced accuracy
- B. Sensitivity (true positive rate)
- C. False positive rate
- D. Precision
- E. Specificity (true negative rate)

**Answer: B** (4-option form: D). Sensitivity (true positive rate)

**Explanation.** Recall, the ability of the classifier to find all the positive samples, is also called sensitivity; it equals the true positive rate (SRC-049, SRC-304).

**Why the other options are wrong:**
- A: Balanced accuracy averages recall and specificity.
- C: FPR = FP / (FP + TN), the share of negatives wrongly flagged.
- D: Precision divides by predicted positives, not actual positives.
- E: Specificity is the share of actual negatives correctly identified.

**Sources:** SRC-049, SRC-304. **Revisit:** m07_learning_notes.md Lesson 3.4.

### 5. IT-12157 · S1.C.3.05 · conceptual · D2 / L2 · FOUNDATION

**Question.** How does the F2 score differ from the F1 score?

- A. F2 gives recall more weight than precision
- B. F2 is the arithmetic mean of precision and recall
- C. F2 adds specificity as a third component
- D. F2 gives precision more weight than recall
- E. F2 is F1 multiplied by two

**Answer: A** (4-option form: D). F2 gives recall more weight than precision

**Explanation.** The F-beta measure is a weighted harmonic mean of precision and recall; β > 1 weights recall more, and β = 1 gives F1 (SRC-049).

**Why the other options are wrong:**
- B: All Fβ scores are harmonic, not arithmetic, means.
- C: Fβ uses only precision and recall.
- D: β < 1 (for example F0.5) favours precision.
- E: Fβ stays between 0 and 1; it is not F1 doubled.

**Sources:** SRC-049. **Revisit:** m07_learning_notes.md Lesson 3.5.

### 6. IT-12158 · S1.C.3.06 · conceptual · D2 / L2 · FOUNDATION

**Question.** A model has ROC-AUC = 0.5. What does this indicate?

- A. It is right on half of all cases
- B. It ranks no better than random guessing
- C. It ranks every case correctly
- D. It catches half of all positives
- E. It has precision of exactly 0.5

**Answer: B** (4-option form: D). It ranks no better than random guessing

**Explanation.** An AUC of 0.5 corresponds to random ranking (the diagonal of the ROC plot); 1.0 is a perfect model (SRC-293).

**Why the other options are wrong:**
- A: AUC is not accuracy.
- C: Perfect ranking gives AUC 1.0.
- D: AUC summarises all thresholds; it is not recall at one threshold.
- E: AUC is not precision.

**Sources:** SRC-293. **Revisit:** m07_learning_notes.md Lesson 3.7.

### 7. IT-12159 · S1.C.3.07 · conceptual · D2 / L2 · FOUNDATION

**Question.** A dataset has 2% positive cases. Where is the baseline (random-classifier) level on its precision-recall curve?

- A. The diagonal from (0, 0) to (1, 1)
- B. A flat line at precision 0.02
- C. A flat line at precision 0.98
- D. A vertical line at recall 0.02
- E. A flat line at precision 0.5

**Answer: B** (4-option form: A). A flat line at precision 0.02

**Explanation.** For a random classifier the precision-recall baseline is the positive share P / (P + N), here 0.02 (SRC-298; average precision in SRC-049). The ROC baseline is the diagonal.

**Why the other options are wrong:**
- A: The diagonal is the ROC baseline, not the PR baseline.
- C: 0.98 is the negative share.
- D: Random classifiers reach any recall; the baseline is in precision.
- E: 0.5 would be the baseline only with balanced classes.

**Sources:** SRC-298, SRC-049. **Revisit:** m07_learning_notes.md Lesson 3.8.

### 8. IT-12160 · S1.C.3.08 · conceptual · D2 / L2 · FOUNDATION

**Question.** A regression model scores R² = −0.3 on the test set. What does this mean?

- A. It does worse than always predicting the mean
- B. The R² must have been computed incorrectly
- C. It explains 30% of the variance in the target
- D. It is a perfect fit with a sign flipped
- E. It overfits, but only by 0.3 units

**Answer: A** (4-option form: B). It does worse than always predicting the mean

**Explanation.** R² has a best possible value of 1.0; a constant model predicting the mean scores 0, and R² can be negative because a model can be arbitrarily worse (SRC-308).

**Why the other options are wrong:**
- B: Negative R² is valid; it is not a computation error.
- C: Explaining 30% would be R² = +0.3.
- D: A perfect fit is R² = 1.
- E: R² is unitless and does not measure overfitting directly.

**Sources:** SRC-308. **Revisit:** m07_learning_notes.md Lesson 3.9.

### 9. IT-12161 · S1.C.3.01 · application · D2 / L3 · STANDARD

**Question.** Of 500 loans, 40 actually defaulted. A model flags 50 loans as likely to default, and 30 of the flagged loans really did default. What are TP, FP, FN and TN?

- A. TP 30, FP 20, FN 10, TN 450
- B. TP 30, FP 10, FN 20, TN 440
- C. TP 30, FP 20, FN 20, TN 430
- D. TP 40, FP 10, FN 0, TN 450
- E. TP 30, FP 20, FN 10, TN 440

**Answer: E** (4-option form: A). TP 30, FP 20, FN 10, TN 440

**Explanation.** TP = 30 (flagged and defaulted). FP = 50 − 30 = 20 (flagged, repaid). FN = 40 − 30 = 10 (defaulted, not flagged). TN = 500 − 30 − 20 − 10 = 440. The four outcomes cover every example (SRC-284).

**Why the other options are wrong:**
- A: The four counts must add to 500; 30 + 20 + 10 + 450 = 510.
- B: This swaps FP and FN: flagged-but-repaid is 20, missed defaults are 10.
- C: FN is actual defaults minus TP = 10, not 20.
- D: 40 is the number of actual defaults, not the number correctly flagged.

**Sources:** SRC-284. **Revisit:** m07_learning_notes.md Lesson 3.1.

### 10. IT-12162 · S1.C.3.02 · application · D2 / L3 · STANDARD

**Question.** Among 2,000 card transactions, 20 are fraud. A "model" predicts every transaction as genuine. What are its accuracy and its recall for fraud?

- A. Accuracy 99%, recall 0.99
- B. Accuracy 99%, recall 1
- C. Accuracy 99%, recall 0
- D. Accuracy 50%, recall 0.5
- E. Accuracy 1%, recall 0

**Answer: C** (4-option form: B). Accuracy 99%, recall 0

**Explanation.** Accuracy = (TP + TN) / total = (0 + 1,980) / 2,000 = 99% (SRC-304). Recall = TP / (TP + FN) = 0 / 20 = 0. High accuracy hides that no fraud is caught on imbalanced data.

**Why the other options are wrong:**
- A: Recall is 0 because TP = 0.
- B: Recall 1 would need every fraud caught; none are.
- D: A constant prediction does not give 50%; it gives the majority share.
- E: 1% is the fraud share, not the share of correct predictions.

**Sources:** SRC-304. **Revisit:** m07_learning_notes.md Lesson 3.2.

### 11. IT-12163 · S1.C.3.04 · application · D2 / L3 · STANDARD

**Question.** A classifier has TN = 180 and FP = 20 on the actual negatives. What are its specificity and its false positive rate?

- A. Specificity 0.1; FPR 0.9
- B. Specificity 0.9; FPR 0.1
- C. Specificity 1.0; FPR 0
- D. Specificity 0.8; FPR 0.2
- E. Specificity 0.9; FPR 0.9

**Answer: B** (4-option form: C). Specificity 0.9; FPR 0.1

**Explanation.** Specificity = TN / (TN + FP) = 180/200 = 0.9 (SRC-049). FPR = FP / (FP + TN) = 20/200 = 0.1 (SRC-304), and specificity + FPR = 1.

**Why the other options are wrong:**
- A: This swaps the two values.
- C: Specificity 1.0 would need FP = 0.
- D: 0.8 and 0.2 do not follow from 180 and 20 out of 200.
- E: Specificity and FPR must add up to 1.

**Sources:** SRC-049, SRC-304. **Revisit:** m07_learning_notes.md Lesson 3.4.

### 12. IT-12164 · S1.C.3.05 · application · D2 / L3 · STANDARD

**Question.** A model has precision 0.6 and recall 0.4. What is its F1 score?

- A. 0.50
- B. 0.40
- C. 0.60
- D. 0.24
- E. 0.48

**Answer: E** (4-option form: D). 0.48

**Explanation.** F1 is the harmonic mean of precision and recall (SRC-304): 2 × 0.6 × 0.4 / (0.6 + 0.4) = 0.48 / 1.0 = 0.48.

**Why the other options are wrong:**
- A: 0.50 is the arithmetic mean; F1 uses the harmonic mean, which is lower.
- B: 0.40 is the recall alone.
- C: 0.60 is the precision alone.
- D: 0.24 is the product P × R without the factor 2 and the division.

**Sources:** SRC-304. **Revisit:** m07_learning_notes.md Lesson 3.5.

### 13. IT-12165 · S1.C.3.06 · conceptual · D3 / L3 · STANDARD

**Question.** A model has ROC-AUC 0.85. Which interpretation is correct?

- A. The model classifies 85% of all cases correctly at threshold 0.5
- B. A random positive outranks a random negative 85% of the time
- C. Exactly 85% of the actual positives are caught by the model
- D. At its best threshold the model has a precision of 0.85
- E. The model's false positive rate is 0.15 at every threshold

**Answer: B** (4-option form: A). A random positive outranks a random negative 85% of the time

**Explanation.** AUC can be read as the probability that the model ranks a randomly chosen positive above a randomly chosen negative (SRC-293). It summarises performance across all thresholds.

**Why the other options are wrong:**
- A: AUC is threshold-free; it is not accuracy at 0.5.
- C: Recall depends on the threshold; AUC does not give it.
- D: AUC is built from TPR and FPR, not precision.
- E: FPR changes with the threshold along the ROC curve.

**Sources:** SRC-293. **Revisit:** m07_learning_notes.md Lesson 3.7.

### 14. IT-12166 · S1.C.3.03 · application · D3 / L3 · STANDARD

**Question.** A classifier's results on 200 cases are TP = 24, FP = 8, FN = 16, TN = 152. What are its precision, recall and accuracy?

- A. Precision 0.75, recall 0.86, accuracy 0.88
- B. Precision 0.75, recall 0.60, accuracy 0.76
- C. Precision 0.75, recall 0.60, accuracy 0.88
- D. Precision 0.60, recall 0.75, accuracy 0.88
- E. Precision 0.80, recall 0.60, accuracy 0.88

**Answer: C** (4-option form: B). Precision 0.75, recall 0.60, accuracy 0.88

**Explanation.** Precision = 24 / (24 + 8) = 24/32 = 0.75. Recall = 24 / (24 + 16) = 24/40 = 0.60. Accuracy = (24 + 152) / 200 = 176/200 = 0.88 (formulas in SRC-049 and SRC-304).

**Why the other options are wrong:**
- A: 0.86 is not TP / (TP + FN); recall is 24/40.
- B: 0.76 is (152) / 200; accuracy also counts TP.
- D: This swaps precision and recall.
- E: 0.80 does not follow from 24 / (24 + 8).

**Sources:** SRC-049, SRC-304. **Revisit:** m07_learning_notes.md Lesson 3.3. **Pattern evidence (not an answer key):** GATE2026-Q047.

### 15. IT-12167 · S1.C.3.10 · application · D3 / L3 · STANDARD

**Question.** Without a calculator: TP = 30, FP = 10, FN = 20. What is the F1 score?

- A. 0.60
- B. 0.75
- C. 0.50
- D. 0.70
- E. 2/3 (about 0.67)

**Answer: E** (4-option form: D). 2/3 (about 0.67)

**Explanation.** F1 = 2TP / (2TP + FP + FN) = 60 / (60 + 10 + 20) = 60/90 = 2/3. Check: precision = 30/40 = 0.75, recall = 30/50 = 0.6, and 2 × 0.75 × 0.6 / 1.35 = 0.9 / 1.35 = 2/3 (F-measure in SRC-049).

**Why the other options are wrong:**
- A: 0.60 is the recall alone.
- B: 0.75 is the precision alone.
- C: 0.50 is TP / (TP + FP + FN) = 30/60, which is not F1.
- D: 0.70 is not the harmonic mean of 0.75 and 0.6.

**Sources:** SRC-049. **Revisit:** m07_learning_notes.md Lesson 3.6.

### 16. IT-12168 · S1.C.3.06 · application · D3 / L3 · STANDARD

**Question.** Default scores: three defaulters score 0.9, 0.6 and 0.4; two non-defaulters score 0.7 and 0.3. What fraction of defaulter / non-defaulter pairs does the model rank correctly (the ROC-AUC)?

- A. 1/3
- B. 1/2
- C. 5/6
- D. 3/4
- E. 2/3

**Answer: E** (4-option form: A). 2/3

**Explanation.** There are 3 × 2 = 6 pairs. Correct (defaulter above non-defaulter): 0.9 > 0.7, 0.9 > 0.3, 0.6 > 0.3, 0.4 > 0.3 = 4. Wrong: 0.6 < 0.7, 0.4 < 0.7. AUC = 4/6 = 2/3; AUC is the probability that a random positive is ranked above a random negative (SRC-293).

**Why the other options are wrong:**
- A: 1/3 counts the wrong pairs instead of the right ones.
- B: 1/2 would be random ranking (3 of 6 correct).
- C: 5/6 counts one of the wrong pairs as correct.
- D: 3/4 would need 6 correct pairs out of 8; there are only 6 pairs, 4 of them correct.

**Sources:** SRC-293. **Revisit:** m07_learning_notes.md Lesson 3.7.

### 17. IT-12169 · S1.C.3.08 · application · D3 / L3 · STANDARD

**Question.** A regression model's errors on four loans are 0, 0, 0 and 4 (₹ lakh). What are the MAE and RMSE?

- A. MAE 1, RMSE 4
- B. MAE 2, RMSE 1
- C. MAE 4, RMSE 2
- D. MAE 1, RMSE 2
- E. MAE 1, RMSE 1

**Answer: D** (4-option form: D). MAE 1, RMSE 2

**Explanation.** MAE = (0 + 0 + 0 + 4) / 4 = 1. MSE = (0 + 0 + 0 + 16) / 4 = 4; RMSE = √4 = 2 (SRC-287). One large error makes RMSE double the MAE.

**Why the other options are wrong:**
- A: 4 is the MSE; RMSE is its square root.
- B: This swaps the two; RMSE is never below MAE.
- C: 4 is the largest error, not the mean absolute error.
- E: RMSE equals MAE only when all errors have the same size.

**Sources:** SRC-287. **Revisit:** m07_learning_notes.md Lesson 3.9.

### 18. IT-12170 · S1.C.3.09 · scenario · D3 / L4 · CHALLENGING

**Question.** For a card-fraud model, a false alarm costs little: an SMS asks the customer to confirm. A missed fraud means a direct loss. How should the metric emphasis and threshold be set?

- A. Maximise accuracy at threshold 0.5
- B. Favour recall and use a lower threshold
- C. Minimise recall to cut customer contacts
- D. Favour precision and use a higher threshold
- E. Use RMSE of the predicted probabilities

**Answer: B** (4-option form: D). Favour recall and use a lower threshold

**Explanation.** When missing a positive is the costlier error, protect recall; lowering the threshold catches more fraud at the price of more cheap false alarms (SRC-304; threshold choice by error cost in SRC-293).

**Why the other options are wrong:**
- A: Accuracy is misleading for rare fraud and ignores the cost difference.
- C: Lower recall means more missed fraud, the expensive error.
- D: Favouring precision fits a case where false alarms are costly; here they are cheap.
- E: RMSE is a regression metric.

**Sources:** SRC-304, SRC-293. **Revisit:** m07_learning_notes.md Lesson 3.10.

### 19. IT-12171 · S1.C.3.02 · scenario · D4 / L4 · CHALLENGING

**Question.** A vendor says its AML model is "99.5% accurate" on data where 0.3% of transactions are suspicious. The vendor offers no other metric. What is the best response?

- A. Convincing: 99.5% is high enough for regulators
- B. Unconvincing: accuracy must exceed 99.9% for AML
- C. Unconvincing: accuracy cannot be computed here
- D. Convincing: accuracy is the standard AML metric
- E. Unconvincing: flagging nothing would score 99.7%

**Answer: E** (4-option form: B). Unconvincing: flagging nothing would score 99.7%

**Explanation.** On imbalanced data, a do-nothing model scores the majority share: 99.7% here, higher than the vendor's figure (SRC-304). Ask for recall, precision and PR-AUC of the suspicious class (Lesson 3.2).

**Why the other options are wrong:**
- A: No accuracy figure alone shows that suspicious cases are caught.
- B: A higher accuracy target still says nothing about catching the rare class.
- C: Accuracy can be computed; it is just uninformative here.
- D: Accuracy is misleading for rare-event problems such as AML.

**Sources:** SRC-304. **Revisit:** m07_learning_notes.md Lesson 3.2.

### 20. IT-12172 · S1.C.3.07 · scenario · D4 / L4 · CHALLENGING

**Question.** For card fraud with 0.05% positives, models X and Y both have ROC-AUC 0.97. X has PR-AUC 0.40 and Y has PR-AUC 0.15. Which should the fraud team prefer?

- A. Y, since a lower PR-AUC means fewer alerts
- B. Either, because equal ROC-AUC means equal value
- C. X, since PR-AUC tracks precision on rare fraud
- D. Y, since PR-AUC is not valid for rare events
- E. Neither, as ROC-AUC 0.97 shows a leakage issue

**Answer: C** (4-option form: A). X, since PR-AUC tracks precision on rare fraud

**Explanation.** On imbalanced data, ROC plots can be visually deceptive and precision-recall plots are more informative (SRC-298). With equal ROC-AUC, X's much higher PR-AUC means far fewer false alarms per fraud caught.

**Why the other options are wrong:**
- A: Lower PR-AUC means worse precision-recall trade-offs, not fewer alerts.
- B: With rare positives, ROC-AUC can hide large differences in precision.
- D: PR analysis is recommended precisely for rare events.
- E: A high ROC-AUC alone is not evidence of leakage.

**Sources:** SRC-298. **Revisit:** m07_learning_notes.md Lesson 3.8.

### 21. IT-12173 · S1.C.3.08 · scenario · D4 / L4 · CHALLENGING

**Question.** A model predicts recovery amounts on defaulted loans. A few very large corporate recoveries produce huge errors. Management wants an error measure that reflects typical accuracy and is not dominated by these few cases. Which metric fits best?

- A. RMSE, as it weights large errors the most
- B. MSE, as squaring hides unusual cases
- C. R², as it is unaffected by outliers
- D. MAE, as it does not square large errors
- E. Accuracy, after rounding the amounts

**Answer: D** (4-option form: A). MAE, as it does not square large errors

**Explanation.** MSE and RMSE square the errors, so large errors (outliers) are penalised more than with MAE (SRC-287). MAE reflects typical error size and is less dominated by a few huge errors.

**Why the other options are wrong:**
- A: RMSE is the metric most dominated by large errors, the opposite of what is wanted.
- B: Squaring magnifies large errors; it does not hide them.
- C: R² is built from squared errors and is also sensitive to outliers.
- E: Accuracy is a classification metric.

**Sources:** SRC-287. **Revisit:** m07_learning_notes.md Lesson 3.9.

### 22. IT-12174 · S1.C.3.09 · scenario · D4 / L5 · CHALLENGING

**Question.** An analyst proposes judging an automatic loan-decline model only by its recall on defaulters. Declines are final, with no human review, and rejected good applicants are lost business. Which critique is best?

- A. Recall alone is ideal, as missed defaulters are the only cost
- B. Recall ignores good applicants wrongly declined; check precision
- C. Accuracy should replace recall, because classes are balanced
- D. The target should be ROC-AUC 0.5, to treat everyone equally
- E. RMSE is the right metric for any loan decision model

**Answer: B** (4-option form: D). Recall ignores good applicants wrongly declined; check precision

**Explanation.** The metric must follow the cost of both errors (Lesson 3.10). A model can reach high recall by declining many applicants; precision of the decline decision measures how many declined applicants were really risky (precision when positive predictions must be accurate, SRC-304).

**Why the other options are wrong:**
- A: Wrongly declined good applicants are also a cost here.
- C: Nothing says the classes are balanced; default data usually is not.
- D: AUC 0.5 is random ranking, not fairness.
- E: Loan decline is classification; RMSE is for regression.

**Sources:** SRC-304. **Revisit:** m07_learning_notes.md Lesson 3.10.
