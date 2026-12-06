# Module M04: answer key and explanations

**Status:** Reviewed 2026-12-05 (Claude (delegated review for Virendra)): 29 items APPROVED, 0 RETIRED (none), 0 kept DRAFT_FOR_REVIEW. All items stay inactive (active=false). Do not open this file until you have answered the whole set.

**Version:** m04 v1 (5 Dec 2026).

**How to read it.** Each entry gives the keyed answer for the 5-option form and for the 4-option form (`options_4` in the question file), the explanation with source IDs, why each wrong option is wrong, and the lesson to revisit. Source IDs resolve in the source register.

**After checking:** tag each miss with one error tag (CONCEPT_GAP, CONFUSION_BETWEEN_SIMILAR_TERMS, MISREAD_QUESTION, CALCULATION_SLIP, TIME_PRESSURE_GUESS, OVERTHINKING_CHANGED_CORRECT, OUT_OF_SYLLABUS_UNKNOWN) and re-read the named lesson before re-trying.

## PS-M04-U1: Unit 1: Data preprocessing, data quality, feature preparation and exploratory data analysis

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-11107 | S1.B.1.11 | C | C | D1 / L1 |
| 2 | IT-11108 | S1.B.1.15 | E | A | D1 / L1 |
| 3 | IT-11109 | S1.B.1.13 | B | B | D1 / L1 |
| 4 | IT-11110 | S1.B.1.03 | B | C | D1 / L1 |
| 5 | IT-11111 | S1.B.1.09 | D | D | D1 / L1 |
| 6 | IT-11112 | S1.B.1.05 | E | A | D1 / L2 |
| 7 | IT-11113 | S1.B.1.12 | C | D | D2 / L2 |
| 8 | IT-11114 | S1.B.1.02 | C | C | D2 / L2 |
| 9 | IT-11115 | S1.B.1.06 | E | D | D2 / L2 |
| 10 | IT-11116 | S1.B.1.07 | E | B | D2 / L2 |
| 11 | IT-11117 | S1.B.1.08 | B | A | D2 / L2 |
| 12 | IT-11118 | S1.B.1.11 | D | A | D2 / L2 |
| 13 | IT-11119 | S1.B.1.11 | C | C | D2 / L2 |
| 14 | IT-11120 | S1.B.1.14 | A | A | D2 / L2 |
| 15 | IT-11121 | S1.B.1.15 | E | D | D2 / L2 |
| 16 | IT-11122 | S1.B.1.04 | A | D | D2 / L2 |
| 17 | IT-11123 | S1.B.1.01 | A | B | D2 / L2 |
| 18 | IT-11124 | S1.B.1.06 | A | D | D2 / L2 |
| 19 | IT-11125 | S1.B.1.09 | B | A | D2 / L2 |
| 20 | IT-11126 | S1.B.1.14 | C | C | D3 / L2 |
| 21 | IT-11127 | S1.B.1.01 | A | C | D3 / L3 |
| 22 | IT-11128 | S1.B.1.02 | D | D | D3 / L3 |
| 23 | IT-11129 | S1.B.1.06 | D | B | D3 / L3 |
| 24 | IT-11130 | S1.B.1.10 | D | B | D3 / L3 |
| 25 | IT-11131 | S1.B.1.03 | A | A | D3 / L3 |
| 26 | IT-11132 | S1.B.1.05 | B | B | D3 / L3 |
| 27 | IT-11133 | S1.B.1.12 | B | C | D4 / L4 |
| 28 | IT-11134 | S1.B.1.08 | D | B | D4 / L4 |
| 29 | IT-11135 | S1.B.1.10 | C | A | D4 / L4 |

### 1. IT-11107 · S1.B.1.11 · conceptual · D1 / L1 · FOUNDATION

**Question.** A branch's monthly deposits include a few extremely large corporate deposits. Which measure of central tendency is least affected by these extreme values?

- A. Range
- B. Standard deviation
- C. Median
- D. Mean
- E. Variance

**Answer: C** (4-option form: C). Median

**Explanation.** Extreme values in the tails distort the mean but not the median, because the median is based on ranks (SRC-486).

**Why the other options are wrong:**
- A: The range is a measure of spread, and it depends entirely on the extremes.
- B: The standard deviation is a spread measure and lacks robustness (SRC-487).
- D: The mean is pulled toward extreme values (SRC-486).
- E: Variance is a measure of spread, and squaring makes it very sensitive to extremes.

