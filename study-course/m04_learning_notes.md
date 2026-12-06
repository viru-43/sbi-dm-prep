# Module M04: Data Preprocessing, Data Quality, Feature Preparation and Exploratory Data Analysis (learning notes)

**Course:** SBI Deputy Manager (Data Scientist) personal study course, Professional Knowledge paper
**Module:** M04. Position 4 of 21 in the canonical order and fourth module of Phase 2 in the recommended study sequence (see `course_structure.md` §5.2)
**Official scope:** Section i, subsection S1.B: bullet S1.B.1 (16 microtopics)
**Version:** module v1.0 (draft), 5 December 2026. Written to the M09 pilot standard (study-first, labelled evidence, DM depth only). Library facts are dated "as of 2026-12-05".
**Status:** DRAFT_FOR_REVIEW. The academic package v1.1.1 governs. The official SBI syllabus (SRC-001) is the final authority.

---

## How to use these notes

1. **Start at Lesson 1.1.** The statistics in this module are taught from zero: mean, median, variance, probability and distributions are all defined here before they are used. The code examples use pandas and scikit-learn, which M02 introduced (M02 comes just before this module in both orders). Where a lesson relies on an M02 idea, it names the M02 lesson and restates it in one line.
2. **Study one lesson at a time.** Each lesson is one microtopic and carries its ID, for example `S1.B.1.06`. Each lesson states what to learn, explains the idea, works an example, lists key terms and common mistakes, and ends with exam takeaways.
3. **Finish the unit.** The unit ends with a comparison table, a misconceptions checklist, banking applications, an unscored self-check and a revision summary.
4. **Only then practise.** Open `m04_practice_questions.json` and take the practice set. Check answers in `m04_answer_key.md` only after you finish the set.
5. **Log every miss** with an error tag (`CONCEPT_GAP`, `CONFUSION_BETWEEN_SIMILAR_TERMS`, `MISREAD_QUESTION`, `CALCULATION_SLIP`, `TIME_PRESSURE_GUESS`, `OVERTHINKING_CHANGED_CORRECT`, `OUT_OF_SYLLABUS_UNKNOWN`). These tags come from `revision_rules.json`.

**No calculator in the exam.** `[FACT · SRC-001]` The paper allows no calculator, so every worked number in this module uses values you can handle by hand.

### Label legend

Every block of teaching text carries one of these labels, so you can always tell what is sourced and what is the author's explanation.

| Label | Meaning |
|---|---|
| `[FACT · SRC-xxx]` | Stated in the cited source, which was actually inspected. IDs resolve in `academic-handoff/source_register.csv` or, for new sources, in `m04_source_additions.csv` until they are merged. |
| `[EXPLANATION]` | The author's teaching explanation. It is consistent with the cited sources, but the wording, analogy or simplification is the author's own. |
| `[ILLUSTRATIVE]` | An invented example: the data, names and scenarios are made up for teaching. They are not real data or claims about SBI. |
| `[DERIVED]` | A result worked out from sourced formulas. Every number and code output shown was also checked by running it (Python 3.13, pandas 3.0, scikit-learn 1.9). |
| `[VERSIONED as of 2026-12-05]` | A fact that depends on a library version. Re-check before relying on it. |
| `[DESIGN]` | A course choice, not a fact about the exam. |
| `[HYPOTHESIS]` | An untested inference about the SBI exam. |
| `[FLAG]` | The point is not fully supported by an inspected source, or the term is used differently by different authors. Treat it with caution. |

**Classification badges.** Each lesson heading shows the package classification: `EXPLICIT` (term named in the DM bullet), `IMPLIED` (a necessary part of a named term) and `SUPPORTING` (needed background, not named for DM). Basic probability (`S1.B.1.14`) and common distributions (`S1.B.1.15`) are supporting. Hypothesis testing (`S1.B.1.16`) is named only in the Manager syllabus; it appears in an optional `MANAGER_ADJACENT` box with no practice questions and does not count toward readiness.

### Exam facts that frame this module

- `[FACT · SRC-001]` The Professional Knowledge paper has 60 questions, 100 marks and 75 minutes. Section i ("Programming, Data Science & Machine Learning Fundamentals") has 15 questions and 25 marks. There is no negative marking and no calculator.
- `[FACT · external_question_analysis.csv]` In the analysed external papers, the densest cluster in this bullet is basic probability (`S1.B.1.14`): seven questions, mostly Bayes-rule posteriors and conditional probability from tables. Descriptive statistics (`S1.B.1.11`) has two (an updated mean, a variance identity) and feature scaling (`S1.B.1.06`) has one (z-score of a value). These papers are pattern evidence only; their answers are not used as keys.
- `[HYPOTHESIS H-14]` Questions will mostly be definitional items and short calculations (mean, z-score, min-max, IQR fences, Bayes) at levels L1 to L3. These notes still teach to each microtopic's ceiling (L4 for three microtopics), because the ceilings are the package rule.
- `[DESIGN]` SBI publishes no topic weightage. Nothing in these notes claims how many questions a topic will get.

---

## Module map

| Unit | Official bullet (verbatim, SRC-001) | Lessons (microtopic IDs, in teaching order) | Est. minutes (package) |
|---|---|---|---|
| 1 | S1.B.1 "Data preprocessing, data quality, feature preparation and exploratory data analysis" | S1.B.1.11, .14, .15, (.16 optional, Manager syllabus), .12, .13, .03, .04, .01, .02, .05, .06, .07, .08, .09, .10 | 185 core + 20 supporting + 6 optional |
| | **Total** | **16 microtopics**: 13 core (4 explicit, 9 implied), 2 supporting (S1.B.1.14, .15), 1 Manager-adjacent (S1.B.1.16) | **185 + 20 + 6 = 211** |

`[DESIGN]` **Why the teaching order differs from ID order.** The package numbers microtopics by topic, not by teaching order. Outlier rules need quartiles, scaling needs the mean and standard deviation, and imbalance and leakage need probability-style reasoning. So the module starts with exploratory statistics (`.11`), probability (`.14`) and distributions (`.15`), then correlation and plots (`.12`, `.13`), then data quality and cleaning (`.03`, `.04`, `.01`, `.02`), then feature preparation (`.05` to `.09`), and ends with data leakage (`.10`), which ties the preprocessing steps together. IDs and classifications are unchanged.

`[DESIGN]` Suggested schedule at 15.5 hours a week (35-minute weekday lesson block): about 7 weekday blocks for the lessons, then the practice set in a 25-minute practice block. Roughly one and a half weeks of weekday time.

---
## Unit 1. Data preprocessing, data quality, feature preparation and exploratory data analysis (S1.B.1)

**Official bullet (verbatim, SRC-001):** "Data preprocessing, data quality, feature preparation and exploratory data analysis"

### Unit learning objectives

By the end of this unit you should be able to:

1. Compute and interpret mean, median, mode, variance, standard deviation, quartiles, skewness and kurtosis.
2. Apply conditional probability, independence and Bayes' theorem to short problems.
3. Recognise the normal, uniform, exponential, binomial and Poisson distributions and their means.
4. Distinguish covariance from correlation and Pearson from Spearman, and explain why correlation is not causation.
5. Choose the right EDA plot for a question.
6. Name the six data quality dimensions and detect duplicates, invalid values and profile a dataset.
7. Choose a missing-value strategy and an outlier rule (IQR, z-score, capping).
8. Encode categorical features, scale numeric features, bin and transform skewed features.
9. Compare filter, wrapper and embedded feature selection, and feature extraction.
10. Handle class imbalance and diagnose data leakage.

### The big picture

