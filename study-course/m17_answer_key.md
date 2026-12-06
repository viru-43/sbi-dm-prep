# Module M17: answer key and explanations

**Status:** Reviewed 2026-12-05 (Claude (delegated review for Virendra)): 53 items APPROVED, 0 RETIRED (none), 0 kept DRAFT_FOR_REVIEW. All items stay inactive (active=false). Do not open this file until you have answered the whole set.

**Version:** m17 v1 (5 Dec 2026).

**How to read it.** Each entry gives the keyed answer for the 5-option form and for the 4-option form (`options_4` in the question file), the explanation with source IDs, why each wrong option is wrong, and the lesson to revisit. Source IDs resolve in the source register.

**After checking:** tag each miss with one error tag (CONCEPT_GAP, CONFUSION_BETWEEN_SIMILAR_TERMS, MISREAD_QUESTION, CALCULATION_SLIP, TIME_PRESSURE_GUESS, OVERTHINKING_CHANGED_CORRECT, OUT_OF_SYLLABUS_UNKNOWN) and re-read the named lesson before re-trying.

## PS-M17-U1: Unit 1: REST and SOAP concepts; methods, status codes and request/response formats

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-13080 | S3.B.1.01 | D | B | D1 / L1 |
| 2 | IT-13081 | S3.B.1.03 | A | C | D1 / L1 |
| 3 | IT-13082 | S3.B.1.04 | C | B | D1 / L1 |
| 4 | IT-13083 | S3.B.1.01 | B | C | D2 / L2 |
| 5 | IT-13084 | S3.B.1.02 | B | C | D2 / L2 |
| 6 | IT-13085 | S3.B.1.04 | D | C | D2 / L2 |
| 7 | IT-13086 | S3.B.1.05 | A | A | D2 / L2 |
| 8 | IT-13087 | S3.B.1.06 | D | A | D2 / L2 |
| 9 | IT-13088 | S3.B.1.03 | C | C | D2 / L2 |
| 10 | IT-13089 | S3.B.1.02 | B | A | D3 / L3 |
| 11 | IT-13090 | S3.B.1.03 | D | B | D3 / L3 |
| 12 | IT-13091 | S3.B.1.02 | C | D | D4 / L4 |
| 13 | IT-13092 | S3.B.1.05 | A | B | D4 / L5 |

### 1. IT-13080 · S3.B.1.01 · conceptual · D1 / L1 · FOUNDATION

**Question.** In Roy Fielding's definition, what kind of thing is REST?

- A. A messaging protocol standardised by the W3C for XML
- B. An encryption scheme that protects HTTP request bodies
- C. A programming language for writing web servers quickly
- D. An architectural style defined by constraints
- E. A query language for databases

**Answer: D** (4-option form: B). An architectural style defined by constraints

**Explanation.** Fielding defined REST in his 2000 dissertation as an architectural style for distributed hypermedia systems, described by constraints such as client-server, stateless, cache and uniform interface (SRC-369).

**Why the other options are wrong:**
- A: That describes SOAP, a W3C XML protocol, not REST.
- B: Encryption over HTTP is provided by TLS, not REST.
- C: REST is not a language; servers are written in ordinary languages.
- E: REST is not a query language.

**Sources:** SRC-369. **Revisit:** m17_learning_notes.md Lesson 1.1.

### 2. IT-13081 · S3.B.1.03 · conceptual · D1 / L1 · FOUNDATION

**Question.** Which class of HTTP status codes indicates a server error?

- A. 5xx
- B. 1xx
- C. 4xx
- D. 3xx
- E. 2xx

**Answer: A** (4-option form: C). 5xx

**Explanation.** MDN groups status codes into informational (1xx), successful (2xx), redirection (3xx), client error (4xx) and server error (5xx) (SRC-420).

**Why the other options are wrong:**
- B: 1xx are informational.
- C: 4xx are client errors.
- D: 3xx are redirections.
- E: 2xx indicate success.

**Sources:** SRC-420. **Revisit:** m17_learning_notes.md Lesson 1.4.

### 3. IT-13082 · S3.B.1.04 · conceptual · D1 / L1 · FOUNDATION

**Question.** In a SOAP 1.2 message, which element is mandatory inside the Envelope?

- A. Security
- B. Binding
- C. Body
- D. Endpoint
- E. Header

**Answer: C** (4-option form: B). Body

**Explanation.** A SOAP message is an Envelope containing an optional Header and a mandatory Body (SRC-370).

**Why the other options are wrong:**
- A: wsse:Security is an optional header block from WS-Security.
- B: Binding is a WSDL component, not part of a SOAP message.
- D: Endpoint is a WSDL component.
- E: The Header is optional.

**Sources:** SRC-370. **Revisit:** m17_learning_notes.md Lesson 1.5.

### 4. IT-13083 · S3.B.1.01 · conceptual · D2 / L2 · FOUNDATION

**Question.** What does the REST statelessness constraint require?

- A. Every response must contain links to all other resources in the API
- B. Each request carries everything the server needs to understand it
- C. Responses must never be cached by clients or by intermediaries
- D. The application must not store any customer data in a database at all
- E. The server must keep a session for each client between its requests

**Answer: B** (4-option form: C). Each request carries everything the server needs to understand it

**Explanation.** Under the stateless constraint, each request from client to server must contain all the information needed to understand it and cannot rely on stored context on the server (SRC-369). Data can still live in a database.

**Why the other options are wrong:**
- A: That exaggerates HATEOAS, which is a different constraint.
- C: REST has a separate cache constraint that labels responses cacheable or not.
- D: Stateless refers to per-client session context on the server, not to stored business data.
- E: This is the opposite of statelessness.

**Sources:** SRC-369. **Revisit:** m17_learning_notes.md Lesson 1.1.

### 5. IT-13084 · S3.B.1.02 · conceptual · D2 / L2 · FOUNDATION

**Question.** Which group contains only methods that are idempotent?

- A. GET, POST and DELETE
- B. GET, PUT and DELETE
- C. PATCH, HEAD and POST
- D. POST, PUT and PATCH
- E. POST, OPTIONS and GET

**Answer: B** (4-option form: C). GET, PUT and DELETE

**Explanation.** Safe methods (GET, HEAD, OPTIONS) are idempotent, as are PUT and DELETE; POST and PATCH are not guaranteed to be idempotent (SRC-042).

**Why the other options are wrong:**
- A: POST is not idempotent.
- C: PATCH and POST are not guaranteed idempotent.
- D: POST and PATCH are not guaranteed idempotent.
- E: POST is not idempotent.

**Sources:** SRC-042. **Revisit:** m17_learning_notes.md Lesson 1.3.

### 6. IT-13085 · S3.B.1.04 · conceptual · D2 / L2 · FOUNDATION

**Question.** What is the main purpose of WSDL for a SOAP web service?

- A. To encrypt and sign individual parts of each SOAP message body
- B. To limit how many requests each client may send per minute
- C. To report processing errors back to the client inside the Body
- D. To describe the service's interface, bindings and endpoints
- E. To store the service's business data as structured XML records

**Answer: D** (4-option form: C). To describe the service's interface, bindings and endpoints

**Explanation.** WSDL 2.0 is an XML language for describing Web services: interfaces, bindings (transport and wire format), services and endpoints (SRC-389).

**Why the other options are wrong:**
- A: Message-level signing and encryption is WS-Security.
- B: Rate limiting is not part of WSDL.
- C: Errors are reported with the SOAP Fault element.
- E: WSDL describes the service; it does not store business data.

**Sources:** SRC-389. **Revisit:** m17_learning_notes.md Lesson 1.5.

