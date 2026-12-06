# Module M06: answer key and explanations

**Status:** Reviewed 2026-12-05 (Claude (delegated review for Virendra)): 18 items APPROVED, 0 RETIRED (none), 0 kept DRAFT_FOR_REVIEW. All items stay inactive (active=false). Do not open this file until you have answered the whole set.

**Version:** module-v1 (2026-12-05). Items IT-12000 to IT-12017, authored to the M09 pilot v1.1 standard.

**How to read it.** Each entry gives the keyed answer for the 5-option form and for the 4-option form (`options_4` in the question file), the explanation with source IDs, why each wrong option is wrong, and the lesson to revisit. Source IDs resolve in `academic-handoff/source_register.csv` or, for SRC-270 onward, in `m06_source_additions.csv` until merged.

**After checking:** tag each miss with one error tag (CONCEPT_GAP, CONFUSION_BETWEEN_SIMILAR_TERMS, MISREAD_QUESTION, CALCULATION_SLIP, TIME_PRESSURE_GUESS, OVERTHINKING_CHANGED_CORRECT, OUT_OF_SYLLABUS_UNKNOWN) and re-read the named lesson before re-trying.

## PS-M06-U1: Unit 1: Batch and real-time data-processing concepts

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-12000 | S1.B.4.02 | E | A | D1 / L1 |
| 2 | IT-12001 | S1.B.4.08 | B | B | D1 / L1 |
| 3 | IT-12002 | S1.B.4.05 | E | C | D1 / L1 |
| 4 | IT-12003 | S1.B.4.01 | C | B | D1 / L2 |
| 5 | IT-12004 | S1.B.4.01 | A | B | D2 / L2 |
| 6 | IT-12005 | S1.B.4.03 | B | C | D2 / L2 |
| 7 | IT-12006 | S1.B.4.08 | A | A | D2 / L2 |
| 8 | IT-12007 | S1.B.4.04 | D | A | D2 / L2 |
| 9 | IT-12008 | S1.B.4.05 | B | D | D2 / L2 |
| 10 | IT-12009 | S1.B.4.06 | A | D | D2 / L2 |
| 11 | IT-12010 | S1.B.4.02 | D | A | D3 / L3 |
| 12 | IT-12011 | S1.B.4.02 | B | C | D3 / L3 |
| 13 | IT-12012 | S1.B.4.07 | A | B | D3 / L3 |
| 14 | IT-12013 | S1.B.4.07 | C | B | D4 / L4 |
| 15 | IT-12014 | S1.B.4.01 | C | D | D4 / L4 |
| 16 | IT-12015 | S1.B.4.03 | D | C | D4 / L4 |
| 17 | IT-12016 | S1.B.4.04 | E | A | D4 / L4 |
| 18 | IT-12017 | S1.B.4.06 | C | D | D4 / L4 |

### 1. IT-12000 · S1.B.4.02 · conceptual · D1 / L1 · FOUNDATION

**Question.** Which window type has a fixed size and never overlaps, so that each event falls into exactly one window?

- A. Global window with a custom trigger
- B. Hopping window with a one-second hop
- C. Session window
- D. Sliding window with slide smaller than size
- E. Tumbling window

**Answer: E** (4-option form: A). Tumbling window

**Explanation.** Flink assigns each element to a tumbling window of a specified size; tumbling windows have a fixed size and do not overlap (SRC-270).

**Why the other options are wrong:**
- A: A global window holds all elements of a key in one window and needs a custom trigger.
- B: A hop shorter than the window size means overlapping windows (another name for sliding).
- C: Session windows have no fixed size; they close after an inactivity gap.
- D: Sliding windows overlap when the slide is smaller than the window size.

**Sources:** SRC-270. **Revisit:** m06_learning_notes.md Lesson 1.3.

### 2. IT-12001 · S1.B.4.08 · conceptual · D1 / L1 · FOUNDATION