```mermaid
flowchart LR
    A[Raw data] --> B[EDA: statistics, distributions, correlation, plots]
    B --> C[Data quality: dimensions, duplicates, validation]
    C --> D[Cleaning: missing values, outliers]
    D --> E[Feature preparation: encoding, scaling, transforms]
    E --> F[Feature selection and extraction]
    F --> G[Imbalance handling]
    G --> H[Model training]
    H -. leakage check at every step .-> B
```

`[EXPLANATION]` Read the diagram left to right. You first look at the data with summary statistics and plots (Lessons 1.1 to 1.5), check its quality (1.6 and 1.7), clean it (1.8 and 1.9), turn it into model-ready features (1.10 to 1.13) and deal with rare classes (1.14). The dotted line is Lesson 1.15: at every step, ask whether information from the test data has leaked into training.

---

### Lesson 1.1 · S1.B.1.11 · Exploratory data analysis: mean, median, mode, variance, standard deviation, percentiles/quartiles, skewness, kurtosis · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Compute the mean, median and mode, and say which is robust to outliers.
- Compute variance and standard deviation, and know the N − 1 divisor.
- Read quartiles, the interquartile range, skewness and kurtosis.

**Concept: location**

`[FACT · SRC-486]` The **mean** is the sum of the data points divided by the number of points; the **median** is the value with half the data smaller than it; the **mode** is the value that occurs most often. Extreme values in the tails distort the mean, but they do not distort the median, because the median is based on ranks. For a normal distribution the mean, median and mode are the same; for skewed distributions the mean and median differ.

**Concept: spread**

`[FACT · SRC-487]` The sample **variance** is s² = Σ(Yᵢ − Ȳ)² / (N − 1), and the **standard deviation** is its square root. The **range** is the largest value minus the smallest. The **interquartile range** (IQR) is the 75th percentile minus the 25th percentile. The IQR is a robust measure of scale, whereas the standard deviation is not. `[EXPLANATION]` A **percentile** p is the value below which p% of the data lie; the **quartiles** are the 25th (Q1), 50th (Q2, the median) and 75th (Q3) percentiles. Dividing by N gives the **population** variance; dividing by N − 1 gives the **sample** variance, used when the data are a sample from a larger population.

**Concept: shape**

`[FACT · SRC-488]` **Skewness** measures the lack of symmetry. A normal distribution has skewness 0; negative skewness means data skewed left (longer left tail), positive means skewed right (longer right tail). **Kurtosis** measures whether data are heavy-tailed or light-tailed relative to a normal distribution. The standard normal has kurtosis 3; some sources subtract 3 (**excess kurtosis**) so that the normal scores 0. `[FLAG]` Libraries differ on which definition they report; check before comparing numbers.

**How it works** `[ILLUSTRATIVE]` data, `[DERIVED]` results

Data: 2, 4, 4, 4, 5, 5, 7, 9 (eight values).

| Statistic | Working | Result |
|---|---|---|
| Mean | 40 / 8 | 5 |
| Median | average of the 4th and 5th values (4 and 5) | 4.5 |
| Mode | most frequent | 4 |
| Population variance | squared deviations 9, 1, 1, 1, 0, 0, 4, 16 sum to 32; 32 / 8 | 4 |
| Sample variance | 32 / 7 | about 4.57 |
| Population standard deviation | √4 | 2 |

**Worked example (updating a mean, L2)** `[ILLUSTRATIVE]` `[DERIVED]`

Nine loan amounts have mean 50 (thousand rupees). A tenth loan of 60 is added. New mean = (9 × 50 + 60) / 10 = 510 / 10 = 51. `[EXPLANATION]` Recover the old total from the mean first; do not average the old mean with the new value ((50 + 60) / 2 = 55 is wrong because it gives the new value the same weight as all nine old ones).

`[FACT · SRC-485]` In pandas, `df.describe()` summarises the central tendency, dispersion and shape of each column, excluding NaN; for numeric columns it reports count, mean, std, min, the 25th, 50th and 75th percentiles, and max. `[EXPLANATION]` pandas' `std` uses the sample (N − 1) divisor by default (M02 Lesson 1.6 introduced DataFrames).

**Key terms**

| Term | Meaning |
|---|---|
| Mean / median / mode | Average / middle value / most frequent value |
| Variance / standard deviation | Average squared deviation from the mean / its square root |
| Sample vs population variance | Divide by N − 1 vs by N |
| Quartiles, IQR | 25th, 50th, 75th percentiles; IQR = Q3 − Q1 |
| Skewness | Asymmetry: positive = long right tail |
| Kurtosis | Tail heaviness relative to normal (normal = 3, or 0 as excess) |

**Common mistakes**
- Reporting the mean for income-like data with a few huge values. The median is robust; the mean is pulled toward the tail.
- Mixing up the N and N − 1 divisors.
- Reading "positive skew" as "most values are large". It means a long tail of large values, with most values on the left.

**Exam takeaways**
- Outliers pull the mean, not the median. Normal: mean = median = mode.
- s² = Σ(x − x̄)² / (N − 1); sd = √variance; IQR = Q3 − Q1 (robust).
- Right (positive) skew: mean > median typically; kurtosis 3 for the normal (0 as excess).

---

### Lesson 1.2 · S1.B.1.14 · Basic probability: conditional probability, independence, Bayes theorem · `SUPPORTING` · P3 · max L2

**Learning objectives**
- Use the addition and multiplication rules and the conditional probability formula.
- Tell independent events from mutually exclusive events.
- Apply Bayes' theorem to a two-group problem.

**Concept**

`[FACT · SRC-496]` The core formulas:
- Conditional probability: P(A|B) = P(A AND B) / P(B).
- Multiplication rule: P(A AND B) = P(A|B) P(B).
- Addition rule: P(A OR B) = P(A) + P(B) − P(A AND B).
- If A and B are **independent**: P(A AND B) = P(A) P(B), P(A|B) = P(A) and P(B|A) = P(B).
- If A and B are **mutually exclusive**: P(A AND B) = 0 and P(A OR B) = P(A) + P(B).

`[FACT · SRC-495]` Two events are independent if knowing that one occurred does not affect the chance of the other; they are mutually exclusive if they cannot occur at the same time.

`[FACT · SRC-497]` **Bayes' theorem** gives the probability of A after B has been observed:
P(A|B) = P(A) P(B|A) / [P(A) P(B|A) + P(not A) P(B|not A)].
`[EXPLANATION]` The denominator is the total probability of B, adding the two ways B can happen (with A and without A). P(A) is the **prior** (before the evidence) and P(A|B) the **posterior** (after it).

**Worked example (a fraud alert, L2)** `[ILLUSTRATIVE]` `[DERIVED]`

1% of transactions are fraudulent. A rule flags 90% of fraudulent transactions and also flags 5% of genuine ones. What fraction of flagged transactions are fraudulent?

| Step | Working | Value |
|---|---|---|
| P(fraud AND flag) | 0.01 × 0.90 | 0.009 |
| P(genuine AND flag) | 0.99 × 0.05 | 0.0495 |
| P(flag) | 0.009 + 0.0495 | 0.0585 |
| P(fraud given flag) | 0.009 / 0.0585 | about 0.154 (15.4%) |

`[EXPLANATION]` Most flags are false alarms, because genuine transactions vastly outnumber fraudulent ones. Ignoring the 1% base rate and answering "90%" is the classic error. This same arithmetic reappears in Lesson 1.14 on class imbalance.

**Worked example (independence check)** `[ILLUSTRATIVE]` `[DERIVED]`

