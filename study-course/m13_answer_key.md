# Module M13: answer key and explanations

**Status:** Reviewed 2026-12-05 (Claude (delegated review for Virendra)): 61 items APPROVED, 0 RETIRED (none), 0 kept DRAFT_FOR_REVIEW. All items stay inactive (active=false). Do not open this file until you have answered the whole set.

**Version:** m13 v1 (5 Dec 2026).

**How to read it.** Each entry gives the keyed answer for the 5-option form and for the 4-option form (`options_4` in the question file), the explanation with source IDs, why each wrong option is wrong, and the lesson to revisit. Source IDs resolve in the source register.

**After checking:** tag each miss with one error tag (CONCEPT_GAP, CONFUSION_BETWEEN_SIMILAR_TERMS, MISREAD_QUESTION, CALCULATION_SLIP, TIME_PRESSURE_GUESS, OVERTHINKING_CHANGED_CORRECT, OUT_OF_SYLLABUS_UNKNOWN) and re-read the named lesson before re-trying.

## PS-M13-U1: Unit 1: Client-server architecture and web-application concepts

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-10196 | S3.A.1.02 | B | C | D1 / L1 |
| 2 | IT-10197 | S3.A.1.05 | B | C | D1 / L1 |
| 3 | IT-10198 | S3.A.1.01 | E | A | D1 / L2 |
| 4 | IT-10199 | S3.A.1.01 | E | D | D2 / L2 |
| 5 | IT-10200 | S3.A.1.02 | A | A | D2 / L2 |
| 6 | IT-10201 | S3.A.1.05 | E | B | D2 / L2 |
| 7 | IT-10202 | S3.A.1.03 | A | A | D2 / L2 |
| 8 | IT-10203 | S3.A.1.04 | D | A | D2 / L2 |
| 9 | IT-10204 | S3.A.1.04 | C | A | D3 / L3 |
| 10 | IT-10205 | S3.A.1.03 | E | A | D3 / L4 |
| 11 | IT-10206 | S3.A.1.01 | E | D | D4 / L4 |
| 12 | IT-10207 | S3.A.1.04 | D | C | D4 / L4 |

### 1. IT-10196 · S3.A.1.02 · conceptual · D1 / L1 · FOUNDATION

**Question.** In a web application, which component runs the business logic that builds a dynamic response, such as an EMI calculation?

- A. The CSS stylesheet
- B. The application server
- C. The browser cache
- D. The TLS certificate
- E. The DNS resolver

**Answer: B** (4-option form: C). The application server

**Explanation.** The application server runs business logic; the web server handles HTTP and static files, and the database stores data (Lesson 1.2; SRC-066 on server code building dynamic responses).

**Why the other options are wrong:**
- A: CSS styles pages in the browser.
- C: Caches store copies of responses.
- D: A certificate proves server identity.
- E: DNS maps names to addresses.

**Sources:** SRC-066. **Revisit:** m13_learning_notes.md Lesson 1.2.

### 2. IT-10197 · S3.A.1.05 · conceptual · D1 / L1 · FOUNDATION

**Question.** In the URL https://bank.example.in/loans?type=home#rates, which part is never sent to the server?

- A. /loans
- B. #rates
- C. https
- D. type=home
- E. bank.example.in

**Answer: B** (4-option form: C). #rates

**Explanation.** The fragment after # is used by the browser and "is never sent to the server with the request" (SRC-429).

**Why the other options are wrong:**
- A: The path is sent.
- C: The scheme decides the protocol used.
- D: Query parameters are sent.
- E: The host is used to connect and is sent.

**Sources:** SRC-429. **Revisit:** m13_learning_notes.md Lesson 1.3.

### 3. IT-10198 · S3.A.1.01 · conceptual · D1 / L2 · FOUNDATION

**Question.** In the client-server model used on the web, which statement is correct?

- A. Clients exchange data directly with each other and need no server
- B. Client and server share one process and call each other locally
- C. The server pushes every page before any client has asked for it
- D. The server sends requests and each browser answers them in turn
- E. The client sends a request and the server returns a response

**Answer: E** (4-option form: A). The client sends a request and the server returns a response

**Explanation.** HTTP is a client-server protocol: the client sends requests and the server answers with responses (SRC-419, SRC-066).

**Why the other options are wrong:**
- A: That describes peer-to-peer.
- B: They are separate programs, usually on different machines.
- C: Responses follow requests.
- D: Roles reversed.

**Sources:** SRC-419, SRC-066. **Revisit:** m13_learning_notes.md Lesson 1.1.

### 4. IT-10199 · S3.A.1.01 · conceptual · D2 / L2 · FOUNDATION

**Question.** Which description best fits a thick (fat) client compared with a thin client?

- A. Almost all logic runs on the server, and the device only shows the results
- B. It needs no network connection at all, because it never talks to a server
- C. It is always a web browser page, so it can run on any device unchanged
- D. It stores the bank's whole database locally in place of a database server
- E. Much logic runs on the user's device, so updates go to every device

**Answer: E** (4-option form: D). Much logic runs on the user's device, so updates go to every device

**Explanation.** A thick client runs significant logic locally (and can work partly offline), so each device must be updated; a thin client such as a browser page leaves logic on the server (Lesson 1.1).

**Why the other options are wrong:**
- A: That is a thin client.
- B: Thick clients still talk to servers.
- C: A browser page is the usual thin client.
- D: Data still lives on servers.

**Sources:** SRC-066. **Revisit:** m13_learning_notes.md Lesson 1.1.

### 5. IT-10200 · S3.A.1.02 · conceptual · D2 / L2 · FOUNDATION

**Question.** What is the usual role of the web server in front of an application server?

- A. Accept HTTP connections, serve static files, forward dynamic requests
- B. Render HTML inside the user's browser by executing downloaded JavaScript
- C. Translate domain names into IP addresses for every connected browser
- D. Store customer records permanently and run SQL queries for every request
- E. Issue TLS certificates to browsers that connect to the banking site

**Answer: A** (4-option form: A). Accept HTTP connections, serve static files, forward dynamic requests

**Explanation.** Web servers such as Nginx accept HTTP(S) connections, serve static content and pass dynamic requests to application servers; proxies and gateways can sit in between (SRC-419).

**Why the other options are wrong:**
- B: That is the browser.
- C: That is DNS.
- D: That is the database tier.
- E: Certification authorities issue certificates.

**Sources:** SRC-419. **Revisit:** m13_learning_notes.md Lesson 1.2.

### 6. IT-10201 · S3.A.1.05 · conceptual · D2 / L2 · FOUNDATION

**Question.** What is the main job of DNS when a customer types the bank's domain name into a browser?

- A. Encrypt the connection between the browser and the server
- B. Choose which application server runs the business logic
- C. Compress the web page so that it downloads more quickly
- D. Store the customer's login session between page requests
- E. Translate the domain name into the server's IP address

**Answer: E** (4-option form: B). Translate the domain name into the server's IP address

**Explanation.** DNS is a hierarchical, decentralised naming system whose most prominent function is translating domain names into IP addresses (SRC-430).

**Why the other options are wrong:**
- A: That is TLS.
- B: That is load balancing or routing.
- C: That is HTTP compression.
- D: That is a session (cookie or store).

**Sources:** SRC-430. **Revisit:** m13_learning_notes.md Lesson 1.3.

### 7. IT-10202 · S3.A.1.03 · conceptual · D2 / L2 · FOUNDATION

**Question.** What defines a single-page application (SPA)?

- A. It loads one document and updates content with JavaScript
- B. It runs without JavaScript so that search engines can read it
- C. It has only one page of content and cannot show other screens
- D. It is limited to static content that never changes for users
- E. Its server builds a full new HTML page for every user click

**Answer: A** (4-option form: A). It loads one document and updates content with JavaScript

**Explanation.** An SPA loads a single web document and updates the body via JavaScript APIs when different content is shown (SRC-427).

**Why the other options are wrong:**
- B: SPAs depend on JavaScript.
- C: It can show many screens in one document.
- D: SPAs are usually highly dynamic.
- E: That is a multi-page, server-rendered app.

