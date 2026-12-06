# Module M01: answer key and explanations

**Status:** Reviewed 2026-12-05 (Claude (delegated review for Virendra)): 63 items APPROVED, 0 RETIRED (none), 0 kept DRAFT_FOR_REVIEW. All items stay inactive (active=false). Do not open this file until you have answered the whole set.

**Version:** m01 v1 (5 Dec 2026).

**How to read it.** Each entry gives the keyed answer for the 5-option form and for the 4-option form (`options_4` in the question file), the explanation with source IDs, why each wrong option is wrong, and the lesson to revisit. Source IDs resolve in the source register.

**After checking:** tag each miss with one error tag (CONCEPT_GAP, CONFUSION_BETWEEN_SIMILAR_TERMS, MISREAD_QUESTION, CALCULATION_SLIP, TIME_PRESSURE_GUESS, OVERTHINKING_CHANGED_CORRECT, OUT_OF_SYLLABUS_UNKNOWN) and re-read the named lesson before re-trying.

## PS-M01-U1: Unit 1: Programming concepts, data types, operators, control structures, functions and exception handling

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-11000 | S1.A.1.01 | E | D | D1 / L2 |
| 2 | IT-11001 | S1.A.1.02 | C | C | D1 / L2 |
| 3 | IT-11002 | S1.A.1.10 | D | B | D1 / L2 |
| 4 | IT-11003 | S1.A.1.13 | A | B | D1 / L2 |
| 5 | IT-11004 | S1.A.1.15 | A | A | D1 / L2 |
| 6 | IT-11005 | S1.A.1.04 | B | B | D2 / L2 |
| 7 | IT-11006 | S1.A.1.05 | D | B | D2 / L2 |
| 8 | IT-11007 | S1.A.1.07 | D | A | D2 / L2 |
| 9 | IT-11008 | S1.A.1.08 | B | B | D2 / L2 |
| 10 | IT-11009 | S1.A.1.14 | C | C | D2 / L2 |
| 11 | IT-11010 | S1.A.1.15 | C | B | D2 / L2 |
| 12 | IT-11011 | S1.A.1.01 | A | D | D2 / L3 |
| 13 | IT-11012 | S1.A.1.03 | D | C | D2 / L3 |
| 14 | IT-11013 | S1.A.1.05 | B | C | D2 / L3 |
| 15 | IT-11014 | S1.A.1.09 | A | A | D2 / L3 |
| 16 | IT-11015 | S1.A.1.14 | E | C | D2 / L3 |
| 17 | IT-11016 | S1.A.1.02 | B | C | D3 / L3 |
| 18 | IT-11017 | S1.A.1.04 | E | C | D3 / L3 |
| 19 | IT-11018 | S1.A.1.06 | B | A | D3 / L3 |
| 20 | IT-11019 | S1.A.1.06 | C | C | D3 / L3 |
| 21 | IT-11020 | S1.A.1.08 | A | B | D3 / L3 |
| 22 | IT-11021 | S1.A.1.09 | A | B | D3 / L3 |
| 23 | IT-11022 | S1.A.1.10 | E | C | D3 / L3 |
| 24 | IT-11023 | S1.A.1.11 | D | C | D3 / L3 |
| 25 | IT-11024 | S1.A.1.11 | B | B | D3 / L3 |
| 26 | IT-11025 | S1.A.1.12 | D | D | D3 / L3 |
| 27 | IT-11026 | S1.A.1.13 | B | D | D3 / L3 |
| 28 | IT-11027 | S1.A.1.13 | E | D | D3 / L3 |
| 29 | IT-11028 | S1.A.1.15 | B | C | D3 / L3 |
| 30 | IT-11029 | S1.A.1.03 | B | B | D4 / L4 |

### 1. IT-11000 · S1.A.1.01 · conceptual · D1 / L2 · FOUNDATION

**Question.** Which statement about how CPython runs a .py file is correct?

- A. It translates the source to a native executable that must be built before each run
- B. It sends the source to a remote compiler service and runs the returned machine code
- C. It reads each line as plain text and never translates it into any other form at all
- D. It converts the source to Java bytecode and runs it on the Java virtual machine
- E. It compiles the source to bytecode, which the Python virtual machine then executes

**Answer: E** (4-option form: D). It compiles the source to bytecode, which the Python virtual machine then executes

**Explanation.** Python is usually called interpreted because source files run directly without a separate build step, but CPython first compiles source code to bytecode, an intermediate form executed by its virtual machine (SRC-204).

**Why the other options are wrong:**
- A: Building a native executable ahead of time describes a compiled language such as C, not CPython.
- B: No remote service is involved; compilation to bytecode happens locally and automatically.
- C: CPython does translate source: it compiles it to bytecode first (SRC-204).
- D: CPython has its own bytecode and virtual machine; running on the JVM describes a different implementation.

**Sources:** SRC-204. **Revisit:** m01_learning_notes.md Lesson 1.1.

### 2. IT-11001 · S1.A.1.02 · conceptual · D1 / L2 · FOUNDATION

**Question.** Which of these Python values is treated as false in an if condition?

- A. [0]
- B. "False"
- C. 0.0
- D. " "
- E. "0"

**Answer: C** (4-option form: C). 0.0

**Explanation.** Zero of any numeric type, including 0.0, is false in truth-value testing, as are None, False and empty containers (SRC-202). Non-empty strings and lists are true whatever they contain.

**Why the other options are wrong:**
- A: A list with one element is non-empty, so it is true.
- B: The string "False" is non-empty, so it is true; only the constant False is false.
- D: A string containing a space is non-empty, so it is true.
- E: A non-empty string is true even if its character is 0.

**Sources:** SRC-202. **Revisit:** m01_learning_notes.md Lesson 1.2.

### 3. IT-11002 · S1.A.1.10 · conceptual · D1 / L2 · FOUNDATION

**Question.** In def f(*args, **kwargs), what types do args and kwargs have when f(1, 2, a=3) is called?

- A. args is a list [1, 2] and kwargs is a dict {"a": 3}
- B. args is a dict {0: 1, 1: 2} and kwargs is a tuple ("a", 3)
- C. args is a tuple (1, 2, 3) and kwargs is empty
- D. args is a tuple (1, 2) and kwargs is a dict {"a": 3}
- E. args is a set {1, 2} and kwargs is a list ["a", 3]

**Answer: D** (4-option form: B). args is a tuple (1, 2) and kwargs is a dict {"a": 3}

**Explanation.** A *name parameter receives a tuple of the extra positional arguments, and a **name parameter receives a dictionary of the extra keyword arguments (SRC-043, SRC-204).

**Why the other options are wrong:**
- A: *args collects a tuple, not a list.
- B: The types are the other way round and the shapes are wrong.
- C: a=3 is a keyword argument, so it goes into kwargs, not args.
- E: Neither collector produces a set or a list.

**Sources:** SRC-043, SRC-204. **Revisit:** m01_learning_notes.md Lesson 1.10.

### 4. IT-11003 · S1.A.1.13 · conceptual · D1 / L2 · FOUNDATION

**Question.** What is the role of the base case in a recursive function?

- A. It returns a result without a further recursive call, so the recursion can stop
- B. It sets the maximum recursion depth that the interpreter allows
- C. It converts the recursive function into an equivalent loop
- D. It stores the results of earlier calls so they are not computed again
- E. It is the first recursive call, which splits the problem into two halves

**Answer: A** (4-option form: B). It returns a result without a further recursive call, so the recursion can stop

**Explanation.** A recursive function needs a base case that returns directly, and a recursive case that moves towards it. Without a reachable base case, Python eventually raises RecursionError when the maximum recursion depth is exceeded (SRC-214).

**Why the other options are wrong:**
- B: The interpreter's depth limit comes from sys.getrecursionlimit(), not from the base case (SRC-214).
- C: A base case does not convert recursion into iteration.
- D: Storing earlier results is memoisation, an optional optimisation.
- E: Splitting the problem is the recursive case, not the base case.

**Sources:** SRC-214. **Revisit:** m01_learning_notes.md Lesson 1.13.

### 5. IT-11004 · S1.A.1.15 · conceptual · D1 / L2 · FOUNDATION

**Question.** In a try statement, when does the else clause run?

- A. Only when the try clause completes without raising an exception
- B. Only when an exception is raised that no except clause matches
- C. Only after an except clause has handled an exception
- D. Before the try clause, to set up the values that it will use
- E. Always, whether or not an exception occurred, as the last step

**Answer: A** (4-option form: A). Only when the try clause completes without raising an exception

**Explanation.** The else clause must follow all except clauses and runs only if the try clause does not raise an exception. The finally clause is the one that always runs (SRC-044).

**Why the other options are wrong:**
- B: An unmatched exception propagates; else does not run.
- C: After a handled exception, else is skipped.
- D: Nothing runs before the try clause.
- E: That describes finally, not else.

**Sources:** SRC-044. **Revisit:** m01_learning_notes.md Lesson 1.15.

### 6. IT-11005 · S1.A.1.04 · conceptual · D2 / L2 · FOUNDATION

**Question.** Running "3" + 4 in Python raises TypeError, and the same variable can refer to an int and later to a str. How is Python's typing usually described?

- A. Statically and weakly typed
- B. Dynamically and strongly typed
- C. Statically and strongly typed
- D. Dynamically and weakly typed
- E. Untyped, because values carry no type

**Answer: B** (4-option form: B). Dynamically and strongly typed

