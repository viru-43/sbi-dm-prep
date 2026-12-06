# Module M02: answer key and explanations

**Status:** Reviewed 2026-12-05 (Claude (delegated review for Virendra)): 24 items APPROVED, 0 RETIRED (none), 0 kept DRAFT_FOR_REVIEW. All items stay inactive (active=false). Do not open this file until you have answered the whole set.

**Version:** m02 v1 (5 Dec 2026).

**How to read it.** Each entry gives the keyed answer for the 5-option form and for the 4-option form (`options_4` in the question file), the explanation with source IDs, why each wrong option is wrong, and the lesson to revisit. Source IDs resolve in the source register.

**After checking:** tag each miss with one error tag (CONCEPT_GAP, CONFUSION_BETWEEN_SIMILAR_TERMS, MISREAD_QUESTION, CALCULATION_SLIP, TIME_PRESSURE_GUESS, OVERTHINKING_CHANGED_CORRECT, OUT_OF_SYLLABUS_UNKNOWN) and re-read the named lesson before re-trying.

## PS-M02-U1: Unit 1: Python fundamentals and commonly used libraries for data handling and AI/ML

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-11063 | S1.A.3.04 | E | A | D1 / L1 |
| 2 | IT-11064 | S1.A.3.05 | B | C | D1 / L1 |
| 3 | IT-11065 | S1.A.3.07 | B | C | D1 / L1 |
| 4 | IT-11066 | S1.A.3.11 | C | C | D1 / L1 |
| 5 | IT-11067 | S1.A.3.01 | D | B | D1 / L2 |
| 6 | IT-11068 | S1.A.3.03 | A | C | D1 / L2 |
| 7 | IT-11069 | S1.A.3.02 | C | D | D2 / L2 |
| 8 | IT-11070 | S1.A.3.03 | D | D | D2 / L2 |
| 9 | IT-11071 | S1.A.3.06 | A | A | D2 / L2 |
| 10 | IT-11072 | S1.A.3.08 | D | B | D2 / L2 |
| 11 | IT-11073 | S1.A.3.09 | C | B | D2 / L2 |
| 12 | IT-11074 | S1.A.3.10 | C | D | D2 / L2 |
| 13 | IT-11075 | S1.A.3.11 | B | D | D2 / L2 |
| 14 | IT-11076 | S1.A.3.01 | D | A | D2 / L2 |
| 15 | IT-11077 | S1.A.3.04 | A | B | D2 / L2 |
| 16 | IT-11078 | S1.A.3.05 | A | A | D2 / L2 |
| 17 | IT-11079 | S1.A.3.08 | E | B | D2 / L3 |
| 18 | IT-11080 | S1.A.3.01 | E | A | D3 / L3 |
| 19 | IT-11081 | S1.A.3.02 | B | D | D3 / L3 |
| 20 | IT-11082 | S1.A.3.05 | C | D | D3 / L3 |
| 21 | IT-11083 | S1.A.3.06 | A | A | D3 / L3 |
| 22 | IT-11084 | S1.A.3.06 | E | C | D3 / L3 |
| 23 | IT-11085 | S1.A.3.02 | B | C | D4 / L4 |
| 24 | IT-11086 | S1.A.3.08 | D | B | D4 / L4 |

### 1. IT-11063 · S1.A.3.04 · conceptual · D1 / L1 · FOUNDATION

**Question.** What does the command pip freeze > requirements.txt do inside an activated virtual environment?

- A. Converts the virtual environment into a standalone executable file
- B. Locks the environment so no further packages can ever be installed
- C. Installs every package that is listed in the requirements.txt file
- D. Deletes all packages from the environment that are not listed in the file
- E. Writes the installed packages and their versions to requirements.txt

**Answer: E** (4-option form: A). Writes the installed packages and their versions to requirements.txt

**Explanation.** pip freeze lists the installed packages with versions; redirecting it into requirements.txt records them, and pip install -r requirements.txt installs the same set elsewhere (SRC-220).

**Why the other options are wrong:**
- A: pip does not build executables.
- B: freeze only prints a list; it does not lock anything.
- C: Installing from the file is pip install -r requirements.txt.
- D: freeze removes nothing.

**Sources:** SRC-220. **Revisit:** m02_learning_notes.md Lesson 1.4.

### 2. IT-11064 · S1.A.3.05 · conceptual · D1 / L1 · FOUNDATION

