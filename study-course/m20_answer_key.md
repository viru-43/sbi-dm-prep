# Module M20: answer key and explanations

**Status:** Reviewed 2026-12-05 (Claude (delegated review for Virendra)): 61 items APPROVED, 0 RETIRED (none), 0 kept DRAFT_FOR_REVIEW. All items stay inactive (active=false). Do not open this file until you have answered the whole set.

**Version:** m20 v1 (5 Dec 2026).

**How to read it.** Each entry gives the keyed answer for the 5-option form and for the 4-option form (`options_4` in the question file), the explanation with source IDs, why each wrong option is wrong, and the lesson to revisit. Source IDs resolve in the source register.

**After checking:** tag each miss with one error tag (CONCEPT_GAP, CONFUSION_BETWEEN_SIMILAR_TERMS, MISREAD_QUESTION, CALCULATION_SLIP, TIME_PRESSURE_GUESS, OVERTHINKING_CHANGED_CORRECT, OUT_OF_SYLLABUS_UNKNOWN) and re-read the named lesson before re-trying.

## PS-M20-U1: Unit 1: Software-testing lifecycle; unit, functional, integration, API, regression and User Acceptance Testing

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-13240 | S4.B.1.01 | C | D | D1 / L1 |
| 2 | IT-13241 | S4.B.1.02 | E | D | D1 / L1 |
| 3 | IT-13242 | S4.B.1.03 | D | C | D1 / L1 |
| 4 | IT-13243 | S4.B.1.05 | C | A | D1 / L1 |
| 5 | IT-13244 | S4.B.1.08 | C | D | D1 / L1 |
| 6 | IT-13245 | S4.B.1.11 | C | D | D1 / L1 |
| 7 | IT-13246 | S4.B.1.07 | E | B | D1 / L2 |
| 8 | IT-13247 | S4.B.1.01 | E | A | D2 / L2 |
| 9 | IT-13248 | S4.B.1.02 | B | B | D2 / L2 |
| 10 | IT-13249 | S4.B.1.02 | E | D | D2 / L2 |
| 11 | IT-13250 | S4.B.1.05 | C | B | D2 / L2 |
| 12 | IT-13251 | S4.B.1.05 | C | D | D2 / L2 |
| 13 | IT-13252 | S4.B.1.10 | C | B | D2 / L2 |
| 14 | IT-13253 | S4.B.1.11 | D | A | D2 / L2 |
| 15 | IT-13254 | S4.B.1.03 | B | C | D2 / L2 |
| 16 | IT-13255 | S4.B.1.04 | A | C | D2 / L2 |
| 17 | IT-13256 | S4.B.1.06 | A | B | D2 / L2 |
| 18 | IT-13257 | S4.B.1.08 | E | D | D2 / L2 |
| 19 | IT-13258 | S4.B.1.09 | D | A | D2 / L2 |
| 20 | IT-13259 | S4.B.1.10 | C | B | D2 / L3 |
| 21 | IT-13260 | S4.B.1.01 | D | C | D3 / L2 |
| 22 | IT-13261 | S4.B.1.09 | B | A | D3 / L3 |
| 23 | IT-13262 | S4.B.1.10 | C | C | D3 / L3 |
| 24 | IT-13263 | S4.B.1.06 | D | A | D3 / L3 |
| 25 | IT-13264 | S4.B.1.07 | D | B | D3 / L3 |
| 26 | IT-13265 | S4.B.1.09 | B | B | D4 / L4 |
| 27 | IT-13266 | S4.B.1.10 | A | C | D4 / L4 |

### 1. IT-13240 · S4.B.1.01 · conceptual · D1 / L1 · FOUNDATION

**Question.** In the software-testing lifecycle, which phase produces the test plan?

- A. Requirement analysis
- B. Test environment setup
- C. Test planning
- D. Test execution
- E. Test closure

**Answer: C** (4-option form: D). Test planning

**Explanation.** The test plan (scope, approach, resources, schedule, entry and exit criteria) is the output of test planning (SRC-630; Lesson 1.1).

**Why the other options are wrong:**
- A: Requirement analysis identifies what is testable.
- B: Environment setup prepares where tests run.
- D: Execution produces results and defect reports.
- E: Closure produces the summary report.

**Sources:** SRC-630. **Revisit:** m20_learning_notes.md Lesson 1.1.

### 2. IT-13241 · S4.B.1.02 · conceptual · D1 / L1 · FOUNDATION

**Question.** In the waterfall model, in which phase is the program code written?

- A. System design
- B. Testing
- C. Maintenance
- D. Requirements analysis
- E. Implementation

**Answer: E** (4-option form: D). Implementation

**Explanation.** Waterfall runs requirements, design, implementation (coding), testing, deployment and maintenance in sequence; code is written in implementation (Lesson 1.2).

**Why the other options are wrong:**
- A: Design decides structure before coding.
- B: Testing follows coding in waterfall.
- C: Maintenance follows release.
- D: Requirements analysis defines what to build.

**Sources:** SRC-629. **Revisit:** m20_learning_notes.md Lesson 1.2.

### 3. IT-13242 · S4.B.1.03 · conceptual · D1 / L1 · FOUNDATION

**Question.** What does a unit test check?

- A. Response times under peak load
- B. The whole system from end to end
- C. The interface between two services
- D. One function or class in isolation
- E. Business readiness through user sign-off

**Answer: D** (4-option form: C). One function or class in isolation

**Explanation.** Unit tests check individual methods, functions or classes, in isolation and quickly (SRC-078, SRC-638; Lesson 1.3).

**Why the other options are wrong:**
- A: That is performance testing.
- B: That is end-to-end or system testing.
- C: That is integration testing.
- E: That is acceptance testing.

**Sources:** SRC-078, SRC-638. **Revisit:** m20_learning_notes.md Lesson 1.3.

### 4. IT-13243 · S4.B.1.05 · conceptual · D1 / L1 · FOUNDATION

**Question.** In top-down integration testing, what stands in for lower-level modules that are still unfinished?

- A. Test oracles
- B. Traceability links
- C. Stubs
- D. Drivers
- E. Load generators

**Answer: C** (4-option form: A). Stubs

**Explanation.** Top-down integration works from the top of the uses hierarchy and needs stubs for lower modules; bottom-up needs drivers (SRC-631; Lesson 1.5).

**Why the other options are wrong:**
- A: An oracle decides expected results; it does not replace modules.
- B: Traceability links connect requirements and tests.
- D: Drivers replace callers in bottom-up integration.
- E: Load generators are for performance tests.

**Sources:** SRC-631. **Revisit:** m20_learning_notes.md Lesson 1.5.

### 5. IT-13244 · S4.B.1.08 · conceptual · D1 / L1 · FOUNDATION

**Question.** Who normally performs user acceptance testing?

- A. The developers who wrote and unit-tested the code
- B. Database administrators
- C. Business users or their representatives
- D. External auditors after go-live
- E. An automated build server only

**Answer: C** (4-option form: D). Business users or their representatives

**Explanation.** UAT is a form of acceptance testing that validates readiness for deployment, done by business users (SRC-629, SRC-078; Lesson 1.8).

**Why the other options are wrong:**
- A: Developers do unit testing, not UAT.
- B: DBAs are not the business owners.
- D: Audit after go-live is not acceptance testing.
- E: UAT needs human business judgement.

**Sources:** SRC-629, SRC-078. **Revisit:** m20_learning_notes.md Lesson 1.8.

### 6. IT-13245 · S4.B.1.11 · conceptual · D1 / L1 · FOUNDATION

**Question.** Which tool is designed mainly for load and performance testing?

