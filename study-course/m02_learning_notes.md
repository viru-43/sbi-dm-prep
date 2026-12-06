# Module M02: Python Fundamentals and Libraries for Data Handling and AI/ML (learning notes)

**Course:** SBI Deputy Manager (Data Scientist) personal study course, Professional Knowledge paper
**Module:** M02. Position 2 of 21 in the canonical order and second module of Phase 2 in the recommended study sequence (see `course_structure.md` §5.2)
**Official scope:** Section i, subsection S1.A: bullet S1.A.3 (12 microtopics)
**Version:** module v1.0 (draft), 5 December 2026. Written to the M09 pilot standard (study-first, labelled evidence, DM depth only). Library facts are dated "as of 2026-12-05" because library APIs change between releases.
**Status:** DRAFT_FOR_REVIEW. The academic package v1.1.1 governs. The official SBI syllabus (SRC-001) is the final authority.

---

## How to use these notes

1. **Start at Lesson 1.1.** This module builds on M01 (programming fundamentals), which comes just before it in both the canonical and the recommended order. Where a lesson relies on an M01 idea, it says which M01 lesson taught it and repeats the one-line version, so you are never asked to remember something that was not taught. Everything new is defined the first time it is used.
2. **Study one lesson at a time.** Each lesson is one microtopic and carries its ID, for example `S1.A.3.05`. Each lesson states what to learn, explains the idea, works an example, lists key terms and common mistakes, and ends with exam takeaways.
3. **Finish the unit.** The unit ends with a comparison table, a misconceptions checklist, banking applications, an unscored self-check and a revision summary.
4. **Only then practise.** Open `m02_practice_questions.json` and take the practice set. Check answers in `m02_answer_key.md` only after you finish the set.
5. **Log every miss** with an error tag (`CONCEPT_GAP`, `CONFUSION_BETWEEN_SIMILAR_TERMS`, `MISREAD_QUESTION`, `CALCULATION_SLIP`, `TIME_PRESSURE_GUESS`, `OVERTHINKING_CHANGED_CORRECT`, `OUT_OF_SYLLABUS_UNKNOWN`). These tags come from `revision_rules.json`.

**You do not need to install anything.** Every code example is followed by a plain-language reading of what it does and the output it prints. Running the examples is helpful but optional. `[DESIGN]` Library lessons (1.5 onward) teach the ideas an exam can test in about a minute: what an object is, what a method returns, what shape comes out. They do not try to teach every function.

### Label legend

Every block of teaching text carries one of these labels, so you can always tell what is sourced and what is the author's explanation.

| Label | Meaning |
|---|---|
| `[FACT · SRC-xxx]` | Stated in the cited source, which was actually inspected. IDs resolve in `academic-handoff/source_register.csv` or, for new sources, in `m02_source_additions.csv` until they are merged. |
| `[EXPLANATION]` | The author's teaching explanation. It is consistent with the cited sources, but the wording, analogy or simplification is the author's own. |
| `[ILLUSTRATIVE]` | An invented example: the code, numbers, names and scenarios are made up for teaching. They are not real data or claims about SBI. |
| `[DERIVED]` | A result worked out from sourced rules. Every code output shown was also checked by running it (CPython 3.13, NumPy 2.5, pandas 3.0, scikit-learn 1.9). |
| `[VERSIONED as of 2026-12-05]` | A fact that depends on the Python or library version. Re-check before relying on it. |
| `[DESIGN]` | A course choice, not a fact about the exam. |
| `[HYPOTHESIS]` | An untested inference about the SBI exam. |
| `[FLAG]` | The point is not fully supported by an inspected source, or the term is used differently by different authors. Treat it with caution. |

**Classification badges.** Each lesson heading shows the package classification: `EXPLICIT` (term named in the DM bullet) or `IMPLIED` (a necessary part of a named term). One microtopic (S1.A.3.12, asyncio) is classified ENRICHMENT (beyond the syllabus). It appears in a clearly marked optional box, carries no practice questions and does not count toward readiness.

**Which libraries.** `[FACT · SRC-001]` The bullet says "commonly used libraries for data handling and AI/ML" and names no library. `[DESIGN]` The package decomposes it into NumPy, pandas, matplotlib/seaborn, scikit-learn, deep learning frameworks (PyTorch, TensorFlow/Keras), Hugging Face transformers/datasets, and requests/FastAPI/Flask (`microtopics.csv`, audit note "Specific libraries are not named"). These are common choices, not the only ones; no lesson claims a library is the standard.

### Exam facts that frame this module

- `[FACT · SRC-001]` The Professional Knowledge paper has 60 questions, 100 marks and 75 minutes. Section i ("Programming, Data Science & Machine Learning Fundamentals") has 15 questions and 25 marks. There is no negative marking and no calculator.
- `[FACT · external_question_analysis.csv]` In the analysed external papers, only two questions map directly to this bullet, both from GATE DA 2025 and both on core Python (combining lists; tracing set operations in a loop, `S1.A.3.01`). No analysed paper asks about a named data library. These papers are pattern evidence only; their answers are not used as keys.
- `[HYPOTHESIS H-14]` DM questions on this bullet will mostly be short code-reading items (what does this print, what shape comes out) and definitional items (which library or method does what), at levels L1 to L3. These notes still teach to each microtopic's ceiling (L4 for `S1.A.3.02` and `S1.A.3.08`), because the ceilings are the package rule.
- `[DESIGN]` SBI publishes no topic weightage. Nothing in these notes claims how many questions a topic will get.

---

## Module map

| Unit | Official bullet (verbatim, SRC-001) | Lessons (microtopic IDs, in teaching order) | Est. minutes (package) |
|---|---|---|---|
| 1 | S1.A.3 "Python fundamentals and commonly used libraries for data handling and AI/ML" | S1.A.3.01 to .11, then (.12 optional, beyond syllabus) | 145 + 6 optional |
| | **Total** | **12 microtopics**: 11 core (1 explicit, 10 implied), 1 optional enrichment (S1.A.3.12) | **145 core + 6 optional = 151** |

`[DESIGN]` **Teaching order.** Core Python first (containers, copying, strings and files, modules and environments), then the numerical stack in the order data usually flows: NumPy arrays, pandas tables, plots, scikit-learn models, then awareness lessons on deep learning frameworks, Hugging Face and web APIs. IDs and classifications are unchanged.

`[DESIGN]` Suggested schedule at 15.5 hours a week (35-minute weekday lesson block from the package plan): about 4 to 5 weekday blocks for the lessons, then the practice set in a 25-minute practice block. Roughly one week of weekday time.

---
## Unit 1. Python fundamentals and commonly used libraries for data handling and AI/ML (S1.A.3)

**Official bullet (verbatim, SRC-001):** "Python fundamentals and commonly used libraries for data handling and AI/ML"

### Unit learning objectives

By the end of this unit you should be able to:

1. Use Python's four built-in containers and strings, including slicing with negative indexes and steps, and read comprehensions.
2. Predict what happens after assignment, slicing, `copy.copy` and `copy.deepcopy`, and tell `is` from `==`.
3. Use common string methods and f-strings, and explain why files are opened with `with`.
4. Explain modules, packages, imports, virtual environments, `pip` and requirements files.
5. Predict the shape, dtype and result of basic NumPy operations, including broadcasting and axis sums.
6. Read pandas code that selects with `loc`/`iloc`, filters, groups, merges and handles missing values.
7. Name the parts of a matplotlib figure and say what seaborn adds.
8. Describe the scikit-learn estimator API and explain how a Pipeline prevents data leakage.
9. Recognise what PyTorch, TensorFlow/Keras, Hugging Face transformers/datasets, requests, FastAPI and Flask are used for.

### The big picture

```mermaid
flowchart LR
    A[Core Python: containers, strings, files, modules] --> B[NumPy: fast n-dimensional arrays]
    B --> C[pandas: labelled tables built on arrays]
    C --> D[matplotlib / seaborn: plots]
    C --> E[scikit-learn: preprocessing and classical models]
    B --> F[PyTorch / Keras: deep learning on tensors]
    F --> G[Hugging Face: pretrained models and datasets]
    E --> H[requests / FastAPI / Flask: call or serve models over HTTP]
    G --> H
```

`[EXPLANATION]` Read the diagram left to right. Core Python (Lessons 1.1 to 1.4) is the language everything else is written in. NumPy (1.5) supplies fast arrays; pandas (1.6) builds labelled tables on top of them; plots (1.7) and classical machine learning (1.8) consume those tables. Deep learning frameworks (1.9) work on tensors, which are close cousins of NumPy arrays, and Hugging Face (1.10) packages pretrained models and datasets for them. Web libraries (1.11) move data and predictions between programs.