**Sources:** SRC-486, SRC-487. **Revisit:** m04_learning_notes.md Lesson 1.1.

### 2. IT-11108 · S1.B.1.15 · conceptual · D1 / L1 · FOUNDATION

**Question.** Which distribution has its mean equal to its variance?

- A. Binomial
- B. Exponential
- C. Normal
- D. Uniform
- E. Poisson

**Answer: E** (4-option form: A). Poisson

**Explanation.** For the Poisson distribution, the mean is lambda and the standard deviation is the square root of lambda, so the variance is also lambda (SRC-502).

**Why the other options are wrong:**
- A: Binomial mean np exceeds its variance np(1 - p) whenever p > 0 (SRC-501).
- B: For the exponential (location 0), the mean is 1/lambda and the variance its square, so they differ in general.
- C: Normal mean and variance are separate parameters (SRC-498).
- D: Uniform mean (A + B)/2 and variance (B - A)²/12 are unrelated in general (SRC-499).

**Sources:** SRC-498, SRC-499, SRC-501, SRC-502. **Revisit:** m04_learning_notes.md Lesson 1.3.

### 3. IT-11109 · S1.B.1.13 · conceptual · D1 / L1 · FOUNDATION

**Question.** An analyst wants to compare the spread and outliers of loan amounts across five regions in one chart. Which plot is most suitable?

- A. A line chart
- B. Box plots by region
- C. A pie chart of the regions
- D. A single histogram
- E. A scatter plot

**Answer: B** (4-option form: B). Box plots by region

**Explanation.** Box plots convey location and variation and are especially useful for comparing groups; the fenced variant marks outliers separately (SRC-490).

**Why the other options are wrong:**
- A: A line chart shows change over an ordered axis such as time.
- C: A pie chart shows shares of a total, not spread or outliers.
- D: A single histogram shows one distribution, not five side by side (SRC-491).
- E: A scatter plot shows the relationship between two numeric variables (SRC-492).

**Sources:** SRC-490, SRC-491, SRC-492. **Revisit:** m04_learning_notes.md Lesson 1.5.

### 4. IT-11110 · S1.B.1.03 · conceptual · D1 / L1 · FOUNDATION

**Question.** Which data quality dimension is defined as "the extent to which the data conforms to the expected format, type, and range"?

- A. Completeness
- B. Validity
- C. Accuracy
- D. Consistency
- E. Timeliness

**Answer: B** (4-option form: C). Validity

**Explanation.** That is the DAMA UK definition of validity, as presented by the UK Government Data Quality Hub (SRC-483).

**Why the other options are wrong:**
- A: Completeness means all data required for a use is present (SRC-483).
- C: Accuracy means the data reflects reality (SRC-483).
- D: Consistency means values do not conflict within a record or across data sets (SRC-483).
- E: Timeliness means data is available when expected and needed (SRC-483).

**Sources:** SRC-483. **Revisit:** m04_learning_notes.md Lesson 1.6.

### 5. IT-11111 · S1.B.1.09 · conceptual · D1 / L1 · FOUNDATION

**Question.** How does SMOTE create new minority-class samples?

- A. By duplicating randomly chosen minority samples without any change
- B. By randomly deleting majority-class samples until the classes balance
- C. By changing the class labels of majority samples near the boundary
- D. By interpolating between a minority sample and one of its near neighbours
- E. By giving minority-class errors a higher weight in the loss function

**Answer: D** (4-option form: D). By interpolating between a minority sample and one of its near neighbours

**Explanation.** SMOTE generates new samples by interpolation between a sample and one of its nearest neighbours (SRC-480).

**Why the other options are wrong:**
- A: Duplication is random over-sampling (SRC-480).
- B: Deleting majority samples is random under-sampling (SRC-481).
- C: SMOTE never relabels existing samples.
- E: Reweighting the loss is class weighting (SRC-482), not resampling.

**Sources:** SRC-480, SRC-481, SRC-482. **Revisit:** m04_learning_notes.md Lesson 1.14.

### 6. IT-11112 · S1.B.1.05 · application · D1 / L2 · FOUNDATION

**Question.** A "customer segment" feature has the categories Retail, SME, Corporate, Agri and NRI. How many binary columns does one-hot encoding create for it?

- A. 10
- B. 2
- C. 4
- D. 1
- E. 5