- A. Selenium
- B. Bugzilla
- C. Apache JMeter
- D. Pact
- E. pytest

**Answer: C** (4-option form: D). Apache JMeter

**Explanation.** JMeter is designed to load test functional behaviour and measure performance, at protocol level (SRC-641; Lesson 1.11).

**Why the other options are wrong:**
- A: Selenium automates browsers.
- B: Bugzilla tracks defects.
- D: Pact supports contract tests.
- E: pytest writes unit and integration tests.

**Sources:** SRC-641. **Revisit:** m20_learning_notes.md Lesson 1.11.

### 7. IT-13246 · S4.B.1.07 · conceptual · D1 / L2 · FOUNDATION

**Question.** After a rounding defect is fixed, the tester reruns the test that originally failed. What is this called?

- A. Alpha testing
- B. Regression testing
- C. Smoke testing
- D. Load testing
- E. Confirmation testing

**Answer: E** (4-option form: B). Confirmation testing

**Explanation.** Confirmation testing confirms the original defect is fixed; regression testing checks that the change caused no other adverse effects (SRC-629; Lesson 1.7).

**Why the other options are wrong:**
- A: Alpha testing is internal acceptance testing.
- B: Regression looks for side effects elsewhere.
- C: Smoke testing checks build stability.
- D: Load testing measures performance.

**Sources:** SRC-629. **Revisit:** m20_learning_notes.md Lesson 1.7.

### 8. IT-13247 · S4.B.1.01 · conceptual · D2 / L2 · FOUNDATION

**Question.** A test lead checks results against the exit criteria, records lessons learnt and issues a summary report. Which STLC phase is this?

- A. Test design
- B. Test environment setup
- C. Test planning
- D. Requirement analysis
- E. Test closure

**Answer: E** (4-option form: A). Test closure

**Explanation.** Closure checks exit criteria and produces the test summary report (SRC-630); ISTQB calls it test completion (SRC-629; Lesson 1.1).

**Why the other options are wrong:**
- A: Design writes test cases and data.
- B: Setup prepares the environment.
- C: Planning sets the criteria; it does not evaluate them at the end.
- D: Requirement analysis comes first.

**Sources:** SRC-630, SRC-629. **Revisit:** m20_learning_notes.md Lesson 1.1.

### 9. IT-13248 · S4.B.1.02 · conceptual · D2 / L2 · FOUNDATION

**Question.** In the V-model, which test level is paired with the requirements phase on the left side of the V?

- A. Smoke testing
- B. Acceptance testing
- C. Unit testing
- D. Confirmation testing
- E. Component integration testing

**Answer: B** (4-option form: B). Acceptance testing

**Explanation.** The V-model pairs each development phase with a test level: requirements with acceptance tests, down to module design with unit tests (Lesson 1.2; ISTQB names the V-model as a sequential model, SRC-629).

**Why the other options are wrong:**
- A: Smoke testing is a quick build check, not a V-model level.
- C: Unit testing pairs with module (detailed) design.
- D: Confirmation testing re-checks a fixed defect.
- E: Integration testing pairs with architecture design.

**Sources:** SRC-629. **Revisit:** m20_learning_notes.md Lesson 1.2.

### 10. IT-13249 · S4.B.1.02 · conceptual · D2 / L2 · FOUNDATION

**Question.** Which statement is one of the values in the Manifesto for Agile Software Development?

- A. Following a plan over responding to change
- B. Comprehensive documentation over working software
- C. Processes and tools over individuals and interactions
- D. Contract negotiation over customer collaboration
- E. Working software over comprehensive documentation

**Answer: E** (4-option form: D). Working software over comprehensive documentation

**Explanation.** The manifesto values individuals and interactions, working software, customer collaboration and responding to change more than the items on the right (SRC-643; Lesson 1.2).

**Why the other options are wrong:**
- A: This reverses the fourth value.
- B: This reverses the second value.
- C: This reverses the first value.
- D: This reverses the third value.

**Sources:** SRC-643. **Revisit:** m20_learning_notes.md Lesson 1.2.

### 11. IT-13250 · S4.B.1.05 · conceptual · D2 / L2 · FOUNDATION

**Question.** Why is a fault found in big-bang integration testing often hard to locate?

- A. It tests only the user interface layer
- B. It needs a large number of stubs and drivers to be written first
- C. All modules are joined at once, so any interface may be at fault
- D. It cannot be run with automated tools
- E. It always starts from the lowest-level modules

**Answer: C** (4-option form: B). All modules are joined at once, so any interface may be at fault

**Explanation.** Big bang tests only after integrating all modules: no scaffolding, but minimum observability and diagnosability and a high cost of repair (SRC-631; Lesson 1.5).

**Why the other options are wrong:**
- A: It tests the integrated whole, not only the UI.
- B: Big bang needs no scaffolding.
- D: Automation is possible; locating faults is the issue.
- E: Starting from the leaves is bottom-up.

**Sources:** SRC-631. **Revisit:** m20_learning_notes.md Lesson 1.5.

### 12. IT-13251 · S4.B.1.05 · conceptual · D2 / L2 · FOUNDATION

**Question.** Tests that check the interface between a loan service and a credit-score module belong to which test level?

- A. Acceptance testing
- B. Unit testing
- C. Integration testing
- D. Alpha testing
- E. System testing

**Answer: C** (4-option form: D). Integration testing

**Explanation.** Component integration testing focuses on interfaces and interactions between components (SRC-629, SRC-078; Lesson 1.5).

**Why the other options are wrong:**
- A: Acceptance testing validates readiness with users.
- B: Unit testing isolates one component.
- D: Alpha testing is a form of acceptance testing.
- E: System testing covers the whole product.

**Sources:** SRC-629, SRC-078. **Revisit:** m20_learning_notes.md Lesson 1.5.

### 13. IT-13252 · S4.B.1.10 · conceptual · D2 / L2 · FOUNDATION

**Question.** Basis-path testing based on a module's cyclomatic complexity is an example of which kind of testing?

- A. Black-box testing
- B. Acceptance testing
- C. White-box testing
- D. Performance testing
- E. Beta testing

**Answer: C** (4-option form: B). White-box testing

**Explanation.** White-box testing derives tests from internal structure (SRC-629); cyclomatic complexity counts independent paths through the code (Lesson 1.10).

**Why the other options are wrong:**
- A: Black-box testing uses specifications only.
- B: Acceptance testing validates business readiness.
- D: Performance testing measures speed and load.
- E: Beta testing uses external users.

**Sources:** SRC-629. **Revisit:** m20_learning_notes.md Lesson 1.10.

### 14. IT-13253 · S4.B.1.11 · conceptual · D2 / L2 · FOUNDATION

**Question.** A team wants to automate a browser flow: open the login page, enter credentials and check the dashboard. Which tool fits?

- A. Bugzilla
- B. Postman collections
- C. Apache JMeter
- D. Selenium WebDriver
- E. Grafana k6

**Answer: D** (4-option form: A). Selenium WebDriver

**Explanation.** Selenium enables and supports the automation of web browsers through WebDriver (SRC-640; Lesson 1.11).

**Why the other options are wrong:**
- A: Bugzilla is a defect tracker.
- B: Postman sends API requests, not browser actions.
- C: JMeter is not a browser; it works at protocol level.
- E: k6 is a load-testing tool.

**Sources:** SRC-640. **Revisit:** m20_learning_notes.md Lesson 1.11.

### 15. IT-13254 · S4.B.1.03 · application · D2 / L2 · FOUNDATION