**Question.** What does change data capture (CDC) provide?

- A. A schema diagram showing the tables in a database and their keys
- B. A stream of row-level changes made in a database
- C. A full copy of every table, taken once a day at midnight
- D. A log of the SQL queries that users run for reports
- E. A backup image of the database server's disks

**Answer: B** (4-option form: B). A stream of row-level changes made in a database

**Explanation.** CDC captures the changes made to a source database and passes them on as events. Debezium, for example, captures each row-level change in each table as a change event record, and log-based CDC also captures deletes (SRC-278).

**Why the other options are wrong:**
- A: A schema diagram describes structure, not data changes.
- C: A daily full copy is a snapshot, not a stream of changes.
- D: Read-only report queries change no data, so they are not what CDC captures.
- E: A disk backup is for recovery, not for streaming changes to other systems.

**Sources:** SRC-278. **Revisit:** m06_learning_notes.md Lesson 1.5.

### 3. IT-12002 · S1.B.4.05 · conceptual · D1 / L1 · FOUNDATION

**Question.** Which tool is described by its documentation as a platform for developing, scheduling and monitoring batch-oriented workflows?

- A. Apache Spark Structured Streaming
- B. Apache Flink
- C. Debezium
- D. Apache Kafka
- E. Apache Airflow

**Answer: E** (4-option form: C). Apache Airflow

**Explanation.** Apache Airflow is "an open-source platform for developing, scheduling, and monitoring batch-oriented workflows" (SRC-273).

**Why the other options are wrong:**
- A: Structured Streaming is Spark's stream processing engine.
- B: Flink is an engine for stateful computations over streams.
- C: Debezium is a set of CDC connectors for Kafka Connect.
- D: Kafka is an event-streaming platform for publishing, storing and processing events.

**Sources:** SRC-273. **Revisit:** m06_learning_notes.md Lesson 1.7.

### 4. IT-12003 · S1.B.4.01 · conceptual · D1 / L2 · FOUNDATION

**Question.** Which pair of characteristics best describes classic batch processing?

- A. Unbounded input with results after every event
- B. Low throughput and high latency
- C. High throughput and high latency
- D. High throughput and per-event latency in milliseconds
- E. Low throughput and low latency

**Answer: C** (4-option form: B). High throughput and high latency

**Explanation.** Batch jobs process a large, bounded set of collected data in one scheduled run, which allows high throughput, but results are only as fresh as the last run, so latency is high (SRC-283 describes long-running batch jobs over data at rest; SRC-280 equates processing bounded streams with batch processing).

**Why the other options are wrong:**
- A: Unbounded input processed per event is stream processing.
- B: Batch systems are built for high volume per run, not low throughput.
- D: Millisecond per-event latency describes record-at-a-time streaming.
- E: Low latency is the aim of stream processing, not batch.

**Sources:** SRC-283, SRC-280. **Revisit:** m06_learning_notes.md Lesson 1.2.

### 5. IT-12004 · S1.B.4.01 · conceptual · D2 / L2 · FOUNDATION

**Question.** In an ELT pipeline, where is the data transformed?

- A. Inside the target system, after loading
- B. On a separate staging server, before loading
- C. On the end user's machine when a report opens
- D. In the source OLTP database, before extraction
- E. Nowhere; ELT loads data without transforming it

**Answer: A** (4-option form: B). Inside the target system, after loading

**Explanation.** In ELT the raw data is loaded first into a data warehouse or data lake and the transformation takes place in the target system; ETL transforms on a secondary processing server before loading (SRC-056).

**Why the other options are wrong:**
- B: That describes ETL, where transformation precedes loading.
- C: Report rendering is not the transformation step of ELT.
- D: Neither ETL nor ELT transforms inside the source transactional system.
- E: ELT does transform; it only changes the order (load, then transform).

**Sources:** SRC-056. **Revisit:** m06_learning_notes.md Lesson 1.2.

