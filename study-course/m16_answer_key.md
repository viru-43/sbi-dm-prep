# Module M16: answer key and explanations

**Status:** Reviewed 2026-12-05 (Claude (delegated review for Virendra)): 19 items APPROVED, 0 RETIRED (none), 0 kept DRAFT_FOR_REVIEW. All items stay inactive (active=false). Do not open this file until you have answered the whole set.

**Version:** m16 v1 (5 Dec 2026).

**How to read it.** Each entry gives the keyed answer for the 5-option form and for the 4-option form (`options_4` in the question file), the explanation with source IDs, why each wrong option is wrong, and the lesson to revisit. Source IDs resolve in the source register.

**After checking:** tag each miss with one error tag (CONCEPT_GAP, CONFUSION_BETWEEN_SIMILAR_TERMS, MISREAD_QUESTION, CALCULATION_SLIP, TIME_PRESSURE_GUESS, OVERTHINKING_CHANGED_CORRECT, OUT_OF_SYLLABUS_UNKNOWN) and re-read the named lesson before re-trying.

## PS-M16-U1: Unit 1: Authentication and authorisation; IAM, OAuth 2.0, tokens and Single Sign-On

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-13050 | S4.A.1.02 | D | C | D1 / L1 |
| 2 | IT-13051 | S4.A.1.04 | A | B | D1 / L1 |
| 3 | IT-13052 | S4.A.1.05 | B | C | D1 / L1 |
| 4 | IT-13053 | S4.A.1.01 | B | D | D1 / L2 |
| 5 | IT-13054 | S4.A.1.03 | E | C | D2 / L2 |
| 6 | IT-13055 | S4.A.1.06 | A | B | D2 / L2 |
| 7 | IT-13056 | S4.A.1.07 | C | D | D2 / L2 |
| 8 | IT-13057 | S4.A.1.08 | E | A | D2 / L2 |
| 9 | IT-13058 | S4.A.1.02 | A | D | D2 / L2 |
| 10 | IT-13059 | S4.A.1.04 | D | A | D2 / L2 |
| 11 | IT-13060 | S4.A.1.05 | E | C | D2 / L2 |
| 12 | IT-13061 | S4.A.1.01 | C | A | D3 / L3 |
| 13 | IT-13062 | S4.A.1.03 | C | D | D3 / L3 |
| 14 | IT-13063 | S4.A.1.06 | D | B | D3 / L3 |
| 15 | IT-13064 | S4.A.1.01 | B | B | D4 / L4 |
| 16 | IT-13065 | S4.A.1.03 | D | C | D4 / L4 |
| 17 | IT-13066 | S4.A.1.06 | B | B | D4 / L4 |
| 18 | IT-13067 | S4.A.1.07 | C | A | D4 / L4 |
| 19 | IT-13068 | S4.A.1.08 | A | A | D4 / L4 |

### 1. IT-13050 · S4.A.1.02 · conceptual · D1 / L1 · FOUNDATION

**Question.** A fingerprint used to unlock a device belongs to which authentication factor category?

- A. Something you know (knowledge)
- B. Somewhere you are (location)
- C. Something you have (possession)
- D. Something you are (inherence)
- E. Something you do (behaviour)

**Answer: D** (4-option form: C). Something you are (inherence)

**Explanation.** The NIST glossary lists the factors as something you know (PIN, password), something you have (token) and something you are (biometric) (SRC-368). A fingerprint is a biometric.

**Why the other options are wrong:**
- A: Knowledge factors are secrets such as passwords and PINs.
- B: Location is a contextual signal, not one of the three factors in the NIST definition.
- C: Possession factors are physical or cryptographic devices such as tokens and phones.
- E: Behaviour is not one of the three factor categories in the NIST definition.

**Sources:** SRC-368. **Revisit:** m16_learning_notes.md Lesson 1.2.

### 2. IT-13051 · S4.A.1.04 · conceptual · D1 / L1 · FOUNDATION

**Question.** Which OAuth 2.0 role hosts the protected data and accepts access tokens on incoming API calls?

- A. The resource server
- B. The resource owner
- C. The authorization server
- D. The client application
- E. The user agent