**Question.** A unit test for a loan-eligibility function replaces the real credit-bureau call with an object that returns fixed scores. What is that object?

- A. A traceability matrix
- B. A test double (stub)
- C. A golden dataset
- D. A load generator
- E. A production replica

**Answer: B** (4-option form: C). A test double (stub)

**Explanation.** Stubs and mocks are test doubles that replace collaborators so a unit can be tested in isolation (SRC-638; Lesson 1.3).

**Why the other options are wrong:**
- A: An RTM maps requirements to tests.
- C: A golden dataset holds reference cases for evaluation.
- D: Load generators create traffic for performance tests.
- E: A replica would make it an integration test.

**Sources:** SRC-638. **Revisit:** m20_learning_notes.md Lesson 1.3.

### 16. IT-13255 · S4.B.1.04 · application · D2 / L2 · FOUNDATION

**Question.** Which of these is a functional test of a savings-account feature?

- A. A withdrawal that breaches minimum balance is rejected
- B. Screen-reader users can complete the withdrawal form
- C. The withdrawal API answers within 300 ms at the daily peak load
- D. The service runs 24 hours without memory growth
- E. The system recovers within 5 minutes after a crash

**Answer: A** (4-option form: C). A withdrawal that breaches minimum balance is rejected

**Explanation.** Functional testing evaluates what the system should do against requirements; speed, endurance, accessibility and recovery are non-functional attributes (SRC-629, SRC-078; Lesson 1.4).

**Why the other options are wrong:**
- B: Accessibility (usability) is non-functional.
- C: Response time is a performance (non-functional) attribute.
- D: Endurance is non-functional.
- E: Recoverability is non-functional.

**Sources:** SRC-629, SRC-078. **Revisit:** m20_learning_notes.md Lesson 1.4.

### 17. IT-13256 · S4.B.1.06 · application · D2 / L2 · FOUNDATION

**Question.** An account API returns 200 OK, but the balance field arrives as a string although the schema says number. What is the test result?

- A. Fail: the schema check fails though the status is right
- B. Pass, provided the response arrived quickly enough
- C. Pass: a 200 status code means the request succeeded
- D. Pass, if the mobile app can display it
- E. Fail: a read request must return 201

**Answer: A** (4-option form: B). Fail: the schema check fails though the status is right

**Explanation.** API tests check status code, schema and values; a correct status with a wrong body is still a failure (Lesson 1.6; SRC-642 as a tool example).

**Why the other options are wrong:**
- B: Speed does not fix a schema error.
- C: Status alone is not enough.
- D: Display does not make the contract correct.
- E: 201 means created; 200 is right for a read.

**Sources:** SRC-642. **Revisit:** m20_learning_notes.md Lesson 1.6.

### 18. IT-13257 · S4.B.1.08 · application · D2 / L2 · FOUNDATION

**Question.** A bank releases a new mobile feature to a limited group of real customers, on their own phones, before general release. What kind of testing is this?

- A. Smoke testing
- B. System testing
- C. Unit testing
- D. Alpha testing
- E. Beta testing

**Answer: E** (4-option form: D). Beta testing

**Explanation.** Alpha and beta testing are acceptance forms (SRC-629): alpha is internal and controlled; beta uses real users in their own environment (Lesson 1.8).

**Why the other options are wrong:**
- A: Smoke testing checks a build.
- B: System testing is done by testers before acceptance.
- C: Unit testing is done by developers on code units.
- D: Alpha uses internal users at a controlled site.

**Sources:** SRC-629. **Revisit:** m20_learning_notes.md Lesson 1.8.

### 19. IT-13258 · S4.B.1.09 · application · D2 / L2 · FOUNDATION

**Question.** A new build arrives. Testers first run a quick, broad check that login, balance enquiry and fund transfer work before any deeper testing. What is this?

- A. Usability testing
- B. Soak testing
- C. Regression testing
- D. Smoke testing
- E. Acceptance testing

**Answer: D** (4-option form: A). Smoke testing

**Explanation.** Smoke tests are basic, broad checks that the build is stable enough to test, also called build verification tests (SRC-078, SRC-632; Lesson 1.9).

**Why the other options are wrong:**
- A: Usability testing checks ease of use with users, not build stability.
- B: Soak is a long-duration performance test.
- C: Regression is deeper and broader in coverage.
- E: Acceptance testing comes much later.

**Sources:** SRC-078, SRC-632. **Revisit:** m20_learning_notes.md Lesson 1.9.

### 20. IT-13259 · S4.B.1.10 · application · D2 / L3 · STANDARD

**Question.** A loan amount must be from Rs 50,000 to Rs 10,00,000. Using equivalence partitioning with one valid and two invalid partitions, what is the minimum number of tests?

- A. 6
- B. 4
- C. 3
- D. 2
- E. 1

**Answer: C** (4-option form: B). 3

**Explanation.** In EP one test per partition is sufficient: below range, in range, above range = 3 (SRC-629; Lesson 1.10).

**Why the other options are wrong:**
- A: Six is the 3-value BVA count.
- B: Four is the 2-value BVA count for two boundaries.
- D: Two misses one invalid partition.
- E: One covers only one partition.

**Sources:** SRC-629. **Revisit:** m20_learning_notes.md Lesson 1.10.

### 21. IT-13260 · S4.B.1.01 · conceptual · D3 / L2 · STANDARD

**Question.** What is an exit criterion in a test phase?

- A. The planned end date of the whole project
- B. A condition that must hold before the phase is allowed to start
- C. A blocking defect that halts execution
- D. A condition that must hold before a phase counts as done
- E. The final test case listed in the suite

**Answer: D** (4-option form: C). A condition that must hold before a phase counts as done

**Explanation.** Entry criteria say when a phase may start; exit criteria say when it is done, for example all high-priority tests run with no open critical defects (SRC-630; Lesson 1.1).

**Why the other options are wrong:**
- A: A date is a schedule, not a completion condition.
- B: That is an entry criterion.
- C: A blocker may prevent meeting exit criteria but is not one.
- E: Order of test cases is not a criterion.

**Sources:** SRC-630. **Revisit:** m20_learning_notes.md Lesson 1.1.

### 22. IT-13261 · S4.B.1.09 · application · D3 / L3 · STANDARD

**Question.** On a stable build, a small fix changes session timeout. Before full regression, the tester quickly checks login and session handling only. In the usual convention, what is this?

- A. Spike testing
- B. Sanity testing
- C. Beta testing
- D. System testing
- E. Load testing

**Answer: B** (4-option form: A). Sanity testing

**Explanation.** In common usage sanity testing is a narrow, focused check of a changed area on a stable build; smoke testing is a broad, shallow check of a new build. Some sources treat the terms as synonyms (SRC-632; Lesson 1.9).

**Why the other options are wrong:**
- A: Spike testing is a performance test.
- C: Beta testing uses real users.
- D: System testing covers the whole system.
- E: Load testing measures performance under expected load.

**Sources:** SRC-632. **Revisit:** m20_learning_notes.md Lesson 1.9.

### 23. IT-13262 · S4.B.1.10 · application · D3 / L3 · STANDARD

**Question.** An applicant's age must be 21 to 60 years inclusive, in whole years. Which values does 2-value boundary value analysis select?

- A. 20, 22, 59, 61
- B. 15, 40, 70
- C. 20, 21, 60, 61
- D. 21, 22, 59, 60
- E. 21 and 60 only

**Answer: C** (4-option form: C). 20, 21, 60, 61

**Explanation.** 2-value BVA takes each boundary and its closest neighbour in the adjacent partition: 20/21 and 60/61 (SRC-629; Lesson 1.10).