### 7. IT-13086 · S3.B.1.05 · conceptual · D2 / L2 · STANDARD

**Question.** Which statement correctly contrasts REST with SOAP?

- A. REST is an architectural style using any format; SOAP is an XML protocol
- B. REST requires XML with a WSDL contract; SOAP can use JSON or any other format
- C. REST reports errors in a Fault element, while SOAP uses HTTP status codes
- D. REST runs only on HTTPS, while SOAP runs only on plain HTTP connections
- E. REST and SOAP are both protocols published as W3C Recommendations

**Answer: A** (4-option form: A). REST is an architectural style using any format; SOAP is an XML protocol

**Explanation.** REST is an architectural style (SRC-369) whose representations are usually JSON but not fixed; SOAP is a W3C XML-based protocol with Envelope, Header, Body and Fault (SRC-370).

**Why the other options are wrong:**
- B: This reverses the two: SOAP is XML-only and uses WSDL.
- C: This reverses error handling: SOAP uses Fault; REST uses status codes.
- D: Neither is tied to one of these transports in this way.
- E: REST is not a protocol or a W3C Recommendation.

**Sources:** SRC-369, SRC-370. **Revisit:** m17_learning_notes.md Lesson 1.6.

### 8. IT-13087 · S3.B.1.06 · application · D2 / L2 · FOUNDATION

**Question.** In the request GET /accounts/123456/transactions?fromDate=2026-11-01&limit=50, what is "123456"?

- A. A request body field that holds the account number
- B. A query parameter that filters transactions by account
- C. A status code returned to the caller by the server
- D. A path parameter that identifies the account resource
- E. A request header that carries the caller's credentials

**Answer: D** (4-option form: A). A path parameter that identifies the account resource

**Explanation.** The path identifies which resource is addressed; values after "?" are query parameters that filter or page the result (SRC-371, SRC-372). Here 123456 is a path segment naming the account.

**Why the other options are wrong:**
- A: A GET request here has no body.
- B: fromDate and limit are the query parameters; 123456 is in the path.
- C: Status codes are in the response, not the request URL.
- E: Headers are separate lines such as Authorization; they are not in the URL.

**Sources:** SRC-371, SRC-372. **Revisit:** m17_learning_notes.md Lesson 1.2.

### 9. IT-13088 · S3.B.1.03 · application · D2 / L2 · STANDARD

**Question.** A request to generate a year-long account statement is queued for background processing, and the server replies at once with a link to check progress. Which status code fits?

- A. 201 Created
- B. 304 Not Modified
- C. 202 Accepted
- D. 204 No Content
- E. 200 OK

**Answer: C** (4-option form: C). 202 Accepted

**Explanation.** 202 means the request has been received but not yet acted upon; Microsoft's guidance uses 202 with a status link for asynchronous processing (SRC-420, SRC-372).

**Why the other options are wrong:**
- A: 201 means a resource has already been created.
- B: 304 is a caching response for a conditional GET.
- D: 204 means success with nothing to return; here work has not finished.
- E: 200 signals the request has completed successfully.

**Sources:** SRC-420, SRC-372. **Revisit:** m17_learning_notes.md Lesson 1.4.

### 10. IT-13089 · S3.B.1.02 · application · D3 / L3 · STANDARD

**Question.** A client needs to change only the mobile number of a customer record, leaving every other field as it is. Which method fits best?

- A. PUT, because it updates only the fields that are sent in the body
- B. PATCH, because it applies a partial update to the resource
- C. HEAD, because it changes headers without sending a request body
- D. GET, with the new number in the query string
- E. DELETE, followed by POST of a fresh record with the new number

**Answer: B** (4-option form: A). PATCH, because it applies a partial update to the resource

**Explanation.** PATCH performs a partial update; PUT replaces the whole resource, so omitted fields would be replaced (SRC-372).

**Why the other options are wrong:**
- A: PUT replaces the entire resource; fields left out are not kept as they were.
- C: HEAD is a safe read of headers; it does not change anything.
- D: GET is safe and must not change server state.
- E: Deleting and re-creating is unnecessary and may lose the record's history and ID.

**Sources:** SRC-372. **Revisit:** m17_learning_notes.md Lesson 1.3.

### 11. IT-13090 · S3.B.1.03 · application · D3 / L3 · STANDARD

**Question.** The bank's API gateway forwards a balance request to the core system, which fails to answer within the gateway's time limit. Which status code should the gateway return?

- A. 502 Bad Gateway
- B. 500 Internal Server Error
- C. 429 Too Many Requests
- D. 504 Gateway Timeout
- E. 408 Request Timeout

**Answer: D** (4-option form: B). 504 Gateway Timeout

**Explanation.** 504 is returned when a server acting as a gateway cannot get a response from upstream in time; 502 means it got an invalid response (SRC-420).

**Why the other options are wrong:**
- A: 502 means the upstream did answer, but with an invalid response.
- B: 500 is a generic server fault; 504 is the specific case of an upstream timeout.
- C: 429 means the client exceeded a rate limit.
- E: 408 concerns the client being too slow to send its request, not an upstream delay.

**Sources:** SRC-420. **Revisit:** m17_learning_notes.md Lesson 1.4.

### 12. IT-13091 · S3.B.1.02 · scenario · D4 / L4 · CHALLENGING

**Question.** A mobile app sends POST /payments for Rs 2,500. The connection drops before any response arrives, so the app cannot tell whether the payment was made. What is the safest way to allow a retry?

- A. Send the retry as PATCH, because PATCH is always idempotent in HTTP
- B. Retry the same POST at once, since HTTP guarantees POST runs only one time
- C. Send an idempotency key with the POST so the server can recognise a repeat
- D. Retry the POST three times quickly and ask the customer to reverse any extras
- E. Switch the retry to GET /payments with the amount placed in the query string

**Answer: C** (4-option form: D). Send an idempotency key with the POST so the server can recognise a repeat

**Explanation.** POST is not idempotent, so a blind retry can pay twice (SRC-042). An idempotency key lets the server return the original result for a repeated request; creating the payment with PUT at a client-chosen ID is the other safe pattern.

**Why the other options are wrong:**
- A: PATCH is not guaranteed to be idempotent.
- B: HTTP gives no such guarantee for POST; it is not idempotent.
- D: Repeated blind retries risk several debits and push the problem onto customers.
- E: GET must be safe and must not create payments.

**Sources:** SRC-042. **Revisit:** m17_learning_notes.md Lesson 1.3.

### 13. IT-13092 · S3.B.1.05 · scenario · D4 / L5 · CHALLENGING

**Question.** A bank's stable core system exposes a SOAP service with a WSDL contract and WS-Security message signing. A new mobile app needs the same data quickly and in a light format. Which approach is most appropriate?

- A. Keep the SOAP service and put a REST/JSON façade in front of it for the mobile app
- B. Replace WS-Security with Basic authentication so the SOAP service becomes RESTful
- C. Copy the core database to the mobile app nightly so that no API calls are needed
- D. Rewrite the core interface in REST at once and retire the SOAP service the same week
- E. Make the mobile app call the SOAP service directly, parsing the XML envelopes on the phone

**Answer: A** (4-option form: B). Keep the SOAP service and put a REST/JSON façade in front of it for the mobile app

**Explanation.** REST with JSON suits mobile clients; the stable SOAP interface can stay, wrapped by a REST façade (for example at the gateway or integration layer), rather than being rewritten (Lesson 1.6, built on SRC-369 and SRC-370).

**Why the other options are wrong:**
- B: Changing the authentication scheme does not turn SOAP into REST and weakens security.
- C: Copying core data to devices creates serious security and freshness problems.
- D: Rewriting a stable core interface quickly adds cost and risk with no need.
- E: Heavy XML and WS-Security handling on the phone is a poor fit for a light mobile client.