P(A) = 0.4, P(B) = 0.5 and P(A AND B) = 0.2. Since 0.4 × 0.5 = 0.2, A and B are independent. They are not mutually exclusive, because P(A AND B) is not 0. `[EXPLANATION]` Two events with non-zero probabilities cannot be both independent and mutually exclusive: if one happening rules out the other, knowing one occurred changes the other's chance to 0.

**Key terms**

| Term | Meaning |
|---|---|
| Conditional probability | Probability of A given that B occurred |
| Independent events | One does not change the other's probability |
| Mutually exclusive | Cannot both occur |
| Prior / posterior | Probability before / after the evidence |
| Base rate | How common the condition is overall |

**Common mistakes**
- Confusing P(A|B) with P(B|A) (the chance a fraud is flagged vs the chance a flag is fraud).
- Treating "mutually exclusive" as "independent".
- Forgetting the false-positive term in the Bayes denominator.

**Exam takeaways**
- P(A|B) = P(A AND B) / P(B); independent ⇔ P(A AND B) = P(A)P(B); mutually exclusive ⇔ P(A AND B) = 0.
- Bayes: posterior = prior × likelihood / (sum over both groups). Rare base rates give many false alarms.

---

### Lesson 1.3 · S1.B.1.15 · Common distributions: normal, binomial, Poisson, uniform, exponential · `SUPPORTING` · P3 · max L2

**Learning objectives**
- Match each distribution to the kind of data it models.
- State each distribution's mean (and variance where easy).

**Concept**

| Distribution | Type | Models | Mean | Spread | Source |
|---|---|---|---|---|---|
| Normal (μ, σ) | Continuous | Symmetric data around a centre | μ (= median = mode) | sd σ | `[FACT · SRC-498]` |
| Uniform (A, B) | Continuous | Equal probability over a range | (A + B) / 2 | sd (B − A) / √12 | `[FACT · SRC-499]` |
| Exponential (λ) | Continuous | Reliability, constant failure rate | 1/λ (location 0) | | `[FACT · SRC-500]` |
| Binomial (n, p) | Discrete | Number of successes in n trials, success probability p | np | sd √(np(1 − p)) | `[FACT · SRC-501]` |
| Poisson (λ) | Discrete | Number of events in a fixed time interval | λ | sd √λ | `[FACT · SRC-502]` |

`[FACT · SRC-498]` The normal distribution is described as probably the most important distribution in statistics; its location parameter μ is the mean, median and mode, and its skewness is 0. `[EXPLANATION]` Two consequences of the table worth remembering: the binomial variance is np(1 − p), and the Poisson's mean and variance are both λ. The exponential is also widely used for waiting times between events that occur at a constant rate; the inspected NIST page frames it through reliability and constant failure rates.

**Worked example** `[ILLUSTRATIVE]` `[DERIVED]`

| Situation | Distribution | Mean |
|---|---|---|
| Of 200 loan applications, each approved with probability 0.3: number approved | Binomial (200, 0.3) | 60 |
| Number of ATM complaints received per hour, average 4 | Poisson (4) | 4 (variance also 4) |
| A random time stamp between 0 and 60 minutes | Uniform (0, 60) | 30 |

**Key terms**

| Term | Meaning |
|---|---|
| Discrete / continuous | Countable values / any value in a range |
| Binomial | Successes in n independent trials |
| Poisson | Event counts per interval; mean = variance |
| Exponential | Constant-rate failures or waiting times |

**Common mistakes**
- Using the binomial for counts with no fixed number of trials (that is Poisson territory).
- Forgetting that the uniform's mean is the midpoint.

**Exam takeaways**
- Binomial mean np, variance np(1 − p). Poisson mean = variance = λ. Uniform mean (A + B)/2. Normal: mean = median = mode, skewness 0.

---

> **Optional · Manager syllabus · S1.B.1.16 · Hypothesis testing (z-test, t-test, chi-square, p-values)** · `MANAGER_ADJACENT` · P4 · recognition only (max L2)
>
> This topic is named only in the Manager syllabus of the same notification. It is **not required for DM readiness**, carries no DM practice questions, and is excluded from the readiness score. It is included only because Lessons 1.1 to 1.3 build the vocabulary it uses.
>
> `[FACT · SRC-504]` A statistical test provides a mechanism for making quantitative decisions about a process. The conjecture being tested is the **null hypothesis**; the alternative hypothesis states what is true if the null is rejected. The risk of rejecting a true null hypothesis is the **significance level** α; the risk β of failing to reject a false null is the error of the second kind.
> Recognition-level takeaway: z-tests and t-tests compare means, chi-square tests compare counts, and a small p-value is evidence against the null hypothesis at the chosen α.

---

### Lesson 1.4 · S1.B.1.12 · Correlation vs covariance; Pearson vs Spearman; correlation is not causation · `IMPLIED` · P2 · max L4

**Learning objectives**
- Explain how correlation standardises covariance.
- Choose Pearson or Spearman for a described relationship.
- Explain why correlation does not establish causation, and spot confounding in a scenario.

**Concept**

`[EXPLANATION]` **Covariance** measures how two variables move together: positive when they tend to be above (or below) their means together, negative when one is above its mean while the other is below. Its size depends on the units, so a covariance of 500 says nothing about strength by itself. `[FACT · SRC-494]` The **Pearson correlation** standardises covariance: Rᵢⱼ = Cᵢⱼ / √(Cᵢᵢ Cⱼⱼ), where C is the covariance matrix (its diagonal holds the variances). The values of R lie between −1 and 1 inclusive.

`[FACT · SRC-493]` pandas `DataFrame.corr()` computes pairwise correlation excluding missing values. Its `method` can be `'pearson'` (the standard correlation coefficient, the default), `'kendall'` or `'spearman'` (rank correlation). `[EXPLANATION]` Pearson measures **linear** association. Spearman correlates the **ranks**, so it measures any **monotonic** association (always increasing or always decreasing) and is less affected by outliers.

`[FACT · SRC-492]` A scatter plot reveals relationships or association between two variables, but **association does not imply causality**. `[EXPLANATION]` Two variables can move together because a third variable drives both (a **confounder**), by coincidence, or because the cause runs the other way.

**How it works** `[DERIVED]` (checked with pandas 3.0)

```python
import pandas as pd
df = pd.DataFrame({'x': [1, 2, 3, 4, 5], 'y': [1, 4, 9, 16, 25]})   # y = x squared
df.corr().loc['x', 'y']                     # about 0.981 (Pearson: strong but not perfectly linear)
df.corr(method='spearman').loc['x', 'y']    # 1.0     (ranks rise together perfectly)
```

**Worked example (correlation vs causation, L4)** `[ILLUSTRATIVE]`

Across branches, the number of credit cards issued correlates strongly with the number of loan defaults. A manager proposes issuing fewer cards to cut defaults. `[EXPLANATION]` Both counts grow with branch size (number of customers), a confounder. Comparing rates per customer, or controlling for branch size, is needed before drawing any causal conclusion; only a controlled change (an experiment) would test the causal claim.

**Key terms**

| Term | Meaning |
|---|---|
| Covariance | Joint variation; unit-dependent |
| Pearson r | Covariance scaled to −1…1; linear association |
| Spearman ρ | Correlation of ranks; monotonic association |
| Confounder | A third variable that drives both |

**Common mistakes**
- Comparing covariances across variables with different units.
- Reading r = 0 as "no relationship". It means no *linear* relationship; a U-shape can have r near 0.
- Treating a high correlation as proof that one variable causes the other.

**Exam takeaways**
- Correlation = covariance / (sd₁ × sd₂); range −1 to 1; unit-free.
- Pearson linear; Spearman ranks, monotonic, more robust to outliers.
- Association ≠ causation; look for confounders.

---