**Answer: E** (4-option form: A). 5

**Explanation.** OneHotEncoder turns a feature with n categories into n binary features, with exactly one equal to 1 (SRC-267). Five categories give five columns.

**Why the other options are wrong:**
- A: There is one column per category, not two.
- B: Two columns could only represent two categories.
- C: Four columns would drop one category (a "drop first" option); the default keeps all n.
- D: One integer column is ordinal encoding, not one-hot.

**Sources:** SRC-267. **Revisit:** m04_learning_notes.md Lesson 1.10.

### 7. IT-11113 · S1.B.1.12 · conceptual · D2 / L2 · FOUNDATION

**Question.** For x = 1, 2, 3, 4, 5 and y = x squared, which statement about the Pearson and Spearman correlations is correct?

- A. Both are exactly 1, because y always increases with x
- B. Pearson is exactly 1, while Spearman is below 1
- C. Spearman is exactly 1, while Pearson is high but below 1
- D. Both are close to 0, because the relationship is not linear
- E. Pearson is negative, because the points curve upward

**Answer: C** (4-option form: D). Spearman is exactly 1, while Pearson is high but below 1

**Explanation.** Spearman correlates ranks, and the ranks of x and y rise together perfectly, so it is 1. Pearson measures linear association, and a curve is not a straight line, so it is below 1 (about 0.98) (SRC-493).

**Why the other options are wrong:**
- A: Pearson is below 1 here because the points do not lie on a straight line.
- B: Pearson is exactly 1 only for a perfectly straight-line relationship.
- D: The relationship is strongly monotonic, so neither is near 0.
- E: y increases with x, so Pearson is positive.

**Sources:** SRC-493. **Revisit:** m04_learning_notes.md Lesson 1.4.

### 8. IT-11114 · S1.B.1.02 · conceptual · D2 / L2 · FOUNDATION

**Question.** What does capping (clipping) an outlier mean?

- A. Duplicating extreme rows so the model learns them better
- B. Dividing each value by the largest value in the column
- C. Replacing values beyond a chosen limit with that limit
- D. Replacing extreme values with the missing-value marker
- E. Removing every row that contains a value above the mean

**Answer: C** (4-option form: C). Replacing values beyond a chosen limit with that limit

**Explanation.** Capping replaces values beyond a limit with the limit, keeping the row; Google's crash course recommends clipping when a feature has extreme outliers (SRC-503).

**Why the other options are wrong:**
- A: Duplicating rows is over-sampling, not outlier treatment.
- B: Dividing by the maximum is a form of scaling, not capping.
- D: Setting values to missing is a different treatment, followed by imputation.
- E: Capping keeps rows; deleting rows above the mean would remove half the data.

**Sources:** SRC-503. **Revisit:** m04_learning_notes.md Lesson 1.9.

### 9. IT-11115 · S1.B.1.06 · conceptual · D2 / L2 · FOUNDATION

**Question.** For which of these models is feature scaling usually least necessary?

- A. k-means clustering
- B. k-nearest neighbours
- C. Support vector machine with an RBF kernel
- D. L2-regularised logistic regression
- E. Decision tree

**Answer: E** (4-option form: D). Decision tree

**Explanation.** Decision trees require little data preparation, while other techniques often require normalisation (SRC-288). The RBF kernel of SVMs and l1/l2 regularisers assume features with similar variance (SRC-267).

**Why the other options are wrong:**
- A: k-means uses distances, so it is scale-sensitive.
- B: k-NN uses distances, so a large-scale feature dominates unless features are scaled.
- C: The RBF kernel assumes features are centred with similar variance (SRC-267).
- D: l1 and l2 regularisers assume features of similar variance (SRC-267).

**Sources:** SRC-267, SRC-288. **Revisit:** m04_learning_notes.md Lesson 1.11.

### 10. IT-11116 · S1.B.1.07 · conceptual · D2 / L2 · FOUNDATION

**Question.** A right-skewed feature contains some zero and negative values. Which statement about transforming it is correct?

- A. Neither transform can be used, because both require data with no skew at all
- B. Both can be used directly, because power transforms accept any real values
- C. Box-Cox can be used, but Yeo-Johnson cannot, because Yeo-Johnson needs strictly positive data
- D. A plain log transform suits it best, because log handles zeros and negatives
- E. Yeo-Johnson can be used, but Box-Cox cannot, because Box-Cox needs strictly positive data