**Question.** Which property distinguishes a NumPy ndarray from a Python list?

- A. Its size can only ever be one-dimensional
- B. All its elements share one data type
- C. It cannot be indexed or sliced by position
- D. It stores its values as text strings internally
- E. It can hold elements of mixed types

**Answer: B** (4-option form: C). All its elements share one data type

**Explanation.** An ndarray is homogeneous: all elements have the same type, recorded in its dtype, whereas a list can hold items of different types (SRC-224).

**Why the other options are wrong:**
- A: Arrays can have any number of dimensions (ndim).
- C: Arrays support indexing, slicing and boolean indexing.
- D: Numeric arrays store numbers in their dtype, such as int64 or float64.
- E: Mixed types describe a Python list, not an ndarray.

**Sources:** SRC-224. **Revisit:** m02_learning_notes.md Lesson 1.5.

### 3. IT-11065 · S1.A.3.07 · conceptual · D1 / L1 · FOUNDATION

**Question.** In matplotlib, what is an Axes?

- A. A list of colours that matplotlib cycles through for successive lines
- B. The region of a figure where data is plotted; it contains Axis objects
- C. The whole canvas, which can hold several separate plotting regions at once
- D. The seaborn object that stores the DataFrame used to draw a statistical plot
- E. A single number line with ticks and labels, either the x axis or the y axis

**Answer: B** (4-option form: C). The region of a figure where data is plotted; it contains Axis objects

**Explanation.** The Figure is the whole figure; an Axes is the region where data is plotted and contains Axis objects (SRC-233).

**Why the other options are wrong:**
- A: That describes a colour cycle, not an Axes.
- C: That describes the Figure.
- D: Axes is a matplotlib object; seaborn builds on matplotlib (SRC-234).
- E: That describes an Axis (one number line), not an Axes.

**Sources:** SRC-233, SRC-234. **Revisit:** m02_learning_notes.md Lesson 1.7.

### 4. IT-11066 · S1.A.3.11 · conceptual · D1 / L1 · FOUNDATION

**Question.** In the requests library, what happens if requests.get(url) is called without a timeout argument and the server never responds?

- A. The call returns None immediately because no data has arrived yet
- B. requests retries the call three times and then returns an empty response
- C. It can wait indefinitely, since requests sets no default timeout
- D. raise_for_status is triggered automatically with a 408 status code
- E. The call fails after 30 seconds, the default timeout built into requests

**Answer: C** (4-option form: C). It can wait indefinitely, since requests sets no default timeout

**Explanation.** If no timeout is specified explicitly, requests do not time out, and the documentation advises nearly all production code to set one to avoid hanging indefinitely (SRC-240).

**Why the other options are wrong:**
- A: requests.get blocks; it does not return None while waiting.
- B: requests does not retry by default; the call simply waits.
- D: raise_for_status only runs when called, and only on a received 4XX/5XX response.
- E: requests has no default timeout.

**Sources:** SRC-240. **Revisit:** m02_learning_notes.md Lesson 1.11.

### 5. IT-11067 · S1.A.3.01 · application · D1 / L2 · FOUNDATION

**Question.** What does this code print?

code = "IFSC-PUNE-0042"
print(code[5:9], code[-4:])

- A. PUNE 042
- B. UNE- 0042
- C. PUNE- 0042
- D. PUNE 0042
- E. -PUN 042

**Answer: D** (4-option form: B). PUNE 0042

**Explanation.** Positions count from 0, so code[5:9] takes positions 5, 6, 7 and 8 ("PUNE") and stops before 9; a negative index counts from the right, so code[-4:] is the last four characters, "0042". A slice always includes the start and excludes the end (SRC-221).

**Why the other options are wrong:**
- A: code[-4:] keeps four characters, "0042", not three.
- B: This is code[6:10]; it shifts the slice one position to the right.
- C: This includes position 9 (the second hyphen), but a slice excludes its end index.
- E: This starts at position 4, the first hyphen; position 5 is "P".

**Sources:** SRC-221. **Revisit:** m02_learning_notes.md Lesson 1.1.

### 6. IT-11068 · S1.A.3.03 · application · D1 / L2 · FOUNDATION

**Question.** What does this code print?

rec = "  ACC123,Asha  "
parts = rec.strip().split(",")
print(parts, rec.find("Z"))

