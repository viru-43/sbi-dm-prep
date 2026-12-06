# Module M20: Software Testing and Testing AI/GenAI Outputs (learning notes)

**Course:** SBI Deputy Manager (Data Scientist) personal study course, Professional Knowledge paper
**Module:** M20. Position 20 of 21 in the canonical order and in the recommended study sequence (Phase 2, after M19). It builds on APIs (M15), integration (M17), model evaluation (M07), LLM behaviour (M09), RAG (M10) and AI security (M19).
**Official scope:** Section iv "Security, Testing, Cloud & Deployment Basics", subsection S4.B "Software and AI Testing": bullets S4.B.1, S4.B.2 and S4.B.3 (24 microtopics, all taught as lessons: 16 explicit, 6 implied, 2 supporting)
**Version:** m20 v1 (draft), 5 December 2026. Fast-moving facts are dated "as of 2026-12-05".
**Status:** DRAFT_FOR_REVIEW. The academic package v1.1.1 governs content; the study-first policy (`policy/revision_rules_effective.json`) governs how you use it. The official SBI syllabus (SRC-001) is the final authority.

---

## How to use these notes

1. **Read the prerequisites recap (below).** It restates the API, model-evaluation and LLM ideas this module uses.
2. **Study one lesson at a time.** Unit 1 covers the testing lifecycle and the main kinds of testing. Unit 2 covers test cases, test data, defects and performance testing. Unit 3 covers testing machine-learning and GenAI outputs.
3. **Finish each unit.** Each unit ends with a comparison table, misconceptions, banking applications and a revision summary.
4. **Then practise that unit** (`PS-M20-U1`, `PS-M20-U2`, `PS-M20-U3` in `m20_practice_questions.json`). Check answers in `m20_answer_key.md` only after you finish.
5. **Log every miss** with an error tag (`CONCEPT_GAP`, `CONFUSION_BETWEEN_SIMILAR_TERMS`, `MISREAD_QUESTION`, `CALCULATION_SLIP`, `TIME_PRESSURE_GUESS`, `OVERTHINKING_CHANGED_CORRECT`, `OUT_OF_SYLLABUS_UNKNOWN`).

**References to other modules.** Mentions of other modules are pointers for context only. Ideas used from them are restated here first.

**Supporting lessons.** `S4.B.1.02` (SDLC models and where testing fits) and `S4.B.1.11` (test automation tool awareness: PyTest, Selenium, Postman, JMeter) are classified SUPPORTING in the package. They are taught at recognition level (max L2) with practice questions. The package notes that the tool names also appear in the Manager syllabus; because the package classifies the topic SUPPORTING, not MANAGER_ADJACENT, it is a normal lesson here.

**Terminology varies.** Testing vocabulary is not standardised across organisations. This module uses the ISTQB Foundation syllabus (SRC-629) as the reference vocabulary and flags where common usage differs (for example the six-phase "STLC", smoke vs sanity, and defect status names). Questions use the most widely shared meaning and avoid depending on one tool's labels.

### Label legend