**Answer: E** (4-option form: B). Yeo-Johnson can be used, but Box-Cox cannot, because Box-Cox needs strictly positive data

**Explanation.** PowerTransformer offers Yeo-Johnson and Box-Cox, and Box-Cox can only be applied to strictly positive data (SRC-267).

**Why the other options are wrong:**
- A: Power transforms are used precisely to reduce skew.
- B: Box-Cox fails on zero or negative values (SRC-267).
- C: The restriction is the other way round: Box-Cox needs strictly positive data (SRC-267).
- D: log(0) is undefined and log of a negative number does not exist.

**Sources:** SRC-267. **Revisit:** m04_learning_notes.md Lesson 1.12.

### 11. IT-11117 · S1.B.1.08 · conceptual · D2 / L2 · FOUNDATION

**Question.** Recursive feature elimination (RFE) repeatedly fits a model and removes the least important features. Which family of feature selection does it belong to?

- A. Embedded
- B. Wrapper
- C. Filter
- D. Imputation
- E. Feature extraction

**Answer: B** (4-option form: A). Wrapper

**Explanation.** RFE uses an external estimator that assigns weights to features and recursively considers smaller sets (SRC-269); searching subsets by training a model on each is the wrapper approach.

**Why the other options are wrong:**
- A: Embedded methods select during a single training run, such as L1 penalties (SRC-269).
- C: Filters score features with a statistic, without training a model.
- D: Imputation fills missing values; it does not select features.
- E: Extraction (such as PCA) builds new features rather than choosing existing ones (SRC-292).

**Sources:** SRC-269, SRC-292. **Revisit:** m04_learning_notes.md Lesson 1.13.

### 12. IT-11118 · S1.B.1.11 · application · D2 / L2 · FOUNDATION

**Question.** Nine personal loans have a mean amount of 40 (thousand rupees). A tenth loan of 70 is added. What is the new mean?

- A. 47
- B. 41
- C. 44
- D. 43
- E. 55

**Answer: D** (4-option form: A). 43

**Explanation.** The old total is 9 x 40 = 360. Adding 70 gives 430, and 430 / 10 = 43. The mean is the sum divided by the number of points (SRC-486).

**Why the other options are wrong:**
- A: 47 divides 430 by 9 and rounds; the count is now 10.
- B: 41 adds 10 to the total instead of 70 (or divides the 30 difference by 30).
- C: 44 divides the 30 difference by 7.5 instead of by the new count of 10.
- E: 55 averages the old mean and the new value, giving the new loan the weight of all nine old ones.

**Sources:** SRC-486. **Revisit:** m04_learning_notes.md Lesson 1.1.

### 13. IT-11119 · S1.B.1.11 · application · D2 / L2 · STANDARD

**Question.** For the sample 1, 3, 5, 7 (mean 4), what is the sample variance using the N - 1 divisor?

- A. 5
- B. 20
- C. 20/3
- D. 4
- E. √5

**Answer: C** (4-option form: C). 20/3

**Explanation.** Squared deviations from the mean are 9, 1, 1 and 9, summing to 20. The sample variance divides by N - 1 = 3, giving 20/3 (SRC-487).

**Why the other options are wrong:**
- A: 5 divides by N = 4, which is the population variance.
- B: 20 is the sum of squared deviations before dividing.
- D: 4 is the mean, not the variance.
- E: √5 is the population standard deviation.

**Sources:** SRC-487. **Revisit:** m04_learning_notes.md Lesson 1.1.

### 14. IT-11120 · S1.B.1.14 · application · D2 / L2 · STANDARD

**Question.** Events A and B have P(A) = 0.6, P(B) = 0.5 and P(A AND B) = 0.3. Which statement is correct?

- A. A and B are independent, because P(A AND B) equals P(A) x P(B)
- B. A and B are mutually exclusive and also independent of each other
- C. P(A | B) is 0.3, because it equals P(A AND B) whenever B occurs
- D. A and B are mutually exclusive, because P(A AND B) is less than P(A)
- E. A and B are dependent, because P(A) + P(B) is greater than 1

**Answer: A** (4-option form: A). A and B are independent, because P(A AND B) equals P(A) x P(B)

**Explanation.** Independence means P(A AND B) = P(A)P(B); here 0.6 x 0.5 = 0.3 (SRC-496). They are not mutually exclusive, since P(A AND B) is not 0 (SRC-495). P(A|B) = 0.3 / 0.5 = 0.6 = P(A).

