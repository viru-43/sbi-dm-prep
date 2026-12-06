# Module M06: Batch and Real-Time Data Processing (learning notes)

**Course:** SBI Deputy Manager (Data Scientist) personal study course, Professional Knowledge paper
**Module:** M06. Position 6 of 21 in the canonical order; in Phase 2 of the recommended study sequence (see `course_structure.md` §5.2)
**Official scope:** Section i, subsection S1.B "Data and Database Basics": bullet S1.B.4 (9 microtopics)
**Version:** module v1 (draft), 5 December 2026. Built to the M09 pilot v1.1 standard. Fast-moving facts are dated "as of 2026-12-05".
**Status:** DRAFT_FOR_REVIEW. The academic package v1.1.1 governs. The official SBI syllabus (SRC-001) is the final authority.

---

## How to use these notes

1. **No prerequisite module is needed.** The package prerequisite graph gives S1.B.4 no prerequisite bullet. Every term this module uses (database, transaction, table, log) is explained here from zero. You do not need to have studied M05 first.
2. **Study one lesson at a time.** Each lesson is one microtopic and carries its ID, for example `S1.B.4.02`. Each lesson tells you what to learn, explains the idea, works an example, and ends with exam takeaways.
3. **Finish the unit.** The unit (one official bullet) ends with a comparison table, misconceptions, banking applications and a revision summary.
4. **Only then practise.** Open `m06_practice_questions.json` and take practice set PS-M06-U1. Check answers in `m06_answer_key.md` only after you finish the set.
5. **Log every miss** with an error tag (`CONCEPT_GAP`, `CONFUSION_BETWEEN_SIMILAR_TERMS`, `MISREAD_QUESTION`, `CALCULATION_SLIP`, `TIME_PRESSURE_GUESS`, `OVERTHINKING_CHANGED_CORRECT`, `OUT_OF_SYLLABUS_UNKNOWN`). These tags come from `revision_rules.json`.

**References to other modules.** When a lesson mentions another module (for example "SQL in M05" or "model monitoring in M21"), it is a pointer for context only. Nothing here requires you to study another module first.

### Label legend

Every block of teaching text carries one of these labels, so you can always tell what is sourced and what is the author's explanation.

| Label | Meaning |
|---|---|
| `[FACT · SRC-xxx]` | Stated in the cited source, which was actually inspected. IDs resolve in `academic-handoff/source_register.csv` or, for SRC-270 onward, in `m06_source_additions.csv` until they are merged. |
| `[EXPLANATION]` | The author's teaching explanation. It is consistent with the cited sources, but the wording, analogy or simplification is the author's own. |
| `[ILLUSTRATIVE]` | An invented example: the numbers, banks and scenarios are made up for teaching. They are not real data or claims about SBI. |
| `[DERIVED]` | Arithmetic on sourced numbers. |
| `[VERSIONED as of 2026-12-05]` | A fast-moving fact (product features, version numbers). Re-check before relying on it. |
| `[DESIGN]` | A course choice, not a fact about the exam. |
| `[HYPOTHESIS]` | An untested inference about the SBI exam. |
| `[FLAG]` | The point is not fully supported by an inspected source. Treat it with caution. |

**Classification badges.** Each lesson heading shows the package classification: `EXPLICIT` (term named in the DM bullet), `IMPLIED` (a necessary part of a named term), `SUPPORTING` (needed background, not named for DM), and `OPTIONAL · MANAGER SYLLABUS` (named only in the Manager syllabus). This module also has one **enrichment** microtopic (beyond the DM syllabus), shown in an optional box with no practice questions.

**How the sources were read.** `[DESIGN]` New sources for this module (SRC-270 to SRC-283) were read with a web-fetch tool that returns quoted passages and a summary of the page, not a line-by-line reading of the full page. Each source's register entry says which parts were read. Only statements found in those passages are labelled FACT.

### Exam facts that frame this module

- `[FACT · SRC-001]` The Professional Knowledge paper has 60 questions, 100 marks and 75 minutes. Section i (Programming, Data Science & Machine Learning Fundamentals) has 15 questions and 25 marks. There is no negative marking and no calculator.
- `[FACT · research_findings.md §3]` External papers touch this bullet only through related topics (OLAP cube operations in GATE DA 2025 and 2026, HDFS suitability in ISRO 2023). They are pattern evidence only, not answer keys.
- `[HYPOTHESIS]` DM questions on this bullet are likely to be definitional and comparative (batch vs stream, ETL vs ELT, OLTP vs OLAP, Lambda vs Kappa). This module still teaches up to the L4 ceilings in `microtopics.csv`, because those ceilings are the package rule.
- `[DESIGN]` SBI publishes no topic weightage. Nothing in these notes claims how many questions a topic will get.

---

## Module map

| Unit | Official bullet (verbatim, SRC-001) | Lessons (microtopic IDs, in teaching order) | Est. minutes (package) |
|---|---|---|---|
| 1 | S1.B.4 "Batch and real-time data-processing concepts" | S1.B.4.06, (.09 optional), .01, .02, .03, .08, .04, .05, .07 | 141 |
| | **Total** | **9 microtopics**: 8 core (2 explicit, 6 implied), 1 optional enrichment (S1.B.4.09) | **141** (135 core + 6 optional) |