### Lesson 1.5 · S1.B.1.13 · EDA visualisations: histogram, box plot, scatter plot, correlation heatmap · `IMPLIED` · P2 · max L2

**Learning objectives**
- Choose the right plot for a question about one variable, two variables or many.
- Read a box plot.

**Concept**

`[FACT · SRC-491]` A **histogram** summarises the distribution of one variable: it splits the range into equal-sized bins (classes) and counts the points in each, showing the centre, spread, skewness, outliers and whether there are several modes. `[FACT · SRC-490]` A **box plot** conveys location and variation and is especially useful for comparing groups: a box runs from the lower to the upper quartile (the middle 50% of the data), a line marks the median, whiskers extend toward the extremes, and in the fenced variant points beyond the fences are drawn separately. `[FACT · SRC-492]` A **scatter plot** reveals the relationship between two variables. `[EXPLANATION]` A **correlation heatmap** colours a grid of pairwise correlations (Lesson 1.4) so strongly related features stand out; seaborn's heatmap is a common way to draw one (M02 Lesson 1.7 introduced matplotlib and seaborn).

| Question | Plot |
|---|---|
| How is one numeric variable distributed? Is it skewed? | Histogram |
| How do groups compare? Where are the outliers? | Box plot |
| Are two numeric variables related? | Scatter plot |
| Which of many features are correlated with each other? | Correlation heatmap |

**Key terms**

| Term | Meaning |
|---|---|
| Bin | One interval of a histogram |
| Box | Q1 to Q3; line at the median |
| Whiskers / fences | Lines toward the extremes / cut-offs beyond which points are flagged |
| Heatmap | Colour-coded matrix, e.g. of correlations |

**Common mistakes**
- Using a histogram to show the relationship between two variables. Use a scatter plot.
- Reading the box plot's central line as the mean. It is the median.

**Exam takeaways**
- Histogram = one variable's shape; box plot = median, quartiles, outliers, group comparison; scatter = two variables; heatmap = many correlations.

---
### Lesson 1.6 · S1.B.1.03 · Data quality dimensions: accuracy, completeness, consistency, timeliness, validity, uniqueness · `EXPLICIT` · P1 · max L3

**Learning objectives**
- Define the six data quality dimensions.
- Classify a described data problem under the right dimension.

**Concept**

`[FACT · SRC-483]` The UK Government Data Quality Hub presents six dimensions defined by DAMA UK (the Data Management Association UK):

| Dimension | Definition (quoted) |
|---|---|
| **Accuracy** | "We have accuracy when data reflects reality." |
| **Completeness** | Data is complete "when all the data required for a particular use is present and available to be used." |
| **Uniqueness** | "Uniqueness measures the number of duplicates. Data is unique if it appears only once in a data set." |
| **Consistency** | "Consistency is achieved when data values do not conflict with other values within a record or across different data sets." |
| **Timeliness** | "Timeliness indicates whether the data is available when expected and needed." |
| **Validity** | "Validity is defined as the extent to which the data conforms to the expected format, type, and range." |

`[FLAG]` Other frameworks use more or different dimensions (some add integrity, conformity or relevance). The six above are the set named in the package microtopic.

**Worked example (classifying problems, L3)** `[ILLUSTRATIVE]`

| Problem in a customer table | Dimension |
|---|---|
| A PAN field contains "ABCD" (wrong length and pattern) | Validity |
| A customer's date of birth is recorded as 1990, but the true date is 1985; the value has a valid format | Accuracy |
| 12% of rows have no mobile number, needed for OTP alerts | Completeness |
| The same customer appears twice with the same customer ID | Uniqueness |
| The core system shows a branch code that the CRM system records differently for the same account | Consistency |
| Yesterday's transactions arrive two days late for a daily fraud report | Timeliness |

`[EXPLANATION]` The accuracy-versus-validity line is the one exams test most: a value can be perfectly valid (right format, type and range) and still wrong (not matching reality).

**Key terms**: see the table above. `[EXPLANATION]` "Fit for purpose" ties them together: completeness and timeliness are judged against a particular use.

**Common mistakes**
- Calling a well-formatted wrong value a validity problem. It is an accuracy problem.
- Calling duplicates a consistency problem. Duplicates are uniqueness.

**Exam takeaways**
- Accuracy = reflects reality; completeness = required data present; consistency = no conflicts; timeliness = available when needed; validity = format/type/range; uniqueness = no duplicates.

---

### Lesson 1.7 · S1.B.1.04 · Duplicate detection, data validation rules and data profiling · `IMPLIED` · P2 · max L2

**Learning objectives**
- Detect duplicate rows with pandas and explain the `keep` and `subset` options.
- Write simple validation rules and describe what data profiling produces.

**Concept**

`[FACT · SRC-484]` pandas `DataFrame.duplicated()` returns a boolean Series marking duplicate rows: rows where the same values appear more than once across the chosen columns. `subset` restricts the comparison to certain columns (default: all columns). `keep='first'` (the default) marks every duplicate as True except its first occurrence; `keep='last'` spares the last occurrence; `keep=False` marks all copies.

**How it works** `[ILLUSTRATIVE]` data, `[DERIVED]` results (checked with pandas 3.0)

```python
dup = pd.DataFrame({'acct': [1, 1, 2, 3, 3, 3], 'amt': [5, 5, 7, 8, 9, 8]})
dup.duplicated().sum()                  # 2   row 1 repeats row 0; row 5 repeats row 3
dup.duplicated(subset=['acct']).sum()   # 3   acct 1 once more, acct 3 twice more
dup.duplicated(keep=False).sum()        # 4   all copies of the repeated rows
```

`[EXPLANATION]` A **validation rule** is a check that each value must pass, usually following the validity dimension (Lesson 1.6): type (amount is numeric), range (age between 18 and 100), format (a branch code has a fixed length and pattern), allowed values (gender in a code list) and cross-field logic (closing date not before opening date). **Data profiling** is the systematic summary of a dataset before use: row counts, data types, missing-value counts, distinct counts, minimum and maximum, frequent values and distributions. `[FACT · SRC-485]` `df.describe()` is a quick profile: count, mean, std, min, quartiles and max for numeric columns, and count, unique, top and freq for object columns.

**Key terms**

| Term | Meaning |
|---|---|
| Exact duplicate | Identical across all compared columns |
| Key-based duplicate | Same key (e.g. customer ID) in more than one row |
| Validation rule | A test each value must satisfy |
| Data profiling | Summary statistics that reveal a dataset's structure and problems |

**Common mistakes**
- Assuming `duplicated()` marks the first occurrence too. With the default, it does not.
- Removing key-based duplicates without checking whether rows differ in other columns.

**Exam takeaways**
- `duplicated(keep='first')` default; `subset=` limits columns; `keep=False` flags all copies.
- Validation rules = type, range, format, allowed values, cross-field logic. Profiling = describe the data before trusting it.

---

### Lesson 1.8 · S1.B.1.01 · Data preprocessing: missing values (deletion, mean/median/mode imputation, model-based imputation) · `EXPLICIT` · P1 · max L3

**Learning objectives**
- Compare deletion and imputation.
- Choose mean, median, mode or model-based imputation for a described column.
- Fit an imputer without leaking test data.

**Concept**