**Answer: A** (4-option form: B). The resource server

**Explanation.** RFC 6749: the resource server hosts the protected resources and accepts and responds to requests made with access tokens (SRC-023).

**Why the other options are wrong:**
- B: The resource owner grants permission; it does not issue tokens.
- C: The authorization server issues access tokens; it does not host the protected data.
- D: The client requests and uses tokens.
- E: The user agent (browser) carries redirects; it does not issue tokens.

**Sources:** SRC-023. **Revisit:** m16_learning_notes.md Lesson 1.4.

### 3. IT-13052 · S4.A.1.05 · conceptual · D1 / L1 · FOUNDATION

**Question.** Which OAuth 2.0 grant type suits a back-end service calling another service with no user involved?

- A. Authorization code
- B. Client credentials
- C. Password grant
- D. Implicit grant
- E. Device authorization

**Answer: B** (4-option form: C). Client credentials

**Explanation.** RFC 6749 defines the client credentials grant; it is used when the client acts on its own behalf, with no resource owner present (SRC-023, Lesson 1.5).

**Why the other options are wrong:**
- A: Authorization code involves a user who logs in and consents.
- C: The password grant MUST NOT be used (SRC-358).
- D: The implicit grant SHOULD NOT be used and involves a user (SRC-358).
- E: The device grant is for input-constrained devices with a user (SRC-365).

**Sources:** SRC-023, SRC-358. **Revisit:** m16_learning_notes.md Lesson 1.5.

### 4. IT-13053 · S4.A.1.01 · conceptual · D1 / L2 · FOUNDATION

**Question.** Which statement correctly distinguishes authentication from authorisation?

- A. Authentication and authorisation are two names for the same login check in practice
- B. Authentication confirms who the user is; authorisation decides what that user may do
- C. Authentication protects data at rest; authorisation protects data in transit over a network
- D. Authentication decides what the user may do; authorisation confirms who the user is
- E. Authentication applies to staff users only; authorisation applies to customers only

**Answer: B** (4-option form: D). Authentication confirms who the user is; authorisation decides what that user may do

**Explanation.** OWASP defines authorisation as verifying that a requested action is approved for a specific entity, and distinguishes it from authentication, which confirms identity (SRC-367).

**Why the other options are wrong:**
- A: They are separate checks: an authenticated user can still be refused an action.
- C: Data-at-rest and in-transit protection is encryption, not identity or permission.
- D: This reverses the two definitions.
- E: Both apply to every kind of user.

**Sources:** SRC-367. **Revisit:** m16_learning_notes.md Lesson 1.1.

### 5. IT-13054 · S4.A.1.03 · conceptual · D2 / L2 · FOUNDATION

**Question.** What is the defining feature of attribute-based access control (ABAC)?

- A. All users receive the same permissions, which are then reduced after any misuse is found
- B. Access is granted only from a fixed list of approved IP addresses kept by the network team
- C. Each resource owner personally decides who may access their files by editing a list
- D. Permissions are attached to job roles, and each user is assigned one or more of those roles
- E. Decisions evaluate attributes of the user, resource, action and environment against policy

**Answer: E** (4-option form: C). Decisions evaluate attributes of the user, resource, action and environment against policy

**Explanation.** NIST: in ABAC, authorisation is determined by evaluating attributes of the subject, object, requested operation and, in some cases, environment conditions against policy (SRC-363).

**Why the other options are wrong:**
- A: Granting everything first contradicts least privilege and deny-by-default.
- B: An IP allow-list is a single network rule, not an attribute-based policy model.
- C: That describes owner-managed (discretionary) access lists, not ABAC.
- D: That describes role-based access control (RBAC).

**Sources:** SRC-363, SRC-367. **Revisit:** m16_learning_notes.md Lesson 1.3.

### 6. IT-13055 · S4.A.1.06 · conceptual · D2 / L2 · FOUNDATION

**Question.** What are the three parts of a signed JSON Web Token (JWT), in order?

- A. Header, payload, signature
- B. Header, key, payload
- C. Issuer, subject, audience
- D. Payload, header and then checksum
- E. Signature, body, footer

**Answer: A** (4-option form: B). Header, payload, signature