`[DESIGN]` **Why this teaching order differs from ID order.** Batch jobs and streams move data from one kind of system to another, so the module starts with where data lives (OLTP systems, warehouses, lakes, lakehouses: `S1.B.4.06`). Batch (`.01`) and streaming (`.02`) follow, then the two ways of building a stream engine (`.03`), then change data capture (`.08`), which feeds streams from databases. The architectures that combine batch and streaming (`.04`) come after both are understood, then the named tools (`.05`), and finally the machine-learning use of the same idea: batch scoring vs real-time inference (`.07`). IDs are unchanged.

`[DESIGN]` **Prerequisites statement.** The package prerequisite graph (`official_syllabus.json` → `prerequisite_graph_design_D03`) lists no prerequisite for S1.B.4. Lesson 1.8 uses the words "model", "prediction" and "feature"; each is defined where it is used. M07 teaches them in full later, but you do not need M07 for this module.

`[DESIGN]` Suggested schedule at 15.5 hours a week: the unit over 4 weekday lesson blocks of about 35 minutes, then the practice set (17 items, about 21 minutes) in a practice block.

---
## Unit 1. Batch and real-time data-processing concepts (S1.B.4)

**Official bullet (verbatim, SRC-001):** "Batch and real-time data-processing concepts"

### Unit learning objectives

By the end of this unit you should be able to:

1. Tell an operational (OLTP) system from an analytical (OLAP) one, and a data warehouse from a data lake and a lakehouse.
2. Explain batch processing, and the difference between ETL and ELT.
3. Explain stream processing, events, latency and the three common window types (tumbling, sliding, session).
4. Compare micro-batch and record-at-a-time ("true") streaming engines.
5. Explain change data capture and why log-based CDC is preferred to polling.
6. Compare the Lambda and Kappa architectures.
7. Match Apache Spark, Kafka, Flink and Airflow to what each one does.
8. Choose between batch scoring and real-time inference for a business problem.

### The big picture

```mermaid
flowchart LR
    A[Operational systems OLTP: core banking, cards, UPI] -->|nightly extract| B[Batch: ETL or ELT job]
    A -->|every change as an event| C[CDC / event stream: Kafka]
    B --> D[Warehouse / lake / lakehouse OLAP]
    C --> E[Stream processor: Flink, Spark Structured Streaming]
    E --> F[Real-time view, alerts, online model scoring]
    E --> D
    D --> G[Reports, model training, batch scoring]
    H[Scheduler: Airflow] -.orchestrates.-> B
```

`[EXPLANATION]` Read this diagram from the left. Operational systems record each transaction. Data leaves them by two routes: in **batches** on a schedule (top path) or **continuously** as a stream of events (lower path). Batches land in analytical stores for reports and model training. Streams are processed within seconds or less for alerts and real-time decisions, and usually also land in the analytical store. Each lesson below zooms in on one box.

---

### Lesson 1.1 · S1.B.4.06 · OLTP vs OLAP; data warehouse vs data lake vs lakehouse · `IMPLIED` · P2 · max L4

**Learning objectives**
- Tell OLTP from OLAP by purpose, data, query type and response time.
- Define a data warehouse, a data mart, a data lake and a lakehouse.
- Choose a storage pattern for a given analytical need (L4).

**Concept**

`[FACT · SRC-275]` OLTP (online transaction processing) "stores and updates transactional data reliably and efficiently in high volumes". OLAP (online analytical processing) "combines and groups the data so you can analyze it from different points of view". The primary purpose of OLAP is to analyse aggregated data; the primary purpose of OLTP is to process database transactions.

`[FACT · SRC-275]` Further differences in that comparison: OLAP uses historical and aggregated data from multiple sources, OLTP uses real-time transactional data from a single source; OLAP uses star, snowflake or other analytical schemas, OLTP uses normalised or denormalised models; OLAP response times are typically seconds or minutes, OLTP response times typically milliseconds; OLAP data is loaded in large batches (daily to monthly), OLTP updates happen in real time. OLTP databases can be one of several sources for an OLAP system.

`[EXPLANATION]` A **transaction** here means a small unit of work that must succeed completely or not at all, such as "debit account A by ₹500 and credit account B by ₹500". OLTP systems are built for many such small reads and writes at once. OLAP systems are built for a few large questions over a lot of history, such as "total card spend by state and month for the last three years".

`[FACT · SRC-279]` A **data warehouse** "stores data in a structured format. It is a central repository of preprocessed data for analytics and business intelligence." A **data mart** is "a data warehouse that serves the needs of a specific business unit". A **data lake** is "a central repository for raw data and unstructured data." Warehouse schemas are usually designed before loading; a data lake's schema is written at the time of analysis (**schema-on-read**). A lake holds structured, semi-structured and unstructured data; warehouse data is highly curated, "the central version of the truth".

`[FACT · SRC-276]` The lakehouse paper (Armbrust et al., CIDR 2021) defines a **lakehouse** as "a data management system based on low-cost and directly-accessible storage" that also provides database-management features such as ACID transactions, data versioning and indexing. It describes the older two-tier design (a lake feeding a separate warehouse) as hard to keep consistent, with warehouse data stale compared to the lake, and proposes a transactional metadata layer over open file formats on object storage (for example Delta Lake over Parquet files).

**How it works**