### 6. IT-12005 · S1.B.4.03 · conceptual · D2 / L2 · FOUNDATION

**Question.** According to the Spark documentation, how does Structured Streaming process a stream by default?

- A. By scheduling each event as a separate Airflow task
- B. As a series of small batch jobs (micro-batches)
- C. As one large nightly batch over the full day
- D. One record at a time with about 1 ms latency
- E. By copying events into an OLTP database first

**Answer: B** (4-option form: C). As a series of small batch jobs (micro-batches)

**Explanation.** By default, Structured Streaming queries are processed by a micro-batch engine that processes data streams as a series of small batch jobs, with end-to-end latencies as low as 100 ms and exactly-once guarantees; the separate Continuous Processing mode reaches about 1 ms with at-least-once (SRC-271).

**Why the other options are wrong:**
- A: Airflow schedules batch workflows and is not used per event.
- C: A nightly batch is classic batch processing, not streaming.
- D: About 1 ms per record describes the optional Continuous Processing mode, not the default.
- E: Structured Streaming does not stage events in an OLTP database.

**Sources:** SRC-271. **Revisit:** m06_learning_notes.md Lesson 1.4.

### 7. IT-12006 · S1.B.4.08 · conceptual · D2 / L2 · FOUNDATION

**Question.** Why is log-based CDC usually preferred to polling a table for rows with a recent "last updated" time?

- A. It captures every change, deletes included
- B. It needs a "last updated" column on every table
- C. It copies only the rows that a downstream report has requested
- D. It always processes each change more than once
- E. It avoids reading the database transaction log

**Answer: A** (4-option form: A). It captures every change, deletes included

**Explanation.** Compared with polling, log-based CDC captures all data changes, produces events with very low delay without frequent polling load, needs no data-model change such as a "Last Updated" column, and captures deletes (SRC-278).

**Why the other options are wrong:**
- B: Needing a "last updated" column is a requirement of polling; log-based CDC avoids it.
- C: CDC streams all changes, not only those a report asked for.
- D: Processing each change several times is not a benefit of log-based CDC.
- E: Log-based CDC reads the transaction log; that is what "log-based" means.

**Sources:** SRC-278. **Revisit:** m06_learning_notes.md Lesson 1.5.

### 8. IT-12007 · S1.B.4.04 · conceptual · D2 / L2 · FOUNDATION

**Question.** In the Lambda architecture, what is the role of the speed layer?

- A. Scheduling and retrying nightly batch jobs
- B. Indexing batch views so that queries are answered quickly
- C. Storing raw data as an append-only immutable master copy
- D. Fast, possibly approximate results on recent data
- E. Exact recomputation over the complete history of raw data

**Answer: D** (4-option form: A). Fast, possibly approximate results on recent data

**Explanation.** The speed layer (hot path) analyses data in real time and is designed for low latency, at the expense of accuracy; the batch layer recomputes over all raw data and the serving layer indexes batch views (SRC-283).

**Why the other options are wrong:**
- A: Scheduling is an orchestration task, not a Lambda layer.
- B: Indexing batch views for querying is the serving layer.
- C: Storing immutable raw data is part of the batch layer.
- E: Exact recomputation over all history is the batch layer.

**Sources:** SRC-283. **Revisit:** m06_learning_notes.md Lesson 1.6.

### 9. IT-12008 · S1.B.4.05 · conceptual · D2 / L2 · FOUNDATION

**Question.** Which statement about Apache Kafka is correct?

- A. It requires producers to know which consumers will read
- B. Events stay stored after being read, until retention ends
- C. It is a scheduler for nightly batch workflows that are written in Python
- D. It guarantees a single global order across all partitions
- E. It deletes each event as soon as one consumer reads it

**Answer: B** (4-option form: D). Events stay stored after being read, until retention ends

**Explanation.** Kafka stores streams of events durably; events are not deleted after consumption and are kept for a configurable retention period. Ordering is guaranteed within a partition, and producers and consumers are fully decoupled (SRC-272).