- A. ['ACC123', 'Asha'] -1
- B. ['ACC123', 'Asha'] None
- C. ['ACC123,Asha'] -1
- D. ['  ACC123', 'Asha  '] -1
- E. ['ACC123', 'Asha'] ValueError

**Answer: A** (4-option form: C). ['ACC123', 'Asha'] -1

**Explanation.** strip() removes the leading and trailing spaces, then split(",") cuts at the comma. str.find returns -1 when the substring is not found (SRC-202); it is str.index that raises ValueError.

**Why the other options are wrong:**
- B: find returns the integer -1, not None, when the substring is missing.
- C: split(",") does split at the comma, giving two items.
- D: strip() runs before split, so the spaces are already gone.
- E: find does not raise; index would raise ValueError (SRC-202).

**Sources:** SRC-202. **Revisit:** m02_learning_notes.md Lesson 1.3.

### 7. IT-11069 · S1.A.3.02 · conceptual · D2 / L2 · FOUNDATION

**Question.** After a = [[1, 2], [3, 4]] and b = copy.copy(a), which statement is true?

- A. b holds independent copies of the inner lists, so b[0] is a[0] is False
- B. b is the same object as a, so b is a evaluates to True
- C. b is a new outer list whose elements are the same inner list objects as in a
- D. b is a tuple, because copy.copy always returns an immutable object
- E. b is an empty list until one of its elements is first accessed

**Answer: C** (4-option form: D). b is a new outer list whose elements are the same inner list objects as in a

**Explanation.** A shallow copy constructs a new compound object and inserts references to the objects found in the original (SRC-217). So b is not a, but b[0] is a[0].

**Why the other options are wrong:**
- A: Independent inner copies describe copy.deepcopy, not copy.copy.
- B: That describes plain assignment (b = a), which creates a binding, not a copy.
- D: copy.copy returns an object of the same type: a list stays a list.
- E: The copy is built immediately; there is no lazy behaviour.

**Sources:** SRC-217. **Revisit:** m02_learning_notes.md Lesson 1.2.

### 8. IT-11070 · S1.A.3.03 · conceptual · D2 / L2 · FOUNDATION

**Question.** A script writes a report inside "with open(path, 'w') as f:" and an exception occurs halfway through the block. What happens to the file?

- A. It stays open until the program ends, because the exception skipped the close step
- B. It is deleted automatically, because a failed write block is rolled back
- C. It is closed only if the exception is caught by an except clause inside the block
- D. It is still closed, because with runs the exit step even on an exception
- E. It is reopened in append mode so that the remaining lines can still be written

**Answer: D** (4-option form: D). It is still closed, because with runs the exit step even on an exception

**Explanation.** Using with means the file is properly closed after its block finishes, even if an exception is raised (SRC-218). In general, with calls the context manager's __exit__ method whenever __enter__ succeeded, passing the exception details (SRC-222).

**Why the other options are wrong:**
- A: with guarantees cleanup on the exception path too; that is its purpose.
- B: with does not delete or roll back files; any data already written stays.
- C: No except clause is needed; __exit__ runs either way (SRC-222).
- E: Nothing reopens the file; the exception propagates after cleanup.

**Sources:** SRC-218, SRC-222. **Revisit:** m02_learning_notes.md Lesson 1.3.

### 9. IT-11071 · S1.A.3.06 · conceptual · D2 / L2 · FOUNDATION

**Question.** A DataFrame df has the integer index 0 to 9. How many rows do df.loc[2:5] and df.iloc[2:5] return?

- A. 4 and 3
- B. 4 and 4
- C. 3 and 3
- D. 3 and 4
- E. 5 and 3

**Answer: A** (4-option form: A). 4 and 3

**Explanation.** .loc selects by label, and label slices include both endpoints, so labels 2, 3, 4 and 5 give 4 rows. .iloc selects by position and slices like Python, excluding the end, so positions 2, 3 and 4 give 3 rows (SRC-225).

**Why the other options are wrong:**
- B: iloc slices exclude the end position, so iloc returns three rows.
- C: loc slices include the end label, so loc returns four rows.
- D: This swaps the behaviours of loc and iloc.
- E: Labels 2 to 5 inclusive are four labels, not five.

**Sources:** SRC-225. **Revisit:** m02_learning_notes.md Lesson 1.6.