**Why the other options are wrong:**
- B: Events with non-zero probabilities cannot be both mutually exclusive and independent.
- C: P(A|B) = P(A AND B) / P(B) = 0.6 (SRC-496), not P(A AND B) itself.
- D: Mutually exclusive requires P(A AND B) = 0 (SRC-495).
- E: P(A) + P(B) exceeding 1 only shows the events overlap; it says nothing about dependence.

**Sources:** SRC-495, SRC-496. **Revisit:** m04_learning_notes.md Lesson 1.2.

### 15. IT-11121 · S1.B.1.15 · application · D2 / L2 · FOUNDATION

**Question.** Each of 400 credit card applications is approved independently with probability 0.25. Which distribution models the number approved, and what is its mean?

- A. Binomial, mean 75
- B. Normal, mean 0.25
- C. Poisson, mean 0.25
- D. Uniform, mean 200
- E. Binomial, mean 100

**Answer: E** (4-option form: D). Binomial, mean 100

**Explanation.** The number of successes in n independent trials with success probability p is binomial, with mean np = 400 x 0.25 = 100 (SRC-501).

**Why the other options are wrong:**
- A: 75 is the binomial variance np(1 - p), not the mean.
- B: 0.25 is the probability per application, not the mean number approved.
- C: A fixed number of trials with a success probability is binomial, and 0.25 is p, not the mean count.
- D: Uniform would mean every count from 0 to 400 is equally likely, which is not the case.

**Sources:** SRC-501. **Revisit:** m04_learning_notes.md Lesson 1.3.

### 16. IT-11122 · S1.B.1.04 · application · D2 / L2 · FOUNDATION

**Question.** A DataFrame has the rows (acct, amt): (101, 50), (101, 50), (102, 70), (103, 20), (103, 25). How many rows does df.duplicated() mark True, and how many does df.duplicated(subset=["acct"])?

- A. 1 and 2
- B. 1 and 1
- C. 2 and 2
- D. 0 and 2
- E. 2 and 4

**Answer: A** (4-option form: D). 1 and 2

**Explanation.** With keep="first" (the default), every duplicate except its first occurrence is marked. Across all columns only the second (101, 50) repeats: 1. On acct alone, the second 101 and the second 103 repeat: 2 (SRC-484).

**Why the other options are wrong:**
- B: With subset=["acct"], the second 103 row is also a duplicate, because amt is ignored; that gives 2.
- C: Marking both copies of the exact duplicate is keep=False; the default spares the first.
- D: Rows 1 and 2 are identical across all columns, so one is marked.
- E: This counts every copy in both cases, which is keep=False, not the default.

**Sources:** SRC-484. **Revisit:** m04_learning_notes.md Lesson 1.7.

### 17. IT-11123 · S1.B.1.01 · application · D2 / L2 · FOUNDATION

**Question.** A training column of monthly balances (thousand rupees) is 8, 10, missing, 12, 90. Which median-imputed value fills the gap?

- A. 11
- B. 0
- C. 12
- D. 10
- E. 30

**Answer: A** (4-option form: B). 11

**Explanation.** SimpleImputer's median strategy fills a gap with the median of the non-missing values in that column (SRC-266). The median of 8, 10, 12, 90 is (10 + 12) / 2 = 11. The mean (30) is pulled up by the outlier 90 (SRC-486).

**Why the other options are wrong:**
- B: Filling with 0 is a constant strategy, not the median.
- C: 12 is the other middle value, not their average.
- D: 10 is one of the two middle values; with four values the median averages both.
- E: 30 is the mean, which the outlier 90 pulls upward.

**Sources:** SRC-266, SRC-486. **Revisit:** m04_learning_notes.md Lesson 1.8.

### 18. IT-11124 · S1.B.1.06 · application · D2 / L2 · FOUNDATION

**Question.** A feature has training minimum 20 and maximum 70. What value does min-max scaling to [0, 1] give for 45?

- A. 0.5
- B. 0.64
- C. 0.25
- D. 0.9
- E. 1.0

**Answer: A** (4-option form: D). 0.5

**Explanation.** Min-max scaling maps the training range to 0 to 1: (45 - 20) / (70 - 20) = 25 / 50 = 0.5 (SRC-267).

