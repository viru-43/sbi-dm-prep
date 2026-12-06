# Module M05: Relational Databases, SQL, NoSQL and Vector Databases (learning notes)

**Course:** SBI Deputy Manager (Data Scientist) personal study course, Professional Knowledge paper
**Module:** M05. Position 5 of 21 in the canonical order and **fourth** in the recommended study sequence, after M09, M11 and M12 (see `course_structure.md` §5.2). It comes before M10 because vector databases (S1.B.3) are a prerequisite for RAG (S2.B.2).
**Official scope:** Section i, subsection S1.B: bullets S1.B.2 and S1.B.3 (28 microtopics)
**Version:** m05 v1 (draft), 5 December 2026. Fast-moving facts are dated "as of 2026-12-05".
**Status:** DRAFT_FOR_REVIEW. The academic package v1.1.1 governs content; the study-first policy (`policy/revision_rules_effective.json`) governs how you use it. The official SBI syllabus (SRC-001) is the final authority.

---

## How to use these notes

1. **No prerequisites.** This module starts from zero. You do not need any earlier module, and no Section i knowledge is assumed. (S1.B.2 has no prerequisite in the package graph; S1.B.3 depends on S1.B.2, which is Unit 1 here.)
2. **Study one lesson at a time.** Each lesson is one microtopic and carries its ID, for example `S1.B.2.04`.
3. **Finish the unit.** Each unit ends with a comparison table, misconceptions, banking applications and a revision summary.
4. **Then practise.** Open `m05_practice_questions.json` and take the set for that unit. Check answers in `m05_answer_key.md` only after you finish.
5. **Log every miss** with an error tag (`CONCEPT_GAP`, `CONFUSION_BETWEEN_SIMILAR_TERMS`, `MISREAD_QUESTION`, `CALCULATION_SLIP`, `TIME_PRESSURE_GUESS`, `OVERTHINKING_CHANGED_CORRECT`, `OUT_OF_SYLLABUS_UNKNOWN`).

**References to other modules.** Mentions of M09 (embeddings, Bridge 0.8) are reminders of what you have already studied. A mention of a later module (for example "RAG in M10") is a forward pointer for context only; nothing here requires it.

### Label legend

