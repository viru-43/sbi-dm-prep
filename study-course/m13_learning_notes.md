# Module M13: Web and Application Architecture, Data Formats and Reliable Services (learning notes)

**Course:** SBI Deputy Manager (Data Scientist) personal study course, Professional Knowledge paper
**Module:** M13. Position 13 of 21 in the canonical order and **sixth** in the recommended study sequence, after M09, M11, M12, M05 and M10 (see `course_structure.md` §5.2)
**Official scope:** Section iii, subsection S3.A: bullets S3.A.1 to S3.A.5 (29 microtopics)
**Version:** m13 v1 (draft), 5 December 2026. Fast-moving facts are dated "as of 2026-12-05".
**Status:** DRAFT_FOR_REVIEW. The academic package v1.1.1 governs content; the study-first policy (`policy/revision_rules_effective.json`) governs how you use it. The official SBI syllabus (SRC-001) is the final authority.

---

## How to use these notes

1. **No prerequisites outside this module.** The package graph gives S3.A.1 no prerequisite, and S3.A.2 to S3.A.5 depend only on earlier units of this module. Where an idea from an earlier module helps (for example JSON Schema from M09), the lesson recaps it.
2. **Study one lesson at a time.** Each lesson is one microtopic and carries its ID, for example `S3.A.3.01`.
3. **Finish the unit.** Each unit (one official bullet) ends with a comparison table, misconceptions, banking applications and a revision summary.
4. **Then practise.** Open `m13_practice_questions.json` and take the set for that unit. Check answers in `m13_answer_key.md` only after you finish the set.
5. **Log every miss** with an error tag (`CONCEPT_GAP`, `CONFUSION_BETWEEN_SIMILAR_TERMS`, `MISREAD_QUESTION`, `CALCULATION_SLIP`, `TIME_PRESSURE_GUESS`, `OVERTHINKING_CHANGED_CORRECT`, `OUT_OF_SYLLABUS_UNKNOWN`).

**References to other modules.** Mentions of M09, M10 and M11 are reminders of what you have already studied. A mention of a later module (for example "REST API design in M17" or "authentication in M16") is a forward pointer for context only; nothing here requires it.

### Label legend