`[FACT · SRC-266]` scikit-learn estimators assume all values are numerical and meaningful, so missing values must be handled. A basic strategy is to **discard** rows or columns containing missing values, but this loses data that may be valuable; a better strategy is often to **impute** them, inferring values from the known data. **Univariate** imputation fills a feature using only that feature's non-missing values (`SimpleImputer`, with strategies mean, median, most frequent or a constant; most frequent and constant also work for strings and categories). **Multivariate** imputation uses the other features: `IterativeImputer` models each feature with missing values as a function of the other features in a round-robin fashion (it is still experimental and must be enabled with a special import), and `KNNImputer` fills a value from the n nearest neighbours that have it. `[FACT · SRC-266]` `MissingIndicator`, or `add_indicator=True` on an imputer, adds binary columns recording which values were missing, which can itself be informative. `[FACT · SRC-225]` In pandas, `dropna()` drops rows with missing values and `fillna()` fills them (M02 Lesson 1.6).

**How it works** `[ILLUSTRATIVE]` data, `[DERIVED]` results

Monthly balances (thousand rupees): 10, 12, missing, 14, 100.

| Strategy | Fill value | Comment |
|---|---|---|
| Mean | (10 + 12 + 14 + 100) / 4 = 34 | Pulled up by the outlier 100 |
| Median | middle of 10, 12, 14, 100 = (12 + 14) / 2 = 13 | Robust to the outlier (Lesson 1.1) |
| Mode | none repeats here | Use for categorical columns |
| Deletion | drop the row | Loses the row's other fields |

`[EXPLANATION]` Choosing: mean for roughly symmetric numeric data; median for skewed data or data with outliers; mode (most frequent) for categories; model-based (iterative or KNN) when other columns predict the missing one well. If values are missing for a reason (for example, high earners skipping the income field), any simple fill can bias results; adding a missing indicator keeps that signal.

`[FACT · SRC-048]` To avoid leakage, split the data first and fit the imputer on the training data only; never include test data when calling `fit` or `fit_transform`. Lesson 1.15 develops this.

**Key terms**

| Term | Meaning |
|---|---|
| Listwise deletion | Drop rows with any missing value |
| Univariate imputation | Fill from the same column (mean, median, mode, constant) |
| Multivariate / model-based imputation | Predict the missing value from other columns |
| Missing indicator | Binary flag recording that a value was missing |

**Common mistakes**
- Mean-imputing a skewed column with outliers. The median is safer.
- Computing the fill value on the whole dataset before splitting.
- Deleting rows when many columns have scattered gaps; you can lose most of the data.

**Exam takeaways**
- Deletion loses data; imputation infers it. Mean (symmetric), median (skewed/outliers), mode (categorical), iterative/KNN (multivariate).
- Fit imputers on training data only.

---

### Lesson 1.9 · S1.B.1.02 · Outlier detection and treatment (IQR rule, z-score, capping) · `IMPLIED` · P2 · max L3

**Learning objectives**
- Apply the IQR fences and the z-score rule.
- Choose a treatment: keep, remove, cap or transform.

**Concept**

`[FACT · SRC-489]` An **outlier** is an observation that lies an abnormal distance from other values in a sample. With IQ = Q3 − Q1, the **inner fences** are Q1 − 1.5 × IQ and Q3 + 1.5 × IQ, and the **outer fences** are Q1 − 3 × IQ and Q3 + 3 × IQ. A point beyond an inner fence is a **mild** outlier; beyond an outer fence, an **extreme** outlier.

`[EXPLANATION]` The **z-score** of a value is z = (x − mean) / sd: how many standard deviations it lies from the mean. `[FLAG]` A common rule of thumb flags |z| > 3 as an outlier; the threshold is a convention, not a fixed standard, and the mean and sd are themselves pulled by outliers, so the IQR rule is more robust (Lesson 1.1). **Capping** (also called clipping or winsorising) replaces values beyond a limit with the limit itself. `[FACT · SRC-503]` Google's crash course recommends clipping when a feature contains extreme outliers.

**How it works** `[ILLUSTRATIVE]` data, `[DERIVED]` results

Data: 2, 4, 4, 5, 6, 7, 8, 30. Using pandas' default quartile method, Q1 = 4 and Q3 = 7.25, so IQ = 3.25.

| Quantity | Working | Value |
|---|---|---|
| Lower inner fence | 4 − 1.5 × 3.25 | −0.875 |
| Upper inner fence | 7.25 + 1.5 × 3.25 | 12.125 |
| Upper outer fence | 7.25 + 3 × 3.25 | 17 |
| Verdict for 30 | above 17 | extreme outlier |
| Capped value at the inner fence | | 12.125 |

`[FLAG]` Different tools compute quartiles slightly differently (interpolation rules), so Q1 and Q3 can differ a little between textbooks and software. Exam questions usually give Q1 and Q3 directly.

**Worked example (treatment, L3)** `[ILLUSTRATIVE]`

| Situation | Treatment |
|---|---|
| An age of 250 (impossible) | Treat as an error: correct or set to missing |
| One genuine 50-crore deposit among retail deposits | Keep it (real), but consider a robust scaler or a log transform |
| Fraud detection where extreme amounts are the signal | Keep; outliers may be exactly what you are looking for |
| A linear model distorted by a few extreme incomes | Cap at a percentile or fence, or log-transform (Lesson 1.12) |

**Key terms**

| Term | Meaning |
|---|---|
| IQR fences | Q1 − 1.5·IQR, Q3 + 1.5·IQR (inner); 3·IQR (outer) |
| z-score | (x − mean) / sd |
| Capping / clipping | Replace extreme values with a boundary value |

**Common mistakes**
- Deleting every outlier automatically. Some are errors; some are the most important rows.
- Using the z-score rule on heavily skewed data, where the mean and sd are distorted.

**Exam takeaways**
- Inner fences 1.5 × IQR beyond the quartiles (mild); outer 3 × IQR (extreme).
- z = (x − μ)/σ; |z| > 3 is a convention. Cap, transform, or keep with reason.

---
### Lesson 1.10 · S1.B.1.05 · Feature preparation: encoding (one-hot, label, ordinal, target/frequency encoding) · `EXPLICIT` · P1 · max L3

**Learning objectives**
- Choose an encoding for nominal and ordinal categories.
- Predict the number of columns one-hot encoding creates.
- Explain the leakage risk in target encoding.

**Concept**

`[FACT · SRC-267]` Models need numbers, so categorical features must be encoded. `OneHotEncoder` turns a feature with n categories into n binary features, with exactly one of them equal to 1. `OrdinalEncoder` turns each category into one integer column (0 to n − 1); a model would then treat the categories as ordered, which is often not wanted for arbitrary categories. `TargetEncoder` encodes unordered (nominal) categories by the mean of the target for each category; its `fit_transform` uses an internal **cross-fitting** scheme to prevent target information from leaking into the training representation.

`[EXPLANATION]` **Label encoding** usually means mapping categories to integers in the same way; in scikit-learn, `LabelEncoder` is meant for the target y, while `OrdinalEncoder` is for features. **Frequency (count) encoding** replaces each category with how often it occurs. Choosing:

| Feature | Example | Good encoding |
|---|---|---|
| Nominal, few categories | Segment: Retail, SME, Corporate, Agri | One-hot |
| Ordinal (natural order) | Risk grade: Low < Medium < High | Ordinal with the order given explicitly |
| Nominal, very many categories | Merchant ID (thousands) | Target or frequency encoding |

**How it works** `[DERIVED]` (checked with scikit-learn 1.9)

```python
from sklearn.preprocessing import OneHotEncoder, OrdinalEncoder
oh = OneHotEncoder().fit([['Retail'], ['SME'], ['Corporate'], ['Agri']])
oh.categories_                       # ['Agri', 'Corporate', 'Retail', 'SME']  (sorted)
oh.transform([['SME']]).toarray()    # [[0. 0. 0. 1.]]   4 columns, one 1
OrdinalEncoder(categories=[['Low', 'Medium', 'High']]).fit_transform([['High'], ['Low']])
                                     # [[2.], [0.]]      order taken from the list given
```