Labels are the same as in M09: `[FACT · SRC-xxx]` (stated in an inspected source), `[EXPLANATION]` (the author's teaching explanation), `[ILLUSTRATIVE]` (invented example), `[DERIVED]` (worked out from sourced facts), `[VERSIONED as of 2026-12-05]` (fast-moving product fact), `[DESIGN]` (a course choice), `[HYPOTHESIS]` (untested inference about the exam), `[FLAG]` (not fully supported; treat with caution). Badges: `EXPLICIT`, `IMPLIED`, `SUPPORTING`, `OPTIONAL · MANAGER SYLLABUS`; P4 topics beyond the syllabus are in "Optional · Beyond syllabus" boxes.

**Vendor neutrality.** SQL examples follow the SQL standard as documented by PostgreSQL. Where a database product behaves differently (Oracle, SQL Server, PostgreSQL), the notes name the product. Product lists for NoSQL and vector databases are examples, not endorsements.

### Exam facts that frame this module

- `[FACT · SRC-001]` Section i (Data Science and Machine Learning Foundations) has 15 questions and 25 marks. There is no negative marking and no calculator.
- `[FACT · research_findings.md §3]` Database questions are common in the analysed NIELIT and ISRO computer-science papers (pattern evidence only; their answer keys are not used here). Every question in this module is original.
- `[DESIGN]` SBI publishes no topic weightage. Nothing here claims how many questions a topic will get.

---

## Module map

| Unit | Official bullet (verbatim, SRC-001) | Lessons (microtopic IDs, in teaching order) | Est. minutes (package) |
|---|---|---|---|
| 1 | S1.B.2 "Relational databases, ACID properties, keys, indexes, normalization and joins" | .01, .10, .04, .05, .09, .07, .08, .02, .03, .06, (.11 optional) | 146 |
| 2 | S1.B.3 "SQL basics; NoSQL and vector-database concepts" | .01, .06, .02, .04, .03, .05, .07, .08, (.09 optional), .10, .11, .12, .13, .14, .15, .16, .17 | 276 |
| | **Total** | **28 microtopics**: 26 core or supporting, 2 optional (S1.B.2.11 beyond syllabus; S1.B.3.09 Manager syllabus) | **422** |

`[DESIGN]` Why this order. Unit 1 builds the relational model first, then how a design is drawn (ER, supporting) and constrained (keys, integrity). Joins come next because normalization splits tables that joins put back together. Transactions (ACID, isolation) and indexes, which are about how the engine runs queries, close the unit. In Unit 2, SQL command categories and DELETE/TRUNCATE/DROP come first, then queries from simple to advanced, then NoSQL, and finally vector databases, which link to M09's embeddings and lead into M10 (RAG). IDs are unchanged.

`[DESIGN]` Suggested pacing (≈7 hours): Unit 1 in two sittings, Unit 2 in three (SQL; NoSQL; vector databases).

---
## Unit 1. Relational databases, ACID properties, keys, indexes, normalization and joins (S1.B.2)

Official bullet S1.B.2 (verbatim, SRC-001): "Relational databases, ACID properties, keys, indexes, normalization and joins"

### Unit learning objectives

- Use relational vocabulary correctly (relation, tuple, attribute, domain, degree, cardinality).
- Identify keys and integrity constraints in a schema, and predict what a foreign-key action does.
- Predict the number of rows a join returns.
- Test a design for 1NF, 2NF, 3NF and BCNF using functional dependencies, and decide when to denormalize.
- Explain ACID, transaction commands, concurrency anomalies and isolation levels.
- Choose an index type and explain its read/write trade-off.

### The big picture

`[EXPLANATION]` A relational database stores data in tables that are linked by keys. Design work (model, keys, constraints, normalization) keeps the data correct; the engine's work (transactions, isolation, indexes) keeps it correct and fast when many users act at once. A bank's core banking system is the classic example: customers, accounts and transactions in related tables, with every transfer protected by a transaction.

---

### Lesson 1.1 · S1.B.2.01 · Relational model: relation, tuple, attribute, domain, schema, degree, cardinality · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Define the core terms and map them to table, row and column.

**Concept**

| Formal term | Everyday term | Meaning |
|---|---|---|
| Relation | Table | A set of tuples with the same attributes |
| Tuple | Row | One record |
| Attribute | Column | A named property |
| Domain | Data type plus allowed values | `[FACT · SRC-169]` "The set of allowed values for each attribute is called the domain of the attribute" |
| Schema | Table definition | The structure: relation name and attributes. `[FACT · SRC-169]` The database schema "is the logical structure of the database"; an instance "is a snapshot of the data in the database at a given instant in time" |
| Degree | Number of columns | `[EXPLANATION]` Count of attributes |
| Cardinality | Number of rows | `[EXPLANATION]` Count of tuples (not to be confused with ER "mapping cardinality", Lesson 1.2) |

`[FACT · SRC-169]` Attribute values are "(normally) required to be atomic; that is, indivisible", and "the special value null is a member of every domain", signifying an unknown value. `[FACT · SRC-169]` Relations are sets, so their rows are unordered and duplicates are removed in the formal model. `[EXPLANATION]` SQL tables can contain duplicate rows unless a key prevents it, and their row order is not guaranteed unless you sort.

**Worked example** `[ILLUSTRATIVE]` `ACCOUNT(acc_no, cust_id, branch, balance)` with 1,000 rows has degree 4 and cardinality 1,000.

**Exam takeaways**
- Degree = columns; cardinality = rows; domain = allowed values of an attribute.
- Schema = structure; instance = data at a moment.

---

### Lesson 1.2 · S1.B.2.10 · ER diagrams: entities, attributes, relationships, cardinality (ER named explicitly only in Manager syllabus) · `SUPPORTING` · P3 · max L2

**Learning objectives**
- Read a basic ER diagram and convert a many-to-many relationship to tables.

**Concept** `[FACT · SRC-170]` "An entity is an object that exists and is distinguishable from other objects"; an entity set is "a set of entities of the same type that share the same properties"; "a relationship is an association among several entities". In ER diagrams "rectangles represent entity sets" and "diamonds represent relationship sets". Mapping cardinalities "express the number of entities to which another entity can be associated via a relationship set": one-to-one, one-to-many, many-to-one, many-to-many. A **weak entity set** "is one whose existence is dependent on another entity, called its identifying entity".

`[FACT · SRC-170]` When an ER design is converted to tables, "a many-to-many relationship set is represented as a schema with attributes for the primary keys" of the participating entity sets (plus any attributes of the relationship). `[ILLUSTRATIVE]` Customers and accounts are many-to-many (joint accounts), so a table `HOLDS(cust_id, acc_no)` links them.

`[DESIGN]` ER is named explicitly only in the Manager syllabus; it is taught here as supporting knowledge because DM keys and normalization questions often start from an entity description. At most a recognition-level question.

**Exam takeaways**
- Rectangle = entity set; diamond = relationship set; many-to-many becomes its own table.

---

### Lesson 1.3 · S1.B.2.04 · Keys: super key, candidate key, primary key, alternate key, foreign key, composite key, surrogate key · `EXPLICIT` · P1 · max L3

**Learning objectives**
- Distinguish the key types and identify them in a schema.

**Concept**

| Key | Definition |
|---|---|
| Super key | `[FACT · SRC-169]` A set of attributes whose values "are sufficient to identify a unique tuple" |
| Candidate key | `[FACT · SRC-169]` A super key that is minimal (no attribute can be removed) |
| Primary key | `[FACT · SRC-169]` "One of the candidate keys is selected to be the primary key". `[FACT · SRC-162]` In SQL its values must be "both unique and not null", and "a table can have at most one primary key" |
| Alternate key | `[EXPLANATION]` A candidate key not chosen as primary key (often enforced with UNIQUE) |
| Composite key | `[EXPLANATION]` A key made of two or more attributes, for example `(cust_id, acc_no)` in `HOLDS` |
| Foreign key | `[FACT · SRC-162]` Values in a column "must match the values appearing in some row of another table", maintaining referential integrity |
| Surrogate key | `[EXPLANATION]` A system-generated identifier with no business meaning (an auto-increment number), used instead of a natural key such as PAN |

**Worked example (L3)** `[ILLUSTRATIVE]` `CUSTOMER(cust_id, pan, mobile, name)`. Each of `cust_id`, `pan` and `mobile` uniquely identifies a customer. Then {cust_id}, {pan}, {mobile} are candidate keys; {cust_id, name} is a super key but not a candidate key (not minimal). If `cust_id` is chosen as primary key, `pan` and `mobile` are alternate keys.

**Common mistakes**
- Calling every super key a candidate key (minimality is required).
- Thinking a table can have several primary keys (one primary key, possibly composite).

**Exam takeaways**
- Super key ⊇ candidate key (minimal) → one chosen as primary key; the rest are alternate keys.
- Foreign keys link tables; surrogate keys are artificial identifiers.

---

### Lesson 1.4 · S1.B.2.05 · Integrity constraints: entity integrity, referential integrity, ON DELETE CASCADE/SET NULL, NOT NULL, UNIQUE, CHECK · `IMPLIED` · P2 · max L3

**Learning objectives**
- Name each constraint and predict what a foreign-key delete action does.

**Concept** `[FACT · SRC-162]` (PostgreSQL documentation, following the SQL standard)
- **CHECK**: the value "must satisfy a Boolean (truth-value) expression"; note it is satisfied if the expression is true *or null*.
- **NOT NULL**: the column "must not assume the null value".
- **UNIQUE**: values are unique among all rows; "by default, two null values are not considered equal", so several rows may hold NULL in a UNIQUE column.
- **PRIMARY KEY**: unique and not null. `[EXPLANATION]` This is **entity integrity**: every row must be identifiable, so no part of the primary key may be NULL.
- **FOREIGN KEY**: **referential integrity**; no child row may point to a parent that does not exist.

**ON DELETE actions** `[FACT · SRC-162]`

| Action | When the parent row is deleted |
|---|---|
| CASCADE | Rows referencing it "should be automatically deleted as well" |
| SET NULL / SET DEFAULT | Referencing columns are set to null / their default |
| RESTRICT | "It prevents deletion of a referenced row" |
| NO ACTION (default) | Deletion fails with an error if references remain (the check can be deferred to the end of the transaction) |

**Worked example (L3)** `[ILLUSTRATIVE]` `TXN.acc_no REFERENCES ACCOUNT ON DELETE CASCADE`. Deleting account A-101 also deletes all its transactions. For a bank that must keep transaction history, RESTRICT (or never deleting accounts, only closing them) is the safer design.

**Exam takeaways**
- Entity integrity = primary key not null; referential integrity = foreign keys point to existing rows.
- CASCADE deletes children; SET NULL nulls them; RESTRICT/NO ACTION block the delete.

---

### Lesson 1.5 · S1.B.2.09 · Joins: inner, left/right/full outer, cross, self, natural; result-cardinality reasoning · `EXPLICIT` · P1 · max L3

**Learning objectives**
- Choose the join type for a requirement and predict the number of result rows.

> **Box: the minimum SELECT you need here.** `SELECT columns FROM table1 JOIN table2 ON condition` returns combined rows that satisfy the condition. Unit 2 teaches SELECT fully.

**Join types** `[FACT · SRC-054]` (PostgreSQL tutorial) In a left outer join "the table mentioned on the left of the join operator will have each of its rows in the output at least once", and when a left row has no match, "empty (null) values are substituted for the right-table columns". A table joined against itself is a **self join**. `[EXPLANATION]` An **inner join** returns only pairs of rows that satisfy the condition; **right** and **full outer** joins keep all rows of the right table, or of both tables, in the same way.
- **Cross join**: every row of A with every row of B (m × n rows).
- **Self join**: a table joined to itself under two aliases (for example employees and their managers in one table; SRC-054).
- **Natural join**: an inner join on all columns with the same name. Risky: adding a same-named column later silently changes the result.

**Result cardinality** `[DERIVED]` Table A has m rows and table B has n rows.

| Join | Rows returned |
|---|---|
| Cross | exactly m × n |
| Inner | from 0 up to m × n (one row per matching pair) |
| Left outer | at least m (unmatched A rows appear once with nulls) |
| Full outer | at least max(m, n), at most m × n (+ unmatched rows) |

**Worked example (L3)** `[ILLUSTRATIVE]` `CUSTOMER` has 4 rows (C1–C4). `ACCOUNT` has 5 rows: C1 has 2 accounts, C2 has 3, C3 and C4 have none, and no account lacks a customer.
- Inner join on cust_id: 2 + 3 = **5 rows**.
- Left join CUSTOMER → ACCOUNT: 5 matched + 2 unmatched customers = **7 rows**.
- Cross join: 4 × 5 = **20 rows**.

**Common mistakes**
- Forgetting that one-to-many joins multiply rows (a customer with 3 accounts appears 3 times).
- Putting a filter on the right table in WHERE after a LEFT JOIN, which turns it back into an inner join (unmatched rows have NULL and fail the filter).

**Exam takeaways**
- Inner = matches only; left = all left rows; full = all rows of both; cross = m × n.

---

### Lesson 1.6 · S1.B.2.07 · Normalization: functional dependencies, closure, 1NF, 2NF, 3NF, BCNF; update/insert/delete anomalies · `EXPLICIT` · P1 · max L3

**Learning objectives**
- Use functional dependencies and attribute closure to find keys.
- Identify the highest normal form of a simple relation and the anomaly it causes.

**Why normalize** `[FACT · SRC-166]` Microsoft's description: normalization organizes data "according to rules designed both to protect the data and to make the database more flexible by eliminating redundancy and inconsistent dependency"; "redundant data wastes disk space and creates maintenance problems". `[EXPLANATION]` Redundancy causes three **anomalies**:
- **Update anomaly**: the same fact stored in many rows must be changed everywhere, or the data becomes inconsistent.
- **Insert anomaly**: you cannot record one fact without another (`[FACT · SRC-168]` the Silberschatz slides' example: a new teacher able to teach a course requires inserting extra tuples).
- **Delete anomaly**: deleting one fact removes another (deleting the last loan of a branch also deletes the branch's address).

**Functional dependencies (FDs)** `[FACT · SRC-167]` An FD α → β holds if whenever two tuples agree on α, they also agree on β. K is a superkey if K → R (it determines all attributes); a candidate key is a minimal such K. The **closure** α⁺ is "the set of attributes that are functionally determined by α"; "to test if α is a superkey, we compute α⁺, and check if α⁺ contains all attributes of R."

**Normal forms**

| Form | Rule |
|---|---|
| 1NF | `[FACT · SRC-167]` "the domains of all attributes of R are atomic" (no repeating groups or lists in a cell; `[FACT · SRC-166]` "eliminate repeating groups in individual tables") |
| 2NF | `[EXPLANATION]` 1NF, and no non-key attribute depends on only *part* of a composite candidate key (no partial dependency). `[FACT · SRC-166]` "Records shouldn't depend on anything other than a table's primary key (a compound key, if necessary)" |
| 3NF | `[FACT · SRC-167]` For every nontrivial FD α → β: α is a superkey, or each attribute in β − α is part of some candidate key. `[EXPLANATION]` In practice: no transitive dependency of a non-key attribute on the key |
| BCNF | `[FACT · SRC-167]` For every nontrivial FD α → β, α is a superkey. Stricter than 3NF; and "it is not always possible to get a BCNF decomposition that is dependency preserving" |

`[FLAG]` Microsoft's page (SRC-166) calls BCNF "fourth normal form". That is not the standard usage: BCNF lies between 3NF and 4NF. Use the Silberschatz definition above.

**Worked example (L3)** `[ILLUSTRATIVE]` `LOAN(loan_no, cust_id, amount, branch, branch_city)` with FDs loan_no → amount, branch; branch → branch_city; key (loan_no, cust_id) (a loan can have several customers).
1. Closure: {loan_no, cust_id}⁺ = all attributes, so it is a key. `[DERIVED]`
2. loan_no → amount depends on part of the key: **partial dependency**, so not 2NF.
3. Remove the partial dependency: `BORROWER(loan_no, cust_id)` and `LOAN(loan_no, amount, branch, branch_city)`. Now `LOAN` is in 2NF.
4. In `LOAN`, loan_no → branch and branch → branch_city: branch_city depends on the key only through branch (**transitive dependency**), so not 3NF. Split off `BRANCH(branch, branch_city)` and keep `LOAN(loan_no, amount, branch)`.
5. Result: `BORROWER`, `LOAN`, `BRANCH`. In each, every determinant is a key, so all three are in BCNF. `[DERIVED]`

**Common mistakes**
- Saying 2NF is about transitive dependencies (that is 3NF).
- Testing 2NF on a table with a single-attribute key: it is automatically in 2NF if in 1NF.

**Exam takeaways**
- 1NF atomic; 2NF no partial dependency; 3NF no transitive dependency; BCNF every determinant is a superkey.
- Closure finds keys; anomalies are the reason to normalize.

---

### Lesson 1.7 · S1.B.2.08 · Denormalization and when to use it (reporting/analytics) · `IMPLIED` · P2 · max L4

**Learning objectives**
- Decide when deliberately storing redundant data is justified, and what it costs.

**Concept** `[EXPLANATION]` Denormalization means intentionally adding redundancy (pre-joined tables, stored totals, copies of attributes) to make reads faster or simpler. `[FACT · SRC-168]` The Silberschatz slides note the cost of denormalized relations: "extra space and extra execution time for updates", plus the risk that redundant copies become inconsistent unless the application or database keeps them in step. `[FACT · SRC-166]` The opposite cost also exists: "many small tables may degrade performance".

**When it fits** `[EXPLANATION]`

| Workload | Typical design |
|---|---|
| OLTP (core banking: many small reads and writes) | Normalized (3NF/BCNF) for correctness |
| Reporting and analytics (few writers, heavy reads, large scans) | Denormalized: star schemas, summary tables, materialised views |

**Worked example (L4)** `[ILLUSTRATIVE]` A daily MIS dashboard joins 8 tables over 50 million transactions and takes 20 minutes. Building a nightly summary table `DAILY_BRANCH_SUMMARY(branch, date, txn_count, total_amount)` makes the dashboard instant. The trade-off: figures are as of last night, and the load job must be monitored. The source OLTP tables stay normalized.

**Exam takeaways**
- Denormalize for read-heavy analytics; keep OLTP normalized.
- Costs: storage, slower or more complex updates, risk of inconsistency.

---

### Lesson 1.8 · S1.B.2.02 · ACID properties: atomicity, consistency, isolation, durability · `EXPLICIT` · P1 · max L2 · banking context

**Learning objectives**
- Define each ACID property with a banking example.

**Concept** `[FACT · SRC-053]` (PostgreSQL tutorial) A transaction "bundles multiple steps into a single, all-or-nothing operation". "The intermediate states between the steps are not visible to other concurrent transactions", and if an error prevents completion, none of the steps affect the database. Once a transaction is completed and acknowledged, it has been "permanently recorded and won't be lost even if a crash ensues shortly thereafter".

| Property | Meaning `[EXPLANATION]` | Banking example `[ILLUSTRATIVE]` |
|---|---|---|
| Atomicity | All steps happen or none do | Debit and credit of a transfer both happen, or neither |
| Consistency | A transaction moves the database from one valid state to another (constraints hold) | Balance never violates `CHECK (balance >= 0)` for a savings account |
| Isolation | Concurrent transactions do not see each other's partial work | Two ATM withdrawals on the same account do not both read the old balance |
| Durability | Once committed, changes survive crashes | After "transfer successful", a power cut does not undo it |

`[FACT · SRC-181]` AWS's comparison describes ACID databases as prioritising consistency over availability and as "the ideal option for enterprise applications that require data consistency", naming banking among them.

**Exam takeaways**
- A = all-or-nothing; C = rules preserved; I = no interference; D = permanent after commit.

---

### Lesson 1.9 · S1.B.2.03 · Transactions: COMMIT, ROLLBACK, SAVEPOINT; concurrency anomalies (dirty read, non-repeatable read, phantom); isolation levels · `IMPLIED` · P2 · max L2

**Learning objectives**
- Use transaction-control commands and match anomalies to isolation levels.

**Commands** `[FACT · SRC-053]` `BEGIN` starts a transaction, `COMMIT` makes its changes permanent, `ROLLBACK` cancels them; `SAVEPOINT` marks a point you can roll back to with `ROLLBACK TO`: changes after the savepoint are discarded, "but changes earlier than the savepoint are kept".

**Anomalies** `[FACT · SRC-161]` (PostgreSQL documentation, SQL standard terms)
- **Dirty read**: "A transaction reads data written by a concurrent uncommitted transaction."
- **Nonrepeatable read**: a transaction re-reads data and finds it modified by another transaction that committed since the first read.
- **Phantom read**: a transaction re-runs a query with a search condition and finds a different *set of rows* because another transaction committed.
- **Serialization anomaly**: the result of committing a group of transactions is inconsistent with every possible one-at-a-time order.

**Isolation levels (SQL standard)** `[FACT · SRC-161]`

| Level | Dirty read | Nonrepeatable read | Phantom read |
|---|---|---|---|
| Read uncommitted | Possible (standard) | Possible | Possible |
| Read committed | Not possible | Possible | Possible |
| Repeatable read | Not possible | Not possible | Possible (standard) |
| Serializable | Not possible | Not possible | Not possible |

`[FACT · SRC-161]` `[VERSIONED as of 2026-12-05]` PostgreSQL implements only three distinct levels (its Read Uncommitted behaves like Read Committed), its Repeatable Read also prevents phantoms, and its default is Read Committed. `[EXPLANATION]` Higher isolation means fewer anomalies but more blocking or retries.

**Exam takeaways**
- Dirty read is blocked from Read Committed upward; nonrepeatable from Repeatable Read; phantoms only by Serializable (standard).
- SAVEPOINT allows a partial rollback.

---

### Lesson 1.10 · S1.B.2.06 · Indexes: B-tree/B+ tree, hash index, clustered vs non-clustered, composite index, read/write trade-offs · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Choose an index type for a query pattern and explain the costs.

**Concept** `[FACT · SRC-165]` (Microsoft SQL Server documentation) "An index is an on-disk structure associated with a table or view that speeds retrieval of rows"; its keys are stored in a B-tree (SQL Server rowstore indexes implement a B+ tree).

| Index | Strength | Source |
|---|---|---|
| B-tree / B+ tree | Equality *and* range queries (`<`, `<=`, `=`, `>=`, `>`, BETWEEN, IN, IS NULL, prefix LIKE `'foo%'`) | `[FACT · SRC-163]` PostgreSQL; B-tree is the default index type |
| Hash | Only simple equality (`=`) | `[FACT · SRC-163]` "such indexes can only handle simple equality comparisons" |
| Clustered | The table's rows are stored in key order; "only one clustered index per table" | `[FACT · SRC-165]` SQL Server |
| Non-clustered | A separate structure of key values with pointers to the rows; many per table | `[FACT · SRC-165]` |
| Composite (multicolumn) | Most efficient when the query constrains the leading (leftmost) columns | `[FACT · SRC-164]` PostgreSQL; "should be used sparingly" |

**Trade-offs** `[FACT · SRC-165]` Indexes are maintained automatically whenever the table data is modified. `[EXPLANATION]` So each extra index speeds some reads but slows INSERT, UPDATE and DELETE and uses storage. Index columns used in frequent WHERE, JOIN and ORDER BY clauses with good selectivity; avoid indexing low-cardinality columns such as gender alone, or tables that are written far more than read.

**Worked example (L4)** `[ILLUSTRATIVE]` Query: `SELECT ... FROM TXN WHERE acc_no = ? AND txn_date BETWEEN ? AND ?` (100 million rows).
- A composite B-tree on `(acc_no, txn_date)` serves both the equality and the range. `[DERIVED]` from SRC-163 and SRC-164.
- A hash index on `txn_date` would not help the range condition.
- An index on `(txn_date, acc_no)` is less efficient because the leading column is the range column.
- Pattern `LIKE '%sharma'` cannot use a normal B-tree (pattern not anchored at the start).

**Exam takeaways**
- B-tree = equality + range + prefix; hash = equality only.
- One clustered index per table; composite indexes follow the leftmost-prefix rule.
- Indexes trade write speed and storage for read speed.

---

> **Optional · Beyond syllabus · S1.B.2.11 · Relational algebra and tuple relational calculus** · P4 · recognition only
>
> This topic is classified ENRICHMENT in the package: beyond the DM syllabus, no DM practice questions, excluded from the readiness score.
>
> `[EXPLANATION]` Relational algebra is the formal language behind SQL: selection σ (filter rows, like WHERE), projection π (choose columns, like SELECT list; `[FACT · SRC-169]` duplicate rows are removed because relations are sets), join ⋈, union ∪, difference −, Cartesian product ×. Tuple relational calculus describes *what* to retrieve with logical formulas rather than *how*.

---

### Unit 1 comparisons

| Pair | Difference |
|---|---|
| Degree vs cardinality | Number of columns vs number of rows |
| Super key vs candidate key | Unique vs unique and minimal (SRC-169) |
| Primary vs alternate key | Chosen candidate key vs the other candidate keys |
| CASCADE vs RESTRICT | Delete children too vs block the delete (SRC-162) |
| Inner vs left join | Matches only vs all left rows plus matches |
| 2NF vs 3NF vs BCNF | No partial dependency vs no transitive dependency vs every determinant a superkey (SRC-167) |
| Normalize vs denormalize | OLTP correctness vs analytics read speed |
| Dirty vs nonrepeatable vs phantom read | Uncommitted data vs changed row vs changed set of rows (SRC-161) |
| B-tree vs hash index | Range + equality vs equality only (SRC-163) |
| Clustered vs non-clustered | Rows stored in key order (one) vs separate structure with pointers (many) (SRC-165) |

### Unit 1 misconceptions checklist

- [ ] Cardinality means number of columns. (Rows.)
- [ ] A table can have several primary keys. (One, possibly composite.)
- [ ] UNIQUE forbids multiple NULLs. (Not by default.)
- [ ] A LEFT JOIN never returns more rows than the left table. (One-to-many matches multiply rows.)
- [ ] 2NF removes transitive dependencies. (3NF does.)
- [ ] Read Committed prevents nonrepeatable reads. (No.)
- [ ] A hash index helps BETWEEN queries. (No.)
- [ ] More indexes are always better. (They slow writes.)

### Banking applications `[ILLUSTRATIVE]`

- **Fund transfer:** one transaction with debit and credit; atomicity and durability guarantee no half-transfer.
- **Customer master:** surrogate `cust_id` as primary key; PAN as an alternate key with UNIQUE.
- **Transaction history:** foreign key to ACCOUNT with RESTRICT, never CASCADE.
- **Statements:** composite index on (account, date) for date-range queries.
- **MIS reporting:** denormalized summary tables loaded nightly.

### Unit 1 revision summary

- Relational vocabulary; keys and constraints; ON DELETE actions.
- Joins and how many rows they return.
- FDs, closure, 1NF–BCNF, anomalies; denormalize for analytics.
- ACID; COMMIT, ROLLBACK, SAVEPOINT; anomalies vs isolation levels.
- Index types and their trade-offs.

---
## Unit 2. SQL basics; NoSQL and vector-database concepts (S1.B.3)

Official bullet S1.B.3 (verbatim, SRC-001): "SQL basics; NoSQL and vector-database concepts"

### Unit learning objectives

- Classify SQL statements and choose between DELETE, TRUNCATE and DROP.
- Write and read SELECT queries with filtering, sorting, grouping, NULL handling, subqueries, views and window functions.
- Compare NoSQL data models and apply CAP and BASE when choosing between SQL and NoSQL.
- Explain how a vector database stores and searches embeddings, which distance metric fits, and how approximate indexes, metadata filters and hybrid search work.

### The big picture

`[EXPLANATION]` SQL is how you ask a relational database for data. NoSQL databases trade some relational guarantees for flexible schemas and horizontal scale. Vector databases are a newer family built for one job: finding the stored items whose embeddings are closest to a query embedding, which is the retrieval step of RAG (M10).

---

### Lesson 2.1 · S1.B.3.01 · SQL command categories: DDL (CREATE, ALTER, DROP, TRUNCATE), DML (SELECT, INSERT, UPDATE, DELETE), DCL (GRANT, REVOKE), TCL (COMMIT, ROLLBACK, SAVEPOINT) · `EXPLICIT` · P1 · max L3

**Learning objectives**
- Place a statement in its category and know what that implies.

**Concept**

| Category | Purpose | Statements |
|---|---|---|
| DDL (data definition) | Define or change structure | CREATE, ALTER, DROP, TRUNCATE, RENAME |
| DML (data manipulation) | Read or change rows | SELECT, INSERT, UPDATE, DELETE, MERGE |
| DCL (data control) | Grant or remove privileges | GRANT, REVOKE |
| TCL (transaction control) | Manage transactions | COMMIT, ROLLBACK, SAVEPOINT, SET TRANSACTION |

`[FACT · SRC-179]` Oracle's reference lists CREATE, ALTER, DROP, TRUNCATE and RENAME as DDL; SELECT, INSERT, UPDATE, DELETE and MERGE as DML; and COMMIT, ROLLBACK, SAVEPOINT and SET TRANSACTION as transaction control. Oracle places GRANT and REVOKE under DDL; the DCL label used in most textbooks and in the package groups them separately. `[FACT · SRC-179]` In Oracle "the database implicitly commits the current transaction before and after every DDL statement", while DML statements "do not implicitly commit". `[VERSIONED as of 2026-12-05]` `[EXPLANATION]` PostgreSQL, by contrast, can roll back most DDL inside a transaction. Know the four-way grouping for the exam and remember that products differ.

**Exam takeaways**
- DDL = structure (TRUNCATE is DDL); DML = rows; DCL = privileges; TCL = transactions.

---

### Lesson 2.2 · S1.B.3.06 · DELETE vs TRUNCATE vs DROP · `IMPLIED` · P2 · max L4

**Learning objectives**
- Choose the right command and predict its side effects.

| | DELETE | TRUNCATE | DROP TABLE |
|---|---|---|---|
| Category | DML | DDL (SRC-179) | DDL |
| Removes | Rows matching WHERE (or all rows) | All rows | The table itself: structure, data, indexes |
| WHERE clause | Yes | No | No |
| Speed on big tables | Row by row | `[FACT · SRC-171]` "same effect as an unqualified DELETE ... but since it does not actually scan the tables it is faster", and "reclaims disk space immediately" | Fast |
| Row-level ON DELETE triggers | Fire | `[FACT · SRC-171]` Do not fire (ON TRUNCATE triggers do) | n/a |
| Rollback | Yes, inside a transaction | `[FACT · SRC-171]` PostgreSQL: "transaction-safe" (rolled back if the transaction does not commit). `[FACT · SRC-179]` Oracle: DDL commits implicitly, so it cannot be rolled back | Product-dependent, as for TRUNCATE |
| Referenced by foreign keys | Allowed if constraints permit | `[FACT · SRC-171]` Not allowed unless the referencing tables are truncated too (or CASCADE) | Blocked unless CASCADE |

**Worked example (L4)** `[ILLUSTRATIVE]` A staging table `STG_TXN` with 80 million rows must be emptied every night before reloading; nothing references it. TRUNCATE is right: fast, frees space, no row triggers needed. To remove only last month's rows from `TXN`, DELETE with WHERE is the only choice. DROP would remove the table definition, breaking the load job.

**Exam takeaways**
- DELETE = selective, DML, logged row by row; TRUNCATE = all rows, DDL, fast; DROP = removes the table.
- Whether TRUNCATE can be rolled back depends on the product.

---

### Lesson 2.3 · S1.B.3.02 · SELECT with WHERE, ORDER BY, DISTINCT, LIMIT/TOP, BETWEEN, LIKE, IN · `IMPLIED` · P2 · max L3

**Learning objectives**
- Read and write basic SELECT queries and predict their output.

**Concept** `[EXPLANATION]` Logical order of evaluation: FROM → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT.
- `WHERE amount BETWEEN 1000 AND 5000` is inclusive of both ends.
- `WHERE branch IN ('Pune', 'Nagpur')` is shorthand for several ORs.
- `DISTINCT` removes duplicate result rows.
- **LIKE** `[FACT · SRC-178]` "An underscore (_) ... matches any single character; a percent sign (%) matches any sequence of zero or more characters." `'abc' LIKE '_b_'` is true; LIKE always matches the entire string. ILIKE (case-insensitive) is a PostgreSQL extension.
- **LIMIT** `[FACT · SRC-177]` returns no more than the given number of rows; "when using LIMIT, it is important to use an ORDER BY clause that constrains the result rows into a unique order. Otherwise you will get an unpredictable subset." `[EXPLANATION]` SQL Server uses `TOP n`; the standard form is `FETCH FIRST n ROWS ONLY`.

**Worked example (L3)** `[ILLUSTRATIVE]` "Top 3 highest-value transactions in Pune in March":
```sql
SELECT txn_id, amount FROM txn
WHERE branch = 'Pune' AND txn_date BETWEEN '2026-03-01' AND '2026-03-31'
ORDER BY amount DESC
LIMIT 3;
```
`WHERE name LIKE 'R_m%'` matches "Ram" and "Ramesh" but not "Rhim" (the second character must be any single character followed by m in third position).

**Exam takeaways**
- BETWEEN is inclusive; `_` = one character, `%` = any number; LIMIT needs ORDER BY to be deterministic.

---

### Lesson 2.4 · S1.B.3.04 · NULL semantics (IS NULL, COUNT(*) vs COUNT(col), three-valued logic) · `IMPLIED` · P2 · max L4

**Learning objectives**
- Predict query results when NULLs are present.

**Concept** `[FACT · SRC-173]` "Ordinary comparison operators yield null (signifying 'unknown'), not true or false, when either input is null. For example, 7 = NULL yields null." "Do not write expression = NULL because NULL is not 'equal to' NULL." Use `IS NULL` / `IS NOT NULL`. `IS DISTINCT FROM` treats two NULLs as not distinct.

`[EXPLANATION]` SQL uses **three-valued logic**: TRUE, FALSE, UNKNOWN. WHERE keeps only rows where the condition is TRUE, so rows where it is UNKNOWN are dropped.
- `NULL AND FALSE` = FALSE; `NULL AND TRUE` = UNKNOWN; `NULL OR TRUE` = TRUE; `NOT UNKNOWN` = UNKNOWN.

`[FACT · SRC-055]` `COUNT(*)` counts rows; `COUNT(expression)` counts rows where the expression is not null. `[EXPLANATION]` SUM, AVG, MIN and MAX also ignore NULLs, so `AVG(col)` divides by the number of non-null values.

**Worked example (L4)** `[ILLUSTRATIVE]` `LOAN` has 6 rows; `collateral_value` is NULL in 2 and 0 in 1.
- `SELECT COUNT(*) WHERE collateral_value <> 0` → 3 (the two NULL rows give UNKNOWN and are dropped). `[DERIVED]`
- `WHERE collateral_value = NULL` → 0 rows, always.
- Customers whose PAN is missing: `WHERE pan IS NULL`.

**Exam takeaways**
- Comparisons with NULL give UNKNOWN; use IS NULL.
- COUNT(*) counts rows; COUNT(col) skips NULLs; aggregates ignore NULLs.

---

### Lesson 2.5 · S1.B.3.03 · Aggregate functions (COUNT, SUM, AVG, MIN, MAX) with GROUP BY and HAVING; WHERE vs HAVING · `IMPLIED` · P2 · max L4

**Learning objectives**
- Write grouped queries and place each filter correctly.

**Concept** `[FACT · SRC-175]` "WHERE selects input rows before groups and aggregates are computed (thus, it controls which rows go into the aggregate computation), whereas HAVING selects group rows after groups and aggregates are computed." An aggregate cannot be used in WHERE (it would make no sense to use an aggregate to choose the aggregate's own input rows). GROUP BY gives one output row per group.

`[EXPLANATION]` Every column in the SELECT list must either be in GROUP BY or be inside an aggregate.

**Worked example (L4)** `[ILLUSTRATIVE]` "Branches with more than 100 *cash* deposits in 2026, with their total":
```sql
SELECT branch, COUNT(*) AS n, SUM(amount) AS total
FROM txn
WHERE mode = 'CASH' AND txn_type = 'DEPOSIT' AND txn_date >= '2026-01-01'
GROUP BY branch
HAVING COUNT(*) > 100;
```
The row-level conditions (mode, type, date) go in WHERE; the group-level condition (count) goes in HAVING. Putting `COUNT(*) > 100` in WHERE is an error.

**Exam takeaways**
- WHERE filters rows before grouping; HAVING filters groups after aggregation.

---

### Lesson 2.6 · S1.B.3.05 · Subqueries, correlated subqueries, EXISTS vs IN · `IMPLIED` · P2 · max L4

**Learning objectives**
- Distinguish correlated and uncorrelated subqueries; predict EXISTS, IN and NOT IN results, including with NULLs.

**Concept** `[FACT · SRC-172]`
- **EXISTS**: "If it returns at least one row, the result of EXISTS is 'true'"; "the result depends only on whether any rows are returned, and not on the contents of those rows".
- **IN**: true if any equal subquery row is found.
- **NOT IN with NULLs**: "if there are no equal right-hand values and at least one right-hand row yields null, the result of the NOT IN construct will be null, not true."
- **Correlated subquery**: "The subquery can refer to variables from the surrounding query, which will act as constants during any one evaluation of the subquery."

`[EXPLANATION]` An uncorrelated subquery can be evaluated once; a correlated one is conceptually re-evaluated for each outer row (optimisers often rewrite it as a join).

**Worked example (L4)** `[ILLUSTRATIVE]` Customers with no loan:
```sql
SELECT c.cust_id FROM customer c
WHERE NOT EXISTS (SELECT 1 FROM loan l WHERE l.cust_id = c.cust_id);
```
If you write `WHERE cust_id NOT IN (SELECT cust_id FROM loan)` and even one loan row has `cust_id` NULL, **no rows** are returned, because every NOT IN test becomes NULL. NOT EXISTS is safe. `[DERIVED]` from SRC-172.

**Exam takeaways**
- EXISTS checks for any row; IN checks for an equal value.
- NOT IN against a list containing NULL returns nothing; prefer NOT EXISTS.

---

### Lesson 2.7 · S1.B.3.07 · Views · `IMPLIED` · P2 · max L2

**Learning objectives**
- State what a view is and why it is used.

**Concept** `[FACT · SRC-176]` A view "gives a name to the query that you can refer to like an ordinary table". "Views allow you to encapsulate the details of the structure of your tables, which might change as your application evolves, behind consistent interfaces", and they "can be used in almost any place a real table can be used."

`[EXPLANATION]` A normal view stores the query, not the data, so it always shows current data. Views also limit exposure: a view showing masked PAN and no balance can be granted to a call-centre role. A **materialised view** stores the result and must be refreshed (useful for reports; see denormalization, Lesson 1.7).

**Exam takeaways**
- View = named stored query; current data; simplifies and restricts access.

---

### Lesson 2.8 · S1.B.3.08 · Window functions (ROW_NUMBER, RANK, DENSE_RANK, running totals) · `SUPPORTING` · P3 · max L3

**Learning objectives**
- Use a window function and predict ranking and running-total output.

**Concept** `[FACT · SRC-174]` "A window function performs a calculation across a set of table rows that are somehow related to the current row." Unlike aggregates, window functions "do not cause rows to become grouped into a single output row"; "the rows retain their separate identities." The call has an `OVER` clause; `PARTITION BY` divides rows into groups; `ORDER BY` inside OVER sets the processing order. With ORDER BY, the default frame runs from the start of the partition "up through the current row" (plus ties), which produces running totals.

`[EXPLANATION]` For salaries 900, 800, 800, 700 ordered descending:

| Value | ROW_NUMBER | RANK | DENSE_RANK |
|---|---|---|---|
| 900 | 1 | 1 | 1 |
| 800 | 2 | 2 | 2 |
| 800 | 3 | 2 | 2 |
| 700 | 4 | 4 | 3 |

`[ILLUSTRATIVE]` Latest transaction per account: `ROW_NUMBER() OVER (PARTITION BY acc_no ORDER BY txn_time DESC)` and keep row number 1.

**Exam takeaways**
- Window functions keep every row; RANK leaves gaps after ties, DENSE_RANK does not, ROW_NUMBER is always unique.

---

> **Optional · Manager syllabus · S1.B.3.09 · Triggers and cursors - named only in Manager syllabus** · `OPTIONAL · MANAGER SYLLABUS` · P4 · recognition only
>
> This topic is named only in the Manager syllabus. It is not required for DM readiness, carries no DM practice questions and is excluded from the readiness score.
>
> `[EXPLANATION]` A **trigger** is code the database runs automatically when an event happens on a table (for example, insert an audit row after every UPDATE of a balance); `[FACT · SRC-171]` TRUNCATE does not fire ON DELETE triggers. A **cursor** lets procedural code step through a query result one row at a time.

---

### Lesson 2.9 · S1.B.3.10 · NoSQL concepts: key-value, document, wide-column, graph stores with examples (Redis, MongoDB, Cassandra, Neo4j) · `EXPLICIT` · P1 · max L3

**Learning objectives**
- Match a data model to a use case.

**Concept** `[FACT · SRC-180]` AWS describes NoSQL databases as "purpose-built" for specific data models, storing data "in flexible schemas that scale easily"; they "are typically designed to scale out by using distributed clusters of hardware".

| Model | How data is stored | Example product `[EXPLANATION]` | Typical use |
|---|---|---|---|
| Key-value | `[FACT · SRC-180]` "a collection of key-value pairs in which a key serves as a unique identifier" | Redis, Amazon DynamoDB | Sessions, caches, OTP store |
| Document | `[FACT · SRC-180]` JSON-like documents that are "flexible, semi-structured, and hierarchical" | MongoDB | Customer profiles, product catalogues |
| Wide-column | `[EXPLANATION]` Rows with many, sparse, dynamic columns grouped in column families; partitioned across nodes | Apache Cassandra | High-volume time series, event logs |
| Graph | `[FACT · SRC-180]` "nodes to store data entities and edges to store relationships"; uses include "fraud detection" | Neo4j, Amazon Neptune | Fraud rings, relationship networks |

**Worked example (L3)** `[ILLUSTRATIVE]` Detecting mule-account rings (accounts linked through shared devices, phone numbers and transfers) is a graph problem: "find all accounts within 3 hops of this flagged account" is natural in a graph store and expensive as repeated SQL self-joins.

**Exam takeaways**
- Key-value (Redis), document (MongoDB), wide-column (Cassandra), graph (Neo4j).

---

### Lesson 2.10 · S1.B.3.11 · CAP theorem; BASE vs ACID; eventual consistency; schema-on-read · `IMPLIED` · P2 · max L4

**Learning objectives**
- Explain CAP and BASE and apply them to a design choice.

**CAP** `[FACT · SRC-181]` Brewer's (CAP) theorem, as summarised by AWS: "any distributed data store can provide only two of the following three guarantees": consistency, availability and partition tolerance. `[EXPLANATION]` Since network partitions cannot be ruled out in a distributed system, the practical choice is what to give up *during* a partition: consistency (CP: refuse or delay some requests) or availability (AP: answer, possibly with stale data).

**BASE** `[FACT · SRC-181]` "Basically available, soft state, and eventually consistent". Eventually consistent "means the record will achieve consistency when all the concurrent updates have been completed." "ACID databases prioritize consistency over availability"; "BASE databases prioritize availability over consistency", and BASE scales horizontally more easily.

**Schema-on-read** `[EXPLANATION]` Data is stored as it arrives (for example raw JSON in a data lake or document store) and a structure is applied when it is read. Schema-on-write (relational tables) validates structure when data is written.

**Worked example (L4)** `[ILLUSTRATIVE]` Account balances: a stale balance could allow an overdraft, so choose consistency (ACID, CP behaviour). "Number of likes" on a bank's social post, or a product-recommendation cache: briefly stale values are harmless, so availability and eventual consistency are fine.

**Exam takeaways**
- CAP: under a partition, choose consistency or availability.
- BASE = basically available, soft state, eventually consistent; ACID favours consistency.

---

### Lesson 2.11 · S1.B.3.12 · SQL vs NoSQL selection criteria · `IMPLIED` · P2 · max L5

**Learning objectives**
- Recommend and justify a database choice for a scenario.

| Criterion | Favours SQL | Favours NoSQL |
|---|---|---|
| Data shape | Structured, stable schema, many relationships | Semi-structured or changing schema (`[FACT · SRC-180]` flexible schemas enable faster, iterative development) |
| Integrity | Multi-row transactions, strict consistency (money) | Eventual consistency acceptable |
| Queries | Ad hoc queries, joins, aggregates | Known access patterns by key; graph traversals |
| Scale | Vertical scaling, moderate volume | Very high volume, horizontal scale-out |

**Worked example (L5)** `[ILLUSTRATIVE]` A bank designs (a) a ledger for UPI transactions, (b) a store for mobile-app session tokens with 5-minute expiry, (c) a customer 360° profile combining varied documents. Recommendation: (a) relational (ACID transactions, strong consistency, audit); (b) key-value store (simple key lookups, expiry, very fast); (c) document store (semi-structured, evolving fields), fed from the ledger. A single "one database for everything" choice would compromise at least one requirement. Many systems are **polyglot**: several stores, each fit for purpose.

**Exam takeaways**
- Choose by data shape, consistency needs, query patterns and scale; money ledgers stay relational.

---

### Lesson 2.12 · S1.B.3.13 · Vector-database concepts: storing embeddings with metadata, similarity search, top-k · `EXPLICIT` · P1 · max L3

**Learning objectives**
- Explain what a vector database stores and how a similarity query works.

**Recall from M09** Bridge 0.8: an embedding is a list of numbers representing meaning; `[FACT · SRC-125]` embeddings are lower-dimensional representations of sparse data. Similar items have nearby embeddings.

**Concept** `[FACT · SRC-187]` Pinecone defines a vector database as one that "indexes and stores vector embeddings for fast retrieval and similarity search", with CRUD operations, metadata filtering and horizontal scaling. `[FACT · SRC-187]` It contrasts this with standalone vector indexes such as FAISS, which speed up search but "lack capabilities that exist in any database".

`[EXPLANATION]` Each record holds: an ID, the embedding vector, the original text or a pointer to it, and **metadata** (for example document type, branch, date, language). A query is embedded with the **same model**, and the database returns the **top-k** records whose vectors are most similar.

**Worked example (L3)** `[ILLUSTRATIVE]` 20,000 circular paragraphs are embedded and stored with metadata `{dept, year}`. Query "KYC refresh period for low-risk customers" → embedding → top-5 nearest paragraphs → passed to an LLM as context (RAG, M10).

**Exam takeaways**
- Vector DB = embeddings + metadata + similarity search returning top-k; query and documents must use the same embedding model.

---

### Lesson 2.13 · S1.B.3.14 · Similarity/distance metrics: cosine similarity, dot product, Euclidean (L2) distance · `IMPLIED` · P2 · max L3

**Learning objectives**
- Compute and interpret the three measures.

**Concept** `[FACT · SRC-124]` Cosine similarity is x·y / (‖x‖ ‖y‖), the cosine of the angle between the vectors. `[EXPLANATION]`
- **Dot product** x·y = Σ xᵢyᵢ: grows with both angle alignment and vector length.
- **Euclidean (L2) distance** √Σ(xᵢ − yᵢ)²: straight-line distance; *smaller* means more similar.
- For vectors normalised to length 1, cosine similarity equals the dot product, and ranking by L2 distance gives the same order.
- `[FACT · SRC-182]` pgvector exposes these as operators: `<->` L2 distance, `<#>` (negative) inner product, `<=>` cosine distance, `<+>` L1 distance. `[VERSIONED as of 2026-12-05]`

**Worked example (L3)** `[ILLUSTRATIVE]` q = (1, 0), a = (2, 0), b = (0, 1). `[DERIVED]`
- Cosine(q, a) = 2/(1×2) = 1; cosine(q, b) = 0 → a is more similar by direction.
- Dot(q, a) = 2; dot(q, b) = 0.
- L2(q, a) = 1; L2(q, b) = √2 ≈ 1.41 → a is nearer.
- If c = (10, 0), dot(q, c) = 10 > dot(q, a), but cosine is 1 for both: dot product rewards length.

**Exam takeaways**
- Cosine = angle (length-independent); dot = angle × lengths; L2 = distance (smaller is closer).

---

### Lesson 2.14 · S1.B.3.15 · Approximate nearest neighbour (ANN) indexes: HNSW, IVF, product quantisation; exact vs approximate trade-off · `IMPLIED` · P2 · max L4

**Learning objectives**
- Explain why ANN is used and choose an index for a constraint.

**Exact vs approximate** `[FACT · SRC-182]` In pgvector, queries without an index perform exact nearest-neighbour search (perfect recall); adding an approximate index "trades some recall for speed". `[FACT · SRC-184]` The Faiss documentation notes that comparing a query with every stored vector is "prohibitive even if the operation to apply for each element is fast", and that methods can "trade precision for speed", for example an incorrect result 10% of the time with a method that is 10× faster or uses 10× less memory.

| Index | Idea | Trade-off |
|---|---|---|
| HNSW | `[FACT · SRC-183]` "approximate K-nearest neighbor search based on navigable small world graphs with controllable hierarchy": a multi-layer graph searched from the top layer down, with logarithmic complexity scaling | `[FACT · SRC-182]` Better speed–recall than IVFFlat, but "slower build times and uses more memory" |
| IVF (inverted file) | `[FACT · SRC-182]` Divide vectors into lists (clusters) and search only the lists nearest the query; `[FACT · SRC-184]` "the key to non-exhaustive search in large datasets" | Faster build, less memory; lower recall at the same speed; create after data is loaded (SRC-182) |
| Product quantisation (PQ) | `[FACT · SRC-184]` "a lossy compression technique for high-dimensional vectors"; `[FACT · SRC-187]` splits a vector into chunks and encodes each chunk with a codebook | Much less memory; some accuracy lost |

**Worked example (L4)** `[ILLUSTRATIVE]` 200 million transaction-description embeddings must fit in limited RAM with query time under 50 ms: IVF + PQ. A 2-million-vector policy search where recall matters most and memory is ample: HNSW. A 5,000-vector FAQ: exact search is fast enough; no ANN index needed.

**Exam takeaways**
- ANN trades a little recall for big speed or memory savings.
- HNSW = graph, high recall, more memory; IVF = clusters; PQ = compression.

---

### Lesson 2.15 · S1.B.3.16 · Vector database examples: FAISS (library), Milvus, Qdrant, Weaviate, Chroma, Pinecone, pgvector, Elasticsearch/OpenSearch k-NN · `IMPLIED` · P2 · max L3

**Learning objectives**
- Classify common products and pick one for a scenario.

| Product | Type | Source |
|---|---|---|
| FAISS | **Library**, not a database: `[FACT · SRC-184]` "a library for efficient similarity search and clustering of dense vectors", written in C++ with Python wrappers and GPU support | SRC-184 |
| pgvector | Extension that adds vector search to PostgreSQL: `[FACT · SRC-182]` "Open-source vector similarity search for Postgres", storing vectors with the rest of your data | SRC-182 |
| Qdrant, Weaviate, Milvus, Chroma | `[EXPLANATION]` Dedicated (open-source) vector databases | SRC-185, SRC-186 for Weaviate and Qdrant features |
| Pinecone | `[EXPLANATION]` Managed (cloud service) vector database | SRC-187 |
| Elasticsearch / OpenSearch | `[EXPLANATION]` Search engines with k-NN vector search added to keyword search | `[FACT · SRC-180]` AWS lists OpenSearch as a search database |

`[VERSIONED as of 2026-12-05]` Product features change quickly; learn the categories (library vs extension vs dedicated vs managed vs search engine), not feature lists.

**Worked example (L3)** `[ILLUSTRATIVE]` A bank already runs PostgreSQL and needs vector search over 1 million documents with strict on-premises data rules: pgvector keeps data in the existing, governed database. A research notebook comparing embeddings in memory: FAISS.

**Exam takeaways**
- FAISS is a library; pgvector is a PostgreSQL extension; Pinecone is managed; Elasticsearch/OpenSearch add k-NN to search.

---

### Lesson 2.16 · S1.B.3.17 · Metadata filtering and hybrid (keyword + vector) search support · `IMPLIED` · P2 · max L3

**Learning objectives**
- Use metadata filters and decide when hybrid search helps.

**Metadata filtering** `[FACT · SRC-186]` Qdrant describes filtering as "combining database-style clauses with vector similarity", applied to a point's payload (JSON metadata): `must` (all conditions, like AND), `should` (at least one, like OR), `must_not` (none). `[FACT · SRC-187]` **Pre-filtering** applies the filter before the vector search; **post-filtering** applies it after, which can waste work on results that are then discarded. `[FACT · SRC-182]` In pgvector, with an approximate index "filtering is applied after the index is scanned", so a filtered query can return fewer rows than requested unless iterative scans are enabled. `[VERSIONED as of 2026-12-05]`

**Hybrid search** `[FACT · SRC-185]` Weaviate: hybrid search "combines the results of a vector search and a keyword (BM25F) search by fusing the two result sets"; "an alpha of 1 is a pure vector search", "an alpha of 0 is a pure keyword search". `[VERSIONED as of 2026-12-05]` `[EXPLANATION]` Keyword search is strong for exact terms (circular numbers, product codes, names); vector search is strong for meaning and paraphrase. Hybrid gets both.

**Worked example (L3)** `[ILLUSTRATIVE]` Query "RBI/2023-24/73 KYC" against circulars: vector search alone may return generic KYC paragraphs; keyword search finds the exact circular number. Use hybrid search, plus a metadata filter `year >= 2023` and `dept = 'compliance'`.

**Exam takeaways**
- Metadata filters restrict results by attributes (pre- or post-filtering).
- Hybrid = keyword + vector, fused; good when exact identifiers matter.

---

### Unit 2 comparisons

| Pair | Difference |
|---|---|
| DDL vs DML | Structure vs rows (SRC-179) |
| DELETE vs TRUNCATE | Selective, row by row, DML vs all rows, fast, DDL (SRC-171) |
| WHERE vs HAVING | Before grouping vs after aggregation (SRC-175) |
| COUNT(*) vs COUNT(col) | All rows vs non-null values (SRC-055) |
| EXISTS vs IN | Any row returned vs an equal value found (SRC-172) |
| View vs table | Stored query vs stored data (SRC-176) |
| RANK vs DENSE_RANK | Gaps after ties vs no gaps |
| ACID vs BASE | Consistency first vs availability first (SRC-181) |
| Cosine vs dot vs L2 | Angle vs angle × length vs distance |
| Exact vs ANN | Perfect recall, slow at scale vs some recall lost, fast (SRC-182) |
| HNSW vs IVF | Graph, more memory vs clusters, less memory (SRC-182) |
| Library vs vector database | FAISS index only vs storage, CRUD, filtering, scaling (SRC-187) |

### Unit 2 misconceptions checklist

- [ ] TRUNCATE is DML. (DDL.)
- [ ] `col = NULL` finds missing values. (Use IS NULL.)
- [ ] COUNT(col) counts NULLs. (It skips them.)
- [ ] Aggregates can go in WHERE. (Use HAVING.)
- [ ] NOT IN is safe with NULLs. (It returns nothing.)
- [ ] CAP lets you have all three if you buy better hardware. (Not during a partition.)
- [ ] FAISS is a database server. (It is a library.)
- [ ] Larger dot product always means more similar meaning. (It also rewards length.)

### Banking applications `[ILLUSTRATIVE]`

- **Statements and MIS:** SELECT with GROUP BY/HAVING; window functions for running balances.
- **Masked views** for call-centre staff.
- **Session tokens** in a key-value store; **fraud rings** in a graph database.
- **Policy assistant:** circulars embedded in a vector database with metadata filters and hybrid search (feeds RAG in M10).

### Unit 2 revision summary

- SQL categories; DELETE vs TRUNCATE vs DROP.
- SELECT clauses; NULL and three-valued logic; GROUP BY/HAVING; subqueries and EXISTS; views; window functions.
- NoSQL models; CAP, BASE, eventual consistency, schema-on-read; SQL vs NoSQL choice.
- Vector databases: embeddings + metadata, top-k, metrics, ANN indexes, products, filtering and hybrid search.

---

## Module M05 final revision sheet (one page)

| Topic | Remember |
|---|---|
| Relational terms | Degree = columns; cardinality = rows; domain = allowed values |
| Keys | Super ⊇ candidate (minimal) → primary (unique, not null, one per table); alternate; foreign; composite; surrogate |
| Constraints | Entity and referential integrity; CASCADE / SET NULL / RESTRICT / NO ACTION |
| Joins | Inner = matches; left = all left; full = all; cross = m × n |
| Normalization | 1NF atomic; 2NF no partial; 3NF no transitive; BCNF every determinant a superkey; closure finds keys |
| Denormalization | Analytics speed vs update cost and inconsistency risk |
| ACID | All-or-nothing; valid states; no interference; permanent after commit |
| Isolation | RC stops dirty reads; RR stops nonrepeatable; Serializable stops phantoms (standard) |
| Indexes | B-tree range + equality; hash equality; one clustered; leftmost prefix; writes cost more |
| SQL categories | DDL, DML, DCL, TCL; TRUNCATE is DDL |
| NULL | Comparisons → UNKNOWN; IS NULL; COUNT(col) skips NULLs; NOT IN + NULL → no rows |
| Grouping | WHERE before, HAVING after |
| NoSQL | Key-value, document, wide-column, graph; CAP; BASE |
| Vector DB | Embeddings + metadata; top-k; cosine / dot / L2; HNSW, IVF, PQ; FAISS is a library; filters; hybrid |

---

## Sources cited in this module

All IDs resolve in the source register (`academic-handoff/source_register.csv`). Existing sources reused: SRC-001, SRC-053, SRC-054, SRC-055, SRC-124, SRC-125. New sources added for this module: SRC-161 to SRC-187 (see `m05_content_manifest.json` → `sources` for what each supports and how it was accessed).

*End of module M05 notes.*