### 10. IT-11072 · S1.A.3.08 · conceptual · D2 / L2 · STANDARD

**Question.** A StandardScaler is fitted on training data whose feature has mean 50 and standard deviation 10. What does transform return for a new test value of 70?

- A. 1.4
- B. 20.0
- C. 7.0
- D. 2.0
- E. 0.0

**Answer: D** (4-option form: B). 2.0

**Explanation.** fit learns the mean and standard deviation from the training data; transform applies them to new data, giving (70 - 50) / 10 = 2.0. The test value is not rescaled with its own statistics (SRC-229, SRC-232).

**Why the other options are wrong:**
- A: 1.4 is 70 / 50, which is not how standardising works.
- B: 20.0 subtracts the mean but forgets to divide by the standard deviation.
- C: 7.0 divides by 10 but forgets to subtract the learned mean.
- E: 0.0 would be the result if the test value were scaled using itself as the mean.

**Sources:** SRC-229, SRC-232. **Revisit:** m02_learning_notes.md Lesson 1.8.

### 11. IT-11073 · S1.A.3.09 · conceptual · D2 / L2 · FOUNDATION

**Question.** Which statement about tensors in PyTorch is correct?

- A. They are a Keras-only data type that PyTorch converts from before it can train
- B. They hold only one-dimensional data, so images must be flattened into lists
- C. They resemble NumPy arrays but also run on GPUs and support autograd
- D. They store text tokens only and cannot hold numerical values of any kind
- E. They are identical to NumPy arrays and can only be stored and processed on the CPU

**Answer: C** (4-option form: B). They resemble NumPy arrays but also run on GPUs and support autograd

**Explanation.** Tensors are similar to NumPy ndarrays except that they can run on GPUs or other hardware accelerators, and they are optimised for automatic differentiation (SRC-236). Keras 3, separately, can use PyTorch as one of its backends (SRC-237).

**Why the other options are wrong:**
- A: Tensors are PyTorch's own core structure; Keras 3 can even use PyTorch as a backend (SRC-237).
- B: Tensors have a shape and can have many dimensions.
- D: Tensors hold numbers; tokens are converted to numeric IDs first.
- E: Tensors can be placed on accelerators; their device attribute says where they are stored.

**Sources:** SRC-236, SRC-237. **Revisit:** m02_learning_notes.md Lesson 1.9.

### 12. IT-11074 · S1.A.3.10 · conceptual · D2 / L2 · FOUNDATION

**Question.** A developer calls pipeline(task="sentiment-analysis") from the Hugging Face transformers library without passing a model argument. What happens?

- A. An untrained model with random weights is returned for fine-tuning
- B. A new model is trained from scratch on the inputs given to it
- C. The task's default pretrained model and preprocessor are used
- D. The call waits until a dataset is loaded with load_dataset first
- E. An error is raised because a model name must always be supplied

**Answer: C** (4-option form: D). The task's default pretrained model and preprocessor are used

**Explanation.** Each pipeline task is configured with a default pretrained model and preprocessor, which the model argument can override (SRC-238). The pipeline runs inference; it does not train.

**Why the other options are wrong:**
- A: The default model is pretrained, not randomly initialised.
- B: pipeline is an inference API; it does not train models.
- D: pipeline does not depend on the datasets library.
- E: model is optional; each task has a default.

**Sources:** SRC-238. **Revisit:** m02_learning_notes.md Lesson 1.10.

### 13. IT-11075 · S1.A.3.11 · conceptual · D2 / L2 · FOUNDATION

**Question.** A team wraps a loan-scoring model in a web API. They want request bodies validated from Python type hints and interactive API documentation generated automatically. Which library fits this description?

- A. seaborn
- B. FastAPI
- C. requests
- D. NumPy
- E. Flask

**Answer: B** (4-option form: D). FastAPI

**Explanation.** FastAPI builds APIs from standard Python type hints, uses Pydantic for automatic data validation, and serves interactive docs at /docs (SRC-241, SRC-242). requests is a client library for calling APIs (SRC-240).

**Why the other options are wrong:**
- A: seaborn is a plotting library.
- C: requests calls APIs; it does not build them (SRC-240).
- D: NumPy is a numerical array library.
- E: Flask builds web apps and APIs, but its quickstart describes routes, not type-hint validation or automatic docs (SRC-243).

**Sources:** SRC-240, SRC-241, SRC-242, SRC-243. **Revisit:** m02_learning_notes.md Lesson 1.11.

