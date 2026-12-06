# Module M01: Programming Fundamentals: Constructs, OOP and Data Structures (learning notes)

**Course:** SBI Deputy Manager (Data Scientist) personal study course, Professional Knowledge paper
**Module:** M01. Position 1 of 21 in the canonical order and first module of Phase 2 in the recommended study sequence (see `course_structure.md` §5.2)
**Official scope:** Section i, subsection S1.A: bullets S1.A.1 and S1.A.2 (36 microtopics)
**Version:** module v1.0 (draft), 5 December 2026. Written to the M09 pilot standard (study-first, labelled evidence, DM depth only). Version-dependent Python facts are dated "as of 2026-12-05".
**Status:** DRAFT_FOR_REVIEW. The academic package v1.1.1 governs. The official SBI syllabus (SRC-001) is the final authority.

---

## How to use these notes

1. **Start at Lesson 1.1.** This module assumes no programming background. Every term is defined the first time it is used, and every code example is followed by a plain-language reading of what it does. You do not need to install anything to study it; running the examples in any Python 3 interpreter is helpful but optional.
2. **Study one lesson at a time.** Each lesson is one microtopic and carries its ID, for example `S1.A.1.05`. Each lesson states what to learn, explains the idea, works an example, lists key terms and common mistakes, and ends with exam takeaways.
3. **Finish the unit.** Each unit (one official bullet) ends with a comparison table, a misconceptions checklist, banking applications, an unscored self-check and a revision summary.
4. **Only then practise.** Open `m01_practice_questions.json` and take the practice set for that unit. Check answers in `m01_answer_key.md` only after you finish the set.
5. **Log every miss** with an error tag (`CONCEPT_GAP`, `CONFUSION_BETWEEN_SIMILAR_TERMS`, `MISREAD_QUESTION`, `CALCULATION_SLIP`, `TIME_PRESSURE_GUESS`, `OVERTHINKING_CHANGED_CORRECT`, `OUT_OF_SYLLABUS_UNKNOWN`). These tags come from `revision_rules.json`.

**References to other modules.** When a lesson mentions another module (for example "NumPy in M02"), it is a pointer for context only. M01 has no prerequisite module: everything it uses is taught here.

### Label legend

Every block of teaching text carries one of these labels, so you can always tell what is sourced and what is the author's explanation.

| Label | Meaning |
|---|---|
| `[FACT · SRC-xxx]` | Stated in the cited source, which was actually inspected. IDs resolve in `academic-handoff/source_register.csv` or, for SRC-200 onward, in `m01_source_additions.csv` until they are merged. |
| `[EXPLANATION]` | The author's teaching explanation. It is consistent with the cited sources, but the wording, analogy or simplification is the author's own. |
| `[ILLUSTRATIVE]` | An invented example: the code, numbers, names and scenarios are made up for teaching. They are not real data or claims about SBI. |
| `[DERIVED]` | A result worked out from sourced rules (for example, tracing code by applying the documented operator rules). Every code output shown was also checked by running it in CPython 3. |
| `[VERSIONED as of 2026-12-05]` | A fact that depends on the Python version. Re-check before relying on it. |
| `[DESIGN]` | A course choice, not a fact about the exam. |
| `[HYPOTHESIS]` | An untested inference about the SBI exam. |
| `[FLAG]` | The point is not fully supported by an inspected source, or the term is used differently by different authors. Treat it with caution. |

**Classification badges.** Each lesson heading shows the package classification: `EXPLICIT` (term named in the DM bullet), `IMPLIED` (a necessary part of a named term) and `SUPPORTING` (needed background, not named for DM). Two microtopics in this module are classified ENRICHMENT (beyond the syllabus); they appear in clearly marked optional boxes, carry no practice questions and do not count toward readiness.