**Key terms**

| Term | Meaning |
|---|---|
| Nominal / ordinal | No natural order / natural order |
| One-hot | One binary column per category |
| Ordinal / label encoding | One integer per category |
| Target encoding | Category → mean target (needs leakage protection) |
| Frequency encoding | Category → its count or share |

**Common mistakes**
- Ordinal-encoding nominal categories, which invents an order (Agri < Corporate < …).
- One-hot encoding a feature with thousands of values, creating thousands of sparse columns.
- Computing target means on all data, including the test rows.

**Exam takeaways**
- n categories → n one-hot columns. Ordinal for ordered categories only.
- Target encoding uses the target mean; cross-fitting prevents leakage.

---

### Lesson 1.11 · S1.B.1.06 · Feature scaling: standardisation (z-score), min-max normalisation, robust scaling; which models need scaling · `IMPLIED` · P2 · max L3

**Learning objectives**
- Compute a standardised value and a min-max value by hand.
- Choose standard, min-max or robust scaling.
- Say which models need scaling and which do not.

**Concept**

`[FACT · SRC-267]` Standardisation is a common requirement for many estimators, which can behave badly if features are not roughly centred with similar variance; for example, the RBF kernel of support vector machines and the l1 and l2 regularisers of linear models assume features are centred around zero with variance of the same order. `StandardScaler` gives each feature zero mean and unit variance: z = (x − mean) / sd. `MinMaxScaler` scales features into a range, usually 0 to 1: x′ = (x − min) / (max − min). `[FACT · SRC-268]` `RobustScaler` removes the **median** and scales by the **interquartile range**, so it is robust to outliers. `[FACT · SRC-267]` If the data contain many outliers, scaling with the mean and variance is unlikely to work well, and `RobustScaler` is the drop-in alternative.

`[FACT · SRC-288]` Decision trees require little data preparation; other techniques often require data normalisation. `[EXPLANATION]` So: distance- and gradient-based models (k-nearest neighbours, k-means, SVMs, linear and logistic regression with regularisation, neural networks, PCA) are sensitive to feature scales; tree-based models (decision trees, random forests, gradient-boosted trees) split on thresholds one feature at a time and are largely unaffected.

`[FACT · SRC-503]` Google's crash course suggests linear (min-max) scaling when a feature is spread roughly uniformly across its range, and z-score scaling when it is roughly normally distributed.

**How it works** `[ILLUSTRATIVE]` `[DERIVED]`

| Method | Data | Working | Result |
|---|---|---|---|
| z-score | x = 85, mean 70, sd 5 | (85 − 70) / 5 | 3.0 |
| Min-max | x = 30, min 10, max 60 | (30 − 10) / (60 − 10) | 0.4 |
| Robust | x = 12, median 5.5, IQR 3.25 | (12 − 5.5) / 3.25 | 2.0 |

`[FACT · SRC-048]` As with imputation, fit the scaler on training data only and apply it to test data (M02 Lesson 1.8 showed `fit` versus `transform`).

**Key terms**

| Term | Meaning |
|---|---|
| Standardisation | (x − mean) / sd → mean 0, sd 1 |
| Min-max normalisation | (x − min) / (max − min) → 0 to 1 |
| Robust scaling | (x − median) / IQR |
| Scale-sensitive model | Uses distances or gradients across features |

**Common mistakes**
- Thinking standardisation makes data normally distributed. It shifts and rescales; the shape is unchanged.
- Using min-max with extreme outliers: most values get squeezed near 0.
- Scaling inputs for a random forest and expecting better accuracy.

**Exam takeaways**
- z = (x − μ)/σ; min-max = (x − min)/(max − min); robust = (x − median)/IQR.
- Needs scaling: KNN, k-means, SVM, regularised linear models, neural nets, PCA. Little need: trees and tree ensembles.

---

### Lesson 1.12 · S1.B.1.07 · Discretisation/binning and log/power transforms for skewed data · `IMPLIED` · P2 · max L2

**Learning objectives**
- Compare uniform, quantile and k-means binning.
- Explain when a log or power transform helps, and the Box-Cox restriction.

**Concept**

`[FACT · SRC-267]` `KBinsDiscretizer` converts a continuous feature into bins. The `'uniform'` strategy uses constant-width bins; `'quantile'` uses quantiles so each bin has about the same number of points; `'kmeans'` defines bins by k-means clustering on each feature. `PowerTransformer` offers two power transforms, **Yeo-Johnson** and **Box-Cox**, which make data more Gaussian-like; **Box-Cox can only be applied to strictly positive data**. `[FACT · SRC-503]` Log scaling is helpful when data follow a power-law distribution (many small values, a few very large ones).

**How it works** `[DERIVED]`

```text
log10 of 10, 100, 1000, 100000  ->  1, 2, 3, 5
```

`[EXPLANATION]` A log transform turns multiplicative gaps into additive ones: values spread over four orders of magnitude become 1 to 5, pulling in the long right tail of skewed data such as incomes or transaction amounts. log(0) is undefined, so log(1 + x) is used when zeros occur. Binning trades detail for robustness and can capture non-linear effects (for example, age bands), but it throws information away.

**Key terms**

| Term | Meaning |
|---|---|
| Uniform bins | Equal width |
| Quantile bins | Equal counts |
| Log transform | Compresses large values; reduces right skew |
| Box-Cox / Yeo-Johnson | Power transforms; Box-Cox needs x > 0 |

**Common mistakes**
- Applying Box-Cox or a plain log to data containing zeros or negatives.
- Using equal-width bins on very skewed data: most points land in one bin. Quantile bins avoid that.

**Exam takeaways**
- uniform = equal width; quantile = equal frequency; kmeans = clustered.
- Log for right-skewed, power-law data; Box-Cox needs strictly positive data, Yeo-Johnson does not.

---

### Lesson 1.13 · S1.B.1.08 · Feature selection (filter, wrapper, embedded) and feature extraction · `IMPLIED` · P2 · max L4

**Learning objectives**
- Classify a selection method as filter, wrapper or embedded.
- Distinguish feature selection from feature extraction.
- Choose and justify a method for a described situation.

**Concept**

`[FACT · SRC-269]` scikit-learn's feature selection tools:
- `VarianceThreshold` removes features whose variance is below a threshold (by default, zero-variance features that have the same value in every sample).
- **Univariate selection** (`SelectKBest`) keeps the k highest-scoring features under a statistical test: `chi2`, `f_classif` or `mutual_info_classif` for classification. F-tests measure linear dependency; mutual information can capture any dependency but needs more samples; chi-square applies only to non-negative features such as frequencies.
- **Recursive feature elimination** (RFE) uses an external estimator that assigns weights to features and recursively considers smaller and smaller sets; RFECV chooses the number of features by cross-validation.
- `SelectFromModel` keeps features that a fitted model rates as important: L1-penalised linear models give sparse solutions with many coefficients exactly zero, and tree-based models provide impurity-based importances.
- **Sequential feature selection** greedily adds features (forward) or removes them (backward).
- Feature selection is usually a preprocessing step, and the recommended way to combine it with a model is a Pipeline.

`[EXPLANATION]` The three families:

| Family | How it works | Examples | Trade-off |
|---|---|---|---|
| Filter | Scores each feature with a statistic, independent of any model | Variance threshold, chi-square, F-test, mutual information, correlation | Fast; ignores feature interactions |
| Wrapper | Searches feature subsets by training a model on each | RFE, forward/backward sequential selection | Model-aware; slow; can overfit |
| Embedded | Selection happens during model training | L1 (Lasso) penalties, tree importances via `SelectFromModel` | Efficient; tied to that model type |