### 14. IT-11076 · S1.A.3.01 · application · D2 / L2 · FOUNDATION

**Question.** What does this code print?

x = [10, 20]
y = [10, 20]
x.append([30, 40])
y.extend([30, 40])
print(len(x), len(y))

- A. 4 3
- B. 4 4
- C. 2 4
- D. 3 4
- E. 3 3

**Answer: D** (4-option form: A). 3 4

**Explanation.** append adds its argument as one item, so x becomes [10, 20, [30, 40]] with length 3; extend appends every item of the iterable, so y becomes [10, 20, 30, 40] with length 4 (SRC-045).

**Why the other options are wrong:**
- A: This swaps the behaviours of append and extend.
- B: append does not unpack the list; it is added as a single nested item.
- C: append does change x; it gains one item.
- E: extend adds each element separately, giving four items in y.

**Sources:** SRC-045. **Revisit:** m02_learning_notes.md Lesson 1.1.

### 15. IT-11077 · S1.A.3.04 · application · D2 / L2 · FOUNDATION

**Question.** File rates.py ends with:

if __name__ == "__main__":
    print("refresh")

Another file runs import rates. What happens?

- A. Nothing is printed, because __name__ is "rates" when the file is imported
- B. "refresh" is printed twice: once on import and once when the program ends
- C. Python asks the user whether to run the guarded block during the import
- D. An ImportError is raised, because modules with a main guard cannot be imported
- E. "refresh" is printed, because importing a module runs every line in it

**Answer: A** (4-option form: B). Nothing is printed, because __name__ is "rates" when the file is imported

**Explanation.** Inside a module, __name__ holds the module name; it equals "__main__" only when the file is run as a script, so the guarded block is skipped on import (SRC-219).

**Why the other options are wrong:**
- B: There is no second run at program exit.
- C: Imports never prompt the user.
- D: A main guard does not stop a module from being imported.
- E: The module body does run on import, but the if condition is False, so the print is skipped.

**Sources:** SRC-219. **Revisit:** m02_learning_notes.md Lesson 1.4.

### 16. IT-11078 · S1.A.3.05 · application · D2 / L2 · STANDARD

**Question.** What does this code print?

import numpy as np
m = np.array([[2, 4, 6],
              [1, 3, 5]])
print(m.sum(axis=0), m.shape)

- A. [ 3  7 11] (2, 3)
- B. [ 3  7 11] (3, 2)
- C. 21 (2, 3)
- D. [12  9] (2, 3)
- E. [12  9] (3, 2)

**Answer: A** (4-option form: A). [ 3  7 11] (2, 3)

**Explanation.** Summing along axis 0 collapses the rows, leaving one total per column: 2+1, 4+3, 6+5. The shape is a tuple of lengths per axis: 2 rows, 3 columns (SRC-224).

**Why the other options are wrong:**
- B: The array has 2 rows and 3 columns, so its shape is (2, 3).
- C: 21 is the total of all elements, from sum() with no axis.
- D: [12 9] are the row totals, which is axis=1.
- E: Both the totals (axis=1) and the shape are wrong here.

**Sources:** SRC-224. **Revisit:** m02_learning_notes.md Lesson 1.5.

### 17. IT-11079 · S1.A.3.08 · application · D2 / L3 · STANDARD

**Question.** X has 200 rows. What is the shape of X_test after

X_train, X_test, y_train, y_test = train_test_split(X, y, random_state=1)

with no size argument given?

- A. 150 rows
- B. 60 rows
- C. 100 rows
- D. 40 rows
- E. 50 rows

**Answer: E** (4-option form: B). 50 rows

**Explanation.** When neither test_size nor train_size is given, the test share is 0.25, so 200 x 0.25 = 50 rows go to X_test (SRC-230). random_state only makes the shuffle reproducible.

**Why the other options are wrong:**
- A: 150 rows is the size of X_train, not X_test.
- B: 60 rows would need test_size=0.3.
- C: 100 rows would be a 50/50 split.
- D: 40 rows would need test_size=0.2, which is not the default.

**Sources:** SRC-230. **Revisit:** m02_learning_notes.md Lesson 1.8.

### 18. IT-11080 · S1.A.3.01 · application · D3 / L3 · STANDARD

**Question.** What does this code print?