---

### Lesson 1.1 · S1.A.3.01 · Python fundamentals: lists, tuples, dictionaries, sets, strings, slicing, comprehensions; role of commonly used data-handling and AI/ML libraries (overview) · `EXPLICIT` · P1 · max L3

**Learning objectives**
- Pick the right built-in container for a task and say which are mutable, ordered and allow duplicates.
- Slice strings and lists with positive, negative and step indexes.
- Tell `append` from `extend` from `+`, and trace set operations.
- Match each common data or AI/ML library to its main job.

**Concept: the four built-in containers**

`[EXPLANATION]` M01 Lesson 1.3 taught mutability and M01 Lesson 2.9 taught lists as dynamic arrays. The one-line recap: a mutable object can be changed in place; an immutable one cannot, and "changing" it really makes a new object. The table puts the four containers side by side.

| Container | Literal | Mutable? | Ordered by position? | Duplicates? | Typical use |
|---|---|---|---|---|---|
| list | `[1, 2, 2]` | Yes | Yes | Yes | A sequence you will change |
| tuple | `(1, 2, 2)` | No | Yes | Yes | A fixed record, a dict key |
| set | `{1, 2}` | Yes | No | No | Membership tests, removing duplicates |
| dict | `{'a': 1}` | Yes | Keys keep insertion order | Keys unique | Look up a value by key |

`[FACT · SRC-045]` A set is an unordered collection with no duplicate elements, used for membership testing and eliminating duplicates; an empty set must be written `set()`, because `{}` creates an empty dictionary. Dictionary keys can be any immutable type; a tuple can be a key only if it contains only immutable objects, and lists can never be keys. `[FACT · SRC-221]` Lists are mutable; strings are immutable, and assigning to an indexed position of a string raises `TypeError`. `[FACT · SRC-045]` A tuple is immutable but can contain mutable objects. `[VERSIONED as of 2026-12-05]` `[EXPLANATION]` Dictionaries preserve insertion order in current Python 3.

**Concept: indexing and slicing**

`[FACT · SRC-221]` Strings are indexed from 0 and there is no separate character type. Negative indexes count from the right, starting at -1 (because -0 is 0). In a slice `s[i:j]` the start is always included and the end always excluded; an omitted first index defaults to 0 and an omitted second index to the length. Out-of-range slice indexes are handled gracefully (`'Python'[4:42]` is `'on'`), but out-of-range indexing such as `word[42]` raises `IndexError`. `[FACT · SRC-202]` The extended slice `s[i:j:k]` takes every k-th item and never includes j; k cannot be 0.

**How it works** `[DERIVED]` (checked in CPython 3)

```python
s = 'SBI-DEPUTY-2026'
s[4:10]        # 'DEPUTY'   positions 4..9
s[-4:]         # '2026'     last four characters
s[::2]         # 'SIDPT-06' every second character
s[::-1][:4]    # '6202'     reverse, then first four
s.split('-')   # ['SBI', 'DEPUTY', '2026']
```

`[EXPLANATION]` Count positions from 0: S=0, B=1, I=2, -=3, D=4 … Y=9, -=10. `s[4:10]` stops before position 10. A negative step walks backwards, so `s[::-1]` is the whole string reversed.

**Concept: growing a list, and set algebra**

`[FACT · SRC-045]` `list.append(x)` adds one item to the end; `list.extend(iterable)` appends all the items from the iterable. `[FACT · SRC-045]` For sets, `a - b` is items in a but not b, `a | b` items in either, `a & b` items in both, and `a ^ b` items in exactly one.

```python
a = [1, 2]; a.append([3, 4])   # [1, 2, [3, 4]]  length 3: the list went in as ONE item
a = [1, 2]; a.extend([3, 4])   # [1, 2, 3, 4]    length 4
a = [1, 2]; c = a + [3, 4]     # c is [1, 2, 3, 4]; a is still [1, 2] (+ builds a new list)

A = {1, 2, 3, 4}; B = {3, 4, 5}
for k in range(3):
    A = A - {k}      # removes 0, 1, 2 in turn (0 was never there)
    B = B | {k}      # adds 0, 1, 2
# A == {3, 4};  B == {0, 1, 2, 3, 4, 5};  A & B == {3, 4};  len(A ^ B) == 4
```

`[DERIVED]` Outputs above were checked by running them. `A ^ B` is {0, 1, 2, 5}: the items in exactly one of the two sets.

**Concept: comprehensions (recap)**

`[EXPLANATION]` M01 Lesson 1.14 taught list, dict and set comprehensions. One-line recap: `[expr for x in items if condition]` builds a new list; braces with `key: value` build a dict.

```python
{n: n * n for n in range(4) if n % 2 == 0}   # {0: 0, 2: 4}
[c for c in 'bank' if c != 'a']              # ['b', 'n', 'k']
```

**Concept: the library map**

`[DESIGN]` These are the libraries the package lists for this bullet. Each gets its own lesson later in this unit.

| Library | Main job | Core object | Lesson |
|---|---|---|---|
| NumPy | Fast numerical arrays and vectorised maths | `ndarray` | 1.5 |
| pandas | Labelled tables: load, clean, filter, group, join | `Series`, `DataFrame` | 1.6 |
| matplotlib / seaborn | Plots; seaborn adds statistical plots on pandas data | `Figure`, `Axes` | 1.7 |
| scikit-learn | Preprocessing, classical ML models, evaluation | estimators (`fit`/`predict`/`transform`) | 1.8 |
| PyTorch, TensorFlow/Keras | Deep learning: tensors, automatic differentiation, training loops | tensor, model | 1.9 |
| Hugging Face transformers / datasets | Pretrained models and shared datasets | `pipeline`, `Dataset` | 1.10 |
| requests / FastAPI / Flask | Call web APIs (requests) or build them (FastAPI, Flask) | response, app | 1.11 |

**Key terms**

| Term | Meaning |
|---|---|
| Container | An object that holds other objects: list, tuple, set, dict |
| Slice | `s[i:j:k]`: items from i up to but not including j, step k |
| Negative index | Counts from the right; -1 is the last item |
| `append` vs `extend` | Add one item vs add every item of an iterable |
| Comprehension | One-line expression that builds a list, set or dict |

**Common mistakes**
- Expecting `s[2:5]` to include position 5. The end is always excluded.
- Writing `{}` for an empty set. It is an empty dict; use `set()`.
- Using `append` to join two lists and expecting a flat result. `append` nests the whole list as one item.
- Assuming a tuple can never change at all. Its slots cannot be reassigned, but a list stored inside it can still be modified.

**Exam takeaways**
- list (mutable, ordered), tuple (immutable, ordered), set (mutable, unique, unordered), dict (key → value, unique keys).
- Slices exclude the end; negative indexes start at -1; `[::-1]` reverses.
- `append` adds one item; `extend` adds each item; `+` makes a new list.
- `-` difference, `|` union, `&` intersection, `^` symmetric difference.

---

### Lesson 1.2 · S1.A.3.02 · Shallow vs deep copy; aliasing; is vs == · `IMPLIED` · P2 · max L4

**Learning objectives**
- Explain why assignment never copies, and predict the effect of changing an object through an alias.
- Distinguish a shallow copy from a deep copy for nested data.
- Use `is` for identity and `==` for equality, and diagnose bugs caused by shared references.

**Concept**

`[FACT · SRC-217]` "Assignment statements in Python do not copy objects, they create bindings between a target and an object." Two names bound to the same object are **aliases**: a change made through one is visible through the other. `[FACT · SRC-216]` If the object is mutable, all names that refer to it see the change; operations on immutable objects return a new object instead.

`[FACT · SRC-217]` The difference between shallow and deep copying matters only for **compound objects** (objects that contain other objects, such as lists of lists or class instances):
- A **shallow copy** builds a new outer object and inserts references to the objects found in the original. `[FACT · SRC-221]` Every list slice returns a new list, so `x[:]` is a shallow copy.
- A **deep copy** builds a new outer object and recursively inserts copies of the objects found in the original.

`[FACT · SRC-217]` Deep copy has two known problems: recursive objects (that contain a reference to themselves) could cause a recursive loop, and deep copy may copy too much, such as data meant to be shared. It handles these with a `memo` dictionary, and classes can customise copying with `__copy__()` and `__deepcopy__()`.

`[FACT · SRC-200]` `is` tests object identity; `==` compares values. `[FACT · SRC-216]` Equality is the preferred test in most cases. `[EXPLANATION]` Identity is mainly used to check for the single `None` object (`x is None`).

**How it works** `[DERIVED]` (checked in CPython 3)