**Sources:** SRC-369, SRC-370. **Revisit:** m17_learning_notes.md Lesson 1.6.

## PS-M17-U2: Unit 2: API design, documentation, versioning, authentication, rate limiting and lifecycle management

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-13093 | S3.B.2.01 | C | C | D1 / L1 |
| 2 | IT-13094 | S3.B.2.02 | B | A | D1 / L1 |
| 3 | IT-13095 | S3.B.2.03 | E | D | D1 / L1 |
| 4 | IT-13096 | S3.B.2.04 | D | D | D1 / L1 |
| 5 | IT-13097 | S3.B.2.04 | E | C | D2 / L2 |
| 6 | IT-13098 | S3.B.2.05 | D | A | D2 / L2 |
| 7 | IT-13099 | S3.B.2.06 | B | B | D2 / L2 |
| 8 | IT-13100 | S3.B.2.03 | D | C | D2 / L2 |
| 9 | IT-13101 | S3.B.2.01 | E | D | D3 / L3 |
| 10 | IT-13102 | S3.B.2.05 | C | A | D3 / L3 |
| 11 | IT-13103 | S3.B.2.04 | C | B | D3 / L3 |
| 12 | IT-13104 | S3.B.2.05 | A | B | D4 / L4 |

### 1. IT-13093 · S3.B.2.01 · conceptual · D1 / L1 · FOUNDATION

**Question.** Which URI follows common REST naming guidance for the collection of a customer's orders?

- A. /orders/fetch/all/5
- B. /customer/5/getOrders
- C. /customers/5/orders
- D. /listCustomerOrders/5
- E. /getOrdersForCustomer?id=5

**Answer: C** (4-option form: C). /customers/5/orders

**Explanation.** Guidance is to base URIs on nouns, use plural collection names and express simple relationships as /customers/5/orders (SRC-372).

**Why the other options are wrong:**
- A: Verbs and an unclear structure in the path.
- B: Mixes a singular collection name with a verb.
- D: Verb-based name, not resource-based.
- E: Uses a verb in the URI; the HTTP method already expresses the action.

**Sources:** SRC-372. **Revisit:** m17_learning_notes.md Lesson 2.1.

### 2. IT-13094 · S3.B.2.02 · conceptual · D1 / L1 · FOUNDATION

**Question.** What is an OpenAPI document?

- A. A database schema that stores the API's request logs for later analysis
- B. A language-agnostic description of an HTTP API, written in JSON or YAML
- C. A gateway rule file that limits how many calls each client may make
- D. An XML contract for SOAP services that defines envelopes and faults
- E. A compiled library that a client must install before it can call the API

**Answer: B** (4-option form: A). A language-agnostic description of an HTTP API, written in JSON or YAML

**Explanation.** The OpenAPI Specification defines a standard, programming-language-agnostic interface description for HTTP APIs, written in JSON or YAML (SRC-371).

**Why the other options are wrong:**
- A: It describes the API contract, not log storage.
- C: Rate-limit policies are gateway configuration, not the OpenAPI document.
- D: That is WSDL for SOAP services.
- E: Client code can be generated from it, but the document itself is a description.

**Sources:** SRC-371. **Revisit:** m17_learning_notes.md Lesson 2.2.

### 3. IT-13095 · S3.B.2.03 · conceptual · D1 / L1 · FOUNDATION

**Question.** Which request uses URI versioning?

- A. GET /customers/3 with Accept: application/vnd.bank.v2+json
- B. GET /customers/3 with header api-version: 2
- C. GET /customers/3?version=2
- D. GET /customers/3 with no version information
- E. GET /v2/customers/3

**Answer: E** (4-option form: D). GET /v2/customers/3

**Explanation.** Microsoft lists URI versioning (/v2/...), query-string versioning, header versioning and media-type versioning (SRC-372).

**Why the other options are wrong:**
- A: This is media-type versioning.
- B: This is header versioning.
- C: This is query-string versioning.
- D: No versioning scheme is used.

**Sources:** SRC-372. **Revisit:** m17_learning_notes.md Lesson 2.3.

### 4. IT-13096 · S3.B.2.04 · conceptual · D1 / L1 · FOUNDATION

**Question.** In HTTP Basic authentication, how are the credentials carried in the Authorization header?

- A. The user-id and password encrypted with the server's public key
- B. A signed token issued by an authorization server after login
- C. A client certificate presented during the TLS handshake
- D. User-id and password joined by a colon, then Base64-encoded
- E. The password hashed with SHA-256 and sent without the user-id

**Answer: D** (4-option form: D). User-id and password joined by a colon, then Base64-encoded

**Explanation.** RFC 7617: the client joins user-id, a colon and the password and Base64-encodes the result (SRC-387). Base64 is an encoding, so TLS is required.

**Why the other options are wrong:**
- A: Basic applies no encryption; it relies on TLS.
- B: That describes a bearer token, not Basic auth.
- C: That is mutual TLS.
- E: Basic sends both user-id and password, encoded, not hashed.

**Sources:** SRC-387. **Revisit:** m17_learning_notes.md Lesson 2.4.

### 5. IT-13097 · S3.B.2.04 · conceptual · D2 / L2 · STANDARD

**Question.** What does binding an OAuth access token to a client's mutual-TLS certificate achieve?

- A. The token's claims become encrypted so no holder can read them
- B. The authorization server can skip authenticating the client
- C. The client no longer needs TLS when it calls the resource server
- D. The token no longer needs an expiry time or any scope at all
- E. A stolen token cannot be used without the matching private key

**Answer: E** (4-option form: C). A stolen token cannot be used without the matching private key

**Explanation.** RFC 8705: binding an access token to the client certificate prevents the use of stolen tokens or replay by unauthorised parties (SRC-388).

**Why the other options are wrong:**
- A: Binding does not encrypt the token's contents.
- B: The client is authenticated through its certificate; authentication is not skipped.
- C: The binding works through mutual TLS, so TLS is still used.
- D: Expiry and scopes remain good practice.

**Sources:** SRC-388. **Revisit:** m17_learning_notes.md Lesson 2.4.

### 6. IT-13098 · S3.B.2.05 · conceptual · D2 / L2 · FOUNDATION

**Question.** Which rate-limiting algorithm allows short bursts up to a set capacity while holding the long-run average rate?

- A. Round-robin queue
- B. Fixed window counter
- C. Sliding window log
- D. Token bucket
- E. Leaky bucket

**Answer: D** (4-option form: A). Token bucket

**Explanation.** In a token bucket, tokens refill at a fixed rate up to a capacity; a burst can spend saved tokens, then the client is held to the refill rate (SRC-373).

**Why the other options are wrong:**
- A: Round-robin is a load-balancing method, not a rate-limiting algorithm.
- B: A fixed window counts per window; its boundary bursts are a weakness, not a designed feature.
- C: A sliding log counts exactly within the window and does not allow saved-up bursts.
- E: A leaky bucket drains at a constant rate and smooths bursts.

**Sources:** SRC-373. **Revisit:** m17_learning_notes.md Lesson 2.5.

### 7. IT-13099 · S3.B.2.06 · conceptual · D2 / L2 · FOUNDATION

**Question.** What is the difference between deprecating and retiring an API version?

- A. Deprecation adds new features to a version; retirement fixes its security bugs
- B. Deprecated ones still work but get no new features; retired ones are off
- C. They are two names for the same lifecycle stage
- D. Deprecation applies only to SOAP services; retirement applies only to REST APIs
- E. Deprecated versions are switched off at once; retired ones keep working for a year