| | OLTP database | Data warehouse (OLAP) | Data lake | Lakehouse |
|---|---|---|---|---|
| Main job | Record transactions | Analyse curated history | Store everything raw, cheaply | Lake storage with warehouse-style management |
| Data | Current, one application | Structured, cleaned, many sources | Structured, semi-structured, unstructured | All types |
| Schema | Fixed, normalised | Designed before loading (schema-on-write) | Applied when read (schema-on-read) | Tables defined over open files |
| Typical query | Read or update one customer's record | Aggregate over millions of rows | Data science, exploration, ML training | Both BI and ML on one copy |
| Response time | Milliseconds | Seconds to minutes | Varies | Varies |

`[EXPLANATION]` Sources: SRC-275, SRC-279, SRC-276; the table is the author's arrangement.

**Worked example** `[ILLUSTRATIVE]`

A bank wants (a) the core banking system to post 2,000 transfers a second, (b) a monthly board report of deposits by branch, and (c) a fraud team that trains models on transaction history plus scanned documents and call-centre audio.
- (a) is OLTP: small, fast, many concurrent writes.
- (b) is OLAP on a warehouse: curated, structured, aggregated.
- (c) needs raw and unstructured data, so a lake, or a lakehouse if the bank also wants warehouse-style reliability and BI on the same data.

**Key terms**

| Term | Meaning |
|---|---|
| OLTP | Systems that process many small transactions in real time |
| OLAP | Systems that analyse aggregated, historical data from many sources |
| Data warehouse | Central store of structured, preprocessed data for analytics and BI |
| Data mart | A warehouse (or subset) serving one business unit |
| Data lake | Central store for raw and unstructured data; schema-on-read |
| Lakehouse | Low-cost, directly accessible storage plus transactions, versioning and indexing |
| Schema-on-write / schema-on-read | Structure enforced when data is loaded / applied only when data is queried |

**Common mistakes**
- Running heavy analytical reports directly on the OLTP database. It competes with live transactions; analytics normally runs on a separate OLAP store fed from OLTP.
- Thinking a data lake is "a bigger warehouse". The difference is curation and schema timing, not size.
- Thinking a lakehouse is two systems. `[FACT · SRC-276]` It is one system that adds management features over lake storage, proposed to replace the two-tier lake-plus-warehouse design.

**Exam takeaways**
- OLTP = transactions, current data, milliseconds. OLAP = analysis, historical aggregated data, seconds to minutes.
- Warehouse = structured, curated, schema-on-write. Lake = raw, any format, schema-on-read. Lakehouse = lake storage + ACID transactions and versioning.
- A data mart is a warehouse scoped to one business unit.

> **Optional · Beyond syllabus · S1.B.4.09 · Data warehouse schemas (star, snowflake) and OLAP operations** · `ENRICHMENT` · P4 · recognition only (max L2)
>
> This topic is **beyond the DM syllabus** (classified ENRICHMENT in the package). It is **not required for DM readiness**, carries no DM practice questions, and is excluded from the readiness score. It appears here because the GATE DA papers analysed in the package test it, and because it explains the "star schema" mentioned above.
>
> `[FACT · SRC-281]` In a **star schema**, model tables are classified as either dimension or fact. **Fact tables** store observations or events (for example sales orders) with dimension key columns and numeric measure columns. **Dimension tables** describe business entities (products, people, places, time). A **snowflake dimension** is a set of normalised tables for a single business entity.
> `[EXPLANATION]` OLAP operations, in one line each: **roll-up** aggregates to a coarser level (day → month); **drill-down** goes to a finer level (month → day); **slice** fixes one dimension to one value; **dice** selects a sub-cube on two or more dimensions; **pivot** rotates the view (swaps rows and columns).
> Recognition-level takeaway: star = one fact table surrounded by denormalised dimensions; snowflake = dimensions normalised into several tables.

---

### Lesson 1.2 · S1.B.4.01 · Batch processing: ETL vs ELT, scheduled jobs, high throughput/high latency · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Define batch processing and explain its throughput and latency profile.
- Explain ETL and ELT and where the transformation happens in each.
- Decide when batch processing is the right choice (L4).

**Concept**

`[FACT · SRC-283]` Big data workloads include "batch processing of big data sources at rest". Because datasets are large, a solution often processes data files with long-running batch jobs to filter, aggregate and otherwise prepare data for analysis; these jobs usually read source files, process them and write the output to new files.

`[EXPLANATION]` **Batch processing** collects data over a period and processes it all together in one job, usually on a schedule (every night, every hour, at month end). Because the whole batch is processed in one go, the system can be tuned to process a very large volume per unit of time (**high throughput**). The price is that a result is only as fresh as the last run: data that arrived just after the 1 a.m. run waits until the next night (**high latency**).

`[FACT · SRC-056]` ETL (extract, transform, load) and ELT (extract, load, transform) are two data-processing approaches for analytics. In ETL the data is transformed on a secondary processing server before loading. In ELT the raw data is loaded "in its natural state into a data warehouse or data lake" and transformation takes place in the target system. The comparison says ELT is faster than ETL because loading comes first and transformation runs in parallel in the destination; ETL is best suited to structured data, while ELT also accepts unstructured formats. For privacy, ETL often relies on custom steps such as masking personal data before loading.

**How it works**

```text
ETL:  sources --extract--> staging server --transform (clean, join, mask)--> warehouse (only clean data lands)
ELT:  sources --extract--> warehouse / lake (raw lands first) --transform with SQL inside the target--> curated tables
```

`[EXPLANATION]` A batch job is usually started by a **scheduler** at a fixed time or after another job finishes. Lesson 1.7 names Apache Airflow as a common tool for scheduling and monitoring such jobs.

**Worked example** `[ILLUSTRATIVE]`