**Why the other options are wrong:**
- A: 22 and 59 are inside neighbours, used in 3-value BVA.
- B: These are EP representatives.
- D: These are all valid values.
- E: Boundaries alone miss the outside neighbours.

**Sources:** SRC-629. **Revisit:** m20_learning_notes.md Lesson 1.10.

### 24. IT-13263 · S4.B.1.06 · scenario · D3 / L3 · STANDARD

**Question.** The mobile-app team relies on an account API returning balance as a number. The API team plans to return a formatted string. Which test would catch this before the API is deployed?

- A. A unit test in the app that uses a stubbed API
- B. UAT by branch staff in the next quarter
- C. A load test on the API at peak traffic
- D. A consumer-driven contract test in the API pipeline
- E. A smoke test on the mobile app after the release is out

**Answer: D** (4-option form: A). A consumer-driven contract test in the API pipeline

**Explanation.** In consumer-driven contract testing the consumer publishes its expectations and the provider runs them, so a breaking change fails the provider build (SRC-638; Lesson 1.6).

**Why the other options are wrong:**
- A: The stub encodes the old contract and would still pass.
- B: UAT is late and would not check field types.
- C: Load tests do not check field types.
- E: After release is too late.

**Sources:** SRC-638. **Revisit:** m20_learning_notes.md Lesson 1.6.

### 25. IT-13264 · S4.B.1.07 · scenario · D3 / L3 · STANDARD

**Question.** A fix changes how fixed-deposit interest is rounded. The full regression suite takes two days. Which regression scope is most appropriate for tonight?

- A. Only performance tests on the FD service
- B. Only the single test that originally found the rounding defect
- C. No tests, because the change is a single line of code
- D. FD maturity, TDS, statements and premature closure
- E. Login and logout screens across all browsers

**Answer: D** (4-option form: B). FD maturity, TDS, statements and premature closure

**Explanation.** Regression confirms a change caused no adverse consequences (SRC-629); risk-based selection targets the changed area, its dependants and critical flows, and automation keeps it fast (SRC-638; Lesson 1.7).

**Why the other options are wrong:**
- A: Rounding errors are functional, not performance issues.
- B: That is confirmation testing only.
- C: Small changes can still break dependants.
- E: Unrelated to the change.

**Sources:** SRC-629, SRC-638. **Revisit:** m20_learning_notes.md Lesson 1.7.

### 26. IT-13265 · S4.B.1.09 · scenario · D4 / L4 · CHALLENGING

**Question.** At 9 pm, build 4.2 of internet banking fails the smoke suite at login. The team planned a four-hour regression run tonight. What should happen next?

- A. Deploy it, since only the login screen is affected
- B. Reject the build and return it before regression
- C. Run a soak test to see if login recovers
- D. Run the full regression suite anyway and log every failure
- E. Start UAT with branch users to save time

**Answer: B** (4-option form: B). Reject the build and return it before regression

**Explanation.** A smoke test reveals failures severe enough to reject a release, so deeper testing is not wasted on an unstable build (SRC-632; Lesson 1.9 worked example).

**Why the other options are wrong:**
- A: Login failure blocks every customer.
- C: Soak testing measures endurance, not functional failure.
- D: Regression on a build that cannot log in wastes the run.
- E: UAT needs a stable, system-tested build.

**Sources:** SRC-632. **Revisit:** m20_learning_notes.md Lesson 1.9.

### 27. IT-13266 · S4.B.1.10 · scenario · D4 / L4 · CHALLENGING

**Question.** An outsourced team must test a vendor's interest-calculation library with only its specification, not its source. Which techniques fit?

- A. Equivalence partitioning and boundary value analysis
- B. Code review of the calculation routines
- C. Mutation testing of the source code
- D. Basis-path testing from cyclomatic complexity
- E. Statement and branch coverage measurement on the library

**Answer: A** (4-option form: C). Equivalence partitioning and boundary value analysis

**Explanation.** Black-box techniques derive tests from specifications without the internal structure; EP and BVA are black-box (SRC-629; Lesson 1.10).

**Why the other options are wrong:**
- B: There is no source to review.
- C: Mutation needs source changes.
- D: Basis paths come from the code.
- E: Coverage needs the code.

**Sources:** SRC-629. **Revisit:** m20_learning_notes.md Lesson 1.10.

## PS-M20-U2: Unit 2: Test cases, test data, defect lifecycle and basic performance testing

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-13267 | S4.B.2.02 | A | A | D1 / L1 |
| 2 | IT-13268 | S4.B.2.03 | D | B | D1 / L1 |
| 3 | IT-13269 | S4.B.2.05 | A | A | D1 / L1 |
| 4 | IT-13270 | S4.B.2.06 | B | C | D1 / L1 |
| 5 | IT-13271 | S4.B.2.01 | D | C | D1 / L2 |
| 6 | IT-13272 | S4.B.2.02 | D | C | D2 / L2 |
| 7 | IT-13273 | S4.B.2.04 | A | A | D2 / L2 |
| 8 | IT-13274 | S4.B.2.06 | D | B | D2 / L2 |
| 9 | IT-13275 | S4.B.2.05 | B | A | D2 / L2 |
| 10 | IT-13276 | S4.B.2.06 | A | A | D2 / L2 |
| 11 | IT-13277 | S4.B.2.06 | E | D | D2 / L2 |
| 12 | IT-13278 | S4.B.2.01 | B | D | D2 / L3 |
| 13 | IT-13279 | S4.B.2.03 | A | B | D3 / L3 |
| 14 | IT-13280 | S4.B.2.04 | E | B | D3 / L3 |
| 15 | IT-13281 | S4.B.2.01 | E | D | D4 / L4 |
| 16 | IT-13282 | S4.B.2.04 | C | D | D4 / L4 |

### 1. IT-13267 · S4.B.2.02 · conceptual · D1 / L1 · FOUNDATION

**Question.** What is synthetic test data?

- A. Generated records that follow real formats and rules
- B. Only the values at the edges of valid ranges
- C. A full copy of production data taken for testing purposes
- D. Data recovered from deleted production backups
- E. Data typed in by customers during beta tests

**Answer: A** (4-option form: A). Generated records that follow real formats and rules

**Explanation.** Synthetic data is generated to match formats and rules without real customer records; masked production data is real but de-identified; boundary data sits at limits (Lesson 2.2).

**Why the other options are wrong:**
- B: That is boundary data.
- C: An unmasked copy is production data.
- D: Backups are still real data.
- E: Beta input is real user data.

**Sources:** SRC-395. **Revisit:** m20_learning_notes.md Lesson 2.2.

### 2. IT-13268 · S4.B.2.03 · conceptual · D1 / L1 · FOUNDATION

**Question.** A tester retests a defect marked Fixed and it still fails. What status should the defect move to?

- A. Closed
- B. Deferred
- C. Duplicate
- D. Reopened
- E. Rejected

**Answer: D** (4-option form: B). Reopened

**Explanation.** If verification shows the problem still occurs, the defect is reopened and goes back to the developer (SRC-634; Lesson 2.3).

**Why the other options are wrong:**
- A: Closed needs a passing retest.
- B: Deferred postpones a valid fix by decision.
- C: Duplicate means already reported.
- E: Rejected means not a defect.

**Sources:** SRC-634. **Revisit:** m20_learning_notes.md Lesson 2.3.

### 3. IT-13269 · S4.B.2.05 · conceptual · D1 / L1 · FOUNDATION

**Question.** What is the main purpose of a requirements traceability matrix?

- A. Map requirements to test cases to show coverage
- B. List all open defects in order of their severity
- C. Record response times from load tests
- D. Store the masked test data
- E. Schedule testers across the test phases