**Answer: B** (4-option form: B). Deprecated ones still work but get no new features; retired ones are off

**Explanation.** A deprecated API stays operational but receives no new updates, giving users time to migrate; retirement permanently removes and disables it (SRC-385).

**Why the other options are wrong:**
- A: Deprecation freezes a version; it does not add features.
- C: They are distinct, consecutive stages.
- D: Both stages apply to any API style.
- E: This reverses the two stages.

**Sources:** SRC-385. **Revisit:** m17_learning_notes.md Lesson 2.6.

### 8. IT-13100 · S3.B.2.03 · application · D2 / L2 · STANDARD

**Question.** Which change to a published account API is a breaking change that calls for a new version?

- A. Adding a new endpoint for downloading statements as PDF
- B. Adding a new optional field branchName to the response
- C. Adding a new optional query parameter to sort the results
- D. Renaming the response field balance to availableBalance
- E. Fixing a typo in the documentation of an existing endpoint

**Answer: D** (4-option form: C). Renaming the response field balance to availableBalance

**Explanation.** Breaking changes are not backward compatible and should be released as a new version; additive, non-breaking changes usually are not (SRC-385). Renaming a field breaks clients that read the old name.

**Why the other options are wrong:**
- A: A new endpoint leaves existing calls unchanged.
- B: Adding an optional field does not break clients that ignore unknown fields.
- C: An optional parameter does not affect existing requests.
- E: Documentation fixes do not change the API's behaviour.

**Sources:** SRC-385. **Revisit:** m17_learning_notes.md Lesson 2.3.

### 9. IT-13101 · S3.B.2.01 · application · D3 / L3 · STANDARD

**Question.** A payment API must return errors in one consistent, machine-readable shape. Which design follows RFC 9457?

- A. A different custom error format chosen by each endpoint's own team
- B. Always HTTP 200, with an "error": true flag inside the normal body
- C. A plain-text body that holds the server's full stack trace for debugging
- D. An empty body, relying on the status code alone
- E. A JSON body with type, title, status, detail and instance members

**Answer: E** (4-option form: D). A JSON body with type, title, status, detail and instance members

**Explanation.** RFC 9457 defines problem details (application/problem+json) with members type, title, status, detail and instance (SRC-382).

**Why the other options are wrong:**
- A: Per-endpoint formats are exactly the inconsistency to avoid.
- B: Hiding errors behind 200 breaks HTTP semantics and client handling.
- C: Stack traces leak internals and are not a standard error format.
- D: An empty body gives the client nothing specific to act on.

**Sources:** SRC-382. **Revisit:** m17_learning_notes.md Lesson 2.1.

### 10. IT-13102 · S3.B.2.05 · application · D3 / L3 · STANDARD

**Question.** A partner exceeds its limit of 100 requests per minute. What should the API return, and how should the partner's client react?

- A. 503 with no headers; the client retries immediately in a loop until it succeeds
- B. 404 Not Found; the client removes the endpoint from its configuration
- C. 429 with Retry-After; the client waits, then retries with backoff and jitter
- D. 200 with an empty body; the client assumes no data exists and moves on
- E. 401 Unauthorized; the client requests a fresh access token and repeats the call

**Answer: C** (4-option form: A). 429 with Retry-After; the client waits, then retries with backoff and jitter

**Explanation.** 429 Too Many Requests may carry Retry-After (SRC-071); clients should back off exponentially with jitter (SRC-070).

**Why the other options are wrong:**
- A: 503 means the service is unavailable to everyone, and tight retry loops worsen overload.
- B: The endpoint exists; only the rate is the issue.
- D: Hiding the limit behind 200 misleads the client.
- E: The token is valid; the problem is request rate, not authentication.

**Sources:** SRC-071, SRC-070. **Revisit:** m17_learning_notes.md Lesson 2.5.

### 11. IT-13103 · S3.B.2.04 · scenario · D3 / L3 · STANDARD

**Question.** A fintech partner's server calls the bank's account-verification API, with no customer present. Which combination gives the strongest authentication of the partner?

- A. A long-lived API key in a query parameter, so the partner can test calls easily in a browser
- B. An API key embedded in the bank's public mobile app and shared with the partner
- C. Mutual TLS plus a short-lived, narrowly scoped client-credentials token
- D. No authentication, relying on the partner's IP address published on its website
- E. HTTP Basic authentication with a shared password sent over plain HTTP for speed

**Answer: C** (4-option form: B). Mutual TLS plus a short-lived, narrowly scoped client-credentials token

**Explanation.** Mutual TLS authenticates the client by certificate and can bind tokens (SRC-388); the client credentials grant gives a machine client a scoped access token (SRC-023); bearer tokens should be short-lived and sent over TLS (SRC-364).

**Why the other options are wrong:**
- A: Static keys in URLs leak into logs and carry no scope or expiry.
- B: Keys in public apps can be extracted by anyone.
- D: A published IP address is not authentication.
- E: Basic over plain HTTP sends the password in cleartext (SRC-387).

**Sources:** SRC-388, SRC-023, SRC-364. **Revisit:** m17_learning_notes.md Lesson 2.4.

### 12. IT-13104 · S3.B.2.05 · scenario · D4 / L4 · CHALLENGING

**Question.** An API uses a fixed one-minute window limit of 100 requests. Logs show a client sent 100 requests at 10:00:59 and 100 more at 10:01:00, and all were accepted. What explains this, and which change prevents it?

- A. Boundary burst; a sliding window would count all 200 in the last minute
- B. Normal quota use; a monthly quota would block the second batch
- C. A gateway bug; fixed windows always reject any second batch inside one minute
- D. Clock drift on the client; asking clients to sync their clocks fixes the problem
- E. Token bucket behaviour; switching to a fixed window would stop the burst

**Answer: A** (4-option form: B). Boundary burst; a sliding window would count all 200 in the last minute

**Explanation.** A fixed window resets at each boundary, so a client can send up to twice the limit across the edge; sliding-window methods count requests within the last window (SRC-373).

**Why the other options are wrong:**
- B: A monthly quota caps total volume, not short bursts.
- C: This is expected fixed-window behaviour, not a bug.
- D: Server-side windows do not depend on client clocks.
- E: The system already uses a fixed window; that is the cause.

**Sources:** SRC-373. **Revisit:** m17_learning_notes.md Lesson 2.5.

## PS-M17-U3: Unit 3: Enterprise integration, API gateways, service-oriented architecture and message queues

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-13105 | S3.B.3.02 | D | D | D1 / L1 |
| 2 | IT-13106 | S3.B.3.06 | E | D | D2 / L1 |
| 3 | IT-13107 | S3.B.3.01 | E | D | D2 / L2 |
| 4 | IT-13108 | S3.B.3.03 | A | D | D2 / L2 |
| 5 | IT-13109 | S3.B.3.04 | A | B | D2 / L2 |
| 6 | IT-13110 | S3.B.3.05 | A | A | D2 / L2 |
| 7 | IT-13111 | S3.B.3.07 | E | C | D2 / L2 |
| 8 | IT-13112 | S3.B.3.02 | C | A | D3 / L3 |
| 9 | IT-13113 | S3.B.3.03 | A | D | D3 / L4 |
| 10 | IT-13114 | S3.B.3.04 | B | C | D3 / L4 |
| 11 | IT-13115 | S3.B.3.05 | C | D | D4 / L4 |
| 12 | IT-13116 | S3.B.3.01 | C | D | D4 / L5 |

### 1. IT-13105 · S3.B.3.02 · conceptual · D1 / L1 · FOUNDATION

**Question.** Which gateway function combines several back-end calls into a single response for the client?