```python
import copy
a = [[1, 2], [3, 4]]
b = a                    # alias: same object
c = a[:]                 # shallow copy (slice)
d = copy.copy(a)         # shallow copy
e = copy.deepcopy(a)     # deep copy

a[0].append(9)           # change an INNER list
a.append([5])            # change the OUTER list

# b == [[1, 2, 9], [3, 4], [5]]   sees both changes (same object)
# c == [[1, 2, 9], [3, 4]]        sees the inner change, not the new outer item
# d == [[1, 2, 9], [3, 4]]        same as c
# e == [[1, 2], [3, 4]]           sees neither
# b is a -> True;  c is a -> False;  c[0] is a[0] -> True;  e[0] is a[0] -> False
```

`[EXPLANATION]` The shallow copies `c` and `d` are new outer lists, so appending to `a` does not affect them. But their slots point at the same inner lists as `a`, so changing `a[0]` in place shows up in `c[0]` and `d[0]`. Only the deep copy has its own inner lists.

**Worked example (diagnosing a shared-reference bug, L4)** `[ILLUSTRATIVE]` `[DERIVED]`

```python
row = [0] * 3
grid = [row] * 2         # two references to ONE row
grid[0][0] = 7
# grid == [[7, 0, 0], [7, 0, 0]]   both "rows" changed

grid2 = [[0] * 3 for _ in range(2)]   # a new list each time round
grid2[0][0] = 7
# grid2 == [[7, 0, 0], [0, 0, 0]]
```

| Symptom | Cause | Fix |
|---|---|---|
| Editing one row of a "matrix" edits every row | `[row] * n` repeats a reference | Build rows in a comprehension |
| A "backup" of a config dict changes when the original's nested list changes | `dict(cfg)` or `cfg.copy()` is shallow | `copy.deepcopy(cfg)` |
| A function changes the caller's list | Arguments are passed by assignment, so the parameter aliases the caller's object (SRC-216) | Copy inside the function, or return a new list |

`[DERIVED]` For the second row: with `cfg = {'limits': [100, 200]}` and `c2 = dict(cfg)`, running `c2['limits'].append(300)` makes `cfg['limits']` equal `[100, 200, 300]` too, while adding a new key to `c2` leaves `cfg` unchanged.

**Key terms**

| Term | Meaning |
|---|---|
| Binding | Assignment attaches a name to an object; nothing is copied |
| Alias | Another name for the same object |
| Shallow copy | New outer object, same inner objects |
| Deep copy | New outer object and new copies of everything inside, recursively |
| Identity (`is`) | Same object |
| Equality (`==`) | Equal values |

**Common mistakes**
- Thinking `b = a` makes a copy. It makes an alias.
- Thinking a slice or `copy.copy` protects nested data. It copies one level only.
- Using `is` to compare numbers or strings by value. Use `==`; `is` asks whether they are the same object.
- Forgetting that strings are immutable: `s += 'd'` builds a new string, so another name bound to the old string still sees the old value.

**Exam takeaways**
- Assignment binds; it never copies.
- Shallow = one level (slice, `copy.copy`, `list()`, `dict()`); deep = all levels (`copy.deepcopy`).
- Changing an inner object shows through shallow copies; adding to the outer object does not.
- `==` value; `is` identity; `[[0]*3]*2` shares one row.

---

### Lesson 1.3 · S1.A.3.03 · String methods and f-strings; file I/O and context managers (with) · `IMPLIED` · P2 · max L2

**Learning objectives**
- Use the common string methods and say what each returns.
- Format values with f-strings and format specifications.
- Open, read and write files, and explain what `with` guarantees.

**Concept: string methods**

`[FACT · SRC-221]` Strings are immutable, so string methods never change the original string; they return a new value. `[FACT · SRC-202]` `str.find(sub)` returns the lowest index where `sub` is found, or -1 if it is not found; `str.index(sub)` is like `find` but raises `ValueError` when the substring is not found; `str.count(sub)` returns the number of non-overlapping occurrences. `[FACT · SRC-202]` Python has no mutable string type; to build a string from many pieces, use `str.join`.

`[EXPLANATION]` The other everyday methods, with outputs checked in CPython 3:

| Call | Result | Note |
|---|---|---|
| `'  hi '.strip()` | `'hi'` | Removes leading and trailing whitespace |
| `'Loan'.upper()`, `.lower()` | `'LOAN'`, `'loan'` | New string |
| `'a b  c'.split()` | `['a', 'b', 'c']` | No argument: splits on runs of whitespace |
| `'a,,b'.split(',')` | `['a', '', 'b']` | With a separator: empty strings appear between repeated separators |
| `'-'.join(['a', 'b'])` | `'a-b'` | Called on the separator; items must be strings |
| `'ab-ab'.replace('ab', 'x')` | `'x-x'` | Replaces every occurrence by default |
| `'IFSC0001'.startswith('IFSC')` | `True` | Prefix test |
| `'SBI'.find('X')` | `-1` | Not found |

**Concept: f-strings**

`[FACT · SRC-218]` A formatted string literal (f-string) is prefixed with `f` or `F` and contains expressions in braces, `{expression}`, which are evaluated and inserted. An optional format specifier after a colon controls formatting; for example `{math.pi:.3f}` rounds to three decimal places.

```python
name, bal = 'Asha', 1250.5
f"{name} has Rs {bal:,.2f}"   # 'Asha has Rs 1,250.50'
f"{0.075:.1%}"                # '7.5%'
f"{'ab':>4}"                  # '  ab'  (right-aligned in width 4)
```

`[DERIVED]` Outputs checked by running them: `,` adds thousands separators, `.2f` gives two decimals, `%` multiplies by 100 and adds a percent sign, `>4` right-aligns in a field four characters wide.

**Concept: files and `with`**

`[FACT · SRC-218]` `open(filename, mode)` returns a file object. Common modes: `'r'` read (the default), `'w'` write (an existing file with the same name is erased), `'a'` append to the end, `'r+'` read and write, and `'b'` added for binary mode. A file can be read whole with `read()`, a line at a time with `readline()`, or by looping over the file object line by line. It is good practice to use the `with` keyword: the file is properly closed after its block finishes, even if an exception is raised. `[FACT · SRC-218]` The `json` module's `dump` and `load` write Python data to a file as JSON and read it back.

`[FACT · SRC-222]` In general, `with` works with any **context manager**: an object with `__enter__()` and `__exit__()` methods. `with` calls `__enter__()` (its return value goes to the `as` target), runs the block, then calls `__exit__()`. If `__enter__()` returned without error, `__exit__()` is always called; if the block raised an exception, the exception details are passed to `__exit__()`. The statement packages the common `try`…`finally` pattern for reuse.

```python
with open('ledger.txt', 'w') as f:      # 'w' erases any old ledger.txt
    f.write('A,500\nB,1500\n')
with open('ledger.txt') as f:           # default mode 'r'
    for line in f:
        cust, amt = line.strip().split(',')
# here f is closed, even if an error had happened inside the block
```

`[ILLUSTRATIVE]` The file name and contents are invented.

**Key terms**

| Term | Meaning |
|---|---|
| f-string | `f"..."` literal with `{expression:format}` fields |
| Format specifier | Text after `:` in a field, such as `.2f`, `,`, `%`, `>8` |
| File mode | `'r'`, `'w'` (erases), `'a'` (appends), `'r+'`, `'b'` |
| Context manager | Object with `__enter__`/`__exit__`, used with `with` |

**Common mistakes**
- Expecting `s.upper()` to change `s`. It returns a new string; `s` is unchanged.
- Calling `join` on the list (`['a','b'].join('-')`). It is called on the separator string.
- Opening an existing file with `'w'` to add lines. `'w'` erases it; use `'a'`.
- Forgetting that `find` returns -1 rather than raising, while `index` raises `ValueError`.

**Exam takeaways**
- String methods return new strings. `find` → -1; `index` → `ValueError`; `split()` with no argument splits on whitespace runs.
- f-strings: `{value:.2f}`, `{value:,}`, `{value:.1%}`.
- `with` guarantees cleanup (`__exit__` runs) even when an exception occurs; for files it means the file is closed.

---

### Lesson 1.4 · S1.A.3.04 · Modules, packages, imports; virtual environments; pip and requirements files · `IMPLIED` · P2 · max L2

**Learning objectives**
- Define module and package, and read the different `import` forms.
- Explain what `if __name__ == "__main__":` does.
- Explain why virtual environments exist and how `pip` and `requirements.txt` reproduce an environment.

**Concept**