**Explanation.** A signed JWT is three base64url-encoded parts separated by periods: header, payload (claims) and signature (SRC-360).

**Why the other options are wrong:**
- B: A JWT never contains the signing key.
- C: These are registered claims inside the payload, not the parts of the token.
- D: The order is wrong, and the third part is a signature, not a checksum.
- E: There is no body or footer part in a JWT.

**Sources:** SRC-360. **Revisit:** m16_learning_notes.md Lesson 1.6.

### 7. IT-13056 · S4.A.1.07 · conceptual · D2 / L2 · FOUNDATION

**Question.** What does OpenID Connect add to OAuth 2.0?

- A. A replacement for scopes, so that APIs no longer need to check what a token allows
- B. A rate-limiting scheme that stops clients from requesting too many tokens per minute
- C. An identity layer, including an ID token (a JWT) that tells the client who logged in
- D. A way to send refresh tokens to resource servers so that APIs can renew them directly
- E. A new encryption standard that replaces TLS for all API calls made with access tokens

**Answer: C** (4-option form: D). An identity layer, including an ID token (a JWT) that tells the client who logged in

**Explanation.** "OpenID Connect 1.0 is a simple identity layer on top of the OAuth 2.0 protocol"; the ID Token is represented as a JWT with claims about the end-user's authentication (SRC-362).

**Why the other options are wrong:**
- A: OIDC uses scopes (it requires the openid scope); it does not remove them.
- B: Rate limiting is not what OIDC defines.
- D: Refresh tokens are never sent to resource servers (SRC-023).
- E: OIDC does not replace TLS.

**Sources:** SRC-362, SRC-023. **Revisit:** m16_learning_notes.md Lesson 1.7.

### 8. IT-13057 · S4.A.1.08 · conceptual · D2 / L2 · FOUNDATION

**Question.** In SAML single sign-on, what is the role of the identity provider (IdP)?

- A. It hosts the business application that the user is trying to open after login
- B. It encrypts all traffic between the user's browser and each business application
- C. It decides the HTML layout of the login page shown by each service provider
- D. It stores the user's password inside every service provider's own database
- E. It authenticates the user and issues assertions that service providers rely on

**Answer: E** (4-option form: A). It authenticates the user and issues assertions that service providers rely on

**Explanation.** In SAML, the identity provider authenticates the user and issues assertions; the service provider relies on those assertions to grant access (SRC-366).

**Why the other options are wrong:**
- A: The application the user opens is the service provider.
- B: Transport encryption is TLS, not the IdP's role.
- C: Page layout is not part of the IdP's role.
- D: In SSO, service providers do not hold the user's password.

**Sources:** SRC-366. **Revisit:** m16_learning_notes.md Lesson 1.8.

### 9. IT-13058 · S4.A.1.02 · application · D2 / L2 · STANDARD

**Question.** Which login is genuinely multi-factor?

- A. A password plus a one-time code from the customer's registered phone
- B. A password typed twice to confirm that it has been entered correctly
- C. A four-digit PIN plus a second, different four-digit PIN set by the user
- D. A username plus a password that must be changed every thirty days
- E. A password plus the answer to a stored security question about a school

**Answer: A** (4-option form: D). A password plus a one-time code from the customer's registered phone

**Explanation.** MFA needs two or more different factors (SRC-368). Password (know) + code from a registered phone (have) combines two categories; the others combine two knowledge items.

**Why the other options are wrong:**
- B: Typing the same secret twice is still one knowledge factor.
- C: Two PINs are both knowledge factors.
- D: A username is an identifier, not a factor; the password is one knowledge factor.
- E: A security answer is another knowledge factor, so this is single-factor.

**Sources:** SRC-368, SRC-361. **Revisit:** m16_learning_notes.md Lesson 1.2.

### 10. IT-13059 · S4.A.1.04 · application · D2 / L2 · STANDARD

**Question.** A budgeting app reads a customer's balance from a bank API after the customer approves access on the bank's consent page. In OAuth 2.0 terms, what is the budgeting app?

- A. The resource server
- B. The identity token
- C. The authorization server
- D. The client
- E. The resource owner