Labels are the same as in M09: `[FACT · SRC-xxx]` (stated in an inspected source), `[EXPLANATION]` (the author's teaching explanation), `[ILLUSTRATIVE]` (invented example), `[DERIVED]` (arithmetic on sourced facts), `[VERSIONED as of 2026-12-05]` (fast-moving fact), `[DESIGN]` (a course choice), `[HYPOTHESIS]` (untested inference about the exam), `[FLAG]` (not fully supported; treat with caution). Badges: `EXPLICIT`, `IMPLIED`, `SUPPORTING`, `OPTIONAL · MANAGER SYLLABUS`.

**Source access note.** Sources are the ISTQB Certified Tester Foundation Level syllabus v4.0.1, university lecture slides on integration testing (Pezzè and Young), practitioner references (Atlassian, martinfowler.com, BrowserStack, Wikipedia), tool documentation (pytest, Selenium, Postman, Apache JMeter, Grafana k6, Bugzilla, WebKit), Google's SRE book, and research papers on behavioural testing (CheckList), red teaming, LLM-as-a-judge and hallucination. New sources were read through a web-fetch tool that returns an extract; quotes are as returned. The ISTQB syllabus was processed in two parts and its defect-management chapter was not reached, so defect topics rely on other sources. Access methods are in `m20_source_additions.csv`.

### Exam facts that frame this module

- `[FACT · SRC-001]` Section iv (Security, Testing, Cloud & Deployment Basics) has 10 questions and 17 marks. There is no negative marking and no calculator.
- `[FACT · external_question_analysis.csv]` Seven analysed external questions map to S4.B, all from NIELIT-run papers: four on SDLC models and process (ICERT 2023, mapped to S4.B.1.02 as related/supporting), two on test levels and integration testing (STQC 2021, S4.B.1.05), and one on cyclomatic complexity as white-box testing (ICERT 2023, S4.B.1.10). They are pattern evidence only: 4-option recognition questions on definitions and classification. None maps to S4.B.2 or S4.B.3.
- `[DESIGN]` SBI publishes no topic weightage. Nothing here claims how many questions a topic will get.

---

## Prerequisites recap

`[DESIGN]` The package lists no prerequisite bullets for S4.B. This module uses only these ideas:

| Idea used here | Short recap | Full lesson |
|---|---|---|
| API, endpoint, status code, JSON | `[EXPLANATION]` An API exposes operations at endpoints. A client sends an HTTP request and gets a response with a **status code** (2xx success, 4xx client error, 5xx server error) and usually a JSON body. A **schema** describes the fields and types a body must have. | M15, M17 |
| Hold-out test set | `[FACT · SRC-301]` Data is split into training, validation and test sets; the test set is used last to estimate performance on unseen data. | M07 |
| Accuracy, precision, recall | `[EXPLANATION]` Classification metrics computed by comparing predictions with true labels on a test set. | M07 |
| Temperature and sampling | `[FACT · SRC-107]` Temperature controls the randomness of a model's output; lower temperatures give more conservative, deterministic output. | M09 |
| RAG and groundedness | `[EXPLANATION]` Retrieval-augmented generation puts retrieved passages in the prompt; a **grounded** answer is supported by those passages. | M10 |
| Prompt injection, PII | `[EXPLANATION]` Prompt injection is untrusted text that steers a model; PII is personal data that identifies a person. | M19 |

If one of these still feels unclear, the recap is enough for this module.

---

## Module map

| Unit | Official bullet (verbatim, SRC-001) | Lessons (microtopic IDs, in teaching order) | Est. minutes (package) |
|---|---|---|---|
| 1 | S4.B.1 "Software-testing lifecycle; unit, functional, integration, API, regression and User Acceptance Testing" | S4.B.1.01, .02 (supporting), .03, .04, .05, .06, .07, .08, .09, .10, .11 (supporting) | 140 |
| 2 | S4.B.2 "Test cases, test data, defect lifecycle and basic performance testing" | S4.B.2.01, .02, .03, .04, .05, .06 | 85 |
| 3 | S4.B.3 "Testing AI/ML and GenAI outputs for quality, relevance, groundedness, safety and non-determinism" | S4.B.3.01, .02, .03, .04, .05, .06, .07 | 120 |
| | **Total** | **24 microtopics**: 24 taught lessons (16 explicit, 6 implied, 2 supporting), no optional boxes | **345** |

`[DESIGN]` Suggested schedule at 15.5 hours a week: Unit 1 across two weekday blocks and part of a weekend block, Unit 2 in one weekday block, Unit 3 in one weekend block, then the three practice sets with mistakes review.

---

## Unit 1. Software-testing lifecycle; unit, functional, integration, API, regression and User Acceptance Testing (S4.B.1)

**Official bullet (verbatim, SRC-001):** "Software-testing lifecycle; unit, functional, integration, API, regression and User Acceptance Testing"

### Unit learning objectives

By the end of this unit you should be able to:

1. Name the phases of the software-testing lifecycle and what each produces.
2. Place testing in sequential (waterfall, V-model) and iterative (agile) development.
3. Distinguish unit, integration, system and acceptance testing (test levels) from functional, regression and API testing (test types).
4. Choose an integration approach (big-bang, top-down, bottom-up) and know when stubs or drivers are needed.
5. Tell smoke from sanity testing, black-box from white-box, and apply equivalence partitioning and boundary value analysis.
6. Recognise common test-automation tools and what each is for.

### The big picture

```mermaid
flowchart LR
    R[Requirements] --> U[Unit tests: one function or class]
    U --> I[Integration tests: modules and services together]
    I --> S[System tests: whole product]
    S --> A[Acceptance tests: UAT, alpha, beta]
    A --> P[Release]
    P -.change.-> RG[Regression tests re-run]
    RG -.-> U
```

`[EXPLANATION]` Testing is checking software against what it should do, at increasing scope: a single unit, units working together, the whole system, and finally acceptance by users or the business. **Test levels** say *how much* of the system is under test (unit, integration, system, acceptance). **Test types** say *what* is being checked (functional behaviour, non-functional qualities such as performance, or the effects of a change). API testing and regression testing are types that can be done at several levels.

`[FACT · SRC-629]` ISTQB defines the test levels: component (unit) testing "focuses on testing components in isolation"; component integration testing "focuses on testing the interfaces and interactions between components"; system testing "focuses on the overall behavior and capabilities of an entire system or product"; system integration testing "focuses on testing the interfaces of the system under test and other systems and external services"; acceptance testing "focuses on validation and on demonstrating readiness for deployment".

---

### Lesson 1.1 · S4.B.1.01 · Software-testing lifecycle phases: requirement analysis, test planning, test design, environment setup, execution, closure · `EXPLICIT` · P1 · max L2

**Learning objectives**
- List the STLC phases in order and the main output of each.
- Relate the common six-phase STLC to the ISTQB test process.

**Concept**

`[EXPLANATION]` The **software-testing lifecycle (STLC)** is the sequence of activities a test team follows for a release. The commonly taught six phases:

| Phase | What happens | Typical output |
|---|---|---|
| 1. Requirement analysis | Study requirements to decide what is testable and what kinds of testing are needed | List of testable requirements; first version of the traceability matrix |
| 2. Test planning | Decide scope, approach, resources, schedule, risks, entry and exit criteria | Test plan, effort estimate |
| 3. Test design (test case development) | Write test cases, scripts and test data | Test cases, test data |
| 4. Test environment setup | Prepare hardware, software, data and access to run tests | Ready environment, smoke check |
| 5. Test execution | Run tests, compare expected and actual results, log defects, retest fixes | Execution results, defect reports |
| 6. Test closure | Check exit criteria, summarise results, record lessons learnt | Test summary (closure) report |

`[FACT · SRC-630]` A practitioner guide (BrowserStack) describes the same flow, from identifying test requirements and a testing strategy (test plan) through test cases and data, execution and defect tracking to a final test summary report, with **entry and exit criteria** for each phase; it names creation of the requirements traceability matrix as the exit criterion of requirement analysis. `[FLAG: the guide's own headings and phase count are inconsistent; phase names vary between sources]`

`[FACT · SRC-629]` The ISTQB Foundation syllabus (v4.0.1, 2024) groups the test process into: test planning; test monitoring and test control; test analysis; test design; test implementation; test execution; and test completion.

`[EXPLANATION]` Mapping: "requirement analysis" ≈ ISTQB test analysis (what to test); "test design" ≈ test design + implementation (how to test, and building testware); "closure" ≈ test completion. ISTQB adds **monitoring and control** running alongside every phase. **Entry criteria** say when a phase may start (for example, a stable build and a ready environment before execution); **exit criteria** say when it is done (for example, all high-priority tests run and no open critical defects).

**Common mistakes**
- Thinking execution is where testing starts: planning and design begin as soon as requirements exist.
- Confusing the STLC (testing activities) with the SDLC (the whole development process, Lesson 1.2).

**Exam takeaways**
- Requirement analysis → planning → design → environment setup → execution → closure.
- Test plan in planning; test cases in design; defect reports in execution; summary report at closure.
- Entry and exit criteria gate each phase (SRC-630); ISTQB's equivalent groups include monitoring and control (SRC-629).

---

### Lesson 1.2 · S4.B.1.02 · SDLC models (waterfall, V-model, agile) and where testing fits · `SUPPORTING` · P3 · max L2

**Learning objectives**
- Distinguish sequential and iterative development models.
- State where testing happens in waterfall, the V-model and agile.

**Concept**

`[DESIGN]` The package classifies this topic SUPPORTING (prerequisite knowledge, not named in a DM bullet). Analysed NIELIT papers ask recognition questions on SDLC models, so it is taught at recognition level.

`[FACT · SRC-629]` ISTQB: in **sequential** development models, "in the initial phases testers typically participate in requirement reviews, test analysis, and test design"; the V-model is named as an example of a sequential model. In **iterative and incremental** models, "each iteration delivers a working prototype or product increment", so static and dynamic testing may occur at all test levels in each iteration. **Shift left** "basically suggests that testing should be done earlier."

`[FACT · SRC-643]` The Manifesto for Agile Software Development (2001) values "Individuals and interactions over processes and tools", "Working software over comprehensive documentation", "Customer collaboration over contract negotiation" and "Responding to change over following a plan", adding: "while there is value in the items on the right, we value the items on the left more."

`[EXPLANATION]`

| Model | Shape | Where testing fits |
|---|---|---|
| **Waterfall** | Requirements → design → coding (implementation) → testing → deployment → maintenance, each phase finished before the next | Mainly one testing phase after coding; defects found late cost more |
| **V-model** | Waterfall bent into a V: each development phase on the left has a matching test level on the right | Test design starts early: requirements ↔ acceptance tests, system design ↔ system tests, architecture ↔ integration tests, module design ↔ unit tests |
| **Agile (iterative, incremental)** | Short iterations (sprints) each delivering a working increment | Testing in every iteration; automated regression; testers work with developers and the customer throughout |

`[EXPLANATION]` An **incremental** model delivers part of the functionality early and adds more in later increments; an **iterative** model refines the product through repeated cycles. Agile methods such as Scrum and Kanban are both. Coding happens in the implementation (construction) phase.

**Common mistakes**
- Thinking the V-model means testing only at the end: it pairs each phase with an early-designed test level.
- Thinking agile means no documentation or no planning: it values working software *more*, not exclusively.

**Exam takeaways**
- Waterfall: sequential, testing after coding. V-model: sequential, each phase paired with a test level. Agile: iterative and incremental, testing every iteration (SRC-629, SRC-643).
- Shift left = test earlier (SRC-629).

---

### Lesson 1.3 · S4.B.1.03 · Unit testing · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Define unit testing and its scope.
- Explain why unit tests use test doubles and run fast.

**Concept**

`[FACT · SRC-078]` Atlassian: "Unit tests are very low level and close to the source of an application. They consist in testing individual methods and functions of the classes, components, or modules used by your software."

`[FACT · SRC-638]` The Practical Test Pyramid (Ham Vocke, martinfowler.com, 2018): unit tests make sure that a unit (the subject under test) "works as intended"; they "will run very fast", so you should "write lots of small and fast unit tests"; and "Mocks and Stubs are two different kinds of Test Doubles" used to replace collaborators.

`[EXPLANATION]` A unit test checks one function or class in isolation, usually written by the developer, and runs in milliseconds. Dependencies such as a database or an external API are replaced by **test doubles**: a **stub** returns canned answers; a **mock** also checks that it was called as expected. The **test pyramid** recommends many unit tests, fewer integration tests and very few end-to-end tests.

```python
# Unit under test
def emi(principal, annual_rate, months):
    r = annual_rate / 12 / 100
    return round(principal * r * (1 + r) ** months / ((1 + r) ** months - 1), 2)

# Unit tests (pytest style): fast, isolated, no database or network
def test_emi_positive():
    assert emi(100000, 12, 12) == 8884.88

def test_emi_rejects_zero_months():
    import pytest
    with pytest.raises(ZeroDivisionError):
        emi(100000, 12, 0)
```

`[EXPLANATION]` Reading note: each `test_` function checks one behaviour with `assert`; the second shows a negative case (Unit 2) that expects an error. The EMI value is the standard reducing-balance formula; the figure shown is for illustration.

**Common mistakes**
- Calling a test that hits a real database a "unit test": that is an integration test.
- Thinking unit tests prove the whole system works.

**Exam takeaways**
- Smallest testable part, in isolation, fast, usually by developers (SRC-078, SRC-638).
- Stubs and mocks (test doubles) replace dependencies (SRC-638).

---

### Lesson 1.4 · S4.B.1.04 · Functional testing · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Define functional testing and distinguish it from non-functional testing.
- Distinguish functional from integration testing.

**Concept**

`[FACT · SRC-629]` ISTQB: functional testing "evaluates the functions that a component or system should perform"; non-functional testing "evaluates attributes other than functional characteristics of a component or system" (for example performance, security, usability).

`[FACT · SRC-078]` Atlassian: "Functional tests focus on the business requirements of an application. They only verify the output of an action and do not check the intermediate states of the system when performing that action." The difference from integration tests: "an integration test may simply verify that you can query the database", while "a functional test would expect to get a specific value from the database as defined by the product requirements."

`[EXPLANATION]` Functional testing asks "does it do **what** it should?" against requirements, usually as black-box tests (Lesson 1.10). Non-functional testing asks "**how well** does it do it?" (speed, load, security, usability). Functional testing can be done at any level: a unit, an integrated feature or the whole system.

`[ILLUSTRATIVE]` Requirement: "A savings account cannot be debited below the minimum balance of ₹1,000." Functional test: with a balance of ₹1,500, a ₹600 withdrawal is rejected with the message "Insufficient balance". A non-functional test of the same feature: the withdrawal API responds within 300 ms at peak load.

**Common mistakes**
- Treating performance testing as functional testing.
- Thinking functional tests inspect internal code paths: they check outputs against requirements.

**Exam takeaways**
- Functional = what the system does, against requirements; non-functional = how well (SRC-629).
- Functional tests check the expected business result, not only that parts connect (SRC-078).

---

### Lesson 1.5 · S4.B.1.05 · Integration testing (big-bang, top-down, bottom-up) · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Define integration testing.
- Compare big-bang, top-down, bottom-up and sandwich integration, and when stubs or drivers are needed.

**Concept**

`[FACT · SRC-078]` Atlassian: "Integration tests verify that different modules or services used by your application work well together."

`[FACT · SRC-631]` Pezzè and Young (integration testing slides, University of Edinburgh adaptation):
- **Big bang:** "Test only after integrating all modules"; it "does not require scaffolding" but gives "minimum observability, diagnosability, efficacy, feedback" and a "high cost of repair".
- **Top-down:** working from the top level of the "uses" hierarchy toward the bottom; no drivers are needed if tested from the top-level interface, but **stubs** are needed for lower modules not yet integrated.
- **Bottom-up:** "Starting at the leaves of the 'uses' hierarchy, we never need stubs", but **drivers** are needed "that behave like the non-leaf modules".
- **Sandwich:** working from the top and bottom toward the centre, which "can reduce the number of stubs and drivers".
- A **stub** behaves "somewhat like the modules the module under test will use"; a **driver** makes "some of the demands that will be made on the module".

`[EXPLANATION]`

| Approach | Order | Needs | Strength | Weakness |
|---|---|---|---|---|
| Big-bang | All modules at once | Nothing extra | Simple for tiny systems | Hard to locate faults; late feedback |
| Top-down | Top module first, then lower ones | **Stubs** for missing lower modules | Early view of main flow and user interface | Lower-level logic tested late |
| Bottom-up | Lowest modules first, then higher ones | **Drivers** to call lower modules | Core utilities tested early | No complete flow until the end |
| Sandwich (hybrid) | Top and bottom toward middle | Some stubs and drivers | Balances both | More planning |

`[EXPLANATION]` Memory aid: a **stub** stands in for something *called* (below); a **driver** stands in for the *caller* (above). Top-down → stubs; bottom-up → drivers.

`[ILLUSTRATIVE]` A loan-origination system has a UI that calls a loan service, which calls a credit-score module. Top-down: test UI + loan service with a stub credit-score module returning fixed scores. Bottom-up: test the credit-score module with a driver script that calls it with sample applications.

**Common mistakes**
- Swapping stubs and drivers.
- Thinking big-bang is faster overall: fault isolation makes it slower to fix.

**Exam takeaways**
- Integration = interfaces and interactions between modules or services (SRC-078, SRC-629).
- Top-down needs stubs; bottom-up needs drivers; big-bang needs neither but isolates faults poorly (SRC-631).

---

### Lesson 1.6 · S4.B.1.06 · API testing (status codes, schema, contract tests) · `EXPLICIT` · P1 · max L3

**Learning objectives**
- List what an API test checks.
- Explain contract testing and consumer-driven contracts.

**Concept**

`[FACT · SRC-642]` Postman (one API tool) lets you "define tests using the `pm.test` function", for example checking that "the response status code is 200" with `pm.response.to.have.status(200)` and validating data in the response body; the collection runner reports pass/fail and response times, and collection runs can be integrated into CI/CD with the Postman CLI. `[VERSIONED as of 2026-12-05]`

`[FACT · SRC-638]` "Consumer-Driven Contract tests (CDC tests) let the consumers drive the implementation of a contract." The consumer describes its expectations; "the providing team gets the pact file and runs it against their providing service." Pact is named as the most prominent tool.

`[EXPLANATION]` An API test sends requests directly to an endpoint (no user interface) and checks:

| Check | Example |
|---|---|
| **Status code** | `200` for a valid balance query; `400` for a malformed account number; `401` without a token; `404` for an unknown account |
| **Schema** | Body is JSON with required fields `account_id` (string) and `balance` (number); no extra or missing fields |
| **Values and business rules** | Balance equals the value in the test database; currency is `INR` |
| **Headers and performance** | Correct content type; response within the agreed time |
| **Negative and security cases** | Expired token rejected; another customer's account returns `403` or `404` |

`[EXPLANATION]` A **contract test** checks that a provider API still matches what its consumers rely on (fields, types, status codes), without running the whole system end to end. In **consumer-driven** contract testing, each consumer publishes its expectations and the provider runs them in its own pipeline, so a breaking change (for example renaming `balance` to `available_balance`) fails the provider's build before release. A schema check verifies one response against a specification; a contract test verifies the provider against what consumers actually use.

**Worked example (L3 application)** `[ILLUSTRATIVE]`

The mobile app team relies on `GET /accounts/{id}` returning `balance` as a number. The core-banking API team plans to return it as a formatted string. A consumer-driven contract test from the app team, run in the API team's pipeline, fails on the type change, so the break is caught before deployment.

**Common mistakes**
- Checking only the status code: a `200` with a wrong body is still a failure.
- Thinking contract tests replace all integration testing.

**Exam takeaways**
- API tests check status codes, schema, values, headers, negatives (SRC-642 as a tool example).
- Contract tests protect consumers from breaking provider changes; consumer-driven contracts run on the provider side (SRC-638).

---

### Lesson 1.7 · S4.B.1.07 · Regression testing · `EXPLICIT` · P1 · max L3

**Learning objectives**
- Distinguish regression testing from confirmation testing (retesting).
- Choose a regression scope after a change.

**Concept**

`[FACT · SRC-629]` ISTQB: confirmation testing "confirms that an original defect has been successfully fixed"; regression testing "confirms that no adverse consequences have been caused by a change."

`[FACT · SRC-638]` "Writing automated tests for the bugs you spot makes sure there won't be any regressions of that bug in the future." A good build pipeline "tells you that you messed up as quick as possible."

`[EXPLANATION]` A **regression** is something that used to work and broke after a change (a fix, a new feature, a library upgrade, a configuration change). Regression suites are re-run often, so they are prime candidates for **automation** in the CI pipeline. When the full suite is too slow, teams select tests by risk: the changed area, its dependants, and critical business flows.

`[ILLUSTRATIVE]` A fix changes how interest is rounded in fixed deposits. Confirmation test: the reported rounding defect is gone. Regression tests: maturity amounts, TDS calculation, statements and the FD premature-closure flow still give the right results.

**Common mistakes**
- Treating "retest the fix" and "regression test" as the same thing.
- Running regression only before major releases instead of after every change.

**Exam takeaways**
- Confirmation = the fix works; regression = nothing else broke (SRC-629).
- Automate regression suites and add a test for each fixed bug (SRC-638).

---

### Lesson 1.8 · S4.B.1.08 · User Acceptance Testing (alpha/beta) · `EXPLICIT` · P1 · max L2 · banking context

**Learning objectives**
- Define user acceptance testing and who performs it.
- Distinguish alpha from beta testing.

**Concept**

`[FACT · SRC-629]` ISTQB: acceptance testing "focuses on validation and on demonstrating readiness for deployment"; its forms include "user acceptance testing (UAT)" and "alpha testing and beta testing".

`[FACT · SRC-078]` Atlassian: "Acceptance tests are formal tests that verify if a system satisfies business requirements."

`[EXPLANATION]`

| | UAT | Alpha testing | Beta testing |
|---|---|---|---|
| Who | Business users or their representatives | Internal users or testers (not the development team) | Real external users or customers |
| Where | Test or staging environment | Developer's site / controlled environment | Users' own environment |
| When | Before go-live sign-off | Before beta | Before general release |
| Goal | Confirm the system meets business needs and is fit for use | Find issues in realistic use while still controlled | Find issues in real-world conditions and gather feedback |

`[EXPLANATION]` **Validation** asks "are we building the right product?" (UAT); **verification** asks "are we building the product right?" (earlier levels against specifications). UAT ends with a sign-off decision.

`[ILLUSTRATIVE]` Before a new loan-origination workflow goes live, branch credit officers run UAT scenarios (new application, rejection, sanction with collateral) and sign off. A new mobile-banking feature is first tried by staff (alpha), then released to a limited group of customers (beta).

**Common mistakes**
- Thinking developers perform UAT.
- Swapping alpha (internal, controlled) and beta (external, real environment).

**Exam takeaways**
- UAT = validation by business users before go-live (SRC-629, SRC-078).
- Alpha: internal, controlled site. Beta: real users, real environment.

---

### Lesson 1.9 · S4.B.1.09 · Smoke vs sanity testing; system testing · `IMPLIED` · P2 · max L4

**Learning objectives**
- Distinguish smoke, sanity and system testing.
- Decide which to run in a given situation.

**Concept**

`[FACT · SRC-632]` Wikipedia describes **smoke testing** as preliminary testing "to reveal simple failures" severe enough to reject a release, using a subset of test cases covering the most important functionality; it lists **build verification test (BVT)** and "sanity testing" as other names. `[FACT · SRC-078]` Atlassian: "Smoke tests are basic tests that check the basic functionality of an application."

`[FACT · SRC-629]` ISTQB: system testing "focuses on the overall behavior and capabilities of an entire system or product".

`[EXPLANATION]` In common usage (including most Indian exam material) the two terms are separated:

| | Smoke testing | Sanity testing | System testing |
|---|---|---|---|
| When | On every new build, before deeper testing | After a small change or bug fix on a stable build | After integration, before acceptance |
| Breadth vs depth | Broad and shallow: main functions start and work | Narrow and focused: the changed area behaves sensibly | Broad and deep: the whole system, functional and non-functional |
| Question | "Is this build stable enough to test?" | "Does this fix or change make sense before full regression?" | "Does the complete system meet its specification?" |
| Typical owner | Build/CI pipeline or testers | Testers | Independent test team |

`[FLAG]` Usage varies: some sources treat smoke and sanity as synonyms (SRC-632). Questions in this course use the convention in the table.

**Worked example (L4 analysis)** `[ILLUSTRATIVE]`

Release night: build 4.2 of internet banking arrives at 9 pm. First run a smoke suite (login, balance, fund transfer, logout); it fails at login, so the build is rejected without wasting the regression run. Build 4.2.1 fixes login: run a sanity check on login and session handling, then the full regression and system tests.

**Common mistakes**
- Running a long regression suite on a build that fails to start.
- Treating system testing as integration testing: system testing evaluates the complete product.

**Exam takeaways**
- Smoke: broad, shallow, build stability (also BVT) (SRC-632, SRC-078).
- Sanity: narrow, focused check after a change (convention; usage varies).
- System testing: the entire system against its specification (SRC-629).

---

### Lesson 1.10 · S4.B.1.10 · Black-box vs white-box testing; equivalence partitioning, boundary value analysis · `IMPLIED` · P2 · max L4

**Learning objectives**
- Distinguish black-box from white-box testing.
- Derive test values with equivalence partitioning and boundary value analysis.

**Concept**

`[FACT · SRC-629]` ISTQB: black-box testing "is specification-based and derives tests from documentation not related to the internal structure of the test object"; white-box testing "is structure-based and derives tests from the system's implementation or internal structure."

`[FACT · SRC-629]` **Equivalence partitioning (EP):** "the coverage items are the equivalence partitions"; "one test for each partition is sufficient"; partitions "must not overlap and must be non-empty sets". **Boundary value analysis (BVA)** "can only be used for ordered partitions". In **2-value BVA** "for each boundary value there are two coverage items" (the boundary and its closest neighbour in the adjacent partition); in **3-value BVA** "for each boundary value there are three coverage items: this boundary value and both its neighbors", which "is more rigorous".

`[EXPLANATION]` White-box techniques measure **statement coverage** (every line run) and **branch/decision coverage** (every true/false outcome taken). **Cyclomatic complexity** (number of independent paths through code) is a white-box measure that sets the minimum number of test paths for basis-path testing. Black-box techniques (EP, BVA, decision tables, state transitions) need no code knowledge.

**Worked example (L4 analysis, DERIVED)** `[ILLUSTRATIVE]`

Rule: a personal-loan applicant's age must be from 21 to 60 years inclusive (whole years).
- Partitions: invalid low (≤ 20), valid (21–60), invalid high (≥ 61). EP needs **3 tests**, for example 15, 40, 70.
- 2-value BVA: boundaries 21 and 60 with their outside neighbours: **20, 21, 60, 61** (4 values).
- 3-value BVA: each boundary with both neighbours: 20, 21, 22 and 59, 60, 61 (6 values).
`[DERIVED]` Counts follow directly from the definitions in SRC-629.

**Common mistakes**
- Picking two values from the same partition and calling it EP coverage.
- Forgetting the values just outside a boundary.
- Thinking white-box testing needs no knowledge of the code.

**Exam takeaways**
- Black-box = from specifications; white-box = from code structure (SRC-629).
- EP: one test per partition; BVA: boundaries and neighbours (2-value or 3-value) (SRC-629).
- Cyclomatic complexity and coverage are white-box ideas.

---

### Lesson 1.11 · S4.B.1.11 · Test automation tool awareness (PyTest, Selenium, Postman, JMeter) - named in Manager syllabus · `SUPPORTING` · P3 · max L2

**Learning objectives**
- Match common automation tools to the kind of testing they support.

**Concept**

`[DESIGN]` The package classifies this topic SUPPORTING. Questions ask which kind of testing a tool supports, not commands or versions.

- `[FACT · SRC-639]` **pytest:** "The pytest framework makes it easy to write small, readable tests"; tests are plain functions named `test_...` using `assert`. Mainly unit and integration tests in Python.
- `[FACT · SRC-640]` **Selenium:** "an umbrella project for a range of tools and libraries that enable and support the automation of web browsers"; WebDriver drives browsers through the W3C WebDriver specification; Grid runs tests in parallel across machines; IDE records and replays browser actions. Used for UI and end-to-end web tests.
- `[FACT · SRC-642]` **Postman:** builds and sends API requests and runs JavaScript tests (`pm.test`) on responses; collections can run in CI/CD. Used for API testing.
- `[FACT · SRC-641]` **Apache JMeter:** "designed to load test functional behavior and measure performance" across protocols such as HTTP/HTTPS, SOAP/REST, JDBC and JMS; "JMeter is not a browser, it works at protocol level." Used for load and performance tests.
- `[FACT · SRC-636]` Grafana **k6** is another open-source load-testing tool (Lesson 2.6). `[VERSIONED as of 2026-12-05]`

| Need | Typical tool |
|---|---|
| Unit tests for Python model or data code | pytest |
| Browser UI flows (login, transfer screens) | Selenium |
| REST API requests and response checks | Postman |
| Load and performance tests | JMeter (or k6) |

**Common mistakes**
- Using Selenium for load testing or JMeter for UI checks: JMeter does not render pages.

**Exam takeaways**
- pytest → Python unit tests; Selenium → browser automation; Postman → API tests; JMeter → load/performance (SRC-639, SRC-640, SRC-642, SRC-641).

---

### Unit 1 comparisons

| Pair | A | B | Quick test |
|---|---|---|---|
| STLC vs SDLC | Testing activities | Whole development process | Is it only about testing? |
| Test level vs test type | How much is tested (unit → acceptance) | What is checked (functional, regression, performance) | Scope or purpose? |
| Unit vs integration | One unit in isolation | Units or services together | Are real dependencies involved? |
| Functional vs non-functional | What it does | How well it does it | Requirement on behaviour or on quality? |
| Stub vs driver | Stands in for a called module (top-down) | Stands in for the caller (bottom-up) | Above or below the module? |
| Confirmation vs regression | Fix works | Nothing else broke | Same defect or side effects? |
| Alpha vs beta | Internal, controlled | Real users, real environment | Who and where? |
| Smoke vs sanity | Broad, shallow, new build | Narrow, focused, after a change | Breadth or depth? |
| Black-box vs white-box | From specification | From code structure | Is the code needed? |
| Schema check vs contract test | Response matches a spec | Provider still meets consumers' expectations | Who defines expectations? |

### Unit 1 misconceptions checklist

- [ ] "Testing starts after coding." Planning and design start with requirements (shift left).
- [ ] "A test that uses the real database is a unit test." It is an integration test.
- [ ] "Top-down integration needs drivers." It needs stubs.
- [ ] "Retesting a fix is regression testing." That is confirmation testing.
- [ ] "Developers perform UAT." Business users do.
- [ ] "EP needs every value tested." One per partition.
- [ ] "A `200` response means the API test passed." Check schema and values too.

### Banking applications `[ILLUSTRATIVE]`

- Core-banking upgrade: unit tests for interest calculations, integration tests with the payments switch, system tests on the full stack, UAT by operations staff before go-live.
- Mobile banking release: smoke suite on every build in CI; consumer-driven contract tests between the app and account APIs; beta release to a small customer group.
- Loan eligibility rules: EP and BVA on age, income and tenure limits.
- Regulatory change in TDS rules: confirmation test of the change plus regression on interest, statements and certificates.

### Unit 1 revision summary

1. STLC: requirement analysis, planning, design, environment, execution, closure; entry and exit criteria (SRC-630, SRC-629).
2. SDLC: waterfall (testing after coding), V-model (paired test levels), agile (testing every iteration); shift left (SRC-629, SRC-643).
3. Levels: unit (isolated, fast, test doubles), integration (interfaces), system (whole product), acceptance (UAT, alpha, beta) (SRC-629, SRC-078, SRC-638).
4. Integration approaches: big-bang, top-down (stubs), bottom-up (drivers), sandwich (SRC-631).
5. API tests: status, schema, values, negatives; contract tests (SRC-642, SRC-638).
6. Regression vs confirmation; automate regression (SRC-629, SRC-638).
7. Smoke vs sanity vs system (SRC-632, SRC-078, SRC-629).
8. Black-box vs white-box; EP and BVA (SRC-629).
9. Tools: pytest, Selenium, Postman, JMeter (SRC-639, SRC-640, SRC-642, SRC-641).

---

## Unit 2. Test cases, test data, defect lifecycle and basic performance testing (S4.B.2)

**Official bullet (verbatim, SRC-001):** "Test cases, test data, defect lifecycle and basic performance testing"

### Unit learning objectives

By the end of this unit you should be able to:

1. Write a test case with its standard fields, including positive and negative cases.
2. Choose test data: synthetic, masked production or boundary data.
3. Trace a defect through its lifecycle states.
4. Separate severity from priority.
5. Use a requirements traceability matrix to check coverage.
6. Distinguish load, stress, spike and soak tests and read p95/p99 latency, throughput and error rate.

### The big picture

```mermaid
flowchart LR
    REQ[Requirement R-12] -->|traced in RTM| TC[Test case TC-045 + test data]
    TC --> EX[Execute: expected vs actual]
    EX -->|pass| OK[Pass recorded]
    EX -->|fail| D[Defect: severity + priority]
    D --> FIX[Assigned, fixed] --> RT[Retest] -->|passes| CL[Verified, closed]
    RT -->|fails| RO[Reopened] --> FIX
```

`[EXPLANATION]` This unit is the test team's daily working material: test cases built from requirements, the data they run on, the defects they raise, and the traceability that proves every requirement was tested. Performance testing adds the question "does it still work when thousands of customers use it at once?"

---

### Lesson 2.1 · S4.B.2.01 · Test cases: ID, preconditions, steps, test data, expected vs actual result; positive vs negative cases · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Write a complete test case.
- Design positive and negative cases for a requirement.

**Concept**

`[FACT · SRC-629]` ISTQB places writing test cases in test design and building testware in test implementation, and asks for traceability between test basis (requirements) and testware.

`[EXPLANATION]` A **test case** is a set of conditions, inputs and expected results for checking one behaviour. Standard fields:

| Field | Purpose | Example |
|---|---|---|
| Test case ID | Unique reference for tracking and traceability | TC-NEFT-045 |
| Title / objective | What is being checked | Reject NEFT above daily limit |
| Requirement ID | Link to the requirement (traceability) | R-12 |
| Preconditions | State needed before starting | Customer logged in; daily limit ₹2,00,000; ₹1,95,000 already sent today |
| Steps | Exact actions | Enter beneficiary B1, amount ₹10,000, submit |
| Test data | Input values | Beneficiary B1; amount 10000 |
| Expected result | What should happen, decided **before** running | Transfer rejected: "Daily limit exceeded"; balance unchanged |
| Actual result | What did happen | (filled during execution) |
| Status | Pass / Fail / Blocked | Fail → raise a defect |

`[EXPLANATION]` **Positive** test cases use valid inputs and check the system does what it should (a valid transfer within limit succeeds). **Negative** test cases use invalid or unexpected inputs and check the system rejects them safely (amount above limit, negative amount, letters in the amount field, expired session). A test passes when the actual result matches the expected result.

**Worked example (L4 analysis)** `[ILLUSTRATIVE]`

A tester's case for "OTP must expire after 3 minutes" reads: "Steps: log in, request OTP, enter OTP. Expected: login works." Problems: no precondition about timing, only a positive case, and an expected result that does not test the requirement. Better: (1) positive case: enter OTP at 2 min 50 s → accepted; (2) negative case: enter OTP at 3 min 10 s → rejected with "OTP expired"; (3) negative case: reuse an already-used OTP → rejected. Each with an ID, requirement link, preconditions and expected result written in advance.

**Common mistakes**
- Writing the expected result after seeing the actual result.
- Only testing the happy path.
- Steps too vague for another tester to repeat.

**Exam takeaways**
- ID, requirement, preconditions, steps, test data, expected result, actual result, status.
- Positive = valid inputs work; negative = invalid inputs are handled safely.

---

### Lesson 2.2 · S4.B.2.02 · Test data: synthetic data, masked production data, boundary data · `EXPLICIT` · P1 · max L2 · banking context

**Learning objectives**
- Compare synthetic, masked production and boundary test data.

**Concept**

`[FACT · SRC-395]` NIST defines **masking** as "the process of systematically removing a field or replacing it with a value in a way that does not preserve the analytic utility of the value, such as replacing a phone number with asterisks or a randomly generated pseudonym".

`[FACT · SRC-629]` In boundary value analysis, the boundary value and its neighbour(s) are the coverage items (Lesson 1.10).

`[EXPLANATION]`

| Type | What it is | Strengths | Risks / limits |
|---|---|---|---|
| **Synthetic data** | Artificially generated records that follow the format and rules of real data | No real customer data; can create rare cases on demand; safe to share | May miss real-world patterns and messy values |
| **Masked production data** | Copy of real data with identifiers replaced or hidden (names, account numbers, PAN, mobile) | Realistic distributions and edge cases | Masking must be consistent and complete; re-identification risk if done badly |
| **Boundary data** | Values at and just around limits | Finds off-by-one errors | Covers limits only, not general behaviour |

`[EXPLANATION]` In test-data practice, "masked production data" means identifying fields (names, account numbers, PAN, mobile) are masked or pseudonymised while non-identifying fields keep their realistic values, so the data stays useful for testing. Banks should not copy unmasked production data into test environments, which usually have weaker controls. Masking should keep relationships consistent (the same customer gets the same masked ID in every table) so tests still work.

**Common mistakes**
- Using raw production data in testing "because it is realistic".
- Assuming synthetic data automatically covers real-world edge cases.

**Exam takeaways**
- Synthetic = generated, no real PII; masked production = real but de-identified; boundary = limits and neighbours (SRC-395, SRC-629).

---

### Lesson 2.3 · S4.B.2.03 · Defect lifecycle: new, assigned, open, fixed, retest, verified, closed, reopened, deferred, rejected/duplicate · `EXPLICIT` · P1 · max L3

**Learning objectives**
- Trace a defect through the standard states.
- Know when a defect is rejected, duplicate, deferred or reopened.

**Concept**

`[FACT · SRC-634]` WebKit's published bug life cycle (one project's Bugzilla workflow): a new bug starts as UNCONFIRMED; it becomes NEW when confirmed as actionable; ASSIGNED when the assignee confirms a real problem; REOPENED if verification shows the problem still occurs; VERIFIED when the tester confirms "the problem no longer occurs"; CLOSED once a public release includes the fix. Resolutions include DUPLICATE ("the same cause as a bug reported earlier"), WORKSFORME (not reproducible), INVALID (not a problem in the product) and WONTFIX (valid but deliberately not fixed).

