# Module M17: APIs and Enterprise Integration (learning notes)

**Course:** SBI Deputy Manager (Data Scientist) personal study course, Professional Knowledge paper
**Module:** M17. Position 17 of 21 in the canonical order and in the recommended study sequence (Phase 2, straight after M16). It comes **after** M16 because API authentication (S3.B.2.04) builds on OAuth 2.0 and tokens (see `course_structure.md` §3).
**Official scope:** Section iii "Application Development, APIs & Integration Basics", subsection S3.B "API and Integration Fundamentals": bullets S3.B.1, S3.B.2, S3.B.3, S3.B.4, S3.B.5 (32 microtopics: 30 core, 2 optional enrichment)
**Version:** m17 v1 (draft), 5 December 2026. Fast-moving facts are dated "as of 2026-12-05".
**Status:** DRAFT_FOR_REVIEW. The academic package v1.1.1 governs content; the study-first policy (`policy/revision_rules_effective.json`) governs how you use it. The official SBI syllabus (SRC-001) is the final authority.

---

## How to use these notes

1. **Read the prerequisites recap (below).** It restates the web, data-format and architecture ideas this module uses.
2. **Study one unit at a time, one lesson at a time.** Each lesson is one microtopic and carries its ID, for example `S3.B.2.05`. The five units build on each other: how one API call works (Unit 1) → how to design and run an API well (Unit 2) → how many systems are connected (Unit 3) → what happens to a message on the way (Unit 4) → how AI and ML services plug into the bank's systems (Unit 5).
3. **Finish each unit.** Each unit ends with a comparison table, misconceptions, banking applications and a revision summary.
4. **Then practise that unit.** Open `m17_practice_questions.json` and take the unit's set (`PS-M17-U1` … `PS-M17-U5`). Check answers in `m17_answer_key.md` only after you finish the set.
5. **Log every miss** with an error tag (`CONCEPT_GAP`, `CONFUSION_BETWEEN_SIMILAR_TERMS`, `MISREAD_QUESTION`, `CALCULATION_SLIP`, `TIME_PRESSURE_GUESS`, `OVERTHINKING_CHANGED_CORRECT`, `OUT_OF_SYLLABUS_UNKNOWN`).

**References to other modules.** Mentions of other modules (for example "OAuth 2.0 in M16" or "API security risks in M18") are pointers for context only. Where this module uses an idea from another module, the idea is restated here first.

**Optional boxes.** Two topics are classified `ENRICHMENT` (beyond the DM syllabus) in the package: GraphQL and gRPC (S3.B.1.07) and the Saga pattern (S3.B.4.07). They appear in boxes headed "Optional · Beyond syllabus". They carry no practice questions and do not count towards readiness. Skip them if time is short.

### Label legend