**Answer: D** (4-option form: A). The client

**Explanation.** The client is "an application making protected resource requests on behalf of the resource owner and with its authorization" (SRC-023). The customer is the resource owner; the bank API is the resource server; the bank's consent service is the authorization server.

**Why the other options are wrong:**
- A: The bank's balance API is the resource server.
- B: A token is not an OAuth role.
- C: The bank's login and consent service is the authorization server.
- E: The customer, who owns the account data, is the resource owner.

**Sources:** SRC-023. **Revisit:** m16_learning_notes.md Lesson 1.4.

### 11. IT-13060 · S4.A.1.05 · application · D2 / L2 · STANDARD

**Question.** According to RFC 9700 (OAuth 2.0 Security Best Current Practice), what should a new mobile banking app use to obtain tokens for a signed-in user?

- A. The password grant over a TLS connection
- B. The client credentials grant with an app secret
- C. The implicit grant with a short token life
- D. The device grant with a code shown on screen
- E. The authorization code grant with PKCE

**Answer: E** (4-option form: C). The authorization code grant with PKCE

**Explanation.** RFC 9700: "Public clients MUST use PKCE", clients "SHOULD NOT use the implicit grant", and the resource owner password credentials grant "MUST NOT be used" (SRC-358). A mobile app is a public client (SRC-023).

**Why the other options are wrong:**
- A: RFC 9700 says the password grant MUST NOT be used, with or without TLS.
- B: A mobile app cannot keep a secret, and client credentials has no user.
- C: RFC 9700 says clients SHOULD NOT use the implicit grant.
- D: The device grant is for devices without a browser or keyboard; phones have both.

**Sources:** SRC-358, SRC-023. **Revisit:** m16_learning_notes.md Lesson 1.5.

### 12. IT-13061 · S4.A.1.01 · application · D3 / L3 · STANDARD

**Question.** A loan officer logs in successfully with password and OTP, then tries to open a loan file from another region and is refused by policy. Which HTTP status code best fits the refusal?

- A. 401 Unauthorized, because her password must be re-entered before any further request
- B. 429 Too Many Requests, because she has exceeded her daily quota of file openings
- C. 403 Forbidden, because her identity is known but the action is not permitted
- D. 404 Not Found, because files of other regions do not exist on this server at all
- E. 500 Internal Server Error, because the access policy has failed to load correctly

**Answer: C** (4-option form: A). 403 Forbidden, because her identity is known but the action is not permitted

**Explanation.** She is authenticated; the refusal is an authorisation decision. 403 signals that the identity is known but the action is forbidden; 401 signals missing or invalid authentication (Lesson 1.1, SRC-367).

**Why the other options are wrong:**
- A: Re-entering credentials would not help: authentication already succeeded.
- B: Nothing in the scenario involves rate limits.
- D: The file exists; the policy refuses access to it.
- E: The policy worked as intended; this is not a server fault.

**Sources:** SRC-367. **Revisit:** m16_learning_notes.md Lesson 1.1.

### 13. IT-13062 · S4.A.1.03 · application · D3 / L3 · STANDARD

**Question.** Which practice best applies the principle of least privilege to bank staff accounts?

- A. Let users keep all rights from previous postings so that transfers between branches are smoother
- B. Give new joiners broad access at first and remove rights once their actual duties become clear
- C. Give each user only the access their job needs and review it periodically for privilege creep
- D. Allow access by default and deny only the specific actions that have been misused before
- E. Give every officer administrator rights on their own machine so that support calls are fewer

**Answer: C** (4-option form: D). Give each user only the access their job needs and review it periodically for privilege creep

**Explanation.** Least privilege means "assigning users only the minimum privileges necessary to complete their job," with periodic reviews to catch privilege creep; applications should deny access by default (SRC-367).

**Why the other options are wrong:**
- A: Keeping old rights after a move is exactly privilege creep.
- B: Starting broad violates least privilege from day one.
- D: OWASP advises deny by default, not allow by default.
- E: Administrator rights exceed what most jobs need.

**Sources:** SRC-367. **Revisit:** m16_learning_notes.md Lesson 1.3.

### 14. IT-13063 · S4.A.1.06 · application · D3 / L3 · STANDARD