A = {2, 4, 6, 8}
B = {6, 8, 10}
for k in [4, 10, 12]:
    A = A - {k}
    B = B | {k}
print(sorted(A & B), len(A ^ B))

- A. [6, 8, 10] 4
- B. [2, 6, 8] 5
- C. [4, 6, 8, 10] 2
- D. [6, 8] 3
- E. [6, 8] 4

**Answer: E** (4-option form: A). [6, 8] 4

**Explanation.** After the loop A = {2, 6, 8} (4 removed; 10 and 12 were never in A) and B = {4, 6, 8, 10, 12}. A & B (items in both) is {6, 8}. A ^ B (items in exactly one) is {2, 4, 10, 12}, so its length is 4 (SRC-045).

**Why the other options are wrong:**
- A: 10 is only in B, so it is not in the intersection.
- B: 2 is only in A, so it is not in the intersection.
- C: A no longer contains 4, and 10 is not in A, so neither can be in A & B.
- D: A ^ B has four items: 2 from A, and 4, 10 and 12 from B.

**Sources:** SRC-045. **Revisit:** m02_learning_notes.md Lesson 1.1.

### 19. IT-11081 · S1.A.3.02 · application · D3 / L3 · STANDARD

**Question.** What does this code print?

import copy
p = [[5], [6]]
q = p[:]
r = copy.deepcopy(p)
p[0].append(7)
p.append([8])
print(q, r)

- A. [[5, 7], [6]] [[5, 7], [6]]
- B. [[5, 7], [6]] [[5], [6]]
- C. [[5, 7], [6], [8]] [[5, 7], [6], [8]]
- D. [[5, 7], [6], [8]] [[5], [6]]
- E. [[5], [6]] [[5], [6]]

**Answer: B** (4-option form: D). [[5, 7], [6]] [[5], [6]]

**Explanation.** p[:] is a shallow copy: a new outer list sharing the inner lists (SRC-221, SRC-217). Appending 7 to the shared inner list shows in q, but appending [8] to p's outer list does not. The deep copy r has its own inner lists, so it sees neither change.

**Why the other options are wrong:**
- A: deepcopy copies the inner lists too, so r is unaffected by p[0].append(7).
- C: This treats both q and r as aliases of p.
- D: q is a separate outer list, so p.append([8]) does not reach it.
- E: q shares p's inner lists, so the in-place append of 7 is visible in q.

**Sources:** SRC-217, SRC-221. **Revisit:** m02_learning_notes.md Lesson 1.2.

### 20. IT-11082 · S1.A.3.05 · application · D3 / L3 · STANDARD

**Question.** For NumPy arrays of the shapes below, which addition raises a ValueError instead of broadcasting?

- A. (3, 4) + (3, 1)
- B. (3, 4) + (1, 4)
- C. (3, 4) + (3,)
- D. (3, 4) + (4,)
- E. (3, 1) + (1, 4)

**Answer: C** (4-option form: D). (3, 4) + (3,)

**Explanation.** Broadcasting compares dimensions from the trailing end; each pair must be equal or contain a 1 (SRC-223). For (3, 4) and (3,), the trailing pair is 4 and 3: unequal and neither is 1, so NumPy raises ValueError.

**Why the other options are wrong:**
- A: 1 vs 4 stretches and 3 vs 3 match, giving (3, 4).
- B: 4 vs 4 match and 3 vs 1 stretches, giving (3, 4).
- D: Trailing 4 vs 4 match, giving shape (3, 4).
- E: 1 vs 4 and 3 vs 1 both stretch, giving (3, 4).

**Sources:** SRC-223. **Revisit:** m02_learning_notes.md Lesson 1.5.

### 21. IT-11083 · S1.A.3.06 · application · D3 / L3 · STANDARD

**Question.** What does this code print?

import pandas as pd, numpy as np
df = pd.DataFrame({"br": ["X", "Y", "X", "Y"],
                   "amt": [400, np.nan, 600, 900]})
print(df.groupby("br")["amt"].mean().tolist())

- A. [500.0, 900.0]
- B. [1000.0, 900.0]
- C. [475.0, 475.0]
- D. [500.0, nan]
- E. [500.0, 450.0]

**Answer: A** (4-option form: A). [500.0, 900.0]

**Explanation.** groupby splits the rows by br and averages each group. Missing values (np.nan) are excluded from computations by default (SRC-225), so group Y's mean uses only 900. Group X is (400 + 600) / 2 = 500.