**Sources:** SRC-427. **Revisit:** m13_learning_notes.md Lesson 1.4.

### 8. IT-10203 · S3.A.1.04 · conceptual · D2 / L2 · FOUNDATION

**Question.** HTTP is stateless. How do web applications usually keep a user logged in across requests?

- A. The TCP connection stays open for the whole session and identifies the user
- B. The URL fragment carries the password so that every request is signed in
- C. The server remembers the user's IP address and trusts it for all requests
- D. The server sets a session cookie that the browser sends back each time
- E. The browser cache stores the account pages so no server check is needed

**Answer: D** (4-option form: A). The server sets a session cookie that the browser sends back each time

**Explanation.** Core HTTP keeps no link between requests, but cookies allow stateful sessions: Set-Cookie on the response, Cookie on later requests (SRC-419, SRC-422).

**Why the other options are wrong:**
- A: Connections are reused or dropped; they do not define a session.
- B: Fragments are never sent, and passwords must not be in URLs.
- C: IP addresses change and are shared; unsafe.
- E: Caching does not authenticate.

**Sources:** SRC-419, SRC-422. **Revisit:** m13_learning_notes.md Lesson 1.5.

### 9. IT-10204 · S3.A.1.04 · conceptual · D3 / L3 · STANDARD

**Question.** A net-banking session cookie must not be readable by any JavaScript running on the page, to limit damage from cross-site scripting. Which cookie attribute does this?

- A. Path=/
- B. Max-Age
- C. HttpOnly
- D. Secure
- E. SameSite=None

**Answer: C** (4-option form: A). HttpOnly

**Explanation.** HttpOnly cookies cannot be accessed by JavaScript, which helps mitigate XSS; Secure only restricts sending to HTTPS (SRC-422).

**Why the other options are wrong:**
- A: Path limits which URLs receive it.
- B: Max-Age sets lifetime.
- D: Secure means sent only over HTTPS.
- E: SameSite=None allows cross-site sending.

**Sources:** SRC-422. **Revisit:** m13_learning_notes.md Lesson 1.5.

### 10. IT-10205 · S3.A.1.03 · scenario · D3 / L4 · STANDARD

**Question.** A public page listing deposit rates must show content quickly on low-end phones and be easy for search engines and link previews to read. Which rendering approach fits best?

- A. A thick desktop client installed on each customer's device
- B. A PDF download that customers must open in a separate viewer
- C. A WebSocket connection that streams the rates as raw JSON
- D. A client-rendered SPA that builds every element in JavaScript
- E. Server-side rendering or static pages, so HTML arrives ready

**Answer: E** (4-option form: A). Server-side rendering or static pages, so HTML arrives ready

**Explanation.** SSR sends near-complete HTML that crawlers and social previews read easily and that shows content without waiting for JavaScript (SRC-428). Client-side rendering needs JavaScript first and can cause request waterfalls.

**Why the other options are wrong:**
- A: Customers will not install software for a rates page.
- B: Poor on phones and for search.
- C: Raw JSON is not a page and adds complexity.
- D: Slower first content on weak devices; harder for some crawlers.

**Sources:** SRC-428. **Revisit:** m13_learning_notes.md Lesson 1.4.

### 11. IT-10206 · S3.A.1.01 · scenario · D4 / L4 · CHALLENGING

**Question.** A reporting tool lets 3,000 desktop clients connect directly to the core database with stored credentials, and connection limits are hit at month-end. Which change addresses both the security and the scaling problem?

- A. Give each client its own copy of the database for month-end
- B. Raise the database connection limit to 10,000 connections
- C. Ask users to run their reports at different times of the day
- D. Move the stored credentials into a hidden file on each desktop
- E. Add an application tier between the clients and the database

**Answer: E** (4-option form: D). Add an application tier between the clients and the database

**Explanation.** A three-tier design keeps credentials on the application server and lets the database serve a small pool of connections; the middle tier can be scaled separately (SRC-448 on tiers improving scalability, with added latency).

**Why the other options are wrong:**
- A: Copies drift out of sync and multiply the exposure.
- B: Credentials stay on 3,000 machines.
- C: A workaround, not a design fix.
- D: Hiding a file is not protection.

**Sources:** SRC-448. **Revisit:** m13_learning_notes.md Lesson 1.1.

### 12. IT-10207 · S3.A.1.04 · scenario · D4 / L4 · CHALLENGING

**Question.** Net banking runs on six servers behind a load balancer, each keeping sessions in its own memory. After two servers restart, about a third of users are logged out. Which design change prevents this?

- A. Add two more servers so that each one holds fewer user sessions
- B. Turn off HTTPS so that requests are routed between servers faster
- C. Disable the load balancer and send all users to a single server
- D. Keep sessions in a shared store so any server handles any request
- E. Make the session cookies permanent with a one-year Max-Age value

**Answer: D** (4-option form: C). Keep sessions in a shared store so any server handles any request

**Explanation.** Sessions held in one server's memory are lost when it restarts and force sticky routing. Moving session data to a shared store (or a signed token) makes servers stateless, so restarts and scaling do not log users out (Lesson 1.5; SRC-419 on statelessness).

**Why the other options are wrong:**
- A: Sessions on restarted servers are still lost.
- B: Unsafe and unrelated.
- C: Creates a single point of failure.
- E: The cookie survives but the server-side session does not.

**Sources:** SRC-419. **Revisit:** m13_learning_notes.md Lesson 1.5.

## PS-M13-U2: Unit 2: Monolithic, layered and microservices architectures

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-10208 | S3.A.2.01 | B | C | D1 / L1 |
| 2 | IT-10209 | S3.A.2.02 | D | B | D1 / L1 |
| 3 | IT-10210 | S3.A.2.03 | A | A | D1 / L1 |
| 4 | IT-10211 | S3.A.2.05 | B | B | D1 / L1 |
| 5 | IT-10212 | S3.A.2.01 | A | B | D2 / L2 |
| 6 | IT-10213 | S3.A.2.02 | D | D | D2 / L2 |
| 7 | IT-10214 | S3.A.2.03 | C | A | D2 / L2 |
| 8 | IT-10215 | S3.A.2.04 | C | D | D2 / L2 |
| 9 | IT-10216 | S3.A.2.05 | C | C | D2 / L2 |
| 10 | IT-10217 | S3.A.2.04 | A | B | D3 / L3 |
| 11 | IT-10218 | S3.A.2.04 | B | A | D4 / L4 |

### 1. IT-10208 · S3.A.2.01 · conceptual · D1 / L1 · FOUNDATION

**Question.** What is the defining feature of a monolithic architecture?

- A. Each module is written in a different programming language
- B. The application is built and deployed as one single unit
- C. Every feature runs as a separately deployed network service
- D. All data must be stored in a NoSQL document database
- E. The user interface is always a single-page application

**Answer: B** (4-option form: C). The application is built and deployed as one single unit

**Explanation.** A monolith structures the application as a single deployable/executable component (SRC-454).

**Why the other options are wrong:**
- A: Monoliths usually use one technology stack.
- C: That is microservices.
- D: Storage choice does not define a monolith.
- E: UI style is unrelated.

**Sources:** SRC-454. **Revisit:** m13_learning_notes.md Lesson 2.1.

### 2. IT-10209 · S3.A.2.02 · conceptual · D1 / L1 · FOUNDATION

**Question.** In a layered application, which layer applies rules such as loan eligibility and EMI calculation?

- A. Network transport layer
- B. Presentation layer
- C. Data access layer
- D. Business logic layer
- E. Browser cache layer

**Answer: D** (4-option form: B). Business logic layer

**Explanation.** Presentation handles UI, business logic applies rules and workflows, data access reads and writes storage (SRC-448 on layers with specific responsibilities).

**Why the other options are wrong:**
- A: Not an application layer.
- B: Presentation shows and collects data.
- C: Data access talks to the database.
- E: Not an application layer.

**Sources:** SRC-448. **Revisit:** m13_learning_notes.md Lesson 2.2.

### 3. IT-10210 · S3.A.2.03 · conceptual · D1 / L1 · FOUNDATION

**Question.** Which practice is characteristic of microservices?