**Question.** A developer stores a customer's PAN number inside the payload of a signed (JWS) JWT, believing it is hidden. What is wrong?

- A. The payload is hashed, so the PAN can never be read back by the API when it needs it
- B. JWT payloads are encrypted by default, but PAN numbers must be stored in the header instead
- C. The signature encrypts the payload, but only for tokens whose expiry has not yet passed
- D. A signed JWT is integrity-protected, not encrypted, so any holder can read the claims
- E. Only the issuer can decode the payload, so the problem is that the token is too long

**Answer: D** (4-option form: B). A signed JWT is integrity-protected, not encrypted, so any holder can read the claims

**Explanation.** RFC 7519: claims can be in a JWS (signed or MACed) or a JWE (encrypted). JWS gives integrity, not confidentiality, so a signed-only JWT's claims are readable by anyone who has it (SRC-360).

**Why the other options are wrong:**
- A: The payload is encoded, not hashed; it can be read directly.
- B: Payloads are not encrypted by default, and the header is equally readable.
- C: A signature does not encrypt, whatever the expiry.
- E: Anyone can base64url-decode the payload, not only the issuer.

**Sources:** SRC-360. **Revisit:** m16_learning_notes.md Lesson 1.6.

### 15. IT-13064 · S4.A.1.01 · scenario · D4 / L4 · CHALLENGING

**Question.** A bank strengthens customer login with MFA. A developer then proposes removing per-request permission checks from the account API "because only strongly authenticated users can reach it". What is the main flaw in this reasoning?

- A. MFA is weaker than single-factor login, so the permission checks are needed to compensate for it
- B. Strong authentication proves identity only; each request must still be checked against that user's permissions
- C. Permission checks are needed only for staff users, so removing them for customers is acceptable
- D. MFA already encrypts every request, so permission checks must be kept only for audit purposes
- E. Permission checks slow the API, so they should move to the mobile app to keep the server fast

**Answer: B** (4-option form: B). Strong authentication proves identity only; each request must still be checked against that user's permissions

**Explanation.** Authentication and authorisation are separate: a logged-in user may still be barred from actions, and "permission should be validated correctly on every request" (SRC-367). Without checks, any authenticated customer could request another customer's data.

**Why the other options are wrong:**
- A: MFA is stronger than single-factor login; the flaw is confusing identity with permission.
- C: Customers also need authorisation checks, for example to reach only their own accounts.
- D: MFA does not encrypt requests; that is the job of TLS.
- E: Client-side checks can be bypassed; authorisation must be enforced on the server.

**Sources:** SRC-367. **Revisit:** m16_learning_notes.md Lesson 1.1.

### 16. IT-13065 · S4.A.1.03 · scenario · D4 / L4 · CHALLENGING

**Question.** A bank needs these rules: officers see only customers of their own branch; approval limits depend on grade; no approvals outside business hours. With pure RBAC this needs hundreds of roles. Which approach fits best?

- A. Give all officers the same broad role and review the audit log monthly to find any misuse
- B. Remove the rules and rely on staff training so that officers act only within their limits
- C. Create one role for every combination of branch, grade and shift and assign users to them
- D. Add attribute-based rules (branch, grade limit, time) on top of a small set of roles
- E. Replace authorisation checks with stronger multi-factor authentication at every login

**Answer: D** (4-option form: C). Add attribute-based rules (branch, grade limit, time) on top of a small set of roles

**Explanation.** ABAC evaluates attributes of subject, object and environment against policy (SRC-363); OWASP notes ABAC gives finer-grained logic and avoids role explosion (SRC-367). Combining coarse roles with attribute rules is a common practical design.

**Why the other options are wrong:**
- A: Broad access with after-the-fact review violates least privilege.
- B: Training does not enforce access; least privilege needs technical controls.
- C: This is the role explosion the scenario is trying to avoid.
- E: MFA proves identity; it does not decide what the user may do.

**Sources:** SRC-363, SRC-367. **Revisit:** m16_learning_notes.md Lesson 1.3.

### 17. IT-13066 · S4.A.1.06 · scenario · D4 / L4 · CHALLENGING