**Explanation.** Types belong to values and are checked at run time, so a name can be rebound to a value of another type (dynamic typing); unrelated types such as str and int are not silently mixed, so "3" + 4 is a TypeError (strong typing). Type hints are not enforced by the runtime (SRC-211). The lesson flags that strong/weak has no single agreed definition.

**Why the other options are wrong:**
- A: Python is neither static nor weak in the usual reading.
- C: Static typing would fix the variable's type before run time; Python does not.
- D: Weak typing would convert "3" + 4 silently; Python raises TypeError.
- E: Every Python value has a type (for example int or str).

**Sources:** SRC-211, SRC-202. **Revisit:** m01_learning_notes.md Lesson 1.4.

### 7. IT-11006 · S1.A.1.05 · conceptual · D2 / L2 · FOUNDATION

**Question.** After a = [1, 2] and b = [1, 2], what are the values of a == b and a is b?

- A. True and an error
- B. True and True
- C. False and False
- D. True and False
- E. False and True

**Answer: D** (4-option form: B). True and False

**Explanation.** == compares values, and both lists contain 1 and 2. is tests whether two names refer to the same object; the two list displays create two different objects (SRC-200, SRC-216).

**Why the other options are wrong:**
- A: is never raises an error for two lists; it simply compares identity.
- B: Two separate list displays create two objects, so is gives False.
- C: The values are equal, so == gives True.
- E: Identity cannot hold while equality fails for these lists.

**Sources:** SRC-200, SRC-216. **Revisit:** m01_learning_notes.md Lesson 1.5.

### 8. IT-11007 · S1.A.1.07 · conceptual · D2 / L2 · FOUNDATION

**Question.** What do the Python expressions 0 or "x" and 5 and 6 evaluate to, in that order?

- A. False and 5
- B. 0 and 6
- C. True and True
- D. "x" and 6
- E. "x" and True

**Answer: D** (4-option form: A). "x" and 6

**Explanation.** x or y returns x if x is true, else y; x and y returns x if x is false, else y (SRC-202). 0 is false, so 0 or "x" gives "x"; 5 is true, so 5 and 6 gives 6. The operators return an operand, not a converted bool (SRC-200).

**Why the other options are wrong:**
- A: 0 or "x" moves on to the second operand because 0 is false.
- B: or returns the second operand when the first is false, so the first result is "x".
- C: and/or return one of their operands, not True or False.
- E: 5 and 6 returns its second operand, 6, not True.

**Sources:** SRC-202, SRC-200. **Revisit:** m01_learning_notes.md Lesson 1.7.

### 9. IT-11008 · S1.A.1.08 · conceptual · D2 / L2 · FOUNDATION

**Question.** When does the else clause attached to a Python for loop run?

- A. Each time the loop condition is false during an iteration
- B. When the loop finishes without executing break
- C. After every iteration, just before the next one starts
- D. Only when the iterable is empty and the body never runs
- E. Only when the loop is ended by a break statement

**Answer: B** (4-option form: B). When the loop finishes without executing break

**Explanation.** If a for or while loop finishes without executing break, its else clause runs; if break ends the loop, the else clause is skipped (SRC-043). It also runs after a full normal run, not only for an empty iterable.

**Why the other options are wrong:**
- A: A for loop has no per-iteration condition; else runs once, at the end, if no break happened.
- C: else runs at most once, after the loop ends.
- D: It also runs after a loop that completes all its iterations normally.
- E: This is the reverse: break prevents the else clause.

**Sources:** SRC-043. **Revisit:** m01_learning_notes.md Lesson 1.8.

### 10. IT-11009 · S1.A.1.14 · conceptual · D2 / L2 · FOUNDATION

**Question.** In Python 3, what does map(lambda x: x + 1, [1, 2]) return before it is converted with list()?

- A. A dictionary {1: 2, 2: 3} pairing inputs with results
- B. The list [2, 3], built immediately in memory
- C. An iterator that yields the results when requested
- D. The number 5, which is the sum of the two results
- E. The tuple (2, 3), built immediately in memory

**Answer: C** (4-option form: C). An iterator that yields the results when requested

**Explanation.** map(f, iterable) returns an iterator over f applied to each item (SRC-205, SRC-210); wrapping it in list() produces [2, 3].

**Why the other options are wrong:**
- A: map does not pair inputs with outputs in a dictionary.
- B: The list appears only after list() consumes the iterator.
- D: Summing is a reduction; map only transforms each item.
- E: map does not build a tuple.

**Sources:** SRC-205, SRC-210. **Revisit:** m01_learning_notes.md Lesson 1.14.

### 11. IT-11010 · S1.A.1.15 · conceptual · D2 / L2 · FOUNDATION

**Question.** A handler is written as except LookupError:. Which exception raised in the try block would it catch?

- A. TypeError from adding a str and an int
- B. ZeroDivisionError from dividing by zero
- C. KeyError from a missing dictionary key
- D. ValueError from int("abc")
- E. KeyboardInterrupt from the user pressing Ctrl+C

**Answer: C** (4-option form: B). KeyError from a missing dictionary key

**Explanation.** In the built-in hierarchy, IndexError and KeyError are subclasses of LookupError, and an except clause matches subclasses of the named class (SRC-214).

**Why the other options are wrong:**
- A: TypeError is a direct subclass of Exception, not of LookupError.
- B: ZeroDivisionError is an ArithmeticError, not a LookupError.
- D: ValueError is not a LookupError.
- E: KeyboardInterrupt derives from BaseException, not even from Exception (SRC-044).

**Sources:** SRC-214, SRC-044. **Revisit:** m01_learning_notes.md Lesson 1.15.

### 12. IT-11011 · S1.A.1.01 · application · D2 / L3 · STANDARD

**Question.** A function converts a list of transaction amounts into rupees and returns a new list. It reads no global variables, changes none, and gives the same output for the same input. Which paradigm does this style most closely follow?

- A. Functional: a pure function that maps inputs to outputs without side effects
- B. Object-oriented: the list is an object whose internal state the function modifies
- C. Event-driven: the function runs only when a user interface event is triggered
- D. Procedural: the defining feature is a global variable updated step by step
- E. Declarative: the function states the result and a query engine decides how to compute it

**Answer: A** (4-option form: D). Functional: a pure function that maps inputs to outputs without side effects

**Explanation.** Functional programming decomposes a problem into functions that ideally only take inputs and produce outputs, with no internal state affecting the result; a function with no side effects is called purely functional (SRC-205).

**Why the other options are wrong:**
- B: The function does not modify any object's state; it returns a new list.
- C: Nothing in the description mentions events or a user interface.
- D: Procedural code is a list of instructions often updating state; the function described has no side effects.
- E: Declarative code (for example SQL) leaves the computation strategy to an engine; here the function itself computes the result.

**Sources:** SRC-205. **Revisit:** m01_learning_notes.md Lesson 1.1.

### 13. IT-11012 · S1.A.1.03 · application · D2 / L3 · STANDARD

**Question.** What does this code print?

a = [1, 2]
b = a
b.append(3)
s = "ab"
t = s
t = t + "c"
print(a, s)

- A. [1, 2, 3, 3] ab
- B. [1, 2, 3] abc
- C. [1, 2] abc
- D. [1, 2, 3] ab
- E. [1, 2] ab

**Answer: D** (4-option form: C). [1, 2, 3] ab

**Explanation.** b = a binds a second name to the same list, so appending through b changes the list a names (SRC-216). Strings are immutable, so t + "c" creates a new string and rebinds t; s still names "ab" (SRC-201, SRC-216).

**Why the other options are wrong:**
- A: Only one append happens.
- B: The string concatenation makes a new object for t; s is unchanged.
- C: This combines both errors: the list did change and the string did not.
- E: The list is shared, so the append is visible through a.

**Sources:** SRC-216, SRC-201. **Revisit:** m01_learning_notes.md Lesson 1.3.

### 14. IT-11013 · S1.A.1.05 · application · D2 / L3 · STANDARD

**Question.** What does print(6 & 3, 6 | 3, 6 ^ 3, 6 >> 1) output?

- A. 9 7 5 12
- B. 2 7 5 3
- C. 2 9 5 3
- D. 2 7 216 3
- E. 3 7 5 12

**Answer: B** (4-option form: C). 2 7 5 3

**Explanation.** 6 is 110 and 3 is 011 in binary. AND gives 010 = 2, OR gives 111 = 7, XOR gives 101 = 5, and a right shift by one is floor division by 2, giving 3 (SRC-202).

**Why the other options are wrong:**
- A: AND is not addition, and a right shift halves rather than doubles.
- C: OR keeps any bit that is set in either number: 110 | 011 = 111 = 7.
- D: ^ is bitwise XOR in Python, not exponentiation (6 ** 3 = 216).
- E: AND keeps only bits set in both (010 = 2), and >> 1 halves the value.

**Sources:** SRC-202. **Revisit:** m01_learning_notes.md Lesson 1.5.

### 15. IT-11014 · S1.A.1.09 · application · D2 / L3 · STANDARD

**Question.** How many times does count += 1 run?

count = 0
for i in range(4):
    for j in range(i, 4):
        count += 1

- A. 10
- B. 16
- C. 6
- D. 12
- E. 8

**Answer: A** (4-option form: A). 10

**Explanation.** For i = 0, 1, 2, 3 the inner range(i, 4) runs 4, 3, 2 and 1 times (the end point is excluded, SRC-043). Total 4 + 3 + 2 + 1 = 10.