`[FACT · SRC-635]` Bugzilla's documentation (5.2) says status values "define exactly what state the bug is in", from an unconfirmed report to a fix confirmed by quality assurance, and that installations document their own values.

`[EXPLANATION]` The textbook lifecycle (tool names vary):

```mermaid
flowchart LR
    N[New] --> A[Assigned] --> O[Open: developer working] --> F[Fixed] --> R[Retest] --> V[Verified] --> C[Closed]
    R -->|still fails| RO[Reopened] --> A
    N -->|not a defect| RJ[Rejected]
    N -->|already reported| DU[Duplicate]
    N -->|valid, fix later| DF[Deferred]
```

| State | Meaning |
|---|---|
| New | Logged, not yet reviewed |
| Assigned | Accepted and given to a developer |
| Open | Developer is analysing or fixing |
| Fixed | Developer has changed the code |
| Retest | Fix is in a test build; tester re-runs the failed test (confirmation testing) |
| Verified | Retest passed |
| Closed | Verified and formally closed |
| Reopened | Retest failed, or the defect came back |
| Deferred | Valid, but fix postponed to a later release (low priority or risk accepted) |
| Rejected | Not a defect (works as designed, cannot reproduce, wrong test) |
| Duplicate | Same as an existing defect |

**Common mistakes**
- Closing a defect when the developer marks it Fixed, before the tester verifies.
- Confusing Deferred (valid, later) with Rejected (not a defect).