- A. Each service owns its data, reached only through its API
- B. Each service must expose a graphical user interface
- C. Services call each other only through shared memory
- D. All services must be released together on the same day
- E. All services read and write one shared central database

**Answer: A** (4-option form: A). Each service owns its data, reached only through its API

**Explanation.** Database per service keeps each service's data private and accessible only via its API (SRC-456); microservices persist their own data and deploy independently (SRC-449).

**Why the other options are wrong:**
- B: Most services are back-end only.
- C: They communicate over the network.
- D: Independent deployment is a defining trait.
- E: A shared database couples services.

**Sources:** SRC-456, SRC-449. **Revisit:** m13_learning_notes.md Lesson 2.3.

### 4. IT-10211 · S3.A.2.05 · conceptual · D1 / L1 · FOUNDATION

**Question.** Which component gives external clients one entry point and can handle authentication and rate limiting for many microservices?

- A. A DNS resolver
- B. An API gateway
- C. A service registry
- D. A CSS framework
- E. A message queue

**Answer: B** (4-option form: B). An API gateway

**Explanation.** An API gateway is a centralised entry point acting as a reverse proxy, routing requests and handling cross-cutting tasks such as authentication, SSL termination and rate limiting (SRC-450).

**Why the other options are wrong:**
- A: DNS maps names to addresses.
- C: A registry tracks instance locations.
- D: Unrelated to back-end routing.
- E: Queues buffer messages.

**Sources:** SRC-450. **Revisit:** m13_learning_notes.md Lesson 2.5.

### 5. IT-10212 · S3.A.2.01 · conceptual · D2 / L2 · FOUNDATION

**Question.** Which is a genuine advantage of a monolith over microservices?

- A. Calls between parts are local, and ACID transactions are straightforward
- B. Teams can deploy their own features without redeploying the others
- C. Different parts can use different languages and databases freely
- D. Each feature can be scaled independently according to its own load
- E. A failure in one feature can never affect the rest of the system

**Answer: A** (4-option form: B). Calls between parts are local, and ACID transactions are straightforward

**Explanation.** In a monolith all communication is local and operations can often be ACID transactions (SRC-454). Independent scaling, deployment and technology choice are microservices strengths.

**Why the other options are wrong:**
- B: Any change redeploys the whole application.
- C: A monolith uses one stack.
- D: A monolith scales as a whole.
- E: One fault can take the whole process down.

**Sources:** SRC-454. **Revisit:** m13_learning_notes.md Lesson 2.1.

### 6. IT-10213 · S3.A.2.02 · conceptual · D2 / L2 · FOUNDATION

**Question.** What is the difference between a layer and a tier in n-tier architecture?

- A. A tier is a database table, while a layer is a column within that table
- B. A layer is a physical server; a tier is a folder of source code files
- C. Layers and tiers are two names for exactly the same idea in practice
- D. A layer is a logical separation; a tier is a physical machine boundary
- E. Layers apply only to microservices, while tiers apply only to monoliths

**Answer: D** (4-option form: D). A layer is a logical separation; a tier is a physical machine boundary

**Explanation.** Microsoft: an N-tier architecture divides an application into logical layers and physical tiers; several layers can share one tier (SRC-448).

**Why the other options are wrong:**
- A: Unrelated to tables.
- B: Reversed.
- C: Several layers can be hosted on one tier.
- E: Both concepts apply to many architectures.

**Sources:** SRC-448. **Revisit:** m13_learning_notes.md Lesson 2.2.

### 7. IT-10214 · S3.A.2.03 · conceptual · D2 / L2 · FOUNDATION

**Question.** In microservices design, what is a bounded context?

- A. The time limit after which a request to a service is cancelled
- B. The list of IP addresses that may call a service in production
- C. A business area with an explicit boundary for its own domain model
- D. The maximum memory a service may use before it is restarted
- E. The set of database tables shared by every service in the bank

**Answer: C** (4-option form: A). A business area with an explicit boundary for its own domain model

**Explanation.** Each service should implement a business capability within a bounded context, "a natural division within a business" with an explicit boundary for a domain model (SRC-449).

**Why the other options are wrong:**
- A: That is a timeout.
- B: That is network access control.
- D: That is a resource limit.
- E: Shared tables contradict database per service.

**Sources:** SRC-449. **Revisit:** m13_learning_notes.md Lesson 2.3.

### 8. IT-10215 · S3.A.2.04 · conceptual · D2 / L2 · FOUNDATION

**Question.** Which is a well-known cost of moving from a monolith to microservices?

- A. The system can no longer be scaled beyond a single physical server
- B. Every feature must now be written in the same programming language
- C. More network calls, harder data consistency and harder tracing
- D. Teams can no longer deploy features independently of each other
- E. Services lose the ability to use HTTP to talk to one another

**Answer: C** (4-option form: D). More network calls, harder data consistency and harder tracing

**Explanation.** Microsoft lists complexity, network congestion and latency, data integrity across services, correlated logging and testing as microservices challenges (SRC-449).

**Why the other options are wrong:**
- A: Scaling out improves.
- B: Microservices allow different stacks.
- D: Independent deployment improves.
- E: HTTP is a common inter-service protocol.

**Sources:** SRC-449. **Revisit:** m13_learning_notes.md Lesson 2.4.

### 9. IT-10216 · S3.A.2.05 · conceptual · D2 / L2 · FOUNDATION

**Question.** Why do microservices need service discovery?

- A. Browsers need to discover which CSS files belong to each microservice
- B. Each service must find out which programming language others are using
- C. Instance counts and addresses change; callers must find current ones
- D. Discovery replaces authentication, so no tokens need to be checked
- E. Databases must discover the tables that belong to every other service

**Answer: C** (4-option form: C). Instance counts and addresses change; callers must find current ones

**Explanation.** In dynamic environments the number and locations of service instances change; discovery uses a service registry, queried by a router (server-side) or by the caller (client-side) (SRC-455).

**Why the other options are wrong:**
- A: Unrelated to back-end discovery.
- B: Language is irrelevant to calls.
- D: Discovery does not authenticate.
- E: Database per service hides tables.

**Sources:** SRC-455. **Revisit:** m13_learning_notes.md Lesson 2.5.

### 10. IT-10217 · S3.A.2.04 · scenario · D3 / L3 · STANDARD

**Question.** A loan disbursement spans three services, each with its own database: Loan, Ledger and Payments. The Payments step fails after Ledger has debited the loan account. How should a saga restore consistency?

- A. Run compensating transactions that reverse the completed Ledger and Loan steps
- B. Ignore the failure, since eventual consistency will correct the balances itself
- C. Retry the Ledger debit until the Payments service starts to accept requests
- D. Delete the customer's loan record from every service to remove the mismatch
- E. Roll back all three databases with a single ACID transaction across services

**Answer: A** (4-option form: B). Run compensating transactions that reverse the completed Ledger and Loan steps

**Explanation.** Across service databases a local ACID transaction cannot span the steps; a saga undoes completed steps with compensating transactions (SRC-457).

**Why the other options are wrong:**
- B: Eventual consistency still needs compensation logic.
- C: Repeating the debit would debit twice.
- D: Destroys audit history.
- E: No single ACID transaction spans separate service databases.

**Sources:** SRC-457, SRC-456. **Revisit:** m13_learning_notes.md Lesson 2.4.

### 11. IT-10218 · S3.A.2.04 · scenario · D4 / L4 · CHALLENGING

**Question.** A team of four is building a new internal tool whose features and boundaries are still changing weekly. Load is modest and strong transactional consistency is needed. Which architecture is most sensible now?

- A. A microservice per database table, all coordinated by sagas from the start
- B. A well-structured layered monolith, splitting services out later if needed
- C. A serverless function for every screen, with no shared data store at all
- D. Two identical monoliths running different versions for different branches
- E. Fifteen microservices, one per feature, each with its own separate database

**Answer: B** (4-option form: A). A well-structured layered monolith, splitting services out later if needed

**Explanation.** Microservices add operational complexity, latency and cross-service consistency problems (SRC-449, SRC-457); a monolith keeps calls local and transactions ACID (SRC-454). With unclear boundaries and a small team, start with a modular monolith.