**Why the other options are wrong:**
- B: 16 = 4 × 4 would be right only if the inner loop always ran 4 times.
- C: 6 = 3 + 2 + 1 misses the 4 iterations when i is 0.
- D: 12 counts 3 extra iterations; the inner count falls by one each time.
- E: 8 is not the sum of the inner counts 4, 3, 2 and 1.

**Sources:** SRC-043. **Revisit:** m01_learning_notes.md Lesson 1.9.

### 16. IT-11015 · S1.A.1.14 · application · D2 / L3 · STANDARD

**Question.** What does this code print?

from functools import reduce
sq = [x * x for x in range(6) if x % 2 == 1]
print(sq, reduce(lambda a, b: a * 10 + b, [3, 0, 7]))

- A. [1, 9, 25] 703
- B. [1, 9, 25] 10
- C. [1, 4, 9, 16, 25] 307
- D. [0, 4, 16] 307
- E. [1, 9, 25] 307

**Answer: E** (4-option form: C). [1, 9, 25] 307

**Explanation.** The comprehension keeps odd x (1, 3, 5) and squares them (SRC-045). reduce folds left to right: (3 × 10 + 0) = 30, then 30 × 10 + 7 = 307 (SRC-205).

**Why the other options are wrong:**
- A: reduce works left to right, so the digits stay in order 3, 0, 7.
- B: reduce applies a * 10 + b, not a sum (3 + 0 + 7 = 10).
- C: The if clause filters out the even values.
- D: x % 2 == 1 keeps the odd numbers, not the even ones.

**Sources:** SRC-045, SRC-205. **Revisit:** m01_learning_notes.md Lesson 1.14.

### 17. IT-11016 · S1.A.1.02 · application · D3 / L3 · STANDARD

**Question.** What does this Python code print?

x = True + True
y = type(3 + 4j).__name__
print(x, y)

- A. An error, because a bool cannot be added
- B. 2 complex
- C. 2 float
- D. TrueTrue complex
- E. True complex

**Answer: B** (4-option form: C). 2 complex

**Explanation.** bool is a subtype of int, so True behaves like 1 and True + True is 2 (SRC-201, SRC-202). A literal with j is a complex number, so the type name is complex (SRC-202).

**Why the other options are wrong:**
- A: bool is a subtype of int, so addition is allowed.
- C: 3 + 4j is complex, not float.
- D: True + True is arithmetic, not string concatenation.
- E: Adding two bools produces an int, not a bool.

**Sources:** SRC-201, SRC-202. **Revisit:** m01_learning_notes.md Lesson 1.2.

### 18. IT-11017 · S1.A.1.04 · application · D3 / L3 · STANDARD

**Question.** What does this code print?

print(int(-3.9), 3 + 2.0, int("42") + 1)

- A. -3 5.0 421
- B. -4 5.0 43
- C. -4 5 421
- D. -3 5 43
- E. -3 5.0 43

**Answer: E** (4-option form: C). -3 5.0 43

**Explanation.** int() truncates a float towards zero, so int(-3.9) is -3 (SRC-210). In mixed int/float arithmetic the int is widened to float, so 3 + 2.0 is 5.0 (SRC-202). int("42") parses the text to 42, and 42 + 1 is 43.

**Why the other options are wrong:**
- A: After int("42") the value is a number, so + 1 is addition, not concatenation.
- B: Truncation is towards zero, not down; -4 would be the floor.
- C: Both parts are wrong: truncation towards zero, and int("42") + 1 is arithmetic.
- D: Adding an int and a float gives a float, 5.0.

**Sources:** SRC-210, SRC-202. **Revisit:** m01_learning_notes.md Lesson 1.4.

### 19. IT-11018 · S1.A.1.06 · application · D3 / L3 · STANDARD