A bank's regulatory return needs the day's closing balances of all accounts, cleaned and with personal data masked, by 9 a.m. the next day.
- Freshness needed: once a day. Batch is enough.
- ETL fits if the bank wants personal data masked **before** it ever lands in the analytics store.
- ELT fits if the target is a scalable cloud warehouse or lakehouse that can run the transformations itself and the raw data may be kept there under access controls.

**Key terms**

| Term | Meaning |
|---|---|
| Batch processing | Processing a bounded set of collected data in one job, usually on a schedule |
| Throughput | Amount of data processed per unit time |
| Latency | Delay between an event happening and its result being available |
| ETL | Extract → transform (on a separate server) → load |
| ELT | Extract → load raw → transform inside the target warehouse or lake |
| Scheduled job | A job triggered by time or by the completion of another job |

**Common mistakes**
- Mixing up the letters. In ELT the **L** comes before the **T**: load raw first, transform later inside the target.
- Thinking batch means "slow software". Batch systems often process enormous volumes quickly; their results are simply not continuous.
- Choosing streaming for a once-a-day report. If the business needs a daily answer, batch is simpler and cheaper.

**Exam takeaways**
- Batch = bounded data, scheduled, high throughput, high latency.
- ETL transforms before loading; ELT loads raw then transforms in the target.
- Choose batch when results are needed periodically, not within seconds.

---

### Lesson 1.3 · S1.B.4.02 · Real-time / stream processing: events, low latency, windowing (tumbling, sliding, session) · `EXPLICIT` · P1 · max L3

**Learning objectives**
- Define an event and a stream, and explain why streams need windows.
- Distinguish tumbling, sliding and session windows.
- Assign events to windows in a small example (L3).

**Concept**

`[FACT · SRC-272]` "An event records the fact that 'something happened' in the world or in your business." In Kafka an event has a key, a value, a timestamp and optional headers. Event streaming means publishing and subscribing to streams of events, storing them durably, and processing them as they occur or retrospectively.

`[FACT · SRC-280]` "Unbounded streams have a start but no defined end", so their events must be processed as they arrive. "Bounded streams have a defined start and end", and processing a bounded stream is also called batch processing.

`[EXPLANATION]` **Stream processing** handles each event (or a small group of events) soon after it arrives, so results are available with **low latency**: seconds or less instead of hours. Because an unbounded stream never ends, you cannot compute "the total" of it. Instead you compute totals over **windows**, finite slices of the stream.

`[FACT · SRC-270]` "Windows are at the heart of processing infinite streams." Apache Flink's window documentation defines:
- **Tumbling windows:** each element is assigned to a window of a specified size; tumbling windows have a fixed size and do not overlap.
- **Sliding windows:** windows of fixed length plus a **slide** parameter that controls how often a new window starts; "sliding windows can be overlapping if the slide is smaller than the window size", so one element can belong to several windows.
- **Session windows:** "do not overlap and do not have a fixed start and end time"; a session window closes when it receives no elements for a set period (the **session gap**).

**How it works**

```text
Time (minutes):  0    1    2    3    4    5    6    7    8    9    10
Tumbling 5 min:  [-------- W1 --------)[-------- W2 --------)
Sliding 5 min,   [-------- W1 --------)
 slide 1 min:         [-------- W2 --------)
                           [-------- W3 --------)  ... (overlapping)
Session gap 3:   events at 0,1,2 ......(gap > 3)...... events at 7,8 -> two sessions
```

**Worked example** `[ILLUSTRATIVE]`

Card transactions for one customer arrive at minutes 0, 1, 2, 7 and 8.
- **Tumbling, 5 minutes** (windows [0,5) and [5,10)): counts are 3 and 2. Each event is in exactly one window.
- **Sliding, size 5, slide 1:** the window [0,5) holds 3 events, [3,8) holds 1 (minute 7), [4,9) holds 2. Event 7 appears in several windows.
- **Session, gap 3 minutes:** 0, 1, 2 form one session (no gap longer than 3). The next event (7) comes 5 minutes after 2, so a new session starts: {7, 8}. Two sessions.

A fraud rule such as "more than 3 transactions in any 5-minute period" needs a **sliding** window, because a burst that straddles a tumbling boundary would be split and missed.

**Key terms**

| Term | Meaning |
|---|---|
| Event | A record that something happened, with a timestamp |
| Stream (unbounded) | A sequence of events with a start but no defined end |
| Low latency | Results available soon (seconds or less) after events arrive |
| Tumbling window | Fixed size, no overlap; each event in exactly one window |
| Sliding window | Fixed size plus slide; overlapping when slide < size |
| Session window | Variable length; closes after a gap of inactivity |

**Common mistakes**
- Thinking a sliding window never overlaps. It overlaps whenever the slide is smaller than the window size; with slide = size it behaves like a tumbling window.
- Thinking session windows have a fixed length. They grow while events keep arriving and close only after the inactivity gap.
- Thinking streaming means "no storage". `[FACT · SRC-272]` Kafka stores streams durably; events are not deleted after consumption.

**Exam takeaways**
- Streams are unbounded; windows make them finite.
- Tumbling = fixed, non-overlapping. Sliding = fixed, overlapping. Session = gap-based, variable length.
- Use streaming when the decision must be made within seconds (fraud, alerts).

---

### Lesson 1.4 · S1.B.4.03 · Micro-batch vs true streaming · `IMPLIED` · P2 · max L4