- A. TLS termination
- B. Offloading
- C. Throttling
- D. Aggregation
- E. Routing

**Answer: D** (4-option form: D). Aggregation

**Explanation.** Gateway aggregation combines multiple back-end requests into one client request to reduce chattiness (SRC-377).

**Why the other options are wrong:**
- A: TLS termination ends the encrypted connection at the gateway.
- B: Offloading moves shared concerns such as authentication into the gateway.
- C: Throttling limits request rates.
- E: Routing sends each request to the right back end.

**Sources:** SRC-377. **Revisit:** m17_learning_notes.md Lesson 3.3.

### 2. IT-13106 · S3.B.3.06 · conceptual · D2 / L1 · FOUNDATION

**Question.** Which of these stores messages in partitioned logs that consumers read by tracking their own offset?

- A. A canonical data model
- B. An API gateway
- C. A webhook endpoint
- D. A WSDL contract
- E. Apache Kafka

**Answer: E** (4-option form: D). Apache Kafka

**Explanation.** Kafka consumers track their position (offset) in a partition, and ordering holds within a partition (SRC-375).

**Why the other options are wrong:**
- A: A canonical data model is an agreed message format, not a store.
- B: A gateway routes and secures API calls; it does not store message logs.
- C: A webhook endpoint receives HTTP POST callbacks.
- D: WSDL describes SOAP services.

**Sources:** SRC-375. **Revisit:** m17_learning_notes.md Lesson 3.6.

### 3. IT-13107 · S3.B.3.01 · conceptual · D2 / L2 · FOUNDATION

**Question.** In API-led connectivity, what is the role of a process API?

- A. It formats data specifically for one mobile app or user interface
- B. It replaces every system API so the core systems are called directly
- C. It connects directly to a single core system such as a database or CRM
- D. It encrypts traffic between the gateway and the back-end services
- E. It combines data from system APIs and applies reusable business logic

**Answer: E** (4-option form: D). It combines data from system APIs and applies reusable business logic

**Explanation.** Trailhead: system APIs connect to core systems; process APIs orchestrate and process data from system APIs and other process APIs; experience APIs deliver data optimised for interfaces or devices (SRC-374).

**Why the other options are wrong:**
- A: That is an experience API.
- B: Process APIs build on system APIs; they do not replace them.
- C: That is a system API.
- D: Encryption is TLS, not an API layer.

**Sources:** SRC-374. **Revisit:** m17_learning_notes.md Lesson 3.1.

### 4. IT-13108 · S3.B.3.03 · conceptual · D2 / L2 · FOUNDATION

**Question.** Which feature is typical of microservices but NOT of classic SOA?

- A. Each service manages its own database and is deployed independently
- B. Integration logic sits in a central enterprise service bus
- C. Services are intended to be reused by several applications
- D. Services expose reusable business capabilities through defined contracts
- E. Services communicate across the network rather than in one process

**Answer: A** (4-option form: D). Each service manages its own database and is deployed independently

**Explanation.** Microservices are small services in their own process, independently deployable, usually managing their own database (SRC-067). Classic SOA often shares enterprise databases and puts integration logic in an ESB.

**Why the other options are wrong:**
- B: A central ESB is typical of SOA, not microservices.
- C: Reuse is a core aim of SOA.
- D: Both SOA and microservices use service contracts.
- E: Both are distributed across the network.

**Sources:** SRC-067. **Revisit:** m17_learning_notes.md Lesson 3.2.

### 5. IT-13109 · S3.B.3.04 · conceptual · D2 / L2 · FOUNDATION

**Question.** How does a publish-subscribe topic differ from a point-to-point queue?

- A. Every subscriber to a topic gets a copy; a queued message goes to one consumer
- B. A topic requires SOAP messages; a queue requires JSON message bodies
- C. A topic delivers each message to one consumer; a queue sends a copy to every reader
- D. A topic stores messages permanently; a queue deletes messages before delivery
- E. A topic works only synchronously; a queue works only over HTTP connections

**Answer: A** (4-option form: B). Every subscriber to a topic gets a copy; a queued message goes to one consumer

**Explanation.** A Publish-Subscribe Channel delivers a copy of each message to every subscriber; a Point-to-Point Channel ensures only one receiver consumes a message (SRC-376, SRC-072).

**Why the other options are wrong:**
- B: Neither requires a particular payload format.
- C: This reverses the two.
- D: Retention varies by product; this is not the defining difference.
- E: Both are forms of asynchronous messaging, not tied to HTTP.

**Sources:** SRC-376, SRC-072. **Revisit:** m17_learning_notes.md Lesson 3.4.

### 6. IT-13110 · S3.B.3.05 · conceptual · D2 / L2 · FOUNDATION

**Question.** Under at-least-once delivery, what can happen to a message?

- A. It is never lost but may be delivered more than once
- B. It is delivered only when every consumer is online
- C. It is delivered exactly once with no extra features
- D. It is always delivered in global order across partitions
- E. It may be lost but is never delivered more than once

**Answer: A** (4-option form: A). It is never lost but may be delivered more than once

**Explanation.** At least once: messages are never lost but may be redelivered; at most once: may be lost, never redelivered (SRC-375).

**Why the other options are wrong:**
- B: Brokers store messages for consumers that are offline.
- C: Exactly-once needs extra features such as an idempotent producer and transactions.
- D: Ordering is guaranteed only within a partition.
- E: That is at-most-once.

**Sources:** SRC-375. **Revisit:** m17_learning_notes.md Lesson 3.5.

### 7. IT-13111 · S3.B.3.07 · conceptual · D2 / L2 · FOUNDATION

**Question.** An integration component waits for responses from three credit bureaus and, once all have arrived, publishes one combined message. Which pattern is this?

- A. Splitter
- B. Message filter
- C. Recipient list
- D. Message translator
- E. Aggregator

**Answer: E** (4-option form: C). Aggregator

**Explanation.** An Aggregator collects related messages until a complete set has arrived, then publishes a single combined message (SRC-376).

**Why the other options are wrong:**
- A: A splitter breaks one message into several.
- B: A filter passes or drops messages.
- C: A recipient list sends one message to several receivers.
- D: A translator changes a message's format.

**Sources:** SRC-376. **Revisit:** m17_learning_notes.md Lesson 3.7.

### 8. IT-13112 · S3.B.3.02 · application · D3 / L3 · STANDARD

**Question.** An architect proposes putting the loan-eligibility rules inside the API gateway "since every request passes through it anyway". What is the best response?

- A. Agree, since gateways are designed to hold all of a bank's business rules
- B. Disagree, since gateways work only with SOAP
- C. Keep the gateway to shared concerns; rules belong in the loan service
- D. Disagree, since gateways cannot inspect request contents or apply any policy
- E. Agree, since putting rules there removes the need for any back-end services

**Answer: C** (4-option form: A). Keep the gateway to shared concerns; rules belong in the loan service

**Explanation.** Gateway offloading covers shared concerns such as authentication, TLS termination, rate limiting and logging (SRC-377); business rules stay in services so the gateway does not become a central bottleneck that every team must change.

**Why the other options are wrong:**
- A: Gateways handle cross-cutting concerns, not all business logic.
- B: Gateways work with REST and other API styles.
- D: Gateways can validate and apply policies, so this reason is wrong.
- E: Services are still needed to implement the business.

**Sources:** SRC-377. **Revisit:** m17_learning_notes.md Lesson 3.3.

### 9. IT-13113 · S3.B.3.03 · scenario · D3 / L4 · STANDARD

**Question.** A bank's ESB holds the routing and transformation logic for 60 services, owned by one middleware team. Every loan-rule change must wait for an ESB release. What is the main trade-off of moving the loan product to microservices?