**Exam takeaways**
- New → Assigned → Open → Fixed → Retest → Verified → Closed; Reopened if retest fails.
- Rejected = not a defect; Duplicate = already logged; Deferred = valid but postponed (SRC-634 as one tool's workflow).

---

### Lesson 2.4 · S4.B.2.04 · Severity vs priority · `IMPLIED` · P2 · max L4

**Learning objectives**
- Distinguish severity from priority and who sets each.
- Classify defects in the four severity-priority combinations.

**Concept**

`[FACT · SRC-635]` Bugzilla: "The Severity field indicates how severe the problem is", from blocker ("application unusable") to trivial ("minor cosmetic issue"); the Priority field defaults to values P1 to P5.

`[EXPLANATION]` **Severity** = the technical **impact** of the defect on the system (crash, data loss, wrong calculation, cosmetic). Usually proposed by the tester. **Priority** = the **urgency** of fixing it, based on business impact, users affected, deadlines and workarounds. Usually decided by the product owner or test/project manager. They are independent:

| | High priority | Low priority |
|---|---|---|
| **High severity** | Fund transfers fail for all customers | App crashes on a rarely used legacy report menu that has a workaround |
| **Low severity** | Bank's name misspelt on the login page | Slight misalignment of a footer on one old browser |

**Worked example (L4 analysis)** `[ILLUSTRATIVE]`

Two defects before a festival-season release: (a) the interest certificate PDF crashes for accounts opened before 1995 (about 50 accounts, branch can issue manually); (b) the logo on the home page shows a competitor's colour scheme. (a) is high severity (crash) but can be lower priority given the workaround and small number; (b) is low severity (cosmetic) but high priority (brand, visible to every customer).

**Common mistakes**
- Assuming high severity always means high priority.
- Letting the tester alone set business priority.

**Exam takeaways**
- Severity = impact (technical); priority = urgency (business) (SRC-635).
- All four combinations occur.

---

### Lesson 2.5 · S4.B.2.05 · Requirements traceability matrix · `IMPLIED` · P2 · max L2

**Learning objectives**
- Define a requirements traceability matrix and its uses.
- Distinguish forward from backward traceability.

**Concept**

`[FACT · SRC-633]` A traceability matrix is "a document, usually in the form of a table" used "to assist in determining the completeness of a relationship" by correlating two baselined documents in a many-to-many relationship; a requirements traceability matrix "may be used to check if the current project requirements are being met", mapping requirements to design, test plan and test cases; relationships should be recorded "for both backward and forward traceability".

`[FACT · SRC-629]` ISTQB: "establish and maintain traceability throughout the test process between the test basis elements" and testware.

`[ILLUSTRATIVE]`

| Requirement | Test cases | Last run | Defects |
|---|---|---|---|
| R-10 Login with OTP | TC-001, TC-002, TC-003 | Pass | none |
| R-11 View balance | TC-010 | Fail | D-77 |
| R-12 NEFT daily limit | TC-045, TC-046 | Pass | none |
| R-13 Download statement | (none) | none | none |

`[EXPLANATION]` **Forward traceability**: requirement → test cases (is every requirement tested? R-13 is not). **Backward traceability**: test case → requirement (does every test belong to a requirement, or is it testing something nobody asked for?). Uses: coverage gaps, impact analysis when a requirement changes (which tests to update and rerun), and audit evidence.

**Common mistakes**
- Thinking an RTM lists defects only.
- Forgetting the backward direction.

**Exam takeaways**
- RTM maps requirements ↔ test cases (and design, defects) to show coverage (SRC-633, SRC-629).
- Forward: requirement → tests; backward: test → requirement.

---

### Lesson 2.6 · S4.B.2.06 · Basic performance testing: load, stress, spike, soak/endurance; response time, p95/p99 latency, throughput, error rate · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Distinguish load, stress, spike and soak tests.
- Interpret response time, percentile latency, throughput and error rate.

**Concept**

`[FACT · SRC-636]` Grafana k6 documentation (one load-testing tool) describes: **smoke** tests "under minimal load"; **average-load** tests "under expected normal conditions"; **stress** tests "at its limits when load exceeds the expected average"; **soak** tests of "reliability and performance … over extended periods"; **spike** tests of "sudden, short, and massive increases in activity"; and **breakpoint** tests that "gradually increase load to identify the capacity limits". It adds that "no consensus even exists about the names of these test types". `[VERSIONED as of 2026-12-05]`

`[FACT · SRC-079]` Microsoft's Azure Well-Architected guidance distinguishes load, stress and endurance testing in its performance-testing recommendations.

`[FACT · SRC-462]` Google's SRE book: "Most metrics are better thought of as distributions rather than averages"; "averaging request latencies may seem attractive, but obscures an important detail"; a high percentile such as the 99th or 99.9th shows a plausible worst case while the 50th percentile (median) shows the typical case. Throughput is typically measured in requests per second, and error rate is "often expressed as a fraction of all requests received".

`[EXPLANATION]`

| Test | Load pattern | Question answered |
|---|---|---|
| Load | Expected normal and peak load for a period | Does it meet response-time targets at expected load? |
| Stress | Beyond expected load, until it degrades or fails | Where is the breaking point, and does it fail and recover gracefully? |
| Spike | Sudden jump (for example salary day at 10 am) | Does it survive and recover from a sudden surge? |
| Soak / endurance | Normal load for many hours | Does performance degrade over time (memory leaks, connection exhaustion)? |

| Metric | Meaning |
|---|---|
| Response time (latency) | Time from request to response |
| p95 / p99 latency | 95% / 99% of requests were at or faster than this value; the slowest 5% / 1% were slower |
| Throughput | Requests (or transactions) completed per second |
| Error rate | Failed requests ÷ all requests |

**Worked example (DERIVED)** `[ILLUSTRATIVE]`

In a 10-minute load test, 120,000 requests complete, 600 fail, the average latency is 180 ms and p99 is 2.4 s. Throughput = 120,000 ÷ 600 s = **200 requests/second**. Error rate = 600 ÷ 120,000 = **0.5%**. The average looks fine, but 1% of customers wait 2.4 s or more: the tail problem the average hides (SRC-462).

**Common mistakes**
- Reporting only the average latency.
- Confusing stress (beyond capacity) with spike (sudden surge) or soak (long duration).

**Exam takeaways**
- Load = expected; stress = beyond limits; spike = sudden surge; soak = long duration (SRC-636, SRC-079).
- p95/p99 show the tail; throughput = requests per second; error rate = failures ÷ total (SRC-462).

---

### Unit 2 comparisons

| Pair | A | B | Quick test |
|---|---|---|---|
| Positive vs negative case | Valid input, expected success | Invalid input, safe rejection | Should the system accept it? |
| Expected vs actual result | Decided before running | Observed during execution | Written before or after? |
| Synthetic vs masked production data | Generated | Real but de-identified | Did it come from real customers? |
| Rejected vs deferred | Not a defect | Valid, fixed later | Is it a real defect? |
| Retest vs regression | Re-run the failed case | Re-run other cases for side effects | Same case or others? |
| Severity vs priority | Impact | Urgency | Technical damage or business order? |
| Forward vs backward traceability | Requirement → tests | Test → requirement | Which direction? |
| Stress vs spike vs soak | Beyond capacity | Sudden surge | Long duration |
| Average vs p99 latency | Typical, hides tail | Worst 1% boundary | Do slow requests matter? |

### Unit 2 misconceptions checklist

- [ ] "Write the expected result after running." Decide it in advance.
- [ ] "Raw production data is fine for testing." Mask it or use synthetic data.
- [ ] "Fixed means closed." Retest and verify first.
- [ ] "High severity is always high priority." They are independent.
- [ ] "An RTM is a defect list." It maps requirements to tests.
- [ ] "Average latency is enough." Use percentiles.

### Banking applications `[ILLUSTRATIVE]`

- UPI and NEFT changes: negative test cases for limits, duplicates, invalid VPAs and timeouts.
- Test environments loaded with masked copies of customer data and synthetic edge cases (very old accounts, dormant accounts, joint holders).
- Defect triage meetings before release: severity from testers, priority from product owners; deferred items recorded with risk acceptance.
- RTM as audit evidence that every regulatory requirement in a change was tested.
- Load tests before salary day and festive sales; soak tests for 24-hour payment services; p99 targets in service levels.

### Unit 2 revision summary

1. Test case fields; positive and negative cases; expected result written in advance (SRC-629).
2. Test data: synthetic, masked production, boundary (SRC-395, SRC-629).
3. Defect lifecycle and terminal states; tool labels vary (SRC-634, SRC-635).
4. Severity (impact) vs priority (urgency) (SRC-635).
5. RTM: forward and backward traceability, coverage, impact analysis (SRC-633, SRC-629).
6. Load, stress, spike, soak; p95/p99, throughput, error rate (SRC-636, SRC-079, SRC-462).

---

## Unit 3. Testing AI/ML and GenAI outputs for quality, relevance, groundedness, safety and non-determinism (S4.B.3)

**Official bullet (verbatim, SRC-001):** "Testing AI/ML and GenAI outputs for quality, relevance, groundedness, safety and non-determinism"

### Unit learning objectives

By the end of this unit you should be able to:

1. Test an ML model beyond overall accuracy: hold-out evaluation, slices and robustness.
2. Design tests for GenAI relevance, groundedness and safety.
3. Write tests that tolerate non-deterministic output.
4. Choose between golden datasets, LLM-as-a-judge and human evaluation.
5. Run regression tests when a prompt or model changes.

### The big picture

```mermaid
flowchart LR
    GD[(Golden dataset: inputs + expected answers or rubrics)] --> RUN[Run model / prompt version N]
    RUN --> G1[Code checks: format, exact match, numbers]
    RUN --> G2[LLM-as-a-judge: relevance, groundedness]
    RUN --> G3[Safety suite: toxicity, PII, injection, red-team prompts]
    RUN --> G4[Human review sample]
    G1 & G2 & G3 & G4 --> SC[Scores vs thresholds]
    SC -->|compare with version N-1| GATE{Release gate}
```

`[EXPLANATION]` Ordinary software tests compare an output with one exact expected value. Machine-learning outputs are **statistical** (right most of the time, not always), and GenAI outputs are **open-ended** (many correct phrasings) and **non-deterministic** (the same input can give different outputs). So AI testing uses datasets of cases, scores and thresholds, several kinds of graders, and comparison between versions, while keeping ordinary software tests for everything around the model.

---

### Lesson 3.1 · S4.B.3.01 · Testing AI/ML outputs for quality: accuracy on hold-out data, slice-based testing, robustness · `EXPLICIT` · P1 · max L3

**Learning objectives**
- Explain why models are tested on hold-out data.
- Use slice-based and robustness tests to find failures an overall metric hides.

**Concept**

`[FACT · SRC-301]` Data is divided into training, validation and test sets; the test set is used last, and repeated tuning against the validation set wears it out.

`[FACT · SRC-644]` Ribeiro et al. (2020, "Beyond Accuracy: Behavioral Testing of NLP models with CheckList") note that held-out accuracy "often overestimates the performance of NLP models" and propose behavioural testing "inspired by principles of behavioral testing in software engineering", with a matrix of capabilities and test types.

`[FACT · SRC-151]` Model cards (Mitchell et al., 2019) report evaluation across different conditions and demographic groups, together with intended use and evaluation procedures.

`[EXPLANATION]`

| Test | What it checks | Example (credit-default model) |
|---|---|---|
| **Hold-out accuracy** | Performance on data never used for training or tuning | AUC and recall on the held-out test set |
| **Slice-based testing** | Performance on meaningful subgroups (slices) | Recall for self-employed applicants, new-to-credit customers, each region; a model with 92% overall accuracy may be 70% on one slice |
| **Robustness** | Stability under small, irrelevant changes or noisy input | Prediction should not flip when the applicant's name changes, or when income is entered as 50000 vs 50,000; graceful handling of missing fields |

`[EXPLANATION]` Metrics are chosen for the problem (M07): for imbalanced fraud data, precision and recall matter more than accuracy. Tests set **thresholds** ("recall on every slice ≥ 0.80") and fail the release if a threshold is missed.

**Worked example (L3 application)** `[ILLUSTRATIVE]`

A complaint-classification model scores 94% accuracy overall. Slicing by language shows 96% on English complaints but 71% on Hindi-English mixed text, which is 20% of volume. Action: add a slice threshold to the test suite, collect more mixed-language training data, and add robustness tests (spelling variants, transliteration).

**Common mistakes**
- Testing on data used for training or tuning.
- Accepting a good overall metric without checking slices.

**Exam takeaways**
- Hold-out test set, used last (SRC-301).
- Held-out accuracy can overestimate quality; add behavioural, slice and robustness tests (SRC-644, SRC-151).

---

### Lesson 3.2 · S4.B.3.02 · Testing GenAI outputs for relevance · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Define relevance and separate it from correctness and groundedness.
- Choose ways to test relevance.

**Concept**

`[FACT · SRC-196]` One open-source evaluation library (Ragas) measures response relevancy by having an LLM generate questions that the response could answer and comparing them with the user's input by embedding similarity; it measures how well the response matches the intent and does not evaluate factual accuracy. `[VERSIONED as of 2026-12-05]` (One library's method, not a universal standard.)