`[FACT · SRC-219]` A **module** is a file containing Python definitions and statements; the file name is the module name plus `.py`. Inside a module, its name is available as the global `__name__`. When a file is run as a script, `__name__` is set to `"__main__"`, so code under `if __name__ == "__main__":` runs only when the file is executed directly, not when it is imported. `[FACT · SRC-219]` When you import a module, Python searches a list of directories held in `sys.path`. A **package** is a way of structuring modules with "dotted module names": `sound.effects.echo` is module `echo` in subpackage `effects` of package `sound`. A directory needs an `__init__.py` file to be treated as a regular package; directories without one can only be namespace packages.

| Import form | What you can then write |
|---|---|
| `import numpy` | `numpy.array(...)` |
| `import numpy as np` | `np.array(...)` (alias; `np` and `pd` are conventions, not rules) |
| `from math import sqrt` | `sqrt(2)` |
| `from sound.effects import echo` | `echo.echofilter(...)` |

`[FACT · SRC-220]` Different applications may need different versions of the same package, so one installation cannot satisfy them all. A **virtual environment** is a self-contained directory tree that contains a Python installation for a particular version plus a number of additional packages. It is created with `python -m venv <dir>` and then activated. Inside it, `pip install name==version` installs a specific version, `pip freeze > requirements.txt` records the installed packages and versions, and `pip install -r requirements.txt` installs that same list elsewhere.

**How it works** `[ILLUSTRATIVE]`

```text
python -m venv .venv             # create the environment folder
.venv\Scripts\activate           # Windows  (macOS/Linux: source .venv/bin/activate)
pip install pandas==3.0.5        # pin an exact version
pip freeze > requirements.txt    # record what is installed
pip install -r requirements.txt  # a colleague rebuilds the same set
```

`[EXPLANATION]` A data team uses this so that a model trained on one laptop can be rebuilt on a server with the same library versions. Without pinned versions, a later library release could change results or break code.

**Key terms**

| Term | Meaning |
|---|---|
| Module | One `.py` file |
| Package | A directory of modules (with `__init__.py` for a regular package), imported with dotted names |
| `__name__` | `"__main__"` when run as a script, the module name when imported |
| `sys.path` | Directories searched on import |
| Virtual environment | Self-contained folder with its own Python and packages |
| `requirements.txt` | List of packages and versions, used with `pip install -r` |

**Common mistakes**
- Thinking a virtual environment is a virtual machine. It is just a folder with its own interpreter link and packages; there is no separate operating system.
- Thinking `import numpy as np` is required syntax. `np` is a convention; any valid name works.
- Assuming code under `if __name__ == "__main__":` runs on import. It runs only when the file is executed directly.

**Exam takeaways**
- Module = file; package = directory of modules with dotted names.
- `__name__ == "__main__"` only for the file being run.
- venv isolates per-project packages; `pip freeze > requirements.txt` records, `pip install -r` reproduces.

---
### Lesson 1.5 · S1.A.3.05 · Library - NumPy: ndarray, shape, dtype, axis, broadcasting, vectorisation, indexing · `IMPLIED` · P2 · max L3

**Learning objectives**
- Describe an `ndarray` and read its `shape`, `ndim`, `size` and `dtype`.
- Predict the result of a sum along `axis=0` and `axis=1`.
- Decide whether two shapes broadcast, and predict the result shape.
- Use basic, slice and boolean indexing.

**Concept**

`[FACT · SRC-224]` NumPy's central object is the **ndarray** (n-dimensional array). Unlike a Python list, which can hold items of different types, an array is **homogeneous**: all its elements have the same type. Its main attributes are `shape` (a tuple giving the length along each dimension), `ndim` (the number of dimensions), `size` (the total number of elements) and `dtype` (the element type). Dimensions are called **axes**. Arithmetic on arrays works element by element.

`[FACT · SRC-223]` **Vectorisation** means the looping happens inside NumPy's compiled C code instead of in Python, which is why array arithmetic is much faster than a Python `for` loop over a list. **Broadcasting** describes how NumPy treats arrays of different shapes in arithmetic. The rule: compare the shapes element by element starting from the trailing (rightmost) dimension; two dimensions are compatible when they are equal or one of them is 1. If any pair is incompatible, NumPy raises `ValueError: operands could not be broadcast together`. Shapes (4, 3) and (3,) broadcast; shapes (4, 3) and (4,) do not.

**How it works** `[DERIVED]` (checked with NumPy 2.5)

```python
import numpy as np
a = np.array([[1, 2, 3],
              [4, 5, 6]])
a.shape, a.ndim, a.size, a.dtype   # (2, 3), 2, 6, int64
a.sum(axis=0)    # [5 7 9]     collapse the rows: one total per column
a.sum(axis=1)    # [ 6 15]     collapse the columns: one total per row
a.sum()          # 21
a + np.array([10, 20, 30])        # shapes (2,3) and (3,): [[11 22 33] [14 25 36]]
a + np.array([[100], [200]])      # shapes (2,3) and (2,1): [[101 102 103] [204 205 206]]
a + np.array([1, 2])              # shapes (2,3) and (2,): ValueError
a[a > 2]         # [3 4 5 6]   boolean indexing gives a 1-D array
a[:, 1]          # [2 5]       every row, column 1
a[1, -1]         # 6
```

`[EXPLANATION]` To remember axes: `axis=0` runs down the rows, so summing along it leaves one number per column. `axis=1` runs across the columns, leaving one number per row. `[FACT · SRC-224]` The package example: `[[1, 1], [2, 2]]` summed along `axis=0` gives `[3, 3]`.

**Worked example (broadcast or not?)** `[DERIVED]`

| Shapes | Trailing comparison | Result |
|---|---|---|
| (2, 3) + (3,) | 3 vs 3 equal | (2, 3) |
| (4, 1) + (1, 3) | 1 vs 3 → 3; 4 vs 1 → 4 | (4, 3) |
| (3, 2) * (2,) | 2 vs 2 equal | (3, 2) |
| (2, 3) + (2,) | 3 vs 2: neither is 1 | `ValueError` |

**Two behaviours worth knowing** `[DERIVED]` (observed with NumPy 2.5)
- Mixing types upcasts: `np.array([1, 2.5]).dtype` is `float64`. `[VERSIONED as of 2026-12-05]` The default integer dtype is `int64` on 64-bit platforms in NumPy 2.
- `[FLAG]` Basic slicing returns a **view** that shares data with the original: after `v = a[0]; v[0] = 99`, `a[0]` starts with 99. This was observed by running it; the inspected pages (SRC-223, SRC-224) were not quoted on views, so treat the general rule as the author's explanation. Boolean indexing, by contrast, returns a new array.

**Key terms**

| Term | Meaning |
|---|---|
| ndarray | NumPy's homogeneous n-dimensional array |
| shape / ndim / size / dtype | Lengths per axis / number of axes / element count / element type |
| Axis | A dimension; axis 0 = rows of a 2-D array, axis 1 = columns |
| Vectorisation | Whole-array operations whose loop runs in compiled code |
| Broadcasting | Stretching size-1 or missing dimensions so shapes match |
| Boolean indexing | `a[condition]` keeps elements where the condition is True |

**Common mistakes**
- Reading `axis=0` as "sum each row". It collapses axis 0, giving one value per column.
- Comparing shapes from the left. Broadcasting compares from the trailing dimension.
- Expecting `a * b` on 2-D arrays to be matrix multiplication. `*` is element-wise; `@` is matrix multiplication (`np.array([1,2,3]) @ np.array([1,2,3])` is 14).

**Exam takeaways**
- Arrays are homogeneous; lists are not. `shape` is a tuple.
- `axis=0` → per column; `axis=1` → per row (for 2-D).
- Broadcast rule: from the right, dimensions equal or 1; else `ValueError`.
- `a[a > k]` filters to a 1-D array.

---

### Lesson 1.6 · S1.A.3.06 · Library - pandas: Series, DataFrame, loc/iloc, filtering, groupby, merge/join/concat, pivot, handling NaN, apply · `IMPLIED` · P2 · max L3

**Learning objectives**
- Distinguish a Series from a DataFrame and `loc` from `iloc`.
- Filter rows with a boolean condition.
- Predict the output of `groupby` aggregations, merges and concatenation.
- Handle missing values and use `apply`.

**Concept**

`[FACT · SRC-225]` pandas has two main structures: a **Series**, a one-dimensional labelled array, and a **DataFrame**, a two-dimensional labelled structure with columns that can hold different types. Rows are labelled by an **index**. Selection: `.loc` selects by **label**, and a label slice includes both endpoints; `.iloc` selects by integer **position**, and its slices behave like Python slices (end excluded). Boolean indexing such as `df[df['bal'] > 1000]` keeps rows where the condition is True.