**Why the other options are wrong:**
- A: Producers and consumers are decoupled and agnostic of each other.
- C: Scheduling batch workflows in Python describes Airflow.
- D: Order is guaranteed within a partition, not globally across partitions.
- E: Kafka does not delete events after consumption.

**Sources:** SRC-272. **Revisit:** m06_learning_notes.md Lesson 1.7.

### 10. IT-12009 · S1.B.4.06 · conceptual · D2 / L2 · FOUNDATION

**Question.** Which description fits an OLTP system rather than an OLAP system?

- A. Many small real-time updates with millisecond responses
- B. Star or snowflake schemas built for analytical queries
- C. Aggregated history from many sources for trend reports
- D. Queries that typically take seconds or minutes to answer
- E. Data loaded in large batches daily, weekly or monthly

**Answer: A** (4-option form: D). Many small real-time updates with millisecond responses

**Explanation.** OLTP stores and updates transactional data in high volumes, in real time, with response times typically in milliseconds. OLAP uses historical, aggregated data from multiple sources, star or snowflake schemas, batch loading, and responses in seconds or minutes (SRC-275).

**Why the other options are wrong:**
- B: Star and snowflake schemas are OLAP data models.
- C: Aggregated multi-source history for reports is OLAP.
- D: Seconds-to-minutes responses are typical of OLAP.
- E: Large periodic batch loads describe OLAP stores.

**Sources:** SRC-275. **Revisit:** m06_learning_notes.md Lesson 1.1.

### 11. IT-12010 · S1.B.4.02 · application · D3 / L3 · STANDARD

**Question.** Events for one user arrive at minutes 0, 2, 3, 9, 10 and 15. Using session windows with a 4-minute inactivity gap, how many sessions are formed?

- A. 4
- B. 2
- C. 6
- D. 3
- E. 1

**Answer: D** (4-option form: A). 3

**Explanation.** A session window closes when no elements arrive for the session gap (SRC-270). Minutes 0, 2 and 3 form one session (gaps of 2 and 1). The gap from 3 to 9 is 6 minutes, more than 4, so {9, 10} is a new session. The gap from 10 to 15 is 5 minutes, so {15} is a third session.

**Why the other options are wrong:**
- A: Four splits a group whose internal gaps are within the limit.
- B: Two misses that the 5-minute gap between 10 and 15 also exceeds the 4-minute limit.
- C: Six treats each event as its own session.
- E: One session would need every gap to be at most 4 minutes, but 3 to 9 is 6 minutes.

**Sources:** SRC-270. **Revisit:** m06_learning_notes.md Lesson 1.3.

### 12. IT-12011 · S1.B.4.02 · scenario · D3 / L3 · STANDARD

**Question.** A fraud rule must flag a card with more than 3 transactions in any 5-minute period, including bursts that cross a clock-minute boundary. Which window should the stream job use?

- A. A 5-minute tumbling window
- B. A 5-minute sliding window
- C. A session window with a 5-minute gap
- D. A global window with no trigger
- E. A daily batch aggregation

**Answer: B** (4-option form: C). A 5-minute sliding window

**Explanation.** "Any 5-minute period" needs overlapping windows. Sliding windows have a fixed length and start every slide, so they overlap when the slide is smaller than the size and catch bursts that a fixed tumbling boundary would split (SRC-270).

**Why the other options are wrong:**
- A: Tumbling windows do not overlap, so a burst split across a boundary can be missed.
- C: Session windows vary in length with activity, not a fixed 5-minute period.
- D: A global window without a trigger never emits a result.
- E: A daily batch is far too late for fraud prevention.

**Sources:** SRC-270. **Revisit:** m06_learning_notes.md Lesson 1.3.

### 13. IT-12012 · S1.B.4.07 · scenario · D3 / L3 · STANDARD