**Why the other options are wrong:**
- A: Table-level services multiply sagas needlessly.
- C: Loses consistency and adds complexity.
- D: Doubles maintenance without benefit.
- E: Heavy operational cost and unclear boundaries for a team of four.

**Sources:** SRC-454, SRC-449, SRC-457. **Revisit:** m13_learning_notes.md Lesson 2.4.

## PS-M13-U3: Unit 3: HTTP/HTTPS, JSON, XML and data-serialization concepts

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-10219 | S3.A.3.06 | D | C | D1 / L1 |
| 2 | IT-10220 | S3.A.3.02 | A | D | D1 / L1 |
| 3 | IT-10221 | S3.A.3.03 | B | B | D1 / L1 |
| 4 | IT-10222 | S3.A.3.01 | B | D | D1 / L2 |
| 5 | IT-10223 | S3.A.3.01 | A | A | D2 / L2 |
| 6 | IT-10224 | S3.A.3.06 | C | A | D2 / L2 |
| 7 | IT-10225 | S3.A.3.02 | A | C | D2 / L2 |
| 8 | IT-10226 | S3.A.3.04 | C | B | D2 / L2 |
| 9 | IT-10227 | S3.A.3.05 | D | C | D2 / L2 |
| 10 | IT-10228 | S3.A.3.07 | D | B | D2 / L2 |
| 11 | IT-10229 | S3.A.3.03 | D | B | D3 / L3 |
| 12 | IT-10230 | S3.A.3.04 | B | B | D3 / L3 |
| 13 | IT-10231 | S3.A.3.01 | E | B | D3 / L3 |
| 14 | IT-10232 | S3.A.3.01 | D | D | D4 / L4 |
| 15 | IT-10233 | S3.A.3.04 | E | C | D4 / L4 |
| 16 | IT-10234 | S3.A.3.05 | B | D | D4 / L4 |

### 1. IT-10219 · S3.A.3.06 · conceptual · D1 / L1 · FOUNDATION

**Question.** A client sends a JSON body to an API. Which request header tells the server the format of that body?

- A. Accept: application/json
- B. Retry-After: 10
- C. Cache-Control: no-store
- D. Content-Type: application/json
- E. Accept-Language: en

**Answer: D** (4-option form: C). Content-Type: application/json

**Explanation.** Content-Type describes the body being sent; Accept says what format the client wants back (SRC-425, SRC-424).

**Why the other options are wrong:**
- A: Accept describes the desired response format.
- B: Retry timing.
- C: Caching directive.
- E: Language preference.

**Sources:** SRC-425, SRC-424. **Revisit:** m13_learning_notes.md Lesson 3.2.

### 2. IT-10220 · S3.A.3.02 · conceptual · D1 / L1 · FOUNDATION

**Question.** Which three protections does TLS give a connection?

- A. Encryption, integrity and authentication
- B. Compression, caching and load balancing
- C. Routing, discovery and failover
- D. Logging, monitoring and alerting
- E. Validation, rate limiting and retries

**Answer: A** (4-option form: D). Encryption, integrity and authentication

**Explanation.** MDN: TLS secures a connection through encryption, integrity and authentication (SRC-431).

**Why the other options are wrong:**
- B: Performance features, not TLS.
- C: Infrastructure features.
- D: Operations features.
- E: Application controls.

**Sources:** SRC-431. **Revisit:** m13_learning_notes.md Lesson 3.3.

### 3. IT-10221 · S3.A.3.03 · conceptual · D1 / L1 · FOUNDATION

**Question.** Which of these is valid JSON?

- A. {'id': 7, 'active': true}
- B. {"id": 7, "active": true}
- C. {"id": 7, "active": true,}
- D. {"id": 7, "active": True}
- E. {id: 7, active: true}

**Answer: B** (4-option form: B). {"id": 7, "active": true}

**Explanation.** JSON needs double-quoted keys and strings, lower-case true/false/null and no trailing commas (SRC-068).

**Why the other options are wrong:**
- A: Single quotes are not allowed.
- C: Trailing comma not allowed.
- D: True must be lower case.
- E: Keys must be quoted strings.

**Sources:** SRC-068. **Revisit:** m13_learning_notes.md Lesson 3.4.

### 4. IT-10222 · S3.A.3.01 · conceptual · D1 / L2 · FOUNDATION

**Question.** Which HTTP method is NOT guaranteed to be idempotent?

- A. DELETE
- B. POST
- C. HEAD
- D. PUT
- E. GET

**Answer: B** (4-option form: D). POST

**Explanation.** Safe methods (GET, HEAD) and PUT and DELETE are idempotent; POST and PATCH are not guaranteed to be (SRC-042).

**Why the other options are wrong:**
- A: Deleting twice leaves the same state.
- C: HEAD is safe and idempotent.
- D: PUT replaces a resource; repeating gives the same state.
- E: GET is safe and idempotent.

**Sources:** SRC-042. **Revisit:** m13_learning_notes.md Lesson 3.1.

### 5. IT-10223 · S3.A.3.01 · conceptual · D2 / L2 · FOUNDATION

**Question.** A client calls an API without any login credentials and receives an error. Which status code means the request lacks valid authentication?

- A. 401
- B. 403
- C. 404
- D. 500
- E. 409

**Answer: A** (4-option form: A). 401

**Explanation.** 401 Unauthorized semantically means "unauthenticated"; 403 means the client is known or not but has no access rights (SRC-420).

**Why the other options are wrong:**
- B: Access refused regardless of authentication.
- C: Resource not found.
- D: Server-side failure.
- E: Conflict with current state.

**Sources:** SRC-420. **Revisit:** m13_learning_notes.md Lesson 3.1.

### 6. IT-10224 · S3.A.3.06 · conceptual · D2 / L2 · FOUNDATION

**Question.** A client asks for Accept: application/xml, but the API can only produce JSON. Which response does content negotiation allow?

- A. 304 Not Modified
- B. 202 Accepted
- C. 406 Not Acceptable
- D. 201 Created
- E. 301 Moved Permanently

**Answer: C** (4-option form: A). 406 Not Acceptable

**Explanation.** If the server cannot provide a representation matching the Accept header, it may respond 406 Not Acceptable (SRC-424).

**Why the other options are wrong:**
- A: Used for cache revalidation.
- B: Used for accepted async work.
- D: Nothing was created.
- E: Used for moved URLs.

**Sources:** SRC-424. **Revisit:** m13_learning_notes.md Lesson 3.2.

### 7. IT-10225 · S3.A.3.02 · conceptual · D2 / L2 · FOUNDATION

**Question.** A bank site uses HTTPS with a valid certificate. Which statement is correct?

- A. Data is protected in transit; stored data needs separate care
- B. Clients must also present certificates on every single request
- C. The certificate proves that the site's business is trustworthy
- D. HTTPS removes the need for passwords or any other authentication
- E. All data stored in the bank's databases is now encrypted as well

**Answer: A** (4-option form: C). Data is protected in transit; stored data needs separate care

**Explanation.** TLS encrypts and protects data in transit and authenticates the server to the domain name (SRC-431); data at rest and user authentication are separate controls.

**Why the other options are wrong:**
- B: Client authentication is rare on the web.
- C: A certificate binds a key to a domain, not honesty.
- D: Users still need to authenticate.
- E: TLS does not encrypt databases.

**Sources:** SRC-431. **Revisit:** m13_learning_notes.md Lesson 3.3.

### 8. IT-10226 · S3.A.3.04 · conceptual · D2 / L2 · FOUNDATION

**Question.** What is the difference between a well-formed and a valid XML document?

- A. Valid XML must be smaller than 1 MB, while well-formed XML has no limit
- B. Valid follows XML syntax; well-formed also conforms to a DTD or schema
- C. Well-formed follows XML syntax; valid also conforms to a DTD or schema
- D. Well-formed documents use namespaces, while valid ones never do so
- E. There is no difference: both terms mean the parser read it successfully

**Answer: C** (4-option form: B). Well-formed follows XML syntax; valid also conforms to a DTD or schema

**Explanation.** Well-formedness is about the grammar (proper nesting, one root); validity additionally requires conformance to a declared DTD (or, in practice, an XSD) (SRC-434, SRC-436).