**Why the other options are wrong:**
- B: 0.64 is 45 / 70, which ignores the minimum.
- C: 0.25 is 25 / 100; the range is 50, not 100.
- D: 0.9 is 45 / 50, forgetting to subtract the minimum.
- E: 1.0 would be the scaled value of the maximum, 70.

**Sources:** SRC-267. **Revisit:** m04_learning_notes.md Lesson 1.11.

### 19. IT-11125 · S1.B.1.09 · application · D2 / L2 · FOUNDATION

**Question.** A training set has 950 non-default loans and 50 defaults. With class_weight="balanced", what weight does scikit-learn give the default class?

- A. 19
- B. 10
- C. 20
- D. 0.05
- E. 1

**Answer: B** (4-option form: A). 10

**Explanation.** "balanced" uses n_samples / (n_classes x class count) = 1000 / (2 x 50) = 10 (SRC-482). The non-default class gets 1000 / 1900, about 0.53.

**Why the other options are wrong:**
- A: 19 is the ratio 950 / 50; the formula divides n_samples by n_classes x count.
- C: 20 is 1000 / 50, forgetting to divide by the number of classes.
- D: 0.05 is the default class's share of the data, not its weight.
- E: A weight of 1 is the default when class_weight is not set.

**Sources:** SRC-482. **Revisit:** m04_learning_notes.md Lesson 1.14.

### 20. IT-11126 · S1.B.1.14 · application · D3 / L2 · STANDARD

**Question.** 2% of loan applications are fraudulent. A screening rule flags 90% of fraudulent applications and 10% of genuine ones. Approximately what fraction of flagged applications are fraudulent?

- A. About 2%
- B. About 50%
- C. About 16%
- D. About 90%
- E. About 10%

**Answer: C** (4-option form: C). About 16%

**Explanation.** P(fraud AND flag) = 0.02 x 0.9 = 0.018; P(genuine AND flag) = 0.98 x 0.1 = 0.098. By Bayes' theorem P(fraud | flag) = 0.018 / (0.018 + 0.098) = 0.018 / 0.116, about 0.155 (SRC-497).

**Why the other options are wrong:**
- A: 2% is the prior before any flag is seen.
- B: There is no reason for an even split; genuine flags greatly outnumber fraudulent ones.
- D: 90% is P(flag | fraud); the question asks for P(fraud | flag).
- E: 10% is the false-positive rate on genuine applications.

**Sources:** SRC-497. **Revisit:** m04_learning_notes.md Lesson 1.2.

### 21. IT-11127 · S1.B.1.01 · conceptual · D3 / L3 · STANDARD

**Question.** In a loan dataset, the "employment type" column (Salaried, Self-employed, Pensioner) has 4% missing values, and the other columns are complete. Which strategy is most reasonable as a first approach?

- A. Impute the most frequent category (fit on training data) plus an indicator
- B. Delete every column that contains any missing value, including this one
- C. Impute the column mean, because mean imputation works for any column type
- D. Replace missing values with the median of the encoded category numbers
- E. Copy the employment type of the previous row in the file into each gap

**Answer: A** (4-option form: C). Impute the most frequent category (fit on training data) plus an indicator

**Explanation.** For categorical data, SimpleImputer's most_frequent strategy applies, and add_indicator keeps the information that a value was missing (SRC-266). Fitting on the training data only avoids leakage (SRC-048).

**Why the other options are wrong:**
- B: Discarding the column loses data that may be valuable (SRC-266).
- C: A mean is undefined for text categories; mean imputation is for numeric columns.
- D: The median of arbitrary category codes has no meaning for nominal categories.
- E: Row order in a file is usually unrelated to employment type, so this fills gaps with noise.

**Sources:** SRC-048, SRC-266. **Revisit:** m04_learning_notes.md Lesson 1.8.

### 22. IT-11128 · S1.B.1.02 · application · D3 / L3 · STANDARD

**Question.** Transaction amounts have Q1 = 200 and Q3 = 600. Using the inner fences of the IQR rule, which amount is flagged as an outlier?

- A. 1,150
- B. 1,000
- C. 0
- D. 1,250
- E. 800

**Answer: D** (4-option form: D). 1,250

**Explanation.** IQR = 600 - 200 = 400. Inner fences: 200 - 1.5 x 400 = -400 and 600 + 1.5 x 400 = 1,200. Only 1,250 lies beyond a fence (SRC-489).