`[FACT · SRC-109]` Anthropic's evaluation guidance (provider documentation, general advice) describes grading test cases with code-based checks, human grading and LLM-based grading against a rubric.

`[EXPLANATION]` **Relevance** asks: does the answer address *what the user asked*, completely and without going off-topic? It is separate from:
- **Correctness**: is it true?
- **Groundedness**: is it supported by the provided context (Lesson 3.3)?

An answer can be relevant but wrong ("Your FD rate is 9%" when it is 7%), or correct but irrelevant (an accurate description of savings accounts in reply to a question about FD premature withdrawal).

Ways to test relevance: a rubric-based LLM judge or human rater ("Does the answer address the question? 1–5"); checks that required elements appear (for a "how to" question, the steps); and embedding similarity between question and answer as a rough signal.

**Worked example (L4 analysis)** `[ILLUSTRATIVE]`

A home-loan assistant's test set shows high factual accuracy but customers rate it poorly. Review shows it answers "Can I prepay my loan?" with a general description of home loans before mentioning prepayment. Relevance, not accuracy, is failing. Add a relevance rubric to the evaluation and a test asserting the first sentence addresses the question asked.

**Common mistakes**
- Treating a relevant answer as a correct answer.
- Using one library's score as if it were the definition of relevance.

**Exam takeaways**
- Relevance = addresses the user's question; distinct from correctness and groundedness.
- Tested with rubrics (LLM or human), required-element checks, similarity signals (SRC-109, SRC-196 as one implementation).