**Why the other options are wrong:**
- A: No size rule.
- B: Reversed.
- D: Namespaces are unrelated.
- E: Valid is stricter than well-formed.

**Sources:** SRC-434, SRC-436. **Revisit:** m13_learning_notes.md Lesson 3.5.

### 9. IT-10227 · S3.A.3.05 · conceptual · D2 / L2 · FOUNDATION

**Question.** Which statement about Protocol Buffers is correct?

- A. A compression algorithm applied to JSON after it has been written
- B. An XML dialect that is validated against an XSD before sending
- C. Text-based and self-describing, so it needs no schema to be decoded
- D. Binary and compact; reading a message needs its .proto schema
- E. A Python-only format that can store any arbitrary Python object

**Answer: D** (4-option form: C). Binary and compact; reading a message needs its .proto schema

**Explanation.** Protobuf is a language-neutral binary serialisation mechanism, smaller and faster than JSON, defined in .proto files; messages are not self-describing (SRC-437).

**Why the other options are wrong:**
- A: It is a format, not a compressor.
- B: Unrelated to XML.
- C: It is binary and needs the schema.
- E: That describes pickle.

**Sources:** SRC-437. **Revisit:** m13_learning_notes.md Lesson 3.6.

### 10. IT-10228 · S3.A.3.07 · conceptual · D2 / L2 · FOUNDATION

**Question.** An API lets users upload a ".pkl" file that the server loads with pickle.load. What is the main risk?

- A. The file will be too large for the server to store in its database
- B. Browsers will refuse to send files whose extension is not .json
- C. The upload will be slower than an equivalent JSON file of that size
- D. A crafted file can execute arbitrary code on the server when loaded
- E. Pickle files cannot hold numbers, so all values will be lost on load

**Answer: D** (4-option form: B). A crafted file can execute arbitrary code on the server when loaded

**Explanation.** Python's documentation warns that malicious pickle data can execute arbitrary code during unpickling; never unpickle untrusted data (SRC-439). OWASP lists remote code execution among deserialisation attacks (SRC-442).

**Why the other options are wrong:**
- A: Size is not the main risk.
- B: Browsers send any file type.
- C: Speed is not the issue.
- E: Pickle stores numbers fine.

**Sources:** SRC-439, SRC-442. **Revisit:** m13_learning_notes.md Lesson 3.7.

### 11. IT-10229 · S3.A.3.03 · application · D3 / L3 · STANDARD

**Question.** In Python, d = {1: "a", "b": 2}. What does json.loads(json.dumps(d)) return?

- A. {1: 'a', 'b': 2}
- B. [1, 'a', 'b', 2]
- C. It raises a TypeError
- D. {'1': 'a', 'b': 2}
- E. {'1': 'a', 'b': '2'}

**Answer: D** (4-option form: B). {'1': 'a', 'b': 2}

**Explanation.** JSON object keys are always strings, so the integer key 1 becomes "1"; values keep their types (SRC-440).

**Why the other options are wrong:**
- A: The key does not survive as an int.
- B: A dict becomes an object, not an array.
- C: Integer keys are converted, not rejected.
- E: Values are not converted to strings.

**Sources:** SRC-440. **Revisit:** m13_learning_notes.md Lesson 3.4.

### 12. IT-10230 · S3.A.3.04 · application · D3 / L3 · STANDARD

**Question.** Which XML fragment is NOT well-formed?

- A. <Txn><Amt/></Txn>
- B. <Txn><Amt>100</Txn></Amt>
- C. <Txn id="7"><Amt>100</Amt></Txn>
- D. <Txn><Amt>100</Amt></Txn>
- E. <Txn><!-- note --></Txn>

**Answer: B** (4-option form: B). <Txn><Amt>100</Txn></Amt>

**Explanation.** Elements must nest properly; in the first fragment Amt closes after Txn, so tags overlap (SRC-434).

**Why the other options are wrong:**
- A: Empty-element tag is allowed.
- C: Attributes are allowed.
- D: Properly nested.
- E: Comments are allowed.

**Sources:** SRC-434. **Revisit:** m13_learning_notes.md Lesson 3.5.

### 13. IT-10231 · S3.A.3.01 · scenario · D3 / L3 · STANDARD

**Question.** A transfer API receives well-formed JSON with all required fields, but the amount breaks the customer's daily limit. Which response is most appropriate?

- A. 404 Not Found, because no valid transfer could be located
- B. 400 Bad Request, because the JSON body could not be parsed
- C. 500 Internal Server Error, because the transfer did not happen
- D. 201 Created, with a note in the body saying it was refused
- E. 422 Unprocessable Content, with an error code and message

**Answer: E** (4-option form: B). 422 Unprocessable Content, with an error code and message

**Explanation.** 422 means the request was well-formed but could not be followed because of semantic errors; 400 is for malformed requests (SRC-420).

**Why the other options are wrong:**
- A: The resource exists; the rule failed.
- B: The body is valid JSON.
- C: The server did not fail; the client broke a rule.
- D: Nothing was created.

**Sources:** SRC-420. **Revisit:** m13_learning_notes.md Lesson 3.1.

### 14. IT-10232 · S3.A.3.01 · conceptual · D4 / L4 · CHALLENGING

**Question.** A mobile app loads many small API resources from one server over a lossy mobile network. With HTTP/2, one lost packet stalls all streams on the connection. What does HTTP/3 change to reduce this?

- A. It removes multiplexing, so each request waits for the one before it
- B. It returns to plain text headers, which are easier to retransmit quickly
- C. It opens six separate TCP connections per origin for every single page
- D. It runs streams over QUIC on UDP, so a loss blocks only its own stream
- E. It disables TLS so that lost packets need no decryption when resent

**Answer: D** (4-option form: D). It runs streams over QUIC on UDP, so a loss blocks only its own stream

**Explanation.** HTTP/2 multiplexes over one TCP connection, so TCP-level loss recovery blocks all streams; HTTP/3 uses QUIC, which runs multiple streams over UDP with per-stream loss recovery (SRC-421).

**Why the other options are wrong:**
- A: HTTP/3 keeps multiplexing.
- B: HTTP/3 keeps binary framing.
- C: That was the HTTP/1.1 browser workaround.
- E: QUIC always encrypts.

**Sources:** SRC-421. **Revisit:** m13_learning_notes.md Lesson 3.1.

### 15. IT-10233 · S3.A.3.04 · scenario · D4 / L4 · CHALLENGING

**Question.** Two partners send XML that both use an element named <Account>, with different meanings, and the bank must combine them in one document. Which XML feature prevents the name clash?

- A. A single DTD that renames one partner's element whenever it is parsed
- B. Converting both feeds to JSON, which avoids any need for element names
- C. Attributes in place of elements, since attribute names can never clash
- D. CDATA sections, which hide the element names from the XML parser
- E. Namespaces, declared with xmlns, to qualify each partner's element names

**Answer: E** (4-option form: C). Namespaces, declared with xmlns, to qualify each partner's element names

**Explanation.** Namespaces qualify element and attribute names to avoid clashes between vocabularies; they are identified by URI references and declared with xmlns attributes (SRC-435).

**Why the other options are wrong:**
- A: A DTD validates; it does not rename.
- B: Avoids the question; JSON keys can clash as well.
- C: Attribute names can clash too.
- D: CDATA hides content, not names.

**Sources:** SRC-435. **Revisit:** m13_learning_notes.md Lesson 3.5.

### 16. IT-10234 · S3.A.3.05 · scenario · D4 / L4 · CHALLENGING

**Question.** A Python scoring service must send results to a Java loan system and a JavaScript dashboard, and staff sometimes read the messages while debugging. Which format fits best?

- A. Plain CSV text with no header row, separated by commas and semicolons
- B. JSON, a readable text format that every one of these languages supports
- C. Python pickle, because it can store any Python object without conversion
- D. Protocol Buffers without sharing the .proto files with the other teams
- E. A custom binary layout written by hand for this one particular service

**Answer: B** (4-option form: D). JSON, a readable text format that every one of these languages supports