**Why the other options are wrong:**
- A: 1,150 is below the upper inner fence of 1,200.
- B: 1,000 is below 1,200; it would be flagged only with a 1 x IQR rule.
- C: 0 is above the lower fence of -400.
- E: 800 is inside the fences.

**Sources:** SRC-489. **Revisit:** m04_learning_notes.md Lesson 1.9.

### 23. IT-11129 · S1.B.1.06 · application · D3 / L3 · STANDARD

**Question.** A feature has training mean 120 and standard deviation 15. What standardised (z-score) value does StandardScaler give for a value of 90?

- A. 6.0
- B. -30.0
- C. 2.0
- D. -2.0
- E. -0.5

**Answer: D** (4-option form: B). -2.0

**Explanation.** StandardScaler gives zero mean and unit variance: z = (x - mean) / sd = (90 - 120) / 15 = -2.0 (SRC-267).

**Why the other options are wrong:**
- A: 6.0 is 90 / 15, forgetting to subtract the mean.
- B: -30 subtracts the mean but forgets to divide by the standard deviation.
- C: The sign shows the side of the mean; 90 is below the mean, so z is negative.
- E: -0.5 divides 15 by -30 instead of -30 by 15.

**Sources:** SRC-267. **Revisit:** m04_learning_notes.md Lesson 1.11.

### 24. IT-11130 · S1.B.1.10 · application · D3 / L3 · STANDARD

**Question.** Which workflow avoids train/test contamination when imputing and scaling a dataset?

- A. Fit separate imputers and scalers on the training set and on the test set
- B. Impute and scale all rows first, then split into training and test sets
- C. Fit the imputer on the test set and the scaler on the training set
- D. Split first, fit both on the training set, then transform both sets
- E. Fit both on the full dataset, but evaluate only on a fresh random split

**Answer: D** (4-option form: B). Split first, fit both on the training set, then transform both sets

**Explanation.** Always split before any preprocessing and never include test data when calling fit or fit_transform (SRC-048). Fitting on all rows applies a transformer to the entire dataset rather than the training portion, which leaks (SRC-232).

**Why the other options are wrong:**
- A: Fitting on the test set uses its statistics, and the two sets would be scaled differently.
- B: Preprocessing before the split lets test statistics into training (SRC-048).
- C: Fitting anything on the test set uses test information.
- E: Any split made after fitting on all rows is already contaminated.

**Sources:** SRC-048, SRC-232. **Revisit:** m04_learning_notes.md Lesson 1.15.

### 25. IT-11131 · S1.B.1.03 · scenario · D3 / L3 · STANDARD

**Question.** A customer's date of birth is stored as 12-03-1990 in the correct date format, within the allowed range, but the customer was actually born in 1985. Which data quality dimension is violated?

- A. Accuracy
- B. Timeliness
- C. Validity
- D. Completeness
- E. Uniqueness

**Answer: A** (4-option form: A). Accuracy

**Explanation.** Accuracy means the data reflects reality; the stored value is wrong even though it has the expected format, type and range, so validity is satisfied (SRC-483).

**Why the other options are wrong:**
- B: Nothing indicates the data arrived late.
- C: The value conforms to format, type and range, so it is valid (SRC-483).
- D: The value is present, so the record is complete.
- E: Uniqueness concerns duplicate records.

**Sources:** SRC-483. **Revisit:** m04_learning_notes.md Lesson 1.6.

### 26. IT-11132 · S1.B.1.05 · scenario · D3 / L3 · STANDARD

**Question.** A credit model uses "risk grade" (Low, Medium, High) and "branch city" (about 400 cities). Which encoding plan is most appropriate?

- A. Drop both features, because models cannot use categorical data
- B. Ordered codes for grade; target or frequency encoding for city
- C. Ordinal for city and one-hot for risk grade, to keep the column count low
- D. Ordinal for both, using alphabetical order for the cities
- E. One-hot for both, because one-hot encoding suits every categorical feature

**Answer: B** (4-option form: B). Ordered codes for grade; target or frequency encoding for city

**Explanation.** Risk grade has a natural order, so ordinal encoding with the explicit order fits. City is nominal with many values; OrdinalEncoder would invent an order, and one-hot would create about 400 columns; TargetEncoder is designed for nominal categories (SRC-267).

**Why the other options are wrong:**
- A: Categorical features are usable once encoded.
- C: This reverses the sensible choice: city has no order, while grade does.
- D: Alphabetical codes would impose a meaningless order on cities (SRC-267).
- E: One-hot for 400 cities creates about 400 sparse columns and ignores the grade order.