**Learning objectives**
- Explain how a micro-batch engine processes a stream.
- Contrast micro-batch with record-at-a-time ("true" or continuous) streaming on latency and guarantees.
- Choose between them for a requirement (L4).

**Concept**

`[FACT · SRC-271]` Spark Structured Streaming is "a scalable and fault-tolerant stream processing engine built on the Spark SQL engine". By default its queries are processed by a **micro-batch** engine "which processes data streams as a series of small batch jobs thereby achieving end-to-end latencies as low as 100 milliseconds and exactly-once fault-tolerance guarantees". Since Spark 2.3 a **Continuous Processing** mode "can achieve end-to-end latencies as low as 1 millisecond with at-least-once guarantees".

`[FACT · SRC-280]` Apache Flink is "a framework and distributed processing engine for stateful computations over unbounded and bounded data streams". Its tasks keep state in memory (spilling to disk-based structures when large) and compute against local state, which gives "very low processing latencies"; state is checkpointed to durable storage for exactly-once state consistency after failures.

`[EXPLANATION]` Two ways to build a stream engine:
- **Micro-batch:** collect the events of a short interval (for example the last few hundred milliseconds), then run a small batch job on them. Simple to reason about and reuses batch machinery, but the latency can never be lower than the batch interval plus the job overhead.
- **Record-at-a-time ("true" streaming):** each event flows through the operators as soon as it arrives. Lower latency is possible, at the cost of more complex state and fault-tolerance handling.

`[EXPLANATION]` **Delivery guarantees in one line each:** *at-least-once* means no event is lost but some may be processed twice after a failure; *exactly-once* means each event affects the result exactly once even after failures. The Spark figures above show the trade-off the engine designers made: the micro-batch mode offers exactly-once with about 100 ms latency, the continuous mode about 1 ms with at-least-once.

**Worked example** `[ILLUSTRATIVE]`

| Requirement | Better fit | Why |
|---|---|---|
| Dashboard of UPI volumes refreshed every 2 seconds | Micro-batch | Sub-second latency not needed; exactly-once counts are attractive |
| Card authorisation fraud check that must answer inside the payment flow | Record-at-a-time | Every millisecond counts |
| Hourly reconciliation report | Neither: plain batch | Freshness of one hour does not need a stream engine |

**Key terms**

| Term | Meaning |
|---|---|
| Micro-batch | Stream processed as a series of small batch jobs |
| Record-at-a-time / continuous | Each event processed as it arrives |
| Exactly-once | Each event affects results once, even after failure |
| At-least-once | No loss, but duplicates possible after failure |
| Stateful processing | The engine keeps running state (counts, windows) between events |

**Common mistakes**
- Calling micro-batch "not streaming". It is a way of implementing stream processing; its latency floor is the interval.
- Treating the 100 ms and 1 ms figures as universal. `[VERSIONED as of 2026-12-05]` They are what the Spark guide states for its two modes ("as low as"), not guarantees for every engine or workload.
- Assuming lower latency always wins. Exactly-once results and simpler operations may matter more.

**Exam takeaways**
- Micro-batch = small batches at short intervals; latency ≥ interval. Spark Structured Streaming uses it by default.
- True streaming = per-event processing; lowest latency. Flink is the usual example; Spark also has a continuous mode.
- Choose by the latency the business truly needs and the guarantee it requires.

---

### Lesson 1.5 · S1.B.4.08 · Change data capture (CDC) concept · `IMPLIED` · P2 · max L2

**Learning objectives**
- Define change data capture.
- Explain why log-based CDC is preferred to polling a table.

**Concept**

`[EXPLANATION]` Every serious database keeps a **transaction log**: an ordered record of every insert, update and delete it commits, kept so the database can recover after a crash and copy itself to replicas. **Change data capture (CDC)** means detecting each change made to a source database and passing it on as an event, so that other systems (a warehouse, a search index, a fraud engine) stay in step without copying whole tables.

`[FACT · SRC-278]` Debezium is "a set of source connectors for Apache Kafka Connect"; each connector reads changes from one database using that database's change-data-capture features (for example the MySQL binlog or a PostgreSQL logical replication stream) and captures each row-level change in each table as a change event record. Compared with polling or dual writes, log-based CDC captures all data changes, produces events with very low delay without the CPU cost of frequent polling, needs no change to the data model (such as a "Last Updated" column), captures deletes, and can capture the old record state and metadata such as the transaction ID.

**How it works**

```text
Polling (query-based):  every 10 min: SELECT * FROM accounts WHERE last_updated > :last_run
   - misses deletes, misses rows changed twice between polls, loads the database
Log-based CDC:          read the database's transaction log -> one event per insert/update/delete -> Kafka topic
   - every change, in commit order, low delay, deletes included
```

**Worked example** `[ILLUSTRATIVE]` A customer's mobile number is updated twice within five minutes and then an old nominee record is deleted. A 10-minute polling job sees only the final mobile number and never sees the delete. Log-based CDC emits three events (update, update, delete) in order, so the KYC data in the analytics store and the fraud engine both stay correct.

**Key terms**

| Term | Meaning |
|---|---|
| Change data capture | Capturing each insert, update and delete in a source database as an event |
| Transaction log | The database's ordered record of committed changes |
| Log-based CDC | CDC that reads the transaction log |
| Polling / query-based CDC | Repeatedly querying for rows changed since the last run |

**Common mistakes**
- Thinking CDC copies the full table each time. It sends only the changes.
- Thinking polling sees deletes. A deleted row is gone and cannot be found by a query on the table.