- A. Independent change for the loan team, but harder monitoring and data consistency
- B. Security improves automatically, because microservices cannot be reached over a network
- C. Data consistency becomes simpler, because all services then share one central database
- D. Release speed falls, as the ESB team must approve each deploy
- E. Nothing is gained, because microservices still keep all integration logic inside the ESB

**Answer: A** (4-option form: D). Independent change for the loan team, but harder monitoring and data consistency

**Explanation.** Microservices are independently deployable and own their data (SRC-067), so the loan team can change on its own schedule; the cost is distributed operations: monitoring, service discovery and consistency across services.

**Why the other options are wrong:**
- B: Microservices communicate over the network and need their own security.
- C: Microservices usually have a database per service, which makes consistency harder.
- D: Independent deployment removes the central release dependency.
- E: Microservices move integration logic out of a central bus.

**Sources:** SRC-067. **Revisit:** m17_learning_notes.md Lesson 3.2.

### 10. IT-13114 · S3.B.3.04 · scenario · D3 / L4 · STANDARD

**Question.** A "loan disbursed" message must reach accounting, the SMS service and the data warehouse. The team put it on one queue that all three read, and each system now misses most messages. What is the fix?

- A. Shorten the queue's retention time so that messages are delivered sooner
- B. Publish to a topic with a subscription for each of the three systems
- C. Send each message three times to the same queue in quick succession
- D. Make the three systems poll the loan database every second for changes
- E. Add more consumer instances to the queue so that messages are read faster

**Answer: B** (4-option form: C). Publish to a topic with a subscription for each of the three systems

**Explanation.** On a point-to-point queue each message goes to only one consumer; a publish-subscribe topic gives every subscriber its own copy (SRC-376, SRC-072).

**Why the other options are wrong:**
- A: Retention does not change who receives a message.
- C: Duplicates on one queue still land with whichever consumer takes them, unpredictably.
- D: Polling the database couples systems and adds load.
- E: More consumers on a queue still share messages; each goes to one of them.

**Sources:** SRC-376, SRC-072. **Revisit:** m17_learning_notes.md Lesson 3.4.

### 11. IT-13115 · S3.B.3.05 · scenario · D4 / L4 · CHALLENGING

**Question.** A consumer credits interest from a queue. It processes a message, credits Rs 120, then crashes before acknowledging; the broker redelivers and the account is credited twice. Which change best prevents this?

- A. Acknowledge each message before processing it so redelivery never happens
- B. Send all failed messages straight to the dead-letter queue without a retry
- C. Record processed message IDs and skip repeats (idempotent consumer)
- D. Switch the queue to a topic so that every service receives the credit
- E. Run more consumer instances to shorten the crash window

**Answer: C** (4-option form: D). Record processed message IDs and skip repeats (idempotent consumer)

**Explanation.** Processing before committing gives at-least-once delivery, so redelivery after a crash is expected (SRC-375); an Idempotent Receiver can safely receive the same message more than once (SRC-376).

**Why the other options are wrong:**
- A: Committing first gives at-most-once delivery: a crash would lose the credit instead.
- B: The DLQ is for messages that keep failing, not for normal redelivery.
- D: A topic would deliver the credit message to more consumers, not fewer.
- E: More instances do not remove duplicates after a crash.

**Sources:** SRC-375, SRC-376. **Revisit:** m17_learning_notes.md Lesson 3.5.

### 12. IT-13116 · S3.B.3.01 · scenario · D4 / L5 · CHALLENGING

**Question.** A bank has core banking, CRM and loan systems. Mobile, branch and chatbot channels each need a combined customer view, and more channels are planned. Each channel team now builds its own links to all three back ends. Which design best reduces duplication as channels grow?

- A. Keep point-to-point links, and ask every new channel team to copy the code of the mobile team
- B. Put the customer-view logic into the mobile app and let other channels call the app
- C. System APIs per back end, one reusable process API, and a thin experience API per channel
- D. Let each channel read the three back-end databases directly with shared read-only credentials
- E. Merge all three back ends into a single new database before allowing any further channels

**Answer: C** (4-option form: D). System APIs per back end, one reusable process API, and a thin experience API per channel

**Explanation.** API-led connectivity layers system, process and experience APIs so new consumers reuse existing APIs instead of building new point-to-point links (SRC-374). Point-to-point links grow roughly as n(n-1)/2.

**Why the other options are wrong:**
- A: Copying code multiplies point-to-point links and duplicated logic.
- B: A mobile app is not a server-side integration layer.
- D: Direct database access bypasses business rules and couples channels to schemas.
- E: A large migration is not needed to solve channel duplication.

**Sources:** SRC-374. **Revisit:** m17_learning_notes.md Lesson 3.1.

## PS-M17-U4: Unit 4: Data transformation, validation, routing, orchestration and event-driven integration

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-13117 | S3.B.4.02 | B | B | D1 / L1 |
| 2 | IT-13118 | S3.B.4.04 | E | A | D1 / L1 |
| 3 | IT-13119 | S3.B.4.05 | E | B | D2 / L2 |
| 4 | IT-13120 | S3.B.4.06 | A | A | D2 / L2 |
| 5 | IT-13121 | S3.B.4.01 | E | A | D2 / L2 |
| 6 | IT-13122 | S3.B.4.03 | E | A | D2 / L2 |
| 7 | IT-13123 | S3.B.4.04 | B | D | D2 / L2 |
| 8 | IT-13124 | S3.B.4.05 | A | B | D4 / L4 |

### 1. IT-13117 · S3.B.4.02 · conceptual · D1 / L1 · FOUNDATION

**Question.** Which standard specifies messages for card-originated financial transactions exchanged between acquirers and card issuers?

- A. ISO 4217
- B. ISO 8583
- C. ISO 20022
- D. ISO 9001
- E. ISO 27001

**Answer: B** (4-option form: B). ISO 8583

**Explanation.** ISO 8583 provides a common interface for card-originated financial transaction messages between acquirers and issuers (SRC-383). ISO 20022 is the broad financial messaging methodology (SRC-378).

**Why the other options are wrong:**
- A: ISO 4217 defines currency codes.
- C: ISO 20022 covers broad financial messaging such as payments and securities.
- D: ISO 9001 is a quality-management standard.
- E: ISO 27001 is an information-security management standard.

**Sources:** SRC-383, SRC-378. **Revisit:** m17_learning_notes.md Lesson 4.2.

### 2. IT-13118 · S3.B.4.04 · conceptual · D1 / L1 · FOUNDATION

**Question.** Which pattern passes on only the messages that meet given criteria and discards the rest?

- A. Aggregator
- B. Content enricher
- C. Splitter
- D. Recipient list
- E. Message filter

**Answer: E** (4-option form: A). Message filter

**Explanation.** A Message Filter lets a message through only if it meets given criteria and discards the rest (SRC-376).

**Why the other options are wrong:**
- A: An aggregator combines several messages into one.
- B: An enricher adds data to a message.
- C: A splitter breaks one message into several.
- D: A recipient list forwards a message to several chosen receivers.

**Sources:** SRC-376. **Revisit:** m17_learning_notes.md Lesson 4.4.

### 3. IT-13119 · S3.B.4.05 · conceptual · D2 / L2 · FOUNDATION

**Question.** What distinguishes choreography from orchestration?

- A. All services must share one database and one schema
- B. Services may communicate only through a shared file
- C. A central component directs each service step by step
- D. Every step must run synchronously over SOAP messages
- E. Services react to events with no central coordinator

**Answer: E** (4-option form: B). Services react to events with no central coordinator