**Explanation.** JSON is text, human-readable and interoperable outside Python; pickle is Python-specific and unsafe with untrusted data (SRC-439); Protobuf needs the shared .proto to be read (SRC-437).

**Why the other options are wrong:**
- A: Loses structure and types.
- C: Python-only and unsafe to load elsewhere.
- D: Messages cannot be decoded without the schema.
- E: Hard to maintain and debug.

**Sources:** SRC-439, SRC-437. **Revisit:** m13_learning_notes.md Lesson 3.6.

## PS-M13-U4: Unit 4: Synchronous, asynchronous and streaming communication

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-10235 | S3.A.4.04 | A | D | D1 / L1 |
| 2 | IT-10236 | S3.A.4.03 | E | D | D1 / L1 |
| 3 | IT-10237 | S3.A.4.01 | E | C | D1 / L2 |
| 4 | IT-10238 | S3.A.4.02 | B | A | D2 / L2 |
| 5 | IT-10239 | S3.A.4.04 | C | B | D2 / L2 |
| 6 | IT-10240 | S3.A.4.03 | C | D | D2 / L2 |
| 7 | IT-10241 | S3.A.4.02 | C | B | D3 / L3 |
| 8 | IT-10242 | S3.A.4.02 | E | A | D4 / L4 |

### 1. IT-10235 · S3.A.4.04 · conceptual · D1 / L1 · FOUNDATION

**Question.** An API starts a long report job and returns at once with a link to check progress. Which status code fits this first response?

- A. 202 Accepted
- B. 303 See Other
- C. 200 OK
- D. 204 No Content
- E. 201 Created

**Answer: A** (4-option form: D). 202 Accepted

**Explanation.** 202 means the request was accepted for processing but processing is not complete; the response can include a status location (SRC-426, SRC-444).

**Why the other options are wrong:**
- B: 303 is used later, to redirect to the result.
- C: 200 implies the result is ready.
- D: 204 has no body or link.
- E: Nothing has been created yet.

**Sources:** SRC-426, SRC-444. **Revisit:** m13_learning_notes.md Lesson 4.3.

### 2. IT-10236 · S3.A.4.03 · conceptual · D1 / L1 · FOUNDATION

**Question.** Which technology gives a two-way, long-lived channel between browser and server, suited to live chat?

- A. A 202 status code
- B. DNS lookup
- C. HTTP polling
- D. Server-Sent Events
- E. WebSocket

**Answer: E** (4-option form: D). WebSocket

**Explanation.** The WebSocket API opens a two-way interactive session so messages flow both ways without polling (SRC-432). SSE is server-to-client only (SRC-069).

**Why the other options are wrong:**
- A: A status code, not a channel.
- B: Name resolution.
- C: Repeated requests, not a channel.
- D: One-way, server to client.

**Sources:** SRC-432, SRC-069. **Revisit:** m13_learning_notes.md Lesson 4.4.

### 3. IT-10237 · S3.A.4.01 · conceptual · D1 / L2 · FOUNDATION

**Question.** What characterises synchronous request-response communication?

- A. Both sides send messages freely over a long-lived two-way channel
- B. Messages are stored in a queue until a consumer is ready to read
- C. The caller continues at once and is notified later by a callback
- D. The server pushes updates to the client without being asked first
- E. The caller waits until the response arrives or a timeout occurs

**Answer: E** (4-option form: C). The caller waits until the response arrives or a timeout occurs

**Explanation.** In synchronous communication the caller blocks until it gets the response or times out (Lesson 4.1; SRC-433 on blocking in single-threaded programs).

**Why the other options are wrong:**
- A: That is a WebSocket.
- B: That is a message queue.
- C: That is asynchronous.
- D: That is server push (for example SSE).

**Sources:** SRC-433. **Revisit:** m13_learning_notes.md Lesson 4.1.

### 4. IT-10238 · S3.A.4.02 · conceptual · D2 / L2 · FOUNDATION

**Question.** How does a webhook differ from polling for learning that a long job has finished?

- A. Webhooks guarantee each event arrives exactly once without any retries
- B. With a webhook the server calls the client's URL when the job is done
- C. Webhooks work only inside one process, while polling crosses a network
- D. With a webhook the client asks the server every few seconds for status
- E. Polling needs a public HTTPS endpoint on the client, but webhooks do not

**Answer: B** (4-option form: A). With a webhook the server calls the client's URL when the job is done

**Explanation.** Polling means repeatedly asking for status; a webhook is an HTTP callback from the server to an endpoint the client exposes. Polling suits clients without callback endpoints (SRC-444).

**Why the other options are wrong:**
- A: Webhooks need retries and duplicate handling.
- C: Both work over networks.
- D: That is polling.
- E: Reversed: webhooks need the client endpoint.

**Sources:** SRC-444. **Revisit:** m13_learning_notes.md Lesson 4.2.

### 5. IT-10239 · S3.A.4.04 · conceptual · D2 / L2 · FOUNDATION

**Question.** In the asynchronous request-reply pattern, what does the Retry-After header in the 202 response help with?

- A. It sets how long the browser may cache the finished report file
- B. It tells the server how many times it may retry the failed job
- C. It tells polling clients roughly when to check again, reducing load
- D. It marks the job as failed if it is not complete by that time
- E. It forces the client to repeat the original POST request later

**Answer: C** (4-option form: B). It tells polling clients roughly when to check again, reducing load

**Explanation.** The 202 response should include Location (the status URL) and Retry-After (an estimate that helps polling clients avoid sending too many requests) (SRC-444).

**Why the other options are wrong:**
- A: Caching uses Cache-Control.
- B: It is guidance for the client.
- D: It is an estimate, not a deadline.
- E: Repeating the POST could duplicate work.

**Sources:** SRC-444. **Revisit:** m13_learning_notes.md Lesson 4.3.

### 6. IT-10240 · S3.A.4.03 · conceptual · D2 / L2 · FOUNDATION

**Question.** Many LLM APIs stream generated text to the user as it is produced. What is the main benefit, and which mechanism does one provider's API use?

- A. The model generates faster; the API sends one large file at the end
- B. Answers become more accurate; the API resends each token three times
- C. Text appears sooner; Anthropic's API streams it as server-sent events
- D. It removes the need for HTTPS; the API sends tokens over plain DNS
- E. It cuts the token cost in half; the API uses a nightly batch job

**Answer: C** (4-option form: D). Text appears sooner; Anthropic's API streams it as server-sent events

**Explanation.** Streaming shows output incrementally, reducing perceived waiting; Anthropic's Messages API streams with server-sent events when stream is true (SRC-464).

**Why the other options are wrong:**
- A: Generation speed is unchanged.
- B: Accuracy is unaffected.
- D: Unrelated and false.
- E: Cost depends on tokens, not streaming.

**Sources:** SRC-464. **Revisit:** m13_learning_notes.md Lesson 4.4.

### 7. IT-10241 · S3.A.4.02 · conceptual · D3 / L3 · STANDARD

**Question.** At month-end, statement requests spike to ten times normal and the PDF service crashes under the load. Customers can receive statements a few minutes later. Which design helps most?

- A. Return 500 to every request whenever the PDF service starts to slow down
- B. Ask customers to refresh the page repeatedly until a PDF finally appears
- C. Put requests on a queue the PDF service works through at its own pace
- D. Call the PDF service synchronously and make each customer wait for the PDF
- E. Remove all timeouts so that every request eventually gets its own response

**Answer: C** (4-option form: B). Put requests on a queue the PDF service works through at its own pace

**Explanation.** A queue buffers requests and decouples them from the service, which processes messages at its own pace, smoothing spikes; it suits work that does not need a low-latency synchronous reply (SRC-453).

**Why the other options are wrong:**
- A: Fails customers needlessly.
- B: Adds more load.
- D: Synchronous calls pass the spike straight to the service.
- E: Hung requests exhaust resources.

**Sources:** SRC-453. **Revisit:** m13_learning_notes.md Lesson 4.2.

### 8. IT-10242 · S3.A.4.02 · scenario · D4 / L4 · CHALLENGING

**Question.** Payment settlement takes seconds to hours. A large aggregator with a secure server wants to know when each payment settles, and today it polls millions of times a day. Which change is best?