Labels are the same as in M09: `[FACT · SRC-xxx]` (stated in an inspected source), `[EXPLANATION]` (the author's teaching explanation), `[ILLUSTRATIVE]` (invented example), `[DERIVED]` (worked out from sourced facts), `[VERSIONED as of 2026-12-05]` (fast-moving product fact), `[DESIGN]` (a course choice), `[HYPOTHESIS]` (untested inference about the exam), `[FLAG]` (not fully supported; treat with caution). Badges: `EXPLICIT`, `IMPLIED`, `SUPPORTING`; P4 topics beyond the syllabus are in "Optional · Beyond syllabus" boxes with no questions.

**Vendor neutrality.** Web standards are taught from MDN Web Docs, W3C and IETF documents. Architecture patterns are taught from Microsoft's Azure Architecture Center and microservices.io because they describe vendor-neutral patterns clearly; product names (Azure, Redis, Stripe, Anthropic) appear only as named examples of a general idea.

### Exam facts that frame this module

- `[FACT · SRC-001]` Section iii (Application Development, APIs & Integration Basics) has 15 questions and 25 marks. There is no negative marking and no calculator.
- `[FACT · research_findings.md §3]` Web, HTTP and architecture questions appear in the analysed NIELIT and ISRO computer-science papers (pattern evidence only; their answer keys are not used). Every question in this module is original.
- `[DESIGN]` SBI publishes no topic weightage. Nothing here claims how many questions a topic will get.

---

## Module map

| Unit | Official bullet (verbatim, SRC-001) | Lessons (microtopic IDs, in teaching order) | Est. minutes (package) |
|---|---|---|---|
| 1 | S3.A.1 "Client-server architecture and web-application concepts" | .01, .02, .05, .03, .04 | 80 |
| 2 | S3.A.2 "Monolithic, layered and microservices architectures" | .01, .02, .03, .04, .05, (.06 optional) | 66 |
| 3 | S3.A.3 "HTTP/HTTPS, JSON, XML and data-serialization concepts" | .01, .06, .02, .03, .04, .05, .07 | 105 |
| 4 | S3.A.4 "Synchronous, asynchronous and streaming communication" | .01, .02, .04, .03, (.05 optional) | 56 |
| 5 | S3.A.5 "Input validation, error handling, logging, caching and application monitoring" | .01, .02, .03, .04, .05, .06 | 100 |
| | **Total** | **29 microtopics**: 27 core (18 explicit, 8 implied, 1 supporting), 2 optional beyond-syllabus (S3.A.2.06, S3.A.4.05) | **407** |

`[DESIGN]` Why this order. In Unit 1, URL and DNS (`S3.A.1.05`) come right after the web tiers, because every later lesson assumes you know how a browser finds a server. In Unit 3, Content-Type and MIME types (`S3.A.3.06`) follow HTTP directly because they are HTTP headers. In Unit 4, the 202 Accepted pattern (`S3.A.4.04`) follows asynchronous communication, which it applies. IDs are unchanged.

---
## Unit 1. Client-server architecture and web-application concepts (S3.A.1)

**Official bullet (verbatim, SRC-001):** "Client-server architecture and web-application concepts"

### Unit learning objectives

By the end of this unit you can:
- Explain the client-server request-response model and compare thin and thick clients, two-tier and three-tier designs.
- Name the parts of a web application: browser, web server, application server, database tier.
- Break a URL into its parts and describe how DNS finds a server.
- Contrast static and dynamic content, single-page and multi-page apps, client-side and server-side rendering.
- Explain why HTTP servers are stateless and how sessions and cookies add state.

### The big picture

```mermaid
flowchart LR
    B[Browser / app<br/>client] -- DNS lookup --> D[(DNS)]
    B -- HTTPS request --> W[Web server]
    W --> A[Application server<br/>business logic]
    A --> DB[(Database)]
    A -- response --> W -- HTML / JSON --> B
```

---

### Lesson 1.1 · S3.A.1.01 · Client-server architecture: request-response, thin vs thick clients, two-tier vs three-tier · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Describe the request-response cycle.
- Compare thin and thick clients.
- Choose between two-tier and three-tier designs.

**Concept**

`[FACT · SRC-066]` MDN describes web browsers communicating with web servers through a request-response model: the client sends a request, the server returns a response, and a dynamic site's server code can read a database to build the response. `[FACT · SRC-419]` "HTTP is a client-server protocol"; messages sent by the client are called requests and those sent by the server "as an answer are called responses".

`[EXPLANATION]`

| | Thin client | Thick (fat) client |
|---|---|---|
| Where logic runs | Mostly on the server | Much of it on the client device |
| Example `[ILLUSTRATIVE]` | Browser-based internet banking page | Installed branch teller desktop application with local validation and offline queue |
| Updates | Change the server once | Roll out to every device |
| Device needs | Low | Higher |
| Works offline? | Rarely | Can |

| | Two-tier | Three-tier |
|---|---|---|
| Layout | Client ↔ database server | Client ↔ application server ↔ database |
| Business logic | In the client or stored procedures | In the middle (application) tier |
| Security | Clients connect to the database directly | Database hidden behind the application tier |
| Scaling | Limited by database connections from every client | Scale the middle tier separately |

`[FACT · SRC-448]` Microsoft's N-tier guidance describes a traditional three-tier application as "a presentation tier, an optional middle tier, and a database tier", and notes that physical separation of tiers "improves scalability and resiliency but also adds latency from the extra network communication". `[VERSIONED as of 2026-12-05]`

**Worked example (L4)** `[ILLUSTRATIVE]` A branch reporting tool lets 3,000 desktop clients connect straight to the core database (two-tier). Every client holds database credentials, and connection limits are hit at month-end. Moving to three tiers puts an application server in the middle: credentials stay on the server, the database sees a small pool of connections, and business rules change in one place.

---

### Lesson 1.2 · S3.A.1.02 · Web-application concepts: browser, web server, application server, database tier · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Name each component of a web application and its job.

**Concept** `[EXPLANATION]`

| Component | Job | Example `[ILLUSTRATIVE]` |
|---|---|---|
| Browser (user agent) | Sends requests, renders HTML/CSS, runs JavaScript | Chrome showing the net-banking page |
| Web server | Accepts HTTP(S) connections, serves static files, forwards dynamic requests | Nginx, Apache HTTP Server |
| Application server | Runs business logic and builds dynamic responses | A Java, Python or Node.js service computing a loan EMI |
| Database tier | Stores and retrieves persistent data | Oracle, PostgreSQL |

`[FACT · SRC-419]` Between client and server there can be proxies that "act as gateways or caches". `[EXPLANATION]` In practice a load balancer or reverse proxy often sits in front of several web or application servers.

---

### Lesson 1.3 · S3.A.1.05 · URL anatomy and DNS resolution flow · `SUPPORTING` · P3 · max L2

**Learning objectives**
- Identify the parts of a URL.
- Describe what DNS does.

**URL anatomy** `[FACT · SRC-429]` MDN breaks a URL into: the **scheme** (the protocol, such as `https`); the **authority** (the **domain**, which names the server, and an optional **port**, usually omitted for the standard ports 80 for HTTP and 443 for HTTPS); the **path** to the resource; **parameters** after `?` as key=value pairs separated by `&` (commonly called the query string); and the **anchor** after `#` (the fragment), which "is never sent to the server with the request".

`[ILLUSTRATIVE]` `https://netbanking.examplebank.in:8443/accounts/statement?from=2026-04-01&to=2026-04-30#summary`

| Part | Value |
|---|---|
| Scheme | `https` |
| Domain | `netbanking.examplebank.in` |
| Port | `8443` (non-standard, so it must be written) |
| Path | `/accounts/statement` |
| Query parameters | `from=2026-04-01`, `to=2026-04-30` |
| Fragment | `summary` (used by the browser only) |

**DNS** `[FACT · SRC-430]` DNS "is a hierarchical and decentralized naming system"; its most prominent function is translating human-friendly domain names into numeric IP addresses, a **DNS lookup**; a reverse lookup finds the name for an IP address.

`[EXPLANATION]` Resolution flow in outline: the browser checks its cache, then asks a resolver (often the ISP's or a corporate one); if the resolver has no cached answer, it asks a root server, then the top-level-domain server (for `.in`), then the domain's authoritative server, which returns the IP address. Answers are cached for a time set by the record's TTL.

---

### Lesson 1.4 · S3.A.1.03 · Static vs dynamic content; single-page vs multi-page apps; client-side vs server-side rendering · `IMPLIED` · P2 · max L4

**Learning objectives**
- Distinguish static and dynamic content.
- Compare SPAs with multi-page apps, and client-side with server-side rendering.

**Concept**

`[EXPLANATION]` **Static content** is the same file for every user (logo, CSS, a PDF brochure); it can be cached widely. **Dynamic content** is built per request (an account balance).

`[FACT · SRC-427]` MDN defines a single-page application as an app that "loads only a single web document, and then updates the body content of that single document via JavaScript APIs" when different content is shown; the benefit is performance and a more dynamic experience, with trade-offs in SEO, maintaining state, implementing navigation and performance monitoring.

`[FACT · SRC-428]` Server-side rendering (SSR) generates HTML on the server and sends it to the client; it is "opposed to client-side rendering, where the client generates the HTML content using JavaScript". The two can be combined. SSR content is easy for crawlers to read and somewhat usable without JavaScript; client-side rendering can cause a waterfall of requests because data dependencies are discovered after the first render.

| | Multi-page app (MPA) | Single-page app (SPA) |
|---|---|---|
| Navigation | Each click loads a new HTML page | JavaScript swaps content in one page |
| Typical rendering | Server-side | Client-side (often with some SSR) |
| First load | Fast first content | Larger JavaScript download first |
| Later interactions | Full page reloads | Fast, app-like |
| SEO and no-JS | Easy | Needs SSR or pre-rendering |

**Worked example (L4)** `[ILLUSTRATIVE]` A public page listing deposit rates must load fast on low-end phones and be found by search engines: server-side rendered (or static) pages fit. An internal dashboard used all day by staff with many interactive filters fits an SPA.

---

### Lesson 1.5 · S3.A.1.04 · Sessions, cookies, stateful vs stateless servers · `IMPLIED` · P2 · max L4

**Learning objectives**
- Explain why HTTP is stateless and how cookies create sessions.
- Use the Secure, HttpOnly and SameSite attributes correctly.
- Compare stateful and stateless servers for scaling.

**Concept**

`[FACT · SRC-419]` "HTTP is stateless: there is no link between two requests being successively carried out on the same connection", but "HTTP cookies allow the use of stateful sessions".

`[FACT · SRC-422]` A cookie is a small piece of data a server sends to the browser with `Set-Cookie`; the browser sends it back in the `Cookie` header on later requests. Cookies are used for session management, personalisation and tracking. Session cookies (no `Expires` or `Max-Age`) are deleted when the session ends; permanent cookies expire at a date or after a period. `Secure` cookies are sent only over HTTPS; `HttpOnly` cookies "can't be accessed by JavaScript", which helps mitigate cross-site scripting (XSS); `SameSite` (`Strict`, `Lax`, `None`) controls whether cookies go with cross-site requests and gives some protection against cross-site request forgery (CSRF); `SameSite=None` requires `Secure`.

**Stateful vs stateless servers** `[EXPLANATION]`

| | Stateful server | Stateless server |
|---|---|---|
| Session data | Kept in that server's memory | Kept in the client (signed token) or a shared store (database, Redis) |
| Load balancing | Needs "sticky sessions" (same user → same server) | Any server can handle any request |
| Server crash | Users on it lose their session | No session loss |
| Scaling out | Harder | Easy |

**Worked example (L4)** `[ILLUSTRATIVE]` Net banking runs on 6 servers behind a load balancer, with sessions in each server's memory. After a deployment restarts two servers, a third of users are logged out. Moving session data to a shared store makes the servers stateless; any server can serve any request. The session cookie itself should be `Secure; HttpOnly; SameSite=Strict` (or `Lax`).

---

### Unit 1 comparisons

| Pair | Difference |
|---|---|
| Thin vs thick client | Logic on server vs on device |
| Two-tier vs three-tier | Client talks to database vs via an application tier (SRC-448) |
| Web server vs application server | Serves HTTP and static files vs runs business logic |
| Domain vs path | Which server vs which resource on it (SRC-429) |
| Query vs fragment | Sent to server vs never sent (SRC-429) |
| Static vs dynamic content | Same for all vs built per request |
| SPA vs MPA | One page updated by JavaScript vs new page per click (SRC-427) |
| SSR vs CSR | HTML built on server vs in the browser (SRC-428) |
| Session vs permanent cookie | Ends with session vs Expires/Max-Age (SRC-422) |
| Stateful vs stateless server | Session in server memory vs outside it |

### Unit 1 misconceptions checklist

- [ ] The fragment (#part) is sent to the server. (Never.)
- [ ] HTTP remembers the user between requests. (Stateless; cookies add sessions.)
- [ ] HttpOnly stops a cookie being sent over plain HTTP. (That is Secure; HttpOnly blocks JavaScript access.)
- [ ] A three-tier design is always faster. (Extra network hop adds latency; it improves security and scaling.)
- [ ] SPAs are always better. (SEO, first load and state management are trade-offs.)

### Banking applications `[ILLUSTRATIVE]`

- **Net banking:** three tiers, stateless servers with a shared session store, secure session cookies.
- **Public rates page:** static or server-side rendered for speed and search.
- **Branch dashboard:** SPA for interactive filters.
- **DNS:** customers reach the right servers through the bank's domain; a wrong DNS record sends them elsewhere.

### Unit 1 revision summary

- Request-response; thin vs thick; two-tier vs three-tier.
- Browser, web server, application server, database.
- URL = scheme, domain, port, path, query, fragment; DNS maps names to IPs.
- Static vs dynamic; SPA vs MPA; SSR vs CSR.
- HTTP stateless; cookies for sessions; Secure, HttpOnly, SameSite; stateless servers scale.

---

## Unit 2. Monolithic, layered and microservices architectures (S3.A.2)

**Official bullet (verbatim, SRC-001):** "Monolithic, layered and microservices architectures"

### Unit learning objectives

By the end of this unit you can:
- Describe a monolith and its strengths and weaknesses.
- Explain layered (n-tier) architecture and the difference between layers and tiers.
- List the defining traits of microservices.
- Weigh microservices trade-offs: operational complexity, distributed transactions, latency, observability.
- Explain service discovery and the API gateway.

---

### Lesson 2.1 · S3.A.2.01 · Monolithic architecture: characteristics, pros and cons · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Define a monolith and list its pros and cons.

**Concept**

`[FACT · SRC-454]` microservices.io defines the monolithic architecture as structuring "an application as a single deployable/executable component". Benefits: all communication is local, operations can often be ACID transactions, and the application can be scaled by running several instances behind a load balancer. Drawbacks: a large component becomes "difficult to understand and maintain due its size and complexity", the build and test pipeline is slow, parts cannot be scaled or secured separately, and it "uses a single technology stack".

| Pros `[EXPLANATION]` | Cons |
|---|---|
| One codebase, one deployment | Any change redeploys the whole application |
| Local calls: fast, no network failures between parts | One bug or memory leak can bring everything down |
| Simple ACID transactions in one database | Cannot scale one busy feature alone |
| Easy end-to-end testing and debugging early on | One technology stack for everything |

---

### Lesson 2.2 · S3.A.2.02 · Layered (n-tier) architecture: presentation, business logic, data access layers · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Name the standard layers and their responsibilities.
- Distinguish layers (logical) from tiers (physical), and closed from open layering.

**Concept**

`[FACT · SRC-448]` Microsoft's guidance says an N-tier architecture divides an application into "logical layers and physical tiers". Each layer has a specific responsibility; a higher layer can use a lower layer but not the reverse. Tiers "are physically separated and run on separate machines"; several layers can share one tier. In a **closed** layer architecture a layer calls only the next layer down; in an **open** one it may call any layer below.

| Layer | Responsibility | Example `[ILLUSTRATIVE]` |
|---|---|---|
| Presentation | UI, input, display | Loan application form |
| Business logic | Rules and workflows | Eligibility and EMI calculation |
| Data access | Read and write storage | Repository class running SQL |
| (Database) | Persistent storage | Loans table |

`[EXPLANATION]` A layered application can still be a monolith (all layers deployed together). Layering is about organising code; monolith vs microservices is about how it is deployed.

---

### Lesson 2.3 · S3.A.2.03 · Microservices: independent deployability, bounded contexts, database-per-service, inter-service communication · `EXPLICIT` · P1 · max L2

**Learning objectives**
- List the defining characteristics of microservices.

**Concept**

`[FACT · SRC-067]` Fowler and Lewis describe microservices as small services, each running in its own process, independently deployable, and managing their own data. `[FACT · SRC-449]` Microsoft's guide: microservices are "small, independent, and loosely coupled components"; each is a separate codebase; services "can be deployed independently"; they persist their own data; and each should implement a single business capability "within a bounded context", a natural division within a business with an explicit boundary for its domain model. `[VERSIONED as of 2026-12-05]`

`[FACT · SRC-456]` The **database per service** pattern keeps each service's data "private to that service and accessible only via its API", which helps keep services loosely coupled.

**Inter-service communication** `[EXPLANATION]` Synchronous calls (HTTP/REST or gRPC, SRC-074) when an immediate answer is needed; asynchronous messages or events through a broker when it is not (Unit 4).

`[ILLUSTRATIVE]` A digital-lending platform split into services: Customer, KYC, Credit Scoring, Loan Origination, Disbursement, Notifications. Each owns its data; Loan Origination calls Credit Scoring synchronously and publishes a "loan approved" event that Disbursement and Notifications consume.

---

### Lesson 2.4 · S3.A.2.04 · Microservices trade-offs: operational complexity, distributed transactions, network latency, observability · `IMPLIED` · P2 · max L4

**Learning objectives**
- Explain the costs of microservices.
- Explain sagas and compensating transactions.
- Decide when a monolith is the better choice.

**Concept**

`[FACT · SRC-449]` Microsoft lists the challenges: **complexity** ("each service is simpler, but the entire system as a whole is more complex"); **network congestion and latency** (long chains of calls add latency); **data integrity** (each service owns its data, so consistency across services is hard); **management** ("correlated logging across services can be challenging"); and **testing** service dependencies.

`[FACT · SRC-457]` Because each service has its own database, "the application cannot simply use a local ACID transaction" across services; a **saga** is "a reliably coordinated sequence of local transactions", and if a step fails, completed steps "are undone by compensating transactions". In **choreography** each local transaction publishes events that trigger the next; in **orchestration** a central orchestrator tells participants what to do. `[FACT · SRC-456]` The database-per-service pattern makes transactions and queries that span services harder; sagas give eventually consistent transactions.

**Worked example (L4)** `[ILLUSTRATIVE]` Loan disbursement saga: (1) Loan service marks the loan "approved"; (2) Ledger service debits the loan account; (3) Payments service credits the customer account. If step 3 fails, compensating transactions reverse step 2 (credit back the loan account) and step 1 (mark "disbursement failed"). There is no single rollback across services.

**When a monolith fits better** `[EXPLANATION]` A small team, a new product whose boundaries are still unclear, modest scale, or a strong need for simple transactions. Microservices pay off when many teams must release independently and parts have very different scaling needs.

---

### Lesson 2.5 · S3.A.2.05 · Service discovery and API gateway in microservices · `IMPLIED` · P2 · max L2

**Learning objectives**
- Explain why service discovery is needed and the two ways to do it.
- List what an API gateway does.

**Service discovery** `[FACT · SRC-455]` microservices.io notes that in dynamic environments "the number of instances of a service and their locations changes dynamically". In **server-side discovery**, the client calls a router or load balancer at a well-known location, which queries a **service registry** and forwards the request; in **client-side discovery**, the calling service queries the registry itself.

**API gateway** `[FACT · SRC-450]` Microsoft's guidance: an API gateway is a centralised entry point that "acts as a reverse proxy and routes clients requests to the appropriate services"; it can aggregate several calls into one response and handle cross-cutting tasks "such as authentication, SSL termination, mutual TLS, and rate limiting". Without one, clients must track many endpoints, are tightly coupled to the back end, make many round trips, and every public service must repeat authentication and rate limiting. `[VERSIONED as of 2026-12-05]`

| | Service registry / discovery | API gateway |
|---|---|---|
| Who uses it | Services (and routers) inside the system | External clients (apps, browsers, partners) |
| Answers | "Where is an instance of service X now?" | "Which service handles this request, and is the caller allowed?" |

---

> **Optional · Beyond syllabus · S3.A.2.06 · Serverless and event-driven architectures** · P4 · recognition only
>
> This topic is classified ENRICHMENT in the package: beyond the DM syllabus, no DM practice questions, excluded from the readiness score.
>
> `[FACT · SRC-451]` Microsoft describes an event-driven architecture as event producers, event consumers and event channels; producers do not know which consumers are listening, and new consumers can be added without changing producers. It distinguishes publish-subscribe (events sent to each subscriber, not stored durably) from event streaming (events written to an ordered, durable log that clients can replay). `[EXPLANATION]` Serverless means running code as functions that the cloud provider starts on demand (for example when an event arrives), so you manage no servers and pay per execution.

---

### Unit 2 comparisons

| Pair | Difference |
|---|---|
| Monolith vs microservices | One deployable vs many independently deployable services (SRC-454, SRC-449) |
| Layer vs tier | Logical code separation vs physical machine separation (SRC-448) |
| Closed vs open layering | Call only the next layer vs any lower layer (SRC-448) |
| Shared database vs database per service | Easy joins and ACID vs loose coupling, sagas (SRC-456) |
| ACID transaction vs saga | One atomic transaction vs local transactions with compensation (SRC-457) |
| Choreography vs orchestration | Services react to events vs a central coordinator (SRC-457) |
| Server-side vs client-side discovery | Router queries registry vs caller queries registry (SRC-455) |
| API gateway vs service registry | Entry point for clients vs lookup for instances |

### Unit 2 misconceptions checklist

- [ ] Layered means microservices. (A layered app can be one monolith.)
- [ ] Microservices are always better. (They add operational complexity, latency and consistency problems.)
- [ ] Microservices share one big database. (Database per service is the norm.)
- [ ] A saga rolls back like a database transaction. (It runs compensating transactions.)
- [ ] An API gateway replaces service discovery. (Different jobs.)

### Banking applications `[ILLUSTRATIVE]`

- **Core banking** often remains a large monolith; new digital channels are built as microservices around it.
- **Digital lending** as microservices with a disbursement saga.
- **API gateway** in front of mobile-app APIs for authentication and rate limiting.

### Unit 2 revision summary

- Monolith: one deployable; simple, but grows hard to change and scale.
- Layers: presentation, business, data access; layers ≠ tiers.
- Microservices: small, independently deployable, own data, bounded contexts.
- Trade-offs: complexity, latency, sagas, correlated logging.
- Service discovery (registry) and API gateway (entry point, cross-cutting concerns).

---

## Unit 3. HTTP/HTTPS, JSON, XML and data-serialization concepts (S3.A.3)

**Official bullet (verbatim, SRC-001):** "HTTP/HTTPS, JSON, XML and data-serialization concepts"

### Unit learning objectives

By the end of this unit you can:
- Use HTTP methods, headers and status codes correctly, and compare HTTP/1.1, HTTP/2 and HTTP/3.
- Explain Content-Type, Accept and MIME types.
- Explain what TLS adds and outline the handshake.
- Read and validate JSON, and use JSON Schema.
- Distinguish well-formed from valid XML, and use XSD and namespaces.
- Compare JSON, XML, Protocol Buffers and Avro, and Python json vs pickle.
- Explain why deserialising untrusted data is dangerous.

---

### Lesson 3.1 · S3.A.3.01 · HTTP: methods, headers, status codes, statelessness; HTTP/1.1 vs HTTP/2 vs HTTP/3 · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Choose the right method and status code.
- Explain safe and idempotent methods.
- Compare the HTTP versions.

**Messages** `[FACT · SRC-419]` A request carries an HTTP method ("the operation the client wants to perform"), the path, the protocol version and optional headers; a response carries the version, a status code "indicating if the request was successful or not, and why", and headers. HTTP is stateless (Lesson 1.5).

**Methods** `[EXPLANATION]`

| Method | Typical use | Safe? | Idempotent? |
|---|---|---|---|
| GET | Read a resource | Yes | Yes |
| HEAD | Headers only | Yes | Yes |
| POST | Create / submit / trigger | No | No |
| PUT | Replace a resource at a known URL | No | Yes |
| PATCH | Partial update | No | Not guaranteed |
| DELETE | Remove | No | Yes |

`[FACT · SRC-042]` MDN: safe methods, plus PUT and DELETE, are idempotent; POST and PATCH are not guaranteed to be. **Idempotent** means repeating the same request has the same effect on the server as sending it once (the response code may differ, for example a second DELETE may return 404).

**Status codes** `[FACT · SRC-420]` Five classes: 1xx informational, 2xx successful, 3xx redirection, 4xx client error, 5xx server error. Key codes:

| Code | Meaning (MDN wording, abridged) |
|---|---|
| 200 OK | The request succeeded |
| 201 Created | Succeeded, and a new resource was created |
| 202 Accepted | Received but not yet acted upon |
| 204 No Content | No content to send; headers are useful |
| 301 Moved Permanently | URL changed permanently |
| 304 Not Modified | Client can keep using its cached copy |
| 400 Bad Request | Client error such as malformed syntax |
| 401 Unauthorized | Semantically "unauthenticated" |
| 403 Forbidden | Authenticated or not, no access rights |
| 404 Not Found | Resource not found |
| 409 Conflict | Conflicts with the current state of the server |
| 422 Unprocessable Content | Well-formed but semantic errors |
| 429 Too Many Requests | Rate limiting |
| 500 Internal Server Error | Server does not know how to handle the situation |
| 502 Bad Gateway | Gateway got an invalid response upstream |
| 503 Service Unavailable | Server not ready to handle the request |
| 504 Gateway Timeout | Gateway did not get a response in time |

`[FACT · SRC-071]` RFC 6585 defines 429 Too Many Requests and says a `Retry-After` header MAY be included.

**HTTP versions** `[FACT · SRC-421]` HTTP/1.1 reused connections and added pipelining, but clients still suffered head-of-line blocking, so browsers open up to six TCP connections per origin. HTTP/2 is "a binary protocol rather than a text protocol", is multiplexed ("parallel requests can be made over the same connection") and compresses headers. HTTP/3 runs over QUIC, which "runs multiple streams over UDP" and handles packet loss per stream, so a lost packet blocks only its own stream, unlike HTTP/2 over a single TCP connection.

| | HTTP/1.1 | HTTP/2 | HTTP/3 |
|---|---|---|---|
| Format | Text | Binary frames | Binary frames |
| Transport | TCP | TCP | QUIC over UDP |
| Parallel requests per connection | No (pipelining limited) | Yes (multiplexing) | Yes |
| Head-of-line blocking | At HTTP level | At TCP level on loss | Per stream only |

**Worked example (L4)** `[ILLUSTRATIVE]` A payment API receives valid JSON for a transfer, but the amount exceeds the daily limit. 400 is for malformed requests; the request is well-formed but breaks a rule, so 422 (or 409 if it conflicts with current state, such as a closed account) is more precise. A client sending too many requests gets 429 with `Retry-After`.

---

### Lesson 3.2 · S3.A.3.06 · Content-Type, Accept and MIME types; content negotiation · `IMPLIED` · P2 · max L2

**Learning objectives**
- Read MIME types and use Content-Type and Accept correctly.

**Concept**

`[FACT · SRC-425]` A media (MIME) type "indicates the nature and format of a document" and has the form `type/subtype`, for example `application/json`, `text/html`, `application/octet-stream` (unknown binary, offered as a download) and `multipart/form-data` (HTML form submissions with files). Browsers use the MIME type, "not the file extension", so servers must send the correct `Content-Type`.

`[FACT · SRC-424]` In server-driven content negotiation the client sends headers such as `Accept` (MIME types it can process, each with an optional quality factor `q`) and `Accept-Language`; the server picks a representation, or may respond 406 (Not Acceptable) or 415 (Unsupported Media Type). The `Vary` header tells caches which request headers were used.

`[EXPLANATION]` `Content-Type` describes the body that is being **sent** (in a request or a response). `Accept` says what the client wants **back**. Example: a client posts JSON with `Content-Type: application/json` and asks for JSON with `Accept: application/json`.

---

### Lesson 3.3 · S3.A.3.02 · HTTPS: TLS, certificates, encryption in transit; TLS handshake overview · `EXPLICIT` · P1 · max L2

**Learning objectives**
- State what TLS provides.
- Outline the handshake and the role of certificates.

**Concept**

`[FACT · SRC-431]` MDN: TLS secures a connection in three ways: **encryption** (data cannot be read in transit), **integrity** (data cannot be secretly modified in transit) and **authentication** (parties can prove who they are; on the web usually only the server does). A website's digital certificate contains a digitally signed copy of its public key and binds it to the domain name; certificates are issued by certification authorities. HTTP secured with TLS is called **HTTPS**.

`[FACT · SRC-431]` The handshake: client and server agree on the TLS version (1.3 is current and most widely used; 1.2 still used; 1.1 and 1.0 should not be), agree on a cipher suite, optionally authenticate (server authentication is fundamental, client authentication rare), and agree on a secret key used to encrypt all later messages, including headers and bodies.

`[EXPLANATION]` HTTPS protects data **in transit** only. Data stored on the server (at rest) needs separate protection. A valid certificate proves the server controls the domain; it does not prove the site is honest.

---

### Lesson 3.4 · S3.A.3.03 · JSON: syntax, data types, nesting, JSON Schema · `EXPLICIT` · P1 · max L3

**Learning objectives**
- Write and check valid JSON.
- Name JSON's data types.
- Explain what JSON Schema adds.

**Concept**

`[FACT · SRC-068]` RFC 8259 defines four primitive types (string, number, boolean, null) and two structured types (object, array); there is no date type.

`[EXPLANATION]` Syntax rules that trip people up: keys must be strings in **double quotes**; strings use double quotes; no trailing commas; no comments; `true`, `false`, `null` are lower case; dates are written as strings (for example ISO 8601 `"2026-12-05"`).

```json
{
  "account_id": "SB1234567890",
  "balance": 25000.50,
  "is_active": true,
  "nominee": null,
  "tags": ["salary", "zero-balance"],
  "branch": {"ifsc": "SBIN0001234", "city": "Pune"}
}
```

`[FACT · SRC-440]` Python's `json` module maps dict to object, list and tuple to array, str to string, int and float to number, True/False to true/false and None to null. JSON object keys are always strings, so `json.loads(json.dumps({1: 'a'}))` gives `{'1': 'a'}`.

`[FACT · SRC-114]` JSON Schema is a declarative language for describing the structure and constraints of JSON data; validation needs a validator. `[EXPLANATION]` (Recap from M09 Lesson 2.5, structured output.) A schema can require fields, fix types, set ranges and patterns, for example `"amount": {"type": "number", "minimum": 1}`.

**Worked example (L3)** `[ILLUSTRATIVE]` Which is invalid JSON? `{'id': 1}` (single quotes), `{"id": 1,}` (trailing comma), `{"date": 2026-12-05}` (unquoted date is not a number or string). Valid: `{"id": 1, "date": "2026-12-05"}`.

---

### Lesson 3.5 · S3.A.3.04 · XML: elements, attributes, well-formed vs valid, XSD, namespaces; XML vs JSON · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Distinguish well-formed from valid XML.
- Explain XSD and namespaces.
- Choose between XML and JSON.

**Concept**

`[FACT · SRC-434]` XML 1.0 (Fifth Edition): a document is **well-formed** if it meets the grammar and all well-formedness constraints; elements, delimited by start and end tags, must nest properly; there is "exactly one element, called the root". Violations of well-formedness are **fatal errors**. A document is **valid** if it has an associated document type declaration and complies with its constraints.

`[FACT · SRC-436]` XML Schema (XSD) 1.1 "offers facilities for describing the structure and constraining the contents of XML documents"; its purpose is to "define and describe a class of XML documents", with datatypes defined in its Part 2. `[EXPLANATION]` In practice, "valid" is used for conformance to a DTD or an XSD.

`[FACT · SRC-435]` Namespaces qualify element and attribute names "to avoid clashes between names from different markup vocabularies"; a namespace is identified by a URI reference and declared with an attribute named `xmlns` or beginning `xmlns:`.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<pay:Payment xmlns:pay="urn:example:payments" currency="INR">
  <pay:Amount>2500.00</pay:Amount>
  <pay:Beneficiary ifsc="SBIN0001234">R. Sharma</pay:Beneficiary>
</pay:Payment>
```

`[EXPLANATION]` **Element vs attribute:** `<pay:Amount>` is an element; `currency="INR"` is an attribute (a name-value pair inside a start tag). Attributes cannot repeat or nest.

| | JSON | XML |
|---|---|---|
| Structure | Objects, arrays, primitives | Elements, attributes, text |
| Verbosity | Compact | Verbose (end tags) |
| Schema | JSON Schema (optional) | DTD / XSD, mature tooling |
| Namespaces | None built in | Yes |
| Comments | No | Yes |
| Typical use | Web and mobile APIs | Document formats, older enterprise integration (e.g. SOAP web services) |

**Worked example (L4)** `[ILLUSTRATIVE]` `<Txn><Amt>100</Txn></Amt>` is not well-formed (tags overlap): a parser must stop. `<Txn><Amt>abc</Amt></Txn>` is well-formed, but if the XSD types `Amt` as a decimal, it is not valid.

---

### Lesson 3.6 · S3.A.3.05 · Data serialization: concept; JSON, XML, Protocol Buffers, Avro; Python json vs pickle · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Define serialisation.
- Compare text and binary formats.
- Choose between json and pickle in Python.

**Concept**

`[FACT · SRC-442]` "Serialization is the process of turning some object into a data format that can be restored later"; deserialisation rebuilds an object from that data.

`[FACT · SRC-437]` Protocol Buffers are "a language-neutral, platform-neutral extensible mechanism for serializing structured data", like JSON "except it's smaller and faster", with schemas in `.proto` files from which code is generated; messages are not self-describing, so you cannot fully interpret one without its `.proto` file. `[FACT · SRC-074]` gRPC uses Protocol Buffers by default.

`[FACT · SRC-438]` Apache Avro is "a data serialization system" with schemas defined in JSON and "a compact, fast, binary data format"; in files the schema is stored with the data, and code generation is not required.

| Format | Text or binary | Schema | Human-readable | Typical use |
|---|---|---|---|---|
| JSON | Text | Optional (JSON Schema) | Yes | Web APIs |
| XML | Text | DTD/XSD | Yes | Documents, legacy integration |
| Protocol Buffers | Binary | Required (.proto) | No | gRPC, internal services |
| Avro | Binary | Required (JSON-defined, stored with files) | No | Data pipelines (e.g. Kafka) |
| Python pickle | Binary | None (Python objects) | No | Python-only caching |

`[FACT · SRC-439]` Python's documentation compares pickle and JSON: JSON is text and human-readable, interoperable outside Python, and by default represents only a subset of built-in types; pickle is binary, Python-specific and can represent a very large number of Python types. "Unlike pickle, deserializing untrusted JSON does not in itself create an arbitrary code execution vulnerability."

**Worked example (L4)** `[ILLUSTRATIVE]` A Python model service must send predictions to a Java loan system and a JavaScript dashboard. Use JSON (interoperable, readable). A high-volume internal stream between services that share a schema can use Protocol Buffers or Avro for size and speed. Pickle suits neither: it is Python-only and unsafe with untrusted input.

---

### Lesson 3.7 · S3.A.3.07 · Insecure deserialization risk · `IMPLIED` · P2 · max L2

**Learning objectives**
- Explain why deserialising untrusted data is dangerous and how to avoid it.

**Concept**

`[FACT · SRC-439]` Python's documentation warns that "the pickle module is not secure", that malicious pickle data can "execute arbitrary code during unpickling", and that you should never unpickle data from an untrusted or tampered source; it suggests signing data with `hmac` and using safer formats such as json for untrusted data.

`[FACT · SRC-442]` The OWASP Deserialization Cheat Sheet notes that native serialisation features can be repurposed maliciously on untrusted data, enabling denial-of-service, access-control or remote-code-execution attacks. Mitigations: avoid native (de)serialisation formats, prefer pure data formats such as JSON or XML, stop accepting serialised objects from untrusted sources, sign serialised data and reject unsigned messages, and allow-list the classes that may be deserialised.

`[ILLUSTRATIVE]` A data-science API accepts an uploaded `.pkl` "model file" from users and loads it with `pickle.load`. An attacker uploads a crafted pickle that runs a shell command on the server when loaded. Fix: never load pickles from users; accept data as JSON and validate it, or load only signed artefacts from your own registry.

---

### Unit 3 comparisons

| Pair | Difference |
|---|---|
| Safe vs idempotent | No change to server state vs same effect if repeated (SRC-042) |
| PUT vs POST | Replace at known URL, idempotent vs create/trigger, not idempotent |
| 401 vs 403 | Not authenticated vs authenticated but not allowed (SRC-420) |
| 400 vs 422 | Malformed vs well-formed but semantically invalid (SRC-420) |
| 502 vs 504 | Invalid upstream response vs no upstream response in time (SRC-420) |
| HTTP/2 vs HTTP/3 | Multiplexed over TCP vs over QUIC/UDP (SRC-421) |
| Content-Type vs Accept | Format of the body sent vs format wanted back (SRC-424, SRC-425) |
| Well-formed vs valid XML | Syntax rules vs also conforms to DTD/XSD (SRC-434) |
| Element vs attribute | Nested content vs name-value in a tag |
| Protobuf vs Avro | Generated code from .proto vs JSON schema stored with data (SRC-437, SRC-438) |
| json vs pickle | Text, interoperable, safe to parse vs binary, Python-only, unsafe on untrusted data (SRC-439) |

### Unit 3 misconceptions checklist

- [ ] POST is idempotent. (Not guaranteed; PUT and DELETE are.)
- [ ] 401 means "not allowed". (It means unauthenticated; 403 is not allowed.)
- [ ] HTTP/2 runs over UDP. (HTTP/3 does, via QUIC.)
- [ ] HTTPS also encrypts data stored on the server. (In transit only.)
- [ ] JSON allows single quotes, comments and trailing commas. (None of these.)
- [ ] JSON has a date type. (No; use strings.)
- [ ] Well-formed XML is always valid. (Valid also needs a schema.)
- [ ] Unpickling only reads data. (It can run code.)

### Banking applications `[ILLUSTRATIVE]`

- **Payment APIs:** correct status codes (201 for created payment, 422 for limit breach, 429 for rate limits).
- **Legacy partner messages** in XML validated against XSD; mobile APIs in JSON validated against JSON Schema.
- **Internal event streams** in Avro or Protobuf.
- **Model files:** never unpickle anything uploaded from outside.

### Unit 3 revision summary

- Methods, safe/idempotent, status classes and key codes; HTTP/1.1 vs 2 vs 3.
- MIME types, Content-Type vs Accept, 406/415.
- TLS: encryption, integrity, authentication; certificates; handshake; in transit only.
- JSON types and syntax; JSON Schema.
- XML well-formed vs valid; XSD; namespaces; XML vs JSON.
- Serialisation: JSON, XML, Protobuf, Avro, pickle; insecure deserialisation.

---

## Unit 4. Synchronous, asynchronous and streaming communication (S3.A.4)

**Official bullet (verbatim, SRC-001):** "Synchronous, asynchronous and streaming communication"

### Unit learning objectives

By the end of this unit you can:
- Explain blocking request-response and its costs.
- Compare callbacks, async/await, message queues, webhooks and polling.
- Apply the 202 Accepted plus status-endpoint pattern for long-running jobs.
- Compare Server-Sent Events, WebSockets and gRPC streaming, and explain LLM token streaming.

---

### Lesson 4.1 · S3.A.4.01 · Synchronous communication: blocking request-response · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Define synchronous communication and its limits.

**Concept**

`[EXPLANATION]` In synchronous communication the caller sends a request and **waits** (blocks) until the response arrives or a timeout fires. It is simple and gives an immediate answer, but the caller is tied up, and a slow or failed dependency makes the caller slow or fail too.

`[FACT · SRC-433]` MDN's example: while a long-running synchronous function runs in single-threaded JavaScript, "our program is completely unresponsive", because the single thread can only do one thing at a time.

`[ILLUSTRATIVE]` A balance enquiry from the mobile app to the core system is synchronous: the customer needs the answer now, and the call takes milliseconds. Generating a 5-year statement PDF synchronously would leave the app waiting for a minute and risk a timeout (see Lesson 4.3).

---

### Lesson 4.2 · S3.A.4.02 · Asynchronous communication: callbacks, async/await, message queues, webhooks vs polling · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Explain callbacks and async/await.
- Explain when a message queue helps.
- Choose between webhooks and polling.

**In-process asynchrony**

`[FACT · SRC-433]` MDN: asynchronous programming "enables your program to start a potentially long-running task and still be able to be responsive to other events while that task runs". A **callback** is a function passed into another function to be called at the right time; nesting callbacks inside callbacks produces "callback hell". Most modern JavaScript APIs use Promises instead. `[FACT · SRC-244]` Python's `asyncio` library writes concurrent code using the `async`/`await` syntax and suits I/O-bound network code. `[EXPLANATION]` `await` pauses only that task until the result is ready; other tasks keep running.

**Message queues**

`[FACT · SRC-453]` Microsoft's queue-based load levelling pattern uses "a queue that acts as a buffer between a task and the service that it invokes", smoothing heavy loads; the queue decouples tasks from the service so the service handles messages "at its own pace". It may not suit cases where "the caller requires a low-latency, synchronous response."

**Webhooks vs polling** `[EXPLANATION]`

| | Polling | Webhook (callback over HTTP) |
|---|---|---|
| How | Client asks "is it done?" repeatedly | Server calls the client's URL when done |
| Client needs | Nothing special | A reachable, secured HTTPS endpoint |
| Waste | Many empty requests | One call per event |
| Latency of result | Up to one polling interval | Near immediate |
| Failure handling | Simple | Server must retry; client must verify sender and handle duplicates |

`[FACT · SRC-444]` Microsoft notes that polling "works well for client-side code when callback endpoints are unavailable or when long-running connections add too much complexity". `[VERSIONED as of 2026-12-05]`

**Worked example (L4)** `[ILLUSTRATIVE]` A partner payment aggregator must learn when each payment settles; settlement takes seconds to hours. The partner has a secure server. A webhook (the bank calls the partner's endpoint on settlement, signed, with retries) avoids millions of polling calls; polling with `Retry-After` stays as a fallback for partners without endpoints.

---

### Lesson 4.3 · S3.A.4.04 · Long-running jobs: 202 Accepted + status endpoint pattern · `IMPLIED` · P2 · max L2

**Learning objectives**
- Describe the asynchronous request-reply pattern.

**Concept**

`[FACT · SRC-426]` 202 Accepted "indicates that a request has been accepted for processing, but processing has not been completed or may not have started"; it is non-committal, because "there is no way to later send an asynchronous HTTP response to indicate the outcome". MDN's example returns a task ID and a status (monitor) URL.

`[FACT · SRC-444]` Microsoft's asynchronous request-reply pattern: the API returns 202 quickly, with a `Location` header pointing to a status endpoint and a `Retry-After` estimate; the client polls the status endpoint, which returns 200 with the current state while work is in progress; on completion it returns the result or redirects with **303 See Other** (not 302, which some clients replay with the original method, risking duplicate POSTs). `[VERSIONED as of 2026-12-05]`

```text
POST /statements            → 202 Accepted
                              Location: /statements/jobs/77
                              Retry-After: 10
GET  /statements/jobs/77    → 200 {"status": "running"}
GET  /statements/jobs/77    → 303 See Other, Location: /statements/77.pdf
```

---

### Lesson 4.4 · S3.A.4.03 · Streaming communication: Server-Sent Events, WebSockets, gRPC streaming, LLM token streaming · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Compare SSE, WebSockets and gRPC streaming.
- Explain how LLM responses are streamed.

**Concept**

`[FACT · SRC-069]` Server-Sent Events let a server push events to the browser through the `EventSource` interface over the `text/event-stream` content type. `[FACT · SRC-432]` The WebSocket API opens "a two-way interactive communication session" between browser and server, so messages flow both ways "without having to poll the server for a reply". `[FACT · SRC-074]` gRPC uses `.proto` service definitions with Protocol Buffers by default. `[FACT · SRC-465]` It defines four kinds of method: unary (one request, one response, "just like a normal function call"), server streaming (one request, a stream of responses), client streaming (a stream of requests, one response) and bidirectional streaming ("both sides send a sequence of messages").

| | SSE | WebSocket | gRPC streaming |
|---|---|---|---|
| Direction | Server → client only | Both ways | Client, server or both |
| Mechanism | Plain HTTP response that stays open | Persistent two-way connection | gRPC calls with Protocol Buffer messages |
| Typical use | Live feeds, notifications, LLM tokens | Chat, trading screens, collaboration | Service-to-service streams |

**LLM token streaming** `[FACT · SRC-464]` As one provider example, Anthropic's Messages API streams a response incrementally using server-sent events when `"stream": true` is set; events such as `message_start`, `content_block_delta` (text pieces) and `message_stop` arrive in order, and the documentation notes streaming helps with large outputs to avoid HTTP timeouts. `[VERSIONED as of 2026-12-05]` `[EXPLANATION]` The user sees text appear as it is generated, which reduces perceived waiting even though the total generation time is the same.

---

> **Optional · Beyond syllabus · S3.A.4.05 · Backpressure and flow control** · P4 · recognition only
>
> This topic is classified ENRICHMENT in the package: beyond the DM syllabus, no DM practice questions, excluded from the readiness score.
>
> `[FACT · SRC-463]` The Node.js guide describes backpressure as "a buildup of data behind a buffer during data transfer" when the receiving end is slower; mechanisms that keep data flowing smoothly are called flow control (Unix pipes and TCP sockets are examples). Without it, buffers can grow until memory runs out. `[EXPLANATION]` In streaming systems the consumer signals "slow down" and the producer pauses.

---

### Unit 4 comparisons

| Pair | Difference |
|---|---|
| Synchronous vs asynchronous | Caller waits vs caller continues and gets the result later |
| Callback vs async/await | Function passed in vs code that reads sequentially (SRC-433, SRC-244) |
| Queue vs direct call | Buffered, decoupled vs immediate, coupled (SRC-453) |
| Polling vs webhook | Client keeps asking vs server calls back |
| 202 vs 200 | Accepted, not done vs done (SRC-426) |
| 303 vs 302 after a job | Forces GET vs may replay the original method (SRC-444) |
| SSE vs WebSocket | One-way server push vs two-way (SRC-069, SRC-432) |

### Unit 4 misconceptions checklist

- [ ] 202 means the job succeeded. (Accepted only; the outcome is unknown.)
- [ ] Asynchronous means faster for the user. (It frees the caller; total work may take as long.)
- [ ] Webhooks need no security. (Verify the sender, use HTTPS, handle duplicates.)
- [ ] SSE is two-way. (Server to client only.)
- [ ] Streaming makes the model generate faster. (It shows tokens sooner.)

### Banking applications `[ILLUSTRATIVE]`

- **Balance enquiry:** synchronous.
- **Statement generation, bulk payment files:** 202 + status endpoint, or a queue.
- **Partner settlement notices:** webhooks with signatures and retries.
- **GenAI assistant:** token streaming over SSE.

### Unit 4 revision summary

- Sync: blocking, simple, couples failures.
- Async: callbacks, async/await, queues (load levelling), webhooks vs polling.
- Long-running: 202 + Location + Retry-After; poll; 303 to result.
- Streaming: SSE (one-way), WebSocket (two-way), gRPC streams; LLM tokens over SSE.

---

## Unit 5. Input validation, error handling, logging, caching and application monitoring (S3.A.5)

**Official bullet (verbatim, SRC-001):** "Input validation, error handling, logging, caching and application monitoring"

### Unit learning objectives

By the end of this unit you can:
- Validate input on the server with allow-lists and schemas.
- Design error responses, retries with exponential backoff and jitter, timeouts, circuit breakers and graceful degradation.
- Use idempotency keys to make retries safe.
- Write useful, safe logs: levels, structure, correlation IDs, masking.
- Choose a caching layer and strategy, including TTL, invalidation and LLM semantic caching.
- Define metrics, health checks, alerting, SLIs and SLOs.

---

### Lesson 5.1 · S3.A.5.01 · Input validation: client vs server side, allow-listing, schema validation · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Explain why server-side validation is mandatory.
- Prefer allow-lists to deny-lists.
- Use schema validation.

**Concept**

`[FACT · SRC-351]` The OWASP Input Validation Cheat Sheet separates syntactic validation (correct format) from semantic validation (correct value in business context), recommends allow-listing, and says validation must happen on the server even when the browser also checks, because client-side checks can be bypassed. It notes that validation alone does not stop injection; parameterised queries and output encoding are still needed.

| | Client-side validation | Server-side validation |
|---|---|---|
| Purpose | Fast feedback for honest users | Security and data integrity |
| Can be bypassed? | Yes (edit the request, call the API directly) | No (if done correctly) |
| Required? | Optional, for usability | Always |

| Allow-list (positive) | Deny-list (negative) |
|---|---|
| Accept only what matches a defined pattern, e.g. IFSC = 4 letters + `0` + 6 alphanumerics | Reject known bad characters or words |
| New attack strings fail by default | New attack strings slip through |

`[FACT · SRC-114]` JSON Schema describes and constrains JSON data; `[EXPLANATION]` validating every request body against a schema enforces types, required fields, ranges and formats in one place.

**Worked example (L4)** `[ILLUSTRATIVE]` A transfer form checks in JavaScript that the amount is positive. An attacker sends `{"amount": -5000}` directly to the API, which trusts the client and credits their account. Fix: server-side schema validation (`"minimum": 1`) plus a semantic check against the daily limit.

---

### Lesson 5.2 · S3.A.5.02 · Error handling: meaningful error responses, retries with exponential backoff and jitter, timeouts, circuit breaker, graceful degradation · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Design a meaningful error response.
- Retry only transient faults, with backoff and jitter.
- Explain timeouts, circuit breakers and graceful degradation.

**Meaningful error responses** `[EXPLANATION]` Use the right status code (Lesson 3.1), a machine-readable error code, a human-readable message, the field at fault, and a correlation ID; never leak stack traces or internal details to clients.

```json
{"error": "LIMIT_EXCEEDED", "message": "Daily transfer limit exceeded", "field": "amount", "correlation_id": "c-8f2a19"}
```

**Retries** `[FACT · SRC-447]` Microsoft's retry pattern targets transient faults ("momentary loss of network connectivity", temporary unavailability, timeouts when a service is busy). Strategies: cancel if the fault is not transient, retry immediately for rare faults, or retry after a delay that can grow "incrementally or exponentially". Do not retry long-lasting faults or business-logic errors. If an operation is not idempotent, a retry can execute it twice, for example "charging a customer's credit card". `[FACT · SRC-070]` AWS's analysis shows that adding **jitter** (randomness) to backoff delays spreads retries out, so many clients do not retry at the same moment.

`[DERIVED]` Exponential backoff with base 1 s and factor 2: waits of 1, 2, 4, 8 s before retries 1 to 4. With "full jitter", each wait is a random value between 0 and that cap.

**Timeouts** `[EXPLANATION]` Every outbound call needs a timeout; without one, a hung dependency holds threads until the caller itself fails.

**Circuit breaker** `[FACT · SRC-445]` Temporarily blocks calls to a failing service after failures reach a threshold, "instead of repeatedly retrying an operation that's likely to fail". **Closed**: calls pass and failures are counted; past the threshold it opens. **Open**: calls fail immediately; after a time-out it goes half-open. **Half-Open**: a limited number of trial calls pass; success closes it, failure reopens it. Retry expects eventual success; a circuit breaker prevents calls likely to fail. `[VERSIONED as of 2026-12-05]`

**Graceful degradation** `[EXPLANATION]` Keep the core working with reduced features when a dependency fails: show the last cached balance with a timestamp, hide the recommendations widget, queue a non-urgent request.

**Worked example (L4)** `[ILLUSTRATIVE]` The credit-bureau API times out for 10 minutes. Without a circuit breaker, every loan request waits 30 s and retries 3 times, exhausting threads and taking the whole loan portal down. With a breaker, calls fail fast while open, the portal shows "bureau check pending" and queues applications (graceful degradation), and half-open probes detect recovery.

---

### Lesson 5.3 · S3.A.5.03 · Idempotency and idempotency keys (e.g., payment retries) · `IMPLIED` · P2 · max L4

**Learning objectives**
- Explain why non-idempotent operations need idempotency keys.
- Describe how a server uses a key.

**Concept**

`[FACT · SRC-042]` POST is not guaranteed idempotent. `[FACT · SRC-447]` A service can process a request successfully but fail to send the response; a retry then performs the action again.

`[FACT · SRC-458]` As one payment-provider example, Stripe's API "supports idempotency for safely retrying requests without accidentally performing the same operation twice". The client generates a unique key (Stripe suggests V4 UUIDs) and sends it in an `Idempotency-Key` header; the server saves the status code and body of the first request with that key and returns the saved response to retries with the same key, even a 500 error; it compares parameters and errors if a reused key comes with different parameters; keys can be removed after at least 24 hours; idempotency keys are for POST, since GET and DELETE are idempotent by definition; keys should not contain sensitive data. `[VERSIONED as of 2026-12-05]`

```mermaid
sequenceDiagram
    participant App
    participant API
    App->>API: POST /transfers (Idempotency-Key: k1, ₹5,000)
    API-->>App: (response lost: network timeout)
    App->>API: POST /transfers (Idempotency-Key: k1, ₹5,000)
    API-->>App: 201 Created (saved result for k1, no second transfer)
```

**Worked example (L4)** `[ILLUSTRATIVE]` A UPI-style transfer times out on the customer's phone and the app retries. Without a key, the server cannot tell a retry from a new transfer, and the customer pays twice. With a key generated once per user action and reused on retries, the second request returns the first result. A **new** key must be generated for a genuinely new transfer.

---

### Lesson 5.4 · S3.A.5.04 · Logging: log levels, structured logs, correlation IDs, masking PII in logs · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Use log levels correctly.
- Write structured logs with correlation IDs.
- Keep sensitive data out of logs.

**Concept**

`[FACT · SRC-441]` Python's standard levels: DEBUG (10, detailed diagnostic information), INFO (20, things working as expected), WARNING (30, something unexpected or a problem soon, but the software still works), ERROR (40, the software could not perform some function), CRITICAL (50, the program itself may be unable to continue). The root logger starts at WARNING.

`[EXPLANATION]` **Structured logs** are machine-parseable records (usually JSON) with fixed fields, so they can be searched and aggregated:

```json
{"ts": "2026-12-05T10:15:02Z", "level": "ERROR", "service": "payments", "correlation_id": "c-8f2a19", "event": "transfer_failed", "account": "XXXXXX7890", "reason": "LIMIT_EXCEEDED"}
```

`[FACT · SRC-443]` The OWASP Logging Cheat Sheet says logs should record "when, where, who and what" for each event, including an interaction identifier that links all events for a single user interaction; and session IDs, access tokens, passwords, "bank account or payment card holder data" and sensitive personal data should be "removed, masked, sanitized, hashed, or encrypted". `[FACT · SRC-449]` In microservices, logging "must correlate multiple service calls for a single user operation".

`[EXPLANATION]` A **correlation ID** is created at the entry point (for example the API gateway), passed in a header to every downstream service and written in every log line, so one customer's request can be traced across services.

---

### Lesson 5.5 · S3.A.5.05 · Caching: browser/CDN/application caches, cache-aside, TTL, invalidation, Redis; LLM response and semantic caching · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Place caches at the right layer.
- Apply cache-aside, TTL and invalidation.
- Explain exact and semantic caching of LLM responses and their risks.

**Cache layers**

`[FACT · SRC-423]` MDN: a **private** cache (typically the browser) is tied to one client and can store personalised responses; a **shared** cache (proxy caches, CDNs, reverse proxies) sits between client and server and stores responses shared among users. `Cache-Control: max-age=604800` keeps a response fresh for a week; `no-cache` allows storing but requires revalidation before reuse; `no-store` forbids storing. Revalidation uses `ETag` and `If-None-Match`; the server answers `304 Not Modified` if unchanged. **Cache busting** changes the URL (for example `bundle.v123.js`) when content changes.

**Application cache: cache-aside** `[FACT · SRC-446]` Microsoft's cache-aside pattern: (1) try the cache; (2) on a miss, read from the data store; (3) add the item to the cache and return it. On update, write the data store **then** invalidate the cache entry (invalidating first can let a reader reload stale data). Expiry should match access patterns: too short causes constant reloads, too long serves stale data. The pattern "doesn't guarantee consistency between the data store and the cache". `[VERSIONED as of 2026-12-05]`

**Redis** `[FACT · SRC-459]` Redis "can be used as a database, cache, streaming engine, message broker, and more". `[FACT · SRC-460]` Its `EXPIRE` command sets a timeout on a key, after which "the key will automatically be deleted". `[VERSIONED as of 2026-12-05]`

**LLM caching** `[EXPLANATION]` An **exact** response cache returns a stored answer when the same prompt (and settings) repeats. A **semantic** cache embeds the prompt and returns a stored answer when a new prompt is similar enough. `[FACT · SRC-461]` GPTCache, an open-source semantic cache for LLM responses, converts queries to embeddings, uses a vector store for similarity search and a similarity evaluator to decide on a hit; its benefits are lower cost and faster responses, and its README warns of "false positives during cache hits and false negatives during cache misses". `[VERSIONED as of 2026-12-05]`

`[EXPLANATION]` Risks of semantic caching in banking: "What is the FD rate for 1 year?" and "What is the FD rate for 1 year for senior citizens?" are similar in embedding space but need different answers. Use a strict similarity threshold, include key parameters in the cache key, keep TTLs short for rates, and never cache answers that contain one customer's personal data for others.

| Layer | Example `[ILLUSTRATIVE]` | Good for |
|---|---|---|
| Browser (private) | Logo, CSS, the user's own static settings | Repeat visits |
| CDN (shared) | Public rates page, product images | Many users, static |
| Application (Redis) | Branch list, exchange rates for 60 s | Hot data from slow stores |
| LLM response / semantic | FAQ answers | Repeated similar questions |

---

### Lesson 5.6 · S3.A.5.06 · Application monitoring: metrics, health checks, APM, alerting, SLIs/SLOs · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Define SLI, SLO and SLA.
- Explain health checks, APM and good alerting.

**Concept**

`[FACT · SRC-462]` Google's SRE book: an **SLI** is "a carefully defined quantitative measure of some aspect of the level of service" (for example latency, error rate, availability); an **SLO** is "a target value or range of values for a service level that is measured by an SLI"; an **SLA** is a contract with users that includes consequences, often financial, if SLOs are missed.

`[FACT · SRC-344]` The same book's monitoring chapter names four golden signals (latency, traffic, errors, saturation) and says every page (alert to a human) should be actionable.

`[FACT · SRC-452]` Microsoft's health endpoint monitoring pattern exposes endpoints that external tools call at regular intervals: a **liveness** check (shallow, does not contact dependencies) and a **readiness** check (deep: checks required dependencies, returns 200 when the application can serve requests or 503 when a required check fails, with a timeout on each dependency check). `[VERSIONED as of 2026-12-05]`

`[EXPLANATION]` **APM** (application performance monitoring) tools trace requests through services, showing where time is spent (for example 80% in one SQL query). **Metrics** are numbers over time (requests per second, p95 latency, error rate); **logs** are event records (Lesson 5.4); **traces** follow one request across services.

`[DERIVED]` If the SLO is 99.9% of requests succeeding over 30 days and there are 10 million requests, the allowed failures (error budget) are 0.1% × 10,000,000 = 10,000.

---

### Unit 5 comparisons

| Pair | Difference |
|---|---|
| Client vs server validation | Usability vs security; only server is required (SRC-351) |
| Allow-list vs deny-list | Accept known good vs reject known bad |
| Retry vs circuit breaker | Expect success vs stop calling a failing service (SRC-445, SRC-447) |
| Backoff vs jitter | Growing delay vs randomness in the delay (SRC-070) |
| Idempotent method vs idempotency key | Property of the method vs mechanism making POST safe to retry (SRC-458) |
| INFO vs WARNING vs ERROR | Normal vs unexpected but working vs function failed (SRC-441) |
| Private vs shared cache | One user vs many users (SRC-423) |
| no-cache vs no-store | Store but revalidate vs never store (SRC-423) |
| Exact vs semantic LLM cache | Same prompt vs similar prompt, risk of false hits (SRC-461) |
| SLI vs SLO vs SLA | Measure vs target vs contract with consequences (SRC-462) |
| Liveness vs readiness | Process responds vs can serve requests (SRC-452) |

### Unit 5 misconceptions checklist

- [ ] Client-side validation is enough. (Always validate on the server.)
- [ ] Retry every error. (Only transient faults; never blindly retry non-idempotent calls.)
- [ ] A circuit breaker retries for you. (It blocks calls while open.)
- [ ] Idempotency keys belong on GET. (GET is already idempotent; use them on POST.)
- [ ] Log full card numbers for debugging. (Mask or remove.)
- [ ] no-cache means "do not store". (That is no-store.)
- [ ] A semantic cache is always safe. (Similar questions can need different answers.)
- [ ] An SLO is a legal contract. (That is an SLA.)

### Banking applications `[ILLUSTRATIVE]`

- **Transfers:** server-side schema validation, idempotency keys, 422 for limit breaches.
- **Credit bureau or core banking calls:** timeouts, retries with backoff and jitter, circuit breaker, graceful degradation.
- **Logs:** JSON with correlation IDs; account numbers masked.
- **Caching:** CDN for public pages; Redis for branch lists; short-TTL semantic cache for FAQ chatbot answers only.
- **Monitoring:** SLO such as 99.9% successful transfers; readiness checks behind the load balancer.

### Unit 5 revision summary

- Validate on the server; allow-lists; schemas.
- Errors: meaningful responses; retry transient faults with backoff + jitter; timeouts; circuit breaker; graceful degradation.
- Idempotency keys make POST retries safe.
- Logs: levels, structured, correlation IDs, mask sensitive data.
- Caching: browser, CDN, application; cache-aside; TTL and invalidation; LLM exact and semantic caching.
- Monitoring: metrics, health checks, APM, actionable alerts, SLI/SLO/SLA.

---

## Module M13 final revision sheet (one page)

| Topic | Remember |
|---|---|
| Client-server | Request-response; thin vs thick; 2-tier vs 3-tier |
| URL / DNS | Scheme, domain, port, path, query, fragment (never sent); DNS name → IP |
| Rendering | Static vs dynamic; SPA vs MPA; SSR vs CSR |
| State | HTTP stateless; cookies; Secure, HttpOnly, SameSite; stateless servers scale |
| Architecture | Monolith; layers ≠ tiers; microservices own data; sagas; discovery; API gateway |
| HTTP | Safe/idempotent methods; 2xx/3xx/4xx/5xx; 401 vs 403; 400 vs 422; HTTP/2 multiplexing; HTTP/3 QUIC |
| Headers | Content-Type (body sent) vs Accept (wanted); MIME type/subtype |
| TLS | Encryption, integrity, authentication; certificates; in transit only |
| JSON / XML | JSON types, double quotes, no comments; XML well-formed vs valid; XSD; namespaces |
| Serialisation | JSON, XML, Protobuf (.proto), Avro (schema with data); pickle unsafe on untrusted data |
| Communication | Sync vs async; queues; webhooks vs polling; 202 + Location + Retry-After; SSE vs WebSocket vs gRPC streams |
| Resilience | Server validation; backoff + jitter; timeouts; circuit breaker states; idempotency keys |
| Logging | Levels; JSON logs; correlation IDs; mask PII |
| Caching | Private vs shared; max-age, no-cache, no-store, ETag/304; cache-aside; TTL; semantic cache risks |
| Monitoring | Golden signals; liveness vs readiness; SLI/SLO/SLA; error budget |

---

## Sources cited in this module

All IDs resolve in the source register (`academic-handoff/source_register.csv`). Existing sources reused: SRC-001, SRC-042, SRC-066, SRC-067, SRC-068, SRC-069, SRC-070, SRC-071, SRC-074, SRC-114, SRC-244, SRC-344, SRC-351. New sources added for this module: SRC-419 to SRC-465 (see `m13_content_manifest.json` → `sources` for what each supports and how it was accessed).

*End of module M13 notes.*