`[FACT · SRC-225]` pandas uses `np.nan` to represent missing data, and missing values are excluded from computations by default. `isna()` flags them, `dropna()` drops rows that contain them and `fillna(value)` replaces them. `groupby` follows **split-apply-combine**: split the rows into groups by a key, apply a function to each group, combine the results. `merge` performs SQL-style joins, `concat` stacks objects together, and `pivot_table` reshapes with aggregation.

`[FACT · SRC-226]` `DataFrame.merge` is a database-style join. Its `how` argument defaults to `'inner'` (intersection of keys); `'left'` keeps all keys from the left frame, `'right'` all from the right, `'outer'` the union of keys (sorted), and `'cross'` the Cartesian product. If `on` is not given, the join uses the columns the two frames share. Overlapping non-key columns get the suffixes `_x` and `_y`. `indicator=True` adds a `_merge` column with values `left_only`, `right_only` or `both`.

`[FACT · SRC-227]` `DataFrame.apply(func, axis=0)` applies a function along an axis: `axis=0` (the default) applies it to each column, `axis=1` to each row.

**How it works** `[ILLUSTRATIVE]` data, `[DERIVED]` outputs (checked with pandas 3.0)

```python
import pandas as pd, numpy as np
df = pd.DataFrame({'cust':   ['A', 'B', 'C', 'D'],
                   'branch': ['Pune', 'Delhi', 'Pune', 'Delhi'],
                   'bal':    [500.0, np.nan, 1500.0, 2500.0]},
                  index=[10, 20, 30, 40])

df.loc[10:30, 'bal']          # labels 10, 20, 30 (end INCLUDED): 500.0, NaN, 1500.0
df.iloc[0:2]['cust']          # positions 0, 1 (end excluded): A, B
df.loc[20, 'cust'], df.iloc[1, 0]   # 'B', 'B'
df[df['bal'] > 1000]['cust']  # C, D   (NaN > 1000 is False)

df['bal'].mean()              # 1500.0  = (500 + 1500 + 2500) / 3, NaN skipped
df['bal'].count(), len(df)    # 3, 4    count ignores NaN; len counts rows
df['bal'].fillna(0).mean()    # 1125.0  = 4500 / 4
df.dropna().shape             # (3, 3)

df.groupby('branch')['bal'].sum()    # Delhi 2500.0, Pune 2000.0
df.groupby('branch')['bal'].mean()   # Delhi 2500.0, Pune 1000.0
```

`[EXPLANATION]` Delhi's mean is 2500, not 1250, because B's NaN is skipped: the group has one real value. This "missing values are skipped" default is the most common trap in pandas output questions.

**Joining and stacking** `[DERIVED]`

```python
loans = pd.DataFrame({'cust': ['A', 'C', 'E'], 'loan': [100, 200, 300]})
len(df.merge(loans, on='cust'))               # 2  inner: A, C
len(df.merge(loans, on='cust', how='left'))   # 4  all of df; B and D get NaN loan
len(df.merge(loans, on='cust', how='outer'))  # 5  A, B, C, D, E
pd.concat([df, df]).shape                     # (8, 3)  stacked rows
pd.concat([df, df], axis=1).shape             # (4, 6)  side by side
df['bal'].apply(lambda v: v * 2)              # 1000.0, NaN, 3000.0, 5000.0
```

**Changing values safely** `[VERSIONED as of 2026-12-05]`

`[FACT · SRC-228]` Copy-on-Write is the default from pandas 3.0: any DataFrame or Series derived from another behaves as a copy, and **chained assignment** (for example `df[df['bal'] > 5]['flag'] = 1`) never updates the original. The supported way is a single `loc` call: `df.loc[df['bal'] > 1000, 'flag'] = 1`. `[FACT · SRC-228]` pandas 3.0 also infers a dedicated string dtype for text columns instead of the generic `object` dtype. `[EXPLANATION]` Older tutorials and exam options written for pandas 1.x or 2.x may still mention `SettingWithCopyWarning` and `object` dtype for strings.

**Key terms**

| Term | Meaning |
|---|---|
| Series / DataFrame | 1-D labelled array / 2-D labelled table |
| Index | Row labels |
| `loc` / `iloc` | Label-based (slice end included) / position-based (end excluded) |
| NaN | Missing value marker; skipped by default in aggregations |
| Split-apply-combine | What `groupby` does |
| Inner / left / outer join | Keys in both / all left keys / all keys from either |

**Common mistakes**
- Treating `loc` slices like Python slices. `df.loc[10:30]` includes label 30.
- Assuming `mean()` treats NaN as 0. It skips NaN; `fillna(0)` first if zero is really meant.
- Forgetting that `merge` defaults to an inner join and silently drops unmatched rows.
- Using chained assignment to modify a filtered selection. Use `df.loc[mask, col] = value`.

**Exam takeaways**
- Series 1-D, DataFrame 2-D. `loc` label (inclusive), `iloc` position (exclusive).
- NaN is skipped by `sum`, `mean`, `count`; `len` counts all rows.
- `merge` default `how='inner'`; outer = union of keys; `concat` stacks (axis=0 rows, axis=1 columns).
- `apply` default `axis=0` = per column.

---

### Lesson 1.7 · S1.A.3.07 · Library - matplotlib/seaborn plotting basics · `IMPLIED` · P2 · max L2

**Learning objectives**
- Name the parts of a matplotlib figure: Figure, Axes, Axis.
- Recognise the explicit (object-oriented) and implicit (pyplot) interfaces.
- State what seaborn adds and match common plot types to questions.

**Concept**

`[FACT · SRC-233]` In matplotlib, the **Figure** is the whole figure (the canvas that holds everything). An **Axes** is the region where data is plotted; it contains **Axis** objects (the x and y number lines with ticks and labels). There are two interfaces: the explicit, object-oriented style, which creates a Figure and Axes with `fig, ax = plt.subplots()` and calls methods on `ax`; and the implicit `pyplot` style, which calls functions such as `plt.plot()` that act on the "current" Axes. `plt.show()` displays the figure; in a Jupyter notebook it may be unnecessary.

`[FACT · SRC-234]` **seaborn** is a library for making statistical graphics in Python. It builds on top of matplotlib and integrates closely with pandas data structures. Its figure-level functions include `relplot` (relationships, such as scatter and line plots), `displot` (distributions) and `catplot` (categorical comparisons).

**How it works** `[ILLUSTRATIVE]` (structure checked with matplotlib 3.11)

```python
import matplotlib.pyplot as plt
fig, ax = plt.subplots()                    # one Figure, one Axes
ax.plot([1, 2, 3], [4, 5, 6])               # line plot on that Axes
ax.set_title('Deposits'); ax.set_xlabel('Month'); ax.set_ylabel('Rs crore')
plt.show()

fig, axes = plt.subplots(2, 3)              # a 2 x 3 grid: axes.shape == (2, 3)
```

`[DESIGN]` Choosing a chart, at the level an exam can ask:

| Question about the data | Common plot | matplotlib / seaborn |
|---|---|---|
| How does a value change over time? | Line | `ax.plot`, `sns.relplot(kind='line')` |
| Are two numeric variables related? | Scatter | `ax.scatter`, `sns.relplot` |
| How is one numeric variable distributed? | Histogram, KDE | `ax.hist`, `sns.displot` |
| How do groups compare? | Bar, box plot | `ax.bar`, `ax.boxplot`, `sns.catplot` |

`[EXPLANATION]` M04 (data preprocessing and EDA) uses these plots to explore data; this lesson only covers the library vocabulary.

**Key terms**

| Term | Meaning |
|---|---|
| Figure | The whole canvas |
| Axes | One plotting region inside the Figure (a figure can have many) |
| Axis | The x or y number line of an Axes |
| pyplot | `matplotlib.pyplot`, the implicit, state-based interface |
| seaborn | Statistical plotting library on top of matplotlib, pandas-aware |

**Common mistakes**
- Confusing Axes (a plot region) with Axis (one number line).
- Thinking seaborn replaces matplotlib. It is built on matplotlib.
- Thinking `plt.subplots(2, 3)` returns one Axes. It returns a Figure and a 2 × 3 array of Axes.

**Exam takeaways**
- Figure ⊃ Axes ⊃ Axis.
- `fig, ax = plt.subplots()` = explicit style; `plt.plot()` = implicit pyplot style.
- seaborn = statistical graphics built on matplotlib, works directly with DataFrames.

---

### Lesson 1.8 · S1.A.3.08 · Library - scikit-learn API: fit/predict/transform, train_test_split, Pipeline, preprocessing, model_selection · `IMPLIED` · P2 · max L4

**Learning objectives**
- Describe estimators, transformers and predictors, and what `fit`, `transform`, `fit_transform` and `predict` do.
- Use `train_test_split` and explain `test_size`, `random_state` and `stratify`.
- Explain how a Pipeline prevents data leakage, and diagnose leakage in a described workflow.