- A. Email a daily spreadsheet of settlements and remove the status endpoint itself
- B. Ask the aggregator to poll more often, so that results arrive a little sooner
- C. Return 200 OK at once and state that every payment has already been settled
- D. Hold each original HTTP request open for up to several hours until it settles
- E. Send signed webhook calls on settlement, with retries, and keep polling as fallback

**Answer: E** (4-option form: A). Send signed webhook calls on settlement, with retries, and keep polling as fallback

**Explanation.** Polling wastes calls when results arrive unpredictably; a webhook notifies the client when the event happens. Polling remains useful where callback endpoints are unavailable (SRC-444).

**Why the other options are wrong:**
- A: Too slow and loses automation.
- B: Multiplies load.
- C: False and dangerous.
- D: Long-held connections time out and tie up resources.

**Sources:** SRC-444. **Revisit:** m13_learning_notes.md Lesson 4.2.

## PS-M13-U5: Unit 5: Input validation, error handling, logging, caching and application monitoring

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-10243 | S3.A.5.04 | D | C | D1 / L1 |
| 2 | IT-10244 | S3.A.5.06 | E | C | D1 / L1 |
| 3 | IT-10245 | S3.A.5.01 | C | A | D2 / L2 |
| 4 | IT-10246 | S3.A.5.02 | A | D | D2 / L2 |
| 5 | IT-10247 | S3.A.5.03 | A | D | D2 / L2 |
| 6 | IT-10248 | S3.A.5.04 | E | C | D2 / L2 |
| 7 | IT-10249 | S3.A.5.05 | D | C | D2 / L2 |
| 8 | IT-10250 | S3.A.5.06 | B | D | D2 / L2 |
| 9 | IT-10251 | S3.A.5.02 | A | B | D3 / L3 |
| 10 | IT-10252 | S3.A.5.05 | C | A | D3 / L3 |
| 11 | IT-10253 | S3.A.5.01 | B | C | D4 / L4 |
| 12 | IT-10254 | S3.A.5.02 | C | B | D4 / L4 |
| 13 | IT-10255 | S3.A.5.03 | D | D | D4 / L4 |
| 14 | IT-10256 | S3.A.5.05 | A | A | D4 / L4 |

### 1. IT-10243 · S3.A.5.04 · conceptual · D1 / L1 · FOUNDATION

**Question.** In Python's standard logging levels, which level means something unexpected happened but the software is still working as expected?

- A. ERROR
- B. INFO
- C. CRITICAL
- D. WARNING
- E. DEBUG

**Answer: D** (4-option form: C). WARNING

**Explanation.** WARNING (30): something unexpected or a problem soon, software still working; ERROR (40): a function failed; CRITICAL (50): the program may not continue (SRC-441).

**Why the other options are wrong:**
- A: A function could not be performed.
- B: Confirmation that things work.
- C: The program may be unable to continue.
- E: Detailed diagnostic detail.

**Sources:** SRC-441. **Revisit:** m13_learning_notes.md Lesson 5.4.

### 2. IT-10244 · S3.A.5.06 · conceptual · D1 / L1 · FOUNDATION

**Question.** In site reliability terms, which statement correctly relates SLI and SLO?

- A. An SLO is the name of the logging library used by a service
- B. SLI and SLO are two names for the uptime of the database
- C. An SLI is a legal contract with penalties paid to customers
- D. An SLI is a target set by management, measured by the SLO
- E. An SLO is a target for a level of service an SLI measures

**Answer: E** (4-option form: C). An SLO is a target for a level of service an SLI measures

**Explanation.** An SLI is a quantitative measure of service level; an SLO is a target value measured by an SLI; an SLA is a contract with consequences (SRC-462).

**Why the other options are wrong:**
- A: Unrelated.
- B: Too narrow and wrong.
- C: That is an SLA.
- D: Reversed.

**Sources:** SRC-462. **Revisit:** m13_learning_notes.md Lesson 5.6.

### 3. IT-10245 · S3.A.5.01 · conceptual · D2 / L2 · FOUNDATION

**Question.** Why must input be validated on the server even when the web page already checks it in JavaScript?

- A. JavaScript validation is always slower than validation done on the server
- B. Browsers delete form values before they are sent if they fail any checks
- C. Client-side checks can be bypassed by sending requests straight to the API
- D. Server-side checks make client-side checks illegal under web standards
- E. Servers cannot read data that has already been validated by a browser

**Answer: C** (4-option form: A). Client-side checks can be bypassed by sending requests straight to the API

**Explanation.** OWASP: validation must happen on the server, because client-side checks can be bypassed; client checks are for usability (SRC-351).

**Why the other options are wrong:**
- A: Speed is not the reason.
- B: Untrue.
- D: Both may coexist.
- E: Untrue.

**Sources:** SRC-351. **Revisit:** m13_learning_notes.md Lesson 5.1.

### 4. IT-10246 · S3.A.5.02 · conceptual · D2 / L2 · FOUNDATION

**Question.** Why is jitter added to exponential backoff when many clients retry a failed service?

- A. It spreads retries out so clients do not all retry at the same moment
- B. It makes every retry happen at exactly the same fixed interval as before
- C. It removes the need for a timeout on each outbound network request
- D. It guarantees that the failed request will succeed on the next attempt
- E. It converts non-idempotent operations into idempotent ones safely

**Answer: A** (4-option form: D). It spreads retries out so clients do not all retry at the same moment

**Explanation.** Jitter adds randomness to backoff delays so retries are spread out instead of arriving in synchronised waves (SRC-070).

**Why the other options are wrong:**
- B: That is the opposite of jitter.
- C: Timeouts are still needed.
- D: Nothing guarantees success.
- E: Idempotency needs keys or design.

**Sources:** SRC-070. **Revisit:** m13_learning_notes.md Lesson 5.2.

### 5. IT-10247 · S3.A.5.03 · conceptual · D2 / L2 · FOUNDATION

**Question.** Why do payment APIs ask clients to send an idempotency key with a POST that creates a payment?

- A. So a retry with the same key returns the first result, not a second payment
- B. So GET requests for the payment can be cached by the browser for longer
- C. So the payment is processed faster than a request without any key attached
- D. So the server can encrypt the payment amount before storing it in a database
- E. So the client never needs to handle errors returned by the payment server

**Answer: A** (4-option form: D). So a retry with the same key returns the first result, not a second payment

**Explanation.** POST is not idempotent (SRC-042). With an idempotency key, the server saves the first result and returns it for retries with the same key, so a lost response does not cause a duplicate payment (SRC-458, one provider example).

**Why the other options are wrong:**
- B: Keys are for POST; GET is already idempotent.
- C: Not a speed feature.
- D: Keys are not encryption.
- E: Errors still need handling.

**Sources:** SRC-042, SRC-458. **Revisit:** m13_learning_notes.md Lesson 5.3.

### 6. IT-10248 · S3.A.5.04 · conceptual · D2 / L2 · FOUNDATION

**Question.** A request passes through an API gateway and four services. Which practice lets the team find every log line for one customer's request?

- A. Use a different log level in each service so that the services stand out
- B. Write all logs as free text paragraphs, which are easier to read by hand
- C. Disable logging in three of the services to reduce the number of lines
- D. Log the customer's full card number in each service so lines can be joined
- E. Pass a correlation ID from the entry point and write it in every log line

**Answer: E** (4-option form: C). Pass a correlation ID from the entry point and write it in every log line

**Explanation.** An interaction identifier links all events for one user interaction (SRC-443); in microservices, logging must correlate calls for one user operation (SRC-449). Card data must be masked, never logged in full (SRC-443).

**Why the other options are wrong:**
- A: Levels show severity, not request identity.
- B: Structured logs are easier to search.
- C: Loses the trail.
- D: Sensitive data must be masked or removed.

**Sources:** SRC-443, SRC-449. **Revisit:** m13_learning_notes.md Lesson 5.4.

### 7. IT-10249 · S3.A.5.05 · conceptual · D2 / L2 · FOUNDATION

**Question.** What does the HTTP directive Cache-Control: no-cache mean?