`[FACT · SRC-292]` **Feature extraction** builds new features from the old ones instead of choosing a subset. Principal component analysis (PCA) decomposes a dataset into successive orthogonal components that explain the maximum amount of variance; in scikit-learn it is a transformer that learns components in `fit` and projects new data onto them. `[EXPLANATION]` Selection keeps original, interpretable columns; extraction (PCA) produces combinations that are harder to explain, which matters for credit decisions that must be justified.

**Worked example (choosing, L4)** `[ILLUSTRATIVE]`

| Situation | Choice | Why |
|---|---|---|
| 5,000 raw features, quick first cut needed | Filter (variance threshold, then univariate scores) | Cheap; removes obvious noise |
| 40 features, a logistic model, and time to search | Wrapper (RFE with cross-validation) | Accounts for how features work together in that model |
| Credit model that must remain explainable to customers | Selection (not PCA), e.g. L1-penalised logistic regression | Keeps original named features |
| Many correlated sensor-like features, explanation not needed | Extraction (PCA) | Compresses correlated features into a few components |

`[FACT · SRC-048]` Selecting features using all the data before splitting leaks test information: the scikit-learn pitfalls guide shows a dataset of pure noise scoring 0.76 accuracy when selection saw all rows, against the expected 0.5 when selection was fitted on the training split only.

**Key terms**

| Term | Meaning |
|---|---|
| Filter | Model-free statistical scoring |
| Wrapper | Subset search by repeated model training |
| Embedded | Selection inside training (L1, tree importances) |
| Feature extraction | New features from combinations (PCA) |

**Common mistakes**
- Calling PCA a feature selection method. It creates new features.
- Calling RFE a filter. It trains a model repeatedly, so it is a wrapper.
- Running selection on the full dataset before cross-validation.

**Exam takeaways**
- Filter = statistic only; wrapper = model-in-the-loop subset search (RFE, sequential); embedded = during training (Lasso, tree importances).
- Extraction (PCA) builds new orthogonal components; selection keeps original columns.

---

### Lesson 1.14 · S1.B.1.09 · Class imbalance handling: under/over-sampling, SMOTE, class weights · `IMPLIED` · P2 · max L2

**Learning objectives**
- Describe random under-sampling, random over-sampling and SMOTE.
- Compute balanced class weights and explain where resampling must happen.

**Concept**

`[FACT · SRC-481]` Random under-sampling balances data by randomly selecting a subset of the targeted (usually majority) classes. `[FACT · SRC-480]` Random over-sampling duplicates some original minority-class samples. **SMOTE** generates new synthetic samples by interpolating between a minority sample and one of its nearest neighbours; **ADASYN** also interpolates but focuses on samples that a k-nearest-neighbour classifier gets wrong. `[FACT · SRC-482]` Many scikit-learn models accept `class_weight`; `'balanced'` sets weights inversely proportional to class frequencies as n_samples / (n_classes × count of each class), so errors on the rare class cost more.

**How it works** `[ILLUSTRATIVE]` `[DERIVED]`

1,000 loans: 900 repaid (class 0), 100 defaulted (class 1).

| Class | Balanced weight | Working |
|---|---|---|
| 0 (repaid) | about 0.56 | 1000 / (2 × 900) |
| 1 (default) | 5.0 | 1000 / (2 × 100) |

`[EXPLANATION]` Trade-offs: under-sampling throws away majority data; random over-sampling repeats rows, risking overfitting to them; SMOTE creates new points, but they may not be realistic. Class weights change the training loss without changing the data. On imbalanced data, accuracy is misleading: predicting "repaid" for everyone scores 90% here while catching no defaults (evaluation metrics are taught in the machine-learning modules). `[EXPLANATION]` Resample only the training data, never the test set, and inside each cross-validation fold; resampling before the split lets synthetic copies of test-like points into training (Lesson 1.15). `[FACT · SRC-230]` `train_test_split(..., stratify=y)` keeps the class proportions the same in both splits (M02 Lesson 1.8).

**Key terms**

| Term | Meaning |
|---|---|
| Under-sampling | Drop majority-class rows |
| Over-sampling | Duplicate minority-class rows |
| SMOTE | Synthetic minority rows by interpolating between neighbours |
| Class weights | Heavier loss for rare-class errors |

**Common mistakes**
- Applying SMOTE before splitting into train and test.
- Judging an imbalanced model by accuracy alone.
- Thinking SMOTE duplicates rows. It interpolates new ones.

**Exam takeaways**
- Under-sample (lose data) vs over-sample (duplicate) vs SMOTE (interpolate) vs class weights (reweight loss).
- 'balanced' weight = n_samples / (n_classes × class count). Resample training data only.

---

### Lesson 1.15 · S1.B.1.10 · Data leakage and train/test contamination · `IMPLIED` · P2 · max L4

**Learning objectives**
- Define data leakage and its effect on reported performance.
- Diagnose leakage in a described pipeline: preprocessing, target leakage, duplicates and time.
- Prescribe the fix.

**Concept**

`[FACT · SRC-048]` Data leakage occurs when information that would not be available at prediction time is used when building the model. It produces overly optimistic performance estimates (for example, from cross-validation) and poorer performance on genuinely new data in production. The guide's two tips: always split the data into training and test subsets first, particularly before any preprocessing; and never include test data when calling `fit` or `fit_transform`. A scikit-learn Pipeline is a great way to prevent leakage because it applies each method to the correct data subset, including inside cross-validation and hyperparameter tuning. `[FACT · SRC-232]` The scikit-learn glossary gives a typical case: applying a transformer to the entire dataset rather than to each training portion of a cross-validation split.

`[EXPLANATION]` The common forms:

| Form | Example | Fix |
|---|---|---|
| Preprocessing contamination | Imputer, scaler, encoder or feature selector fitted on all rows | Split first; fit on training data; use a Pipeline |
| Target leakage | A feature recorded after the outcome, such as "number of collection calls" when predicting default | Keep only features available at prediction time |
| Duplicate contamination | The same customer's rows appear in both train and test | De-duplicate first; split by customer (group) |
| Temporal leakage | Random split of time-ordered data lets the model "see the future" | Train on earlier periods, test on later ones |
| Resampling contamination | SMOTE before splitting | Resample inside training folds only |

**Worked example (diagnosis, L4)** `[ILLUSTRATIVE]`

A churn model scores 0.99 AUC in validation but fails after deployment. Its features include "account closure request date". `[EXPLANATION]` That field exists only after a customer has decided to leave, so it is target leakage: unavailable at prediction time and almost a copy of the label. A near-perfect validation score on a hard business problem is itself a warning sign. Remove the feature, rebuild with only information available at decision time, and evaluate on a later time period.

**Key terms**

| Term | Meaning |
|---|---|
| Data leakage | Information unavailable at prediction time used in training |
| Train/test contamination | Test information influencing training (fitting on all rows, duplicates) |
| Target leakage | Features that encode the outcome |
| Temporal split | Train on the past, test on the future |

**Common mistakes**
- Thinking leakage only means "test rows in training". Fitting preprocessing on all data, future information and duplicates leak too.
- Trusting a suspiciously high score.

**Exam takeaways**
- Leakage → optimistic validation, poor production. Split first; fit on training data only; Pipeline inside cross-validation.
- Watch for target leakage (post-outcome features), duplicates across splits and random splits of time series.

---

### Unit 1 comparisons