**Concept: the estimator API**

`[FACT · SRC-229]` In scikit-learn, models and preprocessing steps are **estimators**, each with a `fit` method. The input `X` has shape `(n_samples, n_features)`: one row per sample, one column per feature; `y` holds the targets. After fitting, a model can `predict` new data. A **transformer** is an estimator with a `transform` method, such as `StandardScaler`.

`[FACT · SRC-232]` `fit` returns the fitted estimator itself, which allows method chaining. `fit_transform` fits a transformer and returns the transformed training data; its output should have the same shape as `.fit(X).transform(X)`, and one reason to have it is that doing both together can be more efficient. `predict` makes a prediction for each sample. A **predictor** is an estimator that supports `predict`.

**How it works** `[DERIVED]` (checked with scikit-learn 1.9)

```python
from sklearn.preprocessing import StandardScaler
sc = StandardScaler()
sc.fit_transform([[0], [10]])   # [[-1.], [1.]]   learns mean 5 and std 5 from these rows
sc.mean_                        # [5.]
sc.transform([[20]])            # [[3.]]           (20 - 5) / 5, using the LEARNED mean and std
```

`[EXPLANATION]` `fit` learns from data (here a mean and a standard deviation). `transform` applies what was learned. New data is transformed with the statistics learned during fitting, not its own; that is the key to avoiding leakage.

**Concept: splitting data**

`[FACT · SRC-230]` `train_test_split` splits arrays into random train and test subsets. `test_size` can be a fraction (proportion of the data for the test set) or an integer (number of test samples); if neither `test_size` nor `train_size` is given, the test size is 0.25. `random_state` controls the shuffling; passing an integer makes the split reproducible. `shuffle` defaults to True. `stratify=y` splits so that class proportions are preserved. The documentation's example unpacks the result as `X_train, X_test, y_train, y_test`.

```python
X_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)
# with 20 samples: X_train (15, 2), X_test (5, 2)   default test_size 0.25
```

**Concept: Pipelines and leakage**

`[FACT · SRC-231]` A `Pipeline` is a sequence of data transformers with an optional final predictor. Intermediate steps must implement `fit` and `transform`; the final step only needs `fit`. Fitting a pipeline fits each transformer in turn, transforms the data, and finally fits the last estimator on the transformed data. A step's parameter is addressed as `stepname__parameter` (for example `clf__C`). `make_pipeline` builds one with automatic step names.

`[FACT · SRC-232]` **Data leakage** is when knowledge of the test data is included in training, so that generalisation performance is over-estimated; a typical cause is applying a transformer to the entire dataset rather than to each training portion. `[FACT · SRC-229]` Pipelines help prevent this. `[FACT · SRC-048]` The scikit-learn pitfalls guide gives the same advice: fit preprocessing on the training data only. `[FACT · SRC-229]` `cross_validate` evaluates a model by cross-validation, with 5 folds by default; `[FACT · SRC-050]` cross-validation is covered in depth in its own user guide.

**Worked example (diagnosing leakage, L4)** `[ILLUSTRATIVE]`

| Workflow | Leak? | Why |
|---|---|---|
| Scale all 10,000 rows, then split, then train | Yes | The scaler's mean and std include test rows |
| Split, fit scaler on train, transform train and test, train | No | Test rows only transformed with training statistics |
| `make_pipeline(StandardScaler(), LogisticRegression())` passed to `cross_validate` | No | The scaler is refitted inside each training fold |
| Select the 20 "best" features using all rows, then cross-validate | Yes | Feature selection saw the test folds' targets |

`[EXPLANATION]` The test is always the same: did anything learned from the evaluation rows influence the fitted model? If yes, the score is optimistic.

**Key terms**

| Term | Meaning |
|---|---|
| Estimator | Any object with `fit` |
| Transformer | Estimator with `transform` (scalers, encoders, imputers) |
| Predictor | Estimator with `predict` (classifiers, regressors) |
| `fit_transform` | Fit then transform the same data, in one call |
| `random_state` | Seed that makes shuffling reproducible |
| `stratify` | Keep class proportions the same in both splits |
| Pipeline | Chain of transformers ending in an optional estimator, fitted as one |
| Data leakage | Test information reaching training, inflating scores |

**Common mistakes**
- Calling `fit_transform` on the test set. Fit on training data; only `transform` the test set.
- Thinking `random_state` improves accuracy. It only makes runs repeatable.
- Thinking `X` is `(n_features, n_samples)`. Rows are samples.
- Preprocessing the whole dataset "once, for convenience" before cross-validation.

**Exam takeaways**
- `fit` learns, `transform` applies, `predict` outputs; `fit` returns the estimator.
- `train_test_split`: default test share 0.25 when no size is given; order `X_train, X_test, y_train, y_test`.
- Pipeline: transformers then estimator; refits preprocessing inside each fold; prevents leakage.
- Parameter names inside a pipeline: `step__param`.

---
### Lesson 1.9 · S1.A.3.09 · Library - deep learning frameworks awareness (PyTorch, TensorFlow/Keras) · `IMPLIED` · P2 · max L2

**Learning objectives**
- Say what a tensor is and how it relates to a NumPy array.
- Recognise the building blocks of a PyTorch training workflow.
- Recognise the Keras workflow (`compile`, `fit`, `evaluate`, `predict`) and its multi-backend design.

**Concept: tensors**

`[FACT · SRC-236]` A **tensor** is a specialised data structure very similar to arrays and matrices. Tensors are similar to NumPy's ndarrays, except that tensors can run on GPUs or other hardware accelerators, and they are optimised for **automatic differentiation** (computing gradients automatically, which training needs). A tensor's attributes describe its shape, its datatype and the **device** on which it is stored. Tensors on the CPU and NumPy arrays can share the same underlying memory, so changing one changes the other.

**Concept: the PyTorch workflow**

`[FACT · SRC-235]` In PyTorch, a `Dataset` stores the samples and their labels, and a `DataLoader` wraps an iterable around the `Dataset` (it serves the data in batches). A model is a class that inherits from `nn.Module`; its `forward` method specifies how data passes through the network. Training needs a **loss function** and an **optimizer**. The quickstart picks the current accelerator if one is available, otherwise the CPU. Each training step computes the prediction error (loss), back-propagates it with `loss.backward()`, updates the parameters with `optimizer.step()` and resets gradients with `optimizer.zero_grad()`. A common way to save a model is to save its internal state dictionary (the parameters); the quickstart calls `model.eval()` before testing.

```python
# Shape of a PyTorch training step (illustrative, not runnable on its own)
for X, y in dataloader:
    pred = model(X)              # forward pass
    loss = loss_fn(pred, y)      # how wrong?
    loss.backward()              # gradients by automatic differentiation
    optimizer.step()             # update parameters
    optimizer.zero_grad()        # clear gradients for the next batch
```

**Concept: Keras**

`[FACT · SRC-237]` `[VERSIONED as of 2026-12-05]` **Keras 3** is a deep learning framework that works with TensorFlow, JAX and PyTorch interchangeably as its **backend**; the backend must be configured before Keras is imported. Models can be built with the Sequential API, the Functional API (described as the most typical) or by subclassing. `compile()` specifies the optimizer, the loss function and the metrics to monitor; `fit()` trains (optionally holding back a validation split); `evaluate()` scores the model on test data; `predict()` returns predictions.

| | PyTorch | Keras |
|---|---|---|
| Core idea | Write the training loop yourself (explicit) | `compile` then `fit` (high-level) |
| Model | Subclass `nn.Module`, define `forward` | Sequential / Functional / subclassing |
| Data | `Dataset` + `DataLoader` | Arrays or datasets passed to `fit` |
| Backend | Itself | TensorFlow, JAX or PyTorch (Keras 3) |

`[EXPLANATION]` Neural networks themselves (layers, activation functions, backpropagation) are taught in the deep learning modules. Here you only need to recognise which library object does which job.

**Key terms**

| Term | Meaning |
|---|---|
| Tensor | Array-like structure that can live on a GPU and supports automatic differentiation |
| Device | Where a tensor lives: CPU or an accelerator such as a GPU |
| Automatic differentiation | Gradients computed automatically from the operations performed |
| `nn.Module` / `forward` | PyTorch model base class / method defining the computation |
| `compile` / `fit` | Keras: configure optimizer, loss, metrics / train |

**Common mistakes**
- Saying tensors and ndarrays are identical. Tensors add accelerator support and automatic differentiation.
- Saying Keras only runs on TensorFlow. Keras 3 supports TensorFlow, JAX and PyTorch backends.
- Forgetting `zero_grad()` in a PyTorch loop; gradients would otherwise accumulate across batches.