**Question.** Which banking use case is the best fit for online (dynamic) inference rather than batch scoring?

- A. Scoring a card transaction for fraud before authorisation
- B. An overnight review of credit limits across the card portfolio
- C. Annual propensity scores for an insurance mailing list
- D. A quarterly churn score for every existing savings account
- E. Monthly pre-approved loan offers for all salaried customers

**Answer: A** (4-option form: B). Scoring a card transaction for fraud before authorisation

**Explanation.** Dynamic inference makes predictions on demand and can handle any new item as it arrives; static inference precomputes predictions for known examples and caches them, with update latency of hours or days (SRC-277). A transaction being authorised did not exist before the request and needs an answer immediately.

**Why the other options are wrong:**
- B: An overnight portfolio review is a scheduled batch job.
- C: An annual list for known customers is a batch use case.
- D: A quarterly score for known accounts can be precomputed.
- E: All salaried customers are known in advance, and monthly freshness suits batch scoring.

**Sources:** SRC-277. **Revisit:** m06_learning_notes.md Lesson 1.8.

### 14. IT-12013 · S1.B.4.07 · conceptual · D4 / L4 · CHALLENGING

**Question.** Which is a genuine limitation of static (batch, precomputed) inference, according to the trade-offs taught in this module?

- A. It limits model complexity because of strict latency budgets
- B. Its monitoring needs are heavier than online serving
- C. It cannot serve inputs that were not in the precomputed set
- D. Its predictions cannot be checked before they are used
- E. It must run the model inside every user request

**Answer: C** (4-option form: B). It cannot serve inputs that were not in the precomputed set

**Explanation.** Static inference can only serve cached predictions, so it may have nothing for uncommon inputs, and its update latency is hours or days. It allows post-verification before predictions are pushed, while dynamic inference is latency-sensitive, may limit model complexity and needs more intensive monitoring (SRC-277).

**Why the other options are wrong:**
- A: Latency budgets limiting model complexity is a dynamic-inference trade-off.
- B: More intensive monitoring is listed for dynamic inference.
- D: Static inference allows post-verification before pushing predictions; this is one of its advantages.
- E: Running the model inside each request is dynamic inference.

**Sources:** SRC-277. **Revisit:** m06_learning_notes.md Lesson 1.8.

### 15. IT-12014 · S1.B.4.01 · scenario · D4 / L4 · CHALLENGING

**Question.** A bank must send cleaned end-of-day balances to its reporting warehouse by 9 a.m. and wants customer personal data masked before it ever lands in the analytics store. Which approach fits best?

- A. A nightly ELT job that loads raw data, then masks it later
- B. A record-at-a-time stream job with a one-minute window
- C. A nightly ETL batch job that masks data before loading
- D. Querying the core banking OLTP database for each report
- E. An online inference service called for each account

**Answer: C** (4-option form: D). A nightly ETL batch job that masks data before loading

**Explanation.** Freshness of once a day means batch is sufficient. ETL transforms on a separate server before loading, and the ETL/ELT comparison notes that ETL pipelines often mask personal data as part of that step, so unmasked data never reaches the target (SRC-056). Batch suits periodic, high-volume preparation (SRC-283).

**Why the other options are wrong:**
- A: ELT loads raw data first, so unmasked data would land in the store, against the requirement.
- B: A daily deadline does not need continuous streaming; it adds cost and complexity.
- D: Running heavy reporting directly on OLTP competes with live transactions and does not mask data.
- E: Inference serves model predictions; it does not prepare reporting data.

**Sources:** SRC-056, SRC-283. **Revisit:** m06_learning_notes.md Lesson 1.2.

### 16. IT-12015 · S1.B.4.03 · scenario · D4 / L4 · CHALLENGING

**Question.** A UPI volume dashboard refreshes every 2 seconds and must never double-count transactions after a failure. A team proposes switching from Spark's micro-batch mode to its continuous mode. What is the best assessment?