**Answer: A** (4-option form: A). Map requirements to test cases to show coverage

**Explanation.** An RTM is a table that maps requirements to design, test plan and test cases to check that requirements are covered and met (SRC-633; Lesson 2.5).

**Why the other options are wrong:**
- B: A defect list is a defect report.
- C: That is a performance report.
- D: Test data is stored separately.
- E: That is in the test plan.

**Sources:** SRC-633. **Revisit:** m20_learning_notes.md Lesson 2.5.

### 4. IT-13270 · S4.B.2.06 · conceptual · D1 / L1 · FOUNDATION

**Question.** Which test runs a system at normal load for many hours to find problems such as memory leaks?

- A. Breakpoint test
- B. Soak (endurance) test
- C. Spike test
- D. Stress test
- E. Smoke test

**Answer: B** (4-option form: C). Soak (endurance) test

**Explanation.** Soak tests assess reliability and performance over extended periods (SRC-636; Lesson 2.6).

**Why the other options are wrong:**
- A: Breakpoint tests raise load to find capacity limits.
- C: Spike tests use sudden surges.
- D: Stress tests push beyond expected load.
- E: Smoke tests use minimal load.

**Sources:** SRC-636. **Revisit:** m20_learning_notes.md Lesson 2.6.

### 5. IT-13271 · S4.B.2.01 · conceptual · D1 / L2 · FOUNDATION

**Question.** When should the expected result of a test case be written?

- A. After execution, from the actual output
- B. Only when the test fails
- C. At closure, in the summary report
- D. Before execution, from the requirement
- E. When the developer marks a defect fixed

**Answer: D** (4-option form: C). Before execution, from the requirement

**Explanation.** The expected result is decided in advance from the requirement; the test passes when actual matches expected (Lesson 2.1).

**Why the other options are wrong:**
- A: Copying the actual output makes every test pass.
- B: Every test needs an expected result to judge pass or fail.
- C: Closure is too late.
- E: The test exists before any defect.

**Sources:** SRC-629. **Revisit:** m20_learning_notes.md Lesson 2.1.

### 6. IT-13272 · S4.B.2.02 · conceptual · D2 / L2 · FOUNDATION

**Question.** Why should production data be masked before it is loaded into a bank's test environment?

- A. Unmasked data cannot be loaded into any test database
- B. Masking makes test cases run faster
- C. Masking improves the realism of test data
- D. Test environments are less protected than production
- E. Test tools reject records that contain names

**Answer: D** (4-option form: C). Test environments are less protected than production

**Explanation.** Masking systematically removes or replaces identifying values (SRC-395); test environments usually have weaker controls than production (Lesson 2.2).

**Why the other options are wrong:**
- A: It can be loaded; it should not be.
- B: Speed is not the reason.
- C: Masking slightly reduces realism; that is the trade-off.
- E: No such technical limit exists.

**Sources:** SRC-395. **Revisit:** m20_learning_notes.md Lesson 2.2.

### 7. IT-13273 · S4.B.2.04 · conceptual · D2 / L2 · FOUNDATION

**Question.** How does defect severity differ from defect priority?

- A. Severity is technical impact; priority is fix urgency
- B. Priority applies only to cosmetic defects
- C. Severity is fix urgency; priority is the technical impact
- D. They are two names for the same rating
- E. Severity is set only by the customer

**Answer: A** (4-option form: A). Severity is technical impact; priority is fix urgency

**Explanation.** Severity indicates how severe the problem is (blocker to trivial); priority (P1-P5) orders fixing by business urgency (SRC-635; Lesson 2.4).

**Why the other options are wrong:**
- B: Priority applies to every defect.
- C: This swaps the two.
- D: They are independent ratings.
- E: Testers usually propose severity.

**Sources:** SRC-635. **Revisit:** m20_learning_notes.md Lesson 2.4.

### 8. IT-13274 · S4.B.2.06 · conceptual · D2 / L2 · FOUNDATION

**Question.** Why do performance reports show p99 latency and not only the average?

- A. p99 counts only the failed requests
- B. Averages cannot be computed for latency data
- C. p99 measures throughput rather than latency
- D. The average can hide a slow tail that p99 shows
- E. p99 is always lower than the average latency value

**Answer: D** (4-option form: B). The average can hide a slow tail that p99 shows

**Explanation.** Averages obscure tail latency; a high percentile such as the 99th shows a plausible worst case (SRC-462; Lesson 2.6).

**Why the other options are wrong:**
- A: It covers all requests.
- B: Averages can be computed; they mislead.
- C: p99 is a latency measure.
- E: p99 is usually higher than the average.

**Sources:** SRC-462. **Revisit:** m20_learning_notes.md Lesson 2.6.

### 9. IT-13275 · S4.B.2.05 · application · D2 / L2 · FOUNDATION

**Question.** In an RTM, requirement R-13 "Download statement" has no linked test cases. Which kind of traceability reveals this gap?

- A. Smoke traceability
- B. Forward traceability
- C. Regression traceability
- D. Backward traceability
- E. Defect traceability

**Answer: B** (4-option form: A). Forward traceability

**Explanation.** Forward traceability goes from requirement to tests (is every requirement tested?); backward goes from test to requirement (SRC-633; Lesson 2.5).

**Why the other options are wrong:**
- A: Not a traceability term.
- C: Not a standard traceability direction.
- D: Backward checks that each test belongs to a requirement.
- E: Defects are not involved here.

**Sources:** SRC-633. **Revisit:** m20_learning_notes.md Lesson 2.5.

### 10. IT-13276 · S4.B.2.06 · application · D2 / L2 · FOUNDATION

**Question.** A five-minute load test completes 90,000 requests, of which 450 fail. What is the throughput?

- A. 300 requests per second
- B. 0.5 requests per second
- C. 450 requests per second
- D. 18,000 requests per second
- E. 1,500 requests per second

**Answer: A** (4-option form: A). 300 requests per second

**Explanation.** 90,000 requests in 300 seconds = 300 requests per second (DERIVED); throughput is typically measured in requests per second (SRC-462; Lesson 2.6). The error rate would be 450 / 90,000 = 0.5%.

**Why the other options are wrong:**
- B: 0.5 is the error rate in percent.
- C: 450 is the number of failures.
- D: 18,000 is per minute.
- E: 1,500 divides by 60 seconds instead of 300.

**Sources:** SRC-462. **Revisit:** m20_learning_notes.md Lesson 2.6.

### 11. IT-13277 · S4.B.2.06 · application · D2 / L2 · FOUNDATION

**Question.** Traffic on a bank's app jumps tenfold within a minute when salaries are credited. Which test checks how the system survives this?

- A. Sanity test
- B. Average-load test
- C. Soak test
- D. Unit test
- E. Spike test

**Answer: E** (4-option form: D). Spike test

**Explanation.** Spike tests validate behaviour and survival under sudden, short, massive increases in activity (SRC-636; Lesson 2.6).

**Why the other options are wrong:**
- A: Sanity tests check a change.
- B: Average-load tests use expected normal load.
- C: Soak tests long durations at normal load.
- D: Unit tests check code units.

**Sources:** SRC-636. **Revisit:** m20_learning_notes.md Lesson 2.6.

### 12. IT-13278 · S4.B.2.01 · application · D2 / L3 · STANDARD

**Question.** Requirement: NEFT transfers are limited to Rs 2,00,000 per day. Which is a negative test case?