**Exam takeaways**
- Tensor ≈ ndarray + GPU + autograd.
- PyTorch: `Dataset`/`DataLoader`, `nn.Module` + `forward`, loss, optimizer, `backward` → `step` → `zero_grad`.
- Keras: `compile(optimizer, loss, metrics)` → `fit` → `evaluate` → `predict`; Keras 3 is multi-backend.

---

### Lesson 1.10 · S1.A.3.10 · Library - Hugging Face transformers / datasets awareness · `IMPLIED` · P2 · max L2

**Learning objectives**
- Explain what the transformers `pipeline` does and what its `task`, `model` and `device` arguments control.
- Explain what the datasets library provides, and the difference between a `Dataset` and a `DatasetDict`.

**Concept: transformers pipeline**

`[FACT · SRC-238]` In the Hugging Face transformers library, `pipeline` is a simple inference API for many machine learning tasks that works with any model from the Hugging Face Hub. You choose the job with the `task` argument (for example `"text-generation"`). Each task is configured with a default pretrained model and preprocessor, which you can override with the `model` argument (a Hub model name). If `device` is left unset, the pipeline places the model on the first available accelerator and falls back to the CPU; `device=0` means the first GPU. Several inputs can be passed as a list; batching (`batch_size`) is disabled by default because it may or may not improve speed.

```python
from transformers import pipeline
clf = pipeline(task="sentiment-analysis")        # default model for the task
clf(["Loan approved quickly", "App keeps crashing"])
```

`[ILLUSTRATIVE]` The task name and inputs are examples; the output is a list of labels and scores whose exact values depend on the default model, so none is shown.

`[FACT · SRC-058]` Text must be converted into tokens before a transformer model can use it; M09 Bridge 0.7 introduced tokens and tokenisation, and the full lesson is in M08. `[EXPLANATION]` A pipeline hides that step: it runs the tokenizer, the model and the post-processing for you.

**Concept: datasets**

`[FACT · SRC-239]` The datasets library loads datasets from the Hub with `load_dataset(name, split=...)`. A **split** is a subset such as `train` or `test`. Asking for one split returns a `Dataset` (with `features` and `num_rows`); leaving `split` out returns a `DatasetDict` holding all the splits. Some datasets have several **configurations** (sub-datasets), and you must name one or a `ValueError` is raised. `[FACT · SRC-239]` The library describes itself as backed by the Apache Arrow format, for fast processing of large datasets.

```python
from datasets import load_dataset
ds = load_dataset("cornell-movie-review-data/rotten_tomatoes", split="train")  # a Dataset
dd = load_dataset("cornell-movie-review-data/rotten_tomatoes")                 # a DatasetDict
```

**Key terms**

| Term | Meaning |
|---|---|
| Hugging Face Hub | Online hub of shared models and datasets |
| `pipeline(task=...)` | One-call inference: preprocessing + model + post-processing |
| Default model | The model a task uses when you do not pass `model=` |
| `Dataset` / `DatasetDict` | One split / all splits keyed by name |
| Configuration | A named sub-dataset that must be chosen explicitly |

**Common mistakes**
- Thinking `pipeline` trains a model. It runs inference with a pretrained model.
- Thinking a pipeline always needs a model name. Each task has a default.
- Expecting `load_dataset(name)` without `split` to return one table. It returns a `DatasetDict`.

**Exam takeaways**
- transformers `pipeline`: pick a `task`; optional `model` from the Hub; `device` auto-selects an accelerator if available.
- datasets `load_dataset`: `split=` → `Dataset`; no split → `DatasetDict`.

---

### Lesson 1.11 · S1.A.3.11 · Library - requests / FastAPI / Flask awareness for APIs · `IMPLIED` · P2 · max L2

**Learning objectives**
- Use requests vocabulary: `get`, `post`, `params`, `json`, `status_code`, `raise_for_status`, `timeout`.
- Recognise a minimal FastAPI app and a minimal Flask app, and what each framework provides.
- Say which library calls an API and which ones build one.

**Concept: calling an API with requests**

`[FACT · SRC-240]` `[VERSIONED as of 2026-12-05]` requests sends HTTP requests: `requests.get(url)` and `requests.post(url, data=...)`. Query-string parameters go in a dictionary passed as `params` (keys whose value is `None` are left out). `r.status_code` gives the HTTP status code, `r.text` the decoded body, and `r.json()` decodes a JSON body (it raises an exception if decoding fails). A successful `r.json()` does **not** mean the request succeeded: some servers send JSON error details with a 500 status, so check `r.status_code` or call `r.raise_for_status()`, which raises an `HTTPError` for 4XX client and 5XX server errors. `json=payload` encodes a dictionary as the JSON request body. **If no `timeout` is given, requests do not time out**, and the documentation says nearly all production code should set one, or the program can hang indefinitely.

```python
import requests
r = requests.get("https://api.example.com/rates", params={"ccy": "USD"}, timeout=5)
r.raise_for_status()          # stop here on 4XX / 5XX
rates = r.json()
```

`[ILLUSTRATIVE]` The URL is invented.

**Concept: building an API with FastAPI or Flask**

`[FACT · SRC-241]` FastAPI is a web framework for building APIs with Python based on standard Python type hints. It uses Starlette for the web parts and Pydantic for the data parts, so request data declared with types (for example a Pydantic `BaseModel`) is validated automatically, with clear errors when it is invalid. `[FACT · SRC-242]` A minimal app creates `app = FastAPI()` and decorates a function with `@app.get("/")`, which tells FastAPI the function handles GET requests to path `/`; the function can be `async def` or plain `def`. FastAPI generates an **OpenAPI** schema for the API (at `/openapi.json`) and serves interactive documentation at `/docs` (Swagger UI) and `/redoc` (ReDoc). `fastapi dev` runs a development server and `fastapi run` is for production.

`[FACT · SRC-243]` Flask: a minimal app creates `app = Flask(__name__)` and uses the `route()` decorator to bind a function to a URL. By default a route answers only GET requests; the `methods` argument (for example `methods=['GET', 'POST']`) adds others. Returning a `dict` or `list` from a view produces a JSON response (a shortcut for `jsonify()`). Request data is available through the global `request` object (`request.method`, `request.form`). It runs with `flask --app hello run`; the built-in server is meant for development, and debug mode must never be used in production because its debugger allows executing arbitrary code from the browser.

```python
# FastAPI                                  # Flask
from fastapi import FastAPI                from flask import Flask
app = FastAPI()                            app = Flask(__name__)

@app.get("/health")                        @app.route("/health")
def health():                              def health():
    return {"status": "ok"}                    return {"status": "ok"}
```

| | requests | FastAPI | Flask |
|---|---|---|---|
| Role | Client: calls APIs | Server: builds APIs | Server: builds web apps and APIs |
| Key idea | `get`/`post`, `timeout`, `raise_for_status` | Type hints + Pydantic validation, automatic OpenAPI docs | `@app.route`, GET-only by default, dict → JSON |

`[EXPLANATION]` In a data science team, requests typically fetches data from an internal or external service, while FastAPI or Flask wraps a trained model so other systems can send it inputs and receive predictions.

**Key terms**

| Term | Meaning |
|---|---|
| HTTP status code | 2XX success, 4XX client error, 5XX server error |
| `raise_for_status()` | Raises `HTTPError` on 4XX/5XX |
| `timeout` | Seconds to wait for the server; none set means wait forever |
| Path operation | FastAPI term for a decorated handler such as `@app.get("/")` |
| OpenAPI / Swagger UI | Standard API description / interactive docs page FastAPI serves at `/docs` |
| Pydantic | Library FastAPI uses to validate typed data |

**Common mistakes**
- Assuming requests has a default timeout. It has none.
- Treating a decoded JSON body as proof of success. Check the status code.
- Thinking a Flask route accepts POST by default. Only GET, unless `methods` says otherwise.
- Running Flask's debug server in production.

**Exam takeaways**
- requests = client; FastAPI and Flask = servers.
- requests: no timeout unless set; `raise_for_status()` for 4XX/5XX; `params` for query strings, `json=` for a JSON body.
- FastAPI: type hints + Pydantic validation, automatic docs at `/docs`. Flask: `@app.route`, GET by default, returning a dict gives JSON.

---