**Question.** An API gateway logs full request headers, including "Authorization: Bearer ..." values, to a log that many teams can read. Which assessment is most accurate?

- A. Harmless: bearer tokens are bound to the original device, so a copied token is rejected automatically
- B. Serious: log readers can replay unexpired tokens; stop logging them and keep tokens short-lived
- C. Serious only after the tokens expire, because expired tokens can then be renewed by anyone
- D. Harmless: tokens in logs are useless without the user's password, which is never logged by the gateway
- E. Serious only if the tokens are JWTs; opaque tokens cannot be replayed by someone who copies them

**Answer: B** (4-option form: B). Serious: log readers can replay unexpired tokens; stop logging them and keep tokens short-lived

**Explanation.** With a bearer token, any party in possession can use it (SRC-364). Mitigations: never log tokens, short lifetimes, and minimum privileges with audience restriction (SRC-358).

**Why the other options are wrong:**
- A: Bearer tokens are not bound to a device; possession alone is enough (SRC-364).
- C: Expired access tokens are rejected; only refresh tokens can obtain new ones, at the authorization server.
- D: No password is needed to use a bearer token.
- E: Opaque bearer tokens can be replayed just as easily.

**Sources:** SRC-364, SRC-358. **Revisit:** m16_learning_notes.md Lesson 1.6.

### 18. IT-13067 · S4.A.1.07 · scenario · D4 / L4 · CHALLENGING

**Question.** A staff portal requests the scopes "openid profile leave:read". It must greet the user by name and call the HR API for leave balances. Which token use is correct?

- A. Send both tokens to the HR API, so that the API can choose whichever one it prefers to validate
- B. Send the ID token to the HR API, because it proves who the user is and so authorises the call
- C. Use the ID token in the portal to identify the user; send only the access token to the HR API
- D. Use the access token to read the user's name, and keep the ID token as a backup API credential
- E. Use neither token, and pass the user's password to the HR API over an internal network

**Answer: C** (4-option form: A). Use the ID token in the portal to identify the user; send only the access token to the HR API

**Explanation.** OIDC's ID token is a JWT about the authentication, intended for the client (its aud is the client); OAuth access tokens are presented to protected resources (SRC-362, SRC-023). Using an ID token as an API credential misuses its audience.

**Why the other options are wrong:**
- A: Sending both exposes the ID token unnecessarily; APIs should expect access tokens.
- B: The ID token's audience is the portal, not the HR API.
- D: Identity comes from the ID token (or UserInfo), not from parsing the access token.
- E: Passing passwords defeats the purpose of OAuth and OIDC.

**Sources:** SRC-362, SRC-023. **Revisit:** m16_learning_notes.md Lesson 1.7.

### 19. IT-13068 · S4.A.1.08 · scenario · D4 / L4 · CHALLENGING

**Question.** A bank wants one staff login for an older vendor HR portal that supports only SAML, and for a new mobile app that also calls internal APIs. Which design is most appropriate?

- A. One corporate IdP: SAML for the HR portal, OIDC with OAuth 2.0 access tokens for the app
- B. Copy the staff password database into the HR portal and the app so both can check it
- C. OIDC for both, after rewriting the vendor HR portal's login code inside the bank
- D. SAML for both, because SAML assertions also act as API access tokens for the mobile app's calls
- E. A separate username and password for each system, because SSO cannot mix two protocols

**Answer: A** (4-option form: A). One corporate IdP: SAML for the HR portal, OIDC with OAuth 2.0 access tokens for the app

**Explanation.** SAML provides XML assertions for web SSO between an IdP and service providers (SRC-366). OIDC is an identity layer on OAuth 2.0 (SRC-362), so the mobile app gets both identity and API access tokens. One IdP can serve both protocols.

**Why the other options are wrong:**
- B: Copying password stores spreads credentials, the opposite of SSO.
- C: Rewriting a vendor product is usually impossible and unnecessary.
- D: SAML by itself does not provide OAuth access tokens for API calls.
- E: An IdP can support several protocols; separate passwords defeat SSO.

**Sources:** SRC-366, SRC-362. **Revisit:** m16_learning_notes.md Lesson 1.8.