**Sources:** SRC-267. **Revisit:** m04_learning_notes.md Lesson 1.10.

### 27. IT-11133 · S1.B.1.12 · scenario · D4 / L4 · CHALLENGING

**Question.** Across 300 branches, the number of ATMs correlates strongly with the number of reported card frauds. A manager proposes removing ATMs to reduce fraud. What is the strongest objection?

- A. The covariance would be a better measure, because it shows the direction of causation
- B. Branch size may drive both counts, so this alone does not show ATMs cause fraud
- C. Spearman correlation would show that removing ATMs increases fraud instead
- D. Correlation proves causation only when the sample has more than 1,000 branches
- E. The correlation must be wrong, because ATMs and fraud cannot be related at all

**Answer: B** (4-option form: C). Branch size may drive both counts, so this alone does not show ATMs cause fraud

**Explanation.** Association does not imply causality (SRC-492). A third variable such as branch size (customers, transactions) can drive both counts; comparing rates per customer or controlling for size is needed before any causal claim.

**Why the other options are wrong:**
- A: Covariance is unscaled correlation and also carries no causal information (SRC-494).
- C: Spearman measures monotonic association; it says nothing about the effect of an intervention.
- D: No sample size turns correlation into causation (SRC-492).
- E: A real association can exist without causation; nothing makes the correlation wrong.

**Sources:** SRC-492, SRC-494. **Revisit:** m04_learning_notes.md Lesson 1.4.

### 28. IT-11134 · S1.B.1.08 · scenario · D4 / L4 · CHALLENGING

**Question.** A bank must explain each credit decision to customers in terms of their own data (income, tenure, existing EMIs). A data scientist proposes PCA to compress 60 features into 8 components. What is the main concern, and a better alternative?

- A. PCA always reduces accuracy to chance level; use no dimensionality reduction at all
- B. PCA keeps every original feature, so it adds no compression; use one-hot encoding instead
- C. PCA selects the 8 most important original features, so there is no real concern
- D. Components are hard to explain; select original features instead, e.g. with L1
- E. PCA cannot handle 60 features at once; split them into groups of 8 and run PCA on each

**Answer: D** (4-option form: B). Components are hard to explain; select original features instead, e.g. with L1

**Explanation.** PCA decomposes data into orthogonal components of maximum variance (SRC-292), which are combinations of the original features and so hard to explain. Selection keeps original named features; L1-penalised models give sparse solutions with many zero coefficients (SRC-269).

**Why the other options are wrong:**
- A: PCA does not reduce accuracy to chance; the concern is explainability.
- B: PCA builds new components, which is exactly what makes it hard to explain (SRC-292).
- C: PCA extracts new components; it does not select original features (SRC-292).
- E: Sixty features is a small input for PCA; size is not the issue.

**Sources:** SRC-269, SRC-292. **Revisit:** m04_learning_notes.md Lesson 1.13.

### 29. IT-11135 · S1.B.1.10 · scenario · D4 / L4 · CHALLENGING

**Question.** A loan-default model reaches 0.99 AUC in cross-validation but performs poorly after deployment. One feature is "number of recovery calls made", which the collections team logs after an account becomes overdue. What is the most likely cause?

- A. Feature scaling: the recovery-call counts were not standardised before training
- B. Too few cross-validation folds: using 10 folds instead of 5 would fix the gap
- C. Target leakage: the feature is only logged after the outcome is known
- D. Class imbalance alone: the default class is rare, which always inflates cross-validated AUC
- E. Underfitting: the model is too simple to capture the real patterns in the data

**Answer: C** (4-option form: A). Target leakage: the feature is only logged after the outcome is known

**Explanation.** Data leakage is using information that would not be available at prediction time, which gives overly optimistic estimates and poor production performance (SRC-048). Recovery calls happen only after default begins, so the feature nearly encodes the label.

**Why the other options are wrong:**
- A: Scaling affects some models' training, but it cannot cause this validation-production gap.
- B: The number of folds cannot fix a feature that leaks the outcome.
- D: Imbalance does not by itself produce near-perfect AUC that collapses in production.
- E: An underfit model would score poorly in validation too, not 0.99.

**Sources:** SRC-048. **Revisit:** m04_learning_notes.md Lesson 1.15.