- A. Switch: continuous mode gives exactly-once with lower latency
- B. Replace both with a nightly ETL job to avoid duplicates
- C. Switch: micro-batch cannot refresh faster than once a minute
- D. Keep micro-batch: fast enough, and exactly-once
- E. Keep micro-batch, because continuous mode loses events

**Answer: D** (4-option form: C). Keep micro-batch: fast enough, and exactly-once

**Explanation.** The Spark guide gives micro-batch latencies as low as 100 ms with exactly-once guarantees, and continuous mode about 1 ms with at-least-once guarantees (SRC-271). A 2-second refresh is well within micro-batch latency, and at-least-once could double-count after a failure, so micro-batch is the better fit. These figures are from the Spark guide as of Spark 4.3 (VERSIONED, checked 5 Dec 2026); newer Spark releases also document a separate real-time mode, which this item does not cover.

**Why the other options are wrong:**
- A: Continuous mode offers at-least-once, not exactly-once, per the guide.
- B: A nightly job would not refresh a dashboard every 2 seconds.
- C: Micro-batch latency can be as low as about 100 ms, far below a minute.
- E: At-least-once means no loss but possible duplicates; the problem is double-counting, not loss.

**Sources:** SRC-271. **Revisit:** m06_learning_notes.md Lesson 1.4.

### 17. IT-12016 · S1.B.4.04 · scenario · D4 / L4 · CHALLENGING

**Question.** A team runs Lambda and keeps finding that its batch code and streaming code give different totals. It moves to Kappa. After a bug fix, how does it recompute historical results?

- A. Restore last night's backup of the serving database
- B. Recompute only new events and leave history unchanged
- C. Run the old batch layer again over the raw files
- D. Ask the speed layer to correct its last hour of results
- E. Replay the retained log through the fixed job

**Answer: E** (4-option form: A). Replay the retained log through the fixed job

**Explanation.** Kappa uses a single stream-processing path; to recompute the dataset you replay the stream (SRC-283). Kreps proposed running a second instance of the same stream job from the start of the retained Kafka log into a new table, then switching over once it catches up (SRC-274).

**Why the other options are wrong:**
- A: A backup restores old, still-buggy results; it does not recompute them.
- B: Leaving history unchanged would keep the bug in past results.
- C: Kappa has no separate batch layer; removing it is the point of the design.
- D: There is no speed layer in Kappa, and an hour would not fix history.

**Sources:** SRC-283, SRC-274. **Revisit:** m06_learning_notes.md Lesson 1.6.

### 18. IT-12017 · S1.B.4.06 · scenario · D4 / L4 · CHALLENGING

**Question.** A bank keeps raw call-centre audio and scanned documents in a data lake and copies curated tables into a separate warehouse for BI. Reports lag the lake by days and the copies drift apart. Which design addresses this most directly?

- A. Converting all audio and scans into star-schema tables
- B. A second data lake that mirrors the first one
- C. A lakehouse with transactions over lake storage
- D. Moving all BI reports onto the core OLTP database
- E. A larger data mart for each business unit

**Answer: C** (4-option form: D). A lakehouse with transactions over lake storage

**Explanation.** The lakehouse paper describes exactly this two-tier problem (lake and warehouse hard to keep consistent, warehouse data stale) and defines a lakehouse as low-cost, directly accessible storage with management features such as ACID transactions, versioning and indexing, so BI and data science can use one copy (SRC-276). Lakes hold unstructured data such as audio and images (SRC-279).

**Why the other options are wrong:**
- A: Star schemas suit structured facts, not raw audio and images.
- B: A mirror lake adds another copy without warehouse-style management.
- D: OLTP systems are built for transactions, not analytics, and do not hold audio.
- E: Data marts are warehouses for one business unit; they add more copies, not fewer.

**Sources:** SRC-276, SRC-279. **Revisit:** m06_learning_notes.md Lesson 1.1.