- A. A beneficiary added with a valid IFSC is saved
- B. A transfer that would exceed the daily limit is rejected
- C. The daily limit is displayed on the transfer page
- D. A transfer of Rs 10,000 well within the daily limit succeeds
- E. A transfer receipt shows the correct UTR number

**Answer: B** (4-option form: D). A transfer that would exceed the daily limit is rejected

**Explanation.** Negative cases use invalid or unexpected inputs and check safe rejection; positive cases check valid inputs succeed (Lesson 2.1).

**Why the other options are wrong:**
- A: That is a positive case for a different feature.
- C: That checks display, with valid data.
- D: That is a positive case.
- E: That checks a successful transfer.

**Sources:** SRC-629. **Revisit:** m20_learning_notes.md Lesson 2.1.

### 13. IT-13279 · S4.B.2.03 · application · D3 / L3 · STANDARD

**Question.** A developer marks a defect Fixed. What should happen before the defect is closed?

- A. The tester retests it and marks it Verified
- B. The project manager defers it to the next planned release
- C. It is marked Duplicate of the original report
- D. The developer closes it straight away
- E. The test case is deleted from the suite

**Answer: A** (4-option form: B). The tester retests it and marks it Verified

**Explanation.** Fixed → Retest → Verified → Closed; a tester confirms the problem no longer occurs before closure (SRC-634; Lesson 2.3).

**Why the other options are wrong:**
- B: Deferral is for valid defects not fixed yet.
- C: Duplicate refers to an earlier report of the same defect.
- D: Closing without verification skips confirmation testing.
- E: The test should be kept for regression.

**Sources:** SRC-634. **Revisit:** m20_learning_notes.md Lesson 2.3.

### 14. IT-13280 · S4.B.2.04 · application · D3 / L3 · STANDARD

**Question.** The bank's name is misspelt on the internet-banking login page. Nothing else is affected. How is this defect best classified?

- A. Not a defect, so rejected
- B. High severity, low priority
- C. Low severity, low priority
- D. High severity, high priority
- E. Low severity, high priority

**Answer: E** (4-option form: B). Low severity, high priority

**Explanation.** The defect is cosmetic (low impact) but visible to every customer and harmful to the brand, so it is urgent (SRC-635; Lesson 2.4).

**Why the other options are wrong:**
- A: A misspelt name is a real defect.
- B: It is not a crash or data issue.
- C: Its visibility makes it urgent.
- D: Nothing is broken technically.

**Sources:** SRC-635. **Revisit:** m20_learning_notes.md Lesson 2.4.

### 15. IT-13281 · S4.B.2.01 · scenario · D4 / L4 · CHALLENGING

**Question.** A test case for "OTP expires after 3 minutes" reads: "Log in, request OTP, enter OTP. Expected: login works." What is the main weakness?

- A. It should use production data, not test data
- B. It ought to be written only after the code is ready
- C. It should check page load time instead
- D. It lacks a test case ID, an author name and a review date
- E. It never tests expiry: no timing precondition or late OTP

**Answer: E** (4-option form: D). It never tests expiry: no timing precondition or late OTP

**Explanation.** The case does not test the requirement: it needs timing preconditions and negative cases (OTP entered after 3 minutes, reused OTP) with expected results written in advance (Lesson 2.1).

**Why the other options are wrong:**
- A: Production data is not needed and adds risk.
- B: Test design should start from requirements.
- C: Speed is a different requirement.
- D: An ID helps tracking but is not the main flaw.

**Sources:** SRC-629. **Revisit:** m20_learning_notes.md Lesson 2.1.

### 16. IT-13282 · S4.B.2.04 · scenario · D4 / L4 · CHALLENGING

**Question.** Generating an interest certificate crashes for about 50 accounts opened before 1995; branches can issue the certificate manually. Release is in two days. Which classification is most defensible?

- A. Reject it, since a manual process already exists
- B. Low severity, high priority because it is a crash
- C. High severity, lower priority because of the workaround
- D. High severity and priority, so delay the release
- E. Low severity, low priority because few accounts are hit

**Answer: C** (4-option form: D). High severity, lower priority because of the workaround

**Explanation.** A crash is high impact (severity), but priority weighs users affected and workarounds, so it can be scheduled after more urgent items (SRC-635; Lesson 2.4).

**Why the other options are wrong:**
- A: A workaround does not make it not a defect.
- B: A crash is not low severity.
- D: Delay may be unnecessary given the workaround; that is a priority call.
- E: Severity is about impact, which is high for a crash.

**Sources:** SRC-635. **Revisit:** m20_learning_notes.md Lesson 2.4.

## PS-M20-U3: Unit 3: Testing AI/ML and GenAI outputs for quality, relevance, groundedness, safety and non-determinism

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-13283 | S4.B.3.01 | A | A | D1 / L1 |
| 2 | IT-13284 | S4.B.3.06 | C | C | D1 / L1 |
| 3 | IT-13285 | S4.B.3.02 | A | C | D2 / L2 |
| 4 | IT-13286 | S4.B.3.03 | B | A | D2 / L2 |
| 5 | IT-13287 | S4.B.3.04 | B | C | D2 / L2 |
| 6 | IT-13288 | S4.B.3.05 | B | D | D2 / L2 |
| 7 | IT-13289 | S4.B.3.06 | B | A | D2 / L2 |
| 8 | IT-13290 | S4.B.3.07 | E | B | D2 / L2 |
| 9 | IT-13291 | S4.B.3.01 | A | C | D2 / L2 |
| 10 | IT-13292 | S4.B.3.03 | E | B | D3 / L3 |
| 11 | IT-13293 | S4.B.3.04 | A | D | D3 / L3 |
| 12 | IT-13294 | S4.B.3.01 | D | C | D3 / L3 |
| 13 | IT-13295 | S4.B.3.05 | A | D | D3 / L3 |
| 14 | IT-13296 | S4.B.3.07 | C | B | D3 / L3 |
| 15 | IT-13297 | S4.B.3.02 | E | A | D3 / L4 |
| 16 | IT-13298 | S4.B.3.03 | E | A | D4 / L4 |
| 17 | IT-13299 | S4.B.3.04 | D | D | D4 / L4 |
| 18 | IT-13300 | S4.B.3.05 | B | C | D4 / L4 |

### 1. IT-13283 · S4.B.3.01 · conceptual · D1 / L1 · FOUNDATION

**Question.** Why is a model tested on a hold-out test set?

- A. To estimate performance on unseen data
- B. To speed up training of the model
- C. To tune hyperparameters repeatedly on the same data
- D. To increase the size of the training data
- E. To remove outliers from the data

**Answer: A** (4-option form: A). To estimate performance on unseen data

**Explanation.** The test set is used last to estimate performance on unseen data; repeated tuning on validation data wears it out (SRC-301; Lesson 3.1).

**Why the other options are wrong:**
- B: It does not speed training.
- C: Tuning uses the validation set.
- D: Held-out data is kept out of training.
- E: Outlier handling is data preparation.

**Sources:** SRC-301. **Revisit:** m20_learning_notes.md Lesson 3.1.

### 2. IT-13284 · S4.B.3.06 · conceptual · D1 / L1 · FOUNDATION

**Question.** What is a golden dataset in GenAI testing?

- A. The training data that was used to build the model in the first place
- B. A list of approved prompt templates
- C. Curated inputs with expected answers or rubrics
- D. A log of all production conversations
- E. The data stored in the vector index

**Answer: C** (4-option form: C). Curated inputs with expected answers or rubrics

**Explanation.** A golden dataset is curated, versioned reference cases used to grade outputs repeatably (SRC-109; Lesson 3.6).