**Question.** In Python, what does print(-7 // 2, -7 % 2, 2 ** 3 ** 2) output?

- A. -4 1 64
- B. -4 1 512
- C. -4 -1 512
- D. -3 -1 512
- E. -3 1 64

**Answer: B** (4-option form: A). -4 1 512

**Explanation.** Floor division rounds towards minus infinity, so -7 // 2 is -4 (SRC-202). Modulo takes the sign of the divisor and satisfies -7 == (-4)*2 + 1, so -7 % 2 is 1 (SRC-200). ** groups right to left, so 2 ** 3 ** 2 is 2 ** 9 = 512 (SRC-200).

**Why the other options are wrong:**
- A: ** is right-associative: 3 ** 2 is evaluated first, not 2 ** 3.
- C: With floor division -4, the identity forces -7 % 2 to be 1, not -1.
- D: Truncation towards zero (-3 and -1) is the C/Java rule, not Python's.
- E: This uses truncation for // and left-to-right grouping for **, both wrong for Python.

**Sources:** SRC-200, SRC-202. **Revisit:** m01_learning_notes.md Lesson 1.6.

### 20. IT-11019 · S1.A.1.06 · application · D3 / L3 · STANDARD

**Question.** What is the value of the Python expression 3 + 4 * 2 ** 2 - -2 ** 2?

- A. 32
- B. 19
- C. 23
- D. 15
- E. 71

**Answer: C** (4-option form: C). 23

**Explanation.** ** binds tightest: 2 ** 2 = 4, and -2 ** 2 is -(2 ** 2) = -4, because ** binds more tightly than a unary minus on its left (SRC-200). Then 4 * 4 = 16. So 3 + 16 - (-4) = 23.

**Why the other options are wrong:**
- A: This adds before multiplying, (3 + 4) * 4 = 28, then adds 4; * has higher precedence than +.
- B: This stops at 3 + 16 and drops the last term; subtracting -4 adds 4.
- D: This applies the unary minus first, (-2) ** 2 = 4, and so subtracts 4 instead of adding it.
- E: This multiplies before raising to the power, (4 * 2) ** 2 = 64; ** has higher precedence than *.

**Sources:** SRC-200. **Revisit:** m01_learning_notes.md Lesson 1.6.

### 21. IT-11020 · S1.A.1.08 · application · D3 / L3 · STANDARD

**Question.** What does this code print?

for i in range(1, 6):
    if i == 2:
        continue
    if i == 4:
        pass
    if i == 5:
        break
    print(i, end=" ")

- A. 1 3 4
- B. 1 3 4 5
- C. 1 2 3 4
- D. 1 3
- E. 1 3 5

**Answer: A** (4-option form: B). 1 3 4

**Explanation.** range(1, 6) gives 1 to 5 (SRC-043). At 2, continue skips the print. At 4, pass does nothing, so 4 is printed. At 5, break leaves the loop before printing (SRC-043). Output: 1 3 4.

**Why the other options are wrong:**
- B: break stops the loop before 5 is printed.
- C: continue skips the print for 2.
- D: pass does nothing, so the print still runs for 4.
- E: break runs before the print when i is 5, so 5 is not printed.

**Sources:** SRC-043. **Revisit:** m01_learning_notes.md Lesson 1.8.

### 22. IT-11021 · S1.A.1.09 · application · D3 / L3 · STANDARD

**Question.** How many lines does this code print?

for i in range(3):
    for j in range(4):
        if j == 2:
            break
        print(i, j)

- A. 6
- B. 9
- C. 2
- D. 3
- E. 12

**Answer: A** (4-option form: B). 6

**Explanation.** break leaves only the innermost loop (SRC-043). For each of the 3 values of i, the inner loop prints for j = 0 and 1, then breaks at j = 2. That is 3 × 2 = 6 lines.

**Why the other options are wrong:**
- B: 9 would mean three prints per i; the break comes at j = 2.
- C: break does not end the outer loop, so all three values of i run.
- D: Two values of j print before the break, not one.
- E: 12 = 3 × 4 ignores the break.

**Sources:** SRC-043. **Revisit:** m01_learning_notes.md Lesson 1.9.

### 23. IT-11022 · S1.A.1.10 · application · D3 / L3 · STANDARD

**Question.** Given def fee(amount, rate=2, flat=10): return amount * rate // 100 + flat, which call returns 30?

- A. fee(rate=2, 1000)
- B. fee(1000, 3)
- C. fee(1000, 2, 0)
- D. fee(500, flat=15)
- E. fee(1000, flat=10)

**Answer: E** (4-option form: C). fee(1000, flat=10)

**Explanation.** fee(1000, flat=10) uses rate = 2 by default: 1000 * 2 // 100 + 10 = 20 + 10 = 30. Defaults fill omitted parameters, and keyword arguments must come after positional ones (SRC-043).

**Why the other options are wrong:**
- A: A positional argument after a keyword argument is a SyntaxError (SRC-043).
- B: fee(1000, 3) gives 1000 * 3 // 100 + 10 = 40.
- C: fee(1000, 2, 0) gives 20 + 0 = 20.
- D: fee(500, flat=15) gives 500 * 2 // 100 + 15 = 10 + 15 = 25.

**Sources:** SRC-043. **Revisit:** m01_learning_notes.md Lesson 1.10.

### 24. IT-11023 · S1.A.1.11 · application · D3 / L3 · STANDARD

**Question.** What happens when update() is called?

rate = 5
def update():
    rate = rate + 1
    return rate

- A. It returns 6 and the global rate stays 5
- B. It returns 5, because the global value is read and the assignment is ignored
- C. NameError is raised, because rate is not defined anywhere in the module
- D. UnboundLocalError is raised, because the assignment makes rate local to update
- E. It returns 6 and the global rate also becomes 6

**Answer: D** (4-option form: C). UnboundLocalError is raised, because the assignment makes rate local to update

**Explanation.** If a name is assigned anywhere in a function body, it is local to that function unless declared global (SRC-216). Reading the local rate on the right-hand side before it has a value raises UnboundLocalError (SRC-203).

**Why the other options are wrong:**
- A: The function never reaches the return: the read of the local rate fails first.
- B: Python does not ignore the assignment; it makes rate local for the whole function.
- C: rate is defined at module level; the error is specifically UnboundLocalError (a subclass of NameError).
- E: Without a global declaration, assignment cannot change the module-level rate.

**Sources:** SRC-216, SRC-203. **Revisit:** m01_learning_notes.md Lesson 1.11.

### 25. IT-11024 · S1.A.1.11 · application · D3 / L3 · STANDARD

**Question.** What does this code print?

def make_acc(start):
    total = start
    def add(x):
        nonlocal total
        total += x
        return total
    return add
p = make_acc(10)
q = make_acc(100)
print(p(5), p(5), q(1))

- A. 10 15 100
- B. 15 20 101
- C. 15 15 101
- D. 15 20 116
- E. 15 20 21

**Answer: B** (4-option form: B). 15 20 101

**Explanation.** nonlocal makes total refer to the variable in the nearest enclosing function scope (SRC-203). Each call to make_acc creates its own total, so p accumulates 10 → 15 → 20 while q starts separately at 100 → 101 (SRC-204 nested scope).

**Why the other options are wrong:**
- A: add returns the total after adding x, not before.
- C: nonlocal lets add update total, so the second call sees 15 and returns 20.
- D: q has its own total of 100; it does not share p's running value.
- E: p and q are separate closures; q does not continue from p's total.

**Sources:** SRC-203, SRC-204. **Revisit:** m01_learning_notes.md Lesson 1.11.

### 26. IT-11025 · S1.A.1.12 · application · D3 / L3 · STANDARD

**Question.** What does this code print?

def log(msg, history=[]):
    history.append(msg)
    return len(history)
print(log("a"), log("b"), log("c", []), log("d"))

- A. 1 1 1 1
- B. 1 2 1 2
- C. 1 2 1 1
- D. 1 2 1 3
- E. 1 2 3 4

**Answer: D** (4-option form: D). 1 2 1 3

**Explanation.** The default list is evaluated once, when def runs, so calls that omit history share and grow it: 1, then 2. Passing a new list gives 1 without touching the default. The next default call sees the shared list again, now 3 long (SRC-043).

**Why the other options are wrong:**
- A: The default list is not recreated on each call.
- B: The shared default already holds "a" and "b", so adding "d" makes 3.
- C: Supplying a list does not reset the shared default.
- E: log("c", []) uses its own new list, so it returns 1 and does not grow the shared default.

**Sources:** SRC-043. **Revisit:** m01_learning_notes.md Lesson 1.12.

### 27. IT-11026 · S1.A.1.13 · application · D3 / L3 · STANDARD

**Question.** How many calls to g are made in total, including the first, when g(4) runs?

def g(n):
    if n <= 1:
        return 1
    return g(n - 1) + g(n - 1)

- A. 8
- B. 15
- C. 16
- D. 4
- E. 7

**Answer: B** (4-option form: D). 15

**Explanation.** Let C(n) be the calls made by g(n). C(1) = 1 and C(n) = 1 + 2 × C(n-1). So C(2) = 3, C(3) = 7, C(4) = 15. (g(4) returns 8, which is the number of base-case calls, not the total.)

**Why the other options are wrong:**
- A: 8 is the return value and the number of leaf calls, not all calls.
- C: 16 counts one call too many; the tree has 1 + 2 + 4 + 8 = 15 nodes.
- D: 4 would be a single chain of calls; here each call makes two more.
- E: 7 is C(3), one level short.

**Sources:** SRC-214. **Revisit:** m01_learning_notes.md Lesson 1.13.

### 28. IT-11027 · S1.A.1.13 · application · D3 / L3 · STANDARD

**Question.** What does t(5) print?

def t(n):
    if n > 0:
        print(n, end=" ")
        t(n - 2)
        print(n, end=" ")

- A. 5 3 1 -1 -1 1 3 5
- B. 1 3 5 5 3 1
- C. 5 3 1
- D. 5 3 1 5 3 1
- E. 5 3 1 1 3 5

**Answer: E** (4-option form: D). 5 3 1 1 3 5

**Explanation.** The first print runs on the way down (5, 3, 1). t(-1) does nothing because n > 0 is false. The second print runs as each call returns, in reverse order (1, 3, 5).

**Why the other options are wrong:**
- A: When n is -1 the if condition is false, so nothing is printed.
- B: The calls before recursion print in descending order first.
- C: The print after the recursive call also runs, as each call returns.
- D: Returning calls unwind in reverse order, so the second half is 1 3 5.

**Sources:** SRC-214. **Revisit:** m01_learning_notes.md Lesson 1.13.

### 29. IT-11028 · S1.A.1.15 · application · D3 / L3 · STANDARD

**Question.** What does this code print?

rates = {"SB": 3}
for code in ("FD", "SB"):
    try:
        r = rates[code]
    except KeyError:
        print("missing", end=" ")
    else:
        print(r, end=" ")
    finally:
        print("|", end=" ")

- A. missing 3 |
- B. missing | 3 |
- C. missing | missing |
- D. missing | 3
- E. | 3 |

**Answer: B** (4-option form: C). missing | 3 |

**Explanation.** For "FD" the lookup raises KeyError, so the except clause prints "missing", else is skipped, and finally prints "|". For "SB" no exception occurs, so else prints 3 and finally prints "|" again (SRC-044; KeyError is raised when a dictionary key is not found, SRC-214).

**Why the other options are wrong:**
- A: finally runs on every pass, including the one where the exception was handled.
- C: "SB" is in the dictionary, so the second pass prints 3, not "missing".
- D: finally also runs after the else clause on the second pass.
- E: The except clause runs for "FD", so "missing" is printed first.

**Sources:** SRC-044, SRC-214. **Revisit:** m01_learning_notes.md Lesson 1.15.

### 30. IT-11029 · S1.A.1.03 · scenario · D4 / L4 · CHALLENGING

**Question.** A developer wants a dictionary that maps a (branch_code, product_codes) pair to a monthly target. She tries the key ("PUN01", ["SB", "FD"]) and gets an error. Which change fixes it while keeping both pieces of information in the key?

- A. Use {"PUN01": ["SB", "FD"]} as the key, because a dict can be a dictionary key
- B. Use ("PUN01", ("SB", "FD")), because a tuple of strings is hashable
- C. Keep the key but call hash() on it first, because hashing makes any value usable
- D. Use ["PUN01", ["SB", "FD"]], because lists are allowed as keys when nested
- E. Keep the key and convert the dictionary to a set so duplicates are removed

**Answer: B** (4-option form: B). Use ("PUN01", ("SB", "FD")), because a tuple of strings is hashable

**Explanation.** Dictionary keys must be hashable. A tuple can be a key only if it contains only immutable objects such as strings, numbers or tuples; a list inside it makes it unusable (SRC-045, SRC-204). Replacing the inner list with a tuple keeps the information and makes the key hashable.

**Why the other options are wrong:**
- A: Dictionaries are mutable containers and are not hashable (SRC-204).
- C: hash() on a tuple that contains a list raises an error; it cannot make the key hashable.
- D: Lists can never be keys because they can be modified in place (SRC-045).
- E: A set also requires hashable members, and it drops the mapping to targets.

**Sources:** SRC-045, SRC-204. **Revisit:** m01_learning_notes.md Lesson 1.3.

## PS-M01-U2: Unit 2: Object-Oriented Programming concepts and basic data structures

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-11030 | S1.A.2.04 | B | D | D1 / L1 |
| 2 | IT-11031 | S1.A.2.01 | C | A | D1 / L2 |
| 3 | IT-11032 | S1.A.2.07 | C | B | D1 / L2 |
| 4 | IT-11033 | S1.A.2.17 | D | A | D1 / L2 |
| 5 | IT-11034 | S1.A.2.11 | C | B | D1 / L2 |
| 6 | IT-11035 | S1.A.2.14 | A | D | D1 / L2 |
| 7 | IT-11036 | S1.A.2.02 | A | A | D2 / L2 |
| 8 | IT-11037 | S1.A.2.03 | C | D | D2 / L2 |
| 9 | IT-11038 | S1.A.2.05 | A | D | D2 / L2 |
| 10 | IT-11039 | S1.A.2.05 | E | D | D2 / L2 |
| 11 | IT-11040 | S1.A.2.09 | C | C | D2 / L2 |
| 12 | IT-11041 | S1.A.2.12 | D | A | D2 / L2 |
| 13 | IT-11042 | S1.A.2.15 | D | A | D2 / L2 |
| 14 | IT-11043 | S1.A.2.16 | B | D | D2 / L2 |
| 15 | IT-11044 | S1.A.2.19 | E | C | D2 / L2 |
| 16 | IT-11045 | S1.A.2.04 | E | D | D2 / L2 |
| 17 | IT-11046 | S1.A.2.06 | B | D | D2 / L2 |
| 18 | IT-11047 | S1.A.2.13 | C | A | D2 / L2 |
| 19 | IT-11048 | S1.A.2.17 | C | D | D2 / L3 |
| 20 | IT-11049 | S1.A.2.08 | E | B | D2 / L3 |
| 21 | IT-11050 | S1.A.2.10 | E | A | D2 / L3 |
| 22 | IT-11051 | S1.A.2.01 | B | B | D3 / L3 |
| 23 | IT-11052 | S1.A.2.10 | D | A | D3 / L3 |
| 24 | IT-11053 | S1.A.2.11 | C | C | D3 / L3 |
| 25 | IT-11054 | S1.A.2.12 | A | A | D3 / L3 |
| 26 | IT-11055 | S1.A.2.14 | E | A | D3 / L3 |
| 27 | IT-11056 | S1.A.2.15 | C | B | D3 / L3 |
| 28 | IT-11057 | S1.A.2.18 | A | A | D3 / L3 |
| 29 | IT-11058 | S1.A.2.19 | A | B | D3 / L3 |
| 30 | IT-11059 | S1.A.2.08 | D | C | D3 / L4 |
| 31 | IT-11060 | S1.A.2.03 | D | A | D4 / L4 |
| 32 | IT-11061 | S1.A.2.07 | A | D | D4 / L4 |
| 33 | IT-11062 | S1.A.2.19 | E | C | D4 / L4 |

### 1. IT-11030 · S1.A.2.04 · conceptual · D1 / L1 · FOUNDATION

**Question.** Class C inherits from B, and B inherits from A. What type of inheritance is this?

- A. Multiple
- B. Multilevel
- C. Hierarchical
- D. Single
- E. Hybrid

**Answer: B** (4-option form: D). Multilevel

**Explanation.** A chain A → B → C is multilevel inheritance. Multiple means one class with several direct bases; hierarchical means several classes sharing one base (Lesson 2.4). In Python, the attribute search proceeds from a class to its base, recursively (SRC-046).

**Why the other options are wrong:**
- A: Multiple inheritance means one class with two or more direct base classes.
- C: Hierarchical means several subclasses of the same base class.
- D: Single inheritance is one class deriving from one base, without a chain of levels.
- E: Hybrid combines several patterns, such as a diamond.

**Sources:** SRC-046. **Revisit:** m01_learning_notes.md Lesson 2.4.

### 2. IT-11031 · S1.A.2.01 · conceptual · D1 / L2 · FOUNDATION

**Question.** In a Python class, what is the difference between a class attribute and an instance attribute?

- A. A class attribute can be read only by class methods; an instance attribute only by __init__
- B. A class attribute must be a constant; an instance attribute must be a mutable value
- C. A class attribute is shared by all instances; an instance attribute belongs to one object
- D. A class attribute exists only after the first object is created; an instance attribute exists before
- E. A class attribute is private to the class; an instance attribute is always public

**Answer: C** (4-option form: A). A class attribute is shared by all instances; an instance attribute belongs to one object

**Explanation.** Instance variables are for data unique to each instance; class variables are for attributes and methods shared by all instances of the class (SRC-046).

**Why the other options are wrong:**
- A: Any method, and code outside the class, can read either kind of attribute.
- B: Either kind can hold any value; the tutorial's shared tricks list is a mutable class attribute.
- D: A class attribute exists as soon as the class body runs, before any instance is created.
- E: Python has no enforced private attributes (SRC-046); class attributes are not private by default.

**Sources:** SRC-046. **Revisit:** m01_learning_notes.md Lesson 2.1.

### 3. IT-11032 · S1.A.2.07 · conceptual · D1 / L2 · FOUNDATION

**Question.** "A loan account has a repayment schedule." Which design does this relationship suggest?

- A. Name mangling of the schedule attribute inside the account
- B. Operator overloading of + between accounts and schedules
- C. Composition: the account object holds a schedule object
- D. Inheritance: LoanAccount should subclass RepaymentSchedule
- E. Multiple inheritance from Account and RepaymentSchedule

**Answer: C** (4-option form: B). Composition: the account object holds a schedule object

**Explanation.** "Has-a" relationships are modelled by composition: an object stores another object and delegates to it. Inheritance models "is-a" (Lesson 2.7). Python attributes can hold any object, so the account simply keeps a schedule attribute (SRC-046).

**Why the other options are wrong:**
- A: Name mangling concerns attribute names, not the relationship between classes.
- B: Operator overloading defines operators; it does not model the relationship.
- D: A loan account is not a kind of repayment schedule, so inheritance does not fit.
- E: Multiple inheritance still claims "is-a" for both bases.

**Sources:** SRC-046. **Revisit:** m01_learning_notes.md Lesson 2.7.

### 4. IT-11033 · S1.A.2.17 · conceptual · D1 / L2 · FOUNDATION

**Question.** Which list orders these growth rates from slowest-growing to fastest-growing?

- A. O(log n), O(1), O(n), O(n²), O(n log n)
- B. O(1), O(log n), O(n log n), O(n), O(n²)
- C. O(1), O(n), O(log n), O(n²), O(n log n)
- D. O(1), O(log n), O(n), O(n log n), O(n²)
- E. O(n), O(1), O(log n), O(n log n), O(n²)

**Answer: D** (4-option form: A). O(1), O(log n), O(n), O(n log n), O(n²)

**Explanation.** Constant < logarithmic < linear < linearithmic < quadratic. Big-O is an asymptotic upper bound on growth with problem size n (SRC-207).

**Why the other options are wrong:**
- A: A constant does not grow at all, so O(1) comes first.
- B: n log n grows faster than n for large n.
- C: log n grows more slowly than n, and n log n more slowly than n².
- E: O(n) grows faster than O(1) and O(log n).

**Sources:** SRC-207. **Revisit:** m01_learning_notes.md Lesson 2.8.

### 5. IT-11034 · S1.A.2.11 · conceptual · D1 / L2 · FOUNDATION

**Question.** Why does the Python documentation recommend collections.deque rather than a list for a FIFO queue?

- A. A list cannot store more than a fixed number of elements, while a deque can keep growing without any limit
- B. Lists are immutable, so each dequeue must build a brand-new list in memory
- C. Removing from the front of a list shifts every element, while a deque pops from either end in about O(1)
- D. A deque keeps its elements sorted automatically, so the smallest is always served first
- E. A deque removes duplicate entries, which a queue of requests should never contain

**Answer: C** (4-option form: B). Removing from the front of a list shifts every element, while a deque pops from either end in about O(1)

**Explanation.** Lists are not efficient as queues: appends and pops at the end are fast, but inserts or pops at the beginning are slow because all other elements shift (SRC-045). A deque supports appends and pops from either side with about O(1) performance (SRC-213).

**Why the other options are wrong:**
- A: Lists grow dynamically; size is not the reason.
- B: Lists are mutable.
- D: Keeping the smallest first describes a heap or priority queue, not a deque.
- E: A deque keeps duplicates.

**Sources:** SRC-045, SRC-213. **Revisit:** m01_learning_notes.md Lesson 2.12.

### 6. IT-11035 · S1.A.2.14 · conceptual · D1 / L2 · FOUNDATION

**Question.** Which traversal of a binary search tree visits the keys in ascending order?

- A. Inorder
- B. Level order
- C. Reverse level order
- D. Postorder
- E. Preorder

**Answer: A** (4-option form: D). Inorder

**Explanation.** In a BST every left subtree has smaller keys and every right subtree larger keys (SRC-207). Inorder traversal processes left subtree, root, right subtree (SRC-207), so it visits keys in ascending order.

**Why the other options are wrong:**
- B: Level order visits by depth, not by key order.
- C: Reverse level order is still ordered by depth.
- D: Postorder visits the root last.
- E: Preorder visits the root before its subtrees, so the root comes first.

**Sources:** SRC-207. **Revisit:** m01_learning_notes.md Lesson 2.15.

### 7. IT-11036 · S1.A.2.02 · conceptual · D2 / L2 · FOUNDATION

**Question.** Loan derives from abc.ABC and declares interest() with @abstractmethod. HomeLoan(Loan) does not override interest(). What happens on HomeLoan()?

- A. TypeError, because an abstract method is still not overridden
- B. An object is created, but only after a warning is printed to the console
- C. An object is created, and calling interest() later returns None
- D. A SyntaxError is reported when the class definition is first compiled
- E. An object is created, and Loan's interest() body runs when it is called

**Answer: A** (4-option form: A). TypeError, because an abstract method is still not overridden

**Explanation.** A class whose metaclass is derived from ABCMeta cannot be instantiated unless all of its abstract methods and properties are overridden (SRC-209). HomeLoan inherits the un-overridden abstract method, so instantiation raises TypeError.

**Why the other options are wrong:**
- B: Python raises an error, not a warning, for un-overridden abstract methods.
- C: Instantiation fails before any method can be called.
- D: The class definition is valid syntax; the error comes at instantiation.
- E: The abstract method blocks creation of the object; calling it never happens.

**Sources:** SRC-209. **Revisit:** m01_learning_notes.md Lesson 2.2.

### 8. IT-11037 · S1.A.2.03 · conceptual · D2 / L2 · FOUNDATION

**Question.** Inside class Acct, __init__ sets self.__bal = 100. Outside the class, a.__bal raises AttributeError. Why?

- A. Python enforces private access, so the value cannot be reached from outside
- B. A leading double underscore makes the attribute a class attribute instead
- C. The name is mangled to _Acct__bal, so a.__bal does not exist under that name
- D. Attributes with two leading underscores are deleted when __init__ returns
- E. Double underscores mark a read-only constant that is stored inside the method

**Answer: C** (4-option form: D). The name is mangled to _Acct__bal, so a.__bal does not exist under that name

**Explanation.** An identifier of the form __spam inside a class is textually replaced with _classname__spam. This is designed to avoid accidents; it is still possible to access the value as a._Acct__bal, so it is not real privacy (SRC-046).

**Why the other options are wrong:**
- A: Python has no truly private instance variables; a._Acct__bal still works (SRC-046).
- B: It remains an instance attribute; only its name changes.
- D: The attribute still exists, under its mangled name.
- E: Mangling does not make a value read-only.

**Sources:** SRC-046. **Revisit:** m01_learning_notes.md Lesson 2.3.

### 9. IT-11038 · S1.A.2.05 · conceptual · D2 / L2 · FOUNDATION

**Question.** How does Python handle "method overloading" in the Java sense (several methods with the same name but different parameter lists in one class)?

- A. No dispatch by signature; one method uses default or variable arguments
- B. It picks the method whose parameter count matches the call at run time
- C. It picks the method whose parameter types match the arguments at compile time
- D. It merges the bodies of all methods with that name and runs them in order
- E. It raises SyntaxError if two methods in a class share the same name

**Answer: A** (4-option form: D). No dispatch by signature; one method uses default or variable arguments

**Explanation.** The Python FAQ says to write a single constructor or method that handles all cases using default arguments (SRC-216). If a class defines two methods with the same name, the later definition replaces the earlier one (observed in CPython; the lesson labels this an explanation).

**Why the other options are wrong:**
- B: Python keeps only one function object per name in the class; it does not dispatch on argument count.
- C: Python has no compile-time type-based dispatch for methods.
- D: Bodies are never merged; the later definition simply replaces the earlier one.
- E: Defining two methods with the same name is legal; the second replaces the first.

**Sources:** SRC-216. **Revisit:** m01_learning_notes.md Lesson 2.5.

### 10. IT-11039 · S1.A.2.05 · conceptual · D2 / L2 · FOUNDATION

**Question.** A function calls obj.speak() on whatever it receives. Classes Duck and Robot are unrelated but both define speak(), and the function works with both. What is this style called?

- A. Method overloading
- B. Name mangling
- C. Multiple inheritance
- D. Encapsulation
- E. Duck typing

**Answer: E** (4-option form: D). Duck typing

**Explanation.** Duck typing does not look at an object's type to decide whether it has the right interface; the method is simply called. It allows polymorphic substitution without a shared base class (SRC-204).

**Why the other options are wrong:**
- A: Overloading means several same-named methods with different parameters in one class.
- B: Name mangling renames double-underscore attributes; it is unrelated.
- C: The classes are unrelated, so no inheritance is involved.
- D: Encapsulation concerns bundling data with methods and controlling access.

**Sources:** SRC-204. **Revisit:** m01_learning_notes.md Lesson 2.5.

### 11. IT-11040 · S1.A.2.09 · conceptual · D2 / L2 · FOUNDATION

**Question.** Compared with an array, which operation is typically cheaper in a singly linked list?

- A. Reading the element at position k
- B. Moving backwards from a node to its predecessor
- C. Inserting a new element at the head of the list
- D. Finding the length without a stored counter
- E. Binary search for a value in sorted order

**Answer: C** (4-option form: C). Inserting a new element at the head of the list

**Explanation.** Inserting at the head only relinks the head pointer: O(1). An array must shift every element to insert at the front. Reading position k in a linked list means following k links, and an ordinary linked list must be searched linearly (SRC-207).

**Why the other options are wrong:**
- A: Arrays give O(1) access by position; a linked list needs O(k).
- B: A singly linked list has no backward links.
- D: Counting nodes without a stored count needs a full traversal.
- E: Binary search needs O(n) traversals on a linked list (SRC-207).

**Sources:** SRC-207. **Revisit:** m01_learning_notes.md Lesson 2.10.

### 12. IT-11041 · S1.A.2.12 · conceptual · D2 / L2 · FOUNDATION

**Question.** According to the CPython documentation, what is the cost of looking up a key in a dict?

- A. O(1) in every case, because hashing removes every possible collision
- B. O(n log n), because the keys are sorted again before each lookup
- C. O(log n), because the keys are kept in a balanced binary search tree
- D. O(1) on average; O(n) in the worst case, when all keys collide
- E. O(n) on average, because each stored key must be compared in turn

**Answer: D** (4-option form: A). O(1) on average; O(n) in the worst case, when all keys collide

**Explanation.** CPython dict get and set are O(1) on average, assuming a robust hash function; in the worst case, when every key hashes to the same value, they take O(n) (SRC-206). Collisions are a normal part of hash tables (SRC-207).

**Why the other options are wrong:**
- A: Collisions can occur, so the worst case is not O(1).
- B: Dicts are not sorted for lookups.
- C: A dict is a hash table, not a search tree.
- E: Average lookups do not compare every key.

**Sources:** SRC-206, SRC-207. **Revisit:** m01_learning_notes.md Lesson 2.13.

### 13. IT-11042 · S1.A.2.15 · conceptual · D2 / L2 · FOUNDATION

**Question.** Which statement about Python's heapq module is correct?

- A. It allows reading any item by priority in O(1) time, not only the smallest
- B. It keeps a max-heap in a list, so heap[0] is always the largest item
- C. It stores items in a binary search tree, so inorder gives sorted output
- D. It keeps a min-heap in a list, so heap[0] is always the smallest item
- E. It keeps the list fully sorted after every push and pop

**Answer: D** (4-option form: A). It keeps a min-heap in a list, so heap[0] is always the smallest item

**Explanation.** heapq implements min-heaps: every parent is less than or equal to its children, so the smallest element is always the root, heap[0] (SRC-208). Only parent-child order is guaranteed, not full sorting.

**Why the other options are wrong:**
- A: Only the minimum is available in O(1).
- B: heapq is a min-heap; max-heap functions were added separately in Python 3.14 (SRC-208).
- C: A heap orders parents against children, unlike a BST's left-right order.
- E: A heap is not sorted; only the heap invariant holds.

**Sources:** SRC-208. **Revisit:** m01_learning_notes.md Lesson 2.16.

### 14. IT-11043 · S1.A.2.16 · conceptual · D2 / L2 · FOUNDATION

**Question.** A graph of transfers has 1,000,000 accounts but each account sends money to only a few others. Which representation is more suitable, and why?

- A. Either one, because both use memory proportional to the vertices only
- B. An adjacency list, because it stores only the edges that exist
- C. An adjacency list, because it gives O(1) checks for any edge
- D. An adjacency matrix, because listing a vertex's neighbours is fastest
- E. An adjacency matrix, because it needs less memory for few edges

**Answer: B** (4-option form: D). An adjacency list, because it stores only the edges that exist

**Explanation.** An adjacency list keeps one list of neighbours per vertex and is more compact for sparse graphs (SRC-207). A matrix needs V × V cells, here 10¹² entries.

**Why the other options are wrong:**
- A: A list uses O(V + E) and a matrix O(V²); neither depends on vertices alone.
- C: O(1) edge checks are the matrix's advantage, not the list's.
- D: Listing neighbours in a matrix means scanning a whole row of V cells.
- E: A matrix uses V² cells whatever the number of edges.

**Sources:** SRC-207. **Revisit:** m01_learning_notes.md Lesson 2.17.

### 15. IT-11044 · S1.A.2.19 · conceptual · D2 / L2 · FOUNDATION

**Question.** Which sorting algorithm has a worst-case running time of Θ(n²) but typically runs in O(n log n)?

- A. Merge sort
- B. Selection sort
- C. Bubble sort on reverse-sorted input
- D. Timsort
- E. Quick sort

**Answer: E** (4-option form: C). Quick sort

**Explanation.** Quick sort has running time Θ(n²) in the worst case but is typically O(n log n) (SRC-207). Merge sort is Θ(n log n) in every case; selection sort is Θ(n²) in every case (SRC-207).

**Why the other options are wrong:**
- A: Merge sort is Θ(n log n) in all cases.
- B: Selection sort is Θ(n²) even on typical input.
- C: Bubble sort is O(n²) on arbitrary data, not typically O(n log n).
- D: Python's sort is O(n log n) (SRC-206); its worst case is not quadratic.

**Sources:** SRC-207, SRC-206. **Revisit:** m01_learning_notes.md Lesson 2.19.

### 16. IT-11045 · S1.A.2.04 · application · D2 / L2 · FOUNDATION

**Question.** class A defines hi() returning "A". class B(A) defines nothing. class C(A) defines hi() returning "C". class D(B, C) defines nothing. What does D().hi() return?

- A. It raises TypeError for the diamond
- B. It raises AttributeError
- C. "A"
- D. "B"
- E. "C"

**Answer: E** (4-option form: D). "C"

**Explanation.** The method resolution order of D is D, B, C, A, object: each class appears once and C comes before their shared base A (SRC-046 explains the search order changes dynamically to support super(); SRC-204 defines the MRO). B has no hi(), so C's hi() is found first.

**Why the other options are wrong:**
- A: Python supports the diamond shape through the MRO; it is not an error.
- B: hi() is found in C, so there is no AttributeError.
- C: A comes after C in the MRO, because C is also a subclass of A.
- D: B defines no hi() method, so the search moves on.

**Sources:** SRC-046, SRC-204. **Revisit:** m01_learning_notes.md Lesson 2.4.

### 17. IT-11046 · S1.A.2.06 · application · D2 / L2 · FOUNDATION

**Question.** Class Wallet defines __str__ returning "My wallet" and __repr__ returning "Wallet(3)". For w = Wallet(...), what do print(w) and print([w]) display?

- A. My wallet and an error
- B. My wallet and [Wallet(3)]
- C. My wallet and [My wallet]
- D. Wallet(3) and [Wallet(3)]
- E. Wallet(3) and [My wallet]

**Answer: B** (4-option form: D). My wallet and [Wallet(3)]

**Explanation.** print(w) uses the readable __str__. A list displays each of its items with repr(), which a class controls through __repr__ (SRC-210). So the list shows Wallet(3).

**Why the other options are wrong:**
- A: Printing a list of objects is always allowed.
- C: Containers show their items' __repr__, not __str__.
- D: print(w) uses __str__ when it is defined.
- E: Both parts are reversed.

**Sources:** SRC-210. **Revisit:** m01_learning_notes.md Lesson 2.6.

### 18. IT-11047 · S1.A.2.13 · application · D2 / L2 · FOUNDATION

**Question.** For A = {2, 4, 6, 8} and B = {4, 8, 12}, what is A ^ B?

- A. {2, 4, 6, 8, 12}
- B. {2, 6}
- C. {2, 6, 12}
- D. {4, 8}
- E. {12}

**Answer: C** (4-option form: A). {2, 6, 12}

**Explanation.** ^ on sets is the symmetric difference: elements in exactly one of the two sets. A set is an unordered collection with no duplicate elements (SRC-045).

**Why the other options are wrong:**
- A: That is the union A | B.
- B: {2, 6} is the difference A - B.
- D: {4, 8} is the intersection A & B.
- E: {12} is B - A only.

**Sources:** SRC-045. **Revisit:** m01_learning_notes.md Lesson 2.14.

### 19. IT-11048 · S1.A.2.17 · application · D2 / L3 · STANDARD

**Question.** What is the time complexity of this loop in terms of n?

i = n
while i > 1:
    i = i // 2

- A. O(1)
- B. O(n / 2)
- C. O(log n)
- D. O(n)
- E. O(n²)

**Answer: C** (4-option form: D). O(log n)

**Explanation.** Each pass halves i, so the loop runs about log₂ n times: O(log n). Big-O describes growth with n (SRC-207).

**Why the other options are wrong:**
- A: The number of passes grows as n grows, so it is not constant.
- B: O(n / 2) would be a loop that does n/2 steps; constant factors are dropped anyway, and halving is logarithmic.
- D: A linear loop changes i by a constant amount each time; this one halves it.
- E: There is no nested loop.

**Sources:** SRC-207. **Revisit:** m01_learning_notes.md Lesson 2.8.

### 20. IT-11049 · S1.A.2.08 · application · D2 / L3 · STANDARD

**Question.** For x = [10, 20, 30, 40, 50, 60], what does print(x[1:5:2], x[-3:-1], x[10:]) output?

- A. [20, 40, 60] [40, 50, 60] []
- B. [20, 30] [40, 50] IndexError
- C. [20, 40] [50, 60] []
- D. [10, 30] [40, 50] []
- E. [20, 40] [40, 50] []

**Answer: E** (4-option form: B). [20, 40] [40, 50] []

**Explanation.** A slice s[i:j:k] takes indices i, i+k, ... and never includes j (SRC-202): x[1:5:2] is indices 1 and 3. x[-3:-1] is indices 3 and 4. A slice beyond the end is silently truncated to an empty list rather than raising IndexError (SRC-214).

**Why the other options are wrong:**
- A: The end index is excluded in both slices.
- B: Slices never raise IndexError; the step of 2 skips index 2.
- C: x[-3:-1] stops before index -1, so 60 is excluded.
- D: Indexing starts at 0, so index 1 is 20.

**Sources:** SRC-202, SRC-214. **Revisit:** m01_learning_notes.md Lesson 2.9.

### 21. IT-11050 · S1.A.2.10 · application · D2 / L3 · STANDARD

**Question.** Using a stack, what is the value of the postfix expression 8 2 3 * - ?

- A. 18
- B. 30
- C. -2
- D. 14
- E. 2

**Answer: E** (4-option form: A). 2

**Explanation.** Push 8, 2, 3. On *, pop 3 and 2 and push 2 × 3 = 6. On -, pop 6 (right operand) then 8 (left operand) and push 8 - 6 = 2. A stack removes the most recently added item first (SRC-207).

**Why the other options are wrong:**
- A: 18 is (8 - 2) × 3, evaluating the operators in the wrong order.
- B: 30 is (8 + 2) × 3; there is no addition.
- C: -2 reverses the operands of -: the first value popped is the right operand.
- D: 14 is 8 + 6; the operator is subtraction.

**Sources:** SRC-207. **Revisit:** m01_learning_notes.md Lesson 2.11.

### 22. IT-11051 · S1.A.2.01 · application · D3 / L3 · STANDARD

**Question.** What does this code print?

class Branch:
    region = "West"
    def __init__(self, code):
        self.code = code
b1 = Branch("P1")
b2 = Branch("P2")
b1.region = "North"
Branch.region = "South"
print(b1.region, b2.region)

- A. West South
- B. North South
- C. South South
- D. North West
- E. North North

**Answer: B** (4-option form: B). North South

**Explanation.** b1.region = "North" creates an instance attribute on b1 only, which hides the class attribute for b1. Changing Branch.region changes what b2 sees, because b2 has no instance attribute of that name and the search proceeds to the class (SRC-046).

**Why the other options are wrong:**
- A: b1 was given its own value, North, before the class changed.
- C: b1 now has its own region, so the class change does not affect it.
- D: b2 reads the class attribute, which was changed to South.
- E: Assigning through b1 does not change the class attribute that b2 reads.

**Sources:** SRC-046. **Revisit:** m01_learning_notes.md Lesson 2.1.

### 23. IT-11052 · S1.A.2.10 · application · D3 / L3 · STANDARD

**Question.** What is the postfix form of the infix expression A * B + C / D?

- A. * A B / C D +
- B. A B * C + D /
- C. A B + C D * /
- D. A B * C D / +
- E. A B C D * + /

**Answer: D** (4-option form: A). A B * C D / +

**Explanation.** * and / have higher precedence than +, so A * B and C / D are formed first and + applies to their results: A B * C D / +. The operator-stack method in Lesson 2.11 produces this; a stack is LIFO (SRC-207).

**Why the other options are wrong:**
- A: Operators in postfix come after their operands; this is a prefix-like mix.
- B: This divides (A*B + C) by D, but / binds only C and D.
- C: This adds A and B first, ignoring precedence.
- E: This applies + and / before the multiplication, ignoring precedence.

**Sources:** SRC-207. **Revisit:** m01_learning_notes.md Lesson 2.11.

### 24. IT-11053 · S1.A.2.11 · application · D3 / L3 · STANDARD

**Question.** A circular queue has capacity 6 (indices 0 to 5). rear is at index 5 and front is at index 3 after some dequeues. At which index is the next element enqueued?

- A. 4
- B. 2
- C. 0
- D. 3
- E. 6

**Answer: C** (4-option form: C). 0

**Explanation.** In a circular queue the rear index advances modulo the capacity: (5 + 1) mod 6 = 0, reusing a slot freed by earlier dequeues (Lesson 2.12). A queue adds at the tail and removes from the head (SRC-207).

**Why the other options are wrong:**
- A: Index 4 is occupied, between front and rear.
- B: The rear moves by one position, so the next slot is 0, not 2.
- D: Index 3 is the current front, which is still occupied.
- E: Index 6 does not exist; the index wraps around.

**Sources:** SRC-207. **Revisit:** m01_learning_notes.md Lesson 2.12.

### 25. IT-11054 · S1.A.2.12 · application · D3 / L3 · STANDARD

**Question.** A hash table has 10 slots (0 to 9), uses h(k) = k mod 10 and linear probing. Keys 23, 43, 13 and 27 are inserted in that order. In which slot is 13 stored?

- A. 5
- B. 7
- C. 6
- D. 4
- E. 3

**Answer: A** (4-option form: A). 5

**Explanation.** 23 goes to slot 3. 43 hashes to 3, which is taken, so it goes to 4. 13 hashes to 3, then tries 4 (taken) and is stored in 5. 27 goes to 7. Linear probing is an open-addressing collision scheme (SRC-207).

**Why the other options are wrong:**
- B: Slot 7 is where 27 goes.
- C: Linear probing stops at the first free slot, which is 5.
- D: Slot 4 is taken by 43 before 13 is inserted.
- E: Slot 3 is already taken by 23.

**Sources:** SRC-207. **Revisit:** m01_learning_notes.md Lesson 2.13.

### 26. IT-11055 · S1.A.2.14 · application · D3 / L3 · STANDARD

**Question.** Keys 40, 25, 60, 10, 30, 50 are inserted in that order into an empty binary search tree. What is the postorder traversal?

- A. 10, 30, 50, 25, 60, 40
- B. 10, 25, 30, 40, 50, 60
- C. 40, 25, 10, 30, 60, 50
- D. 40, 25, 60, 10, 30, 50
- E. 10, 30, 25, 50, 60, 40

**Answer: E** (4-option form: A). 10, 30, 25, 50, 60, 40

**Explanation.** The tree has root 40; 25 (children 10, 30) on the left; 60 (left child 50) on the right (BST rule, SRC-207). Postorder is left, right, root at every node: 10, 30, 25, then 50, 60, then 40.

**Why the other options are wrong:**
- A: This lists the leaves first; postorder finishes each subtree, including its root, before moving right.
- B: That is the inorder traversal (sorted order).
- C: That is the preorder traversal (root first).
- D: That is the level-order traversal (also the insertion order here).

**Sources:** SRC-207. **Revisit:** m01_learning_notes.md Lesson 2.15.

### 27. IT-11056 · S1.A.2.15 · application · D3 / L3 · STANDARD

**Question.** Values 7, 4, 9, 2, 6 are pushed in that order into an empty list with heapq.heappush. What is the list afterwards?

- A. [2, 6, 9, 7, 4]
- B. [7, 4, 9, 2, 6]
- C. [2, 4, 9, 7, 6]
- D. [2, 4, 6, 7, 9]
- E. [9, 7, 4, 2, 6]

**Answer: C** (4-option form: B). [2, 4, 9, 7, 6]

**Explanation.** 7 → [7]; 4 sifts above 7 → [4, 7]; 9 stays → [4, 7, 9]; 2 sifts up past 7 and 4 → [2, 4, 9, 7]; 6 is the child of 4 and stays → [2, 4, 9, 7, 6]. Each push keeps the min-heap invariant heap[k] <= heap[2k+1], heap[2k+2] (SRC-208).

**Why the other options are wrong:**
- A: 6 is greater than its parent 4, so it does not move up.
- B: Each push restores the heap invariant; the list is not left in insertion order.
- D: A heap is not fully sorted.
- E: heapq builds a min-heap, not a max-heap.

**Sources:** SRC-208. **Revisit:** m01_learning_notes.md Lesson 2.16.

### 28. IT-11057 · S1.A.2.18 · application · D3 / L3 · STANDARD

**Question.** Binary search (mid = (lo + hi) // 2) runs on [2, 5, 9, 14, 20, 27, 33] for the value 27. How many elements are compared with 27?

- A. 2
- B. 4
- C. 1
- D. 3
- E. 6

**Answer: A** (4-option form: A). 2

**Explanation.** lo = 0, hi = 6, mid = 3 → 14 < 27, so lo = 4. mid = 5 → 27 found. Two comparisons. Binary search halves a sorted interval each step (SRC-207).

**Why the other options are wrong:**
- B: Four probes are not needed for 7 elements once 27 is at the second middle.
- C: The first middle element is 14, not 27.
- D: The value is found at the second probe.
- E: Six comparisons would be a linear search from the start.

**Sources:** SRC-207. **Revisit:** m01_learning_notes.md Lesson 2.18.

### 29. IT-11058 · S1.A.2.19 · application · D3 / L3 · STANDARD

**Question.** One pass of bubble sort (compare adjacent pairs left to right, swap if out of order) is applied to [6, 2, 8, 1, 5]. What is the list after this first pass?

- A. [2, 6, 1, 5, 8]
- B. [2, 6, 8, 1, 5]
- C. [2, 1, 6, 5, 8]
- D. [1, 2, 5, 6, 8]
- E. [1, 6, 2, 8, 5]

**Answer: A** (4-option form: B). [2, 6, 1, 5, 8]

**Explanation.** Compare 6,2 → swap: [2, 6, 8, 1, 5]; 6,8 → keep; 8,1 → swap: [2, 6, 1, 8, 5]; 8,5 → swap: [2, 6, 1, 5, 8]. One pass moves the largest item to the end (SRC-207 describes bubble sort as swapping adjacent pairs pass by pass).

**Why the other options are wrong:**
- B: That is the list after only the first comparison.
- C: 6 and 1 are not adjacent when compared; only 8 bubbles all the way to the end in pass 1.
- D: That is the fully sorted list; one pass is not enough.
- E: That is the first pass of selection sort (smallest swapped to the front).

**Sources:** SRC-207. **Revisit:** m01_learning_notes.md Lesson 2.19.

### 30. IT-11059 · S1.A.2.08 · scenario · D3 / L4 · CHALLENGING

**Question.** A teller system must (1) find a customer instantly by account number and (2) serve waiting customers strictly in arrival order. Which pair of structures fits best?

- A. A linked list of customers, and a heap ordered by account number
- B. A binary tree of arrival times, and a dictionary for the queue
- C. A set of account numbers, and a list using insert(0, x) and pop()
- D. A dictionary keyed by account number, and a deque used as a FIFO queue
- E. A sorted list searched linearly, and a stack for the waiting customers

**Answer: D** (4-option form: C). A dictionary keyed by account number, and a deque used as a FIFO queue

**Explanation.** Dictionary lookup is O(1) on average (SRC-206). A deque supports appends and pops at either end in about O(1), which makes an efficient FIFO queue (SRC-213).

**Why the other options are wrong:**
- A: A linked list needs O(n) search, and a heap ordered by account number ignores arrival order.
- B: A dictionary does not keep a waiting order that is cheap to serve from the front.
- C: A set holds no customer details, and insert(0, x) on a list is O(n) (SRC-206).
- E: Linear search is O(n), and a stack serves the most recent arrival first (LIFO).

**Sources:** SRC-206, SRC-213. **Revisit:** m01_learning_notes.md Lesson 2.9.

### 31. IT-11060 · S1.A.2.03 · scenario · D4 / L4 · CHALLENGING

**Question.** Many modules already set loan.rate = value directly. A new rule requires rates between 0 and 36 percent. The team wants to enforce it without editing every caller. Which change best achieves this?

- A. Add a get_rate() and set_rate() pair and ask callers to switch to them
- B. Make rate a class attribute so that one value is shared by all loans
- C. Rename the attribute to __rate so that callers can no longer set it
- D. Turn rate into a @property with a setter that validates the value
- E. Add a comment above the attribute stating the allowed range of rates

**Answer: D** (4-option form: A). Turn rate into a @property with a setter that validates the value

**Explanation.** A property gives managed attribute access: callers keep writing loan.rate = value, but the assignment now runs the setter, which can validate (SRC-210). Name mangling (SRC-046) would break existing callers instead of validating them.

**Why the other options are wrong:**
- A: New methods would work only after every caller is edited, which the team wants to avoid.
- B: A shared class attribute changes the meaning of the data and adds no validation.
- C: Mangling would make existing loan.rate assignments create a separate attribute or fail, without validating anything.
- E: A comment does not enforce anything.

**Sources:** SRC-210, SRC-046. **Revisit:** m01_learning_notes.md Lesson 2.3.

### 32. IT-11061 · S1.A.2.07 · scenario · D4 / L4 · CHALLENGING

**Question.** Customers receive alerts by SMS, e-mail or app push, may switch channel at any time, and some want two channels. Designer X proposes SMSCustomer(Customer), EmailCustomer(Customer) and so on. Designer Y proposes that Customer holds a list of notifier objects, each with send(). Which assessment is best?

- A. Y is better: channels are things a customer has and changes at run time, so composition fits
- B. Neither works: Python cannot store objects of different classes in one list
- C. X is better: inheritance is always preferred because it reuses the most code from the base class
- D. X is better: switching channel by changing an object's class is simple and safe
- E. Both are equivalent: the choice between them has no effect on flexibility

**Answer: A** (4-option form: D). Y is better: channels are things a customer has and changes at run time, so composition fits

**Explanation.** Composition models has-a and lets parts be swapped at run time; notifiers sharing a send() interface also give polymorphism through duck typing (SRC-204). Inheritance would need a class change to switch channel and multiple inheritance for two channels (Lesson 2.7).

**Why the other options are wrong:**
- B: Python lists can hold objects of any type.
- C: Inheritance is not always preferred; it couples classes tightly and suits stable is-a hierarchies.
- D: Changing an object's class at run time is awkward and fragile; composition simply swaps the part.
- E: The designs differ in coupling and run-time flexibility.

**Sources:** SRC-204. **Revisit:** m01_learning_notes.md Lesson 2.7.

### 33. IT-11062 · S1.A.2.19 · scenario · D4 / L4 · CHALLENGING

**Question.** A list of the day's transactions is already sorted by time. An analyst sorts it by amount and needs transactions with equal amounts to stay in time order. Using Python, what is the right approach?

- A. Use selection sort, since it makes the fewest swaps and so preserves order
- B. Use quick sort, since its partitioning keeps equal items in order
- C. Sort by amount, then sort again by time to restore the original ties
- D. Shuffle the list first so that ties are broken fairly before sorting
- E. Call sorted() with key=amount, since Python's sort is guaranteed stable

**Answer: E** (4-option form: C). Call sorted() with key=amount, since Python's sort is guaranteed stable

**Explanation.** Python's sorts are guaranteed stable: records with equal keys keep their original order (SRC-212). Since the input is already in time order, one sort by amount keeps equal amounts in time order.

**Why the other options are wrong:**
- A: Selection sort is usually not stable; few swaps do not guarantee order of equal items.
- B: Quick sort is usually not stable.
- C: Sorting by time afterwards would destroy the amount order.
- D: Shuffling destroys the time order the analyst wants to keep.

**Sources:** SRC-212. **Revisit:** m01_learning_notes.md Lesson 2.19.