**Exam takeaways**
- CDC = stream of row-level changes from a database.
- Log-based CDC: all changes, low delay, deletes captured, no schema change, little load. Debezium is a well-known open-source example.

---

### Lesson 1.6 · S1.B.4.04 · Lambda vs Kappa architecture · `IMPLIED` · P2 · max L4

**Learning objectives**
- Describe the three layers of the Lambda architecture.
- Describe the Kappa architecture and how it reprocesses data.
- Choose between them for a scenario (L4).

**Concept**

`[FACT · SRC-283]` In the **Lambda architecture**, a **batch layer** (cold path) stores all incoming data in raw form and runs batch processing, producing a batch view. A **speed layer** (hot path) analyses data in real time; it is designed for low latency, at the expense of accuracy. The batch layer feeds a **serving layer** that indexes the batch view for querying, and the speed layer updates the serving layer with incremental updates from the most recent data. The raw data in the batch layer is immutable: new data is appended, and changes are stored as new time-stamped event records, which allows recomputation over the full history. A drawback is complexity: processing logic appears in two places, via different frameworks.

`[FACT · SRC-283]` The **Kappa architecture** has the same goals, but "all data flows through a single path via a stream processing system". Events are ingested into a distributed, fault-tolerant unified log; to recompute the whole dataset you **replay the stream**.

`[FACT · SRC-274]` Jay Kreps' 2014 essay "Questioning the Lambda Architecture" argued that "maintaining code that needs to produce the same result in two complex distributed systems" is the core problem with Lambda. He proposed keeping the full input history in a log such as Kafka, and reprocessing by running a second instance of the same stream job from the start of the retained log into a new output table, then switching the application to the new table once it catches up. He wrote: "Maybe we could call this the Kappa Architecture".

**How it works**

```text
Lambda:  events --> batch layer (all history, recompute) --> serving layer <-- speed layer (recent, approximate) <-- events
         query = merge(batch view, real-time view)          two codebases

Kappa:   events --> durable log (Kafka) --> one stream job --> serving table
         reprocess = replay the log with a new job version   one codebase
```

**Worked example** `[ILLUSTRATIVE]`

A bank needs a customer-360 balance view that is up to date within seconds, and must be able to recompute it after a bug fix.
- **Lambda:** nightly batch recomputes exact balances from all history; a speed layer adds today's transactions. Two codebases must agree.
- **Kappa:** one stream job computes balances from the transaction log; after a bug fix, a second job replays the log into a new table and the application switches over. Requires the log to retain enough history.
- If the team cannot keep enough history in the log, or the batch computation is very different from the streaming one, Lambda may still be the practical choice.

**Key terms**

| Term | Meaning |
|---|---|
| Batch layer (cold path) | Stores immutable raw data; accurate, slow recomputation |
| Speed layer (hot path) | Low-latency processing of recent data; may be less accurate |
| Serving layer | Answers queries by combining batch and real-time views |
| Kappa architecture | Single stream path; reprocess by replaying the log |
| Replay | Re-reading retained events from the start to recompute results |

**Common mistakes**
- Thinking Kappa has no history. It depends on keeping history in the log so it can be replayed.
- Thinking Lambda's speed layer replaces the batch layer. Both run; the batch layer later corrects the speed layer's approximate results.

**Exam takeaways**
- Lambda = batch + speed + serving; accurate and fresh, but two codebases.
- Kappa = stream only; reprocess by replaying a retained log; one codebase.
- The term "Kappa" comes from Jay Kreps (2014).

---

### Lesson 1.7 · S1.B.4.05 · Tool awareness: Apache Spark, Apache Kafka, Apache Flink, Apache Airflow · `IMPLIED` · P2 · max L2

**Learning objectives**
- State in one line what each of the four tools does.
- Match a tool to a role in a pipeline.

**Concept**

`[FACT · SRC-282]` Apache Spark "is a multi-language engine for executing data engineering, data science, and machine learning on single-node machines or clusters". It unifies batch and real-time stream processing, runs distributed SQL queries, and scales machine-learning training to clusters. `[FACT · SRC-271]` Its stream API, Structured Streaming, is built on the Spark SQL engine and uses micro-batches by default.

`[FACT · SRC-272]` Apache Kafka is an event-streaming platform with three capabilities: to publish (write) and subscribe to (read) streams of events; to store streams of events durably and reliably; and to process streams of events as they occur or retrospectively. Producers write events, consumers read them, and the two are fully decoupled. Events are organised in **topics** (like folders), and a topic is **partitioned** across brokers. Events with the same key go to the same partition, and consumers read a partition's events in exactly the order they were written. Events are not deleted after consumption; they are kept for a configurable retention period.

`[FACT · SRC-280]` Apache Flink is a framework and distributed processing engine for stateful computations over unbounded and bounded data streams.

`[FACT · SRC-273]` Apache Airflow is "an open-source platform for developing, scheduling, and monitoring batch-oriented workflows". A workflow is a **DAG** (a directed acyclic graph of tasks with their dependencies and schedule), and workflows are defined in Python code. Airflow "is not intended for continuously running, event-driven, or streaming workloads"; it often works alongside streaming systems such as Kafka.

**How it works**