**Explanation.** In choreography each service publishes and subscribes to events and decides for itself what to do, with no central coordinator; in orchestration a central orchestrator directs the services (SRC-073).

**Why the other options are wrong:**
- A: Neither style requires a shared database.
- B: Shared files are a different integration style.
- C: That describes orchestration.
- D: Choreography usually uses asynchronous events.

**Sources:** SRC-073. **Revisit:** m17_learning_notes.md Lesson 4.5.

### 4. IT-13120 · S3.B.4.06 · conceptual · D2 / L2 · STANDARD

**Question.** A webhook receiver gets an HTTP POST claiming to be a payment-status event. What should it do before acting on it?

- A. Recompute the HMAC signature with the secret; compare in constant time
- B. Poll the provider every second instead, since webhooks cannot be verified
- C. Accept the event only if its JSON body contains the word "verified"
- D. Reply with the shared secret so that the provider can confirm its identity
- E. Trust the event, because only the provider could know the receiver's URL

**Answer: A** (4-option form: A). Recompute the HMAC signature with the secret; compare in constant time

**Explanation.** GitHub's guidance: validate the signature before processing by recomputing the HMAC SHA-256 digest with the shared secret and comparing in constant time, never with plain equality (SRC-386).

**Why the other options are wrong:**
- B: Webhooks can be verified by signature; polling wastes calls.
- C: Body text can be forged; only the signature proves origin.
- D: The secret must never be sent back or exposed.
- E: URLs leak; anyone who learns one could send fake events.

**Sources:** SRC-386. **Revisit:** m17_learning_notes.md Lesson 4.6.

### 5. IT-13121 · S3.B.4.01 · application · D2 / L2 · FOUNDATION

**Question.** Eight bank systems exchange customer data in different formats. Why does adopting a canonical data model reduce integration work?

- A. It removes the need to validate any incoming customer message
- B. It merges the eight systems' databases into one shared database
- C. Each pair of systems agrees its own format
- D. It forces every system to switch its internal storage to XML
- E. Each system translates only to and from one shared format

**Answer: E** (4-option form: A). Each system translates only to and from one shared format

**Explanation.** A Canonical Data Model is an application-independent format each application translates to and from, so fewer translators are needed (SRC-376): 2n instead of up to n(n-1).

**Why the other options are wrong:**
- A: Messages must still be validated.
- B: A canonical model is a message format, not a shared database.
- C: Pairwise private formats are the problem a canonical model solves.
- D: Systems keep their internal formats; only the exchange format is shared.

**Sources:** SRC-376. **Revisit:** m17_learning_notes.md Lesson 4.1.

### 6. IT-13122 · S3.B.4.03 · application · D2 / L2 · FOUNDATION

**Question.** Before a payment message is routed, an integration step looks up the IFSC code and adds the beneficiary bank's name and branch to the message. Which pattern is this?

- A. Message filter
- B. Message translator
- C. Dead letter channel
- D. Content-based router
- E. Content enricher

**Answer: E** (4-option form: A). Content enricher

**Explanation.** A Content Enricher accesses an external data source to add missing information to a message (SRC-376).

**Why the other options are wrong:**
- A: A filter passes or drops messages; it adds nothing.
- B: A translator changes format, not content from another source.
- C: A dead letter channel holds messages that cannot be delivered or processed.
- D: A router chooses a destination; it does not add data.

**Sources:** SRC-376. **Revisit:** m17_learning_notes.md Lesson 4.3.

### 7. IT-13123 · S3.B.4.04 · application · D2 / L2 · STANDARD

**Question.** Each high-value transfer must be sent to core banking, AML screening and the audit store, while low-value transfers go only to core banking. Which pattern decides the receivers for each message?

- A. Message translator
- B. Recipient list
- C. Point-to-point channel
- D. Message filter
- E. Splitter

**Answer: B** (4-option form: D). Recipient list

**Explanation.** A Recipient List inspects each message, determines a list of recipients and forwards the message to each of them (SRC-376).

**Why the other options are wrong:**
- A: A translator converts format.
- C: A point-to-point channel delivers each message to a single receiver.
- D: A filter has one output and drops what does not match.
- E: A splitter breaks one message into parts; it does not choose recipients.

**Sources:** SRC-376. **Revisit:** m17_learning_notes.md Lesson 4.4.

### 8. IT-13124 · S3.B.4.05 · scenario · D4 / L4 · CHALLENGING

**Question.** Loan origination runs fixed steps: KYC, bureau check, scoring, underwriter approval, sanction letter and disbursement. Auditors need one place to see each application's status and failures. Which coordination style fits best, and why?

- A. Orchestration, because flow, state and error handling sit in one auditable place
- B. Choreography, because services reacting to events give auditors the clearest end-to-end view
- C. Neither; each loan step should be a separate batch job with no link to the others
- D. Choreography, because ordered steps with human approvals cannot be run by an orchestrator
- E. Orchestration, because services then need no logs

**Answer: A** (4-option form: B). Orchestration, because flow, state and error handling sit in one auditable place

**Explanation.** An orchestrator holds the process order and handles failures centrally, giving visibility; choreography makes the overall flow harder to see and monitor (SRC-073).

**Why the other options are wrong:**
- B: Choreography spreads the flow across services, making the end-to-end view harder.
- C: Unlinked batch jobs lose the process state auditors need.
- D: Orchestrators commonly manage ordered steps and human approvals.
- E: Services still need their own logs for audit.

**Sources:** SRC-073. **Revisit:** m17_learning_notes.md Lesson 4.5.

## PS-M17-U5: Unit 5: Integration of enterprise applications and AI/ML services through APIs

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-13125 | S3.B.5.02 | B | C | D1 / L1 |
| 2 | IT-13126 | S3.B.5.01 | C | C | D2 / L2 |
| 3 | IT-13127 | S3.B.5.03 | C | A | D2 / L2 |
| 4 | IT-13128 | S3.B.5.05 | D | B | D2 / L2 |
| 5 | IT-13129 | S3.B.5.02 | A | A | D3 / L3 |
| 6 | IT-13130 | S3.B.5.04 | B | C | D3 / L3 |
| 7 | IT-13131 | S3.B.5.03 | D | D | D3 / L4 |
| 8 | IT-13132 | S3.B.5.04 | B | B | D4 / L5 |

### 1. IT-13125 · S3.B.5.02 · conceptual · D1 / L1 · FOUNDATION

**Question.** Where should a bank keep the API key it uses to call a hosted LLM service?

- A. In a public code repository so that every team can find it quickly
- B. On the bank's servers in a secrets vault, never inside client apps
- C. In the URL query string of each request so that it is easy to rotate
- D. Inside the mobile app's code so that requests go straight to the provider
- E. In the web page's JavaScript so that browsers can call the model directly

**Answer: B** (4-option form: C). On the bank's servers in a secrets vault, never inside client apps

**Explanation.** A leaked key lets anyone use the account and spend its budget, so keys stay server-side in a vault and calls go through the bank's back end or gateway (Lesson 5.2). The provider API reference (SRC-101) is the source for how requests are sent; key handling here is general security practice.

**Why the other options are wrong:**
- A: Public repositories expose secrets to everyone.
- C: URLs are logged and cached.
- D: App code can be extracted by anyone who installs the app.
- E: Browser JavaScript is visible to every user.

**Sources:** SRC-101. **Revisit:** m17_learning_notes.md Lesson 5.2.

### 2. IT-13126 · S3.B.5.01 · conceptual · D2 / L2 · FOUNDATION

**Question.** Under the Open Inference Protocol (V2), what does an orchestrator learn from a model server's readiness endpoint?