- A. The response may be reused for a week without checking the server
- B. No cache may store the response anywhere, under any circumstances
- C. The response must be compressed before it is placed in any cache
- D. A cache may store the response but must revalidate it before reuse
- E. Only CDNs may cache the response, while browsers must never store it

**Answer: D** (4-option form: C). A cache may store the response but must revalidate it before reuse

**Explanation.** no-cache does not prevent storing; it prevents reuse without revalidation. no-store forbids storing (SRC-423).

**Why the other options are wrong:**
- A: That is max-age=604800.
- B: That is no-store.
- C: Unrelated to compression.
- E: Not what no-cache says.

**Sources:** SRC-423. **Revisit:** m13_learning_notes.md Lesson 5.5.

### 8. IT-10250 · S3.A.5.06 · conceptual · D2 / L2 · FOUNDATION

**Question.** A readiness endpoint checks the database and a required service. What should it return when the database check fails?

- A. 302 Found, redirecting the caller to another health page
- B. 503 Service Unavailable, so traffic is not sent to this instance
- C. 201 Created, because a new health record has been written
- D. 404 Not Found, because the database could not be located
- E. 200 OK, because the process itself is still able to respond

**Answer: B** (4-option form: D). 503 Service Unavailable, so traffic is not sent to this instance

**Explanation.** A deep readiness check returns 200 when the application can serve requests and 503 when a required check fails; a shallow liveness check does not contact dependencies (SRC-452).

**Why the other options are wrong:**
- A: Not the documented signal.
- C: Nothing was created.
- D: Not the documented signal.
- E: That is the liveness answer, not readiness.

**Sources:** SRC-452. **Revisit:** m13_learning_notes.md Lesson 5.6.

### 9. IT-10251 · S3.A.5.02 · conceptual · D3 / L3 · STANDARD

**Question.** A circuit breaker is in the Open state. What happens to new calls, and what happens when its time-out expires?

- A. Calls fail at once; after the time-out it lets a few trial calls through
- B. Calls pass normally; after the time-out it starts counting new failures
- C. Calls queue until the service recovers; after the time-out they all run
- D. Calls are retried endlessly; after the time-out it shuts the service down
- E. Calls are sent to a random service; after the time-out it alerts users

**Answer: A** (4-option form: B). Calls fail at once; after the time-out it lets a few trial calls through

**Explanation.** Open: requests fail immediately. When the timer expires the breaker goes Half-Open and allows a limited number of trial requests; success closes it, failure reopens it (SRC-445).

**Why the other options are wrong:**
- B: That is the Closed state.
- C: It fails fast rather than queuing.
- D: The breaker stops retries.
- E: Not how the pattern works.

**Sources:** SRC-445. **Revisit:** m13_learning_notes.md Lesson 5.2.

### 10. IT-10252 · S3.A.5.05 · conceptual · D3 / L3 · STANDARD

**Question.** With the cache-aside pattern, what should the application do when a branch's details are updated?

- A. Update only the cache, and let the data store catch up some time later
- B. Leave the cache unchanged, since the entry will expire on its own anyway
- C. Write the change to the data store, then invalidate that cache entry
- D. Invalidate the cache entry first, then write the change to the data store
- E. Clear the entire cache for every key whenever any record is updated

**Answer: C** (4-option form: A). Write the change to the data store, then invalidate that cache entry

**Explanation.** Cache-aside: update the data store before removing the cached item; removing it first opens a window in which a reader reloads the old value (SRC-446).

**Why the other options are wrong:**
- A: The data store is the source of truth.
- B: Serves stale data until expiry.
- D: Risks stale data being cached again.
- E: Wasteful and causes a load spike.

**Sources:** SRC-446. **Revisit:** m13_learning_notes.md Lesson 5.5.

### 11. IT-10253 · S3.A.5.01 · scenario · D4 / L4 · CHALLENGING

**Question.** An IFSC code field is checked by rejecting a list of "dangerous" characters. New attack strings keep getting through. Which approach is more robust?

- A. Strip all vowels from the input before it is used anywhere
- B. Allow-list: accept only input matching the defined IFSC pattern
- C. Validate only in the browser so attackers see the rules early
- D. Extend the deny-list every time a new attack string is reported
- E. Log the bad input and process it anyway to avoid user complaints

**Answer: B** (4-option form: C). Allow-list: accept only input matching the defined IFSC pattern

**Explanation.** OWASP recommends allow-listing: define exactly what is valid (for IFSC, a fixed pattern) and reject everything else; deny-lists miss new variants (SRC-351).

**Why the other options are wrong:**
- A: Meaningless and breaks valid codes.
- C: Client checks can be bypassed.
- D: Always one step behind attackers.
- E: Processing bad input is the risk.

**Sources:** SRC-351. **Revisit:** m13_learning_notes.md Lesson 5.1.

### 12. IT-10254 · S3.A.5.02 · scenario · D4 / L4 · CHALLENGING

**Question.** The credit-bureau API is down for 10 minutes. Each loan request waits 30 seconds and retries three times, threads run out, and the whole loan portal fails. Which combination fixes this best?

- A. Remove the bureau check entirely and approve every loan application at once
- B. Retry immediately in a tight loop, without any delay between the attempts
- C. Short timeouts, a circuit breaker and a "check pending" fallback for loans
- D. Longer timeouts and ten retries, so that each call eventually gets through
- E. Restart the loan portal every minute until the bureau service recovers

**Answer: C** (4-option form: B). Short timeouts, a circuit breaker and a "check pending" fallback for loans

**Explanation.** Retries suit transient faults, not long outages (SRC-447); a circuit breaker fails fast while the dependency is down (SRC-445); graceful degradation keeps the portal working with reduced function.

**Why the other options are wrong:**
- A: Removes a required control.
- B: Hammers a failing service.
- D: Makes thread exhaustion worse.
- E: Does not address the cause.

**Sources:** SRC-447, SRC-445. **Revisit:** m13_learning_notes.md Lesson 5.2.

### 13. IT-10255 · S3.A.5.03 · scenario · D4 / L4 · CHALLENGING

**Question.** A mobile app generates a new idempotency key on every retry of the same transfer. Customers report occasional double debits after network timeouts. What is the fix?

- A. Retry faster, so that the first request has no time to complete at all
- B. Switch the transfer endpoint from POST to GET so it becomes idempotent
- C. Remove idempotency keys and rely on the network not to drop any responses
- D. Generate one key per user action and reuse it on every retry of that action
- E. Use the customer's mobile number as the idempotency key for all transfers

**Answer: D** (4-option form: D). Generate one key per user action and reuse it on every retry of that action

**Explanation.** The server recognises retries only if the same key is sent; a new key per retry looks like a new transfer. One key per intended operation, reused on retries, prevents duplicates; keys should not contain personal data (SRC-458).

**Why the other options are wrong:**
- A: Makes duplicates more likely.
- B: GET must not change state.
- C: Timeouts happen; that is the problem.
- E: Would block every later transfer and exposes personal data.

**Sources:** SRC-458. **Revisit:** m13_learning_notes.md Lesson 5.3.

### 14. IT-10256 · S3.A.5.05 · scenario · D4 / L4 · CHALLENGING

**Question.** A chatbot uses a semantic cache. "FD rate for 1 year?" is cached, and "FD rate for 1 year for senior citizens?" now returns the general rate. What is the best response?

- A. Tighten the similarity threshold and include key parameters in the cache key
- B. Remove the TTL so that cached answers are kept for as long as possible
- C. Turn off the language model and answer every question from the cache only
- D. Lower the threshold further so that more questions hit the existing cache
- E. Cache answers containing customers' personal details to raise the hit rate

**Answer: A** (4-option form: A). Tighten the similarity threshold and include key parameters in the cache key

**Explanation.** Semantic caches can return false positives for similar but different questions (SRC-461). Stricter thresholds, parameter-aware keys and short TTLs for rates reduce wrong hits.

**Why the other options are wrong:**
- B: Rates change; stale answers last longer.
- C: Cannot answer new questions.
- D: Causes more false hits.
- E: Leaks personal data.

**Sources:** SRC-461. **Revisit:** m13_learning_notes.md Lesson 5.5.