| Tool | Role in one word | Batch or stream | Typical use |
|---|---|---|---|
| Kafka | Transport and storage of events | Stream (durable log) | Carry card, UPI or CDC events between systems |
| Flink | Stream processor | Stream first (also bounded data) | Low-latency stateful processing, windows |
| Spark | General processing engine | Batch and stream (micro-batch) | Large ETL jobs, SQL, ML training |
| Airflow | Orchestrator / scheduler | Batch workflows | Run the nightly ETL steps in order, retry failures |

**Worked example** `[ILLUSTRATIVE]` In a fraud pipeline: CDC and payment events go into **Kafka**; **Flink** computes per-card sliding-window features in real time; every night **Airflow** triggers a **Spark** job that rebuilds training data and features from the lake.

**Key terms**

| Term | Meaning |
|---|---|
| Topic / partition (Kafka) | Named stream of events / ordered shard of a topic |
| Producer / consumer | Writes events / reads events |
| DAG (Airflow) | Workflow of tasks with dependencies, no cycles |
| Orchestration | Deciding what runs when, in which order, with retries |

**Common mistakes**
- Calling Kafka a stream processor only. Its core is publishing, durable storage and subscription; processing is one of three capabilities.
- Using Airflow to process events in real time. It schedules batch-oriented workflows; it does not run continuous streaming workloads.
- Thinking Spark is batch only. It also does streaming (micro-batch by default).

**Exam takeaways**
- Kafka = durable, partitioned event log (publish/subscribe). Flink = stateful stream processing. Spark = unified batch and stream engine with SQL and ML. Airflow = schedules and monitors batch workflows as Python DAGs.

---

### Lesson 1.8 · S1.B.4.07 · Batch scoring vs real-time (online) inference (e.g., overnight credit scoring vs real-time fraud scoring) · `IMPLIED` · P2 · max L4 · banking context

**Learning objectives**
- Define batch (static, offline) inference and real-time (dynamic, online) inference.
- List the trade-offs of each.
- Choose the right serving mode for a banking use case (L4).

**Concept**

`[EXPLANATION]` A trained machine-learning **model** takes input values (**features**, for example income, credit history, transaction amount) and returns a **prediction** (a score or class). Using a trained model to make predictions is called **inference** or **scoring**. M07 teaches how models are trained; here you only need the idea that a model turns features into a score.

`[FACT · SRC-277]` In **static inference** (offline, batch), "the model makes predictions on a bunch of common unlabeled examples and then caches those predictions somewhere". In **dynamic inference** (online, real-time), "the model only makes predictions on demand, for example, when a client requests a prediction".

`[FACT · SRC-277]` Trade-offs listed by Google's Machine Learning Crash Course: static inference has less concern about inference cost and allows post-verification of predictions before they are pushed, but it can only serve cached predictions, so uncommon inputs may have no prediction, and update latency is likely hours or days. Dynamic inference can predict for any new item as it arrives (good for the long tail), but it is compute-intensive and latency-sensitive, which may limit model complexity, and monitoring needs are more intensive.

**How it works**

```text
Batch scoring:     nightly job: for every customer -> features from warehouse -> model -> score table
                   app at 9 a.m. looks up yesterday's score (fast lookup, may be stale)
Online inference:  request arrives -> fetch fresh features (some computed by a stream job) -> model -> score in milliseconds
```

**Worked example** `[ILLUSTRATIVE]`

| Use case | Serving mode | Reason |
|---|---|---|
| Pre-approved personal-loan offers for all salaried customers, refreshed monthly | Batch scoring | All customers are known in advance; scores can be checked before use; freshness of a month is fine |
| Card transaction fraud score before authorisation | Online inference | The input (this transaction) did not exist until now, and a decision is needed in milliseconds |
| Overnight credit-limit review of the whole card portfolio | Batch scoring | Scheduled, high volume, no real-time decision |
| Credit decision on a new loan application at a branch | Online inference (often) | The applicant's data is new; the officer is waiting |

**Key terms**

| Term | Meaning |
|---|---|
| Inference / scoring | Using a trained model to make predictions |
| Batch (static, offline) inference | Precompute predictions for known inputs on a schedule and cache them |
| Online (dynamic, real-time) inference | Compute a prediction on demand for each request |
| Long tail | Rare inputs that a precomputed cache will not cover |

**Common mistakes**
- Thinking batch scoring is always cheaper. It avoids per-request serving, but scoring everyone nightly can waste work on customers who never use the score.
- Choosing online inference without asking whether the input is known in advance. If it is (all existing customers), batch is simpler.
- Forgetting that online inference needs fresh features. A real-time model fed with yesterday's features is not really real-time.

**Exam takeaways**
- Batch scoring: known population, scheduled, cached, can be verified, may be stale.
- Online inference: new inputs, on demand, low latency, compute-intensive, harder to monitor.
- Fraud at authorisation → online; portfolio-wide credit scoring → batch.

---

### Unit 1 comparisons

