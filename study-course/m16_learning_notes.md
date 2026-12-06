# Module M16: Identity and Access: Authentication, Authorisation, OAuth 2.0 and SSO (learning notes)

**Course:** SBI Deputy Manager (Data Scientist) personal study course, Professional Knowledge paper
**Module:** M16. Position 16 of 21 in the canonical order and in the recommended study sequence (Phase 2, straight after M15). It is taught **before** M17 because API authentication (S3.B.2) depends on it (see `course_structure.md` §3).
**Official scope:** Section iv, subsection S4.A "Security": bullet S4.A.1 (8 microtopics)
**Version:** m16 v1 (draft), 5 December 2026. Fast-moving facts are dated "as of 2026-12-05".
**Status:** DRAFT_FOR_REVIEW. The academic package v1.1.1 governs content; the study-first policy (`policy/revision_rules_effective.json`) governs how you use it. The official SBI syllabus (SRC-001) is the final authority.

---

## How to use these notes

1. **Read the prerequisites recap (below).** It restates the few web ideas this module uses.
2. **Study one lesson at a time.** Each lesson is one microtopic and carries its ID, for example `S4.A.1.06`. The lessons build on each other: who you are (authentication) → what you may do (authorisation) → how one application gets limited access on your behalf (OAuth 2.0) → how it learns who you are (OpenID Connect) → how one login serves many applications (SSO).
3. **Finish the unit.** The unit ends with a comparison table, misconceptions, banking applications and a revision summary.
4. **Then practise.** Open `m16_practice_questions.json` and take the set. Check answers in `m16_answer_key.md` only after you finish.
5. **Log every miss** with an error tag (`CONCEPT_GAP`, `CONFUSION_BETWEEN_SIMILAR_TERMS`, `MISREAD_QUESTION`, `CALCULATION_SLIP`, `TIME_PRESSURE_GUESS`, `OVERTHINKING_CHANGED_CORRECT`, `OUT_OF_SYLLABUS_UNKNOWN`).

**References to other modules.** Mentions of other modules (for example "API keys and mutual TLS in M17" or "hashing in M18") are pointers for context only. Nothing here requires you to study another module first.

### Label legend