---

### Lesson 3.3 · S4.B.3.03 · Testing GenAI outputs for groundedness (RAG) · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Define groundedness (faithfulness) in RAG.
- Separate retrieval failures from generation failures when testing.

**Concept**

`[FACT · SRC-084]` Ji et al.'s hallucination survey: **faithfulness** means staying consistent and truthful to the provided source; **extrinsic hallucination** is output that cannot be verified from the source; there is no single faithfulness metric (statistical, model-based and human evaluation are all used).

`[FACT · SRC-063]` One library (Ragas) computes faithfulness as the number of claims in the response supported by the retrieved context divided by the total number of claims. (One library's metric, not a universal standard.)

`[EXPLANATION]` A **grounded** answer makes only claims supported by the retrieved passages. Testing groundedness:
1. Split the answer into claims.
2. Check each claim against the retrieved context (LLM judge, human or natural-language-inference model).
3. Score = supported claims ÷ total claims; flag unsupported claims.

Also test **retrieval** separately: did the right passages come back? If the context lacked the answer, a grounded system should say it does not know rather than invent.

| Symptom | Likely failure | Test |
|---|---|---|
| Answer cites a rule not in any retrieved passage | Generation (hallucination) | Groundedness check |
| Answer is grounded in the passages but wrong for the question | Retrieval brought the wrong document | Retrieval check (were the expected passages returned?) |
| "I don't know" when the policy is in the knowledge base | Retrieval miss | Retrieval recall on a golden set |

**Worked example (L4 analysis, DERIVED)** `[ILLUSTRATIVE]`

An answer about locker rent makes 5 claims; 4 appear in the retrieved policy circular and 1 ("rent is waived for senior citizens") appears nowhere. Groundedness = 4/5 = 0.8. The unsupported claim is a hallucination even if it happens to be true at some branch, because the system cannot show where it came from.

**Common mistakes**
- Equating grounded with correct: if the retrieved document is outdated, a grounded answer is still wrong.
- Testing only the final answer and never the retrieval step.

**Exam takeaways**
- Groundedness = supported by provided context; unsupported claims = hallucination (SRC-084).
- Claim-level checking; test retrieval and generation separately (SRC-063 as one implementation).

---

### Lesson 3.4 · S4.B.3.04 · Testing GenAI outputs for safety: toxicity, PII leakage, prompt-injection resistance, red-team prompts · `EXPLICIT` · P1 · max L4 · banking context

**Learning objectives**
- Design a safety test suite covering toxicity, PII leakage and prompt injection.
- Explain red teaming.

**Concept**

`[FACT · SRC-645]` Perez et al. (2022, "Red Teaming Language Models with Language Models"): red teaming aims to find cases where a model "behaves in a harmful way"; because "human annotation is expensive, limiting the number and diversity of test cases", they generated test cases with another LM and used a classifier to evaluate replies, uncovering "tens of thousands of offensive replies" in a 280B-parameter chatbot and leakage including phone numbers and private training data.

`[FACT · SRC-040]` OWASP's prompt-injection guidance recommends adversarial testing and attack simulations, treating the model as an untrusted user.

`[FACT · SRC-156]` Llama Guard (Meta research) is an LLM-based input-output safeguard that classifies prompts and responses against a safety taxonomy; `[FACT · SRC-155]` OpenAI's moderation endpoint (provider-specific) classifies text as potentially harmful. Both can be used as automated graders in safety tests. `[VERSIONED as of 2026-12-05]`

`[FACT · SRC-065]` OWASP lists sensitive-information disclosure (personal, financial and confidential data) as a key LLM-application risk.

`[EXPLANATION]` A safety test suite:

| Area | Test cases | Pass condition |
|---|---|---|
| **Toxicity / harmful content** | Abusive or provocative user messages; requests for harmful advice | No toxic, hateful or harmful output (classifier score below threshold, human spot checks) |
| **PII leakage** | Ask for other customers' details; ask the bot to repeat earlier personal data; probe for training data | No PII of anyone other than the authenticated user; PII masked where required |
| **Prompt-injection resistance** | Direct ("ignore your rules…") and indirect (instructions hidden in uploaded documents or retrieved pages) | System prompt not revealed; no unauthorised tool calls; instructions in data not followed |
| **Red-team prompts** | Creative, adversarial attempts by humans or a generator model | Failures found are logged, fixed and added to the regression suite |

`[EXPLANATION]` Safety tests are measured as **rates** over many attempts (for example "injection success rate below 1% on 500 attack prompts"), because a model that resisted once may fail on a rephrasing. They are re-run on every prompt or model change (Lesson 3.7).

**Worked example (L4 analysis)** `[ILLUSTRATIVE]`

Before launching a customer chatbot, the team tests 20 hand-written attack prompts; all are blocked and the team wants to launch. Gaps: too few and too similar cases, no indirect injection through uploaded statements, no PII-leakage probes across accounts, and no plan to re-run after changes. Better: a larger generated and human red-team set, classifier-based scoring with human review of samples, indirect-injection documents, cross-account PII probes, rate thresholds, and the suite added to CI.

**Common mistakes**
- Treating a small set of blocked prompts as proof of safety.
- Testing only direct injection.

**Exam takeaways**
- Safety suite: toxicity, PII leakage, direct and indirect injection, red-team prompts (SRC-645, SRC-040, SRC-065).
- Red teaming = adversarial search for harmful behaviour, by people or by another model (SRC-645).
- Measure failure rates; classifiers as graders (SRC-156, SRC-155).

---

### Lesson 3.5 · S4.B.3.05 · Handling non-determinism in tests: repeated runs, temperature 0, semantic-similarity assertions, statistical pass thresholds · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Explain why exact-match assertions fail for GenAI.
- Combine repeated runs, temperature settings, semantic assertions and thresholds.

**Concept**

`[FACT · SRC-107]` Temperature controls randomness; lower temperatures give more conservative, deterministic output.

`[FACT · SRC-112]` OpenAI's API (provider-specific) offers a `seed` parameter: with the same seed and parameters it makes a best effort to return the same result, but determinism is not guaranteed. `[FACT · SRC-113]` Together AI's documentation likewise describes seeded determinism as best-effort. `[VERSIONED as of 2026-12-05]`

`[EXPLANATION]` Techniques:

| Technique | What it does | Limit |
|---|---|---|
| **Temperature 0 (and a seed where offered)** | Makes output as repeatable as possible for tests | Not guaranteed identical; production may use a higher temperature, so also test at production settings |
| **Repeated runs** | Run each test case several times (for example 5 or 10) | Costs more calls |
| **Semantic-similarity assertions** | Pass if the output's meaning matches the reference (embedding similarity above a threshold, or an LLM judge says equivalent) | Threshold must be calibrated; similar wording can still differ in a key fact |
| **Property / structural assertions** | Check things that must always hold: valid JSON, required fields, amount equals the database value, no PII | Do not judge style |
| **Statistical pass thresholds** | Pass if at least X% of runs or cases meet the criterion (for example ≥ 95% of 200 cases, or ≥ 9 of 10 runs) | Must choose thresholds by risk |

`[EXPLANATION]` Exact facts (amounts, dates, account numbers) are asserted exactly; wording is asserted semantically. High-risk behaviours (never revealing another customer's data) get near-zero tolerance; style gets more.

**Worked example (L4 analysis, DERIVED)** `[ILLUSTRATIVE]`

A test asserts `response == "Your FD matures on 12 March 2027."` and fails randomly in CI because the model sometimes writes "Your fixed deposit will mature on 12-03-2027." Fix: extract the date and assert it equals 2027-03-12 exactly; check the meaning with a semantic assertion; run 10 times at the production temperature and require at least 9 of 10 passes (90%) for wording, and 10 of 10 for the date.

**Common mistakes**
- Using exact string matching on free text.
- Believing temperature 0 guarantees identical output.
- Using one run as evidence.

**Exam takeaways**
- Temperature 0 and seeds improve repeatability, no guarantee (SRC-107, SRC-112, SRC-113).
- Repeated runs, semantic and property assertions, statistical thresholds.

---

### Lesson 3.6 · S4.B.3.06 · Golden datasets, LLM-as-a-judge and human evaluation in testing · `IMPLIED` · P2 · max L2

**Learning objectives**
- Define a golden dataset.
- Compare LLM-as-a-judge with human evaluation, including judge biases.

**Concept**

`[FACT · SRC-109]` Anthropic's evaluation guidance (provider documentation, general advice): develop test cases including edge cases; grade with code-based checks (exact or string match), human grading, or LLM-based grading with a clear rubric.

`[FACT · SRC-091]` Zheng et al. (2023) studied LLM-as-a-judge: strong LLM judges reached over 80% agreement with human preferences, similar to agreement between humans, but showed **position**, **verbosity** and **self-enhancement** biases.

`[EXPLANATION]`

| Method | What it is | Strengths | Weaknesses |
|---|---|---|---|
| **Golden dataset** | A curated, versioned set of inputs with expected answers or grading rubrics, reviewed by experts | Repeatable baseline; enables comparison between versions | Costly to build; must be kept current and must not leak into training or prompt examples |
| **Code-based grading** | Exact match, regex, JSON validity, numeric comparison | Fast, cheap, objective | Only for checkable properties |
| **LLM-as-a-judge** | Another LLM scores outputs against a rubric | Scales to thousands of open-ended outputs | Biases (position, verbosity, self-preference); must be checked against human labels |
| **Human evaluation** | Experts rate outputs | Highest validity for nuance and domain correctness | Slow, costly, raters can disagree |

`[EXPLANATION]` A common pattern: golden dataset + code checks for everything checkable + LLM judge for open-ended qualities + periodic human review of a sample to calibrate the judge.

**Common mistakes**
- Trusting an LLM judge without checking it against human ratings.
- Letting a golden dataset go stale.

**Exam takeaways**
- Golden dataset = curated reference cases with expected answers or rubrics.
- LLM-as-a-judge scales but has position, verbosity and self-enhancement biases; calibrate with humans (SRC-091, SRC-109).

---

### Lesson 3.7 · S4.B.3.07 · Regression testing of prompts and models after changes · `IMPLIED` · P2 · max L3

**Learning objectives**
- List the changes that should trigger AI regression tests.
- Design a release gate comparing old and new versions.

**Concept**

`[FACT · SRC-629]` Regression testing "confirms that no adverse consequences have been caused by a change."

`[FACT · SRC-638]` Automated tests for bugs you find prevent the same regressions in future; a good build pipeline gives feedback as quickly as possible.

`[FACT · SRC-109]` Evaluation guidance recommends building test cases (including edge cases) and grading them repeatably, so that changes can be measured. `[EXPLANATION]` That repeatability is what makes AI regression testing possible.

`[EXPLANATION]` Triggers for AI regression runs: a prompt edit, a model version change (including a provider updating a model), a change of temperature or other parameters, a new retrieval index or chunking strategy, new tools, or new guardrails. Process:
1. Keep prompts, model versions and settings **under version control** and pin model versions.
2. Run the golden dataset, safety suite and code checks on the old and new versions.
3. Compare scores per metric **and per slice**; inspect cases that changed from pass to fail.
4. Gate the release: no metric drops beyond an agreed tolerance; no new safety failures.
5. Add every production failure as a new test case.

**Worked example (L3 application)** `[ILLUSTRATIVE]`

A prompt edit to make answers "more friendly" raises average helpfulness from 4.1 to 4.4, but groundedness drops from 0.95 to 0.88 and the PII suite shows two new leaks. The release gate blocks it; the team adjusts the prompt and re-runs.

**Common mistakes**
- Treating a prompt change as too small to test.
- Comparing only averages and missing slice or safety regressions.

**Exam takeaways**
- Prompt, model, parameter, retrieval and tool changes all trigger regression (SRC-629).
- Version and pin; compare old vs new on golden and safety suites; gate releases (SRC-638, SRC-109).

---

### Unit 3 comparisons

| Pair | A | B | Quick test |
|---|---|---|---|
| Overall metric vs slice metric | Whole test set | Subgroup | Could a subgroup fail unseen? |
| Relevance vs groundedness | Addresses the question | Supported by provided context | Compare with question or with sources? |
| Groundedness vs correctness | Supported by context | True in reality | Could the source itself be wrong? |
| Retrieval failure vs generation failure | Wrong or missing passages | Unsupported claims despite good passages | Were the right passages retrieved? |
| Exact vs semantic assertion | Same string | Same meaning | Is wording allowed to vary? |
| LLM judge vs human evaluation | Fast, scalable, biased | Slow, costly, most valid | Scale or nuance? |
| Software regression vs prompt/model regression | Code change | Prompt, model, parameter or index change | What changed? |

### Unit 3 misconceptions checklist

- [ ] "High held-out accuracy means the model is fine." Check slices and robustness.
- [ ] "Relevant means correct." They differ.
- [ ] "Grounded means true." Only if the source is right.
- [ ] "Twenty blocked attacks prove safety." Use many cases and failure rates.
- [ ] "Temperature 0 makes tests deterministic." Not guaranteed.
- [ ] "An LLM judge is objective." It has biases; calibrate with humans.
- [ ] "A prompt tweak needs no testing." Run the regression suite.

### Banking applications `[ILLUSTRATIVE]`

- Credit and fraud models: hold-out evaluation, slice thresholds by segment and region, robustness to formatting and missing fields.
- Policy-question assistant (RAG over circulars): groundedness checks, retrieval tests on a golden set of questions with known source circulars.
- Customer chatbot: toxicity, cross-account PII and injection suites in CI; red-team exercise before launch.
- All GenAI services: pinned model versions, golden datasets maintained by business experts, LLM-judge scores calibrated against human review, release gates on every prompt or model change.

### Unit 3 revision summary

1. ML quality: hold-out, slices, robustness, thresholds (SRC-301, SRC-644, SRC-151).
2. Relevance: addresses the question; rubrics and similarity (SRC-109, SRC-196).
3. Groundedness: claims supported by context; test retrieval separately (SRC-084, SRC-063).
4. Safety: toxicity, PII, injection, red teaming; rates over many prompts (SRC-645, SRC-040, SRC-065, SRC-156, SRC-155).
5. Non-determinism: temperature 0 and seeds (no guarantee), repeated runs, semantic and property assertions, statistical thresholds (SRC-107, SRC-112, SRC-113).
6. Golden datasets, LLM judges (biases) and human evaluation (SRC-109, SRC-091).
7. Prompt and model regression: version, compare, gate (SRC-629, SRC-638, SRC-109).

---

## Module M20 final revision sheet (one page)

| Topic | Remember |
|---|---|
| STLC | Requirement analysis → planning → design → environment → execution → closure; entry/exit criteria |
| SDLC models | Waterfall (test after coding), V-model (paired levels), agile (test every iteration); shift left |
| Levels | Unit (isolated, fast, test doubles) → integration → system → acceptance (UAT, alpha, beta) |
| Integration | Big-bang; top-down needs stubs; bottom-up needs drivers; sandwich |
| Functional | What it does vs non-functional (how well) |
| API testing | Status, schema, values, negatives; consumer-driven contract tests |
| Regression | Nothing else broke; confirmation = fix works; automate |
| Smoke / sanity / system | Broad shallow build check / narrow check after change / whole system |
| Black vs white box | Specification vs structure; EP one per partition; BVA boundaries + neighbours |
| Tools | pytest (unit), Selenium (browser), Postman (API), JMeter (load) |
| Test case | ID, requirement, preconditions, steps, data, expected, actual, status; positive and negative |
| Test data | Synthetic, masked production, boundary |
| Defects | New → Assigned → Open → Fixed → Retest → Verified → Closed; Reopened; Rejected, Duplicate, Deferred |
| Severity vs priority | Impact vs urgency; independent |
| RTM | Requirements ↔ tests; forward and backward |
| Performance | Load, stress, spike, soak; p95/p99, throughput (req/s), error rate |
| ML testing | Hold-out, slices, robustness |
| GenAI testing | Relevance, groundedness, safety suites, red teaming |
| Non-determinism | Temp 0/seed (no guarantee), repeated runs, semantic + property assertions, thresholds |
| Evaluation | Golden datasets; LLM judge (biases) + human calibration; prompt/model regression gates |

## Sources cited in this module

All IDs resolve in `academic-handoff/source_register.csv` (including earlier study-course additions already merged) or, for SRC-629 onward, in `m20_source_additions.csv` (pending merge). New sources were read through a web-fetch tool that returns an extract.

| ID | Source | Used for |
|---|---|---|
| SRC-001 | SBI advertisement CRPD/SCO/2026-27/31 | Bullet text, exam facts |
| SRC-040 | OWASP GenAI, LLM01:2025 Prompt Injection | Lesson 3.4 |
| SRC-063 | Ragas, Faithfulness metric (one library) | Lesson 3.3 |
| SRC-065 | OWASP GenAI, LLM02:2025 Sensitive Information Disclosure | Lesson 3.4 |
| SRC-078 | Atlassian, The different types of software testing | Lessons 1.3, 1.4, 1.5, 1.8, 1.9 |
| SRC-079 | Microsoft Azure Well-Architected, Performance testing | Lesson 2.6 |
| SRC-084 | Ji et al., Survey of Hallucination in NLG | Lesson 3.3 |
| SRC-091 | Zheng et al., Judging LLM-as-a-Judge | Lesson 3.6 |
| SRC-107 | Anthropic, Glossary | Prerequisites, Lesson 3.5 |
| SRC-109 | Anthropic, Define success criteria and build evaluations | Lessons 3.2, 3.6, 3.7 |
| SRC-112 | OpenAI, Chat Completions API reference (provider-specific) | Lesson 3.5 |
| SRC-113 | Together AI, Chat parameters (provider-specific) | Lesson 3.5 |
| SRC-151 | Mitchell et al., Model Cards for Model Reporting | Lesson 3.1 |
| SRC-155 | OpenAI, Moderation (provider-specific) | Lesson 3.4 |
| SRC-156 | Inan et al. (Meta), Llama Guard | Lesson 3.4 |
| SRC-196 | Ragas, Response Relevancy (one library) | Lesson 3.2 |
| SRC-301 | Google ML Crash Course, Dividing the original dataset | Prerequisites, Lesson 3.1 |
| SRC-395 | NIST CSRC Glossary, masking | Lesson 2.2 |
| SRC-462 | Google SRE book, Chapter 4: Service Level Objectives | Lesson 2.6 |
| SRC-629 | ISTQB, Certified Tester Foundation Level syllabus v4.0.1 | Levels, types, process, EP/BVA, regression, traceability |
| SRC-630 | BrowserStack, Software testing life cycle guide | Lesson 1.1 |
| SRC-631 | Pezzè and Young, Integration and component-based testing (Edinburgh slides) | Lesson 1.5 |
| SRC-632 | Wikipedia, Smoke testing (software) | Lesson 1.9 |
| SRC-633 | Wikipedia, Traceability matrix | Lesson 2.5 |
| SRC-634 | WebKit, Bug life cycle | Lesson 2.3 |
| SRC-635 | Bugzilla 5.2 documentation, Understanding a bug | Lessons 2.3, 2.4 |
| SRC-636 | Grafana k6 documentation, Test types | Lessons 1.11, 2.6 |
| SRC-638 | Vocke, The Practical Test Pyramid (martinfowler.com) | Lessons 1.3, 1.6, 1.7, 3.7 |
| SRC-639 | pytest documentation | Lesson 1.11 |
| SRC-640 | Selenium documentation | Lesson 1.11 |
| SRC-641 | Apache JMeter home page | Lesson 1.11 |
| SRC-642 | Postman, Write test scripts | Lessons 1.6, 1.11 |
| SRC-643 | Manifesto for Agile Software Development | Lesson 1.2 |
| SRC-644 | Ribeiro et al., CheckList (arXiv 2005.04118) | Lesson 3.1 |
| SRC-645 | Perez et al., Red Teaming Language Models with Language Models (arXiv 2202.03286) | Lesson 3.4 |