Labels are the same as in M09: `[FACT · SRC-xxx]` (stated in an inspected source), `[EXPLANATION]` (the author's teaching explanation), `[ILLUSTRATIVE]` (invented example), `[DERIVED]` (arithmetic on sourced facts), `[VERSIONED as of 2026-12-05]` (fast-moving fact), `[DESIGN]` (a course choice), `[HYPOTHESIS]` (untested inference about the exam), `[FLAG]` (not fully supported; treat with caution). Badges: `EXPLICIT`, `IMPLIED`, `SUPPORTING`, `OPTIONAL · MANAGER SYLLABUS`.

**Source access note.** Standards here are primary documents where one exists: Fielding's dissertation (REST), W3C SOAP 1.2 and WSDL 2.0, OASIS WS-Security, the OpenAPI Specification, IETF RFCs (HTTP Basic, mutual TLS, 429, problem details), ISO 8583 and ISO 20022 pages, and the Enterprise Integration Patterns catalogue. Vendor documentation (Microsoft, Redis, Confluent, Salesforce Trailhead, KServe, Anthropic) is used for widely shared engineering practice and is named as vendor guidance. All new sources were read through a web-fetch tool that returns an extract, not the raw page. Quotes are as returned. Access methods are in `m17_source_additions.csv`.

**Vendor neutrality.** Products are named only as examples (for example Kafka as a broker, one cloud gateway as an AI-gateway example). Where a fact belongs to one product or one provider's API, the text names the product. No question treats one product's behaviour as a universal rule.

### Exam facts that frame this module

- `[FACT · SRC-001]` Section iii (Application Development, APIs & Integration Basics) has 15 questions and 25 marks. There is no negative marking and no calculator.
- `[FACT · external_question_analysis.csv]` No analysed external question maps directly to S3.B. Every question here is authored from the sources above.
- `[DESIGN]` SBI publishes no topic weightage. Nothing here claims how many questions a topic will get.

---

## Prerequisites recap

`[DESIGN]` The package graph (`prerequisite_graph_design_D03`) says: S3.B.1 depends on S3.A.3 (web protocols and data formats); S3.B.2 on S3.B.1 and S4.A.1 (authentication, module M16); S3.B.3 on S3.B.1 and S3.A.2 (architecture styles); S3.B.4 on S3.B.3; S3.B.5 on S3.B.1 and S3.B.2. S3.A.2 and S3.A.3 are taught in M13 (Phase 1). This module uses only these ideas from them:

| Idea used here | Short recap | Full lesson |
|---|---|---|
| Client and server | `[FACT · SRC-066]` In the client-server model, a client (for example a browser or mobile app) sends requests and a server sends back responses. | M13 |
| HTTP request and response | `[EXPLANATION]` An HTTP request has a **method** (GET, POST …), a **URL**, **headers** (name: value lines such as `Content-Type: application/json`) and an optional **body**. The response has a three-digit **status code**, headers and an optional body. | M13 |
| HTTPS / TLS | `[EXPLANATION]` HTTPS is HTTP sent inside a TLS connection, which encrypts traffic and lets the client verify the server's certificate. | M13 |
| JSON | `[FACT · SRC-068]` JSON is a lightweight, text-based format for data interchange, built from objects (name-value pairs) and arrays. | M13 |
| XML | `[EXPLANATION]` XML marks data up with nested, named elements (`<amount currency="INR">500</amount>`). A schema (XSD) can define which elements are valid. | M13 |
| Monolith vs microservices | `[FACT · SRC-067]` Microservices are small services, each running in its own process, independently deployable and usually owning their own data. A monolith is one deployable unit. | M13 |
| Authentication, OAuth 2.0, bearer tokens | `[EXPLANATION]` Authentication proves who a caller is; authorisation decides what it may do. OAuth 2.0 issues an **access token** that a client sends as `Authorization: Bearer <token>`; anyone holding a bearer token can use it. | M16 |

If one of these still feels unclear, the recap is enough for this module.

---

## Module map

| Unit | Official bullet (verbatim, SRC-001) | Lessons (microtopic IDs, in teaching order) | Est. minutes (package) |
|---|---|---|---|
| 1 | S3.B.1 "REST and SOAP concepts; methods, status codes and request/response formats" | S3.B.1.01, .06, .02, .03, .04, .05 (+ optional .07) | 85 (+6) |
| 2 | S3.B.2 "API design, documentation, versioning, authentication, rate limiting and lifecycle management" | S3.B.2.01, .02, .03, .04, .05, .06 | 80 |
| 3 | S3.B.3 "Enterprise integration, API gateways, service-oriented architecture and message queues" | S3.B.3.01, .03, .02, .04, .05, .06, .07 | 115 |
| 4 | S3.B.4 "Data transformation, validation, routing, orchestration and event-driven integration" | S3.B.4.01, .02, .03, .04, .05, .06 (+ optional .07) | 70 (+6) |
| 5 | S3.B.5 "Integration of enterprise applications and AI/ML services through APIs" | S3.B.5.01, .02, .03, .04, .05 | 75 |
| | **Total** | **32 microtopics**: 30 core (22 explicit, 8 implied), 2 optional enrichment | **425 core (+12 optional)** |

`[DESIGN]` Teaching order mostly follows the ID order. Two changes: request and response formats (S3.B.1.06) come second in Unit 1, because methods and status codes are easier once you know the parts of a request; SOA (S3.B.3.03) comes straight after integration styles, because it explains the ESB that the styles lesson introduces.

`[DESIGN]` Suggested schedule at 15.5 hours a week: about 7 hours of study plus 1.5 hours of practice. Unit 1 and Unit 2 in the first weekend block and two weekday blocks; Unit 3 across two weekday blocks; Unit 4 and Unit 5 in the second weekend block.
## Unit 1. REST and SOAP concepts; methods, status codes and request/response formats (S3.B.1)

**Official bullet (verbatim, SRC-001):** "REST and SOAP concepts; methods, status codes and request/response formats"

### Unit learning objectives

By the end of this unit you should be able to:

1. Explain what an API is and the main REST constraints (resources, statelessness, uniform interface, cacheability, HATEOAS).
2. Read a request: path parameters, query parameters, headers and a JSON or XML body.
3. Choose the right HTTP method and say which methods are safe and which are idempotent.
4. Interpret status codes by class and the common individual codes, including 401 vs 403 and 400 vs 422.
5. Describe a SOAP message (envelope, header, body, fault), WSDL and WS-Security.
6. Compare REST with SOAP and judge where each fits in a bank.

### The big picture

```mermaid
flowchart LR
    C[Client: mobile app, web page, another service] -->|"request: method + URL + headers + body"| S[API server]
    S -->|"response: status code + headers + body"| C
    S --> R[(Resources: accounts, payments, loans)]
```

`[EXPLANATION]` An **API (application programming interface)** is a contract that lets one program ask another program to do something or to return data, without knowing how the other program works inside. A **web API** carries those requests over HTTP. Two families dominate in banks: **REST**, an architectural style that uses HTTP itself as the interface and usually JSON, and **SOAP**, an XML messaging protocol with formal contracts (WSDL) and its own security standard (WS-Security). Most new bank APIs are REST; many older core-banking and partner interfaces are still SOAP.

---

### Lesson 1.1 · S3.B.1.01 · REST concepts: resources, URIs, statelessness, uniform interface, cacheability, HATEOAS awareness · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Define REST and a resource.
- Name the REST constraints and explain statelessness, cacheability and HATEOAS in one line each.

**Concept**

`[FACT · SRC-369]` REST (Representational State Transfer) was defined by Roy Fielding in his 2000 doctoral dissertation as an **architectural style** for distributed hypermedia systems. It is described as a set of constraints: **client-server**, **stateless**, **cache**, **uniform interface**, **layered system** and an optional **code-on-demand**. Under the stateless constraint, each request from client to server must contain all of the information needed to understand it, and cannot rely on context stored on the server. The cache constraint requires that data in a response be labelled, implicitly or explicitly, as cacheable or non-cacheable.

`[FACT · SRC-369]` The uniform interface has four parts: identification of resources; manipulation of resources through representations; self-descriptive messages; and **hypermedia as the engine of application state** (HATEOAS).

`[FACT · SRC-372]` Microsoft's Web API design guidance (vendor guidance, applies generally) organises a REST API around **resources**, each identified by a URI, and recommends noun-based URIs (`/customers`, not `/getCustomers`). It describes HATEOAS as including links in responses so that a client can discover related resources and next actions.

`[EXPLANATION]`

| Term | Meaning | Banking example |
|---|---|---|
| Resource | Any named thing the API exposes | an account, a payment, a loan application |
| URI | The resource's address | `/accounts/123456/transactions` |
| Representation | The format sent over the wire | JSON (usual) or XML |
| Stateless | Server keeps no client session between calls; each request carries its own credentials and context | every call carries the access token |
| Cacheable | Responses say whether they may be reused | exchange-rate list cacheable for 60 s; balance not cacheable |
| HATEOAS | Response includes links to next actions | a loan response links to `/loans/77/documents` |

**Worked example** `[ILLUSTRATIVE]`

A balance request is `GET /accounts/123456/balance` with an `Authorization` header. The server does not remember the previous call. If the token is missing, the request fails, even if the same app sent a valid token a second earlier. That is statelessness: it makes it easy to add servers behind a load balancer, because any server can handle any request.

**Common mistakes**
- Calling REST a protocol or a standard. It is an architectural style; HTTP is the protocol it usually runs on.
- Thinking "stateless" means the application stores no data. The **database** holds state; the **server** keeps no per-client session between requests.

**Exam takeaways**
- REST = architectural style (Fielding, 2000); constraints: client-server, stateless, cache, uniform interface, layered system, optional code-on-demand.
- Resources are nouns with URIs; HATEOAS = links in responses.

---

### Lesson 1.2 · S3.B.1.06 · Request/response formats: path and query parameters, headers, body, JSON/XML payloads · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Identify the path parameter, query parameter, header and body in a request.
- Choose the right place for a given piece of data.

**Concept**

`[FACT · SRC-371]` The OpenAPI Specification names four locations for parameters: **path** (part of the URL path, for example `/users/{id}`), **query** (appended after `?`), **header** and **cookie**. Request bodies are described separately with media types such as `application/json`.

`[FACT · SRC-372]` Microsoft's guidance uses path segments to identify a resource (`/customers/5/orders`) and query strings for filtering, sorting and pagination (`/orders?minCost=n&sort=price&limit=25&offset=50`). It notes that a client states the format it sends with the `Content-Type` header and the format it wants with the `Accept` header.

`[FACT · SRC-068]` JSON (RFC 8259) has four primitive types (string, number, boolean, null) and two structured types (object, array). It has no date type, so dates travel as strings.

`[EXPLANATION]` Anatomy of one request:

```http
POST /accounts/123456/payments?dryRun=false HTTP/1.1      <- method, path (123456 is a path parameter), query parameter
Host: api.examplebank.in
Authorization: Bearer eyJhbGciOi...                        <- header: credentials
Content-Type: application/json                             <- header: format of the body
Accept: application/json                                   <- header: format wanted back
Idempotency-Key: 6f1c-...                                  <- header: lets the server spot a retried request

{"to": "987654", "amount": 2500.00, "currency": "INR", "valueDate": "2026-12-05"}   <- body (JSON)
```

Reading note: the path says **which** resource; the query string **filters or modifies** the request; headers carry **metadata** (credentials, formats, tracing IDs); the body carries the **data** being created or changed. The `Idempotency-Key` header is a common convention, not part of HTTP itself.

| Data | Best place | Why |
|---|---|---|
| Account number identifying the resource | Path | It names the resource |
| Page size, date range, sort order | Query | Optional modifiers |
| Access token, request ID, content type | Header | Metadata, not business data |
| New payment details | Body | Data being created |
| Passwords, PINs, tokens | Never the URL | URLs are logged and cached |

**Common mistakes**
- Putting secrets in query strings. URLs end up in browser history and server logs.
- Confusing `Content-Type` (what I am sending) with `Accept` (what I want back).

**Exam takeaways**
- Path = which resource; query = filter, sort, page; headers = metadata; body = payload.
- JSON is the usual REST payload; XML is mandatory for SOAP.

---

### Lesson 1.3 · S3.B.1.02 · HTTP methods: GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS; safe vs idempotent methods · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Match each method to its purpose.
- Classify methods as safe and/or idempotent and use that to reason about retries.

**Concept**

`[FACT · SRC-042]` MDN defines an **idempotent** method as one where making the same request once or several times has the same intended effect on the server. All **safe** methods (GET, HEAD, OPTIONS) are idempotent, as are **PUT** and **DELETE**. **POST** and **PATCH** are not guaranteed to be idempotent. Idempotence is about the server's state, not the response: a second DELETE may return 404 while the state stays the same.

`[FACT · SRC-372]` Microsoft's guidance: GET retrieves a representation; POST creates a new resource (the server picks its URI) or submits data for processing; PUT creates or **replaces** the resource at a client-specified URI; PATCH performs a **partial update**; DELETE removes the resource. It states that PUT requests must be idempotent while POST and PATCH are not guaranteed to be.

`[EXPLANATION]` A **safe** method is read-only: it should not change server state. HEAD is GET without the body (useful to check that a resource exists or read its headers). OPTIONS asks which methods a resource supports (browsers use it for CORS preflight checks).

| Method | Purpose | Safe | Idempotent | Body in request |
|---|---|---|---|---|
| GET | Read | Yes | Yes | No |
| HEAD | Read headers only | Yes | Yes | No |
| OPTIONS | Ask what is allowed | Yes | Yes | No |
| POST | Create (server picks ID) or process | No | **No** | Yes |
| PUT | Replace whole resource at known URI | No | Yes | Yes |
| PATCH | Partial update | No | **Not guaranteed** | Yes |
| DELETE | Remove | No | Yes | Usually no |

**PUT vs PATCH** `[EXPLANATION]` PUT sends the **complete** new version: fields you leave out are replaced (usually emptied). PATCH sends only the **changes**. Sending the same PUT twice leaves the same final state. A PATCH such as "add 100 to the limit" changes the state again each time it is sent.

**Worked example (L4 analysis)** `[ILLUSTRATIVE]`

A mobile app sends `POST /payments` for ₹2,500. The network drops before the response arrives, so the app does not know whether the payment was made. Blindly retrying a POST could pay twice, because POST is not idempotent. Two safe designs: (a) the client sends an `Idempotency-Key` header and the server returns the original result for a repeated key; (b) the client first creates the payment with a client-chosen ID using `PUT /payments/{id}`, which is idempotent. Retrying a GET for the balance, by contrast, is harmless.

**Common mistakes**
- Treating "idempotent" as "returns the same response". It means the same **effect on state**.
- Using GET for actions that change data (for example `GET /deleteAccount?id=5`). Crawlers, prefetchers and caches may call GET freely.

**Exam takeaways**
- Safe: GET, HEAD, OPTIONS. Idempotent: the safe methods plus PUT and DELETE. Not guaranteed: POST, PATCH (SRC-042).
- Retries are safe for idempotent methods; POST needs an idempotency key.

---

### Lesson 1.4 · S3.B.1.03 · Status codes: classes 1xx-5xx; 200, 201, 202, 204, 301, 302, 304, 400, 401, 403, 404, 405, 409, 415, 422, 429, 500, 502, 503, 504 · `EXPLICIT` · P1 · max L3

**Learning objectives**
- Name the five status classes.
- Choose the right code for a situation, and tell client errors from server errors.

**Concept**

`[FACT · SRC-420]` MDN groups HTTP response status codes into five classes: informational (100–199), successful (200–299), redirection (300–399), client error (400–499) and server error (500–599).

`[FACT · SRC-420]` Definitions as given by MDN (shortened):

| Code | Meaning (MDN) |
|---|---|
| 200 OK | The request succeeded |
| 201 Created | The request succeeded and a new resource was created |
| 202 Accepted | The request has been received but not yet acted upon |
| 204 No Content | No content to send, but the headers are useful |
| 301 Moved Permanently | The URL of the resource has changed permanently |
| 304 Not Modified | Used for caching: the client can keep using its cached copy |
| 400 Bad Request | The server will not process the request because of a perceived client error (for example malformed syntax) |
| 401 Unauthorized | Semantically means "unauthenticated" |
| 403 Forbidden | The client does not have access rights to the content |
| 404 Not Found | The server cannot find the requested resource |
| 405 Method Not Allowed | The method is known but not supported by the target resource |
| 409 Conflict | The request conflicts with the current state of the server |
| 415 Unsupported Media Type | The media format of the request data is not supported |
| 422 Unprocessable Content | Well-formed, but cannot be followed because of semantic errors |
| 429 Too Many Requests | Too many requests in a given amount of time (rate limiting) |
| 500 Internal Server Error | The server met a situation it does not know how to handle |
| 502 Bad Gateway | A gateway got an invalid response from the upstream server |
| 503 Service Unavailable | The server is not ready to handle the request |
| 504 Gateway Timeout | A gateway did not get a response from upstream in time |

`[EXPLANATION]` **302 Found** is a **temporary** redirect: use the other URL this time, but keep the original for future requests. Contrast 301, which is permanent. (302 was not in the MDN extract read for this module, so this line is an explanation, not a quoted fact.)

`[FACT · SRC-372]` Microsoft's guidance returns 201 with a `Location` header after a successful POST that creates a resource, 202 for a request accepted for asynchronous processing, and 204 when a successful operation returns no body (for example DELETE).

`[FACT · SRC-071]` RFC 6585 defines 429 Too Many Requests and says the response MAY include a `Retry-After` header saying how long to wait.

`[EXPLANATION]` Decision guide:

| Situation | Code |
|---|---|
| Account fetched | 200 |
| Payment created | 201 + `Location` |
| Bulk statement job queued | 202 |
| Beneficiary deleted, nothing to return | 204 |
| JSON is broken (missing brace) | 400 |
| JSON is fine but amount is negative | 422 (many APIs use 400 for both) |
| No token or expired token | 401 |
| Valid token, but not allowed for this account | 403 |
| Account ID does not exist | 404 |
| DELETE on a read-only resource | 405 |
| Creating a beneficiary that already exists; version mismatch on update | 409 |
| Sent XML to a JSON-only endpoint | 415 |
| Rate limit exceeded | 429 (+ `Retry-After`) |
| Unhandled exception in the API | 500 |
| Gateway got garbage from the core system | 502 |
| Service down for maintenance or overloaded | 503 |
| Core system did not answer in time | 504 |

**Common mistakes**
- Using 401 for "not allowed". 401 means not (validly) authenticated; 403 means authenticated but forbidden (as in M16).
- Treating 4xx and 5xx alike for retries. 4xx usually means fix the request; 429, 502, 503 and 504 may succeed later with backoff.

**Exam takeaways**
- 2xx success, 3xx redirect, 4xx client fault, 5xx server fault.
- 401 vs 403; 400 (malformed) vs 422 (semantically invalid); 502 (bad upstream answer) vs 504 (no upstream answer in time).

---

### Lesson 1.5 · S3.B.1.04 · SOAP concepts: envelope, header, body, fault; WSDL; WS-Security; XML-only · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Name the parts of a SOAP message and which are mandatory.
- State what WSDL and WS-Security are for.

**Concept**

`[FACT · SRC-370]` SOAP Version 1.2 (W3C Recommendation, 24 June 2003) is a lightweight protocol for exchanging structured information in a decentralised, distributed environment, using XML. A SOAP message is an **Envelope** containing an **optional Header** and a **mandatory Body**. Errors are reported with a **Fault** element inside the Body, which carries a **Code** and a **Reason**.

`[FACT · SRC-389]` WSDL 2.0 (W3C Recommendation, 26 June 2007) is "an XML language for describing Web services." An **interface** describes the messages a service sends and receives; a **binding** specifies transport and wire-format details; a **service** groups endpoints that implement a common interface; an **endpoint** associates a network address with a binding.

`[FACT · SRC-390]` OASIS Web Services Security: SOAP Message Security 1.1.1 (OASIS Standard, 18 May 2012) describes enhancements to SOAP messaging that provide **message integrity and confidentiality**, and a general mechanism for associating **security tokens** with message content. Security information travels in a `<wsse:Security>` header.

`[EXPLANATION]` A minimal SOAP request:

```xml
<!-- Envelope wraps everything; namespace identifies SOAP 1.2 -->
<env:Envelope xmlns:env="http://www.w3.org/2003/05/soap-envelope">
  <env:Header>                       <!-- optional: security tokens, transaction IDs -->
    <wsse:Security>...</wsse:Security>
  </env:Header>
  <env:Body>                         <!-- mandatory: the actual request -->
    <GetBalance><AccountNo>123456</AccountNo></GetBalance>
  </env:Body>
</env:Envelope>
```

Reading note: everything is XML; the operation name (`GetBalance`) is inside the body, not in the HTTP method. SOAP usually travels over HTTP POST, but it is transport-independent.

`[EXPLANATION]` WS-Security secures the **message itself** (signatures and encryption on XML parts), so protection can survive passing through intermediaries. TLS protects only the **connection** between two hops.

**Common mistakes**
- Thinking the SOAP Header is mandatory. Only the Envelope and Body are.
- Confusing WSDL (the contract describing the service) with SOAP (the message format).

**Exam takeaways**
- SOAP = XML-only protocol; Envelope → optional Header + mandatory Body; errors in Fault (SRC-370).
- WSDL = XML contract (interface, binding, service, endpoint); WS-Security = message-level integrity, confidentiality and tokens.

---

### Lesson 1.6 · S3.B.1.05 · REST vs SOAP comparison and where banks still use SOAP · `IMPLIED` · P2 · max L5 · banking context

**Learning objectives**
- Compare REST and SOAP on format, contract, security, performance and tooling.
- Judge which fits a given banking integration, with reasons.

**Concept**

`[EXPLANATION]` This comparison is built from the definitions in Lessons 1.1 and 1.5 (SRC-369, SRC-370, SRC-389, SRC-390).

| Aspect | REST | SOAP |
|---|---|---|
| What it is | Architectural style | Protocol (W3C) |
| Payload | Any; usually JSON | XML only |
| Interface | HTTP methods on resource URIs | Operations named in the XML body; usually HTTP POST |
| Contract | Optional (OpenAPI, Unit 2) | WSDL, usually central to tooling |
| Security | TLS + OAuth 2.0 / tokens at transport and application level | WS-Security at message level, plus TLS |
| Errors | HTTP status codes (+ error body) | SOAP Fault element |
| Caching | GET responses can be cached by HTTP | Usually not (POST) |
| Weight | Lighter, easy for mobile and web | Heavier, verbose XML |
| Strengths | Simplicity, performance, web and mobile fit | Strict contracts, message-level security, mature enterprise tooling |

`[HYPOTHESIS]` Where banks still use SOAP: older core-banking and middleware interfaces, partner and inter-bank interfaces built before REST became common, and integrations whose tooling depends on WSDL contracts. This is general industry knowledge, not a sourced survey of Indian banks; no source here states SBI's interfaces.

**Worked example (L5 judgement)** `[ILLUSTRATIVE]`

A bank must (a) give its new mobile app fast access to balances and (b) keep a long-running interface with an older core system that publishes a WSDL and signs every message with WS-Security. Sensible choice: REST + JSON + OAuth 2.0 for (a), because it is light, cacheable for reference data and native to mobile; keep SOAP for (b), and if new services need that data, put a REST façade (through an API gateway or integration layer, Unit 3) in front of the SOAP service instead of rewriting it. "Replace everything with REST" ignores the cost and risk of changing a stable core interface; "use SOAP for mobile" adds weight without benefit.

**Common mistakes**
- "SOAP is more secure than REST." Both can be secure; they secure different layers. WS-Security protects the message; REST APIs rely on TLS plus tokens.
- "REST always uses JSON." JSON is usual, not required.

**Exam takeaways**
- REST: style, resources, HTTP verbs, any format (JSON), light. SOAP: XML protocol, WSDL, WS-Security, Fault.
- Choose by context; a REST façade over a SOAP back end is a common bridge.

> **Optional · Beyond syllabus · S3.B.1.07 · GraphQL and gRPC (named in DM preferred skills, not in syllabus)** · ENRICHMENT · P4 · recognition only (max L2)
>
> This topic is **beyond the DM syllabus** (classified ENRICHMENT in the package). It is **not required for DM readiness**, carries no DM practice questions, and is excluded from the readiness score. It appears because the advertisement's preferred-skills text names it.
>
> `[FACT · SRC-074]` gRPC services are defined in `.proto` files, and gRPC uses Protocol Buffers by default as its interface definition language and message format.
> `[EXPLANATION]` **GraphQL** is a query language for APIs: the client sends one query naming exactly the fields it wants, usually to a single endpoint, and the server returns just those fields. This avoids over-fetching and multiple round trips that a REST client may need. **gRPC** is a remote-procedure-call framework: the client calls a method on a typed service stub, messages are compact binary Protocol Buffers over HTTP/2, and streaming is built in. It suits fast internal service-to-service calls; REST + JSON stays the usual choice for public and partner APIs.
> Recognition-level takeaway: GraphQL = client chooses fields in one query; gRPC = typed RPC with Protocol Buffers over HTTP/2.

---

### Unit 1 comparisons

| Pair | A | B | Quick test |
|---|---|---|---|
| REST vs SOAP | Style; resources + HTTP verbs; JSON usual | XML protocol; WSDL; WS-Security | Is there an Envelope? |
| PUT vs PATCH | Replace the whole resource; idempotent | Partial change; not guaranteed idempotent | Does the request carry the full resource? |
| POST vs PUT | Server picks the URI; not idempotent | Client picks the URI; idempotent | Who chooses the ID? |
| Safe vs idempotent | No state change | Same effect if repeated | Does even one call change data? |
| 401 vs 403 | Not authenticated | Authenticated, not allowed | Would logging in help? |
| 400 vs 422 | Malformed request | Well-formed but semantically invalid | Can the server parse it? |
| 502 vs 504 | Bad answer from upstream | No answer from upstream in time | Did upstream reply at all? |
| 301 vs 302 | Permanent move | Temporary move | Should the client update its bookmark? |
| Path vs query parameter | Identifies the resource | Filters or modifies | Is it part of the resource's name? |

### Unit 1 misconceptions checklist

- [ ] "REST is a protocol." It is an architectural style.
- [ ] "Stateless means no database." It means no per-client session on the server between requests.
- [ ] "PATCH is idempotent like PUT." Not guaranteed.
- [ ] "A second DELETE returning 404 breaks idempotence." The state is unchanged, so it is still idempotent.
- [ ] "401 means forbidden." 401 is unauthenticated; 403 is forbidden.
- [ ] "The SOAP header is mandatory." Only Envelope and Body are.
- [ ] "SOAP is always more secure." Security depends on how each is implemented.

### Banking applications `[ILLUSTRATIVE]`

- Mobile banking: REST + JSON APIs for balances, statements and transfers, with OAuth 2.0 tokens and idempotency keys on payment POSTs.
- Statement downloads: `POST /statements` returns 202 with a job URL; the app polls or is notified when the PDF is ready.
- Core-banking adaptor: an older SOAP interface with WSDL and WS-Security wrapped by a REST façade for new channels.
- Error handling: clear 4xx codes with a consistent error body so the app can show "Insufficient balance" (422) separately from "Please log in again" (401).

### Unit 1 revision summary

1. REST = architectural style with constraints: client-server, stateless, cache, uniform interface (incl. HATEOAS), layered, optional code-on-demand (SRC-369).
2. Requests: path (which resource), query (filter/sort/page), headers (metadata, credentials), body (payload); `Content-Type` vs `Accept` (SRC-371, SRC-372).
3. Safe: GET, HEAD, OPTIONS. Idempotent: those plus PUT, DELETE. POST and PATCH not guaranteed (SRC-042).
4. Status classes 1xx–5xx and the key codes; 429 + `Retry-After` (SRC-420, SRC-071).
5. SOAP: Envelope, optional Header, mandatory Body, Fault; WSDL contract; WS-Security message-level protection (SRC-370, SRC-389, SRC-390).
6. REST for light web and mobile APIs; SOAP persists in contract-heavy older integrations; façades bridge them.

---
## Unit 2. API design, documentation, versioning, authentication, rate limiting and lifecycle management (S3.B.2)

**Official bullet (verbatim, SRC-001):** "API design, documentation, versioning, authentication, rate limiting and lifecycle management"

### Unit learning objectives

By the end of this unit you should be able to:

1. Name resources well and design pagination, filtering, sorting and a consistent error format.
2. Explain what an OpenAPI (Swagger) document contains and why teams write one.
3. Compare URI, query-parameter and header versioning, and tell breaking from non-breaking changes.
4. Choose between API keys, Basic auth, bearer tokens/JWT, OAuth 2.0 and mutual TLS for a given caller.
5. Explain token bucket, leaky bucket, fixed-window and sliding-window rate limiting, and use 429 with `Retry-After`.
6. List the API lifecycle stages from design to retirement.

### The big picture

```mermaid
flowchart LR
    D[Design: resources, errors, OpenAPI contract] --> B[Build and test]
    B --> P[Publish: docs, keys, gateway policies]
    P --> M[Monitor: usage, errors, latency]
    M --> V[Version: v2 for breaking changes]
    V --> X[Deprecate, then retire v1]
    P -.->|every call| G{{Gateway checks: who is calling? within rate limit?}}
```

`[EXPLANATION]` Unit 1 described a single API call. This unit is about building an API that many teams and partners can rely on for years: predictable names and errors, a written contract, safe evolution through versions, strong caller authentication, protection against overload, and a planned end of life.

---

### Lesson 2.1 · S3.B.2.01 · API design: resource naming, pagination, filtering, sorting, consistent error format · `EXPLICIT` · P1 · max L3

**Learning objectives**
- Apply resource-naming conventions.
- Design pagination, filtering and sorting through query parameters.
- Describe a consistent, machine-readable error format.

**Concept**

`[FACT · SRC-372]` Microsoft's Web API design guidance (vendor guidance that reflects common practice): base URIs on **nouns** (the resource), not verbs; use **plural** nouns for collections (`/customers`) and add the identifier for one item (`/customers/5`); express relationships with simple paths (`/customers/5/orders`) and avoid deeply nested URIs. For large collections it recommends **pagination** with query parameters such as `limit` and `offset`, with a sensible default and maximum page size (its example default is `limit=25`), plus **filtering** (`/orders?status=shipped`) and **sorting** (`sort=price`) parameters.

`[FACT · SRC-382]` RFC 9457 "Problem Details for HTTP APIs" (July 2023, obsoletes RFC 7807) defines a standard, machine-readable error body with media type `application/problem+json` (or `+xml`). Its members are `type` (a URI identifying the problem type; default `about:blank`), `title` (short human-readable summary of the type), `status` (the HTTP status code, advisory), `detail` (explanation specific to this occurrence, meant to help the client fix it) and `instance` (a URI for this occurrence).

`[EXPLANATION]` Example error body for a payment that exceeds the daily limit:

```json
{
  "type": "https://api.examplebank.in/problems/daily-limit-exceeded",
  "title": "Daily transfer limit exceeded",
  "status": 422,
  "detail": "Requested 250000 INR; remaining limit today is 50000 INR.",
  "instance": "/payments/req-7781"
}
```

Reading note: `type` and `title` stay the same for every occurrence of this problem; `detail` and `instance` describe this one. The client program can branch on `type`, and the app can show `title` or `detail` to the user. It contains no stack trace or internal server names.

`[EXPLANATION]` **Offset vs cursor pagination.** Offset pagination (`limit=25&offset=50`) is simple and allows jumping to page 3, but rows can be skipped or repeated if new records arrive between calls, and large offsets get slow. **Cursor (keyset)** pagination returns a `next` token pointing just after the last item seen; it stays stable for fast-changing data such as a transaction feed, but cannot jump to an arbitrary page.

**Worked example** `[ILLUSTRATIVE]`

| Poor design | Better design |
|---|---|
| `GET /getAllTxns?acc=123456` | `GET /accounts/123456/transactions` |
| Returns all 40,000 rows | `?limit=50&cursor=...` with a `next` link |
| `?q=from:2026-11-01;to:2026-11-30` | `?fromDate=2026-11-01&toDate=2026-11-30&sort=-date` |
| Each endpoint returns errors in its own shape | Every endpoint returns RFC 9457 problem details |

**Common mistakes**
- Verbs in URIs (`/createPayment`): the HTTP method already says the action.
- Returning unbounded lists. Always set a default and maximum page size.
- Leaking internals (stack traces, SQL) in error bodies; they help attackers, not clients.

**Exam takeaways**
- Plural nouns, IDs in the path, filters/sort/page in the query.
- Consistent errors: RFC 9457 problem details (`type`, `title`, `status`, `detail`, `instance`).

---

### Lesson 2.2 · S3.B.2.02 · API documentation: OpenAPI/Swagger specifications · `EXPLICIT` · P1 · max L2

**Learning objectives**
- State what the OpenAPI Specification is and what an OpenAPI document contains.
- Explain why a machine-readable contract helps teams.

**Concept**

`[FACT · SRC-371]` The OpenAPI Specification (version 3.1.1, 24 October 2024) defines a standard, **programming-language-agnostic** interface description for HTTP APIs, which lets humans and computers discover and understand a service's capabilities without access to source code or extra documentation. An OpenAPI document is written in **JSON or YAML**. Its main parts include `info` (title, version), `servers`, `paths` (each endpoint and its operations, parameters, request bodies and responses) and `components` (reusable schemas, parameters, responses and **security schemes**). In 3.1, the Schema Object is a superset of **JSON Schema** draft 2020-12.

`[EXPLANATION]` "Swagger" was the original name of the specification before it was donated to the OpenAPI Initiative; the name now usually refers to a family of tools (editor, UI, code generators) that work with OpenAPI documents. In exams, "Swagger specification" and "OpenAPI specification" usually mean the same idea.

`[EXPLANATION]` A fragment:

```yaml
openapi: 3.1.1
info: {title: Accounts API, version: 1.4.0}
paths:
  /accounts/{accountId}/balance:          # path with a path parameter
    get:
      parameters:
        - {name: accountId, in: path, required: true, schema: {type: string}}
      responses:
        '200': {description: Current balance}
        '404': {description: Account not found}
      security: [{bearerAuth: []}]        # refers to a scheme in components
components:
  securitySchemes:
    bearerAuth: {type: http, scheme: bearer, bearerFormat: JWT}
```

Reading note: from this one file, tools can render interactive documentation, generate client code, create mock servers and check that requests and responses match the contract in tests.

**Contract-first** `[EXPLANATION]` Writing the OpenAPI document before the code lets front-end, partner and testing teams start in parallel against a mock, and lets a reviewer catch naming or error-format problems early.

**Common mistakes**
- Thinking OpenAPI is a programming language or a framework. It is a description format.
- Treating OpenAPI as SOAP's WSDL equivalent only for SOAP. OpenAPI describes HTTP (REST-style) APIs; WSDL describes SOAP services.

**Exam takeaways**
- OpenAPI = language-agnostic, machine-readable description of an HTTP API, in JSON or YAML (SRC-371).
- Contains paths, operations, parameters, schemas, responses and security schemes; drives docs, client generation, mocks and contract tests.

---

### Lesson 2.3 · S3.B.2.03 · API versioning: URI, header, query parameter; backward compatibility; deprecation policy · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Name the versioning approaches and one trade-off of each.
- Tell a breaking change from a backward-compatible one.

**Concept**

`[FACT · SRC-372]` Microsoft's guidance lists versioning approaches: **URI versioning** (`/v2/customers/3`), **query-string versioning** (`/customers/3?version=2`), **header versioning** (a custom header such as `Custom-Header: api-version=2`) and **media-type versioning** (`Accept: application/vnd.contoso.v2+json`). It notes that URI and query-string versioning are cache-friendly because the version is part of the URL, while header and media-type versioning can need extra care with caches, because the same URL returns different representations.

`[FACT · SRC-385]` IBM's API-lifecycle article: small fixes that do not break existing functionality usually ship without a new version; **breaking changes**, which are not backward compatible, should be released as a **new version**. Teams often run old and new versions in parallel while asking users to migrate, then deactivate the old one.

`[EXPLANATION]`

| Change | Breaking? |
|---|---|
| Add a new optional response field | No (clients should ignore unknown fields) |
| Add a new endpoint | No |
| Add a new optional query parameter | No |
| Rename or remove a field | **Yes** |
| Change a field's type (number → string) | **Yes** |
| Make an optional request field mandatory | **Yes** |
| Change the meaning of a status code | **Yes** |

`[EXPLANATION]` A **deprecation policy** tells consumers in advance how long an old version will be supported (for example, "v1 deprecated today, retired after 12 months"), how they will be warned (documentation, emails, response headers), and how to migrate.

**Common mistakes**
- Creating a new version for every small additive change. Additive changes are usually backward compatible.
- Removing an old version without notice; partner integrations break overnight.

**Exam takeaways**
- URI (`/v2/`), query (`?version=2`), header, media type; URI is the most visible and cache-friendly.
- Breaking change → new major version + deprecation period; additive change → same version.

---

### Lesson 2.4 · S3.B.2.04 · API authentication: API keys, Basic auth, bearer tokens/JWT, OAuth 2.0, mutual TLS · `EXPLICIT` · P1 · max L3 · banking context

**Learning objectives**
- Describe how each API authentication method works and its main weakness.
- Choose a method for a given caller (partner server, mobile app, internal service).

**Concept**

`[FACT · SRC-387]` RFC 7617 (HTTP **Basic** authentication): the client joins the user-id, a colon and the password, then **Base64-encodes** the result and sends it as `Authorization: Basic <encoded>` (the RFC's example: `Authorization: Basic QWxhZGRpbjpvcGVuIHNlc2FtZQ==` for "Aladdin" / "open sesame"). The RFC states the scheme is **not** a secure method of user authentication unless used with an external secure system such as **TLS**, because it results in cleartext transmission of the password.

`[FACT · SRC-364]` RFC 6750 (bearer tokens): any party holding a bearer token can use it, so tokens must be protected in storage and in transit; the client sends `Authorization: Bearer <token>`, TLS is required, and tokens should be short-lived and not placed in page URLs.

`[FACT · SRC-360]` A JWT (RFC 7519) is a compact token of three base64url parts (header, payload, signature) carrying claims such as `iss`, `sub`, `aud` and `exp`. A signed JWT protects integrity but is readable by anyone who holds it.

`[FACT · SRC-388]` RFC 8705 (OAuth 2.0 **mutual TLS**): in mutual TLS the client also presents its **X.509 certificate** and proves possession of the private key when the TLS session is set up, so the server authenticates the client at the connection level. The RFC also lets an authorization server **bind access tokens to the client's certificate**, which "prevents the use of stolen access tokens or replay of access tokens by unauthorized parties". Clients can be authenticated with either PKI-issued or self-signed (pre-registered) certificates.

`[FACT · SRC-023]` In OAuth 2.0, a client obtains an access token from an authorization server and presents it to the resource server; the client credentials grant is used when the client acts on its own behalf (machine to machine).

`[EXPLANATION]` **API keys** are long random strings issued to a calling application, usually sent in a header (for example `x-api-key`). They identify the **application**, not a user, and are typically long-lived; if leaked, anyone can use them until revoked. They are fine for identifying and metering callers of low-risk APIs, but weak as the only protection for sensitive data.

| Method | Proves | Strength | Weakness | Typical use |
|---|---|---|---|---|
| API key | Which app is calling | Simple; easy to meter | Long-lived shared secret; no user identity | Public data APIs, usage tracking |
| Basic auth | Username + password | Universal support | Password on every call; only Base64 (needs TLS) | Legacy internal tools |
| Bearer token / JWT | Holder of a valid, scoped token | Short-lived, scoped, stateless check | Stolen token usable until expiry | Mobile and web APIs |
| OAuth 2.0 | Delegated, scoped access via authorization server | User consent; revocable; scopes | More moving parts | Third-party apps, open-banking-style sharing |
| Mutual TLS | Client holds a private key for a trusted certificate | Strong; not phishable; can bind tokens | Certificate management overhead | Bank-to-partner and service-to-service links |

**Worked example** `[ILLUSTRATIVE]`

A fintech partner's server calls the bank's account-verification API. Good choice: mutual TLS so only the partner's registered certificate can connect, plus an OAuth 2.0 access token from the client credentials grant with a narrow scope (for example `account.verify`) and short expiry. An API key alone would be weaker: it is a static secret, carries no scope, and a leak would go unnoticed until misuse.

**Common mistakes**
- Thinking Base64 is encryption. Anyone can decode it.
- Treating an API key as user authentication. It identifies the calling app.
- Assuming a signed JWT hides its contents.

**Exam takeaways**
- Basic = Base64(user:password), only safe over TLS (SRC-387). Bearer = possession is enough, so short-lived and TLS (SRC-364).
- mTLS = client certificate at the TLS layer; certificate-bound tokens resist theft (SRC-388).

---

### Lesson 2.5 · S3.B.2.05 · Rate limiting: token bucket, leaky bucket, fixed and sliding windows; 429 and Retry-After; throttling vs quotas · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Explain how each rate-limiting algorithm works and its trade-off.
- Pick an algorithm for a scenario and describe the correct response to a limited client.

**Concept**

`[FACT · SRC-373]` Redis's rate-limiting guide (vendor tutorial describing standard algorithms):
- **Fixed window counter:** count requests per fixed time window (for example per minute) and reject above the limit. Simple and cheap, but a client can send a burst at the **end of one window and the start of the next**, briefly getting up to twice the limit.
- **Sliding window log:** store a timestamp for each request and count those within the last window. Accurate, but memory grows with traffic.
- **Sliding window counter:** combine the current and previous window counts, weighted by overlap. A close approximation with little memory.
- **Token bucket:** tokens are added at a fixed rate up to a maximum capacity; each request spends a token; with no tokens, the request is rejected. It **allows bursts** up to the bucket capacity while holding the long-run average rate.
- **Leaky bucket:** requests enter a queue that drains at a **constant rate**; when the queue is full, new requests are dropped. It **smooths** traffic into a steady output (shaping), rather than allowing bursts.

`[FACT · SRC-071]` RFC 6585: 429 Too Many Requests means the user has sent too many requests in a given amount of time; the response MAY include a `Retry-After` header saying how long to wait before a new request.

`[FACT · SRC-070]` AWS's guidance on retries: clients should back off **exponentially** and add **jitter** (randomness), so that many clients do not retry at the same moment.

`[EXPLANATION]` **Throttling vs quotas.** A **rate limit / throttle** caps short-term speed (for example 100 requests per second) to protect the service from overload. A **quota** caps total volume over a long period (for example 1 million calls per month per partner), usually tied to a commercial plan. A client can be under quota but still throttled during a burst.

| Algorithm | Allows bursts? | Smooths output? | Memory | Weak point |
|---|---|---|---|---|
| Fixed window | Yes, at window edges (up to ~2×) | No | Tiny | Boundary burst |
| Sliding log | No | No | High | Memory |
| Sliding counter | Limited | No | Small | Approximate |
| Token bucket | **Yes, up to capacity** | No | Small | Bursts may still stress back end |
| Leaky bucket | No (queued or dropped) | **Yes, constant rate** | Queue size | Adds waiting time |

**Worked example (L4 analysis)** `[DERIVED]`

A limit of 100 requests per minute uses a fixed window. A client sends 100 requests at 10:00:59 and 100 more at 10:01:00. Both windows see only 100, so all 200 pass within about one second, double the intended rate. A sliding window would count all 200 in the last 60 s and reject the second batch. If short bursts are acceptable but the average must hold, a token bucket with capacity 20 and a refill rate of 100 per minute allows up to 20 back-to-back calls and then holds the client to about 1.67 calls per second (100 ÷ 60). `[ILLUSTRATIVE numbers]`

The correct reply to an over-limit call is 429 with `Retry-After`; the well-behaved client waits at least that long, then retries with exponential backoff and jitter.

**Common mistakes**
- Returning 503 for a per-client limit. 503 means the service itself is unavailable; 429 means **this client** is over its limit.
- Confusing token bucket (permits bursts) with leaky bucket (constant output rate).
- Retrying immediately in a tight loop after 429, which makes overload worse.

**Exam takeaways**
- Fixed window: boundary burst. Sliding log/counter: smoother counting. Token bucket: bursts up to capacity. Leaky bucket: constant drain.
- 429 + `Retry-After`; clients back off with jitter. Throttle = speed; quota = volume.

---

### Lesson 2.6 · S3.B.2.06 · API lifecycle management: design, build, test, publish, monitor, version, deprecate, retire · `EXPLICIT` · P1 · max L2

**Learning objectives**
- List the lifecycle stages in order.
- Distinguish deprecation from retirement.

**Concept**

`[FACT · SRC-385]` IBM describes the API lifecycle as stages guiding an API "from inception to retirement", commonly: **plan, design, develop, test, deploy, monitor and retire**, with versioning along the way. It notes that no single lifecycle is universal. When an API is **deprecated**, it is announced (why, when and what users must do), stays operational but receives no new features, giving users time to move. **Retirement** permanently removes and disables it; on the "sunset" day requests start returning errors.

`[EXPLANATION]` The package's wording (design, build, test, publish, monitor, version, deprecate, retire) and IBM's list describe the same flow. **Publish** means making the API discoverable and usable: documentation in a developer portal, keys or client registration, and gateway policies (Unit 3). **Monitor** means tracking traffic, latency, errors and consumers, which tells you who will be affected by a change.

| Stage | Key activity | Output |
|---|---|---|
| Design | Resources, contract, errors, security | OpenAPI document |
| Build | Implement against the contract | Service code |
| Test | Functional, contract, security, load tests | Test reports |
| Publish | Gateway policies, portal, keys | Live, documented API |
| Monitor | Usage, latency, errors, consumers | Dashboards, alerts |
| Version | New version for breaking changes | v2 alongside v1 |
| Deprecate | Announce end of support; no new features | Migration notice |
| Retire | Switch off | Old version removed |

**Common mistakes**
- Treating deprecation as removal. A deprecated API still works; a retired one does not.
- Skipping monitoring, then not knowing which partners still use v1 before retiring it.

**Exam takeaways**
- Design → build → test → publish → monitor → version → deprecate → retire.
- Deprecated = still running, frozen, scheduled to go; retired = switched off (SRC-385).

---

### Unit 2 comparisons

| Pair | A | B | Quick test |
|---|---|---|---|
| Offset vs cursor pagination | Page number / offset; can jump | Pointer after last item; stable on changing data | Do new rows arrive while paging? |
| URI vs header versioning | Visible, cache-friendly | Clean URLs; needs cache care | Is the version in the URL? |
| Breaking vs non-breaking change | Remove, rename, retype | Add optional field or endpoint | Would an existing client fail? |
| API key vs OAuth 2.0 token | Static app identifier | Short-lived, scoped, revocable token | Does it expire and carry scopes? |
| Basic auth vs bearer token | Password every call | Token, no password | Is the password sent? |
| Token bucket vs leaky bucket | Bursts up to capacity | Constant output rate | Can 20 calls go through at once? |
| Throttling vs quota | Requests per second | Requests per month | Short-term speed or total volume? |
| 429 vs 503 | This client is over its limit | Service unavailable to everyone | Is it about one client? |
| Deprecate vs retire | Still works, frozen | Switched off | Does a call still succeed? |

### Unit 2 misconceptions checklist

- [ ] "Use verbs in URIs to be clear." The method is the verb; URIs are nouns.
- [ ] "OpenAPI is a framework." It is a description format (JSON/YAML).
- [ ] "Every change needs a new version." Only breaking changes.
- [ ] "Base64 protects Basic-auth passwords." It is an encoding; TLS is required.
- [ ] "Token bucket and leaky bucket are the same." One allows bursts; the other smooths them.
- [ ] "Deprecated means removed." It still runs until retirement.

### Banking applications `[ILLUSTRATIVE]`

- Partner APIs: mutual TLS plus OAuth 2.0 client credentials with narrow scopes; per-partner quotas linked to agreements and per-second throttles to protect the core.
- Statement API: cursor pagination over transactions; date filters; RFC 9457 errors with stable `type` URIs.
- Versioning: `/v1/` and `/v2/` run together for an announced migration window, with usage monitoring to contact partners still on v1.
- Developer portal: OpenAPI documents, sandbox with mock data, and key or client registration.

### Unit 2 revision summary

1. Nouns, plurals, IDs in path; `limit`/`offset` or cursor; filter and sort in query; RFC 9457 problem details (SRC-372, SRC-382).
2. OpenAPI 3.1.1: language-agnostic JSON/YAML contract with paths, components and security schemes; Swagger = original name and tools (SRC-371).
3. Versioning by URI, query, header or media type; new version only for breaking changes; parallel run then deactivate (SRC-372, SRC-385).
4. API keys (app identity), Basic (Base64, TLS needed), bearer/JWT (possession, short-lived), OAuth 2.0 (delegated, scoped), mTLS (client certificate, token binding) (SRC-387, SRC-364, SRC-360, SRC-388, SRC-023).
5. Fixed/sliding windows, token bucket (bursts), leaky bucket (smoothing); 429 + `Retry-After`; backoff with jitter (SRC-373, SRC-071, SRC-070).
6. Lifecycle: design → build → test → publish → monitor → version → deprecate → retire (SRC-385).

---
## Unit 3. Enterprise integration, API gateways, service-oriented architecture and message queues (S3.B.3)

**Official bullet (verbatim, SRC-001):** "Enterprise integration, API gateways, service-oriented architecture and message queues"

### Unit learning objectives

By the end of this unit you should be able to:

1. Compare point-to-point, hub-and-spoke, ESB and API-led integration, and judge which fits a bank's landscape.
2. Explain SOA, service contracts and the ESB, and contrast SOA with microservices.
3. List what an API gateway does and the risks it brings.
4. Distinguish point-to-point queues from publish-subscribe topics.
5. Explain at-most-once, at-least-once and exactly-once delivery, message ordering and dead-letter queues.
6. Recognise common brokers and the basic Enterprise Integration Patterns vocabulary.

### The big picture

```mermaid
flowchart LR
    subgraph Channels
      MB[Mobile app] --- IB[Internet banking] --- BR[Branch system]
    end
    Channels -->|synchronous API calls| GW[API gateway]
    GW --> PS[Process / domain services]
    PS --> CBS[(Core banking)]
    PS --> LOS[(Loan origination)]
    PS -->|publish event| BK[[Message broker: queues and topics]]
    BK --> FR[Fraud scoring]
    BK --> NT[Notifications]
    BK --> DW[(Data warehouse)]
```

`[EXPLANATION]` A large bank runs hundreds of applications: core banking, cards, loans, CRM, treasury, payment switches, regulatory reporting and now ML services. **Enterprise integration** is how they exchange data and trigger each other reliably. Two modes appear throughout this unit: **synchronous** request-reply through APIs (the caller waits for the answer) and **asynchronous** messaging through a broker (the sender hands over a message and carries on).

---

### Lesson 3.1 · S3.B.3.01 · Enterprise integration styles: point-to-point, hub-and-spoke, ESB, API-led connectivity (system/process/experience APIs) · `EXPLICIT` · P1 · max L5 · banking context

**Learning objectives**
- Describe each integration style and its main weakness.
- Explain the three API-led layers.
- Judge which style suits a given landscape.

**Concept**

`[FACT · SRC-376]` The Enterprise Integration Patterns catalogue (Hohpe and Woolf) names four basic integration styles: **file transfer**, **shared database**, **remote procedure invocation** and **messaging**. It also describes a **Message Broker**, a central component that receives messages from many senders and routes them to the right destinations, so senders and receivers need not know each other; this is the hub-and-spoke idea.

`[FACT · SRC-374]` Salesforce Trailhead (vendor training, MuleSoft) describes **API-led connectivity** as organising APIs into three layers: **system APIs** "connect directly to core systems like databases, ERPs, or CRMs"; **process APIs** "orchestrate and process data from multiple System APIs and other Process APIs"; **experience APIs** "deliver data in formats optimized for user interfaces or devices". It presents the approach as moving away from rigid point-to-point connections towards a modular architecture in which teams can reuse existing APIs.

`[EXPLANATION]`

| Style | How it works | Strength | Weakness |
|---|---|---|---|
| Point-to-point | Each pair of systems has its own direct link | Quick for 2–3 systems | Links grow roughly as n(n−1)/2; tangled, hard to change |
| Hub-and-spoke | Every system connects once to a central hub that routes and transforms | Fewer links; central control | Hub is a bottleneck and single point of failure |
| ESB (enterprise service bus) | A bus/middleware layer providing routing, transformation, protocol bridging and orchestration for services | Standard place for integration logic; protocol mediation | Can become a heavy, central bottleneck owned by one team |
| API-led connectivity | Layered, reusable APIs: system → process → experience | Reuse; channels decoupled from core systems | Needs governance; more APIs to manage |

`[DERIVED]` With point-to-point links among n systems where every pair talks, the number of links is n(n−1)/2: 10 systems need up to 45 links, 20 systems up to 190. With a hub, n systems need n links (10 or 20).

**Worked example (L5 judgement)** `[ILLUSTRATIVE]`

A bank has a core-banking system, a CRM and a loan system. The mobile team, the branch team and a new chatbot all need "customer 360" data. Point-to-point: each channel builds its own links to all three back ends (9 links, with duplicated logic). API-led: one **system API** per back end (3), one **process API** "Customer 360" that combines them, and one thin **experience API** per channel. A fourth channel later reuses the process API instead of building three new links. The trade-off is more governance (ownership, versioning) for each API layer.

**Common mistakes**
- Treating ESB and API gateway as the same thing. An ESB does deep integration logic (transformation, orchestration, protocol bridging) inside the enterprise; a gateway (Lesson 3.3) is mainly a front door for API traffic.
- Thinking API-led means "no middleware". It is a way of layering and reusing APIs, often built on integration platforms.

**Exam takeaways**
- Point-to-point grows as n(n−1)/2; hub-and-spoke/broker centralises routing; ESB adds transformation and orchestration on a shared bus.
- API-led: system APIs (unlock core systems) → process APIs (combine, business logic) → experience APIs (per channel) (SRC-374).

---

### Lesson 3.2 · S3.B.3.03 · Service-oriented architecture: services, contracts, ESB; SOA vs microservices · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Define SOA, a service and a service contract.
- Contrast SOA with microservices on scope, data, communication and governance.

**Concept**

`[EXPLANATION]` **Service-oriented architecture (SOA)** builds enterprise applications from **services**: reusable business capabilities (for example "Get customer", "Post transaction") exposed through formal **contracts** (often WSDL with SOAP, Lesson 1.5) and typically connected through an **ESB**. Services are meant to be reused across the enterprise and are often coarse-grained and shared by many applications.

`[FACT · SRC-067]` Martin Fowler and James Lewis describe **microservices** as small services, each running in its own process, independently deployable, and usually each managing its own database.

`[FACT · SRC-376]` The EIP catalogue includes a **Message Bus** pattern, a combination of a common data model, common command set and messaging infrastructure that lets separate applications work together while staying decoupled; an ESB is a product-style realisation of this idea.

`[EXPLANATION]`

| Aspect | SOA | Microservices |
|---|---|---|
| Scope | Enterprise-wide integration and reuse | One application or product, split into small services |
| Service size | Often coarse-grained, shared | Fine-grained, one bounded business capability |
| Data | Often shared enterprise databases | Database per service |
| Communication | Commonly SOAP/WSDL via an ESB with central logic | Lightweight REST/gRPC or events; "smart endpoints", simple pipes |
| Governance | Central standards and shared contracts | Decentralised; each team owns its service |
| Deployment | Services often deployed together on shared middleware | Each service deployed independently |

`[EXPLANATION]` Microservices are often described as a refinement of SOA's service idea that pushes integration logic out of the central bus and into the services themselves.

**Worked example (L4 analysis)** `[ILLUSTRATIVE]`

A bank's ESB holds transformation and routing logic for 60 services, owned by one middleware team. Every change to a loan rule needs an ESB release, so the loan team waits weeks. Moving the loan product to microservices lets the loan team change and deploy its own services, but the bank now needs service discovery, distributed monitoring and data-consistency patterns across services (M13). Neither style is simply "better"; the ESB's central control helped standardise older SOAP integrations.

**Common mistakes**
- "SOA and microservices are unrelated." Both build systems from services; they differ in size, data ownership and where integration logic lives.
- "SOA means SOAP." SOAP is common in SOA but not required.

**Exam takeaways**
- SOA = enterprise-wide reusable services with contracts, often via an ESB.
- Microservices = small, independently deployable services, own data, light communication, decentralised (SRC-067).

---

### Lesson 3.3 · S3.B.3.02 · API gateway: routing, authentication, rate limiting, transformation, aggregation, analytics · `EXPLICIT` · P1 · max L3

**Learning objectives**
- List the main functions of an API gateway.
- Identify a gateway's risks and mitigations.

**Concept**

`[FACT · SRC-377]` Microsoft's microservices guidance (vendor guidance, applies generally) describes an API gateway as sitting between clients and services, acting as a reverse proxy, and groups its functions into patterns: **gateway routing** (route requests to back-end services through one endpoint), **gateway aggregation** (combine several back-end calls into one client request to reduce chattiness), and **gateway offloading** (move shared concerns out of individual services, such as authentication, SSL/TLS termination, rate limiting and throttling, logging and monitoring, response caching, IP allow/deny lists and request validation).

`[EXPLANATION]` Functions named in the package, with examples:

| Function | What it does | Example |
|---|---|---|
| Routing | Sends `/loans/*` to the loan service, `/cards/*` to cards | One public hostname for many services |
| Authentication | Validates tokens, keys or client certificates before traffic reaches services | Reject a request with an expired JWT (401) |
| Rate limiting | Applies per-client throttles and quotas (Unit 2) | 429 with `Retry-After` |
| Transformation | Changes formats or protocols | Exposes a SOAP back end as REST/JSON |
| Aggregation | Combines calls | One "dashboard" call gathers accounts, cards and offers |
| Analytics | Records usage, latency and errors per API and client | Partner usage reports, alerts |

`[EXPLANATION]` Risks: the gateway is on every request, so it can become a **single point of failure** and a **bottleneck** (mitigate with redundancy across zones, autoscaling and health checks), and putting business logic in it makes it a mini-ESB that every team must change (keep it to cross-cutting concerns). The Microsoft page read for this module does not discuss these risks; this paragraph is the author's explanation.

**Common mistakes**
- Putting business rules (for example loan eligibility) in the gateway. The gateway handles cross-cutting concerns; business logic stays in services.
- Assuming that once the gateway authenticates, back-end services need no authorisation checks. Services must still check what this caller may do (M16).

**Exam takeaways**
- Gateway = single entry point: routing, authentication, rate limiting, transformation, aggregation, analytics (SRC-377).
- Risks: single point of failure and bottleneck; keep business logic out.

---

### Lesson 3.4 · S3.B.3.04 · Message queues: producer/consumer, point-to-point queues vs publish-subscribe topics · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Explain producer, consumer, queue, topic and broker.
- Choose between a point-to-point queue and a publish-subscribe topic for a scenario.

**Concept**

`[FACT · SRC-376]` The EIP catalogue defines a **Point-to-Point Channel**, which ensures that only **one receiver** consumes any given message, and a **Publish-Subscribe Channel**, which delivers a copy of each message to **every subscriber**.

`[FACT · SRC-072]` AWS's pub/sub overview (vendor guidance): in publish-subscribe messaging, a message published to a topic is received by **all** subscribers to that topic; in a message **queue**, messages are stored until they are processed and each message is processed once, by one consumer.

`[EXPLANATION]` A **producer** sends messages; a **consumer** receives them; a **broker** stores and forwards them. Messaging **decouples** systems in time (the consumer can be down; messages wait) and in load (a queue absorbs spikes; consumers work at their own pace). Adding more consumers to a queue spreads the work (competing consumers); adding more subscribers to a topic gives each one its own copy.

| | Point-to-point queue | Publish-subscribe topic |
|---|---|---|
| Who gets each message | Exactly one consumer | Every subscriber |
| Purpose | Distribute work | Broadcast an event |
| Adding consumers | Shares the load | Adds a new independent receiver |
| Banking example | Queue of cheque images, processed by a pool of OCR workers | "Payment completed" event to fraud, SMS alerts, rewards and analytics |

**Worked example (L4 analysis)** `[ILLUSTRATIVE]`

A "loan disbursed" event must reach accounting, the SMS service and the data warehouse. If it is put on a single queue read by all three, each message goes to only one of them, so two systems miss every message. A topic with three subscriptions gives each its own copy. Within the SMS service, which runs four instances, a queue (or a consumer group) makes sure each SMS is sent by only one instance, not four times.

**Common mistakes**
- Using a queue when several different systems each need the message.
- Thinking messaging is only for speed. Its main value is decoupling and buffering.

**Exam takeaways**
- Queue: one consumer per message (work distribution). Topic: every subscriber gets a copy (broadcast) (SRC-376, SRC-072).
- Messaging decouples producers and consumers in time and load.

---

### Lesson 3.5 · S3.B.3.05 · Delivery guarantees (at-most-once, at-least-once, exactly-once), ordering, dead-letter queues · `IMPLIED` · P2 · max L4

**Learning objectives**
- Define the three delivery guarantees and what causes each.
- Explain message ordering limits and the purpose of a dead-letter queue.

**Concept**

`[FACT · SRC-375]` Confluent's Apache Kafka documentation (Kafka-specific, but the definitions are general) defines: **at most once**, messages may be lost but are never redelivered; **at least once**, messages are never lost but may be redelivered; **exactly once**, each message is delivered once and only once. If a consumer **commits its position before processing** and then crashes, the message is skipped (at most once). If it **processes first and commits after**, a crash between the two causes reprocessing (at least once). It states that Kafka's default is at-least-once, and that exactly-once needs extra features: an **idempotent producer** (so retries do not write duplicates) and **transactions**. Kafka guarantees ordering only **within a partition**.

`[FACT · SRC-376]` The EIP catalogue describes a **Dead Letter Channel**, where the messaging system moves a message it cannot deliver or process; **Guaranteed Delivery**, where the system persists messages so they survive a crash; and an **Idempotent Receiver**, which can safely receive the same message more than once.

`[EXPLANATION]` Because at-least-once is the common practical guarantee, consumers should be **idempotent**: processing the same message twice must have the same effect as once (for example, by storing processed message IDs and ignoring repeats). A **dead-letter queue (DLQ)** catches "poison" messages that keep failing (bad format, missing reference data) after a set number of retries, so they do not block the rest of the queue; operations staff inspect and replay or discard them.

| Guarantee | Loss possible? | Duplicates possible? | Typical cause | Fit |
|---|---|---|---|---|
| At most once | Yes | No | Commit before processing | Telemetry where loss is acceptable |
| At least once | No | Yes | Process, then commit; retries | Most business events, with idempotent consumers |
| Exactly once | No | No (within the system) | Idempotent producer + transactions | Financial postings inside one platform |

**Worked example (L4 analysis)** `[ILLUSTRATIVE]`

A consumer credits interest to accounts from a queue. It processes a message, credits ₹120, then crashes before acknowledging. The broker redelivers, and a naive consumer credits ₹120 again. Fix: keep a table of processed message IDs and skip any already seen (idempotent receiver), or make the posting itself keyed by a unique transaction reference that the core system rejects if repeated. A malformed message that fails five times goes to the DLQ instead of blocking every later credit.

**Common mistakes**
- Assuming "exactly once" is free and universal. It needs specific broker features and usually holds only inside that system; side effects outside (an SMS, an external API call) still need idempotency.
- Expecting global ordering across partitions or multiple consumers.

**Exam takeaways**
- At most once: may lose. At least once: may duplicate (default in many systems). Exactly once: idempotent producer + transactions (SRC-375).
- Ordering is per partition/queue; DLQ isolates poison messages; idempotent consumers handle redelivery (SRC-376).

---

### Lesson 3.6 · S3.B.3.06 · Broker examples: Apache Kafka, RabbitMQ, IBM MQ, ActiveMQ · `IMPLIED` · P2 · max L2 · banking context

**Learning objectives**
- Recognise the named brokers and the broad style of each.

**Concept**

`[FACT · SRC-375]` Kafka's documentation describes consumers tracking their **position (offset)** in a partition, an idempotent producer and transactions, and ordering within a partition: Kafka stores messages in partitioned logs that consumers read at their own position.

`[EXPLANATION]` Broad characterisation of each product (general industry knowledge, not from a single inspected source; check each product's documentation before relying on details):

| Broker | Style | Typical use |
|---|---|---|
| Apache Kafka | Distributed, partitioned, durable **log**; consumers track offsets and can replay | High-volume event streaming, transaction feeds to analytics and fraud models |
| RabbitMQ | General-purpose message broker with exchanges routing to queues | Task queues, flexible routing |
| IBM MQ | Long-established enterprise message queuing product | Reliable, transactional messaging with mainframes and core banking |
| Apache ActiveMQ | Open-source broker supporting Java messaging (JMS) | Java enterprise applications |

`[EXPLANATION]` The key distinction for the exam: **Kafka is log-based** (messages are kept for a retention period and can be re-read by many consumer groups), while classic queue brokers usually **remove** a message once it is acknowledged.

**Common mistakes**
- Thinking Kafka deletes a message as soon as one consumer reads it. Messages stay for the retention period; each consumer group keeps its own offset.

**Exam takeaways**
- Kafka = partitioned durable log, replay, streaming. RabbitMQ, IBM MQ, ActiveMQ = classic message brokers/queues.

---

### Lesson 3.7 · S3.B.3.07 · Enterprise Integration Patterns vocabulary (message channel, router, translator, aggregator) · `IMPLIED` · P2 · max L2

**Learning objectives**
- Define the core EIP terms and recognise them in a description.

**Concept**

`[FACT · SRC-376]` The Enterprise Integration Patterns catalogue (Hohpe and Woolf, 2003; online catalogue) gives a shared vocabulary for messaging solutions. Core terms:
- **Message channel**: the virtual pipe that connects a sender and a receiver.
- **Message**: the packet of data sent through a channel (header plus body).
- **Message router**: consumes a message from one channel and republishes it to a different channel depending on conditions.
- **Message translator**: converts a message from one data format to another.
- **Splitter**: breaks one message containing several elements into separate messages.
- **Aggregator**: collects and stores related messages until a complete set has arrived, then publishes a single combined message.
- **Message endpoint**: the code that connects an application to a messaging channel.

`[EXPLANATION]` These names appear in integration products and in exam questions as plain descriptions. Recognise the pattern from the behaviour: "converts the partner's XML into our JSON" = translator; "waits for all three credit-bureau responses and combines them" = aggregator; "sends card messages to the card queue and loan messages to the loan queue" = router (content-based router, Unit 4).

**Common mistakes**
- Confusing aggregator (many → one) with splitter (one → many).
- Confusing router (chooses where a message goes) with translator (changes what it looks like).

**Exam takeaways**
- Channel = pipe; router = where; translator = format; splitter = one→many; aggregator = many→one (SRC-376).

---

### Unit 3 comparisons

| Pair | A | B | Quick test |
|---|---|---|---|
| Point-to-point vs hub-and-spoke | Direct pairwise links | Everything through a central hub | How many links for n systems? |
| ESB vs API gateway | Deep integration: transform, orchestrate, bridge protocols | Front door: route, authenticate, limit, observe | Does it hold integration logic? |
| SOA vs microservices | Enterprise reuse, shared contracts, ESB | Small, independent, own data | Who owns the data and the deployment? |
| System vs process vs experience API | Unlocks a core system | Combines and applies business logic | Shapes data for one channel |
| Queue vs topic | One consumer per message | Every subscriber gets a copy | Should several systems each see it? |
| At-least-once vs at-most-once | Never lost, may duplicate | Never duplicated, may lose | Commit after or before processing? |
| Kafka vs classic queue broker | Retained log, replay by offset | Removed on acknowledgement | Can a new consumer read last week's messages? |
| Splitter vs aggregator | One → many | Many → one | Direction of the change |

### Unit 3 misconceptions checklist

- [ ] "A gateway replaces service-level authorisation." Services still check permissions.
- [ ] "ESB = API gateway." Different jobs.
- [ ] "SOA means SOAP." Common, not required.
- [ ] "A queue broadcasts to every consumer." That is a topic.
- [ ] "Exactly-once is the default everywhere." At-least-once is common; consumers must be idempotent.
- [ ] "Kafka deletes messages when read." It retains them for a period.

### Banking applications `[ILLUSTRATIVE]`

- API-led layer over core banking: system APIs for CBS, cards and loans; a "customer 360" process API; experience APIs for mobile, branch and chatbot.
- API gateway in front of all channel and partner APIs: token validation, mutual TLS for partners, throttling and usage analytics.
- Event backbone: "transaction posted" events on a topic consumed by fraud scoring, SMS alerts, rewards and the data lake, with a DLQ for malformed events.
- Older SOAP services on an ESB, gradually wrapped as REST system APIs.

### Unit 3 revision summary

1. Styles: point-to-point (n(n−1)/2 links), hub-and-spoke/broker, ESB, API-led system → process → experience (SRC-376, SRC-374).
2. SOA: reusable enterprise services, contracts, ESB; microservices: small, independent, own data (SRC-067).
3. Gateway: routing, aggregation, offloading (auth, TLS termination, rate limits, logging, caching); watch SPOF and bottleneck (SRC-377).
4. Queue = one consumer; topic = all subscribers (SRC-376, SRC-072).
5. At most / at least / exactly once; commit order; idempotent producer and transactions; per-partition order; DLQ; idempotent receiver (SRC-375, SRC-376).
6. Kafka = durable partitioned log; RabbitMQ, IBM MQ, ActiveMQ = classic brokers.
7. EIP vocabulary: channel, router, translator, splitter, aggregator, endpoint (SRC-376).

---
## Unit 4. Data transformation, validation, routing, orchestration and event-driven integration (S3.B.4)

**Official bullet (verbatim, SRC-001):** "Data transformation, validation, routing, orchestration and event-driven integration"

### Unit learning objectives

By the end of this unit you should be able to:

1. Explain format conversion and field mapping, and why a canonical data model reduces translation work.
2. Recognise ISO 8583 and ISO 20022 and what each is used for.
3. Distinguish validation from enrichment and place each in a message flow.
4. Tell a content-based router from a message filter and a recipient list.
5. Compare orchestration with choreography and choose one for a process.
6. Explain events, brokers, webhooks and event sourcing at awareness level.

### The big picture

```mermaid
flowchart LR
    IN[Incoming message: partner XML] --> V{Validate}
    V -->|invalid| DLQ[[Reject / dead-letter]]
    V -->|valid| T[Translate to canonical JSON]
    T --> E[Enrich: add customer segment, branch code]
    E --> R{Content-based router}
    R -->|loan| L[Loan service]
    R -->|card| C[Card service]
    R -->|high value| A[Recipient list: AML + core]
```

`[EXPLANATION]` Unit 3 decided **how** systems are connected. This unit is about **what happens to a message on the way**: it is checked, converted into the shape the receiver understands, given missing data, sent to the right place, and coordinated with other steps of a business process.

---

### Lesson 4.1 · S3.B.4.01 · Data transformation and mapping: format conversion (XML<->JSON), canonical data model · `EXPLICIT` · P1 · max L2 · banking context

**Learning objectives**
- Explain format conversion and field mapping.
- State the benefit of a canonical data model.

**Concept**

`[FACT · SRC-376]` The EIP catalogue describes a **Message Translator**, which converts a message from one data format to another, and a **Canonical Data Model**, a common, application-independent data format that each application translates to and from, so applications that use different formats need fewer translators.

`[EXPLANATION]` Transformation has two layers: **format conversion** (XML ↔ JSON ↔ CSV ↔ fixed-width records) and **mapping** (field `CUST_NM` becomes `customerName`; date `05/12/2026` becomes `2026-12-05`; code `SB` becomes `SAVINGS`). XML attributes, namespaces and repeated elements have no single JSON equivalent, so XML→JSON conversion needs explicit rules (for example, does `<amt currency="INR">500</amt>` become `{"amt": 500, "currency": "INR"}` or `{"amt": {"value": 500, "currency": "INR"}}`?).

`[DERIVED]` Without a canonical model, n systems that all exchange data may need up to n(n−1) one-way translators (each ordered pair); with a canonical model each needs two (to and from canonical), so 2n. For 8 systems: up to 56 versus 16.

**Worked example** `[ILLUSTRATIVE]`

| Core banking (fixed-width) | Canonical JSON | CRM (XML) |
|---|---|---|
| `CUSTNO=00012345` | `"customerId": "12345"` | `<CustomerID>12345</CustomerID>` |
| `DOB=05121990` | `"dateOfBirth": "1990-12-05"` | `<BirthDate>1990-12-05</BirthDate>` |
| `ACTYP=SB` | `"accountType": "SAVINGS"` | `<AcctType>Savings</AcctType>` |

**Common mistakes**
- Thinking XML ↔ JSON conversion is always lossless and automatic.
- Thinking a canonical model is a database. It is an agreed **message** format.

**Exam takeaways**
- Translator converts formats; mapping renames and reformats fields (SRC-376).
- Canonical data model: each system translates to/from one shared format (2n instead of up to n(n−1) translators).

---

### Lesson 4.2 · S3.B.4.02 · Banking message standards awareness: ISO 8583, ISO 20022 · `IMPLIED` · P2 · max L2 · banking context

**Learning objectives**
- State what ISO 8583 and ISO 20022 cover.
- Tell them apart.

**Concept**

`[FACT · SRC-383]` ISO 8583 (edition 3, 2023) is titled "Financial-transaction-card-originated messages — Interchange message specifications". It provides a common interface for exchanging **card-originated** financial transaction messages between acquirers and card issuers, and defines message structure and format, including data types. Specific message, field and value definitions come from its maintenance agency. It does not cover how messages are transported or how settlement takes place.

`[FACT · SRC-378]` ISO 20022 is described by its registration authority's site as a single standardisation approach (methodology, process and repository) used by financial standards initiatives. It is maintained under ISO technical committee TC68. Messages are modelled independently of syntax and can be expressed in **XML** (and ASN.1). It covers business domains including **payments**, securities, trade services, cards and foreign exchange.

`[EXPLANATION]`

| | ISO 8583 | ISO 20022 |
|---|---|---|
| Domain | Card transactions (ATM, POS authorisation and related messages) | Broad financial messaging: payments, securities, trade, cards, FX |
| Format | Compact message with a type indicator and numbered data fields marked in a bitmap | Rich, structured data model, usually XML |
| Data richness | Limited, fixed fields | Rich, structured remittance and party data |
| Example use | A card swipe at a POS terminal is authorised by the issuer | Bank-to-bank credit transfers and payment status reports |

`[EXPLANATION]` Many payment systems around the world are moving their messaging to ISO 20022 because its structured data helps screening, reconciliation and analytics. This module does not state which Indian systems use which standard; check current RBI or NPCI material if needed.

**Common mistakes**
- Swapping them: ISO 8583 is the card-transaction standard; ISO 20022 is the broad, XML-based financial messaging standard.

**Exam takeaways**
- ISO 8583 = card-originated transaction messages between acquirer and issuer (SRC-383).
- ISO 20022 = common methodology and data model for financial messages, usually XML; payments, securities, trade, cards, FX (SRC-378).

---

### Lesson 4.3 · S3.B.4.03 · Validation and enrichment of messages · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Distinguish validation from enrichment.
- Give examples of each in a payment flow.

**Concept**

`[FACT · SRC-376]` The EIP catalogue describes a **Content Enricher**, which accesses an external data source to add missing information to a message, and a **Content Filter**, which removes unneeded data from a message.

`[EXPLANATION]` **Validation** checks that a message is acceptable before it is processed: **syntactic** validation (well-formed JSON or XML, matches the JSON Schema or XSD, mandatory fields present, correct types and lengths) and **semantic/business** validation (amount positive, IFSC code exists, account active, value date not in the past). Invalid messages are rejected with a clear error (for an API, 400 or 422) or sent to a dead-letter queue for review. **Enrichment** adds data the receiver needs but the sender did not provide, for example looking up the customer's segment, branch code or risk rating from a master-data service.

| | Validation | Enrichment |
|---|---|---|
| Question | Is this message acceptable? | What extra data does the receiver need? |
| Changes the message? | No (accept or reject) | Yes (adds fields) |
| Example | Reject a payment with a malformed IFSC | Add the beneficiary bank name from the IFSC directory |
| On failure | Reject / DLQ | Retry lookup or flag |

`[EXPLANATION]` Validate **early** (at the gateway or first integration step) so bad data does not travel through every system, and validate again at the service that owns the business rule, because it alone knows the current state (for example, the account's status).

**Common mistakes**
- Confusing enrichment (adds data) with transformation (changes format) or validation (checks data).
- Relying only on client-side validation; it can be bypassed (M15 secure input handling).

**Exam takeaways**
- Validation = check (syntax and business rules) and reject bad messages; enrichment = add missing data from another source (SRC-376).

---

### Lesson 4.4 · S3.B.4.04 · Routing: content-based router, message filter, recipient list · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Define the three routing patterns.
- Recognise which one a description uses.

**Concept**

`[FACT · SRC-376]` The EIP catalogue describes:
- **Content-Based Router**: examines the message content and routes it to **one** of several channels depending on data in the message.
- **Message Filter**: lets a message through only if it meets given criteria, and **discards** the rest.
- **Recipient List**: inspects a message, determines a **list of recipients**, and forwards the message to **each** of them.

`[EXPLANATION]`

| Pattern | Inputs → outputs | Banking example |
|---|---|---|
| Content-based router | One message → exactly one of several destinations | `productType = LOAN` → loan queue; `CARD` → card queue |
| Message filter | One message → passed on or dropped | Only transactions above ₹10 lakh go to the high-value monitoring channel |
| Recipient list | One message → several chosen destinations | A high-value transfer goes to core banking **and** AML screening **and** the audit store |

`[EXPLANATION]` Recipient list vs publish-subscribe topic: a recipient list **decides per message** which recipients get it; a topic delivers every message to every current subscriber.

**Common mistakes**
- Treating a filter as a router: a filter has one output and drops the rest.
- Treating a recipient list as a topic: a recipient list chooses recipients for each message.

**Exam takeaways**
- Router = one of many; filter = pass or drop; recipient list = several chosen per message (SRC-376).

---

### Lesson 4.5 · S3.B.4.05 · Orchestration vs choreography · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Explain orchestration and choreography.
- Choose one for a business process and state the trade-off.

**Concept**

`[FACT · SRC-073]` Microsoft's Choreography pattern page (vendor guidance) contrasts an **orchestrator**, a central component that tells each service what to do and in what order and handles failures, with **choreography**, in which each service publishes and subscribes to events and decides by itself what to do when an event arrives, with **no central coordinator**. It notes that a central orchestrator can become a bottleneck and a coupling point, while choreography makes the overall flow harder to see and monitor.

`[EXPLANATION]`

| | Orchestration | Choreography |
|---|---|---|
| Control | Central orchestrator (workflow engine, process API) | Distributed; each service reacts to events |
| Communication | Usually commands / API calls | Usually events through a broker |
| Visibility of the process | High: the flow is in one place | Low: the flow is spread across services |
| Coupling | Services coupled to the orchestrator | Services coupled only to event formats |
| Error handling | Central: retries, compensation in one place | Each service handles its own; needs good tracing |
| Change | Edit the orchestrator | Add a new subscriber without touching others |
| Analogy | Conductor and orchestra | Dancers reacting to each other |

**Worked example (L4 analysis)** `[ILLUSTRATIVE]`

**Loan origination** has strict ordered steps (KYC → bureau check → scoring → underwriter approval → sanction letter → disbursement), regulatory audit needs and human approvals: orchestration fits, because the process state, deadlines and compensations sit in one auditable place. **"Account opened" follow-ups** (welcome SMS, debit-card issue, CRM update, marketing segment) are independent reactions: choreography fits, because a new team can subscribe to the event without changing the account service. A bank often uses both in one landscape.

**Common mistakes**
- "Choreography is always better because it is decoupled." It makes long, ordered, audited processes hard to follow.
- "Orchestration needs a separate product." A process API or a service can act as orchestrator.

**Exam takeaways**
- Orchestration = central controller, visible flow, central error handling. Choreography = events, no central controller, loose coupling, harder end-to-end view (SRC-073).
- Ordered, audited processes lean orchestration; independent reactions lean choreography.

---

### Lesson 4.6 · S3.B.4.06 · Event-driven integration: events, brokers, webhooks, event sourcing awareness · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Define an event and explain event-driven integration.
- Explain webhooks and how receivers verify them.
- Describe event sourcing at awareness level.

**Concept**

`[EXPLANATION]` An **event** is a record that something **has happened** ("PaymentCompleted", "AddressChanged"), named in the past tense. In **event-driven integration** producers publish events to a broker; interested consumers subscribe and react (Lesson 3.4). Contrast a **command**, which asks a specific receiver to **do** something ("SendStatement").

`[FACT · SRC-072]` In publish-subscribe messaging, messages published to a topic are received by all its subscribers, which lets producers and consumers stay decoupled.

`[FACT · SRC-386]` GitHub's webhook documentation (vendor documentation) describes delivering an **HTTP POST** payload to a receiver's configured URL when a subscribed event occurs. It advises receivers to **validate the signature** before processing: GitHub sends an HMAC SHA-256 hex digest of the payload, computed with a shared **secret**, in the `X-Hub-Signature-256` header; the receiver recomputes it and compares using a **constant-time** comparison, never a plain `==`. The secret should be random, high-entropy and never hard-coded.

`[FACT · SRC-391]` Martin Fowler (2005) defines **event sourcing** as capturing all changes to an application's state as a **sequence of events**. State can be rebuilt by replaying the event log from empty (complete rebuild), and the state at any past point in time can be found by replaying events up to that moment (temporal query).

`[EXPLANATION]` **Webhook vs polling.** With polling, the client asks "anything new?" every few seconds, wasting calls and adding delay. With a webhook, the provider calls the client's URL when the event happens. Receivers must still verify the signature, respond quickly (do the heavy work asynchronously) and handle repeated deliveries idempotently.

`[EXPLANATION]` **Event sourcing and banking.** A bank ledger is naturally event-sourced: the balance is derived from the sequence of postings, and an auditor can reconstruct the balance on any past date. Event sourcing is an awareness topic here; it adds complexity (event versioning, rebuilding projections) and is not needed for every service.

**Common mistakes**
- Accepting webhook calls without verifying the signature; anyone who learns the URL could send fake events.
- Confusing event sourcing (store state as events) with event-driven integration (communicate through events). A system can use either without the other.

**Exam takeaways**
- Event = something that happened; producers publish, subscribers react through a broker (SRC-072).
- Webhook = provider POSTs to your URL on an event; verify the HMAC signature with constant-time comparison (SRC-386).
- Event sourcing = state as an append-only sequence of events; rebuild and temporal queries (SRC-391).

> **Optional · Beyond syllabus · S3.B.4.07 · Saga pattern for distributed transactions** · ENRICHMENT · P4 · recognition only (max L2)
>
> This topic is **beyond the DM syllabus** (classified ENRICHMENT in the package). It is **not required for DM readiness**, carries no DM practice questions, and is excluded from the readiness score.
>
> `[EXPLANATION]` When one business transaction spans several services, each with its own database (microservices), a single database transaction cannot cover them all. A **saga** splits the work into a sequence of local transactions; if a later step fails, earlier steps are undone by **compensating transactions** (for example, "release the funds hold" after "place funds hold" when the transfer fails). A saga can be coordinated by an orchestrator or by choreography (Lesson 4.5).
> Recognition-level takeaway: saga = local transactions + compensations instead of one distributed transaction.

---

### Unit 4 comparisons

| Pair | A | B | Quick test |
|---|---|---|---|
| Transformation vs enrichment | Change format or field names | Add missing data from another source | Is new information added? |
| Validation vs enrichment | Accept or reject | Add fields | Can the step reject the message? |
| ISO 8583 vs ISO 20022 | Card transaction messages | Broad financial messaging, XML | Card swipe or bank-to-bank payment? |
| Router vs filter | One of several outputs | Pass or drop | How many outputs? |
| Recipient list vs topic | Recipients chosen per message | All subscribers, always | Who decides recipients? |
| Orchestration vs choreography | Central controller | Services react to events | Is there a conductor? |
| Event vs command | Something happened | Do something | Past tense or imperative? |
| Webhook vs polling | Provider pushes on event | Client asks repeatedly | Who starts the call? |
| Event sourcing vs event-driven integration | Store state as events | Communicate via events | Storage or communication? |

### Unit 4 misconceptions checklist

- [ ] "A canonical model is a shared database." It is a shared message format.
- [ ] "ISO 20022 is the card standard." ISO 8583 is the card standard.
- [ ] "A filter routes to many places." It passes or drops.
- [ ] "Choreography is always best." Ordered, audited flows usually need orchestration.
- [ ] "Webhooks are trusted because they arrive at a secret URL." Verify the signature.
- [ ] "Event sourcing and event-driven are the same." Storage pattern vs communication style.

### Banking applications `[ILLUSTRATIVE]`

- Payment hub: validate the incoming payment, translate it to the canonical format, enrich it with customer risk data, route by payment type, and send high-value items to AML screening via a recipient list.
- Card switch: ISO 8583 authorisation messages between acquirers and issuers.
- Loan origination: an orchestrated workflow with human approvals and full audit trail.
- Customer events: "address changed" published once; KYC, CRM and statement services react through choreography.
- Partner callbacks: a fintech receives webhook notifications of payment status and verifies the HMAC signature before acting.

### Unit 4 revision summary

1. Translator and mapping; canonical data model cuts translators from up to n(n−1) to 2n (SRC-376).
2. ISO 8583 = card-originated messages (acquirer ↔ issuer); ISO 20022 = broad XML-based financial messaging (SRC-383, SRC-378).
3. Validation (syntax + business rules, reject) vs enrichment (add data) (SRC-376).
4. Content-based router (one of many), filter (pass/drop), recipient list (several per message) (SRC-376).
5. Orchestration (central) vs choreography (events, no centre) (SRC-073).
6. Events, brokers, webhooks with HMAC verification, event sourcing (SRC-072, SRC-386, SRC-391).

---
## Unit 5. Integration of enterprise applications and AI/ML services through APIs (S3.B.5)

**Official bullet (verbatim, SRC-001):** "Integration of enterprise applications and AI/ML services through APIs"

### Unit learning objectives

By the end of this unit you should be able to:

1. Describe how a deployed model is called through a REST or gRPC serving endpoint, and what a request/response schema contains.
2. List the integration concerns of calling an LLM API (authentication, timeouts, retries, streaming, token limits, cost) and a control for each.
3. Choose between synchronous, asynchronous and batch inference for a use case.
4. Design how an AI service connects to core banking, loan origination, CRM and document management safely.
5. Explain what a model/AI gateway does, including fallback models and routing.

### The big picture

```mermaid
flowchart LR
    CH[Channel or business app: LOS, CRM, chatbot] --> GW[API gateway / AI gateway]
    GW -->|real-time| RT[Model-serving endpoint: fraud score, credit score]
    GW -->|LLM calls: keys, quotas, fallback| LLM[LLM provider or self-hosted LLM]
    BJ[Nightly batch job] -->|batch inference| BS[Batch scoring]
    RT --> DEC[Decision + audit log]
    LLM --> DEC
    BS --> DWH[(Data warehouse / CRM)]
```

`[EXPLANATION]` To the rest of the bank, a model is just another service behind an API. Everything from Units 1–4 applies: contracts, authentication, rate limits, gateways, queues and transformation. What is new is that model calls can be **slow, costly, non-deterministic and token-limited**, and that their outputs feed **regulated decisions**, so integration must add timeouts, fallbacks, cost controls, human review and audit trails.

---

### Lesson 5.1 · S3.B.5.01 · Integrating AI/ML services via APIs: REST/gRPC model-serving endpoints, request/response schemas · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Describe a model-serving endpoint and its health and inference calls.
- Read a model inference request and response schema.

**Concept**

`[FACT · SRC-379]` The Open Inference Protocol (V2), as documented by the KServe project (an open-source model-serving project; other servers implement the same protocol), supports both **HTTP/REST and gRPC**. It defines health endpoints (`v2/health/live` for liveness, `v2/health/ready` for readiness, and a per-model `ready` endpoint), a model **metadata** endpoint (`GET v2/models/<model_name>`), and an **inference** endpoint: `POST v2/models/<model_name>[/versions/<version>]/infer`. Each entry in the request's `inputs` array has a `name`, `shape`, `datatype` and `data`; `outputs` optionally names the output tensors wanted.

`[EXPLANATION]` A request to a credit-risk model:

```json
{
  "inputs": [
    {"name": "features", "shape": [1, 4], "datatype": "FP32",
     "data": [0.42, 35, 0.18, 2]}
  ]
}
```

Reading note: one row (`shape [1, 4]`) of four numeric features. The response returns an `outputs` array in the same style, for example a probability of default. Many teams also wrap such a low-level endpoint in a **business API** (`POST /credit-scores` with named fields such as `incomeToDebt`) so callers never handle raw tensors, and so the input schema can be validated and versioned like any other API (Unit 2).

`[EXPLANATION]` **Health checks matter**: a load balancer or orchestrator sends traffic only to replicas whose readiness check passes (for example, after the model file has loaded), and restarts replicas whose liveness check fails.

**Common mistakes**
- Thinking model serving needs a special protocol. It is ordinary REST or gRPC with a defined schema.
- Skipping input validation because "the model will cope". Wrong shapes or units silently produce wrong scores.

**Exam takeaways**
- Model-serving endpoints expose infer, metadata, liveness and readiness over REST and/or gRPC (SRC-379).
- Request schema: named inputs with shape, datatype and data; wrap in a validated business API.

---

### Lesson 5.2 · S3.B.5.02 · LLM API integration concerns: authentication, timeouts, retries, streaming, token limits, cost control · `IMPLIED` · P2 · max L3

**Learning objectives**
- Name the main integration concerns of calling a hosted LLM API.
- Choose a control for each.

**Concept**

`[FACT · SRC-101]` Anthropic's Messages API reference (provider-specific, `[VERSIONED as of 2026-12-05]`): each request sets `max_tokens`, the maximum number of tokens to generate (the model may stop before reaching it); the response reports **usage** (input and output token counts).

`[FACT · SRC-102]` Anthropic's stop-reason guide (provider-specific): a response's `stop_reason` tells why generation stopped, for example `end_turn` (natural end) or `max_tokens` (the output limit was reached, so the answer may be cut off).

`[FACT · SRC-103]` With `stream=true`, Anthropic's API sends the response incrementally using **server-sent events** (provider-specific; streaming over SSE is common among LLM providers, but check each one's documentation).

`[FACT · SRC-070]` Retries should use exponential backoff with jitter so that many clients do not retry in step.

`[FACT · SRC-071]` 429 Too Many Requests may include a `Retry-After` header.

`[EXPLANATION]` Concerns and controls (general practice; provider details differ):

| Concern | Why it matters | Control |
|---|---|---|
| Authentication | A leaked provider key lets anyone spend the bank's budget and use its account | Keep keys server-side in a secrets vault; never in a mobile app or browser; rotate; call through a gateway |
| Timeouts | LLM calls can take seconds to minutes; a hung call ties up threads | Set connect and read timeouts; use streaming or async for long outputs; show progress in the UI |
| Retries | Transient errors (429, 5xx, timeouts) happen | Retry only retryable errors, with backoff + jitter, honour `Retry-After`, cap attempts; do not retry 400-type errors unchanged |
| Streaming | Users wait less when text appears as it is generated | Stream over SSE to the UI; handle partial output and disconnects |
| Token limits | Input context and output length are limited per model | Count/trim input; set `max_tokens`; check the stop reason for truncation |
| Cost control | Price is per token, so cost grows with prompt and output length and with traffic | Per-team budgets and quotas, caching, shorter prompts, smaller models for simple tasks, batch for non-urgent work, usage monitoring |

**Worked example** `[ILLUSTRATIVE]`

A complaint-summary feature times out at 30 s under load, and the client immediately retries five times, multiplying load and cost. Fixes: stream the summary so the user sees progress; on 429 or 503, back off with jitter and honour `Retry-After`; cap retries at three; log token usage per request; if the response's stop reason shows the output limit was reached, flag the summary as possibly incomplete rather than presenting it as final.

**Common mistakes**
- Putting the provider API key in the mobile app.
- Retrying every error, including invalid requests, which will fail the same way.
- Ignoring a `max_tokens` stop and showing a cut-off answer as complete.

**Exam takeaways**
- Keys server-side; timeouts; backoff + jitter retries for transient errors; stream for responsiveness; manage token limits; budget and monitor cost (SRC-070, SRC-101, SRC-102, SRC-103).
- Provider parameters (such as Anthropic's `max_tokens` and `stop_reason`) are provider-specific names for general concerns.

---

### Lesson 5.3 · S3.B.5.03 · Synchronous vs asynchronous/batch inference integration · `IMPLIED` · P2 · max L4

**Learning objectives**
- Distinguish synchronous, asynchronous and batch inference.
- Choose a mode for a use case and explain the trade-off.

**Concept**

`[FACT · SRC-384]` Anthropic's Message Batches API (provider-specific, `[VERSIONED as of 2026-12-05]`) processes large volumes of requests **asynchronously** for tasks that do not need immediate responses: a batch can hold up to 100,000 requests or 256 MB; most batches finish in under an hour; results are available when all requests finish or after 24 hours, whichever comes first, and batches expire if not complete within 24 hours. Usage is charged at **50%** of standard prices. Results may come back in any order, so each request carries a `custom_id` used to match results.

`[FACT · SRC-372]` Microsoft's API guidance: for long-running operations, an API can return **202 Accepted** with a link to a status resource that the client polls.

`[EXPLANATION]`

| Mode | How | Latency | Cost/throughput | Fit |
|---|---|---|---|---|
| Synchronous (real-time) | Caller sends request and waits for the prediction | Milliseconds to seconds | Must provision for peak | Card fraud check during authorisation, chatbot reply |
| Asynchronous | Caller submits; gets 202 + job ID or a callback/webhook/queue message later | Seconds to minutes | Smooths load; can queue | Document extraction from a loan file, long report generation |
| Batch | Score a large dataset on a schedule | Hours | Cheapest per item, high throughput | Nightly propensity scores for all customers, monthly early-warning scores |

**Worked example (L4 analysis)** `[ILLUSTRATIVE]`

Three needs at one bank: (1) block a suspicious card transaction before approval; (2) extract fields from a 40-page loan file uploaded by a branch; (3) refresh cross-sell scores for 5 crore customers each night. (1) must be **synchronous** with a strict timeout and a rule-based fallback if the model is slow. (2) suits **asynchronous**: return 202 with a job ID and notify the loan system when done, because extraction may take minutes. (3) suits **batch**: throughput and cost matter, not latency. Forcing (3) through a real-time endpoint would need large capacity for no business benefit; forcing (1) into batch would approve fraud before the score arrives.

**Common mistakes**
- Using batch for decisions that must be made while the customer waits.
- Making a user wait on a synchronous call for a multi-minute job.
- Assuming batch results come back in input order (match on an ID).

**Exam takeaways**
- Sync = wait for answer (low latency, peak capacity). Async = submit, get notified or poll (202). Batch = scheduled bulk scoring (cheapest, slowest).
- Choose by how soon the decision is needed; batch APIs can be much cheaper (Anthropic: 50%, provider-specific) (SRC-384).

---

### Lesson 5.4 · S3.B.5.04 · Integration with enterprise systems: core banking, loan origination, CRM, document management · `EXPLICIT` · P1 · max L5 · banking context

**Learning objectives**
- Describe how an AI service plugs into core banking, LOS, CRM and DMS.
- Judge an integration design for safety, auditability and resilience.

**Concept**

`[EXPLANATION]` The four enterprise systems named in the syllabus, and typical AI integrations:

| System | Holds | AI integration example | Integration pattern |
|---|---|---|---|
| Core banking system (CBS) | Accounts, balances, postings | Transaction features for fraud and early-warning models | Read via system APIs or event stream (CDC/events); **no direct writes by a model** |
| Loan origination system (LOS) | Applications, documents, workflow, decisions | Credit score and document extraction feeding underwriting | LOS orchestrates; calls scoring API synchronously and extraction asynchronously; underwriter decides |
| CRM | Customer interactions, leads, complaints | Next-best-offer scores, complaint summarisation and routing | Batch scores loaded nightly; LLM summary on demand |
| Document management system (DMS) | Scanned forms, KYC documents, agreements | OCR and field extraction; retrieval for a RAG assistant | Event "document uploaded" triggers async extraction; results stored back with links |

`[FACT · SRC-120]` As one example of a data-location rule, the RBI's 2018 directive on storage of payment system data requires system providers to store the entire payment data only in India. `[EXPLANATION]` Rules like this (and the bank's own policies) must be checked before sending bank data to any external AI service; they are not the only rules that apply.

`[EXPLANATION]` Design principles:
1. **Go through APIs, not databases.** AI services read through system/process APIs or events, never by querying core tables directly.
2. **Least privilege.** The model service gets read-only, scoped access to just the fields it needs (M16).
3. **Human in the loop for decisions.** Model outputs are recommendations to the LOS workflow or an officer; the system of record changes only through its own validated business process.
4. **Resilience.** Timeouts and fallbacks (rules, a previous score, or manual review) so a model outage does not stop lending or payments.
5. **Audit.** Log model version, inputs reference, output and the final human decision for every case.
6. **Data handling.** Mask or minimise personal data sent to external models; check data-location and contractual limits.

**Worked example (L5 judgement)** `[ILLUSTRATIVE]`

Proposal: "Let the LLM read the loan file from the DMS and post the sanction directly to core banking." Weaknesses: the model writes to the system of record without validation or human approval; there is no audit trail of the officer's decision; an outage or a wrong extraction goes straight into the ledger. Better: the DMS raises a "document uploaded" event → an extraction service (async) returns structured fields with confidence scores to the LOS → the LOS orchestrator calls the credit-score API (sync, with timeout and fallback) → the underwriter reviews the extracted fields and score and approves → the LOS calls the core-banking system API to create the loan account through its normal validated process → every step is logged.

**Common mistakes**
- Letting models write directly into core systems.
- Building one-off point-to-point links from each AI service to each system instead of reusable APIs (Unit 3).
- No fallback when the model is down.

**Exam takeaways**
- AI services integrate through APIs and events, with least privilege, human approval for decisions, fallbacks and audit logs.
- The system of record changes only through its own validated process.

---

### Lesson 5.5 · S3.B.5.05 · Model/AI gateway, fallback models and routing - concept level · `IMPLIED` · P2 · max L2

**Learning objectives**
- Explain what an AI (model) gateway adds to an ordinary API gateway.
- Describe fallback models and model routing.

**Concept**

`[FACT · SRC-380]` Microsoft's documentation for the AI gateway capabilities in Azure API Management (one vendor's product, `[VERSIONED as of 2026-12-05]`) lists features including **token-based limits** (limiting consumption by tokens rather than only by request count), **token usage metrics**, **load balancing** across model back ends, a **circuit breaker** that stops sending traffic to a failing back end (respecting `Retry-After`), **semantic caching** (reusing answers for similar prompts) and **content-safety** checks on prompts.

`[EXPLANATION]` An **AI gateway** is an API gateway specialised for model traffic. Beyond routing, authentication and rate limits (Lesson 3.3), it typically adds: one place to hold provider keys; token-based quotas and cost reporting per team; **routing** of each request to a suitable model (for example, a small, cheap model for classification and a larger one for complex drafting, or a self-hosted model for sensitive data); **fallback** to a secondary model or provider when the primary is slow, rate-limited or down; caching; and logging prompts and outputs for audit, with masking of personal data. Products differ; the features above are the common idea, not a standard.

`[EXPLANATION]` **Fallback caution:** a fallback model may give different quality or behaviour. Test it on the same evaluation set, keep its outputs labelled with the model actually used, and for high-risk uses prefer "fail safe" (route to manual review) over silently switching models.

**Common mistakes**
- Treating fallback as free: a different model can change answers.
- Limiting LLM traffic only by request count; one long request can cost as much as hundreds of short ones, hence token-based limits.

**Exam takeaways**
- AI gateway = API gateway + token quotas, cost tracking, model routing, fallback, caching, content safety, audit (SRC-380 as one vendor example).
- Fallback and routing improve resilience and cost, but must be tested and logged.

---

### Unit 5 comparisons

| Pair | A | B | Quick test |
|---|---|---|---|
| Synchronous vs asynchronous inference | Caller waits | Caller is notified or polls later | Is the customer waiting? |
| Asynchronous vs batch | One job submitted when needed | Bulk dataset on a schedule | One request or millions? |
| Liveness vs readiness check | Is the process alive? | Can it serve traffic now? | Restart or just hold traffic? |
| Request-count vs token-based limit | Calls per second | Tokens per minute | Does a long prompt count more? |
| API gateway vs AI gateway | Routing, auth, rate limits | Plus token quotas, model routing, fallback, caching | Is model choice involved? |
| Model recommendation vs system-of-record change | Score or draft | Posting through validated process | Who approves? |

### Unit 5 misconceptions checklist

- [ ] "Model serving needs special protocols." REST or gRPC with a schema.
- [ ] "Keep the LLM key in the app for speed." Keys stay server-side.
- [ ] "Retry everything." Only transient errors, with backoff and jitter.
- [ ] "Batch is just slow real-time." It is a different, cheaper mode for non-urgent bulk work.
- [ ] "The model can post directly to core banking." Changes go through the system of record's validated process with human approval.
- [ ] "Fallback models are interchangeable." Test and label them.

### Banking applications `[ILLUSTRATIVE]`

- Card fraud: synchronous scoring within the authorisation time budget, rules fallback on timeout.
- Loan origination: async document extraction from the DMS, sync credit score, underwriter approval, audit log.
- CRM: nightly batch propensity scores; on-demand LLM complaint summaries through an AI gateway with token budgets.
- AI gateway: one entry point for all LLM use, with masking, quotas per department, routing to a self-hosted model for sensitive data, and logging.

### Unit 5 revision summary

1. Model serving: REST/gRPC; infer, metadata, live, ready; inputs with name, shape, datatype, data (SRC-379).
2. LLM API concerns: keys server-side, timeouts, backoff + jitter retries, SSE streaming, token limits (`max_tokens`, stop reason), cost control (SRC-101, SRC-102, SRC-103, SRC-070).
3. Sync vs async (202 + status) vs batch (cheaper, hours; Anthropic batch 50%, ≤24 h, provider-specific) (SRC-372, SRC-384).
4. Enterprise integration: through APIs/events, least privilege, human approval, fallbacks, audit; data-location rules such as RBI payment data storage (SRC-120).
5. AI gateway: token limits, metrics, load balancing, circuit breaker, semantic caching, content safety; routing and fallback (SRC-380).

---

## Module M17 final revision sheet (one page)

| Topic | Remember |
|---|---|
| REST | Style (Fielding 2000): client-server, stateless, cache, uniform interface (HATEOAS), layered |
| Request parts | Path = which; query = filter/sort/page; headers = metadata; body = data |
| Methods | Safe: GET, HEAD, OPTIONS; idempotent: + PUT, DELETE; POST, PATCH not guaranteed |
| Status codes | 201 Created, 202 Accepted, 204 No Content; 401 vs 403; 400 vs 422; 429 + Retry-After; 502 vs 504 |
| SOAP | XML; Envelope, optional Header, mandatory Body, Fault; WSDL; WS-Security |
| Design | Plural nouns; limit/offset or cursor; RFC 9457 problem details |
| OpenAPI | JSON/YAML, language-agnostic contract; paths, components, security schemes |
| Versioning | URI, query, header, media type; new version only for breaking changes |
| API auth | API key (app), Basic (Base64 + TLS), bearer/JWT, OAuth 2.0, mTLS (client cert) |
| Rate limits | Fixed window (edge burst), sliding, token bucket (bursts), leaky bucket (constant) |
| Lifecycle | Design, build, test, publish, monitor, version, deprecate, retire |
| Integration styles | P2P n(n−1)/2; hub-and-spoke; ESB; API-led system/process/experience |
| Gateway | Routing, auth, rate limiting, transformation, aggregation, analytics; SPOF risk |
| Messaging | Queue = one consumer; topic = all subscribers; DLQ; idempotent consumer |
| Delivery | At most once (may lose), at least once (may duplicate), exactly once (idempotent producer + transactions) |
| EIP | Channel, router, translator, splitter, aggregator, enricher, filter, recipient list, canonical model |
| Standards | ISO 8583 card messages; ISO 20022 broad XML financial messaging |
| Coordination | Orchestration (central) vs choreography (events) |
| Events | Webhook + HMAC signature; event sourcing = state as events |
| AI integration | Serving endpoints; sync/async/batch; keys, timeouts, retries, streaming, tokens, cost; AI gateway, fallback |

## Sources cited in this module

All IDs resolve in `academic-handoff/source_register.csv`, in earlier study-course additions (SRC-364 and SRC-360 in `m16_source_additions.csv`), or, for SRC-369 onward, in `m17_source_additions.csv` (pending merge). New sources were read through a web-fetch tool that returns an extract.

| ID | Source | Used for |
|---|---|---|
| SRC-001 | SBI advertisement CRPD/SCO/2026-27/31 | Bullet text, exam facts |
| SRC-023 | IETF RFC 6749, OAuth 2.0 | Access tokens, client credentials |
| SRC-042 | MDN, Idempotent | Safe and idempotent methods |
| SRC-066 | MDN, Client-Server Overview | Prerequisite recap |
| SRC-067 | Fowler and Lewis, Microservices | Prerequisite recap, SOA vs microservices |
| SRC-068 | IETF RFC 8259, JSON | JSON types |
| SRC-070 | AWS, Exponential Backoff and Jitter | Retries |
| SRC-071 | IETF RFC 6585 | 429 and Retry-After |
| SRC-072 | AWS, What is Pub/Sub Messaging? | Queues vs topics, events |
| SRC-073 | Microsoft, Choreography pattern | Orchestration vs choreography |
| SRC-074 | gRPC, Introduction | Optional box |
| SRC-101 | Anthropic, Messages API reference | max_tokens, usage (provider-specific) |
| SRC-102 | Anthropic, Handling stop reasons | Stop reasons (provider-specific) |
| SRC-103 | Anthropic, Streaming messages | SSE streaming (provider-specific) |
| SRC-120 | RBI, Storage of Payment System Data | Data-location example |
| SRC-360 | IETF RFC 7519, JWT | JWT structure |
| SRC-364 | IETF RFC 6750, Bearer Token Usage | Bearer tokens |
| SRC-369 | Fielding, dissertation chapter 5 (REST) | REST constraints |
| SRC-370 | W3C, SOAP 1.2 Part 1 | SOAP message structure |
| SRC-371 | OpenAPI Initiative, OpenAPI Specification 3.1.1 | Parameters, OpenAPI documents |
| SRC-372 | Microsoft, Web API design best practices | Naming, methods, codes, pagination, versioning, async 202 |
| SRC-373 | Redis, rate-limiting tutorial | Rate-limiting algorithms |
| SRC-374 | Salesforce Trailhead, API-led connectivity | System, process, experience APIs |
| SRC-375 | Confluent, Kafka delivery semantics | Delivery guarantees, ordering, Kafka |
| SRC-376 | Hohpe and Woolf, Enterprise Integration Patterns catalogue | Styles, channels, routing, translation, enrichment, DLQ |
| SRC-377 | Microsoft, API gateways (microservices) | Gateway functions |
| SRC-378 | ISO 20022 registration authority, About ISO 20022 | ISO 20022 |
| SRC-379 | KServe, Open Inference Protocol (V2) | Model-serving endpoints |
| SRC-380 | Microsoft, AI gateway capabilities in Azure API Management | AI gateway (one vendor example) |
| SRC-382 | IETF RFC 9457, Problem Details for HTTP APIs | Error format |
| SRC-383 | ISO, ISO 8583:2023 catalogue page | ISO 8583 |
| SRC-384 | Anthropic, Batch processing | Batch inference (provider-specific) |
| SRC-385 | IBM, What is the API lifecycle? | Lifecycle, versioning, deprecation |
| SRC-386 | GitHub Docs, Validating webhook deliveries | Webhook signatures |
| SRC-387 | IETF RFC 7617, Basic HTTP Authentication | Basic auth |
| SRC-388 | IETF RFC 8705, OAuth 2.0 Mutual-TLS | Mutual TLS, certificate-bound tokens |
| SRC-389 | W3C, WSDL 2.0 Part 1 | WSDL |
| SRC-390 | OASIS, WS-Security SOAP Message Security 1.1.1 | WS-Security |
| SRC-391 | Fowler, Event Sourcing | Event sourcing |
| SRC-420 | MDN, HTTP response status codes | Status classes and codes |