> **Optional · Beyond syllabus · S1.A.3.12 · Python async/await and asyncio** · ENRICHMENT · P4 · recognition only (max L2)
>
> This topic is classified ENRICHMENT: it is beyond the DM syllabus bullets. It is **not required for DM readiness**, carries no practice questions, and is excluded from the readiness score. It is included because Lesson 1.11 shows FastAPI handlers written with `async def`.
>
> `[FACT · SRC-244]` asyncio is a library to write concurrent code using the `async`/`await` syntax, and is often a perfect fit for IO-bound and high-level structured network code. A coroutine is defined with `async def`, it pauses at `await` (for example `await asyncio.sleep(1)`), and a program starts the top-level coroutine with `asyncio.run(main())`.
> Recognition-level takeaway: `async def` + `await` let one thread juggle many waiting I/O tasks; it is not a way to speed up CPU-heavy maths.

---

### Unit 1 comparisons

| Pair | Difference |
|---|---|
| list vs tuple | Mutable vs immutable; both ordered and allow duplicates |
| set vs dict | Unique items vs unique keys mapped to values |
| `append` vs `extend` | One item (even a list) vs each item of an iterable |
| alias vs shallow copy vs deep copy | Same object vs new outer object sharing inner ones vs new everything |
| `is` vs `==` | Same object vs equal value |
| `find` vs `index` | -1 when missing vs `ValueError` |
| `'w'` vs `'a'` | Erase and write vs add to the end |
| module vs package | One `.py` file vs directory of modules (dotted names) |
| list vs ndarray | Heterogeneous, Python loops vs homogeneous, vectorised C loops |
| `axis=0` vs `axis=1` | One result per column vs one per row (2-D) |
| `loc` vs `iloc` | Labels, end included vs positions, end excluded |
| inner vs outer merge | Keys in both vs keys in either |
| Figure vs Axes | Whole canvas vs one plotting region |
| `fit` vs `transform` vs `predict` | Learn vs apply learned preprocessing vs output predictions |
| PyTorch vs Keras | Explicit training loop vs `compile`/`fit`; Keras 3 runs on TensorFlow, JAX or PyTorch |
| `Dataset` vs `DatasetDict` | One split vs all splits |
| requests vs FastAPI/Flask | Calls APIs vs builds them |

### Unit 1 misconceptions checklist

- [ ] "`b = a` copies the list." No: alias.
- [ ] "A slice copies nested lists too." No: one level only.
- [ ] "`{}` is an empty set." No: empty dict.
- [ ] "`s.replace(...)` changes `s`." No: strings are immutable; a new string is returned.
- [ ] "`with` only works for files." No: any context manager.
- [ ] "A virtual environment is a virtual machine." No: a folder with its own packages.
- [ ] "Broadcasting compares shapes from the left." No: from the trailing dimension.
- [ ] "`df.loc[1:3]` excludes label 3." No: `loc` slices include the end label.
- [ ] "`mean()` counts NaN as zero." No: NaN is skipped.
- [ ] "Scaling the whole dataset before splitting is harmless." No: data leakage.
- [ ] "Keras needs TensorFlow." Not in Keras 3.
- [ ] "requests times out by default." No: it waits forever unless `timeout` is set.

### Banking applications `[ILLUSTRATIVE]`

- **Transaction files:** read a daily CSV of transactions with `with open(...)` or `pd.read_csv`, strip and split fields, and format amounts with f-strings such as `f"{amt:,.2f}"`.
- **Branch summaries:** `df.groupby('branch')['amount'].sum()` for deposits per branch; merge with a branch master table using a left join so branches with no transactions still appear.
- **Missing data:** income fields left blank in loan applications become NaN; know that `mean()` skips them before reporting an average.
- **Model reproducibility:** pin library versions in `requirements.txt` so a credit-scoring model can be rebuilt exactly for audit.
- **Leakage-safe credit models:** wrap scaling and a classifier in a Pipeline so cross-validation scores are honest.
- **Serving a model:** a FastAPI endpoint receives a loan application as JSON, validated by a Pydantic model, and returns a score; another system calls it with requests, a timeout and `raise_for_status()`.

### Unit 1 self-check (for your own understanding, not scored)

1. What is `'BANKING'[1:4]`? *('ANK'.)*
2. After `a = [[1], [2]]; b = a[:]; a[0].append(5)`, what is `b`? *([[1, 5], [2]].)*
3. Do shapes (5, 1) and (3,) broadcast? To what shape? *(Yes: (5, 3).)*
4. A DataFrame has index 0 to 9. How many rows does `df.loc[2:5]` return, and `df.iloc[2:5]`? *(4 and 3.)*
5. Why fit a scaler only on the training split? *(So no test information leaks into training.)*
6. Which Flask route argument allows POST? *(`methods=['GET', 'POST']`.)*

### Unit 1 revision summary

- **Containers:** list (mutable, ordered), tuple (immutable), set (unique), dict (key → value). Slices exclude the end; `[::-1]` reverses; `append` vs `extend`; set `- | & ^`.
- **Copying:** assignment binds; shallow copy = one level (slice, `copy.copy`); deep copy = all levels. `is` identity, `==` value.
- **Strings and files:** methods return new strings; `find` -1 vs `index` error; f-string format specs; `'w'` erases; `with` always runs cleanup.
- **Modules:** module = file; package = directory; `__name__ == "__main__"`; venv + `pip freeze` / `pip install -r`.
- **NumPy:** homogeneous ndarray; shape/ndim/size/dtype; `axis=0` per column; broadcasting from the right (equal or 1).
- **pandas:** Series/DataFrame; `loc` inclusive labels, `iloc` exclusive positions; NaN skipped; groupby = split-apply-combine; merge default inner; Copy-on-Write in pandas 3.0.
- **Plots:** Figure ⊃ Axes ⊃ Axis; seaborn on top of matplotlib.
- **scikit-learn:** fit/transform/predict; `train_test_split` (0.25 default test share); Pipeline prevents leakage.
- **Deep learning:** tensors (GPU, autograd); PyTorch loop; Keras compile/fit, multi-backend.
- **Hugging Face:** `pipeline(task=...)`; `load_dataset` → Dataset or DatasetDict.
- **APIs:** requests (client; set `timeout`); FastAPI (type hints, Pydantic, `/docs`); Flask (`route`, GET default).

---

## Module M02 final revision sheet (one page)

| Topic | Remember |
|---|---|
| Containers | list mutable; tuple immutable; set unique, `set()` for empty; dict keys hashable |
| Slicing | Start in, end out; negative from -1; `[::k]` step; `[::-1]` reverse |
| Lists | `append` one item; `extend` each item; `+` new list |
| Sets | `-` difference, `\|` union, `&` intersection, `^` symmetric difference |
| Copying | Assignment binds; slice/`copy.copy` shallow; `copy.deepcopy` deep |
| Identity | `is` same object; `==` same value |
| Strings | Immutable; `split()` whitespace; `join` on separator; `find` -1, `index` ValueError |
| f-strings | `{x:.2f}`, `{x:,}`, `{x:.1%}`, `{s:>8}` |
| Files | `'r'` default, `'w'` erases, `'a'` appends; `with` closes even on error |
| Modules | File = module; directory + `__init__.py` = package; `__main__` guard |
| venv / pip | Isolated per project; `pip freeze > requirements.txt`; `pip install -r` |
| NumPy | Homogeneous; `shape` tuple; `axis=0` per column; broadcast right-aligned, equal or 1 |
| pandas select | `loc` labels (end in); `iloc` positions (end out); boolean masks |
| pandas NaN | Skipped by sum/mean/count; `isna`, `dropna`, `fillna` |
| pandas combine | groupby split-apply-combine; merge default inner; concat stacks |
| pandas 3.0 | Copy-on-Write; no chained assignment; use `df.loc[mask, col] = v` |
| Plotting | Figure ⊃ Axes ⊃ Axis; `plt.subplots()`; seaborn relplot/displot/catplot |
| scikit-learn | fit learns; transform applies; predict outputs; X is (n_samples, n_features) |
| Splitting | `train_test_split` default test 0.25; `random_state` repeatable; `stratify` keeps proportions |
| Pipeline | Transformers then estimator; `step__param`; prevents leakage |
| Deep learning | Tensor = array + GPU + autograd; PyTorch backward/step/zero_grad; Keras compile/fit |
| Hugging Face | `pipeline(task, model, device)`; `load_dataset` split → Dataset, none → DatasetDict |
| APIs | requests no default timeout, `raise_for_status`; FastAPI type hints + `/docs`; Flask GET default |

## Sources cited in this module

All IDs resolve in `academic-handoff/source_register.csv` (SRC-001, SRC-045, SRC-048, SRC-050, SRC-058, SRC-200, SRC-202, SRC-216) or, for the new sources SRC-217 to SRC-244, in `m02_source_additions.csv` until they are merged into the register. See `m02_content_manifest.json` → `sources` for what each supports and how it was accessed.

*End of module M02 notes.*