- A. What price is charged for each inference request
- B. Which customers were scored in the last batch run
- C. Whether it can accept inference traffic now
- D. Whether the model's predictions are accurate enough
- E. Tokens used by the last request

**Answer: C** (4-option form: C). Whether it can accept inference traffic now

**Explanation.** The protocol defines liveness (v2/health/live), readiness (v2/health/ready) and per-model ready endpoints, so traffic goes only to servers ready to serve (SRC-379).

**Why the other options are wrong:**
- A: Pricing is not part of the protocol.
- B: Health endpoints return no business data.
- D: Readiness does not measure model accuracy; that needs evaluation.
- E: Token usage is an LLM API concept, not a health check.

**Sources:** SRC-379. **Revisit:** m17_learning_notes.md Lesson 5.1.

### 3. IT-13127 · S3.B.5.03 · conceptual · D2 / L2 · FOUNDATION

**Question.** Which use case is best served by batch inference?

- A. Checking a live UPI transfer for fraud before completion
- B. Showing a balance prediction while the user waits on screen
- C. Refreshing cross-sell scores for every customer overnight
- D. Replying to a customer typing in the chatbot right now
- E. Approving or blocking a card payment during authorisation

**Answer: C** (4-option form: A). Refreshing cross-sell scores for every customer overnight

**Explanation.** Batch inference scores large datasets on a schedule where throughput and cost matter more than latency; provider batch APIs are asynchronous and can take hours (SRC-384).

**Why the other options are wrong:**
- A: Fraud checks before completion must be real-time.
- B: A user waiting on screen needs a synchronous answer.
- D: A live chat needs an immediate response.
- E: Card authorisation needs a synchronous, real-time score.

**Sources:** SRC-384. **Revisit:** m17_learning_notes.md Lesson 5.3.

### 4. IT-13128 · S3.B.5.05 · conceptual · D2 / L2 · FOUNDATION

**Question.** Why do AI gateways often limit LLM traffic by tokens rather than only by number of requests?

- A. Token limits remove the need to authenticate callers at the AI gateway
- B. Token limits guarantee that every model answer is factually correct
- C. Request counting is impossible for HTTP traffic that carries JSON bodies
- D. Cost grows with tokens, so one long request can outweigh many short ones
- E. Providers charge one flat price per request whatever its length

**Answer: D** (4-option form: B). Cost grows with tokens, so one long request can outweigh many short ones

**Explanation.** LLM cost and load depend on tokens; AI gateway features such as token-based limits and token metrics address this (SRC-380, one vendor's product, as an example of the general idea).

**Why the other options are wrong:**
- A: Authentication is still needed.
- B: Limits control usage; they say nothing about correctness.
- C: Gateways count requests easily; it is just not enough on its own.
- E: LLM providers commonly price by tokens, not per request.

**Sources:** SRC-380. **Revisit:** m17_learning_notes.md Lesson 5.5.

### 5. IT-13129 · S3.B.5.02 · application · D3 / L3 · STANDARD

**Question.** A summarisation call to Anthropic's Messages API returns stop_reason "max_tokens". What does this indicate, and what should the application do?

- A. Output hit its token limit and may be cut off; flag it or raise the limit
- B. The provider is overloaded; switch to batch
- C. The request was refused for safety reasons and must be rewritten by the user
- D. The model finished naturally, so the summary can be shown to the user as complete
- E. The API key has run out of credit, so the application should rotate the key

**Answer: A** (4-option form: A). Output hit its token limit and may be cut off; flag it or raise the limit

**Explanation.** In Anthropic's API (provider-specific), max_tokens sets the maximum output length, and stop_reason "max_tokens" means generation stopped at that limit, so the answer may be truncated (SRC-101, SRC-102).

**Why the other options are wrong:**
- B: Overload is reported with an error status, not this stop reason.
- C: Refusals are reported with a different stop reason.
- D: A natural finish is reported as end_turn.
- E: Billing problems are reported as errors, not as this stop reason.

**Sources:** SRC-101, SRC-102. **Revisit:** m17_learning_notes.md Lesson 5.2.

### 6. IT-13130 · S3.B.5.04 · application · D3 / L3 · STANDARD

**Question.** A credit-scoring model sometimes fails to respond within its time limit. How should the loan origination system handle this?

- A. Retry the scoring call indefinitely in a tight loop until it succeeds
- B. Use a timeout with a fallback (rules or manual review) and log the case
- C. Reject the loan automatically and stop accepting applications until fixed
- D. Approve the loan automatically whenever the model does not respond in time
- E. Wait without any time limit until the model eventually returns a score

**Answer: B** (4-option form: C). Use a timeout with a fallback (rules or manual review) and log the case

**Explanation.** Integrations with AI services need timeouts and fallbacks (rules, previous score or manual review) so a model outage does not stop lending, plus audit logs of what was used (Lesson 5.4; retry guidance SRC-070).

**Why the other options are wrong:**
- A: Tight retry loops worsen overload (SRC-070).
- C: Halting all lending for one dependency is disproportionate.
- D: Auto-approval on failure is unsafe.
- E: Unbounded waits block the workflow.

**Sources:** SRC-070. **Revisit:** m17_learning_notes.md Lesson 5.4.

### 7. IT-13131 · S3.B.5.03 · scenario · D3 / L4 · STANDARD

**Question.** Branch staff upload 40-page loan files for AI field extraction, which can take several minutes per file. The current design makes the loan system wait on one synchronous call, and requests time out. Which redesign fits best?

- A. Move extraction to a monthly batch run so the loan system never needs to wait
- B. Remove extraction and ask staff to type every field into the system by hand
- C. Raise the synchronous timeout to 30 minutes and keep the loan screen waiting
- D. Return 202 with a job ID and notify the loan system when extraction is done
- E. Retry the synchronous call five times in a row whenever it times out

**Answer: D** (4-option form: D). Return 202 with a job ID and notify the loan system when extraction is done

**Explanation.** Long-running work suits asynchronous integration: accept with 202 and a status link or notification (SRC-372). A monthly batch is too slow for a live loan, and longer synchronous waits tie up the caller.

**Why the other options are wrong:**
- A: A monthly batch delays each loan by weeks.
- B: This abandons the automation instead of integrating it properly.
- C: Long synchronous waits block users and resources.
- E: Repeated retries multiply load and cost without fixing the cause.

**Sources:** SRC-372. **Revisit:** m17_learning_notes.md Lesson 5.3.

### 8. IT-13132 · S3.B.5.04 · scenario · D4 / L5 · CHALLENGING

**Question.** A team proposes that an LLM read each loan file from the document management system and post the sanctioned loan directly into core banking. Which redesign best fits safe enterprise integration?

- A. Let the LLM post into core banking, and ask branch staff to check the ledger at the end of each month
- B. LLM extracts fields; an underwriter approves; the loan system posts via the core API
- C. Give the LLM write access to the core banking database so that postings happen without any API layer
- D. Replace the loan system with the LLM so that one component handles documents, decisions and postings
- E. Keep direct posting, but run the LLM twice and compare

**Answer: B** (4-option form: B). LLM extracts fields; an underwriter approves; the loan system posts via the core API

**Explanation.** Model outputs should be recommendations: the system of record changes only through its own validated process, with human approval, least privilege and audit logs (Lesson 5.4). Data-location and other rules (for example RBI payment data storage, SRC-120) must also be checked before external processing.

**Why the other options are wrong:**
- A: Month-end checks find errors after money has moved.
- C: Direct database writes bypass the core system's business rules and controls.
- D: One component doing everything removes separation of duties and audit points.
- E: Agreement between two runs does not add validation, approval or audit.

**Sources:** SRC-120. **Revisit:** m17_learning_notes.md Lesson 5.4.