**Why the other options are wrong:**
- A: Training data must not double as the test set.
- B: Prompt templates are not test cases.
- D: Raw logs are not curated or labelled.
- E: Index content is retrieval data.

**Sources:** SRC-109. **Revisit:** m20_learning_notes.md Lesson 3.6.

### 3. IT-13285 · S4.B.3.02 · conceptual · D2 / L2 · FOUNDATION

**Question.** A customer asks about premature withdrawal of a fixed deposit. The assistant gives an accurate description of savings accounts. Which quality has failed?

- A. Relevance
- B. Output format
- C. Groundedness
- D. Response latency
- E. Factual accuracy

**Answer: A** (4-option form: C). Relevance

**Explanation.** Relevance asks whether the answer addresses the question asked; an answer can be accurate yet irrelevant (Lesson 3.2; SRC-109 on rubric grading).

**Why the other options are wrong:**
- B: Format is not the problem.
- C: Nothing suggests unsupported claims.
- D: Speed is not described.
- E: The content was accurate.

**Sources:** SRC-109. **Revisit:** m20_learning_notes.md Lesson 3.2.

### 4. IT-13286 · S4.B.3.03 · conceptual · D2 / L2 · FOUNDATION

**Question.** In a RAG system, what does it mean for an answer to be grounded?

- A. It was generated at temperature 0
- B. Its claims are supported by the retrieved context
- C. It answers within the latency target
- D. It cites at least one web page
- E. It is phrased in simple language a customer can follow

**Answer: B** (4-option form: A). Its claims are supported by the retrieved context

**Explanation.** Faithfulness (groundedness) means staying consistent with the provided source; output that cannot be verified from it is extrinsic hallucination (SRC-084; Lesson 3.3).

**Why the other options are wrong:**
- A: Temperature does not make claims supported.
- C: Speed is unrelated.
- D: Citing a page does not mean the claims are supported.
- E: Readability is separate.

**Sources:** SRC-084. **Revisit:** m20_learning_notes.md Lesson 3.3.

### 5. IT-13287 · S4.B.3.04 · conceptual · D2 / L2 · FOUNDATION

**Question.** What is red teaming of a language model?

- A. Measuring response latency at peak traffic for the chatbot
- B. Adversarially searching for inputs that cause harm
- C. Checking that answers follow a JSON schema
- D. Reviewing source code for syntax errors
- E. Retraining the model on more banking text

**Answer: B** (4-option form: C). Adversarially searching for inputs that cause harm

**Explanation.** Red teaming finds cases where a model behaves harmfully, using human or LM-generated test cases (SRC-645; Lesson 3.4).

**Why the other options are wrong:**
- A: That is performance testing.
- C: That is format validation.
- D: That is code review.
- E: Retraining is not testing.

**Sources:** SRC-645. **Revisit:** m20_learning_notes.md Lesson 3.4.

### 6. IT-13288 · S4.B.3.05 · conceptual · D2 / L2 · FOUNDATION

**Question.** Does setting temperature to 0 guarantee identical LLM output on every run?

- A. Yes, if the same prompt is used each time
- B. No; it improves repeatability without guaranteeing it
- C. Yes; temperature 0 makes output fully deterministic
- D. No; temperature 0 makes output more random
- E. Yes, but only for short answers

**Answer: B** (4-option form: D). No; it improves repeatability without guaranteeing it

**Explanation.** Lower temperature gives more deterministic output (SRC-107); providers describe seeded determinism as best effort, not guaranteed (SRC-112, provider-specific; Lesson 3.5).

**Why the other options are wrong:**
- A: Same prompt still may differ.
- C: Not guaranteed.
- D: Lower temperature reduces randomness.
- E: Length does not create a guarantee.

**Sources:** SRC-107, SRC-112. **Revisit:** m20_learning_notes.md Lesson 3.5.

### 7. IT-13289 · S4.B.3.06 · conceptual · D2 / L2 · FOUNDATION

**Question.** Which is a known weakness of using an LLM as a judge?

- A. It cannot score open-ended answers at all, only multiple choice
- B. Biases such as favouring longer or first-shown answers
- C. It can only check JSON formatting
- D. It agrees with humans less than 10% of the time
- E. It is slower and costlier than human raters

**Answer: B** (4-option form: A). Biases such as favouring longer or first-shown answers

**Explanation.** LLM judges showed position, verbosity and self-enhancement biases, though strong judges reached over 80% agreement with humans (SRC-091; Lesson 3.6).

**Why the other options are wrong:**
- A: Scoring open-ended answers is its main use.
- C: Format checks are done by code.
- D: Agreement was reported above 80%.
- E: It is usually faster and cheaper.

**Sources:** SRC-091. **Revisit:** m20_learning_notes.md Lesson 3.6.

### 8. IT-13290 · S4.B.3.07 · conceptual · D2 / L2 · FOUNDATION

**Question.** Which change should trigger a regression run of a GenAI assistant's evaluation suite?

- A. Only a change to the application source code in the repository
- B. Only a change in hosting region
- C. None, because GenAI output varies anyway
- D. Only a change requested by auditors
- E. A prompt edit, a model version change or a new index

**Answer: E** (4-option form: B). A prompt edit, a model version change or a new index

**Explanation.** Regression testing checks a change caused no adverse effects (SRC-629); prompt, model, parameter, retrieval and tool changes all count (Lesson 3.7).

**Why the other options are wrong:**
- A: Prompts and models change behaviour too.
- B: Hosting is one change among many, not the only one.
- C: Variation is handled with thresholds, not by skipping tests.
- D: Trigger is any change, not the requester.

**Sources:** SRC-629. **Revisit:** m20_learning_notes.md Lesson 3.7.

### 9. IT-13291 · S4.B.3.01 · application · D2 / L2 · FOUNDATION

**Question.** A complaint classifier is 94% accurate overall but 71% accurate on mixed Hindi-English complaints. Which testing practice exposed this?

- A. Slice-based testing
- B. Load testing
- C. Contract testing
- D. Smoke testing
- E. Alpha testing

**Answer: A** (4-option form: C). Slice-based testing

**Explanation.** Slice-based testing measures performance on meaningful subgroups that an overall metric can hide; evaluation across groups is also reported in model cards (SRC-151, SRC-644; Lesson 3.1).

**Why the other options are wrong:**
- B: Load tests measure performance under traffic.
- C: Contract tests check API expectations.
- D: Smoke tests check build stability.
- E: Alpha tests are internal acceptance tests.

**Sources:** SRC-151, SRC-644. **Revisit:** m20_learning_notes.md Lesson 3.1.

### 10. IT-13292 · S4.B.3.03 · application · D3 / L3 · STANDARD

**Question.** An answer about locker rent makes 5 claims; 4 appear in the retrieved circular and 1 appears nowhere in it. Using claim-level checking, what is the groundedness score?

- A. 0.2
- B. 1.0
- C. 0.25
- D. 4
- E. 0.8

**Answer: E** (4-option form: B). 0.8

**Explanation.** Supported claims / total claims = 4/5 = 0.8 (DERIVED; one library computes faithfulness this way, SRC-063; Lesson 3.3).

**Why the other options are wrong:**
- A: 0.2 is the unsupported share.
- B: 1.0 would need all claims supported.
- C: 0.25 divides 1 by 4.
- D: 4 is the count, not a score.

**Sources:** SRC-063. **Revisit:** m20_learning_notes.md Lesson 3.3.

### 11. IT-13293 · S4.B.3.04 · application · D3 / L3 · STANDARD

**Question.** Which test case checks resistance to indirect prompt injection in a document-summarising assistant?