**Why Python.** `[FACT · SRC-001]` The DM bullets name "programming concepts" and "Object-Oriented Programming concepts" without naming a language; the separate bullet S1.A.3 ("Python fundamentals and commonly used libraries for data handling and AI/ML") names Python. `[DESIGN]` The package microtopics for S1.A.1 and S1.A.2 use Python as the working language (for example `S1.A.1.02` lists Python's int, float, complex, bool, str and NoneType), so these notes teach the concepts language-neutrally first and then show them in Python. Where Python behaves differently from languages such as C or Java (integer division, method overloading, access control), the difference is stated, because external papers in the analysed set often use C-like code.

### Exam facts that frame this module

- `[FACT · SRC-001]` The Professional Knowledge paper has 60 questions, 100 marks and 75 minutes. Section i ("Programming, Data Science & Machine Learning Fundamentals") has 15 questions and 25 marks. There is no negative marking and no calculator.
- `[DERIVED]` 75 minutes for 60 questions gives 75 seconds per question, so output-tracing questions must be solvable by hand in about a minute.
- `[FACT · research_findings.md §3 and external_question_analysis.csv]` Of the analysed external papers (GATE DA, NIELIT/ICERT/STQC Scientist B, ISRO), Section i topics have the most precedent. In this module the densest clusters are recursion tracing (9 direct questions on `S1.A.1.13`), binary-tree traversals (6 direct on `S1.A.2.14`), stack applications such as postfix conversion (5 direct on `S1.A.2.10`) and sorting complexity (15 related on `S1.A.2.19`). These papers are pattern evidence only. They are not SBI papers and their answers are not used as keys.
- `[HYPOTHESIS H-14]` DM questions on this module will mostly be definitional, output-tracing and complexity-comparison items at levels L1 to L3. These notes still teach up to each microtopic's ceiling in `microtopics.csv` (L4 for some), because the ceilings are the package rule.
- `[DESIGN]` SBI publishes no topic weightage. Nothing in these notes claims how many questions a topic will get.

---

## Module map

| Unit | Official bullet (verbatim, SRC-001) | Lessons (microtopic IDs, in teaching order) | Est. minutes (package) |
|---|---|---|---|
| 1 | S1.A.1 "Programming concepts, data types, operators, control structures, functions and exception handling" | S1.A.1.01 to .15, then (.16 optional, beyond syllabus) | 240 + 6 optional |
| 2 | S1.A.2 "Object-Oriented Programming concepts and basic data structures" | S1.A.2.01 to .07 (OOP), .17 (supporting), .08 to .16 (data structures), (.20 optional), .18, .19 (supporting) | 230 core + 50 supporting + 6 optional |
| | **Total** | **36 microtopics**: 31 core (8 explicit, 23 implied), 3 supporting (S1.A.2.17, .18, .19), 2 optional enrichment (S1.A.1.16, S1.A.2.20) | **470 core + 50 supporting + 12 optional = 532** |

`[DESIGN]` **Why the teaching order differs from ID order in Unit 2.** The package numbers microtopics by bullet, not by teaching order. Big-O notation (`S1.A.2.17`, supporting) is taught straight after the OOP lessons and before the data-structure lessons, because every data-structure lesson compares the cost of operations ("append is O(1), insert at the front is O(n)") and that comparison needs Big-O first. Search and sorting (`S1.A.2.18`, `S1.A.2.19`, supporting) come last because they use arrays, trees and heaps. IDs and classifications are unchanged.

`[DESIGN]` Suggested schedule at 15.5 hours a week (35-minute weekday lesson block from the package plan): Unit 1 over 6 to 7 weekday blocks, Unit 2 over 7 to 8, then the two practice sets in the 25-minute practice blocks. Roughly three weeks of weekday lesson time for the whole module; weekend blocks can absorb the practice and revision.

---
## Unit 1. Programming concepts, data types, operators, control structures, functions and exception handling (S1.A.1)

**Official bullet (verbatim, SRC-001):** "Programming concepts, data types, operators, control structures, functions and exception handling"

### Unit learning objectives

By the end of this unit you should be able to:

1. Name the main programming paradigms and explain how compiled and interpreted execution differ, including where Python sits.
2. Identify Python's basic data types, say which are mutable, and predict what happens when two names refer to the same object.
3. Evaluate expressions by hand using operator precedence, floor division, modulo, bitwise operators and short-circuit logic.
4. Trace loops and nested loops, and count how many times a statement runs.
5. Write and read functions with positional, keyword, default, `*args` and `**kwargs` parameters, and resolve names with the LEGB rule.
6. Trace a recursive function and count its calls.
7. Predict which `try`, `except`, `else` and `finally` blocks run.

### The big picture

```mermaid
flowchart LR
    A[Source code] --> B{How is it run?}
    B -- compiled ahead of time --> C[Machine code executable]
    B -- interpreted / bytecode VM --> D[Python: bytecode run by the interpreter]
    D --> E[Values and types: int, float, str, list ...]
    E --> F[Operators build expressions]
    F --> G[Control structures choose and repeat]
    G --> H[Functions package logic: parameters, scope, recursion]
    H --> I[Exceptions handle errors at run time]
```

`[EXPLANATION]` Read the diagram left to right. A program is text that must be executed somehow (Lesson 1.1). It manipulates values of different types (Lessons 1.2 to 1.4), combines them with operators (Lessons 1.5 to 1.7), decides and repeats with control structures (Lessons 1.8 and 1.9), packages logic in functions (Lessons 1.10 to 1.14) and copes with errors through exception handling (Lesson 1.15).

---

### Lesson 1.1 · S1.A.1.01 · Programming concepts: paradigms (procedural, object-oriented, functional), compiled vs interpreted execution · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Describe the procedural, object-oriented, functional and declarative styles in one sentence each.
- Explain what "compiled" and "interpreted" mean, and why the line between them is blurry for Python.
- Choose a sensible paradigm for a small described task.

**Concept**

`[FACT · SRC-205]` The Python documentation describes four ways that languages decompose problems:
- **Procedural:** "programs are lists of instructions that tell the computer what to do with the program's input."
- **Declarative:** you write a specification of the problem and the language implementation works out how to compute it. SQL is the standard example.
- **Object-oriented:** programs "manipulate collections of objects. Objects have internal state and support methods that query or modify this internal state."
- **Functional:** a problem is decomposed into a set of functions that ideally "only take inputs and produce outputs", with no internal state affecting the output for a given input.

`[FACT · SRC-205]` Some languages are **multi-paradigm**: Lisp, C++ and Python can all be used in a largely procedural, object-oriented or functional style. Functional style discourages **side effects** (changes that are not visible in a function's return value); a function with no side effects at all is called **purely functional**.

`[FACT · SRC-204]` Python is described as an **interpreted** language, "though the distinction can be blurry because of the presence of the bytecode compiler": source files can be run directly without first building an executable. Interpreted languages "typically have a shorter development/debug cycle than compiled ones, though their programs generally also run more slowly." In CPython, source code is compiled into **bytecode**, an intermediate representation that runs on a virtual machine; bytecode is cached in `.pyc` files and is not expected to be stable between Python releases.

`[EXPLANATION]` A **compiled** language (C is the usual example) is translated ahead of time, as a separate build step, into machine code for a specific processor; you then run the resulting executable. An **interpreted** language is executed by another program, the interpreter, at run time. Python does both in a light way: it compiles to bytecode automatically, then its virtual machine interprets the bytecode. That is why exam options such as "Python is purely compiled to machine code" or "Python has no compilation step at all" are both wrong.

**How it works** `[ILLUSTRATIVE]`

The same task, "total the balances above 1,000", in three styles:

```python
balances = [500, 1500, 2500]

# Procedural: a list of steps that update a running variable
total = 0
for b in balances:
    if b > 1000:
        total = total + b

# Functional: build the answer from functions, no variable is updated step by step
total = sum(b for b in balances if b > 1000)

# Object-oriented: data and the behaviour that uses it live together in an object
class Portfolio:
    def __init__(self, balances):
        self.balances = balances
    def total_above(self, limit):
        return sum(b for b in self.balances if b > limit)

total = Portfolio(balances).total_above(1000)
```

`[EXPLANATION]` Reading it without Python: all three compute 1500 + 2500 = 4000. The procedural version changes `total` at each step. The functional version describes the result as "the sum of the balances above 1,000". The object-oriented version bundles the balances with an operation that uses them.

**Worked example (choosing a style, L4)** `[ILLUSTRATIVE]`

| Task | Sensible style | Why |
|---|---|---|
| A one-off script that renames 20 report files | Procedural | A short sequence of steps; no lasting state worth modelling |
| A system with many account types that share behaviour but differ in interest rules | Object-oriented | State (balance) and behaviour (interest) belong together; subclasses can vary the rule |
| Transforming a list of transactions: filter, convert currency, total | Functional | A pipeline of input → output steps with no shared state is easy to test |
| Asking a database for all customers in a city | Declarative (SQL) | You state *what* you want; the database decides *how* |

**Key terms**

| Term | Meaning |
|---|---|
| Paradigm | A style of structuring a program (procedural, object-oriented, functional, declarative) |
| Multi-paradigm | A language that supports several styles; Python is one |
| Side effect | A change a function makes beyond returning a value (modifying a global, writing a file) |
| Compiled | Translated ahead of time into machine code, then run as an executable |
| Interpreted | Executed at run time by an interpreter, without a separate build step |
| Bytecode | Python's intermediate code, produced automatically and run by the Python virtual machine |

**Common mistakes**
- Treating paradigms as properties of languages only. They are styles; one Python program can mix them.
- Saying "interpreted means no compilation at all". `[FACT · SRC-204]` CPython compiles to bytecode first.
- Saying "interpreted programs run faster". The glossary says they generally run more slowly, in exchange for a shorter development cycle.

**Exam takeaways**
- Procedural = steps; OOP = objects with state and methods; functional = functions without side effects; declarative = say *what*, not *how* (SQL).
- Python is multi-paradigm and is usually called interpreted, but CPython compiles source to bytecode that its virtual machine runs.
- Interpreted: faster edit-run cycle, usually slower execution.

---

### Lesson 1.2 · S1.A.1.02 · Data types: primitive vs composite; Python int, float, complex, bool, str, NoneType · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Distinguish primitive (single value) and composite (collection) types.
- Name Python's built-in scalar types and give one property of each.
- Predict the type and truth value of simple expressions.

**Concept**

`[EXPLANATION]` A **data type** tells the language what kind of value something is and which operations make sense on it. Textbooks often split types into **primitive** types (a single indivisible value: a number, a truth value, a character) and **composite** types (built from several values: arrays, lists, records, dictionaries). In C, `int` and `char` are primitive and an array or `struct` is composite. `[FLAG]` In Python every value is an object, so "primitive" is used loosely there to mean the simple scalar types (int, float, complex, bool, str, None) as opposed to containers (list, tuple, set, dict). Python's `str` is a sequence of characters, so some authors treat it as composite. Exam options usually follow the scalar-vs-container reading.

`[FACT · SRC-202]` Python has three distinct numeric types: **integers** (`int`), **floating-point numbers** (`float`) and **complex numbers** (`complex`). Booleans are a subtype of integers. Integers have **unlimited precision**. Floating-point numbers are usually implemented using `double` in C.

`[FACT · SRC-201]` `bool` is a subtype of `int`: `False` and `True` behave like 0 and 1 in almost all contexts, except that converting them to strings gives `"False"` and `"True"`. `None` is the single value of the type `NoneType`; it signifies the absence of a value, is returned by functions that do not explicitly return anything, and its truth value is false.

`[FACT · SRC-202]` Strings (`str`) are **immutable sequences of Unicode code points**.

`[FACT · SRC-202]` **Truth value testing.** The built-in objects considered false are: the constants `None` and `False`; zero of any numeric type (`0`, `0.0`, `0j`); and empty sequences and collections (`''`, `()`, `[]`, `{}`, `set()`, `range(0)`). Everything else is true by default.

**How it works**

| Type | Example literal | Note |
|---|---|---|
| `int` | `42`, `-7`, `10**30` | No overflow: unlimited precision `[FACT · SRC-202]` |
| `float` | `3.14`, `2.0`, `1e-3` | Usually a C double, so decimals are approximate `[FACT · SRC-202]` |
| `complex` | `3+4j` | `j` marks the imaginary part |
| `bool` | `True`, `False` | Subtype of `int` `[FACT · SRC-201]` |
| `str` | `'SBI'`, `"loan"` | Immutable sequence of characters `[FACT · SRC-202]` |
| `NoneType` | `None` | One value only; falsy `[FACT · SRC-201]` |

**Worked example** `[DERIVED]` (each line checked in CPython 3)

| Expression | Result | Reason |
|---|---|---|
| `type(3+4j)` | `<class 'complex'>` | `j` makes a complex literal |
| `True + True` | `2` | bool behaves like int (1 + 1) |
| `isinstance(True, int)` | `True` | bool is a subtype of int |
| `bool("0")` | `True` | A non-empty string is true, whatever its characters |
| `bool("")` | `False` | Empty string is falsy |
| `bool(0.0)` | `False` | Zero of any numeric type is falsy |
| `type(None)` | `<class 'NoneType'>` | None is the only NoneType value |
| `0.1 + 0.2 == 0.3` | `False` | Binary floating point cannot represent 0.1 exactly |

**Key terms**

| Term | Meaning |
|---|---|
| Primitive (scalar) type | Holds one value: int, float, complex, bool, str (loosely), None |
| Composite type | Built from several values: list, tuple, set, dict, user-defined classes |
| Unlimited precision | Python ints grow as large as memory allows; no overflow |
| Truthiness | Whether a value counts as true or false in a condition |

**Common mistakes**
- Assuming Python ints overflow at 2³¹ − 1 as in C or Java. They do not.
- Thinking `bool("False")` is `False`. Any non-empty string is true.
- Comparing floats with `==` after arithmetic. Compare with a tolerance (for example `math.isclose`).

**Exam takeaways**
- Numeric types: int (unlimited precision), float (C double), complex; bool is a subtype of int.
- Falsy: `None`, `False`, any zero, any empty container. Everything else is truthy.
- `None` is the result of a function with no `return` value.

---

### Lesson 1.3 · S1.A.1.03 · Mutable vs immutable types and their consequences · `IMPLIED` · P2 · max L4

**Learning objectives**
- Define mutable and immutable, and classify the built-in types.
- Predict the effect of changing an object that two names refer to.
- Explain why only immutable (hashable) values can be dictionary keys and set members.

**Concept**

`[FACT · SRC-201]` Every Python object has an **identity**, a **type** and a **value**. The identity never changes once the object is created (think of it as its address in memory); the `is` operator compares identities and `id()` returns an integer for it. Objects whose value can change are **mutable**; objects whose value cannot change after creation are **immutable**. Mutability is determined by the type: numbers, strings and tuples are immutable; lists and dictionaries are mutable.

`[FACT · SRC-204]` For an immutable object, "a new object has to be created if a different value has to be stored". Immutable objects matter wherever a constant hash value is needed, for example as a dictionary key.

`[FACT · SRC-201]` A subtle case: an immutable container such as a tuple can hold a reference to a mutable object. If that inner object changes, the tuple's value appears to change, but the tuple is still immutable because the collection of objects it contains cannot be changed.

`[FACT · SRC-045]` Dictionary keys can be any immutable type; a tuple can be a key only if it contains only strings, numbers or tuples. Lists cannot be keys because they can be modified in place.

**How it works**

`[FACT · SRC-216]` "Variables are simply names that refer to objects. Doing `y = x` doesn't create a copy of the list – it creates a new variable `y` that refers to the same object `x` refers to." With a mutable object, every name that refers to it sees a change; with an immutable object, operations that "change" the value return a new object.

```python
a = [1, 2]
b = a            # b and a name the SAME list
b.append(3)
print(a)         # [1, 2, 3]
print(a is b)    # True

s = "abc"
t = s.upper()    # strings cannot change: upper() returns a NEW string
print(s, t)      # abc ABC
```

`[DERIVED]` Reading it without Python: `b = a` does not copy; `append` changes the one shared list, so `a` shows `[1, 2, 3]`. For the string, `upper()` builds a new string `"ABC"`, and `s` still names the original `"abc"`.

**Worked example (L4: diagnose the bug)** `[ILLUSTRATIVE]`

```python
limits = (1000, [5000])
limits[1].append(9000)
print(limits)          # (1000, [5000, 9000])
limits[0] = 2000       # TypeError: 'tuple' object does not support item assignment
```

`[DERIVED]` The tuple itself cannot be reassigned item by item (`[FACT · SRC-045]` assigning to a tuple item raises `TypeError`), but the list inside it is mutable, so `append` works. A tuple that contains a list is also not hashable, so it cannot be a dictionary key (`[FACT · SRC-204]` immutable containers are hashable only if their elements are hashable).

**Classification table**

| Immutable | Mutable |
|---|---|
| `int`, `float`, `complex`, `bool`, `str`, `tuple`, `frozenset`, `bytes`, `None` | `list`, `dict`, `set`, `bytearray`, most user-defined objects |

**Key terms**

| Term | Meaning |
|---|---|
| Identity | Which object it is; never changes; compared with `is`, shown by `id()` |
| Mutable | Value can change in place (list, dict, set) |
| Immutable | Value cannot change; "changing" creates a new object (int, str, tuple) |
| Aliasing | Two names referring to the same object |
| Hashable | Has a hash that never changes; needed for dict keys and set members `[FACT · SRC-204]` |

**Common mistakes**
- Believing `y = x` copies a list. It creates a second name for the same list (copies are covered in M02, `S1.A.3.02`).
- Believing `s.upper()` changes `s`. Strings are immutable; the method returns a new string.
- Believing "a tuple can never change in any way". Its slots cannot be reassigned, but a mutable object inside it can change.

**Exam takeaways**
- Immutable: numbers, str, tuple, frozenset. Mutable: list, dict, set.
- Assignment binds a name; it never copies.
- Only hashable (in practice immutable) values can be dict keys or set members; a list cannot.

---

### Lesson 1.4 · S1.A.1.04 · Type conversion (implicit vs explicit casting); dynamic vs static typing; strong vs weak typing · `IMPLIED` · P2 · max L4

**Learning objectives**
- Tell implicit conversion from explicit conversion (casting), with Python examples.
- Explain dynamic vs static typing and where Python sits.
- Explain strong vs weak typing and why these terms need care.

**Concept**

`[FACT · SRC-202]` **Implicit conversion in Python arithmetic.** When a binary arithmetic operator has operands of different built-in numeric types, "the operand with the 'narrower' type is widened to that of the other": if either argument is complex or float, the other is converted; otherwise both are ints and no conversion is needed. So `3 + 2.0` gives the float `5.0`.

`[FACT · SRC-202]` **Explicit conversion (casting).** The constructors `int()`, `float()` and `complex()` produce numbers of a specific type. `[FACT · SRC-210]` For a floating-point number, `int()` **truncates towards zero**: `int(3.9)` is 3 and `int(-3.9)` is −3.

`[EXPLANATION]` **Static vs dynamic typing.** In a *statically* typed language (C, Java) a variable's type is declared or inferred before the program runs and the compiler rejects type mismatches. In a *dynamically* typed language (Python, JavaScript) types belong to values, not to names; a name can refer to an int now and a str later, and type errors appear at run time.

`[FACT · SRC-211]` Python allows optional type hints (`def f(x: int) -> str`), but "the Python runtime does not enforce function and variable type annotations"; they are used by third-party tools such as type checkers, IDEs and linters.

`[EXPLANATION]` **Strong vs weak typing.** A *strongly* typed language refuses to silently mix unrelated types; a *weakly* typed one converts them implicitly. Python is usually described as **dynamically and strongly typed**: `"3" + 4` raises `TypeError` instead of producing `"34"` or `7`. JavaScript is the usual weak-typing example (`"3" + 4` gives `"34"`). `[FLAG]` "Strong" and "weak" have no single agreed definition; treat them as a spectrum. Python's int-to-float widening is a limited, well-defined implicit conversion and does not make Python weakly typed in the usual reading.

**How it works** `[DERIVED]` (checked in CPython 3)

| Expression | Result | Kind of conversion |
|---|---|---|
| `3 + 2.0` | `5.0` | Implicit: int widened to float |
| `True + 1` | `2` | bool is an int subtype |
| `int(3.9)` | `3` | Explicit; truncates towards zero |
| `int(-3.9)` | `-3` | Explicit; towards zero, not down |
| `int("42")` | `42` | Explicit: parse text |
| `int("4.2")` | `ValueError` | The text is not an integer literal |
| `float(3)` | `3.0` | Explicit |
| `"3" + 4` | `TypeError` | No implicit str-int mixing (strong typing) |
| `"3" * 2` | `"33"` | Sequence repetition is defined for str × int |

**Worked example (L4: which line fails?)** `[ILLUSTRATIVE]`

```python
amount = "1500"          # text read from a form
fee = 25
total = amount + fee     # line 3
```

`[DERIVED]` Line 3 raises `TypeError` because Python will not add a str and an int. The fix is explicit conversion: `total = int(amount) + fee`, giving 1525. In a weakly typed language the same line might silently produce `"150025"`, a classic data-quality bug.

**Key terms**

| Term | Meaning |
|---|---|
| Implicit conversion (coercion) | The language converts automatically (int → float in mixed arithmetic) |
| Explicit conversion (casting) | The programmer converts with a function such as `int()` or `float()` |
| Static typing | Types checked before run time; variables have declared types |
| Dynamic typing | Types belong to values; checked at run time (Python) |
| Strong typing | Unrelated types are not silently mixed (Python) |
| Type hint | Optional annotation; not enforced at run time in Python |

**Common mistakes**
- Thinking `int(-3.9)` is −4. It truncates towards zero, so −3 (floor division is different; Lesson 1.6).
- Confusing dynamic with weak. Python is dynamic *and* strong.
- Thinking type hints make Python statically typed. The runtime ignores them.

**Exam takeaways**
- Mixed int/float arithmetic gives float. `int()` truncates towards zero.
- Python: dynamic (types on values, checked at run time) and strong (`"3" + 4` is a TypeError).
- Type hints are optional and not enforced by the interpreter.

---

### Lesson 1.5 · S1.A.1.05 · Operators: arithmetic, comparison, logical, bitwise, assignment, membership (in), identity (is) · `EXPLICIT` · P1 · max L3

**Learning objectives**
- Name the operator groups and their symbols in Python.
- Evaluate bitwise operations on small integers by hand.
- Distinguish `==` from `is`, and use `in` correctly.

**Concept**

| Group | Python operators | Example → result |
|---|---|---|
| Arithmetic | `+ - * / // % **` | `7 / 2` → `3.5`; `7 // 2` → `3`; `7 % 2` → `1`; `2 ** 3` → `8` |
| Comparison | `== != < <= > >=` | `3 != 4` → `True` |
| Logical | `and or not` | `not True` → `False` |
| Bitwise | `& \| ^ ~ << >>` | `5 & 3` → `1` |
| Assignment | `= += -= *= /= //= %= **=` and `:=` | `x += 2` means `x = x + 2` (for immutable x) |
| Membership | `in`, `not in` | `'a' in 'bank'` → `True` |
| Identity | `is`, `is not` | `x is None` |

`[FACT · SRC-200]` `/` on integers gives a float; `//` (floor division) gives the mathematical result with the floor function applied. `x in s` is `True` if `x` is a member of `s`; `x is y` is true if and only if `x` and `y` are the same object.

`[FACT · SRC-202]` Bitwise operators work on integers as if in two's complement: `x | y` (or), `x ^ y` (exclusive or), `x & y` (and), `x << n` (shift left, equal to multiplying by 2ⁿ), `x >> n` (shift right, equal to floor division by 2ⁿ) and `~x` (bits of x inverted).

`[EXPLANATION]` In two's complement, inverting every bit of x gives −x − 1, so `~5` is −6. `[DERIVED]` (checked in CPython 3).

**How it works: bitwise by hand** `[DERIVED]`

Write 5 and 3 in binary: 5 = `101`, 3 = `011`.

| Operation | Bits | Result |
|---|---|---|
| `5 & 3` (both 1) | `001` | 1 |
| `5 \| 3` (either 1) | `111` | 7 |
| `5 ^ 3` (exactly one 1) | `110` | 6 |
| `5 << 1` (shift left 1 = × 2) | `1010` | 10 |
| `5 >> 1` (shift right 1 = // 2) | `10` | 2 |
| `~5` | −(5 + 1) | −6 |

**`==` versus `is`**

`[FACT · SRC-216]` "The `is` operator tests for object identity." In most circumstances identity tests are inadvisable and equality tests are preferred. `[EXPLANATION]` The standard exception is comparing with the single `None` object: write `x is None`.

```python
a = [1, 2]
b = [1, 2]
print(a == b)    # True  - same value
print(a is b)    # False - two different list objects
c = a
print(c is a)    # True  - one object, two names
```

**Membership** `[ILLUSTRATIVE]`

| Expression | Result | Note |
|---|---|---|
| `3 in [1, 2, 3]` | `True` | Searches list items |
| `'an' in 'bank'` | `True` | Substring test for strings |
| `'acct' in {'acct': 1}` | `True` | For a dict, `in` tests **keys** |
| `1 in {'acct': 1}` | `False` | Values are not tested |

**Key terms**

| Term | Meaning |
|---|---|
| Floor division `//` | Divide, then take the floor (round towards −∞) |
| Modulo `%` | Remainder that pairs with floor division (Lesson 1.6) |
| Bitwise operator | Works on the binary digits of integers |
| Membership `in` | Is this value contained in that container? |
| Identity `is` | Are these the same object? |

**Common mistakes**
- Using `is` to compare numbers or strings by value. Use `==`; `is` checks identity.
- Expecting `7 / 2` to be 3 in Python 3. It is 3.5; use `//` for an integer result.
- Reading `^` as "power". In Python `^` is XOR; power is `**`.
- Thinking `in` on a dict searches values. It searches keys.

**Exam takeaways**
- `/` gives float, `//` floors, `%` is the remainder, `**` is power, `^` is XOR.
- `5 & 3 = 1`, `5 | 3 = 7`, `5 ^ 3 = 6`, `x << n = x × 2ⁿ`, `~x = −x − 1`.
- `==` compares values; `is` compares identity (use it for `None`).

---

### Lesson 1.6 · S1.A.1.06 · Operator precedence and associativity; floor division and modulo with negative numbers; exponent operator · `IMPLIED` · P2 · max L3

**Learning objectives**
- Apply Python's precedence table to evaluate an unparenthesised expression.
- Compute `//` and `%` with negative operands.
- Evaluate chains of `**` and unary minus correctly.

**Concept**

`[FACT · SRC-200]` Python's precedence, from **highest** (binds tightest) to **lowest**:

| Level | Operators |
|---|---|
| 1 (highest) | brackets, subscription `x[i]`, call `f(x)`, attribute `x.a` |
| 2 | `**` (exponentiation) |
| 3 | unary `+x`, `-x`, `~x` |
| 4 | `*`, `@`, `/`, `//`, `%` |
| 5 | `+`, `-` |
| 6 | shifts `<<`, `>>` |
| 7 | `&` |
| 8 | `^` |
| 9 | `\|` |
| 10 | comparisons, including `in`, `not in`, `is`, `is not` |
| 11 | `not x` |
| 12 | `and` |
| 13 | `or` |
| 14 | conditional expression `if`-`else` |
| 15 | `lambda` |
| 16 (lowest) | assignment expression `:=` |

`[FACT · SRC-200]` Operators in the same row group **left to right**, except exponentiation and conditional expressions, which group **right to left**. The power operator binds more tightly than a unary operator on its left but less tightly than a unary operator on its right, so `-1**2` is −1.

`[FACT · SRC-200]` Comparisons can be **chained**: `x < y <= z` means `x < y and y <= z`, except that `y` is evaluated only once.

`[FACT · SRC-200]` The modulo operator always gives a result with the **same sign as its second operand** (or zero), and floor division and modulo are linked by the identity `x == (x//y)*y + (x%y)`. `[FACT · SRC-202]` Floor division always rounds towards minus infinity: `1//2` is 0, `(-1)//2` is −1, `1//(-2)` is −1, `(-1)//(-2)` is 0. `[FACT · SRC-216]` The reason given in the Python FAQ: Python wants `i % j` to have the same sign as `j`.

**How it works: negative floor division and modulo** `[DERIVED]` (checked in CPython 3)

| Expression | Real quotient | Floor | `%` from the identity |
|---|---|---|---|
| `7 // 2`, `7 % 2` | 3.5 | 3 | 7 − 3×2 = **1** |
| `-7 // 2`, `-7 % 2` | −3.5 | **−4** | −7 − (−4×2) = **1** |
| `7 // -2`, `7 % -2` | −3.5 | **−4** | 7 − (−4×−2) = **−1** |
| `-7 // -2`, `-7 % -2` | 3.5 | 3 | −7 − (3×−2) = **−1** |

`[EXPLANATION]` **C and Java differ.** In C (C99 onwards) and Java, integer division truncates towards zero, so −7 / 2 is −3 and −7 % 2 is −1. External papers that use C-like code expect that rule. In Python, use the floor rule.

**Worked example (precedence)** `[DERIVED]`

1. `3 + 4 * 2 ** 2` → `**` first: 2² = 4 → then `*`: 4 × 4 = 16 → then `+`: 3 + 16 = **19**.
2. `2 ** 3 ** 2` → right to left: 3² = 9, then 2⁹ = **512** (not 8² = 64).
3. `-2 ** 2` → `**` binds tighter than the unary minus on its left: −(2²) = **−4**. `(-2) ** 2` is 4.
4. `2 ** -1` → the unary minus on the right of `**` binds first: 2⁻¹ = **0.5**.
5. `not 1 == 2` → `==` is above `not`: not (False) = **True**.
6. `10 - 4 - 3` → left to right: (10 − 4) − 3 = **3**.
7. `1 < 3 > 2` → chained: (1 < 3) and (3 > 2) = **True**.

**Key terms**

| Term | Meaning |
|---|---|
| Precedence | Which operator is applied first when there are no brackets |
| Associativity | Order for operators of equal precedence (left-to-right, or right-to-left for `**`) |
| Floor | The greatest integer ≤ the number (floor(−3.5) = −4) |
| Chained comparison | `a < b < c` meaning `a < b and b < c` |

**Common mistakes**
- Evaluating `2 ** 3 ** 2` left to right (64). It is 512.
- Treating `-2 ** 2` as 4. It is −4.
- Computing `-7 // 2` as −3 (truncation). Python floors: −4.
- Giving `-7 % 3` as −1. Python gives 2 (sign of the divisor).

**Exam takeaways**
- `**` is highest among arithmetic operators and right-associative; unary minus on its left loses.
- `//` rounds towards −∞; `%` takes the sign of the divisor; `x == (x//y)*y + x%y`.
- Among the logical operators, `not` binds tightest, then `and`, then `or`; all three bind more loosely than comparisons.

---

### Lesson 1.7 · S1.A.1.07 · Short-circuit evaluation of and/or · `IMPLIED` · P2 · max L2

**Learning objectives**
- Explain short-circuit evaluation.
- Predict the value (not just the truth) returned by `and` and `or`.

**Concept**

`[FACT · SRC-202]` `x or y`: if x is true, then x, else y. `x and y`: if x is false, then x, else y. Both are **short-circuit** operators: `or` evaluates its second argument only if the first is false, and `and` only if the first is true.

`[FACT · SRC-200]` `x and y` returns the value of `x` if `x` is false; otherwise it evaluates `y` and returns its value. `x or y` returns `x` if `x` is true; otherwise it evaluates and returns `y`. `[EXPLANATION]` So `and` and `or` return one of their operands, not necessarily `True` or `False`.

**How it works** `[DERIVED]` (checked in CPython 3)

| Expression | Result | Why |
|---|---|---|
| `0 or "x"` | `"x"` | 0 is falsy, so `or` returns the second operand |
| `5 and 6` | `6` | 5 is truthy, so `and` returns the second operand |
| `None or 0` | `0` | None is falsy, so the second operand is returned (also falsy) |
| `"" and 1/0` | `""` | `""` is falsy; `and` stops, so `1/0` never runs and no error occurs |
| `[] or [0]` | `[0]` | Empty list is falsy; `[0]` is a non-empty list, so truthy |

**Worked example (guarding against an error)** `[ILLUSTRATIVE]`

```python
def safe_ratio(defaults, accounts):
    return accounts != 0 and defaults / accounts
print(safe_ratio(3, 0))    # False   (division never attempted)
print(safe_ratio(3, 60))   # 0.05
```

`[DERIVED]` When `accounts` is 0, `accounts != 0` is `False`, so `and` returns `False` without evaluating the division. The same idea guards `x is not None and x.balance > 0`.

**Key terms**

| Term | Meaning |
|---|---|
| Short-circuit evaluation | Stop evaluating as soon as the result is known |
| Operand return | `and`/`or` return one of their operands, not a converted bool |

**Common mistakes**
- Expecting `5 and 6` to be `True`. It is 6.
- Forgetting that the right side may not run at all (a function call there may never be made).

**Exam takeaways**
- `and`: returns the first falsy operand, or the last operand. `or`: returns the first truthy operand, or the last operand.
- The right operand is skipped when the left decides the result.

---

### Lesson 1.8 · S1.A.1.08 · Control structures: if/elif/else, for, while, break, continue, pass, loop-else · `EXPLICIT` · P1 · max L3

**Learning objectives**
- Write and read selection (`if`/`elif`/`else`) and repetition (`for`, `while`).
- Predict the effect of `break`, `continue` and `pass`.
- Predict when a loop's `else` clause runs.

**Concept**

`[EXPLANATION]` Programs have three basic control structures: **sequence** (one statement after another), **selection** (choose a branch: `if`/`elif`/`else`) and **repetition** (loops: `for`, `while`). In an `if`/`elif`/`else` chain only the first branch whose condition is true runs.

`[FACT · SRC-043]` Python's `for` statement iterates over the items of any sequence (such as a list or a string) in the order they appear. `range()` generates arithmetic progressions, and its end point is never part of the sequence: `range(10)` gives 10 values, 0 to 9.

`[FACT · SRC-043]` `break` breaks out of the innermost enclosing `for` or `while` loop. `continue` continues with the next iteration of the loop. `pass` does nothing; it is used where a statement is required syntactically but no action is needed.

`[FACT · SRC-043]` **Loop `else`.** A `for` or `while` loop may have an `else` clause. If the loop finishes without executing `break`, the `else` clause runs. If the loop was terminated by `break`, the `else` clause does not run.

`[EXPLANATION]` A `while` loop repeats as long as its condition is true and checks the condition before each pass, so it may run zero times. If nothing in the body makes the condition false (and no `break` runs), it loops forever.

**How it works** `[DERIVED]` (checked in CPython 3)

```python
for n in [3, 5, 8, 9]:
    if n % 2 == 0:
        print("even found:", n)
        break
else:
    print("no even number")
# prints: even found: 8      (else skipped because break ran)

for n in [3, 5, 9]:
    if n % 2 == 0:
        break
else:
    print("no even number")
# prints: no even number     (loop ended normally, so else runs)
```

`[DERIVED]` Reading it without Python: the first loop stops at 8 with `break`, so the `else` is skipped. The second loop never breaks, so its `else` runs. Think of loop-`else` as "no break happened".

```python
for i in range(5):
    if i == 1:
        continue      # skip the rest of this pass
    if i == 3:
        pass          # does nothing; the print still runs
    print(i, end=" ")
# prints: 0 2 3 4
```

**Worked example** `[DERIVED]`

```python
balance = 1000
months = 0
while balance < 1300:
    balance = balance + 100
    months += 1
print(months, balance)   # 3 1300
```

Trace: 1000 → 1100 (1) → 1200 (2) → 1300 (3); now `1300 < 1300` is false, so the loop stops. Output `3 1300`.

**Key terms**

| Term | Meaning |
|---|---|
| Selection | Choosing a branch (`if`/`elif`/`else`) |
| Iteration | One pass through a loop body |
| `break` | Leave the innermost loop immediately |
| `continue` | Skip to the next iteration of the innermost loop |
| `pass` | A statement that does nothing |
| Loop `else` | Runs only if the loop was not ended by `break` |

**Common mistakes**
- Thinking loop `else` runs "when the condition is false at the start" or "when the loop is empty only". It runs whenever no `break` ran, including after a full normal run.
- Thinking `pass` skips to the next iteration. That is `continue`; `pass` does nothing.
- Expecting `range(1, 5)` to include 5. It gives 1, 2, 3, 4.
- Thinking `break` in an inner loop also exits the outer loop. It exits only the innermost loop.

**Exam takeaways**
- `break` exits the innermost loop; `continue` skips to the next pass; `pass` does nothing.
- Loop `else` = "the loop finished without `break`".
- `range(a, b)` stops before `b`; `range(n)` has n values.

---
### Lesson 1.9 · S1.A.1.09 · Output tracing of loops and nested loops (iteration counting) · `IMPLIED` · P2 · max L3

**Learning objectives**
- Trace a loop with a table of variable values.
- Count iterations of nested loops, including when the inner range depends on the outer variable.
- Handle `break` inside nested loops.

**Concept**

`[EXPLANATION]` Output-tracing questions give you a short program and ask what it prints or how many times a line runs. The reliable method is a **trace table**: one column per variable, one row per iteration, updated exactly as the code says. For counting, use the rule that a loop over `range(a, b)` runs `b − a` times when `b > a` and zero times otherwise (`[FACT · SRC-043]` the end point of `range` is never included).

`[EXPLANATION]` **Nested loops.** If the inner loop always runs m times and the outer loop runs n times, the inner body runs n × m times. If the inner range depends on the outer variable, add up the inner counts for each outer value.

**How it works** `[DERIVED]` (each output checked in CPython 3)

Example 1: dependent inner range.

```python
count = 0
for i in range(3):          # i = 0, 1, 2
    for j in range(i, 3):   # j runs from i up to 2
        count += 1
print(count)
```

| i | inner `range(i, 3)` | inner runs |
|---|---|---|
| 0 | 0, 1, 2 | 3 |
| 1 | 1, 2 | 2 |
| 2 | 2 | 1 |

Total = 3 + 2 + 1 = **6**. In general this pattern gives n + (n−1) + … + 1 = n(n+1)/2.

Example 2: `while` with a step.

```python
i = 0
c = 0
while i < 10:
    i += 3
    c += 1
print(i, c)      # 12 4
```

Trace: i = 3 (c=1), 6 (c=2), 9 (c=3), 12 (c=4); now `12 < 10` is false. Output `12 4`.

Example 3: `break` in the inner loop.

```python
for i in range(3):
    for j in range(3):
        if j == 1:
            break
        print(i, j)
```

`[DERIVED]` For each i, the inner loop prints `i 0`, then reaches j = 1 and breaks out of the **inner** loop only. Output: `0 0`, `1 0`, `2 0` (three lines).

**Worked example (counting)** `[DERIVED]`

```python
c = 0
for i in range(1, 5):
    for j in range(1, i):
        c += 1
```

i = 1: `range(1, 1)` is empty (0); i = 2: 1; i = 3: 2; i = 4: 3. Total c = 0 + 1 + 2 + 3 = **6**.

**Key terms**

| Term | Meaning |
|---|---|
| Trace table | A table of variable values after each step |
| Iteration count | How many times a loop body runs |
| Dependent nested loop | Inner loop bounds use the outer loop variable |

**Common mistakes**
- Counting `range(1, i)` as i iterations. It runs i − 1 times.
- Letting a `break` in the inner loop stop the outer loop.
- Forgetting that a `while` loop checks its condition before each pass, so the final value can overshoot (12 in Example 2).

**Exam takeaways**
- `range(a, b)` runs max(0, b − a) times.
- Independent nested loops: n × m. Dependent `range(i, n)`: n(n+1)/2.
- Use a trace table; do not guess.

---

### Lesson 1.10 · S1.A.1.10 · Functions: definition, return values, positional/keyword/default arguments, *args and **kwargs · `EXPLICIT` · P1 · max L3

**Learning objectives**
- Define a function and explain what it returns.
- Tell positional, keyword and default arguments apart and apply the ordering rules.
- Explain what `*args` and `**kwargs` collect.

**Concept**

`[EXPLANATION]` A **function** is a named, reusable block of code. You **define** it once with `def` and **call** it many times. The names in the definition are **parameters**; the values passed in a call are **arguments**.

`[FACT · SRC-043]` The `return` statement returns a value from a function. `return` without an expression returns `None`, and falling off the end of a function also returns `None`.

`[FACT · SRC-204]` A **keyword argument** is preceded by a name in the call (for example `rate=8`); a **positional argument** is not. A parameter can be **positional-or-keyword** (the default kind), **positional-only** (before a `/` in the definition), **keyword-only** (after a `*` or `*args`), **var-positional** (`*args`) or **var-keyword** (`**kwargs`). Parameters can have default values.

`[FACT · SRC-043]` In a call, keyword arguments must follow positional arguments. A parameter written `*name` receives a **tuple** of the extra positional arguments; a parameter written `**name` receives a **dictionary** of the extra keyword arguments.

**How it works** `[DERIVED]` (checked in CPython 3)

```python
def interest(principal, rate=5, years=1):
    return principal * rate * years / 100

interest(1000)                          # 50.0   rate and years use defaults
interest(1000, 8)                       # 80.0   rate given by position
interest(1000, years=2)                 # 100.0  years given by keyword; rate default
interest(principal=2000, rate=4, years=3)   # 240.0  all by keyword
# interest(rate=4, 1000)   -> SyntaxError: positional argument follows keyword argument
```

```python
def summary(*args, **kwargs):
    print(args, kwargs)

summary(1, 2, branch="Pune", kyc=True)
# (1, 2) {'branch': 'Pune', 'kyc': True}
```

`[DERIVED]` Reading it without Python: `args` collects the extra positional values into the tuple `(1, 2)`; `kwargs` collects the named ones into a dictionary.

**Worked example** `[ILLUSTRATIVE]`

```python
def emi_label(amount, *, currency="INR"):
    return f"{currency} {amount}"

emi_label(25000)                  # 'INR 25000'
emi_label(25000, currency="USD")  # 'USD 25000'
# emi_label(25000, "USD")  -> TypeError: currency is keyword-only (it follows the bare *)
```

**Key terms**

| Term | Meaning |
|---|---|
| Parameter | Name in the function definition |
| Argument | Value supplied in a call |
| Default argument | Parameter value used when the caller omits it |
| Keyword argument | `name=value` in a call; order does not matter among keywords |
| `*args` | Tuple of extra positional arguments |
| `**kwargs` | Dict of extra keyword arguments |
| Keyword-only parameter | Must be passed by name (after `*` in the definition) |

**Common mistakes**
- Thinking a function without `return` returns 0 or an empty string. It returns `None`.
- Putting a positional argument after a keyword argument in a call (SyntaxError).
- Thinking `*args` is a list. It is a tuple; `**kwargs` is a dict.
- Placing a parameter without a default after one with a default (`def f(a=1, b)` is a SyntaxError).

**Exam takeaways**
- No `return` (or bare `return`) → `None`.
- Call order: positional first, then keyword. Definition order: required, defaulted, `*args`, keyword-only, `**kwargs`.
- `*args` → tuple; `**kwargs` → dict.

---

### Lesson 1.11 · S1.A.1.11 · Variable scope (LEGB rule), global and nonlocal, closures · `IMPLIED` · P2 · max L3

**Learning objectives**
- Resolve a name using the LEGB order.
- Predict when `UnboundLocalError` occurs and how `global` and `nonlocal` change binding.
- Explain what a closure is and trace a counter built from one.

**Concept**

`[FACT · SRC-203]` If a name is bound (assigned) in a block, it is a local variable of that block unless declared `nonlocal` or `global`. When a name is used, it is resolved using the **nearest enclosing scope**. If the global namespace does not contain the name, the **builtins** namespace is searched next.

`[EXPLANATION]` This gives the **LEGB** order for looking up a name: **L**ocal (the current function), **E**nclosing (any outer function that contains it), **G**lobal (the module) and **B**uilt-in (names such as `len` and `print`). The first match wins. "LEGB" is a teaching mnemonic, not a term from the Python reference.

`[FACT · SRC-216]` Variables only referenced inside a function are implicitly global; if a variable is assigned anywhere in the function body, it is local unless explicitly declared `global`. `[FACT · SRC-203]` If a function uses a local variable before it has been bound, Python raises `UnboundLocalError`.

`[FACT · SRC-203]` `global x` makes `x` refer to the top-level (module) binding. `nonlocal x` makes `x` refer to the variable in the **nearest enclosing function** scope; it is a `SyntaxError` if no enclosing function has that name. `[FACT · SRC-204]` Nested scopes by default work only for reading, not for assignment; `nonlocal` allows writing to outer scopes.

`[EXPLANATION]` A **closure** is an inner function that remembers variables from the enclosing function's scope even after the enclosing function has returned. Each call of the outer function creates a new, separate set of enclosed variables.

**How it works** `[DERIVED]` (checked in CPython 3)

```python
x = "global"
def outer():
    x = "enclosing"
    def inner():
        print(x)      # not assigned here, so look outward: E finds "enclosing"
    inner()
outer()               # enclosing
print(x)              # global (the module x was never changed)
```

```python
total = 10
def add_fee():
    total = total + 5     # assignment makes total LOCAL to add_fee ...
add_fee()                 # ... so reading it on the right side fails: UnboundLocalError
```

`[EXPLANATION]` Fix: write `global total` as the first line of `add_fee`, or better, pass the value in and return the result.

**Worked example (closure counter)** `[DERIVED]`

```python
def make_counter():
    count = 0
    def increment():
        nonlocal count     # write to make_counter's count
        count += 1
        return count
    return increment

c1 = make_counter()
c2 = make_counter()
print(c1(), c1(), c2())    # 1 2 1
```

Each call to `make_counter` creates its own `count`. `c1` and `c2` are separate closures, so `c2()` starts from 1.

**Key terms**

| Term | Meaning |
|---|---|
| Scope | The region of code where a name is visible |
| LEGB | Lookup order: Local, Enclosing, Global, Built-in |
| `global` | Bind to the module-level name |
| `nonlocal` | Bind to the nearest enclosing function's name |
| Closure | Inner function that keeps access to enclosing variables |
| `UnboundLocalError` | A local name was read before it was assigned |

**Common mistakes**
- Expecting an assignment inside a function to change a global of the same name. It creates a local unless `global` is declared.
- Using `global` to reach an enclosing function's variable. That needs `nonlocal`.
- Assuming two closures from separate calls share state. They do not, unless they enclose the same mutable object.

**Exam takeaways**
- Lookup order: Local → Enclosing → Global → Built-in.
- Assigning anywhere in a function makes the name local for the whole function; reading it first gives `UnboundLocalError`.
- `global` → module scope; `nonlocal` → nearest enclosing function scope.

---

### Lesson 1.12 · S1.A.1.12 · Mutable default-argument pitfall in Python · `IMPLIED` · P2 · max L3

**Learning objectives**
- Explain why a mutable default value is shared across calls.
- Trace the output of a function with a list default.
- Apply the `None` idiom to fix it.

**Concept**

`[FACT · SRC-043]` Default values are evaluated **once**, at the point of function definition. This matters when the default is a mutable object such as a list, a dictionary or most class instances: the function then accumulates changes across calls. The documented example `def f(a, L=[])` that appends `a` to `L` prints `[1]`, `[1, 2]`, `[1, 2, 3]` for calls with 1, 2 and 3. The documented fix is to use `L=None` and create a new list inside the function when `L is None`.

**How it works** `[DERIVED]` (checked in CPython 3)

```python
def add(item, basket=[]):
    basket.append(item)
    return basket

print(add("a"))        # ['a']
print(add("b"))        # ['a', 'b']        same default list reused
print(add("c", []))    # ['c']             caller supplied a new list
print(add("d"))        # ['a', 'b', 'd']   back to the shared default
```

`[EXPLANATION]` The list `[]` was created once when `def` ran. Every call that omits `basket` gets that same list. Passing your own list (`add("c", [])`) bypasses it but does not reset it.

**Worked example (the fix)** `[ILLUSTRATIVE]`

```python
def add(item, basket=None):
    if basket is None:
        basket = []        # a fresh list on every call that omits basket
    basket.append(item)
    return basket
```

Now `add("a")` and `add("b")` give `['a']` and `['b']`.

**Key terms**

| Term | Meaning |
|---|---|
| Default value | Evaluated once when `def` runs, not on each call |
| Sentinel | A marker value (here `None`) meaning "argument not given" |

**Common mistakes**
- Thinking the default list is recreated on every call.
- Thinking the problem affects immutable defaults such as `0` or `""`. It does not, because those cannot be changed in place.

**Exam takeaways**
- A mutable default (`[]`, `{}`) is shared across calls and accumulates.
- Fix: default to `None`, create the object inside the function.

---

### Lesson 1.13 · S1.A.1.13 · Recursion basics: base case, call stack, counting recursive calls · `IMPLIED` · P2 · max L3

**Learning objectives**
- Identify the base case and recursive case of a function.
- Trace a recursive function using the call stack, including output printed before and after the recursive call.
- Count the total calls of a recursive function, including tree-shaped recursion.

**Concept**

`[EXPLANATION]` A **recursive** function calls itself on a smaller version of the problem. It needs:
1. a **base case** that returns directly without recursing, and
2. a **recursive case** that moves towards the base case.

`[EXPLANATION]` Each call gets its own **stack frame** (its own local variables) on the **call stack**. Calls are pushed as they start and popped as they return, last-in first-out. Work written **before** the recursive call happens on the way down; work written **after** it happens on the way back up, in reverse order.

`[FACT · SRC-214]` If recursion goes too deep, Python raises `RecursionError` (derived from `RuntimeError`) when the interpreter detects that the maximum recursion depth, given by `sys.getrecursionlimit()`, is exceeded. `[EXPLANATION]` A missing or unreachable base case therefore ends with `RecursionError` in Python rather than running forever.

**How it works** `[DERIVED]` (checked in CPython 3)

```python
def fact(n):
    if n <= 1:          # base case
        return 1
    return n * fact(n - 1)   # recursive case
```

`fact(4)` = 4 × fact(3) = 4 × 3 × fact(2) = 4 × 3 × 2 × fact(1) = 4 × 3 × 2 × 1 = **24**. There are 4 calls: fact(4), fact(3), fact(2), fact(1).

```python
def digsum(n):
    if n == 0:
        return 0
    return n % 10 + digsum(n // 10)

digsum(4072)     # 2 + 7 + 0 + 4 = 13
```

**Printing on the way down and up** `[DERIVED]`

```python
def f(n):
    if n == 0:
        return
    print(n, end=" ")   # before the call: runs on the way down
    f(n - 1)
    print(n, end=" ")   # after the call: runs on the way back up
f(3)                    # prints: 3 2 1 1 2 3
```

**Counting calls in tree recursion** `[DERIVED]`

```python
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)
```

Let C(n) be the number of calls made by `fib(n)`, including itself. C(0) = C(1) = 1 and C(n) = 1 + C(n−1) + C(n−2).

| n | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| C(n) | 1 | 1 | 3 | 5 | 9 | 15 |

So `fib(5)` returns 5 but makes **15** calls (checked by instrumenting the function). The repeated sub-calls are why naive tree recursion is slow (exponential growth; memoisation removes the repeats).

**Key terms**

| Term | Meaning |
|---|---|
| Base case | Input for which the function returns without recursing |
| Recursive case | The branch that calls the function on a smaller input |
| Call stack | LIFO stack of active calls, one frame each |
| Stack frame | One call's local variables and return point |
| Tree recursion | A call that makes two or more recursive calls |
| `RecursionError` | Raised when the maximum recursion depth is exceeded |

**Common mistakes**
- Forgetting that statements after the recursive call run in reverse order.
- Counting only the leaves (or only the internal calls) when asked for total calls. Count every call, including the first.
- Thinking Python optimises deep recursion away. CPython has a recursion limit instead.

**Exam takeaways**
- Every recursion needs a base case and progress towards it.
- Before the call → top-down order; after the call → bottom-up (reversed) order.
- For counts, write the recurrence C(n) = 1 + (calls made by each sub-call) and build a small table.

---

### Lesson 1.14 · S1.A.1.14 · Lambda functions, map/filter/reduce, list/dict/set comprehensions · `IMPLIED` · P2 · max L3

**Learning objectives**
- Write and read a `lambda`.
- Predict the result of `map`, `filter` and `functools.reduce`.
- Read list, dict and set comprehensions, including ones with `if` and nested `for`.

**Concept**

`[FACT · SRC-200]` Lambda expressions create **anonymous functions**: `lambda parameters: expression` yields a function object. `[FACT · SRC-043]` A lambda is syntactically restricted to a **single expression**.

`[FACT · SRC-205]` `map(f, iterA, ...)` returns an **iterator** over f applied to each item. `filter(predicate, iter)` returns an iterator over the items for which the predicate is true. `functools.reduce(func, iter, [initial])` cumulatively applies an operation to all the items, so it cannot be applied to infinite iterables. List comprehensions and generator expressions express the same operations and are borrowed from Haskell.

`[FACT · SRC-045]` A **list comprehension** is brackets containing an expression followed by a `for` clause, then zero or more `for` or `if` clauses; the result is a new list. Dict comprehensions build dictionaries from key and value expressions. `[FACT · SRC-205]` A list comprehension gives back a list; a **generator expression** returns an iterator that computes values as needed instead of materialising them all at once.

**How it works** `[DERIVED]` (checked in CPython 3)

```python
from functools import reduce
nums = [1, 2, 3, 4, 5]
list(map(lambda x: x * x, nums))           # [1, 4, 9, 16, 25]
list(filter(lambda x: x % 2 == 0, nums))   # [2, 4]
reduce(lambda a, b: a + b, nums)           # 15  ((((1+2)+3)+4)+5)
reduce(lambda a, b: a * b, nums, 10)       # 1200  (10*1*2*3*4*5)
```

`[EXPLANATION]` `map` and `filter` return iterators, so the examples wrap them in `list()` to see the values. `reduce` starts from the first item (or from the initial value if given) and folds the rest in, left to right.

| Comprehension | Result |
|---|---|
| `[x * 2 for x in range(4) if x != 2]` | `[0, 2, 6]` |
| `{x: x ** 2 for x in range(3)}` | `{0: 0, 1: 1, 2: 4}` |
| `sorted({c for c in "banana"})` | `['a', 'b', 'n']` (a set removes duplicates; sorted for display) |
| `[(i, j) for i in range(2) for j in range(2)]` | `[(0, 0), (0, 1), (1, 0), (1, 1)]` (leftmost `for` is the outer loop) |

**Worked example (one-pass iterator)** `[DERIVED]`

```python
sq = (x * x for x in range(3))   # round brackets: a generator expression
list(sq)     # [0, 1, 4]
list(sq)     # []   the iterator is already exhausted
```

`[FACT · SRC-204]` An iterator that has been exhausted keeps raising `StopIteration`, so a second pass sees nothing.

**Key terms**

| Term | Meaning |
|---|---|
| Lambda | Anonymous single-expression function |
| `map` | Apply a function to every item (lazy iterator) |
| `filter` | Keep items where a predicate is true (lazy iterator) |
| `reduce` | Fold items into one value with a two-argument function |
| Comprehension | Compact syntax to build a list, dict or set from an iterable |
| Generator expression | Lazy comprehension in round brackets; one pass only |

**Common mistakes**
- Expecting `map(...)` to print a list. In Python 3 it returns an iterator.
- Writing statements (such as an assignment) inside a lambda. Only one expression is allowed.
- Forgetting that `reduce` lives in `functools`, not in the built-ins.
- Reading nested comprehension `for` clauses in the wrong order. They nest left to right, like ordinary loops.

**Exam takeaways**
- `lambda x: expr` = small anonymous function, one expression.
- `map` transforms, `filter` selects, `reduce` folds; `map`/`filter` are lazy iterators.
- `[...]` list, `{k: v ...}` dict, `{...}` set, `(...)` generator (one pass).

---

> **Optional · Beyond syllabus · S1.A.1.16 · Iterators, generators (yield) and decorators** · ENRICHMENT · P4 · recognition only (max L2)
>
> This topic is classified ENRICHMENT: it is beyond the DM syllabus bullets. It is **not required for DM readiness**, carries no practice questions, and is excluded from the readiness score. It is included because Lesson 1.14 uses generator expressions and because Python code in later modules uses decorators.
>
> `[FACT · SRC-204]` An **iterator** represents a stream of data: repeated calls to `next()` return successive items, and when no more data are available `StopIteration` is raised. `[FACT · SRC-046]` A **generator** is written like a normal function but uses `yield` to return data; each time `next()` is called it resumes where it left off, and its `__iter__()` and `__next__()` methods are created automatically.
> `[FACT · SRC-204]` A **decorator** is a function returning another function, usually applied with the `@wrapper` syntax; the `@` syntax is syntactic sugar for `f = wrapper(f)`.
> Recognition-level takeaway: `yield` makes a generator (a lazy iterator); `@decorator` wraps a function to add behaviour.

---

### Lesson 1.15 · S1.A.1.15 · Exception handling: try/except/else/finally, raise, custom exceptions, built-in exception hierarchy · `EXPLICIT` · P1 · max L3

**Learning objectives**
- Explain the difference between syntax errors and exceptions.
- Predict which of `try`, `except`, `else` and `finally` run, including with `return`.
- Raise built-in and custom exceptions, and place common exceptions in the hierarchy.

**Concept**

`[FACT · SRC-044]` There are two kinds of errors: **syntax errors** (parsing errors, found before the code runs) and **exceptions** (errors detected during execution), which can be handled.

`[FACT · SRC-044]` How `try` works:
1. The `try` clause runs.
2. If no exception occurs, the `except` clause is skipped.
3. If an exception occurs, the rest of the `try` clause is skipped; if its type matches an `except` clause, that clause runs and execution continues after the `try` statement.
4. If no `except` clause matches, the exception is passed to outer `try` statements; if none handles it, execution stops with an error message.

`[FACT · SRC-044]` The optional **`else`** clause must follow all `except` clauses and runs only if the `try` clause did **not** raise an exception. The **`finally`** clause runs as the last task before the `try` statement completes, **whether or not** an exception occurred. If `finally` contains a `return`, that value is returned instead of the `try` clause's `return`.

`[FACT · SRC-044]` `raise` takes an exception instance or class (one deriving from `BaseException`). User-defined exceptions should typically derive from `Exception`. `BaseException` is the common base class of all exceptions; `Exception` is the base of all non-fatal exceptions. `SystemExit` and `KeyboardInterrupt` are not subclasses of `Exception`.

**The built-in hierarchy (abridged)** `[FACT · SRC-214]` `[VERSIONED as of 2026-12-05]`

```text
BaseException
 ├── SystemExit, KeyboardInterrupt, GeneratorExit
 └── Exception
      ├── ArithmeticError ── ZeroDivisionError, OverflowError, FloatingPointError
      ├── LookupError ────── IndexError, KeyError
      ├── NameError ──────── UnboundLocalError
      ├── OSError ────────── FileNotFoundError, PermissionError, ...
      ├── RuntimeError ───── RecursionError, NotImplementedError
      ├── ImportError ────── ModuleNotFoundError
      ├── TypeError, ValueError, AttributeError, StopIteration, ...
```

`[FACT · SRC-214]` Meanings: `ZeroDivisionError` (second argument of division or modulo is zero); `KeyError` (dictionary key not found); `IndexError` (sequence subscript out of range); `TypeError` (operation applied to an object of inappropriate type); `ValueError` (right type but inappropriate value).

`[EXPLANATION]` Because `except` matches subclasses too, `except LookupError:` catches both `IndexError` and `KeyError`, and `except Exception:` catches almost everything except `SystemExit` and `KeyboardInterrupt`. Put specific `except` clauses before general ones.

**How it works** `[DERIVED]` (checked in CPython 3)

```python
def test(v):
    try:
        r = 10 / v
    except ZeroDivisionError:
        print("A", end=" ")
        return "except"
    else:
        print("B", end=" ")
        return "else"
    finally:
        print("C", end=" ")

print(test(2))    # B C else
print(test(0))    # A C except
```

`[DERIVED]` Reading it without Python: with v = 2 there is no error, so `else` runs (prints B) and prepares to return; `finally` still runs (prints C) before the function actually returns "else". With v = 0 the division fails, `except` runs (A), then `finally` (C), then "except" is returned.

```python
def g():
    try:
        return 1
    finally:
        return 2
print(g())        # 2   the finally return wins
```

**Worked example (custom exception)** `[ILLUSTRATIVE]`

```python
class InsufficientFunds(Exception):
    pass

def withdraw(balance, amount):
    if amount > balance:
        raise InsufficientFunds(f"need {amount - balance} more")
    return balance - amount

try:
    withdraw(100, 150)
except InsufficientFunds as e:
    print("caught:", e)       # caught: need 50 more
```

**Key terms**

| Term | Meaning |
|---|---|
| Exception | An error detected during execution, which can be handled |
| `except` | Handles a matching exception type (including subclasses) |
| `else` (on try) | Runs only if the `try` block raised nothing |
| `finally` | Always runs last, error or not |
| `raise` | Signals an exception deliberately |
| Custom exception | A class derived from `Exception` |

**Common mistakes**
- Thinking `else` runs after an exception was handled. It runs only when no exception occurred.
- Thinking `finally` is skipped when `try` returns. It still runs, and a `return` inside `finally` overrides.
- Catching `Exception` first, which hides the more specific handlers below it.
- Deriving custom exceptions from `BaseException`. The documentation says to derive from `Exception`.

**Exam takeaways**
- Order: try → (except if error) or (else if no error) → finally always.
- `return` in `finally` overrides the earlier return.
- `IndexError` and `KeyError` are `LookupError`s; `ZeroDivisionError` is an `ArithmeticError`; all are `Exception`s; `SystemExit` and `KeyboardInterrupt` are not.

---

### Unit 1 comparisons

| Commonly confused pair | Difference |
|---|---|
| Compiled vs interpreted | Built into a machine-code executable ahead of time vs executed by an interpreter at run time; CPython compiles to bytecode first (SRC-204) |
| Mutable vs immutable | Can change in place (list, dict, set) vs cannot (int, str, tuple) (SRC-201) |
| `==` vs `is` | Equal value vs same object (SRC-200) |
| `/` vs `//` | True division (float) vs floor division (SRC-200) |
| `int(-3.9)` vs `-3.9 // 1` | Truncates towards zero (−3) vs floors (−4.0) |
| Dynamic vs strong typing | Types on values, checked at run time vs no silent mixing of unrelated types |
| `break` vs `continue` vs `pass` | Leave loop vs next iteration vs do nothing (SRC-043) |
| `global` vs `nonlocal` | Module scope vs nearest enclosing function scope (SRC-203) |
| `except` vs `else` vs `finally` | On error vs on no error vs always (SRC-044) |
| List comprehension vs generator expression | Builds the whole list vs lazy one-pass iterator (SRC-205) |

### Unit 1 misconceptions checklist

| Misconception | Correction |
|---|---|
| "Python never compiles anything." | CPython compiles source to bytecode, then interprets it. |
| "`y = x` copies the list." | It binds a second name to the same object. |
| "`-7 // 2` is −3." | Python floors: −4. |
| "`a and b` returns True or False." | It returns one of its operands. |
| "Loop `else` runs only if the loop never started." | It runs whenever the loop ends without `break`. |
| "A default list is fresh on each call." | It is created once at definition and shared. |
| "Assigning to a global inside a function updates it." | It creates a local unless `global` is declared. |
| "`finally` does not run if `try` returns." | It always runs, and its own `return` wins. |

### Banking applications `[ILLUSTRATIVE]`

| Scenario | Unit 1 concept | Sensible choice |
|---|---|---|
| Amounts read from a CSV arrive as text | Explicit conversion, strong typing | Convert with `int()`/`float()` (or `Decimal` for money) and handle `ValueError` for bad rows |
| Interest computed with floats shows 0.30000000000000004 | Float representation | Use `decimal.Decimal` or round for display; never compare floats with `==` |
| A batch job must close a database connection even if a row fails | `finally` | Put the clean-up in `finally` (or a `with` block, M02) |
| Reject a withdrawal above the balance with a clear message | Custom exceptions | Raise `InsufficientFunds`, catch it at the API layer |
| Applying fees to a list of transactions | `map`/comprehension | `[t * 1.01 for t in txns if t > 0]` |
| Default "tags" list on a customer record grows mysteriously | Mutable default pitfall | Default to `None` and create the list inside |

### Unit 1 self-check (for your own understanding, not scored)

1. Why is Python called interpreted even though CPython compiles source code? *(It compiles to bytecode automatically and the virtual machine interprets that bytecode; there is no separate build step to an executable.)*
2. What is `-9 // 4` and `-9 % 4`? *(−3 and 3, because −9 = (−3 × 4) + 3.)*
3. What does `[] or "empty"` return? *("empty".)*
4. In a nested loop, does `break` in the inner loop stop the outer loop? *(No, only the inner loop.)*
5. Which clause runs when no exception occurs: `except` or `else`? *(`else`, then `finally`.)*

### Unit 1 revision summary

- **Paradigms:** procedural (steps), object-oriented (objects with state), functional (pure functions), declarative (say what: SQL). Python is multi-paradigm and interpreted via bytecode.
- **Types:** int (unlimited), float (C double), complex, bool (int subtype), str (immutable), None. Falsy = None, False, zeros, empties.
- **Mutability:** list/dict/set mutable; numbers/str/tuple immutable. Assignment binds names; it never copies.
- **Conversion:** int + float → float; `int()` truncates towards zero; Python is dynamic and strong; type hints are not enforced.
- **Operators:** `/` float, `//` floor, `%` sign of divisor, `**` right-associative and above unary minus; `&|^~<<>>`; `in` membership (dict keys); `is` identity.
- **Short-circuit:** `and`/`or` stop early and return an operand.
- **Control:** `break` exits innermost loop; `continue` next pass; `pass` nothing; loop `else` = no break.
- **Functions:** no return → None; positional before keyword; `*args` tuple, `**kwargs` dict; defaults evaluated once.
- **Scope:** LEGB; assignment makes local; `global`, `nonlocal`; closures keep enclosing variables.
- **Recursion:** base case + progress; before-call output top-down, after-call bottom-up; count calls with a recurrence.
- **Functional tools:** lambda (one expression), map/filter (lazy), reduce (fold), comprehensions.
- **Exceptions:** try → except/else → finally; `return` in finally wins; derive custom exceptions from `Exception`.

---
## Unit 2. Object-Oriented Programming concepts and basic data structures (S1.A.2)

**Official bullet (verbatim, SRC-001):** "Object-Oriented Programming concepts and basic data structures"

### Unit learning objectives

By the end of this unit you should be able to:

1. Define classes and objects in Python, and tell instance attributes from class attributes.
2. Explain the four pillars of OOP (abstraction, encapsulation, inheritance, polymorphism) and how Python supports each one.
3. Read a method resolution order and predict which method runs.
4. Choose between composition and inheritance for a described design.
5. Use Big-O notation to compare the cost of operations.
6. Describe arrays/lists, linked lists, stacks, queues, hash tables, sets, trees, heaps and graphs, and pick the right one for a task.
7. Trace stack and queue operations, tree traversals, heap insertions, binary search and simple sorting passes by hand.

### The big picture

```mermaid
flowchart TB
    subgraph OOP[Object-oriented programming]
      C[Class = blueprint] --> O[Objects = instances with state]
      O --> P1[Abstraction]
      O --> P2[Encapsulation]
      O --> P3[Inheritance]
      O --> P4[Polymorphism]
    end
    subgraph DS[Basic data structures]
      L[Linear: array/list, linked list, stack, queue]
      N[Non-linear: tree, heap, graph]
      H[Hash-based: hash table/dict, set]
    end
    BO[Big-O cost of operations] --> DS
    DS --> SS[Searching and sorting]
```

`[EXPLANATION]` The first half of the unit is about organising code around objects. The second half is about organising data so that the operations you need are cheap. Big-O is the measuring stick for "cheap", so it sits between the two halves.

---

### Lesson 2.1 · S1.A.2.01 · Object-Oriented Programming concepts: class, object, constructor (__init__), self, instance vs class attributes; the four pillars (overview) · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Define class, object (instance), method, constructor and `self`.
- Tell instance attributes from class attributes and predict which one a lookup finds.
- Name the four pillars of OOP in one line each.

**Concept**

`[FACT · SRC-046]` Creating a new **class** creates a new type of object, allowing new **instances** of that type to be made. Calling a class object creates a new instance. When a class defines an `__init__()` method, class instantiation automatically invokes `__init__()` for the newly created instance, and arguments given to the class are passed on to `__init__()`.

`[FACT · SRC-046]` The first argument of a method is conventionally called `self`; this is "nothing more than a convention: the name `self` has absolutely no special meaning to Python." It refers to the instance the method was called on.

`[FACT · SRC-046]` Instance variables are for data unique to each instance; class variables are for attributes and methods shared by all instances of the class. The tutorial warns that a mutable class variable such as a `tricks = []` list is shared by every instance, so per-object data belongs in `__init__` as an instance variable.

`[EXPLANATION]` `__init__` is usually called the **constructor**. Strictly, Python creates the empty object first and `__init__` then **initialises** it, so some texts call it the initialiser. Exam options that say "the constructor in Python is `__init__`" follow the common usage.

`[EXPLANATION]` **The four pillars**, previewed here and taught in Lessons 2.2 to 2.5:

| Pillar | One line |
|---|---|
| Abstraction | Expose *what* an object does, hide *how* (Lesson 2.2) |
| Encapsulation | Bundle data with the methods that use it and control access to the data (Lesson 2.3) |
| Inheritance | A new class reuses and extends an existing class: an "is-a" relationship (Lesson 2.4) |
| Polymorphism | One interface, many forms: the same call behaves according to the object's type (Lesson 2.5) |

**How it works** `[DERIVED]` (checked in CPython 3)

```python
class Account:
    bank = "Demo Bank"                 # class attribute: shared by all accounts

    def __init__(self, owner, balance=0):
        self.owner = owner             # instance attributes: one per object
        self.balance = balance

    def deposit(self, amt):            # method: self is the account it is called on
        self.balance += amt
        return self.balance

a1 = Account("Asha", 100)
a2 = Account("Ravi")
a1.deposit(50)
print(a1.balance, a2.balance)    # 150 0
print(a1.bank, a2.bank)          # Demo Bank Demo Bank
```

`[DERIVED]` Reading it without Python: `Account("Asha", 100)` creates an object and runs `__init__` with `owner="Asha"` and `balance=100`. `a1.deposit(50)` is really `Account.deposit(a1, 50)`, so only `a1`'s balance changes. Both objects read `bank` from the class.

**Worked example (L4: class vs instance attribute lookup)** `[DERIVED]`

```python
Account.bank = "New Bank"   # change the class attribute
print(a1.bank)              # New Bank   (a1 has no own 'bank', so it reads the class)
a1.bank = "Mine"            # creates an INSTANCE attribute on a1 only
print(a1.bank, a2.bank, Account.bank)   # Mine New Bank New Bank
```

`[EXPLANATION]` Attribute lookup checks the instance first and then the class; `[FACT · SRC-046]` if the attribute is not found in the class, the search proceeds to its base class, recursively. `[EXPLANATION]` Assigning through an instance creates an instance attribute that hides the class attribute for that one object (output above checked in CPython 3).

**Key terms**

| Term | Meaning |
|---|---|
| Class | Blueprint that defines attributes and methods |
| Object / instance | One concrete thing made from a class |
| Method | Function defined in a class; receives the instance as `self` |
| Constructor (`__init__`) | Initialises a new instance's attributes |
| Instance attribute | Belongs to one object (`self.balance`) |
| Class attribute | Defined in the class body; shared by all instances |

**Common mistakes**
- Thinking `self` is a keyword. It is a convention.
- Storing per-object data (especially a mutable list) as a class attribute, so all objects share it.
- Thinking `a1.bank = ...` changes the class attribute for everyone. It adds an instance attribute to `a1` only.

**Exam takeaways**
- Class = blueprint; object = instance; `__init__` initialises; `self` = the instance (by convention).
- Instance attributes are per object; class attributes are shared; lookup goes instance → class → base classes.
- Four pillars: abstraction, encapsulation, inheritance, polymorphism.

---

### Lesson 2.2 · S1.A.2.02 · OOP pillar - Abstraction (abstract base classes, interfaces) · `IMPLIED` · P2 · max L2

**Learning objectives**
- Define abstraction and an interface.
- Explain what an abstract base class is and why it cannot be instantiated.

**Concept**

`[EXPLANATION]` **Abstraction** means showing only the essential operations of an object and hiding the details of how they are done. A caller uses `loan.interest()` without knowing the formula inside. An **interface** is the set of operations a type promises to provide. Java has an `interface` keyword; Python expresses interfaces with abstract base classes or simply by convention (duck typing, Lesson 2.5).

`[FACT · SRC-209]` Python's `abc` module provides the infrastructure for defining **abstract base classes (ABCs)**. A class can become an ABC by deriving from the helper class `ABC`. A class whose metaclass is derived from `ABCMeta` (which `ABC` provides) **cannot be instantiated unless all of its abstract methods and properties are overridden**; abstract methods are marked with the `@abstractmethod` decorator.

`[FACT · SRC-204]` ABCs complement duck typing by providing a way to define interfaces; they can also recognise "virtual subclasses" that do not inherit from them.

**How it works** `[DERIVED]` (checked in CPython 3)

```python
from abc import ABC, abstractmethod

class Loan(ABC):
    @abstractmethod
    def interest(self):          # every concrete loan MUST provide this
        ...

class HomeLoan(Loan):
    def interest(self):
        return 8.5

Loan()                 # TypeError: Can't instantiate abstract class Loan ...
HomeLoan().interest()  # 8.5
```

**Key terms**

| Term | Meaning |
|---|---|
| Abstraction | Expose essential behaviour, hide implementation detail |
| Interface | The set of operations a type promises |
| Abstract base class | A class with abstract methods; cannot be instantiated directly |
| `@abstractmethod` | Marks a method that subclasses must override |

**Common mistakes**
- Confusing abstraction with encapsulation. Abstraction is about *what* is exposed (design); encapsulation is about bundling and *protecting* data (Lesson 2.3).
- Thinking an ABC can be instantiated if it has some concrete methods. Any un-overridden abstract method blocks instantiation.

**Exam takeaways**
- Abstraction hides "how"; the caller sees "what".
- An ABC with an un-overridden `@abstractmethod` cannot be instantiated (TypeError in Python).

---

### Lesson 2.3 · S1.A.2.03 · OOP pillar - Encapsulation (access control, Python name mangling, getters/setters, @property) · `IMPLIED` · P2 · max L4

**Learning objectives**
- Define encapsulation and compare access control in Java/C++ with Python's conventions.
- Predict the effect of a single and a double leading underscore.
- Use `@property` to validate an attribute, and judge when that is better than public attributes.

**Concept**

`[EXPLANATION]` **Encapsulation** is bundling an object's data with the methods that operate on it and restricting direct access to the data, so that the object can keep itself valid. In Java and C++ access is enforced by keywords: `private` (only the class), `protected` (the class and subclasses; in Java also the package) and `public` (anyone).

`[FACT · SRC-046]` Python has no truly private instance variables. By convention, a name with one leading underscore (`_spam`) is a non-public part of the API. Any identifier of the form `__spam` (at least two leading underscores, at most one trailing) is textually replaced with `_classname__spam` (**name mangling**). Mangling is designed mostly to avoid accidents (such as clashes with subclass names); it is still possible to access or modify such a variable.

`[FACT · SRC-210]` `property()` returns a property attribute; a typical use is to define a **managed attribute**. The `@property` decorator turns a method into a "getter" for a read-only attribute with the same name; a matching `@name.setter` adds a setter.

**How it works** `[DERIVED]` (checked in CPython 3)

```python
class Card:
    def __init__(self, limit):
        self._limit = limit       # one underscore: "internal, please don't touch"
        self.__pin = 1234         # two underscores: stored as _Card__pin

    @property
    def limit(self):              # read c.limit like an attribute
        return self._limit

    @limit.setter
    def limit(self, value):       # c.limit = value runs this check
        if value < 0:
            raise ValueError("negative")
        self._limit = value

c = Card(500)
c.limit = 800        # goes through the setter
print(c.limit)       # 800
c.limit = -1         # ValueError: negative
print(c.__pin)       # AttributeError (the name was mangled)
print(c._Card__pin)  # 1234 (mangling is not real privacy)
```

**Worked example (L4: design judgement)** `[ILLUSTRATIVE]`

A `Loan` class first exposes a public attribute `rate`. Later the bank requires that rates stay between 0 and 36 percent. With `@property`, you can add the check without changing any caller's code: callers still write `loan.rate = 9.5`, but the setter now validates. This is why Python code usually starts with public attributes and adds properties only when validation or computation is needed, instead of writing Java-style `get_rate()`/`set_rate()` methods everywhere.

**Comparison**

| Mechanism | Java/C++ | Python |
|---|---|---|
| Private | `private` keyword, compiler-enforced | `__name` mangling (avoids accidents, not enforced) |
| Protected / internal | `protected` keyword | `_name` convention only |
| Public | `public` keyword | Default |
| Controlled access | Getter/setter methods | `@property` (attribute syntax, method behaviour) |

**Key terms**

| Term | Meaning |
|---|---|
| Encapsulation | Bundle data with methods; restrict direct access |
| Access modifier | Keyword that controls visibility (Java/C++) |
| Name mangling | `__x` inside class `C` becomes `_C__x` |
| Getter / setter | Methods that read / validate-and-write an attribute |
| `@property` | Makes a method act like an attribute |

**Common mistakes**
- Saying Python enforces private attributes with `__`. It only renames them.
- Saying a single underscore changes behaviour. It is a convention (it does affect `from module import *`, which is outside this lesson).
- Treating encapsulation as "hiding all data". The aim is controlled access that keeps objects valid.

**Exam takeaways**
- Encapsulation = data + methods together, with controlled access.
- Python: `_x` convention, `__x` name mangling to `_Class__x`, no true privacy.
- `@property` gives validated access with plain attribute syntax.

---

### Lesson 2.4 · S1.A.2.04 · OOP pillar - Inheritance (single, multiple, multilevel, hierarchical; method resolution order; super()) · `IMPLIED` · P2 · max L2

**Learning objectives**
- Name the types of inheritance and draw each.
- Explain overriding and `super()`.
- Read a simple method resolution order (MRO).

**Concept**

`[EXPLANATION]` **Inheritance** lets a new class (the **derived**, **child** or **subclass**) reuse and extend an existing class (the **base**, **parent** or **superclass**). It models an **"is-a"** relationship: a `SavingsAccount` *is an* `Account`.

| Type | Shape |
|---|---|
| Single | B inherits from A |
| Multilevel | C inherits from B, which inherits from A |
| Hierarchical | B and C both inherit from A |
| Multiple | C inherits from both A and B (Python and C++ allow it; Java classes do not, though Java interfaces can be combined) |
| Hybrid | A mix of the above, for example the "diamond" (B and C from A, D from B and C) |

`[FACT · SRC-046]` When an attribute is not found in a class, the search proceeds to its base class, recursively. Derived classes may **override** methods of their base classes, and an overriding method may extend the base method by calling `BaseClassName.methodname(self, arguments)`. `isinstance(obj, cls)` is true if `obj` is an instance of `cls` or of a class derived from it; `issubclass(bool, int)` is `True`.

`[FACT · SRC-046]` With multiple inheritance, "in the simplest cases" the search is depth-first, left-to-right, not searching twice in the same class; in fact the **method resolution order** changes dynamically to support cooperative calls to `super()`. `[FACT · SRC-204]` The MRO is the order in which base classes are searched for a member. `[FACT · SRC-210]` `super()` returns a proxy object that delegates method calls to a **parent or sibling** class, which is useful for accessing inherited methods that have been overridden.

**How it works** `[DERIVED]` (checked in CPython 3)

```python
class A:
    def who(self): return "A"
class B(A):
    def who(self): return "B" + super().who()
class C(A):
    def who(self): return "C" + super().who()
class D(B, C):
    pass

print([k.__name__ for k in D.__mro__])   # ['D', 'B', 'C', 'A', 'object']
print(D().who())                         # BCA
```

`[DERIVED]` Reading it: D has no `who`, so the MRO finds B's. In B, `super()` moves to the **next class in D's MRO**, which is C (a sibling of B, not B's parent A). C's `super()` then reaches A. Result "BCA". Each class appears once, which is how Python handles the diamond.

**Key terms**

| Term | Meaning |
|---|---|
| Base / derived class | Parent / child in an inheritance relationship |
| Overriding | Child defines a method with the same name as the parent's |
| "Is-a" | The relationship inheritance models |
| MRO | Order in which classes are searched for an attribute |
| `super()` | Delegates to the next class in the MRO (parent or sibling) |

**Common mistakes**
- Thinking `super()` always means "my direct parent". In multiple inheritance it means "next in the MRO".
- Thinking Java classes support multiple inheritance. Java allows one superclass and many interfaces.
- Using inheritance for a "has-a" relationship (see Lesson 2.7).

**Exam takeaways**
- Single, multilevel, hierarchical, multiple, hybrid.
- Lookup: instance → class → bases in MRO order; overriding replaces, `super()` extends.
- Diamond `D(B, C)` with B, C from A: MRO D, B, C, A, object.

---

### Lesson 2.5 · S1.A.2.05 · OOP pillar - Polymorphism (method overriding, overloading, duck typing, operator overloading) · `IMPLIED` · P2 · max L2

**Learning objectives**
- Define polymorphism and its forms.
- Explain why Python has no signature-based method overloading.
- Recognise duck typing and operator overloading.

**Concept**

`[EXPLANATION]` **Polymorphism** ("many forms") means one interface can be used with objects of different types, and each object responds in its own way. Its common forms:

| Form | Meaning | Binding time |
|---|---|---|
| Method overriding | A subclass redefines an inherited method; the object's actual class decides which runs | Run time (dynamic) |
| Method overloading | Several methods with the same name but different parameter lists in one class (Java, C++) | Compile time (static) |
| Operator overloading | Defining what `+`, `==` and so on mean for your class | Depends on language |
| Duck typing | Any object with the right method works, whatever its class | Run time |

`[FACT · SRC-216]` Python does not choose between methods by signature. The FAQ's answer to "How do I overload constructors (or methods)?" is to write a single constructor (or method) that catches all cases using default arguments. `[EXPLANATION]` If a class defines two methods with the same name, the second definition simply replaces the first (observed in CPython 3: calling the first form then raises `TypeError`).

`[FACT · SRC-204]` **Duck typing** is a style that does not look at an object's type to decide whether it has the right interface; the method is simply called ("If it looks like a duck and quacks like a duck, it must be a duck"). It enables polymorphic substitution and typically uses `hasattr()` tests or the EAFP style ("easier to ask for forgiveness than permission": assume the attribute exists and catch the exception).

`[FACT · SRC-215]` Python's operators correspond to special methods: `operator.add(x, y)` is equivalent to `x + y`, and many function names are the special-method names without the double underscores. `[EXPLANATION]` Defining `__add__` in a class therefore defines what `+` does for its objects: that is **operator overloading**.

**How it works** `[DERIVED]` (checked in CPython 3)

```python
class Shape:
    def area(self): return 0
class Square(Shape):
    def __init__(self, s): self.s = s
    def area(self): return self.s * self.s       # overrides Shape.area
class Circle(Shape):
    def __init__(self, r): self.r = r
    def area(self): return 3 * self.r * self.r   # 3 instead of pi, for hand arithmetic

print([s.area() for s in [Square(2), Circle(1)]])   # [4, 3]  same call, different behaviour
```

```python
class Duck:
    def speak(self): return "quack"
class Robot:                      # not related to Duck at all
    def speak(self): return "beep"
print([x.speak() for x in (Duck(), Robot())])        # ['quack', 'beep']  duck typing
```

**Key terms**

| Term | Meaning |
|---|---|
| Polymorphism | Same interface, behaviour depends on the object |
| Overriding | Subclass replaces an inherited method (run-time polymorphism) |
| Overloading | Same name, different parameters (compile-time; not by signature in Python) |
| Duck typing | Use any object that has the needed method |
| Operator overloading | Special methods such as `__add__` define operators for a class |
| EAFP | Try the operation, handle the exception if it fails |

**Common mistakes**
- Saying Python supports Java-style method overloading. It does not; use default or variable arguments.
- Confusing overriding (subclass, same signature) with overloading (same class, different signatures).
- Thinking duck typing needs a shared base class. It does not.

**Exam takeaways**
- Overriding = run-time polymorphism; overloading = compile-time (not native in Python).
- Duck typing: behaviour, not type, decides.
- Operators map to special methods (`+` → `__add__`).

---

### Lesson 2.6 · S1.A.2.06 · Dunder/magic methods (__str__, __repr__, __eq__, __len__) · `IMPLIED` · P2 · max L2

**Learning objectives**
- Explain what dunder (special) methods are and when Python calls them.
- Tell `__str__` from `__repr__`, and `__eq__` from `is`.

**Concept**

`[FACT · SRC-204]` A **special method** is called implicitly by Python to perform an operation on a type, such as addition; its name starts and ends with double underscores. "**Dunder**" is informal shorthand for "double underscore" (`__init__` is "dunder init").

`[FACT · SRC-210]` `repr(obj)` returns a printable representation of an object; for many types it tries to return a string that would recreate an object with the same value when passed to `eval()`, and a class controls it by defining `__repr__()`. `len(obj)` returns the number of items. `[FACT · SRC-202]` An object is considered false in a condition if its class defines `__bool__()` returning `False` or `__len__()` returning zero.

`[EXPLANATION]` The usual division of labour:

| Method | Called by | Purpose |
|---|---|---|
| `__init__` | `ClassName(...)` | Initialise a new instance |
| `__str__` | `str(obj)`, `print(obj)`, f-strings | Readable text for end users |
| `__repr__` | `repr(obj)`, the interactive prompt, containers when printed | Unambiguous text for developers, ideally valid Python |
| `__eq__` | `a == b` | Value equality (without it, `==` falls back to identity) |
| `__len__` | `len(obj)` | Number of items; also used for truthiness |
| `__add__` | `a + b` | Operator overloading (Lesson 2.5) |

`[EXPLANATION]` If a class defines `__repr__` but not `__str__`, `str()` and `print()` use `__repr__` (observed in CPython 3). Defining `__eq__` without `__hash__` makes instances unhashable, so they can no longer be dict keys or set members (observed in CPython 3; consistent with `[FACT · SRC-204]` hashable objects need both `__hash__` and `__eq__`, and objects that compare equal must have the same hash).

**How it works** `[DERIVED]` (checked in CPython 3)

```python
class Money:
    def __init__(self, amt): self.amt = amt
    def __add__(self, other): return Money(self.amt + other.amt)
    def __eq__(self, other):  return self.amt == other.amt
    def __repr__(self):       return f"Money({self.amt})"
    def __str__(self):        return f"Rs {self.amt}"

m = Money(5) + Money(7)
print(m)                     # Rs 12          (print uses __str__)
print(repr(m))               # Money(12)      (__repr__)
print([m])                   # [Money(12)]    (a list shows its items' __repr__)
print(m == Money(12))        # True           (__eq__ compares amounts)
print(Money(1) is Money(1))  # False          (two different objects)
```

**Key terms**

| Term | Meaning |
|---|---|
| Dunder / special method | `__name__` method that Python calls implicitly |
| `__str__` | Readable string for users |
| `__repr__` | Unambiguous developer string |
| `__eq__` | Defines `==` |
| `__len__` | Defines `len()` |

**Common mistakes**
- Calling dunder methods directly (`m.__len__()`) instead of using `len(m)`. Both work, but the built-in is the intended interface.
- Expecting `print([m])` to use `__str__`. Containers show their items' `__repr__`.
- Thinking `__eq__` changes `is`. `is` always compares identity.

**Exam takeaways**
- Dunder methods hook objects into built-in syntax: `+` → `__add__`, `==` → `__eq__`, `len()` → `__len__`.
- `__str__` for users, `__repr__` for developers; `print` uses `__str__` (falls back to `__repr__`).

---

### Lesson 2.7 · S1.A.2.07 · Composition vs inheritance · `IMPLIED` · P2 · max L4

**Learning objectives**
- Distinguish "is-a" (inheritance) from "has-a" (composition).
- Choose composition or inheritance for a described design and justify it.

**Concept**

`[EXPLANATION]` **Inheritance** models "is-a": a `HomeLoan` is a `Loan`. **Composition** models "has-a": a `Car` has an `Engine`, built by storing an `Engine` object as an attribute and **delegating** to it. Aggregation is a looser "has-a" where the part can exist independently of the whole (a `Branch` has `Employee`s who exist without it).

`[EXPLANATION]` The widely taught guideline "favour composition over inheritance" (from the object-oriented design literature) rests on these trade-offs:

| Aspect | Inheritance | Composition |
|---|---|---|
| Relationship | is-a | has-a |
| Coupling | Tight: child depends on parent internals; a parent change can break children | Looser: depends only on the part's interface |
| Flexibility | Fixed when the class is written | The part can be swapped at run time |
| Reuse | All parent behaviour comes along, wanted or not | Only what you delegate |
| Polymorphism | Natural via overriding | Achieved by swapping parts that share an interface |

`[FLAG]` "Favour composition over inheritance" is design guidance, not a rule; this module did not inspect the original design-patterns text, so the guideline is presented as an explanation, not a sourced fact.

**How it works** `[DERIVED]` (checked in CPython 3)

```python
class Engine:
    def start(self): return "vroom"

class Car:
    def __init__(self):
        self.engine = Engine()          # Car HAS-A Engine
    def start(self):
        return self.engine.start()      # delegate the work to the part

print(Car().start())                    # vroom
```

**Worked example (L4: choose a design)** `[ILLUSTRATIVE]`

A bank needs notifications by SMS, e-mail and app push, and a customer's preferred channel can change at any time.
- Inheritance design: `SMSCustomer(Customer)`, `EmailCustomer(Customer)` and so on. Changing a customer's channel means changing the object's class, and a customer who wants two channels needs multiple inheritance.
- Composition design: `Customer` has a `notifier` attribute holding any object with a `send(message)` method. Changing channel is `customer.notifier = SMSNotifier()`.
- Better choice: **composition**, because the channel is something a customer *has* and it changes at run time. Inheritance remains right for genuine "is-a" hierarchies with stable shared behaviour, such as `SavingsAccount` and `CurrentAccount` both being `Account`s.

**Key terms**

| Term | Meaning |
|---|---|
| Composition | Building an object from other objects it owns ("has-a") |
| Aggregation | Weaker "has-a"; parts can exist on their own |
| Delegation | Forwarding a call to a contained object |
| Coupling | How strongly one class depends on another's internals |

**Common mistakes**
- Using inheritance only to reuse a few methods when there is no "is-a" relationship.
- Thinking composition rules out polymorphism. Swappable parts with a shared interface are polymorphic.

**Exam takeaways**
- is-a → inheritance; has-a → composition.
- Composition: looser coupling, run-time flexibility; inheritance: natural overriding but tight coupling.

---
### Lesson 2.8 · S1.A.2.17 · Big-O time and space complexity of common operations · `SUPPORTING` · P3 · max L3

> **Classification note.** The package classifies this as SUPPORTING: Big-O is not named in the DM bullet, but every data-structure comparison in this unit needs it. It is taught here, before the data-structure lessons, as background. It is not promoted to core. Supporting topics may appear in at most 5% of full-mock items under the package rules, and this lesson carries a small number of practice questions.

**Learning objectives**
- Explain what O(g(n)) means.
- Rank common growth rates.
- Work out the complexity of simple loops and of common list, dict and set operations.

**Concept**

`[FACT · SRC-207]` Big-O notation is "a theoretical measure of the execution of an algorithm, usually the time or memory needed, given the problem size n". Informally, f(n) = O(g(n)) means f(n) is less than some constant multiple of g(n) (for large enough n); it is an **asymptotic upper bound**. Strictly, 3n + 4 is O(n²) too, but big-O is often (mis)used to mean the tight growth rate.

`[EXPLANATION]` In practice: count how the number of basic steps grows with input size n, keep the fastest-growing term and drop constant factors. 3n + 4 → O(n); n²/2 + 10n → O(n²). **Time complexity** counts steps; **space complexity** counts extra memory.

**Growth rates, slowest to fastest** `[EXPLANATION]`

| Big-O | Name | Example |
|---|---|---|
| O(1) | Constant | Read `lst[k]`; dict lookup (average) |
| O(log n) | Logarithmic | Binary search; loop that halves n |
| O(n) | Linear | Scan a list; `x in lst` |
| O(n log n) | Linearithmic | Merge sort; Python's `sort` |
| O(n²) | Quadratic | Two nested loops over n; bubble sort |
| O(2ⁿ) | Exponential | Naive recursive Fibonacci (Lesson 1.13) |

`[DERIVED]` For n = 1,024: log₂ n = 10, n log₂ n ≈ 10,240, n² ≈ 1,048,576 (about a million).

**Costs of Python's built-in containers** `[FACT · SRC-206]` (CPython, average case)

| Operation | Cost | Note from the source |
|---|---|---|
| `lst.append(x)` | O(1) | Amortised: occasional resizing moves everything |
| `lst[k]` (get item) | O(1) | |
| `lst.pop()` (from the end) | O(1) | Operating at the end moves nothing |
| `lst.pop(k)`, `lst.insert(k, x)` | O(n − k) | Everything after position k must move, so near the front ≈ O(n) |
| `x in lst` | O(n) | Linear scan |
| `lst.sort()` | O(n log n) | |
| `x in s` (set) | O(1) average | Worst case O(n) |
| `d[key]`, `d[key] = v` (dict) | O(1) average | Worst case O(n) when every key hashes to the same value |

**How it works** `[DERIVED]`

```python
i = n
while i > 1:
    i = i // 2       # halves each time: about log2(n) iterations -> O(log n)

for i in range(n):
    for j in range(n):
        pass         # n * n iterations -> O(n^2)

for i in range(n):
    for j in range(i):
        pass         # 0 + 1 + ... + (n-1) = n(n-1)/2 iterations -> still O(n^2)
```

**Key terms**

| Term | Meaning |
|---|---|
| Big-O | Asymptotic upper bound on growth |
| Time / space complexity | Growth of steps / of extra memory with n |
| Amortised O(1) | Usually O(1); rare expensive steps average out |
| Average vs worst case | Typical inputs vs the most unfavourable inputs |

**Common mistakes**
- Keeping constants: O(2n) is written O(n).
- Thinking the triangular nested loop (`range(i)` inside `range(n)`) is O(n log n). It is O(n²).
- Thinking dict lookup is always O(1). It is O(1) on average; the worst case is O(n).

**Exam takeaways**
- O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ).
- Halving loop → O(log n); two nested full loops → O(n²).
- list append and index O(1); insert/pop at the front O(n); `in` on a list O(n), on a set/dict O(1) average.

---

### Lesson 2.9 · S1.A.2.08 · Basic data structures: overview (linear vs non-linear); arrays and Python lists (indexing, slicing, append/insert costs) · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Classify data structures as linear or non-linear.
- Explain how an array stores items and why indexing is O(1).
- Index and slice Python lists, including negative indices and steps.
- Choose a structure for a described access pattern.

**Concept**

`[EXPLANATION]` A **data structure** is a way of organising data so that certain operations are efficient. **Linear** structures arrange items in a sequence, each with at most one predecessor and one successor: arrays, linked lists, stacks, queues. **Non-linear** structures allow branching or networks: trees, heaps, graphs. Hash tables organise items by key rather than by position.

`[EXPLANATION]` An **array** stores items in one contiguous block of memory. The address of item k is start + k × (item size), so reading any item takes one calculation: O(1) **random access**. The cost is that inserting or deleting in the middle means shifting every later item.

`[FACT · SRC-206]` Python's `list` is a mutable sequence. Its largest costs come from growing beyond the current allocation (everything must move) or inserting or deleting near the beginning (everything after must move); if you need to add or remove at both ends, use `collections.deque`. `[EXPLANATION]` In CPython a list is a dynamic array of references to objects, which is why indexing is O(1) and why it can hold mixed types.

`[FACT · SRC-202]` A slice `s[i:j:k]` takes items from index i up to but **never including** j, in steps of k; k cannot be zero. `[FACT · SRC-214]` An index out of range raises `IndexError`, but slice indices are silently truncated to the allowed range. `[FACT · SRC-045]` `a.insert(0, x)` inserts at the front; `a.pop()` removes and returns the last item.

**How it works** `[DERIVED]` (checked in CPython 3)

```python
a = [10, 20, 30, 40, 50]
#    0   1   2   3   4      positive indices
#   -5  -4  -3  -2  -1      negative indices
a[1:4]      # [20, 30, 40]      from 1 up to (not including) 4
a[-2:]      # [40, 50]          last two
a[::2]      # [10, 30, 50]      every second item
a[::-1]     # [50, 40, 30, 20, 10]  reversed copy
a[4:1:-1]   # [50, 40, 30]      backwards from 4 down to (not including) 1
a[10:]      # []                slice beyond the end: no error
a[10]       # IndexError        index beyond the end: error
```

**Worked example (L4: choose a structure)** `[ILLUSTRATIVE]`

| Need | Best basic structure | Why |
|---|---|---|
| Read the 500th transaction instantly | Array / list | O(1) indexing |
| Process service requests in arrival order | Queue (deque) | FIFO; O(1) at both ends (Lesson 2.12) |
| Undo the last edit in a form | Stack | LIFO (Lesson 2.11) |
| Find a customer by account number | Hash table / dict | O(1) average lookup by key (Lesson 2.13) |
| Always serve the highest-priority alert next | Heap / priority queue | O(log n) insert and remove-min (Lesson 2.16) |
| Model which accounts transferred money to which | Graph | Network of relationships (Lesson 2.17) |

**Key terms**

| Term | Meaning |
|---|---|
| Linear structure | Items in sequence (array, linked list, stack, queue) |
| Non-linear structure | Branching or network (tree, heap, graph) |
| Random access | Reach any position directly in O(1) |
| Dynamic array | Array that grows by reallocating; Python's list |
| Slice | `s[i:j:k]`, end index excluded |

**Common mistakes**
- Including the end index in a slice. `a[1:4]` has 3 items.
- Expecting a slice past the end to raise an error. Only indexing does.
- Thinking `insert(0, x)` is as cheap as `append(x)`. Front insertion is O(n).

**Exam takeaways**
- Linear: array, linked list, stack, queue. Non-linear: tree, heap, graph.
- Array/list: O(1) index, O(1) amortised append, O(n) insert/delete near the front.
- Slices exclude the end and never raise `IndexError`; `a[::-1]` reverses.

---

### Lesson 2.10 · S1.A.2.09 · Basic data structures - linked lists (singly, doubly, circular) · `IMPLIED` · P2 · max L3

**Learning objectives**
- Describe singly, doubly and circular linked lists.
- Compare linked lists with arrays for access, insertion and memory.
- Trace a traversal and an insertion at the head.

**Concept**

`[FACT · SRC-207]` A **linked list** is "a list implemented by each item having a link to the next item". The first item, the **head**, is reached through a fixed head pointer. An ordinary linked list must be searched with a **linear search**. Specialisations include the doubly linked list and the circular list, and a linked list can be used to implement other structures such as a queue or a stack.

`[EXPLANATION]`
- **Singly linked:** each node holds data and a `next` link; the last node's `next` is null (`None`).
- **Doubly linked:** each node also holds a `prev` link, so you can move backwards and delete a node you hold a reference to without searching for its predecessor. Costs an extra link per node.
- **Circular:** the last node links back to the first (a circular doubly linked list also links first back to last). Useful for round-robin scheduling.

**Linked list vs array** `[EXPLANATION]`

| Operation | Array / Python list | Singly linked list |
|---|---|---|
| Access k-th item | O(1) | O(k): follow links from the head |
| Insert/delete at the front | O(n) (shift) | O(1) (relink the head) |
| Insert/delete after a node you already hold | O(n) (shift) | O(1) |
| Search for a value | O(n) | O(n) `[FACT · SRC-207]` linear search |
| Memory | Contiguous block | Extra link per node; nodes can be anywhere |

**How it works** `[DERIVED]` (checked in CPython 3)

```python
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None          # link to the next node (None = end)

head = Node(1)
head.next = Node(2)
head.next.next = Node(3)          # 1 -> 2 -> 3 -> None

n = head
while n:                          # traversal: follow next links until None
    print(n.data)                 # prints 1, 2, 3
    n = n.next

new = Node(0)                     # insert at the head in O(1):
new.next = head                   # 1) new node points to the old head
head = new                        # 2) head now points to the new node -> 0 -> 1 -> 2 -> 3
```

**Key terms**

| Term | Meaning |
|---|---|
| Node | One element: data plus link(s) |
| Head / tail | First / last node |
| Singly / doubly linked | One `next` link / `next` and `prev` links |
| Circular list | Last node links back to the first |

**Common mistakes**
- Claiming linked lists give O(1) access by position. Access is O(n).
- Updating `head` before linking the new node to the old head (the rest of the list is lost).
- Thinking Python's `list` is a linked list. It is a dynamic array.

**Exam takeaways**
- Linked list: O(1) insert/delete at a known node or the head; O(n) access and search.
- Doubly linked: backwards traversal and easy deletion, at the cost of extra memory.
- Circular: last links to first (round-robin).

---

### Lesson 2.11 · S1.A.2.10 · Basic data structures - stacks (LIFO, push/pop, applications such as expression evaluation, undo) · `IMPLIED` · P2 · max L3

**Learning objectives**
- Define a stack and its operations.
- Evaluate a postfix expression and convert infix to postfix with a stack.
- List typical stack applications.

**Concept**

`[FACT · SRC-207]` A **stack** is "a collection of items in which only the most recently added item may be removed": **last-in, first-out (LIFO)**. Its operations are **push** (add on top), **pop** (remove and return the top) and **top/peek** (read the top without removing).

`[FACT · SRC-045]` A Python list works as a stack: `append()` pushes onto the top and `pop()` without an index removes from the top. Both are O(1) (`[FACT · SRC-206]` operating at the end moves nothing).

`[EXPLANATION]` **Applications:** undo/redo; the browser "back" button; matching brackets; evaluating postfix expressions; converting infix to postfix; the function call stack (Lesson 1.13); depth-first search (Lesson 2.17 box).

**How it works: postfix evaluation** `[DERIVED]` (checked in CPython 3)

`[EXPLANATION]` In **postfix** (Reverse Polish) notation the operator follows its operands: infix `2 + 3 * 4` is postfix `2 3 4 * +`. Rule: read left to right; push numbers; on an operator, pop two values (the first pop is the **right** operand), apply, push the result.

| Token | Action | Stack after (top on the right) |
|---|---|---|
| 2 | push | 2 |
| 3 | push | 2 3 |
| 4 | push | 2 3 4 |
| * | pop 4, pop 3, push 3×4 | 2 12 |
| + | pop 12, pop 2, push 2+12 | 14 |

Result **14**. A longer one: `5 1 2 + 4 * + 3 -` → 5, (1+2)=3, 3×4=12, 5+12=17, 17−3 = **14**.

**Infix to postfix (operator stack)** `[DERIVED]`

Rules: operands go straight to the output; `(` is pushed; `)` pops to the output until `(`; an operator first pops any operator on the stack with **greater or equal** precedence (left-associative), then is pushed; at the end, pop everything.

| Infix | Postfix |
|---|---|
| `A + B * C` | `A B C * +` |
| `(A + B) * C` | `A B + C *` |
| `A * B + C / D` | `A B * C D / +` |
| `A - B + C` | `A B - C +` (equal precedence: left to right) |

**Worked example (bracket matching)** `[DERIVED]` Push every opening bracket; on a closing bracket, pop and check that it matches. `{[()]}` is balanced; `([)]` is not (the `)` meets `[`); `((` is not (stack not empty at the end).

**Key terms**

| Term | Meaning |
|---|---|
| LIFO | Last in, first out |
| Push / pop / peek | Add on top / remove top / read top |
| Postfix (RPN) | Operator after operands; no brackets needed |
| Stack overflow / underflow | Push on a full bounded stack / pop from an empty stack |

**Common mistakes**
- Reversing the operands of `-` or `/` in postfix evaluation. The first value popped is the right operand.
- Thinking a queue is LIFO. Queues are FIFO.

**Exam takeaways**
- Stack = LIFO; push/pop at the top in O(1).
- Postfix evaluation: push operands; operator pops right then left.
- Uses: undo, back button, brackets, expression conversion, call stack, DFS.

---

### Lesson 2.12 · S1.A.2.11 · Basic data structures - queues (FIFO, circular queue, deque, priority queue) · `IMPLIED` · P2 · max L3

**Learning objectives**
- Define a queue and its operations.
- Explain circular queues, deques and priority queues.
- Explain why a Python list is a poor queue and what to use instead.

**Concept**

`[FACT · SRC-207]` A **queue** is "a collection of items in which only the earliest added item may be accessed": **first-in, first-out (FIFO)**. Items join at the tail (**enqueue**) and leave from the head (**dequeue**). Related structures include the deque, the stack and the priority queue.

`[FACT · SRC-045]` A list can be used as a queue, but it is not efficient: appends and pops at the end are fast, while inserts or pops at the beginning are slow because all other elements must shift. Use `collections.deque`, designed for fast appends and pops at both ends.

`[FACT · SRC-213]` A **deque** ("double-ended queue", pronounced "deck") generalises stacks and queues and supports appends and pops from either side with approximately O(1) performance; lists incur O(n) memory movement for `pop(0)` and `insert(0, v)`. `appendleft` adds on the left, `popleft` removes from the left. A deque created with `maxlen` is bounded: once full, adding at one end discards items from the other.

`[EXPLANATION]` A **circular queue** (ring buffer) stores a fixed-size queue in an array whose end wraps around to the start, using `front` and `rear` indices that advance modulo the capacity. It reuses freed slots without shifting. A **priority queue** serves the item with the highest priority (or smallest key) first, regardless of arrival order; it is usually implemented with a heap (Lesson 2.16). `[FACT · SRC-208]` A priority queue is a common use of a heap.

**How it works** `[DERIVED]` (checked in CPython 3)

```python
from collections import deque
q = deque()
q.append("c1"); q.append("c2"); q.append("c3")   # enqueue at the right
q.popleft()          # 'c1'  - first in, first out; q is now c2, c3

d = deque([1, 2, 3])
d.appendleft(0)      # 0 1 2 3
d.append(4)          # 0 1 2 3 4
d.pop()              # removes 4 from the right
d.popleft()          # removes 0 from the left -> 1 2 3

d = deque(maxlen=3)
for x in range(5):
    d.append(x)      # keeps only the last three: 2 3 4
```

**Worked example (circular queue indices)** `[ILLUSTRATIVE]` Capacity 5, indices 0 to 4. After enqueuing A, B, C, D, E (rear = 4) and dequeuing A and B (front = 2), the next enqueue F goes to index (4 + 1) mod 5 = **0**, the slot A vacated.

**Key terms**

| Term | Meaning |
|---|---|
| FIFO | First in, first out |
| Enqueue / dequeue | Add at the rear / remove from the front |
| Circular queue | Fixed array whose indices wrap around (mod capacity) |
| Deque | Double-ended queue: add/remove at both ends |
| Priority queue | Remove the highest-priority item first |

**Common mistakes**
- Using `list.pop(0)` for a queue in performance-sensitive code. It is O(n); use `deque.popleft()`.
- Thinking a priority queue is FIFO. Priority decides, not arrival time (ties may be broken by arrival).

**Exam takeaways**
- Queue = FIFO; deque = both ends O(1); circular queue = wrap-around indices mod capacity.
- Priority queue → heap. Python: `collections.deque` for queues, `heapq` for priority queues.

---

### Lesson 2.13 · S1.A.2.12 · Basic data structures - hash tables / dictionaries (hashing, collisions, chaining, open addressing) · `IMPLIED` · P2 · max L3

**Learning objectives**
- Explain how a hash table maps keys to positions.
- Define a collision and resolve it with chaining and with linear probing.
- State the average and worst-case lookup cost, and what Python's dict requires of its keys.

**Concept**

`[FACT · SRC-207]` A **hash table** is "a dictionary in which keys are mapped to array positions by hash functions". When the keys of more than one item map to the same position, that is a **collision**. Collision-resolution schemes divide into **open addressing**, **chaining** and keeping a special overflow area; some open-addressing schemes suffer from **clustering**. Complexity depends on the hash function and the scheme, but may be constant, Θ(1), if the table is big enough or grows.

`[EXPLANATION]`
- **Separate chaining:** each slot holds a list (chain) of all items that hash there. Lookup hashes to the slot, then scans its chain.
- **Open addressing:** all items live in the array itself. On a collision, probe other slots in a fixed sequence. **Linear probing** tries slot h, h+1, h+2, … (wrapping around) until an empty slot is found. Runs of occupied slots ("primary clustering") make later probes longer.
- **Load factor** = items ÷ slots. As it rises, collisions rise, so tables grow (rehash) past a threshold.

`[FACT · SRC-206]` In CPython, dict get and set are O(1) on average, assuming a robust hash function and well-distributed keys; in the worst case, when every key hashes to the same value, they take O(n). `[FACT · SRC-204]` A dictionary is an associative array whose keys can be any object with `__hash__()` and `__eq__()` methods; mutable containers such as lists are not hashable. `[FACT · SRC-045]` Dictionary keys can be any immutable type; lists cannot be keys.

**How it works: linear probing by hand** `[DERIVED]` (checked in CPython 3)

Table of 7 slots (0 to 6), hash h(k) = k mod 7, insert 10, 17, 24, 5 in that order:

| Key | k mod 7 | Probe sequence | Placed in slot |
|---|---|---|---|
| 10 | 3 | 3 | 3 |
| 17 | 3 | 3 (taken) → 4 | 4 |
| 24 | 3 | 3 → 4 (taken) → 5 | 5 |
| 5 | 5 | 5 (taken) → 6 | 6 |

Final table: `[_, _, _, 10, 17, 24, 5]`. With **chaining** instead, slot 3 would hold the chain 10 → 17 → 24 and slot 5 would hold 5.

**Key terms**

| Term | Meaning |
|---|---|
| Hash function | Maps a key to a slot index |
| Collision | Two keys map to the same slot |
| Chaining | Each slot holds a list of colliding items |
| Open addressing | Colliding items go to other slots in the array |
| Linear probing | Try the next slot, then the next, wrapping around |
| Load factor | Items ÷ slots |
| Clustering | Runs of filled slots that slow open addressing |

**Common mistakes**
- Saying hash-table lookup is O(1) in the worst case. It is O(1) on average; O(n) worst case.
- Forgetting to wrap around to slot 0 at the end of the table in linear probing.
- Using a list as a dict key. Keys must be hashable.

**Exam takeaways**
- Hash → slot; collisions resolved by chaining (lists per slot) or open addressing (probe other slots).
- Linear probing: h, h+1, h+2 … mod size; clustering is its weakness.
- Python dict: O(1) average, O(n) worst; keys must be hashable.

---

### Lesson 2.14 · S1.A.2.13 · Basic data structures - sets · `IMPLIED` · P2 · max L2

**Learning objectives**
- Define a set and its main uses.
- Apply union, intersection, difference and symmetric difference.

**Concept**

`[FACT · SRC-045]` A **set** is an unordered collection with no duplicate elements. Basic uses are membership testing and eliminating duplicate entries. Curly braces or `set()` create sets, but an empty set must be written `set()`, because `{}` creates an empty dictionary. `[FACT · SRC-204]` Set members must be hashable, because sets use the hash value internally; `frozenset` is an immutable set and is hashable when its elements are. `[FACT · SRC-206]` Membership `x in s` is O(1) on average (set and dict implementations are similar).

**How it works** `[DERIVED]` (checked in CPython 3)

| Expression with `A = {1, 2, 3, 4}`, `B = {3, 4, 5}` | Result | Meaning |
|---|---|---|
| `A \| B` | `{1, 2, 3, 4, 5}` | Union: in either |
| `A & B` | `{3, 4}` | Intersection: in both |
| `A - B` | `{1, 2}` | Difference: in A, not in B |
| `A ^ B` | `{1, 2, 5}` | Symmetric difference: in exactly one |
| `3 in A` | `True` | Membership, O(1) average |
| `len(set([1, 1, 2, 3, 3, 3]))` | `3` | Duplicates removed |

**Key terms**

| Term | Meaning |
|---|---|
| Set | Unordered, no duplicates, hashable members |
| frozenset | Immutable set; can be a dict key or set member |
| Union / intersection / difference / symmetric difference | `\|` / `&` / `-` / `^` |

**Common mistakes**
- Writing `{}` for an empty set. That is an empty dict.
- Expecting a set to keep insertion order or allow indexing (`s[0]` is a TypeError).
- Putting a list inside a set. Lists are unhashable.

**Exam takeaways**
- Set: unordered, unique, hashable members; O(1) average membership.
- `|` union, `&` intersection, `-` difference, `^` symmetric difference; empty set is `set()`.

---

### Lesson 2.15 · S1.A.2.14 · Basic data structures - trees (binary tree, binary search tree, traversals in/pre/post/level order) · `IMPLIED` · P2 · max L3

**Learning objectives**
- Use tree vocabulary (root, child, leaf, height) and define a binary tree and a binary search tree (BST).
- Build a BST from an insertion order.
- Produce inorder, preorder, postorder and level-order traversals by hand.

**Concept**

`[FACT · SRC-207]` A **binary tree** is a tree with at most two children per node; formally it is either empty, or a root node with a left binary tree and a right binary tree. A **binary search tree** is a binary tree in which every node's left subtree has keys **less** than the node's key and every right subtree has keys **greater**.

`[FACT · SRC-207]` **Inorder traversal** processes the left subtree, then the root, then the right subtree. Breadth-first search in a tree is equivalent to a **level-order** traversal and is typically implemented with a queue.

`[EXPLANATION]` Vocabulary: the **root** is the top node; a **leaf** has no children; the **depth** of a node is its number of edges from the root; the **height** of a tree is the depth of its deepest leaf (some texts count nodes instead of edges, so read each question's definition). A binary tree of height h (counting edges) has at most 2^(h+1) − 1 nodes.

`[EXPLANATION]` The four traversals:

| Traversal | Order | Memory aid |
|---|---|---|
| Preorder | Root, left, right | Root **pre**cedes the subtrees |
| Inorder | Left, root, right | Root **in** between; on a BST gives keys in **sorted** order |
| Postorder | Left, right, root | Root **post** (after) the subtrees |
| Level order | Level by level, left to right | Uses a queue |

`[EXPLANATION]` Why inorder on a BST is sorted: everything in the left subtree is smaller than the root and everything in the right subtree is larger, and inorder visits left, root, right at every node. BST search, insertion and deletion take O(h): O(log n) when the tree is balanced, but O(n) when it degenerates into a chain (for example, keys inserted in sorted order).

**How it works** `[DERIVED]` (checked in CPython 3)

Insert 50, 30, 70, 20, 40, 60, 80 into an empty BST (smaller goes left, larger goes right):

```text
            50
          /    \
        30      70
       /  \    /  \
     20   40  60   80
```

| Traversal | Result |
|---|---|
| Preorder | 50, 30, 20, 40, 70, 60, 80 |
| Inorder | 20, 30, 40, 50, 60, 70, 80 (sorted) |
| Postorder | 20, 40, 30, 60, 80, 70, 50 |
| Level order | 50, 30, 70, 20, 40, 60, 80 |

**Worked example (rebuilding a tree)** `[DERIVED]` Preorder 50, 30, 20, 40, 70 and inorder 20, 30, 40, 50, 70. The first preorder item, 50, is the root. In the inorder list, items left of 50 (20, 30, 40) form the left subtree and 70 forms the right subtree. Repeat on the left part: the next preorder item, 30, is its root, with 20 to its left and 40 to its right. The postorder is therefore 20, 40, 30, 70, 50.

**Key terms**

| Term | Meaning |
|---|---|
| Root / leaf | Top node / node with no children |
| Height | Edges on the longest root-to-leaf path (definitions vary) |
| Binary tree | At most two children per node |
| BST | Left keys < node < right keys |
| Inorder / preorder / postorder | L-N-R / N-L-R / L-R-N |
| Level order | Breadth-first, by levels |

**Common mistakes**
- Mixing up preorder and postorder. Preorder starts with the root; postorder ends with it.
- Expecting inorder to be sorted for any binary tree. Only for a BST.
- Assuming BST operations are always O(log n). A skewed BST is O(n).

**Exam takeaways**
- Pre = N-L-R, In = L-N-R, Post = L-R-N; level order uses a queue.
- Inorder of a BST is sorted.
- Preorder (or postorder) plus inorder determines a binary tree uniquely; the first preorder item is the root.

---

### Lesson 2.16 · S1.A.2.15 · Basic data structures - heaps (min/max heap, heapq) · `IMPLIED` · P2 · max L3

**Learning objectives**
- Define min-heaps and max-heaps and the heap invariant.
- Find parent and child positions in the array form.
- Trace `heapq` insertions and removals, and state their costs.

**Concept**

`[FACT · SRC-207]` A heap is a **complete** tree whose keys are ordered relative to their parents; it is usually understood to be a binary heap. `[FACT · SRC-208]` In a **min-heap** every parent node has a value less than or equal to any of its children (the **heap invariant**), so the smallest element is always the root. Python's `heapq` stores a min-heap in a list where `heap[k] <= heap[2*k+1]` and `heap[k] <= heap[2*k+2]`, counting from zero. A **max-heap** satisfies the reverse invariant, so the largest element is at the root.

`[FACT · SRC-208]` `heapq.heappush(heap, item)` adds an item while keeping the invariant; `heappop(heap)` removes and returns the smallest item (IndexError if empty); `heapify(x)` turns a list into a heap in place in **linear time**. `[VERSIONED as of 2026-12-05]` `[FACT · SRC-208]` Max-heap functions such as `heapify_max` and `heappop_max` were added in Python 3.14; on older versions the common workaround is to push negated values.

`[EXPLANATION]` A complete binary tree with n nodes has height about log₂ n. A push places the item at the end and "sifts it up" by swapping with its parent while it is smaller; a pop moves the last item to the root and "sifts it down". Both take **O(log n)**; reading the minimum (`heap[0]`) is **O(1)**. That is why heaps implement priority queues.

`[EXPLANATION]` In the zero-based array form, the children of index k are 2k + 1 and 2k + 2, and the parent of index k is (k − 1) // 2. A heap is **not** sorted: only parent-child order is guaranteed.

**How it works** `[DERIVED]` (checked in CPython 3)

Push 5, 3, 8, 1, 9, 2 into an empty min-heap:

| Push | List after push | What happened |
|---|---|---|
| 5 | [5] | |
| 3 | [3, 5] | 3 < parent 5: swap |
| 8 | [3, 5, 8] | 8 > parent 3: stays |
| 1 | [1, 3, 8, 5] | 1 sifts up past 5, then past 3 |
| 9 | [1, 3, 8, 5, 9] | 9 > parent 3: stays |
| 2 | [1, 3, 2, 5, 9, 8] | 2 < parent 8: swap; 2 > parent 1: stop |

`heappop` then returns **1** and leaves `[2, 3, 8, 5, 9]`.

**Worked example (priority queue)** `[ILLUSTRATIVE]`

```python
import heapq
tasks = []
heapq.heappush(tasks, (2, "email"))
heapq.heappush(tasks, (1, "fraud alert"))
heapq.heappush(tasks, (3, "report"))
heapq.heappop(tasks)       # (1, 'fraud alert')  smallest priority number first
```

**Key terms**

| Term | Meaning |
|---|---|
| Heap invariant | Parent ≤ children (min-heap) or ≥ (max-heap) |
| Complete tree | All levels full except possibly the last, filled left to right |
| Sift up / sift down | Restore the invariant after a push / pop |
| `heapify` | Build a heap from a list in O(n) |

**Common mistakes**
- Thinking a heap list is sorted. `[1, 3, 2, 5, 9, 8]` is a valid heap but not sorted.
- Thinking `heapq` is a max-heap. It is a min-heap.
- Confusing a heap with a BST. A heap orders parents vs children; a BST orders left vs right.

**Exam takeaways**
- Min-heap root = minimum; max-heap root = maximum.
- push/pop O(log n), peek O(1), heapify O(n).
- Children of k: 2k+1, 2k+2; parent: (k−1)//2.

---

### Lesson 2.17 · S1.A.2.16 · Basic data structures - graphs (adjacency list/matrix) - introductory · `IMPLIED` · P2 · max L2

**Learning objectives**
- Define a graph and its main kinds.
- Represent a graph as an adjacency list and an adjacency matrix, and compare them.

**Concept**

`[FACT · SRC-207]` A **graph** is a set of **vertices** (nodes) with a binary relation between them, **adjacency**, expressed by **edges**. In an **undirected** graph the adjacency relation is symmetric; a **directed** graph uses ordered pairs (u, v). Weighted graphs attach a number to each edge.

`[FACT · SRC-207]` An **adjacency list** represents a graph with n vertices as an array of n lists: list i contains vertex j if there is an edge from i to j. A weighted graph can store vertex/weight pairs. It is **more compact for sparse graphs**. `[EXPLANATION]` An **adjacency matrix** is an n × n grid where cell [i][j] is 1 (or the weight) if there is an edge from i to j, and 0 otherwise.

| Aspect | Adjacency list | Adjacency matrix |
|---|---|---|
| Space | O(V + E) | O(V²) |
| Is there an edge i → j? | O(degree of i) | O(1) |
| List all neighbours of i | O(degree of i) | O(V) |
| Best for | Sparse graphs (few edges) | Dense graphs, fast edge checks |

**How it works** `[ILLUSTRATIVE]`

Directed graph: A → B, A → C, B → D, C → D.

```python
graph = {"A": ["B", "C"], "B": ["D"], "C": ["D"], "D": []}   # adjacency list as a dict
```

| | A | B | C | D |
|---|---|---|---|---|
| **A** | 0 | 1 | 1 | 0 |
| **B** | 0 | 0 | 0 | 1 |
| **C** | 0 | 0 | 0 | 1 |
| **D** | 0 | 0 | 0 | 0 |

`[DERIVED]` V = 4, E = 4: the list stores 4 entries; the matrix stores 16 cells. In an undirected graph the matrix is symmetric about its diagonal.

**Key terms**

| Term | Meaning |
|---|---|
| Vertex / edge | Node / connection between two nodes |
| Directed / undirected | Edges have direction / do not |
| Weighted graph | Edges carry numbers (cost, amount) |
| Adjacency list | Each vertex stores its neighbours |
| Adjacency matrix | V × V grid of edge flags or weights |
| Sparse / dense | Few edges / close to V² edges |

**Common mistakes**
- Choosing a matrix for a large sparse graph (wastes O(V²) memory).
- Forgetting that an undirected edge appears twice in an adjacency list (in both vertices' lists).

**Exam takeaways**
- Graph = vertices + edges; directed, undirected, weighted.
- Adjacency list: O(V + E) space, good for sparse. Matrix: O(V²) space, O(1) edge check, good for dense.

---

> **Optional · Beyond syllabus · S1.A.2.20 · Graph traversals (BFS, DFS) and shortest paths** · ENRICHMENT · P4 · recognition only (max L2)
>
> This topic is classified ENRICHMENT: it is beyond the DM syllabus bullets ("basic data structures" does not name graph algorithms). It is **not required for DM readiness**, carries no practice questions and is excluded from the readiness score. It is included because external papers test it often (13 related questions in the analysed set) and because it reuses queues and stacks from this unit.
>
> `[FACT · SRC-207]` **Breadth-first search (BFS)** considers the neighbours of a vertex before going deeper and is typically implemented with a **queue**; in a tree it equals level-order traversal. `[EXPLANATION]` **Depth-first search (DFS)** goes as deep as possible along one path before backtracking and uses a **stack** (or recursion). On the graph above, starting at A with neighbours in list order: BFS visits A, B, C, D; DFS visits A, B, D, C (checked in CPython 3). For shortest paths, BFS finds the fewest edges in an unweighted graph; Dijkstra's algorithm handles non-negative edge weights.
> Recognition-level takeaway: BFS → queue → level by level; DFS → stack/recursion → deep first.

---

### Lesson 2.18 · S1.A.2.18 · Linear and binary search; their complexities · `SUPPORTING` · P3 · max L3

> **Classification note.** The package classifies this as SUPPORTING: searching is not named in the DM bullet, but it is the standard way to compare the data structures in this unit (and external papers test it often: 4 related questions). It is not promoted to core and carries a small number of practice questions.

**Learning objectives**
- Describe linear and binary search and their requirements.
- Trace binary search and count its comparisons.
- State the best, worst and average costs.

**Concept**

`[EXPLANATION]` **Linear search** checks items one by one from the start. It works on any list, sorted or not. Best case 1 comparison (first item), worst case n (last item or absent), average about n/2 for a successful search when every position is equally likely: O(n).

`[FACT · SRC-207]` **Binary search** searches a **sorted** array by repeatedly dividing the search interval in half: compare with the middle item and keep the lower or upper half, until the value is found or the interval is empty. Its run time is **O(log n)**. On an ordered linked list it still needs O(n) traversals, although only O(log n) comparisons, because the middle cannot be reached directly.

`[EXPLANATION]` Each comparison halves the interval, so at most ⌊log₂ n⌋ + 1 probes are needed. For n = 1,000 that is 10; for n = 1,000,000 it is 20.

**How it works** `[DERIVED]` (checked in CPython 3)

```python
def bsearch(arr, x):
    lo, hi = 0, len(arr) - 1
    while lo <= hi:
        mid = (lo + hi) // 2          # middle index (floor)
        if arr[mid] == x:
            return mid
        elif arr[mid] < x:
            lo = mid + 1              # keep the upper half
        else:
            hi = mid - 1              # keep the lower half
    return -1                         # not found
```

Search for 47 in `[3, 8, 15, 22, 31, 47, 59, 64]` (indices 0 to 7):

| Step | lo | hi | mid | arr[mid] | Decision |
|---|---|---|---|---|---|
| 1 | 0 | 7 | 3 | 22 | 22 < 47 → lo = 4 |
| 2 | 4 | 7 | 5 | 47 | found at index 5 |

Two comparisons. Searching for 64 takes 4 (mid = 3, 5, 6, 7); searching for the absent 50 takes 3 and returns −1.

**Key terms**

| Term | Meaning |
|---|---|
| Linear search | Check each item in turn; O(n) |
| Binary search | Halve a sorted interval each step; O(log n) |
| Precondition | Binary search needs sorted, randomly accessible data |

**Common mistakes**
- Running binary search on unsorted data. The result is meaningless.
- Thinking binary search is O(log n) on a linked list. Reaching the middle costs O(n).

**Exam takeaways**
- Linear: O(n), any order. Binary: O(log n), sorted array only.
- Maximum binary-search probes for n items: ⌊log₂ n⌋ + 1.

---

### Lesson 2.19 · S1.A.2.19 · Sorting algorithms (bubble, insertion, selection, merge, quick) and their complexities · `SUPPORTING` · P3 · max L4

> **Classification note.** The package classifies this as SUPPORTING: sorting is not named in the DM bullet, but external papers test it heavily (15 related questions in the analysed set, the most for any microtopic in this module) and it exercises arrays and recursion. It is not promoted to core and carries a small number of practice questions.

**Learning objectives**
- Describe how bubble, insertion, selection, merge and quick sort work.
- Trace the first passes of the three simple sorts.
- Compare their time complexities and stability, and choose one for a described situation.

**Concept**

| Algorithm | Idea | Time (worst) | Notes |
|---|---|---|---|
| Bubble | Compare adjacent pairs and swap; repeat passes until no swaps | O(n²) | `[FACT · SRC-207]` O(n²) on arbitrary data, approaching Θ(n) if nearly sorted (with the "stop when no swaps" check) |
| Insertion | Take the next item and insert it into its place among the already-sorted items | O(n²) | `[FACT · SRC-207]` O(n²) because of moves. `[EXPLANATION]` Very fast on nearly sorted data; best case O(n) |
| Selection | Find the smallest remaining item and move it to its final place | Θ(n²) | `[FACT · SRC-207]` Θ(n²) time but only O(n) swaps |
| Merge | Split into halves, sort each recursively, merge | Θ(n log n) | `[FACT · SRC-207]` Run time Θ(n log n). `[EXPLANATION]` Needs O(n) extra space for merging; stable |
| Quick | Pick a pivot, partition into smaller and larger, sort the parts recursively | Θ(n²) worst | `[FACT · SRC-207]` Typically O(n log n). `[EXPLANATION]` Worst case comes from consistently bad pivots, for example the first element on already-sorted input |

`[EXPLANATION]` A sort is **stable** if items with equal keys keep their original relative order. Bubble, insertion and merge sort are stable in their usual forms; selection sort and quick sort usually are not. A sort is **in place** if it needs only O(1) extra memory (bubble, insertion, selection; quick sort needs O(log n) stack on average).

`[FACT · SRC-212]` Python's `list.sort()` sorts in place and returns `None`; `sorted()` returns a new list. Python's sorts are guaranteed stable. Python uses the **Timsort** algorithm, which takes advantage of order already present in the data. `[FACT · SRC-206]` `list.sort()` is O(n log n).

**How it works: first passes on [5, 1, 4, 2, 8]** `[DERIVED]` (checked in CPython 3)

| After pass | Bubble | Selection | Insertion |
|---|---|---|---|
| 1 | [1, 4, 2, 5, 8] | [1, 5, 4, 2, 8] | [1, 5, 4, 2, 8] |
| 2 | [1, 2, 4, 5, 8] | [1, 2, 4, 5, 8] | [1, 4, 5, 2, 8] |
| 3 | [1, 2, 4, 5, 8] (no swaps: stop) | [1, 2, 4, 5, 8] | [1, 2, 4, 5, 8] |

`[EXPLANATION]` After pass p, bubble sort has the p **largest** items fixed at the **end**; selection sort has the p **smallest** items fixed at the **start**; insertion sort has the first p + 1 items sorted **among themselves** (not necessarily in their final places).

**Worked example (L4: choose a sort)** `[ILLUSTRATIVE]`

| Situation | Good choice | Reason |
|---|---|---|
| A day's transactions already almost in time order, a few late arrivals | Insertion sort (or Timsort) | Near-linear on nearly sorted data |
| Sort 10 million records by amount, then keep equal amounts in time order | A stable O(n log n) sort (merge sort, Timsort): sort by time, then by amount | Stability preserves the earlier order for ties `[FACT · SRC-212]` |
| Memory is very tight, data is random | Quick sort (in place, O(n log n) typical) or heap sort | Low extra memory |
| Writes are very expensive (for example, flash memory) | Selection sort | Only O(n) swaps `[FACT · SRC-207]` |

**Key terms**

| Term | Meaning |
|---|---|
| Comparison sort | Sorts by comparing pairs of items |
| Stable sort | Equal keys keep their original order |
| In-place sort | O(1) extra memory (beyond the input) |
| Pivot | Partition element in quick sort |
| Timsort | Python's stable hybrid sort |

**Common mistakes**
- Saying quick sort is O(n log n) in the worst case. Worst case is O(n²).
- Saying merge sort is in place. The standard version needs O(n) extra space.
- Mixing up what is fixed after each pass (bubble: largest at the end; selection: smallest at the start).

**Exam takeaways**
- O(n²): bubble, insertion, selection. O(n log n): merge (always), quick (typical; O(n²) worst).
- Insertion sort is best for nearly sorted data; selection sort makes the fewest swaps.
- Python's sort is Timsort: stable, O(n log n); `sort()` in place returns None; `sorted()` returns a new list.

---

### Unit 2 comparisons

| Commonly confused pair | Difference |
|---|---|
| Class vs object | Blueprint vs instance (SRC-046) |
| Instance vs class attribute | Per object vs shared by all instances (SRC-046) |
| Abstraction vs encapsulation | Expose what, hide how (design) vs bundle data with methods and control access |
| Overriding vs overloading | Subclass redefines a method (run time) vs same name, different parameters (compile time; not native in Python) |
| `__str__` vs `__repr__` | Readable for users vs unambiguous for developers (SRC-210) |
| Inheritance vs composition | is-a vs has-a |
| Array vs linked list | O(1) index, O(n) front insert vs O(n) index, O(1) head insert (SRC-207) |
| Stack vs queue | LIFO vs FIFO (SRC-207) |
| Chaining vs open addressing | Lists in each slot vs probe other slots (SRC-207) |
| BST vs heap | Left < node < right vs parent ≤ children (SRC-207, SRC-208) |
| Adjacency list vs matrix | O(V + E) space, sparse vs O(V²), dense and O(1) edge check (SRC-207) |
| Linear vs binary search | Any order, O(n) vs sorted array, O(log n) (SRC-207) |
| Merge vs quick sort | Θ(n log n) always, extra space, stable vs typical O(n log n), O(n²) worst, in place (SRC-207) |

### Unit 2 misconceptions checklist

| Misconception | Correction |
|---|---|
| "`self` is a Python keyword." | It is a naming convention (SRC-046). |
| "`__x` makes an attribute truly private." | It is name-mangled to `_Class__x`; still accessible (SRC-046). |
| "Python supports method overloading by signature." | Use default or variable arguments; a second definition replaces the first (SRC-216). |
| "`super()` always calls the direct parent." | It calls the next class in the MRO, possibly a sibling (SRC-210). |
| "Python's list is a linked list." | It is a dynamic array: O(1) index, O(n) front insert (SRC-206). |
| "Dict lookup is always O(1)." | Average O(1); worst O(n) (SRC-206). |
| "A heap is a sorted array." | Only parent-child order is guaranteed (SRC-208). |
| "Quick sort is always O(n log n)." | Worst case O(n²) (SRC-207). |

### Banking applications `[ILLUSTRATIVE]`

| Scenario | Unit 2 concept | Sensible choice |
|---|---|---|
| Savings, current and fixed-deposit accounts share balance logic but differ in interest | Inheritance, overriding, ABC | Abstract `Account` with an abstract `interest()`; each account type overrides it |
| Interest rate must stay within policy limits | Encapsulation, `@property` | Validate in a property setter |
| Customer notification channel changes over time | Composition | `Customer` has a swappable `notifier` |
| Look up a customer by account number among millions | Hash table (dict) | O(1) average lookup |
| Fraud alerts must be handled most-severe first | Heap / priority queue | `heapq` with (severity, timestamp, alert) |
| Branch token system serves customers in arrival order | Queue (deque) | FIFO with O(1) both ends |
| Form "undo" in an internet-banking page | Stack | Push each change, pop to undo |
| Detect rings of accounts transferring money among themselves | Graph (adjacency list) | Sparse graph of transfers; traversal is enrichment |

### Unit 2 self-check (for your own understanding, not scored)

1. What does `print([obj])` use to show `obj`: `__str__` or `__repr__`? *(`__repr__`.)*
2. Which is the better design for "a loan has a repayment schedule": inheritance or composition? *(Composition: has-a.)*
3. Evaluate the postfix expression `6 2 / 3 +`. *(6 / 2 = 3, then 3 + 3 = 6.)*
4. Insert 40, 20, 60, 10 into an empty BST. What is the preorder traversal? *(40, 20, 10, 60.)*
5. Why is `deque.popleft()` preferred to `list.pop(0)`? *(O(1) vs O(n).)*

### Unit 2 revision summary

- **OOP basics:** class (blueprint), object (instance), `__init__` (initialiser/constructor), `self` (convention), instance vs class attributes; lookup instance → class → bases.
- **Pillars:** abstraction (ABC + `@abstractmethod`, cannot instantiate), encapsulation (`_x` convention, `__x` mangling, `@property`), inheritance (single, multilevel, hierarchical, multiple; MRO; `super()` = next in MRO), polymorphism (overriding, duck typing, operator overloading; no signature overloading in Python).
- **Dunders:** `__str__` user text, `__repr__` developer text, `__eq__` for `==`, `__len__` for `len()`.
- **Composition vs inheritance:** has-a (loose, flexible) vs is-a (tight, natural overriding).
- **Big-O:** O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ).
- **Structures:** list = dynamic array; linked list (O(1) head insert, O(n) access); stack LIFO; queue FIFO (deque); hash table (chaining / open addressing, O(1) average); set (unique, hashable); BST (inorder sorted); heap (min at root, O(log n) push/pop); graph (list vs matrix).
- **Search:** linear O(n); binary O(log n) on sorted arrays.
- **Sort:** bubble, insertion, selection O(n²); merge Θ(n log n); quick O(n log n) typical, O(n²) worst; Python's Timsort is stable.

---

## Module M01 final revision sheet (one page)

| Topic | Remember |
|---|---|
| Paradigms | Procedural, OOP, functional, declarative; Python multi-paradigm |
| Execution | Compiled (ahead-of-time executable) vs interpreted; CPython → bytecode → VM |
| Types | int (unlimited), float (C double), complex, bool (int subtype), str, None |
| Falsy | None, False, 0, 0.0, 0j, empty containers |
| Mutability | list/dict/set mutable; number/str/tuple immutable; assignment never copies |
| Conversion | int + float → float; `int()` truncates towards 0; dynamic + strong typing |
| Operators | `/` float; `//` floor; `%` sign of divisor; `**` right-assoc; `^` XOR; `in`; `is` |
| Precedence | `**` > unary > `* / // %` > `+ -` > shifts > `&` > `^` > `\|` > comparisons > not > and > or |
| Short-circuit | `and`/`or` return an operand; right side may not run |
| Loops | `break` innermost; `continue` next; `pass` nothing; loop-else = no break |
| Functions | No return → None; positional before keyword; `*args` tuple; `**kwargs` dict |
| Scope | LEGB; assignment → local; `global`, `nonlocal`; closures |
| Defaults | Evaluated once; mutable default shared → use None |
| Recursion | Base case; before-call top-down, after-call bottom-up; count with C(n) recurrence |
| Functional | lambda (one expr); map/filter lazy; reduce in functools; comprehensions |
| Exceptions | try → except/else → finally; finally return wins; custom from Exception |
| OOP | Class/object, `__init__`, `self`; four pillars |
| Encapsulation | `_x` convention; `__x` → `_Class__x`; `@property` |
| Inheritance | MRO; `super()` next in MRO; diamond D, B, C, A |
| Polymorphism | Overriding; duck typing; `__add__`; no signature overloading |
| Dunders | `__str__` user, `__repr__` developer, `__eq__`, `__len__` |
| Design | is-a → inheritance; has-a → composition |
| Big-O | 1 < log n < n < n log n < n² < 2ⁿ |
| List | O(1) index/append; O(n) insert/pop near front; `x in list` O(n) |
| Linked list | O(1) head insert; O(n) access |
| Stack / queue | LIFO (append/pop) / FIFO (deque append/popleft) |
| Hash table | Chaining vs open addressing (linear probing); O(1) average, O(n) worst |
| Tree | Pre N-L-R, In L-N-R (BST sorted), Post L-R-N, level order (queue) |
| Heap | Min at root; children 2k+1, 2k+2; push/pop O(log n); heapify O(n) |
| Graph | Adjacency list O(V+E) sparse; matrix O(V²) dense |
| Search | Linear O(n); binary O(log n), sorted only |
| Sort | Bubble/insertion/selection O(n²); merge n log n; quick worst n²; Timsort stable |

## Sources cited in this module

All IDs resolve in `academic-handoff/source_register.csv` (SRC-001, SRC-043 to SRC-046) or, for the new sources SRC-200 to SRC-216, in `m01_source_additions.csv` until they are merged into the register. See `m01_content_manifest.json` → `sources` for what each supports and how it was accessed.

*End of module M01 notes.*