| Commonly confused pair | Difference |
|---|---|
| Batch vs stream processing | Bounded data on a schedule, high latency vs unbounded events processed continuously, low latency (SRC-280) |
| ETL vs ELT | Transform before loading on a separate server vs load raw, transform inside the target (SRC-056) |
| OLTP vs OLAP | Transactions, milliseconds, current data vs analysis, seconds to minutes, historical aggregates (SRC-275) |
| Data warehouse vs data lake | Curated, structured, schema-on-write vs raw, any format, schema-on-read (SRC-279) |
| Data lake vs lakehouse | Raw files only vs raw files plus ACID transactions, versioning and indexing (SRC-276) |
| Tumbling vs sliding window | Non-overlapping vs overlapping when slide < size (SRC-270) |
| Sliding vs session window | Fixed length vs variable length closed by an inactivity gap (SRC-270) |
| Micro-batch vs true streaming | Small batches, latency ≥ interval vs per event, lowest latency (SRC-271, SRC-280) |
| Exactly-once vs at-least-once | Each event counted once vs no loss but possible duplicates (SRC-271) |
| Lambda vs Kappa | Batch + speed layers, two codebases vs single stream path with replay (SRC-283, SRC-274) |
| Kafka vs Airflow | Durable event log vs scheduler of batch workflows (SRC-272, SRC-273) |
| Polling vs log-based CDC | Periodic queries, misses deletes vs reads the transaction log, captures every change (SRC-278) |
| Batch scoring vs online inference | Precomputed, cached vs on demand, low latency (SRC-277) |

### Unit 1 misconceptions checklist

| Misconception | Correction |
|---|---|
| "Streaming data is not stored." | Kafka stores events durably; they are not deleted after consumption (SRC-272). |
| "ELT means the data is never transformed." | It is transformed, but after loading, inside the target. |
| "Micro-batch is not real stream processing." | It is one way to implement stream processing, with a latency floor equal to the interval. |
| "Kappa throws away history." | Kappa depends on a retained log so that it can replay history. |
| "Airflow is a streaming engine." | Airflow schedules batch-oriented workflows and is not intended for streaming workloads (SRC-273). |
| "Every model should be served in real time." | Batch scoring is simpler and verifiable when the inputs are known in advance (SRC-277). |
| "A data lake is just a big warehouse." | The difference is curation and schema-on-read, not size. |

### Banking applications `[ILLUSTRATIVE]`

| Scenario | Unit 1 concept | Sensible choice |
|---|---|---|
| End-of-day balances to the regulatory reporting warehouse | Batch, ETL with masking | Nightly ETL job scheduled by an orchestrator |
| Card fraud check during authorisation | Streaming, sliding windows, online inference | Kafka → stream processor → online model |
| Keep the CRM in step with core banking customer updates | CDC | Log-based CDC into Kafka, consumed by the CRM |
| Branch-wise deposit trends for the board | OLAP on a warehouse | Star-schema warehouse or lakehouse tables |
| Pre-approved loan offers each month | Batch scoring | Monthly scoring job; offers checked before release |
| Mobile-banking session analytics | Session windows | Group a user's taps into sessions closed after inactivity |

### Unit 1 revision summary

- **Where data lives:** OLTP (transactions, ms) feeds OLAP stores. Warehouse = curated, schema-on-write; lake = raw, schema-on-read; lakehouse = lake + transactions and versioning; data mart = one business unit.
- **Batch:** bounded data, scheduled, high throughput, high latency. ETL transforms before load; ELT loads raw and transforms in the target.
- **Stream:** unbounded events, low latency. Windows: tumbling (fixed, no overlap), sliding (overlap if slide < size), session (closes after an inactivity gap).
- **Engines:** micro-batch (small batches, latency ≥ interval; Spark default) vs record-at-a-time (lowest latency; Flink). Exactly-once vs at-least-once.
- **CDC:** each insert, update, delete as an event; log-based beats polling (deletes, every change, low load).
- **Architectures:** Lambda = batch + speed + serving (two codebases); Kappa = one stream path, reprocess by replay (Kreps, 2014).
- **Tools:** Kafka (durable event log), Flink (stateful streams), Spark (batch + stream + SQL + ML), Airflow (schedules batch DAGs).
- **ML serving:** batch scoring (known inputs, cached, verifiable) vs online inference (new inputs, on demand, low latency).

---

## Module M06 final revision sheet (one page)

| Topic | Remember |
|---|---|
| OLTP vs OLAP | Transactions, current, milliseconds vs analysis, historical aggregates, seconds to minutes |
| Warehouse / mart / lake / lakehouse | Curated + schema-on-write / one business unit / raw + schema-on-read / lake storage + ACID and versioning |
| Batch | Bounded, scheduled, high throughput, high latency |
| ETL vs ELT | Transform then load (separate server) vs load raw then transform in target |
| Event and stream | Something happened, with a timestamp; unbounded sequence of events |
| Windows | Tumbling fixed no overlap; sliding overlap when slide < size; session closes after inactivity gap |
| Micro-batch vs true streaming | Small batch jobs (Spark default, ~100 ms, exactly-once) vs per event (lowest latency) |
| CDC | Row-level changes as events; log-based captures deletes, all changes, low delay |
| Lambda | Batch layer (accurate) + speed layer (fast) + serving layer; duplicate logic |
| Kappa | Single stream path, durable log, reprocess by replay |
| Kafka | Publish/subscribe, durable storage, processing; topics, partitions, ordered per partition |
| Flink | Stateful computations over unbounded and bounded streams |
| Spark | Multi-language engine: batch, streaming, SQL, ML |
| Airflow | Develops, schedules, monitors batch-oriented workflows (Python DAGs); not for streaming |
| Batch scoring vs online inference | Precompute for known inputs vs on-demand for new inputs |

## Sources cited in this module

Existing register entries reused: SRC-001, SRC-056. New sources for this module: SRC-270 to SRC-283, listed in `m06_source_additions.csv` (to be merged into `academic-handoff/source_register.csv` by the register thread). See `m06_content_manifest.json` → `sources` for what each supports and how it was accessed.

*End of module M06 learning notes.*