Labels are the same as in M09: `[FACT · SRC-xxx]` (stated in an inspected source), `[EXPLANATION]` (the author's teaching explanation), `[ILLUSTRATIVE]` (invented example), `[DERIVED]` (arithmetic on sourced facts), `[VERSIONED as of 2026-12-05]` (fast-moving fact), `[DESIGN]` (a course choice), `[HYPOTHESIS]` (untested inference about the exam), `[FLAG]` (not fully supported; treat with caution). Badges: `EXPLICIT`, `IMPLIED`, `SUPPORTING`, `OPTIONAL · MANAGER SYLLABUS`.

**Source access note.** The standards here are primary documents: IETF RFCs (OAuth 2.0, PKCE, JWT, bearer tokens, device grant, OAuth security best practice), the OpenID Foundation's OpenID Connect Core, OASIS SAML, NIST and OWASP. They were read through a web-fetch tool that returns an extract, not the raw document. Quotes are as returned. Access methods are in `m16_source_additions.csv`.

**Vendor neutrality.** OAuth 2.0, OpenID Connect and SAML are open standards. Product names (identity providers, cloud IAM services) are not needed for this module and are not used in any question.

### Exam facts that frame this module

- `[FACT · SRC-001]` Section iv (Security, Testing, Cloud and Deployment) has 10 questions and 17 marks. There is no negative marking and no calculator.
- `[FACT · external_question_analysis.csv]` No analysed external question maps to S4.A.1. Every question here is authored from the primary standards.
- `[DESIGN]` SBI publishes no topic weightage. Nothing here claims how many questions a topic will get.

---

## Prerequisites recap

`[DESIGN]` The package graph (`prerequisite_graph_design_D03`) says S4.A.1 depends on S3.A.1 (application architecture: client-server, front end and back end; module M13, studied in Phase 1). This module uses only these ideas from it:

| Idea used here | Short recap | Full lesson |
|---|---|---|
| Client and server | `[FACT · SRC-066]` In the client-server model, a client (for example a browser or mobile app) sends requests and a server sends back responses. | M13 |
| HTTP request with headers | `[EXPLANATION]` Every web or API request carries headers. The `Authorization` header is where credentials such as tokens are sent. | M13 (HTTP), M17 |
| JSON | `[FACT · SRC-068]` JSON is a lightweight, text-based format for data interchange, built from objects (name-value pairs) and arrays. | M13 |

If one of these still feels unclear, the recap is enough for this module.

---

## Module map

| Unit | Official bullet (verbatim, SRC-001) | Lessons (microtopic IDs, in teaching order) | Est. minutes (package) |
|---|---|---|---|
| 1 | S4.A.1 "Authentication and authorisation; IAM, OAuth 2.0, tokens and Single Sign-On" | S4.A.1.01, .02, .03, .04, .05, .06, .07, .08 | 130 |
| | **Total** | **8 microtopics**: all core (5 explicit, 3 implied) | **130** |

`[DESIGN]` The teaching order is the ID order, because the package already numbers these topics in the order they build on each other.

`[DESIGN]` Suggested schedule at 15.5 hours a week: lessons 1.1–1.3 in one weekday block, 1.4–1.6 in a second, 1.7–1.8 and the revision summary in a third, then the practice set.

---


## Unit 1. Authentication and authorisation; IAM, OAuth 2.0, tokens and Single Sign-On (S4.A.1)

**Official bullet (verbatim, SRC-001):** "Authentication and authorisation; IAM, OAuth 2.0, tokens and Single Sign-On"

### Unit learning objectives

By the end of this unit you should be able to:

1. Distinguish authentication from authorisation, and 401 from 403 in that light.
2. Name the three authentication factors and explain what makes authentication multi-factor.
3. Explain IAM, compare RBAC with ABAC, and apply least privilege.
4. Name the four OAuth 2.0 roles and choose the right grant type for a client.
5. Explain access and refresh tokens, JWT structure, expiry, bearer use and scopes.
6. Distinguish OpenID Connect from OAuth 2.0, and SAML from OIDC for single sign-on.

### The big picture

```mermaid
flowchart LR
    U[User] -->|1 proves identity: password + OTP| IdP[Authorization server / identity provider]
    IdP -->|2 ID token: who the user is - OIDC| App[Client application]
    IdP -->|3 access token: what the app may do - OAuth 2.0| App
    App -->|4 Authorization: Bearer access-token| API[Resource server / API]
    API -->|5 checks token, scope and policy: RBAC or ABAC| Data[(Protected data)]
```

`[EXPLANATION]` Authentication answers "who are you?". Authorisation answers "what are you allowed to do?". OAuth 2.0 is a standard way for an application to get a limited, revocable access token to call an API on a user's behalf. OpenID Connect adds a standard way for the application to learn who the user is. Single sign-on lets one login at an identity provider serve many applications.

---

### Lesson 1.1 · S4.A.1.01 · Authentication vs authorisation · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Define authentication and authorisation.
- Classify a control or failure as one or the other, including HTTP 401 vs 403.

**Concept**

`[FACT · SRC-367]` OWASP defines authorisation as "the process of verifying that a requested action or service is approved for a specific entity," and separates it from authentication, which confirms an entity's identity. A logged-in user may still be refused some actions, and some public resources need no authentication at all.

`[EXPLANATION]`

| | Authentication (AuthN) | Authorisation (AuthZ) |
|---|---|---|
| Question | Who are you? | What may you do? |
| Happens | First | After identity is known (or for anonymous access rules) |
| Evidence | Password, OTP, biometric, certificate | Roles, attributes, policies, scopes |
| Typical failure | Wrong password, expired session | Clerk tries to approve a loan above their limit |
| HTTP status (taught in M17) | **401 Unauthorized**: credentials missing or invalid (despite its name, it is about authentication) | **403 Forbidden**: identity known, action not permitted |

**Worked example (L4 analysis)** `[ILLUSTRATIVE]`

Officer Rao logs into the loan system with password and OTP (authentication succeeds). She opens a loan file from another region and gets "Access denied". This is an **authorisation** decision: the system knows exactly who she is and refuses the action by policy. If her session had expired, the error would be an authentication failure, and re-login would fix it. Re-login will not fix an authorisation refusal.

**Common mistakes**
- Thinking a strong login (MFA) makes authorisation checks unnecessary. Authenticated users can still try actions they are not allowed.
- Reading 401 "Unauthorized" literally. It signals failed or missing authentication; 403 signals refused authorisation.

**Exam takeaways**
- AuthN = identity; AuthZ = permission. AuthN usually comes first.
- 401 = not (validly) authenticated; 403 = authenticated but not allowed.

---

### Lesson 1.2 · S4.A.1.02 · Authentication factors and MFA (knowledge, possession, inherence) · `IMPLIED` · P2 · max L2 · banking context

**Learning objectives**
- Name and give examples of the three factor types.
- Decide whether a login is multi-factor.

**Concept**

`[FACT · SRC-368]` The NIST glossary defines multi-factor authentication as "authentication using two or more different factors to achieve authentication." The factors are "something you know (e.g., PIN, password)," "something you have (e.g., cryptographic identification device, token)," and "something you are (e.g., biometric)."

`[FACT · SRC-361]` NIST SP 800-63B (revision 4) adds: biometrics "SHALL only be used as part of multi-factor authentication with a physical authenticator"; one-time codes sent over the telephone network (SMS or voice) are a **restricted** authenticator, which may be used only with risk acceptance and an unrestricted alternative; passwords, OTPs and out-of-band codes are **not** phishing-resistant. `[VERSIONED as of 2026-12-05]`

`[EXPLANATION]` The three factors are also called **knowledge** (know), **possession** (have) and **inherence** (are). Multi-factor means factors from **different** categories. Two passwords are still single-factor.

**Worked example** `[ILLUSTRATIVE]`

| Login | Factors | MFA? |
|---|---|---|
| Password + security question | know + know | No (same category) |
| Password + OTP from a registered phone | know + have | Yes |
| Debit card + PIN at an ATM | have + know | Yes |
| Fingerprint unlocking a registered device key | are + have | Yes |

**Common mistakes**
- Counting two items of the same category as two factors.
- Thinking any MFA stops phishing. OTP codes can be phished; phishing-resistant methods use cryptographic binding to the real site.

**Exam takeaways**
- Know / have / are = knowledge / possession / inherence.
- MFA = two or more **different** factor types (SRC-368).

---

### Lesson 1.3 · S4.A.1.03 · Identity and Access Management (IAM): identities, roles, policies; RBAC vs ABAC; least privilege · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Explain the parts of IAM.
- Compare RBAC and ABAC and choose between them for a scenario.
- Apply least privilege and deny-by-default.

**Concept**

`[EXPLANATION]` **Identity and Access Management (IAM)** is the set of processes and systems that create and manage **identities** (people, applications, services), authenticate them, and decide through **roles** and **policies** what each identity may do, across the identity's life (joiner, mover, leaver).

`[FACT · SRC-367]` Role-based access control (RBAC) grants access based on the roles assigned to a user. Attribute-based access control (ABAC) bases decisions on subject and object attributes, environmental conditions and policies. OWASP's cheat sheet states that "ABAC and ReBAC should typically be preferred for application development", because they give finer-grained logic and avoid "role explosion", while acknowledging that RBAC is long established and popular.

`[FACT · SRC-363]` NIST describes ABAC as a methodology in which authorisation to perform operations "is determined by evaluating attributes associated with the subject, object, requested operations, and, in some cases, environment conditions against policy, rules, or relationships that describe the allowable operations."

`[FACT · SRC-367]` Least privilege means "assigning users only the minimum privileges necessary to complete their job," reviewed periodically to catch privilege creep. Applications "should be configured to deny access by default," and "permission should be validated correctly on every request."

`[EXPLANATION]`

| | RBAC | ABAC |
|---|---|---|
| Decision based on | The user's role(s) | Attributes of user, resource, action and environment |
| Example rule | "Branch Manager may approve loans" | "Approve if user.role = Manager AND loan.amount ≤ user.limit AND loan.branch = user.branch AND time is in business hours" |
| Strength | Simple, maps to job structure, easy to review | Fine-grained, context-aware, fewer roles |
| Weakness | Role explosion when every exception needs a new role | Policies are harder to design and test |

**Worked example (L4 choice)** `[ILLUSTRATIVE]`

A bank wants: officers may view only customer files of their own branch; approval limits depend on grade; nobody may approve outside business hours. With pure RBAC, it would need roles like "Grade-II-Officer-Branch-0457". This is role explosion. ABAC expresses it with three attributes (branch, grade limit, time). A common practical answer is both: roles for coarse access, attributes for the fine rules.

**Common mistakes**
- Thinking least privilege is a one-time setup. Privileges creep as people move; review them.
- Thinking ABAC replaces authentication. ABAC is an authorisation model.

**Exam takeaways**
- IAM = identities + authentication + roles/policies + lifecycle.
- RBAC: permissions via roles. ABAC: permissions via attributes and context (SRC-363, SRC-367).
- Least privilege, deny by default, check on every request.

---

### Lesson 1.4 · S4.A.1.04 · OAuth 2.0 roles: resource owner, client, authorization server, resource server · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Name and define the four OAuth 2.0 roles.
- Identify each role in a scenario.

**Concept**

`[FACT · SRC-023]` RFC 6749 (the OAuth 2.0 Authorization Framework) defines four roles:

| Role | Definition (RFC 6749 §1.1) |
|---|---|
| Resource owner | "An entity capable of granting access to a protected resource." When it is a person, it is the end-user. |
| Resource server | The server hosting the protected resources, which accepts and responds to requests made with access tokens. |
| Client | "An application making protected resource requests on behalf of the resource owner and with its authorization." |
| Authorization server | "The server issuing access tokens to the client after successfully authenticating the resource owner and obtaining authorization." |

`[EXPLANATION]` OAuth 2.0 solves one problem: letting an application act on your behalf **without giving it your password**. You log in at the authorization server, approve limited access, and the application receives a token instead.

**Worked example** `[ILLUSTRATIVE]` A budgeting app wants to read your account balance from your bank's API (an account-aggregator style flow).

| Role | Who |
|---|---|
| Resource owner | You, the account holder |
| Client | The budgeting app |
| Authorization server | The bank's login and consent service |
| Resource server | The bank's account-balance API |

**Common mistakes**
- Calling the end-user "the client". In OAuth, the client is the application.
- Thinking the resource server issues tokens. The authorization server issues them; the resource server accepts them.

**Exam takeaways**
- Four roles: resource owner (user), client (app), authorization server (issues tokens), resource server (API).

---

### Lesson 1.5 · S4.A.1.05 · OAuth 2.0 grant types: authorization code (+PKCE), client credentials, device code, refresh token; deprecated implicit and password grants · `IMPLIED` · P2 · max L2

**Learning objectives**
- Choose the right grant type for a type of client.
- Explain why implicit and password grants are no longer recommended, and what PKCE adds.

**Concept**

`[FACT · SRC-023]` RFC 6749 defines four grant types (authorization code, implicit, resource owner password credentials, client credentials) and allows extensions. It defines two client types: **confidential** clients, "capable of maintaining the confidentiality of their credentials" (for example on a secure server), and **public** clients, which cannot (for example native mobile apps and browser-based apps). Refresh tokens are issued by the authorization server and used by the client to obtain a new access token when the current one expires; they are "never sent to resource servers."

`[FACT · SRC-359]` PKCE (Proof Key for Code Exchange, RFC 7636) protects the authorization code grant against an attacker who "intercepts the authorization code returned from the authorization endpoint." The client creates a random **code verifier**, sends a derived **code challenge** (S256: BASE64URL(SHA256(verifier))) in the authorisation request, and later sends the verifier to the token endpoint, where the server recomputes and compares.

`[FACT · SRC-365]` The device authorization grant (RFC 8628) is for devices "that either lack a browser" or have limited input, such as smart TVs. The device shows a `user_code` and a `verification_uri`; the user approves on another device; the device polls the token endpoint (`authorization_pending` while waiting, `slow_down` if polling too fast).

`[FACT · SRC-358]` RFC 9700 (OAuth 2.0 Security Best Current Practice, BCP 240, January 2025): clients "SHOULD NOT use the implicit grant"; the resource owner password credentials grant "MUST NOT be used"; "public clients MUST use PKCE" and PKCE is recommended for confidential clients; refresh tokens for public clients "MUST be sender-constrained or use refresh token rotation."

`[EXPLANATION]` Choosing a grant:

| Situation | Grant |
|---|---|
| A user signs in to a web, mobile or single-page app that calls an API on their behalf | Authorization code **with PKCE** |
| A back-end service calls another service with no user involved (machine-to-machine) | Client credentials |
| A smart TV, kiosk or command-line tool with no easy keyboard or browser | Device authorization (device code) |
| An access token has expired and the user should not log in again | Refresh token grant |
| Old designs: token returned in the browser redirect / app collects the user's password | Implicit / password grant: **do not use** (SRC-358) |

**Common mistakes**
- Using client credentials for a user-facing app. There is no user in that grant, so the token cannot represent the user's consent.
- Thinking PKCE is only for mobile apps. RFC 9700 requires it for all public clients and recommends it for confidential ones.

**Exam takeaways**
- User + app → authorization code + PKCE. Service-to-service → client credentials. No keyboard → device code. Renew → refresh token.
- Implicit: SHOULD NOT. Password grant: MUST NOT (SRC-358).

---

### Lesson 1.6 · S4.A.1.06 · Tokens: access vs refresh tokens, JWT structure (header.payload.signature), expiry, bearer tokens, scopes · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Compare access and refresh tokens.
- Read a JWT's structure and its standard claims.
- Explain bearer-token risk, expiry and scopes.

**Access vs refresh tokens**

`[FACT · SRC-023]` "Access tokens are credentials used to access protected resources," usually limited in scope and duration. Refresh tokens are used only with the authorization server to get new access tokens, and are never sent to resource servers.

`[EXPLANATION]`

| | Access token | Refresh token |
|---|---|---|
| Sent to | The API (resource server) on every call | Only the authorization server |
| Lifetime | Short (minutes to about an hour) | Longer |
| If stolen | Usable until it expires | Can mint new access tokens, so it is protected more strongly (rotation or sender-constraint, SRC-358) |

**JWT structure**

`[FACT · SRC-360]` RFC 7519: "JSON Web Token (JWT) is a compact, URL-safe means of representing claims to be transferred between two parties." A JWT is written as base64url-encoded parts separated by periods; a signed JWT has three: header, payload (claims) and signature. Registered claims include `iss` (issuer), `sub` (subject), `aud` (intended audience; a recipient not listed must reject it), `exp` (time on or after which it must not be accepted), `nbf` (not before), `iat` (issued at) and `jti` (unique ID, helps prevent replay). A signed JWT (JWS) is integrity-protected, **not encrypted**: anyone holding it can read the claims. Encryption needs JWE.

```text
eyJhbGciOiJSUzI1NiJ9 . eyJzdWIiOiJjdXN0LTQ0MTciLCJzY29wZSI6ImFjY291bnRzOnJlYWQiLCJleHAiOjE3OTk5OTk5OTl9 . (signature)
      header                          payload (claims)                                                    signature
```

Reading note: each part is base64url text. Decoding the middle part gives JSON such as `{"sub":"cust-4417","scope":"accounts:read","exp":1799999999}`. The signature lets the API check that nobody changed the header or payload.

**Bearer tokens, expiry and scopes**

`[FACT · SRC-364]` RFC 6750: with a bearer token, "any party in possession of the token (a "bearer") can use the token in any way" a legitimate holder could; no proof of possession is required. It is sent in the `Authorization: Bearer <token>` header, always over TLS, should be short-lived (generally one hour or less) and should not be put in page URLs.

`[FACT · SRC-358]` "The privileges associated with an access token SHOULD be restricted to the minimum required," and access tokens should be audience-restricted to a specific resource server, using the `aud` claim or the `scope` parameter.

`[EXPLANATION]` A **scope** is a named permission the token carries, such as `accounts:read` or `payments:initiate`. The user consents to scopes; the API checks that the token's scope covers the request.

**Worked example (L4 analysis)** `[ILLUSTRATIVE]` A developer logs full API requests, including the `Authorization` header, to a shared log. Why is this serious, and what limits the damage? Anyone who reads the log can replay the bearer tokens, because possession is enough (SRC-364). Short expiry limits the window; narrow scopes and audience restriction limit what a stolen token can do (SRC-358); and tokens should never be logged.

**Common mistakes**
- "The JWT payload is secret." A signed JWT is readable by anyone; do not put secrets in it.
- "A valid signature means the request is allowed." The API must also check `exp`, `aud` and scope.

**Exam takeaways**
- JWT = header.payload.signature, base64url; signed ≠ encrypted (SRC-360).
- Bearer = whoever holds it can use it: TLS, short expiry, never in URLs or logs (SRC-364).
- Scopes and audience restrict what a token can do (SRC-358).

---

### Lesson 1.7 · S4.A.1.07 · OpenID Connect (ID token) vs OAuth 2.0 · `IMPLIED` · P2 · max L4

**Learning objectives**
- Explain what OpenID Connect adds to OAuth 2.0.
- Distinguish an ID token from an access token.

**Concept**

`[FACT · SRC-362]` "OpenID Connect 1.0 is a simple identity layer on top of the OAuth 2.0 protocol." "The ID Token is represented as a JSON Web Token (JWT)" containing claims about the end-user's authentication; `iss`, `sub`, `aud`, `exp` and `iat` are required. OpenID Connect requests "MUST contain the `openid` scope value." The UserInfo endpoint returns information about the end-user when presented with an access token.

`[EXPLANATION]` OAuth 2.0 is about **authorisation**: it gives a client an access token to call an API. It does not itself define how the client learns who the user is. OpenID Connect (OIDC) adds **authentication** information in a standard form: the ID token.

| | Access token (OAuth 2.0) | ID token (OIDC) |
|---|---|---|
| Purpose | Lets the client call an API | Tells the client who logged in, when and how |
| Audience | The resource server (API) | The client application itself |
| Format | Not fixed by OAuth (may be opaque or a JWT) | Always a JWT |
| Should be sent to APIs? | Yes | No: it is for the client |

**Worked example (L4)** `[ILLUSTRATIVE]` A bank's staff portal must (a) know which employee logged in, and (b) call the HR API for their leave balance. It requests scopes `openid profile leave:read`. It reads the ID token to display "Welcome, A. Rao" and to start a session; it sends only the access token to the HR API. Using the ID token as an API credential would be a design error, because its audience is the portal, not the API.

**Common mistakes**
- Saying "we use OAuth for login" when what is meant is OIDC. Plain OAuth 2.0 grants access; OIDC provides identity.
- Sending the ID token to APIs instead of the access token.

**Exam takeaways**
- OIDC = identity layer on OAuth 2.0; the ID token is a JWT about the authentication (SRC-362).
- Access token → API; ID token → client. `openid` scope triggers OIDC.

---

### Lesson 1.8 · S4.A.1.08 · Single Sign-On: SAML vs OIDC; identity provider vs service provider · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Define SSO, identity provider and service provider.
- Compare SAML and OIDC and choose one for a scenario.

**Concept**

`[FACT · SRC-366]` SAML (Security Assertion Markup Language, OASIS) is an XML-based framework "for exchanging security information between online business partners." The **identity provider (IdP)** authenticates the user and issues assertions; the **service provider (SP)** relies on those assertions to grant access. In web-browser SSO, a user logged in at one site can reach a partner site without logging in again. Assertions can carry authentication, attribute and authorisation-decision statements. Messages travel by bindings such as HTTP Redirect and HTTP POST. The flow can be SP-initiated (more common) or IdP-initiated.

`[EXPLANATION]` **Single sign-on (SSO)** means one authentication at a trusted identity provider gives access to several applications, each of which trusts the IdP instead of keeping its own passwords. In OIDC terms, the IdP is the OpenID Provider and the application is the relying party.

| | SAML 2.0 | OpenID Connect |
|---|---|---|
| Data format | XML assertions | JSON; ID token is a JWT |
| Built on | Its own protocol and bindings (browser redirects and form posts) | OAuth 2.0 |
| Typical home | Enterprise web SSO between organisations, older enterprise applications | Modern web, mobile and single-page apps, and APIs |
| Gives API access tokens too? | Not by itself | Yes, through the underlying OAuth 2.0 flow |

**Worked example (L4 choice)** `[ILLUSTRATIVE]` A bank wants staff to use one login for (a) an older vendor HR portal that supports only SAML, and (b) a new mobile app that also calls internal APIs. The sensible design: one corporate IdP that speaks both. Use SAML for the HR portal and OIDC (with OAuth 2.0 access tokens) for the mobile app. Choosing SAML for the mobile app would leave the API-access problem unsolved.

**Common mistakes**
- Thinking SSO means sharing one password across systems. In SSO, applications never see the password; they trust the IdP's assertion or token.
- Confusing IdP and SP. The IdP authenticates; the SP (the application) relies on it.

**Exam takeaways**
- SSO: log in once at an IdP; SPs trust its assertions or tokens.
- SAML = XML assertions, enterprise web SSO. OIDC = JWT ID tokens on OAuth 2.0, modern apps and APIs.

---

### Unit 1 comparisons

| Pair | First | Second | How to tell them apart |
|---|---|---|---|
| Authentication vs authorisation | Who are you? | What may you do? | Identity or permission? |
| 401 vs 403 | Not (validly) authenticated | Authenticated but forbidden | Would logging in again help? |
| RBAC vs ABAC | Access via roles | Access via attributes and context | Does the rule mention branch, amount, time? |
| Access vs refresh token | Sent to the API, short-lived | Sent only to the authorization server, longer-lived | Where is it sent? |
| Signed (JWS) vs encrypted (JWE) JWT | Integrity: readable by anyone | Confidentiality: readable only with the key | Can a holder read the claims? |
| OAuth 2.0 vs OIDC | Delegated authorisation (access token) | Authentication identity layer (ID token) | Is the goal API access or knowing who logged in? |
| Confidential vs public client | Can keep a secret (server) | Cannot (mobile, browser app) | Where does the code run? |
| SAML vs OIDC | XML assertions | JSON / JWT on OAuth 2.0 | Format and platform |
| IdP vs SP | Authenticates, issues assertions | Relies on them | Who checks the password? |

### Unit 1 misconceptions checklist

- [ ] "401 means not allowed." 401 is an authentication failure; 403 is the authorisation refusal.
- [ ] "Password + security question is two-factor." Both are knowledge factors.
- [ ] "The end-user is the OAuth client." The client is the application.
- [ ] "The implicit grant is fine for single-page apps." RFC 9700: SHOULD NOT; use authorization code + PKCE.
- [ ] "JWT contents are secret." Signed JWTs are readable.
- [ ] "OAuth 2.0 is a login protocol." OIDC adds login (identity) on top.
- [ ] "SSO shares the password with every app." Apps trust the IdP and never see the password.

### Banking applications `[ILLUSTRATIVE]`

- Internet banking: password + device-bound OTP or app approval (MFA), with step-up authentication for high-value transfers.
- Staff systems: RBAC for job roles plus ABAC rules for branch, amount limits and business hours; quarterly access reviews for least privilege.
- Open-banking style data sharing: the customer consents at the bank's authorization server; the third-party app gets a short-lived, narrowly scoped access token, never the customer's password.
- Workforce SSO: one corporate identity provider; SAML for older vendor portals, OIDC for new internal apps.

### Unit 1 revision summary

1. AuthN = identity, AuthZ = permission; 401 vs 403 (SRC-367).
2. MFA = two or more different factor types: know / have / are (SRC-368); SMS OTP is restricted; OTPs are not phishing-resistant (SRC-361).
3. IAM: identities, roles, policies, lifecycle. RBAC by roles; ABAC by attributes (SRC-363, SRC-367). Least privilege, deny by default, check every request.
4. OAuth roles: resource owner, client, authorization server, resource server (SRC-023).
5. Grants: authorization code + PKCE (users), client credentials (machines), device code (no keyboard), refresh token (renew). No implicit, never password grant (SRC-358, SRC-359, SRC-365).
6. JWT = header.payload.signature, signed not encrypted; bearer tokens: TLS, short-lived, not in URLs; scopes and audience restrict tokens (SRC-360, SRC-364, SRC-358).
7. OIDC: identity layer on OAuth 2.0, ID token is a JWT for the client (SRC-362).
8. SSO: IdP authenticates, SP relies; SAML = XML, OIDC = JWT on OAuth 2.0 (SRC-366).

---

## Module M16 final revision sheet (one page)

| Topic | Remember |
|---|---|
| AuthN vs AuthZ | Who you are vs what you may do; 401 vs 403 |
| Factors | Know (password, PIN), have (phone, token, card), are (biometric); MFA needs different types |
| IAM | Identities, roles, policies, joiner-mover-leaver; least privilege; deny by default |
| RBAC vs ABAC | Roles vs attributes (user, resource, action, environment); ABAC avoids role explosion |
| OAuth roles | Resource owner, client, authorization server, resource server |
| Grants | Code + PKCE; client credentials; device code; refresh token; implicit SHOULD NOT; password MUST NOT |
| PKCE | Verifier kept by client; challenge = BASE64URL(SHA256(verifier)) sent first; verifier sent at token exchange |
| Tokens | Access → API, short; refresh → authorization server only |
| JWT | header.payload.signature; iss, sub, aud, exp, nbf, iat, jti; signed ≠ encrypted |
| Bearer | Possession = use; TLS; ≤ about 1 hour; not in URLs or logs |
| OIDC | Identity layer on OAuth 2.0; ID token (JWT) for the client; `openid` scope |
| SSO | IdP authenticates, SP relies; SAML XML vs OIDC JWT |

## Sources cited in this module

All IDs resolve in `academic-handoff/source_register.csv` or, for SRC-358 onward, in `m16_source_additions.csv` (pending merge). New sources were read through a web-fetch tool that returns an extract.

| ID | Source | Used for |
|---|---|---|
| SRC-001 | SBI advertisement CRPD/SCO/2026-27/31 | Bullet text, exam facts |
| SRC-023 | IETF RFC 6749, The OAuth 2.0 Authorization Framework | Roles, grant types, client types, access and refresh tokens (re-accessed 5 Dec 2026: §1.1, §1.3–1.5, §2.1) |
| SRC-066 | MDN, Client-Server Overview | Prerequisite recap |
| SRC-068 | IETF RFC 8259, JSON | Prerequisite recap |
| SRC-358 | IETF RFC 9700, OAuth 2.0 Security Best Current Practice (BCP 240) | Deprecated grants, PKCE, refresh-token protection, token privilege restriction |
| SRC-359 | IETF RFC 7636, PKCE | Code verifier and challenge |
| SRC-360 | IETF RFC 7519, JSON Web Token | JWT structure and claims |
| SRC-361 | NIST SP 800-63B (rev. 4), Authenticators | Biometrics, restricted SMS OTP, phishing resistance |
| SRC-362 | OpenID Foundation, OpenID Connect Core 1.0 | ID token, openid scope, UserInfo |
| SRC-363 | NIST ITL Bulletin, ABAC definition and considerations | ABAC definition |
| SRC-364 | IETF RFC 6750, Bearer Token Usage | Bearer tokens |
| SRC-365 | IETF RFC 8628, Device Authorization Grant | Device code flow |
| SRC-366 | OASIS, SAML V2.0 Technical Overview | SAML, IdP and SP, web SSO |
| SRC-367 | OWASP, Authorization Cheat Sheet | AuthZ definition, RBAC vs ABAC, least privilege, deny by default |
| SRC-368 | NIST CSRC Glossary, Multi-Factor Authentication | Factors and MFA definition |