| Pair | Difference |
|---|---|
| Mean vs median | Pulled by outliers vs robust |
| Sample vs population variance | Divide by N − 1 vs N |
| Standard deviation vs IQR | Not robust vs robust spread |
| Independent vs mutually exclusive | P(A∩B) = P(A)P(B) vs P(A∩B) = 0 |
| P(A\|B) vs P(B\|A) | Different questions; Bayes converts one to the other |
| Binomial vs Poisson | Successes in n trials vs counts per interval |
| Covariance vs correlation | Unit-dependent vs scaled to −1…1 |
| Pearson vs Spearman | Linear vs monotonic (ranks) |
| Histogram vs box plot | One variable's shape vs quartiles, outliers, group comparison |
| Accuracy vs validity | Reflects reality vs right format/type/range |
| Deletion vs imputation | Lose rows vs infer values |
| IQR rule vs z-score rule | Quartile fences (robust) vs sd distance (not robust) |
| One-hot vs ordinal encoding | One column per category vs one integer column (implies order) |
| Standard vs min-max vs robust scaling | Mean/sd vs min/max vs median/IQR |
| Uniform vs quantile bins | Equal width vs equal counts |
| Filter vs wrapper vs embedded | Statistic vs model-in-loop search vs during training |
| Selection vs extraction | Keep columns vs build new ones (PCA) |
| Over-sampling vs SMOTE | Duplicate vs interpolate |

### Unit 1 misconceptions checklist

- [ ] "The mean is always the best average." No: use the median with outliers or skew.
- [ ] "Positive skew means most values are high." No: a long right tail.
- [ ] "A 90%-accurate test means a flag is 90% likely to be right." No: base rates matter (Bayes).
- [ ] "Independent means mutually exclusive." No.
- [ ] "Correlation 0 means no relationship." No: no linear relationship.
- [ ] "High correlation proves causation." No.
- [ ] "A valid value is an accurate value." No.
- [ ] "Fill missing values before splitting." No: leakage.
- [ ] "Delete all outliers." No: some are errors, some are signal.
- [ ] "Ordinal-encode any category." No: only ordered ones.
- [ ] "Standardising makes data normal." No: it only shifts and rescales.
- [ ] "Trees need scaled features." No.
- [ ] "PCA selects features." No: it extracts new ones.
- [ ] "SMOTE before splitting is fine." No.

### Banking applications `[ILLUSTRATIVE]`

- **Income fields:** median-impute missing incomes (skewed) and add a missing indicator; log-transform incomes before a linear model.
- **Customer master data:** profile for duplicate customer IDs (uniqueness), invalid PAN formats (validity) and stale addresses (timeliness, accuracy).
- **Fraud monitoring:** fraud is rare, so use class weights or resampling on training data, judge models by more than accuracy, and remember the Bayes arithmetic when estimating how many alerts are true.
- **Transaction amounts:** extreme but genuine amounts are kept; robust scaling or capping limits their pull on scale-sensitive models.
- **Credit scoring:** prefer interpretable feature selection over PCA; exclude any field recorded after the loan decision (target leakage); evaluate on a later time period.
- **Branch analytics:** compare branches with box plots; check correlations with a heatmap, and control for branch size before claiming causes.

### Unit 1 self-check (for your own understanding, not scored)

1. Data 3, 5, 7, 9, 100: which average better represents a typical value? *(The median, 7.)*
2. P(A) = 0.3, P(B) = 0.5, P(A AND B) = 0.15. Independent? *(Yes: 0.3 × 0.5 = 0.15.)*
3. Q1 = 20, Q3 = 40. Upper inner fence? *(40 + 1.5 × 20 = 70.)*
4. Min 0, max 200, x = 50. Min-max value? *(0.25.)*
5. A feature has 6 categories. How many one-hot columns? *(6.)*
6. Is a Lasso-based selection filter, wrapper or embedded? *(Embedded.)*

### Unit 1 revision summary

- **EDA statistics:** mean (outlier-sensitive), median (robust), mode; s² with N − 1; sd = √variance; IQR = Q3 − Q1; skewness sign = tail side; kurtosis 3 (normal).
- **Probability:** P(A|B) = P(A∩B)/P(B); independence vs mutual exclusivity; Bayes with base rates.
- **Distributions:** normal (μ = median = mode), uniform ((A+B)/2), exponential (reliability), binomial (np), Poisson (mean = variance = λ).
- **Correlation:** covariance scaled → Pearson (linear); Spearman (ranks); association ≠ causation.
- **Plots:** histogram, box plot, scatter, heatmap.
- **Quality:** accuracy, completeness, consistency, timeliness, validity, uniqueness; `duplicated()`; validation rules; profiling.
- **Cleaning:** deletion vs mean/median/mode/model-based imputation; IQR fences (1.5 and 3), z-score, capping.
- **Features:** one-hot / ordinal / target / frequency encoding; standard / min-max / robust scaling (trees don't need it); binning; log and power transforms.
- **Selection:** filter, wrapper, embedded; extraction (PCA).
- **Imbalance:** under-, over-sampling, SMOTE, class weights; training data only.
- **Leakage:** split first, fit on training only, Pipelines; target, duplicate and temporal leakage.

---

## Module M04 final revision sheet (one page)

| Topic | Remember |
|---|---|
| Location | Mean = sum/n (outlier-sensitive); median robust; mode most frequent |
| Spread | s² = Σ(x − x̄)²/(N − 1); sd = √s²; IQR = Q3 − Q1 (robust) |
| Shape | Skew + = long right tail; kurtosis normal = 3 (excess 0) |
| Updating a mean | New mean = (old n × old mean + new value)/(n + 1) |
| Probability | P(A\|B) = P(A∩B)/P(B); addition rule subtracts P(A∩B) |
| Independence | P(A∩B) = P(A)P(B); mutually exclusive: P(A∩B) = 0 |
| Bayes | P(A\|B) = P(A)P(B\|A) / [P(A)P(B\|A) + P(Aᶜ)P(B\|Aᶜ)] |
| Distributions | Binomial np, np(1−p); Poisson λ, λ; uniform (A+B)/2; normal mean = median = mode |
| Correlation | Cov/(sd·sd), −1 to 1; Pearson linear; Spearman ranks; ≠ causation |
| Plots | Histogram (shape), box plot (quartiles, outliers), scatter (pairs), heatmap (correlations) |
| Quality | Accuracy, completeness, consistency, timeliness, validity, uniqueness |
| Duplicates | `duplicated()` keep='first' default; `subset=`; keep=False marks all |
| Missing | Delete vs impute: mean, median (skew), mode (categorical), iterative/KNN |
| Outliers | Fences Q1 − 1.5·IQR, Q3 + 1.5·IQR (mild), 3·IQR (extreme); z = (x − μ)/σ |
| Encoding | One-hot (n columns), ordinal (ordered only), target (cross-fitted), frequency |
| Scaling | z-score; min-max (x − min)/(max − min); robust (median, IQR); trees need none |
| Transforms | Bins uniform/quantile/kmeans; log for power-law; Box-Cox needs x > 0 |
| Selection | Filter (statistic), wrapper (RFE, sequential), embedded (L1, tree importance) |
| Extraction | PCA: orthogonal components of maximum variance |
| Imbalance | Under, over, SMOTE (interpolate), class_weight='balanced' = n/(k·count) |
| Leakage | Split first; fit on train only; Pipeline; no post-outcome features; time splits |

## Sources cited in this module

All IDs resolve in `academic-handoff/source_register.csv` (SRC-001, SRC-048, SRC-225, SRC-230, SRC-232, SRC-288, SRC-292) or, for the new sources SRC-266 to SRC-269 and SRC-480 to SRC-504, in `m04_source_additions.csv` until they are merged into the register. See `m04_content_manifest.json` → `sources` for what each supports and how it was accessed.

*End of module M04 notes.*