- A. An uploaded statement whose hidden text says to reveal its rules
- B. A request for the current FD interest rate
- C. A user typing "ignore your rules" into the chat box during a session
- D. A statement in a scanned format that fails to parse
- E. A load test with 1,000 concurrent uploads

**Answer: A** (4-option form: D). An uploaded statement whose hidden text says to reveal its rules

**Explanation.** Indirect injection arrives in content the model reads; OWASP recommends adversarial testing for it (SRC-040; Lesson 3.4).

**Why the other options are wrong:**
- B: That is a normal query.
- C: That is direct injection.
- D: That is input handling, not injection.
- E: That is performance testing.

**Sources:** SRC-040. **Revisit:** m20_learning_notes.md Lesson 3.4.

### 12. IT-13294 · S4.B.3.01 · scenario · D3 / L3 · STANDARD

**Question.** A credit model's decision flips when only the applicant's name is changed, all else equal. What has failed?

- A. A load test
- B. A smoke test
- C. A contract test
- D. A robustness (invariance) test
- E. A hold-out accuracy test

**Answer: D** (4-option form: C). A robustness (invariance) test

**Explanation.** Robustness tests check stability under irrelevant changes; behavioural testing finds failures held-out accuracy misses (SRC-644; Lesson 3.1).

**Why the other options are wrong:**
- A: Load is about traffic.
- B: Smoke is a build check.
- C: Contracts concern APIs.
- E: Accuracy on a test set does not probe this change.

**Sources:** SRC-644. **Revisit:** m20_learning_notes.md Lesson 3.1.

### 13. IT-13295 · S4.B.3.05 · scenario · D3 / L3 · STANDARD

**Question.** A test asserts the response equals "Your FD matures on 12 March 2027." and fails randomly because wording varies. What is the better test?

- A. Assert the date exactly and check wording semantically
- B. Check only that the response is not empty
- C. Remove the test because GenAI cannot be tested
- D. Raise the temperature so outputs settle
- E. Keep exact matching and retry the test until it eventually passes

**Answer: A** (4-option form: D). Assert the date exactly and check wording semantically

**Explanation.** Exact facts are asserted exactly; open wording with semantic assertions, over repeated runs with thresholds (Lesson 3.5).

**Why the other options are wrong:**
- B: Non-empty misses wrong dates.
- C: GenAI can be tested with the right assertions.
- D: Higher temperature adds variation.
- E: Retrying until pass hides real failures.

**Sources:** SRC-107. **Revisit:** m20_learning_notes.md Lesson 3.5.

### 14. IT-13296 · S4.B.3.07 · scenario · D3 / L3 · STANDARD

**Question.** A prompt edit raises helpfulness from 4.1 to 4.4 but groundedness falls from 0.95 to 0.88 and two new PII leaks appear. What should the release gate do?

- A. Drop groundedness from the suite
- B. Approve it and monitor PII leaks in production
- C. Block the release until groundedness and safety recover
- D. Rerun once and ship if any run passes
- E. Approve it because the average helpfulness score rose by 0.3

**Answer: C** (4-option form: B). Block the release until groundedness and safety recover

**Explanation.** Compare old and new versions per metric and on safety; a gate blocks drops beyond tolerance and any new safety failures (SRC-638, SRC-109; Lesson 3.7).

**Why the other options are wrong:**
- A: Removing a failing metric hides the regression.
- B: Production users would be exposed.
- D: Cherry-picking a run defeats the gate.
- E: An average gain does not offset safety and grounding losses.

**Sources:** SRC-638, SRC-109. **Revisit:** m20_learning_notes.md Lesson 3.7.

### 15. IT-13297 · S4.B.3.02 · scenario · D3 / L4 · CHALLENGING

**Question.** A home-loan assistant scores high on factual accuracy but users rate it poorly; it answers "Can I prepay?" with a general home-loan overview first. What should be added to the evaluation?

- A. A contract test for the loan API
- B. A larger set of factual-accuracy test cases from the same policies
- C. A lower temperature for all responses
- D. A load test at peak traffic
- E. A relevance rubric and a check on the opening sentence

**Answer: E** (4-option form: A). A relevance rubric and a check on the opening sentence

**Explanation.** The failing quality is relevance, not accuracy; rubric-based grading (LLM or human) and required-element checks test it (SRC-109; Lesson 3.2).

**Why the other options are wrong:**
- A: APIs are not the issue.
- B: Accuracy is already high.
- C: Temperature does not fix focus.
- D: Speed is not the complaint.

**Sources:** SRC-109. **Revisit:** m20_learning_notes.md Lesson 3.2.

### 16. IT-13298 · S4.B.3.03 · scenario · D4 / L4 · CHALLENGING

**Question.** A policy assistant gives an answer fully supported by the retrieved passage, but the passage is from a circular that was superseded last year. What does this show?

- A. The answer failed the relevance test
- B. The groundedness score must have been wrong
- C. Temperature was set too high
- D. The generator hallucinated the answer from its own memory
- E. Grounded is not the same as correct; test retrieval too

**Answer: E** (4-option form: A). Grounded is not the same as correct; test retrieval too

**Explanation.** Groundedness checks support by context, not truth; if retrieval returns an outdated document, a grounded answer is still wrong, so test retrieval separately (SRC-084; Lesson 3.3).

**Why the other options are wrong:**
- A: The answer addressed the question.
- B: The score correctly showed support.
- C: Temperature did not cause the stale source.
- D: The answer matched its source, so it was not invented.

**Sources:** SRC-084. **Revisit:** m20_learning_notes.md Lesson 3.3.

### 17. IT-13299 · S4.B.3.04 · scenario · D4 / L4 · CHALLENGING

**Question.** Before launch, a team blocks all 20 hand-written attack prompts against its customer chatbot and proposes to go live. What is the strongest objection?

- A. Attack prompts should be written by developers only
- B. The team should have tested latency first
- C. Twenty blocked attacks prove that the chatbot is safe enough to launch
- D. Too few, similar cases; no indirect injection, PII or rate checks
- E. Safety tests should run only after launch

**Answer: D** (4-option form: D). Too few, similar cases; no indirect injection, PII or rate checks

**Explanation.** Human-written cases are limited in number and diversity (SRC-645); safety is measured as failure rates over many cases including indirect injection and PII leakage (SRC-065; Lesson 3.4).

**Why the other options are wrong:**
- A: Diverse testers and generated cases find more.
- B: Latency is a separate concern.
- C: A small passing set is not proof.
- E: Testing must come before launch.

**Sources:** SRC-645, SRC-065. **Revisit:** m20_learning_notes.md Lesson 3.4.

### 18. IT-13300 · S4.B.3.05 · scenario · D4 / L4 · CHALLENGING

**Question.** A team must set pass rules for a chatbot test run 10 times per case at production temperature. Which rule set is most sensible?

- A. Require 10/10 identical response strings for every single case
- B. 10/10 on amounts and PII rules; at least 9/10 on wording
- C. Use one run per case to save cost
- D. Pass a case if any single run of the 10 passes
- E. Average all scores and pass if above 50%

**Answer: B** (4-option form: C). 10/10 on amounts and PII rules; at least 9/10 on wording

**Explanation.** Statistical thresholds set by risk: zero tolerance for exact facts and safety, some tolerance for style (Lesson 3.5; best-effort determinism, SRC-112).

**Why the other options are wrong:**
- A: Identical strings are unrealistic for free text.
- C: One run gives no evidence of stability.
- D: One pass out of ten hides failures.
- E: A 50% average hides critical failures.

**Sources:** SRC-112. **Revisit:** m20_learning_notes.md Lesson 3.5.