**Why the other options are wrong:**
- B: These are group sums, not means.
- C: 475 is the overall mean of the three values, ignoring the groups.
- D: A group with at least one real value does not return NaN; NaN is skipped.
- E: 450 would treat NaN as 0; pandas skips NaN instead.

**Sources:** SRC-225. **Revisit:** m02_learning_notes.md Lesson 1.6.

### 22. IT-11084 · S1.A.3.06 · application · D3 / L3 · STANDARD

**Question.** accts has customer IDs C1, C2, C3, C4. loans has customer IDs C2, C4, C5 (one row each). How many rows does accts.merge(loans, on="cust") return, and how many with how="outer"?

- A. 4 and 5
- B. 2 and 7
- C. 4 and 7
- D. 3 and 4
- E. 2 and 5

**Answer: E** (4-option form: C). 2 and 5

**Explanation.** merge defaults to how="inner", which keeps the intersection of keys (C2, C4: 2 rows). how="outer" keeps the union of keys (C1 to C5: 5 rows) (SRC-226).

**Why the other options are wrong:**
- A: 4 would be a left join; the default is inner.
- B: Outer is the union of keys, five distinct IDs, not the sum of row counts (7).
- C: This is a left join and a simple row-count sum.
- D: Only two IDs appear in both frames.

**Sources:** SRC-226. **Revisit:** m02_learning_notes.md Lesson 1.6.

### 23. IT-11085 · S1.A.3.02 · scenario · D4 / L4 · CHALLENGING

**Question.** An analyst stores branch limits as limits = {"PUN": [100, 200]} and makes a backup with backup = dict(limits) before a test run. The test appends 300 to limits["PUN"] and adds a new key "DEL". Afterwards, backup["PUN"] is [100, 200, 300] but backup has no "DEL" key. What explains this?

- A. dict() made a deep copy, but the append bypassed it by mutating the original
- B. dict() made a shallow copy: a new outer dict sharing the same inner list
- C. backup is an alias of limits, so every change made to limits appears in it
- D. Lists stored in dictionaries are converted to tuples when the dict is copied
- E. Python delays copying dictionaries until the first new key is added to them

**Answer: B** (4-option form: C). dict() made a shallow copy: a new outer dict sharing the same inner list

**Explanation.** A shallow copy builds a new outer object but inserts references to the original inner objects (SRC-217). The new key goes only into limits, while the shared inner list shows the append in both. copy.deepcopy(limits) would have protected the list.

**Why the other options are wrong:**
- A: A deep copy would contain its own list, so the append could not appear in backup.
- C: If backup were an alias, the new "DEL" key would appear in it too.
- D: Copying does not convert lists to tuples; backup["PUN"] is still a list.
- E: There is no delayed copy; dict() builds the new outer dict at once.

**Sources:** SRC-217. **Revisit:** m02_learning_notes.md Lesson 1.2.

### 24. IT-11086 · S1.A.3.08 · scenario · D4 / L4 · CHALLENGING

**Question.** A team building a default-risk model standardises all 10,000 loan records, then runs 5-fold cross-validation on a classifier and reports 91% accuracy. A reviewer says the score is optimistic. Which change best addresses the concern?

- A. Scale the data a second time after cross-validation has finished
- B. Increase the number of folds from 5 to 10 and keep the current workflow
- C. Fix random_state so that the cross-validation folds are the same every run
- D. Cross-validate a Pipeline containing the scaler and the classifier
- E. Replace standardisation with min-max scaling applied to all 10,000 rows

**Answer: D** (4-option form: B). Cross-validate a Pipeline containing the scaler and the classifier

**Explanation.** Scaling the whole dataset first lets test-fold statistics influence training, which is data leakage and over-estimates performance (SRC-232). A Pipeline refits the scaler on each training portion only, which prevents the leak (SRC-229, SRC-231).

**Why the other options are wrong:**
- A: Scaling again after evaluation cannot undo the leak in the reported score.
- B: More folds still leak if the scaler saw all rows beforehand.
- C: random_state makes results repeatable; it does not stop test data reaching the scaler.
- E: Any scaler fitted on all rows leaks in the same way.

**Sources:** SRC-229, SRC-231, SRC-232. **Revisit:** m02_learning_notes.md Lesson 1.8.
