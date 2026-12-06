# Module M18: answer key and explanations

**Status:** Reviewed 2026-12-05 (Claude (delegated review for Virendra)): 25 items APPROVED, 1 RETIRED (IT-13177), 0 kept DRAFT_FOR_REVIEW. All items stay inactive (active=false). Do not open this file until you have answered the whole set.

**Version:** m18 v1 (5 Dec 2026).

**How to read it.** Each entry gives the keyed answer for the 5-option form and for the 4-option form (`options_4` in the question file), the explanation with source IDs, why each wrong option is wrong, and the lesson to revisit. Source IDs resolve in the source register.

**After checking:** tag each miss with one error tag (CONCEPT_GAP, CONFUSION_BETWEEN_SIMILAR_TERMS, MISREAD_QUESTION, CALCULATION_SLIP, TIME_PRESSURE_GUESS, OVERTHINKING_CHANGED_CORRECT, OUT_OF_SYLLABUS_UNKNOWN) and re-read the named lesson before re-trying.

## PS-M18-U1: Unit 1: Encryption, hashing, certificates, secrets management and secure data handling

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-13160 | S4.A.2.04 | C | C | D1 / L1 |
| 2 | IT-13161 | S4.A.2.05 | C | B | D1 / L1 |
| 3 | IT-13162 | S4.A.2.06 | E | B | D1 / L1 |
| 4 | IT-13163 | S4.A.2.01 | D | D | D1 / L2 |
| 5 | IT-13164 | S4.A.2.02 | D | C | D2 / L2 |
| 6 | IT-13165 | S4.A.2.03 | D | B | D2 / L2 |
| 7 | IT-13166 | S4.A.2.04 | B | A | D2 / L2 |
| 8 | IT-13167 | S4.A.2.05 | A | A | D2 / L2 |
| 9 | IT-13168 | S4.A.2.06 | A | C | D2 / L2 |
| 10 | IT-13169 | S4.A.2.02 | E | D | D2 / L3 |
| 11 | IT-13170 | S4.A.2.01 | E | C | D3 / L3 |
| 12 | IT-13171 | S4.A.2.01 | B | A | D4 / L4 |
| 13 | IT-13172 | S4.A.2.02 | C | C | D4 / L4 |

### 1. IT-13160 · S4.A.2.04 · conceptual · D1 / L1 · FOUNDATION

**Question.** What does an X.509 certificate bind together?

- A. A hash and a salt
- B. A private key and a web server
- C. A public key and a subject
- D. A session and a cookie
- E. A password and a username

**Answer: C** (4-option form: C). A public key and a subject

**Explanation.** RFC 5280: certificates are data structures that bind public key values to subjects; the binding is asserted by a trusted CA's signature (SRC-398).

**Why the other options are wrong:**
- A: Salts are used in password hashing.
- B: The private key stays with its owner and is never in the certificate.
- D: Sessions and cookies are web-application concepts.
- E: Passwords are not part of certificates.

**Sources:** SRC-398. **Revisit:** m18_learning_notes.md Lesson 1.4.

### 2. IT-13161 · S4.A.2.05 · conceptual · D1 / L1 · FOUNDATION

**Question.** Where should an application's database password be kept?

- A. In a shared spreadsheet that every developer on the team can open
- B. Hard-coded in the source code of the application's main module
- C. In a secrets vault, fetched at runtime with least-privilege access
- D. In the application's log files so that support staff can find it
- E. In a container image build file so that it ships with every release

**Answer: C** (4-option form: B). In a secrets vault, fetched at runtime with least-privilege access

**Explanation.** OWASP: centralise secrets, enforce least privilege, never hard-code secrets (for example in container build files) and never log them (SRC-402).

**Why the other options are wrong:**
- A: Shared documents spread secrets without access control or audit.
- B: Hard-coded secrets spread to every copy of the code.
- D: Secrets must never be logged.
- E: Secrets should be supplied at deployment time, not built into images.

**Sources:** SRC-402. **Revisit:** m18_learning_notes.md Lesson 1.5.

### 3. IT-13162 · S4.A.2.06 · conceptual · D1 / L1 · FOUNDATION

**Question.** In card payments, what is tokenisation?

- A. Hashing the card number with SHA-256 and printing it on receipts
- B. Deleting the card number after each payment
- C. Encrypting the card number with the customer's own private key
- D. Showing only the last four digits of the card number on screen
- E. Replacing the PAN with a surrogate value called a token

**Answer: E** (4-option form: B). Replacing the PAN with a surrogate value called a token

**Explanation.** PCI SSC: tokenisation is a process by which a surrogate value, called a token, replaces the PAN; the token can be stored instead of the PAN (SRC-403).

**Why the other options are wrong:**
- A: Hashing is a different technique and is not printed on receipts.
- B: Deletion removes data; tokenisation substitutes it.
- C: Customers do not hold encryption keys for their card numbers.
- D: That is masking (SRC-395).

**Sources:** SRC-403. **Revisit:** m18_learning_notes.md Lesson 1.6.

### 4. IT-13163 · S4.A.2.01 · conceptual · D1 / L2 · FOUNDATION

**Question.** In public-key encryption, which key does a sender use so that only Bank B can read the message?

- A. Bank B's private key
- B. The sender's private key
- C. Sender's public key
- D. Bank B's public key
- E. A key derived from the message hash

**Answer: D** (4-option form: D). Bank B's public key

**Explanation.** An asymmetric algorithm uses a related public and private key (SRC-393). Encrypting with the recipient's public key means only the recipient's private key can decrypt (Lesson 1.1).

**Why the other options are wrong:**
- A: B's private key is never shared with senders.
- B: Anything encrypted with the sender's private key can be decrypted by anyone holding the sender's public key; that is how signing works.
- C: The sender's public key would let only the sender decrypt.
- E: A hash is not an encryption key and cannot be reversed.

**Sources:** SRC-393. **Revisit:** m18_learning_notes.md Lesson 1.1.

### 5. IT-13164 · S4.A.2.02 · conceptual · D2 / L2 · FOUNDATION

**Question.** What does collision resistance of a cryptographic hash function mean?

- A. Hashed data can be decrypted later with the original hashing key
- B. Finding the input from its output is easy only for the holder of the key
- C. The same input produces a different output each time it is hashed
- D. Finding two inputs with the same output is computationally infeasible
- E. The output length grows in proportion to the length of the input data

**Answer: D** (4-option form: C). Finding two inputs with the same output is computationally infeasible

**Explanation.** NIST: collision-resistant means it is computationally infeasible to find any two distinct inputs that map to the same output; hash outputs are fixed-length (SRC-394).

**Why the other options are wrong:**
- A: Hashing is one-way; there is no decryption.
- B: Hashes use no key; recovering the input is meant to be infeasible for everyone (one-way).
- C: A hash is deterministic: the same input always gives the same output.
- E: Hash outputs have a fixed length.

**Sources:** SRC-394. **Revisit:** m18_learning_notes.md Lesson 1.2.

### 6. IT-13165 · S4.A.2.03 · conceptual · D2 / L2 · FOUNDATION

**Question.** A bank needs proof, usable later before a third party, that a customer signed a loan agreement. Why is a digital signature suitable but an HMAC not?

- A. HMACs cannot detect changes to a document
- B. Digital signatures are faster to compute than HMACs on long documents
- C. Digital signatures encrypt the agreement so no third party can read it
- D. Only the signer holds the private key; an HMAC key is shared
- E. HMACs need a certificate authority, while signatures need no keys at all

**Answer: D** (4-option form: B). Only the signer holds the private key; an HMAC key is shared

**Explanation.** FIPS 186-5: signatures detect modification, authenticate the signatory and give non-repudiation (SRC-400). HMAC uses a secret shared key (SRC-399), so either key holder could have produced it.

**Why the other options are wrong:**
- A: HMACs do detect changes; the difference is non-repudiation.
- B: HMACs are generally faster than signatures.
- C: A signature proves origin and integrity; it does not encrypt.
- E: Signatures use a private/public key pair; HMACs need no certificate authority.

**Sources:** SRC-400, SRC-399. **Revisit:** m18_learning_notes.md Lesson 1.3.

### 7. IT-13166 · S4.A.2.04 · conceptual · D2 / L2 · FOUNDATION

**Question.** A net-banking server's private key is stolen, although its certificate is still within its validity dates. What should happen to the certificate?

- A. Nothing, because a certificate stays trustworthy until its notAfter date passes
- B. The CA revokes it (for example on a CRL) and a new key pair is issued
- C. Browsers replace their root CA with the bank's
- D. The bank publishes the stolen private key so that customers can verify it
- E. The bank extends its notAfter date so that customers are not shown warnings

**Answer: B** (4-option form: A). The CA revokes it (for example on a CRL) and a new key pair is issued

**Explanation.** RFC 5280: a CRL is a time-stamped list of revoked certificates signed by a CA (SRC-398). A compromised key means the certificate must be revoked before expiry and replaced.

**Why the other options are wrong:**
- A: Revocation exists precisely for certificates that must stop being trusted before expiry.
- C: Root CAs are trust anchors managed by browsers and operating systems, not replaced by one bank.
- D: Publishing the key makes impersonation easier.
- E: Extending validity keeps a compromised key in use.

**Sources:** SRC-398. **Revisit:** m18_learning_notes.md Lesson 1.4.

### 8. IT-13167 · S4.A.2.05 · application · D2 / L2 · STANDARD

**Question.** A developer accidentally pushes a production API key to a shared Git repository and deletes the commit an hour later. What should be done first?

- A. Rotate (revoke and replace) the key at once, then check logs for misuse
- B. Wait for the next scheduled quarterly rotation and replace it then
- C. Make the repository private, since a private repository makes the key safe
- D. Nothing more, since deleting the commit has removed every copy of the key
- E. Rename the key's variable in the code so that attackers cannot recognise it

**Answer: A** (4-option form: A). Rotate (revoke and replace) the key at once, then check logs for misuse

**Explanation.** OWASP: automated rotation must be triggered immediately upon suspected compromise (SRC-402). Copies may already exist in clones and logs, so deletion is not enough.

**Why the other options are wrong:**
- B: A suspected compromise needs immediate rotation, not the next schedule.
- C: Anyone who already copied it still has it.
- D: Clones, forks and caches may still hold the key.
- E: Renaming does not invalidate the key.

**Sources:** SRC-402. **Revisit:** m18_learning_notes.md Lesson 1.5.

### 9. IT-13168 · S4.A.2.06 · application · D2 / L2 · STANDARD

**Question.** A fraud-model team needs card transactions linked by card, but must never see real card numbers. Which handling fits best?

- A. Use consistent tokens for PANs, mask names, delete the extract after use
- B. Keep the extract indefinitely in case the model needs to be rebuilt later
- C. Show only the last four digits, which uniquely identifies every card for linking
- D. Base64-encode the PANs so that the team cannot read them in the extract
- E. Give the team the full PANs, since the model needs exact numbers to link transactions

**Answer: A** (4-option form: C). Use consistent tokens for PANs, mask names, delete the extract after use

**Explanation.** Tokens stored in place of PANs reduce disclosure risk (SRC-403); masking removes or replaces values (SRC-395); data should be retained only as needed and securely deleted (SRC-404).

**Why the other options are wrong:**
- B: Indefinite retention increases exposure.
- C: Last four digits are not unique across cards.
- D: Base64 is reversible by anyone.
- E: Full PANs are not needed to link transactions and raise risk.

**Sources:** SRC-403, SRC-395, SRC-404. **Revisit:** m18_learning_notes.md Lesson 1.6.

### 10. IT-13169 · S4.A.2.02 · conceptual · D2 / L3 · STANDARD

**Question.** A developer says a token is "encrypted with Base64" before being stored. What is wrong with this description?

- A. Base64 is asymmetric encryption, so it needs the recipient's public key to work
- B. Base64 is symmetric encryption, so the key must be rotated every ninety days
- C. Base64 is a one-way hash, so the stored token could never be read back again
- D. Base64 is a signature proving who made the token
- E. Base64 is an encoding anyone can reverse; it uses no key, so no secrecy

**Answer: E** (4-option form: D). Base64 is an encoding anyone can reverse; it uses no key, so no secrecy

**Explanation.** Encoding converts format and is reversible by anyone; encryption needs a key; hashing is one-way (Lesson 1.2). OWASP contrasts one-way hashing with two-way encryption (SRC-076).

**Why the other options are wrong:**
- A: Base64 uses no keys at all.
- B: There is no key to rotate.
- C: Base64 is fully reversible; it is not a hash.
- D: Base64 proves nothing about origin.

**Sources:** SRC-076. **Revisit:** m18_learning_notes.md Lesson 1.2.

### 11. IT-13170 · S4.A.2.01 · application · D3 / L3 · STANDARD

**Question.** A group of 50 staff each need a private channel with every other member using only symmetric keys, one key per pair. How many keys are needed?

- A. 50
- B. 2,450
- C. 100
- D. 12,250
- E. 1,225

**Answer: E** (4-option form: C). 1,225

**Explanation.** One key per pair gives n(n-1)/2 = 50 x 49 / 2 = 1,225 keys (Lesson 1.1, DERIVED). With public-key cryptography each person needs one key pair, 100 keys in total.

**Why the other options are wrong:**
- A: 50 would be one key per person, which does not give private pairwise channels.
- B: 2,450 is n(n-1), counting each pair twice.
- C: 100 is the number of keys in the public-key case (50 pairs).
- D: 12,250 is a tenfold slip in the arithmetic of 50 x 49 / 2.

**Sources:** SRC-392. **Revisit:** m18_learning_notes.md Lesson 1.1.

### 12. IT-13171 · S4.A.2.01 · scenario · D4 / L4 · CHALLENGING

**Question.** A bank sends a nightly loan file to a bureau over HTTPS and also keeps a copy on a shared drive. An auditor flags a gap. What is the gap and the best fix?

- A. The file should be Base64-encoded before saving, which makes the stored copy unreadable
- B. The stored copy is unprotected; encrypt it at rest with AES, keys in a KMS
- C. The bureau should send the bank its private key
- D. There is no gap, because HTTPS encryption also covers files after they are saved to disk
- E. HTTPS is too weak for transfers; encrypt the whole file with RSA instead of using TLS

**Answer: B** (4-option form: A). The stored copy is unprotected; encrypt it at rest with AES, keys in a KMS

**Explanation.** TLS protects data in transit only (SRC-431). Stored data needs encryption at rest; OWASP recommends AES (at least 128-bit, ideally 256-bit) with keys stored separately from the data (SRC-396).

**Why the other options are wrong:**
- A: Base64 is an encoding that anyone can reverse.
- C: Private keys must never be shared; the bank would use the bureau's public key.
- D: HTTPS protection ends when the file arrives and is stored.
- E: RSA is slow for bulk data; TLS is the right tool in transit, and the gap is at rest.

**Sources:** SRC-431, SRC-396. **Revisit:** m18_learning_notes.md Lesson 1.1.

### 13. IT-13172 · S4.A.2.02 · scenario · D4 / L4 · CHALLENGING

**Question.** After a breach, investigators find staff passwords stored as unsalted SHA-256 hashes; 300 accounts share one hash, which attackers cracked in seconds. Which change best addresses the weakness?

- A. Store passwords in plain text but restrict database access to admins
- B. Encrypt the passwords with AES and keep the key on the same database server
- C. Use a unique salt per password with a slow algorithm such as Argon2id
- D. Base64-encode each password before hashing it with plain SHA-256
- E. Switch from SHA-256 to SHA-512, keeping the scheme fast and unsalted

**Answer: C** (4-option form: C). Use a unique salt per password with a slow algorithm such as Argon2id

**Explanation.** Salts make identical passwords hash differently and defeat precomputed tables; fast hashes such as SHA-256 allow rapid guessing, so a slow password-hashing algorithm (Argon2id first, then scrypt, bcrypt, PBKDF2) is recommended (SRC-076).

**Why the other options are wrong:**
- A: Plain text exposes every password to anyone with access or a breach.
- B: Encryption is two-way; anyone who obtains the key recovers every password.
- D: Encoding adds no security; the scheme is still fast and unsalted.
- E: A longer fast hash without salt still allows rapid guessing and shared hashes.

**Sources:** SRC-076. **Revisit:** m18_learning_notes.md Lesson 1.2.

## PS-M18-U2: Unit 2: Common web and API risks: injection, Cross-Site Scripting, Cross-Site Request Forgery and insecure access control

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-13173 | S4.A.3.01 | C | D | D2 / L2 |
| 2 | IT-13174 | S4.A.3.02 | E | A | D2 / L2 |
| 3 | IT-13175 | S4.A.3.03 | D | B | D2 / L2 |
| 4 | IT-13176 | S4.A.3.04 | B | B | D2 / L2 |
| 5 | IT-13177 | S4.A.3.05 | A | C | D2 / L2 |
| 6 | IT-13178 | S4.A.3.01 | B | D | D3 / L3 |
| 7 | IT-13179 | S4.A.3.02 | A | A | D3 / L3 |
| 8 | IT-13180 | S4.A.3.03 | E | A | D3 / L3 |
| 9 | IT-13181 | S4.A.3.04 | D | B | D3 / L3 |
| 10 | IT-13182 | S4.A.3.03 | B | D | D3 / L4 |
| 11 | IT-13183 | S4.A.3.01 | A | B | D4 / L4 |
| 12 | IT-13184 | S4.A.3.02 | A | D | D4 / L4 |
| 13 | IT-13185 | S4.A.3.04 | C | A | D4 / L4 |

### 1. IT-13173 · S4.A.3.01 · conceptual · D2 / L2 · FOUNDATION

**Question.** Why does a parameterised query prevent SQL injection?

- A. The database encrypts the input before it is placed inside the query string
- B. The query runs with administrator rights, which blocks malicious statements
- C. The input is sent only as a data value, so it cannot change the SQL text
- D. The input is hashed, so the attacker's text never reaches the database
- E. The input is checked against a list of banned SQL keywords before running

**Answer: C** (4-option form: D). The input is sent only as a data value, so it cannot change the SQL text

**Explanation.** Prepared statements with parameterised queries make the database treat input strictly as data, so it cannot alter the query's structure (SRC-077).

**Why the other options are wrong:**
- A: Parameterisation is about separating data from code, not encryption.
- B: Least privilege, not administrator rights, limits damage.
- D: The input value does reach the database, but only as data.
- E: Keyword block-lists are bypassable and are not how parameters work.

**Sources:** SRC-077. **Revisit:** m18_learning_notes.md Lesson 2.1.

### 2. IT-13174 · S4.A.3.02 · conceptual · D2 / L2 · FOUNDATION

**Question.** Which description matches stored XSS?

- A. The payload is a forged request that uses the victim's session cookie automatically
- B. The payload is processed only by client-side script and the response never changes
- C. The payload is SQL text that changes a database query run by the server
- D. The payload is in a crafted link and is echoed back once in the server's response
- E. The payload is saved on the server and served to everyone who views that content

**Answer: E** (4-option form: A). The payload is saved on the server and served to everyone who views that content

**Explanation.** OWASP: stored XSS occurs when user input is stored on the server (for example in a database) and later retrieved by victims; reflected XSS is immediately returned; DOM-based XSS executes by modifying the DOM while the response does not change (SRC-406).

**Why the other options are wrong:**
- A: That is CSRF.
- B: That is DOM-based XSS.
- C: That is SQL injection.
- D: That is reflected XSS.

**Sources:** SRC-406. **Revisit:** m18_learning_notes.md Lesson 2.2.

### 3. IT-13175 · S4.A.3.03 · conceptual · D2 / L2 · FOUNDATION

**Question.** Why can a CSRF attack succeed against a site that uses session cookies?

- A. Session cookies contain the user's password in plain, readable form
- B. HTTPS connections allow third-party sites to change a request's contents
- C. The attacker can read the victim's cookies directly from any other website
- D. The browser attaches the site's cookies even to requests other sites start
- E. Servers accept requests only from forms that they did not generate

**Answer: D** (4-option form: B). The browser attaches the site's cookies even to requests other sites start

**Explanation.** CSRF tricks an authenticated user's browser into performing an unwanted action on a trusted site (SRC-352); it works because the browser attaches the site's cookies automatically.

**Why the other options are wrong:**
- A: Session cookies hold an identifier, not the password.
- B: HTTPS prevents tampering in transit; the forged request is simply a valid request.
- C: In CSRF the attacker cannot read the cookies; the browser sends them.
- E: This is not how servers handle form submissions.

**Sources:** SRC-352. **Revisit:** m18_learning_notes.md Lesson 2.3.

### 4. IT-13176 · S4.A.3.04 · conceptual · D2 / L2 · FOUNDATION

**Question.** An admin endpoint is hidden from the menu for ordinary users, but anyone who calls its URL directly can change limits. What kind of flaw is this?

- A. An expired TLS certificate
- B. A missing function-level check
- C. A cross-site request forgery flaw
- D. A stored cross-site scripting flaw
- E. A SQL injection flaw in the endpoint

**Answer: B** (4-option form: B). A missing function-level check

**Explanation.** Access must be checked on the server for every request, deny by default (SRC-367); hiding a menu item is not an authorisation check.

**Why the other options are wrong:**
- A: Certificates are unrelated to the missing check.
- C: The attacker calls the URL themselves; no victim session is forged.
- D: No script is injected into a page.
- E: No query is being altered.

**Sources:** SRC-367. **Revisit:** m18_learning_notes.md Lesson 2.4.

### 5. IT-13177 · S4.A.3.05 · conceptual · D2 / L2 · FOUNDATION

**Question.** How is the OWASP API Security Top 10 best described?

- A. A periodically revised ranking of common API risk categories, used for awareness
- B. A legally binding regulation that every bank API must certify against each year
- C. An encryption standard that defines which cipher suites APIs must use
- D. A list of the ten most popular API products, ranked by market share
- E. A complete checklist that guarantees an API is secure once every item is ticked

**Answer: A** (4-option form: C). A periodically revised ranking of common API risk categories, used for awareness

**Explanation.** The OWASP API Security Top 10 (2023 edition) ranks common API risk categories, with broken object level authorisation first (SRC-621). Such lists are awareness documents revised over time, not regulations or complete checklists (Lesson 2.5).

**Why the other options are wrong:**
- B: It is a community awareness document, not a regulation.
- C: It is about risk categories, not cipher suites.
- D: It lists risks, not products.
- E: It ranks common categories; it does not cover every risk.

**Sources:** SRC-621. **Revisit:** m18_learning_notes.md Lesson 2.5.

### 6. IT-13178 · S4.A.3.01 · application · D3 / L3 · STANDARD

**Question.** A back-office tool runs the shell command "ping " + host, with host typed by the user. Someone enters "8.8.8.8; cat /etc/passwd". What is the best fix?

- A. Base64-encode the host value before appending it to the shell command
- B. Avoid the shell; use a library call and allow-list the host
- C. Run the tool with administrator rights so the command finishes quickly
- D. Remove semicolons from the input and keep building the shell command
- E. Log every command for later investigation

**Answer: B** (4-option form: D). Avoid the shell; use a library call and allow-list the host

**Explanation.** OWASP: the primary defence is to avoid calling OS commands directly and use built-in library functions; otherwise separate data from command, use allow-list validation, and run with least privilege (SRC-405).

**Why the other options are wrong:**
- A: The command would then receive a meaningless value; it does not fix the design.
- C: Higher privileges increase the damage of injection.
- D: Block-lists miss other separators and encodings.
- E: Logging records an attack; it does not prevent it.

**Sources:** SRC-405. **Revisit:** m18_learning_notes.md Lesson 2.1.

### 7. IT-13179 · S4.A.3.02 · application · D3 / L3 · STANDARD

**Question.** A complaint portal shows customer comments to staff by inserting them into the page as HTML. Which change is the primary defence against XSS here?

- A. Encode each comment for its output context before rendering it
- B. Store the comments encrypted at rest in the complaints database
- C. Require MFA before staff open comments
- D. Add a Content Security Policy header and keep inserting raw HTML
- E. Make the session cookie HttpOnly and leave the rendering unchanged

**Answer: A** (4-option form: A). Encode each comment for its output context before rendering it

**Explanation.** Context-specific output encoding is the main defence; CSP is an additional layer that should not be the primary defence (SRC-355, SRC-407).

**Why the other options are wrong:**
- B: Encryption at rest does not change how comments are rendered.
- C: MFA controls who logs in; the script still runs for logged-in staff.
- D: CSP is defence in depth and does not replace encoding.
- E: HttpOnly protects cookies from scripts but does not stop a script running in the page.

**Sources:** SRC-355, SRC-407. **Revisit:** m18_learning_notes.md Lesson 2.2.

### 8. IT-13180 · S4.A.3.03 · application · D3 / L3 · STANDARD

**Question.** The add-beneficiary endpoint accepts POST requests authenticated only by the session cookie. Which measure is the primary CSRF defence?

- A. Move the endpoint to HTTPS, since encryption blocks forged requests
- B. Set the cookie to SameSite=None so that it is sent on every cross-site request
- C. Add a Content Security Policy that restricts the page's scripts
- D. Change the endpoint to GET so that browsers treat the request as harmless
- E. Require a per-session anti-CSRF token and reject requests lacking it

**Answer: E** (4-option form: A). Require a per-session anti-CSRF token and reject requests lacking it

**Explanation.** In the synchronizer token pattern the server rejects requests that lack the token stored in the session; SameSite is defence in depth; GET must not be used for state changes (SRC-352).

**Why the other options are wrong:**
- A: Forged requests are valid HTTPS requests.
- B: SameSite=None allows cross-site sending and removes protection.
- C: CSP mainly limits script sources against XSS; it does not stop forged cross-site form posts.
- D: GET must not change state, and it makes CSRF easier.

**Sources:** SRC-352. **Revisit:** m18_learning_notes.md Lesson 2.3.

### 9. IT-13181 · S4.A.3.04 · application · D3 / L3 · STANDARD

**Question.** Logged in as customer A, a tester changes the account number in GET /accounts/1001/statement to 1002 and receives customer B's statement. What is the correct fix?

- A. Replace account numbers with random UUIDs only
- B. Add rate limiting so that the tester cannot try many account numbers
- C. Hide the account number from the URL by moving it into a cookie value
- D. Check on the server that the account belongs to the logged-in user
- E. Require MFA at login, since stronger authentication prevents this access

**Answer: D** (4-option form: B). Check on the server that the account belongs to the logged-in user

**Explanation.** This is IDOR/BOLA. The key mitigation is server-side access checks for each object; UUIDs reduce guessing but do not replace access control, and authentication alone is not enough (SRC-409, SRC-408).

**Why the other options are wrong:**
- A: Unguessable IDs are defence in depth only.
- B: Rate limits slow guessing but still return other customers' data.
- C: Cookie values can be changed by the user just like URLs.
- E: The tester is already properly authenticated; the missing control is authorisation.

**Sources:** SRC-409, SRC-408. **Revisit:** m18_learning_notes.md Lesson 2.4.

### 10. IT-13182 · S4.A.3.03 · scenario · D3 / L4 · STANDARD

**Question.** A bank adds anti-CSRF tokens to its transfer forms. A later test finds a stored XSS flaw on the same site. Why does this matter for CSRF protection?

- A. XSS forces the bank to remove HTTPS, which disables the tokens automatically
- B. Script on the site can read the token and send valid requests
- C. XSS only affects other websites, so tokens on the bank's own site remain safe
- D. XSS changes only SameSite settings
- E. It does not matter, because CSRF tokens also stop any XSS payload from running

**Answer: B** (4-option form: D). Script on the site can read the token and send valid requests

**Explanation.** OWASP: "Cross-Site Scripting (XSS) can defeat all CSRF mitigation techniques!" Script running in the site's origin can read the token from the page (SRC-352).

**Why the other options are wrong:**
- A: XSS has no effect on HTTPS.
- C: Stored XSS runs on the bank's own pages.
- D: The issue is that script can read the token, not cookie settings.
- E: CSRF tokens do nothing to stop script execution.

**Sources:** SRC-352. **Revisit:** m18_learning_notes.md Lesson 2.3.

### 11. IT-13183 · S4.A.3.01 · scenario · D4 / L4 · CHALLENGING

**Question.** A team "fixes" SQL injection in a loan-search page by blocking the words OR and DROP and the quote character. Customers named O'Brien now cannot search, and testers still find a bypass. Which approach is best?

- A. Parameterised queries, allow-listed sort fields, least-privilege DB account
- B. Add more banned words to the block-list and reject every input containing a space
- C. Replace the database with a spreadsheet that does not understand SQL commands
- D. Keep the block-list and add a web page warning customers not to type SQL
- E. Encrypt the search box contents in the browser before sending them to the server

**Answer: A** (4-option form: B). Parameterised queries, allow-listed sort fields, least-privilege DB account

**Explanation.** Parameterised queries are the primary defence; allow-list validation covers parts that cannot be parameterised (such as sort columns); least privilege limits damage (SRC-077). Block-lists break valid input and are bypassable.

**Why the other options are wrong:**
- B: Longer block-lists remain bypassable and break more valid input.
- C: Replacing the data store is disproportionate and unnecessary.
- D: Warnings do not stop attackers.
- E: The server decrypts the input before using it, so the injection risk remains.

**Sources:** SRC-077. **Revisit:** m18_learning_notes.md Lesson 2.1.

### 12. IT-13184 · S4.A.3.02 · scenario · D4 / L4 · CHALLENGING

**Question.** A page script reads the part of the URL after "#" and writes it into the page with innerHTML. Server logs show nothing unusual, but a crafted link runs script in victims' browsers. What type of XSS is this, and what fix fits?

- A. DOM-based XSS; write the value with textContent in client code
- B. SQL injection; switch the page's database queries to parameterised statements
- C. CSRF; add anti-CSRF tokens to forms
- D. Stored XSS; clean the database records that hold the attacker's saved script
- E. Reflected XSS; encode the value in the server's HTML template before sending

**Answer: A** (4-option form: D). DOM-based XSS; write the value with textContent in client code

**Explanation.** In DOM-based XSS the payload executes by modifying the DOM while the HTTP response does not change (SRC-406); the fix is safe client-side handling such as textContent or proper encoding, with CSP as an extra layer (SRC-355).

**Why the other options are wrong:**
- B: No database query is involved.
- C: No forged request is involved; attacker script runs in the page.
- D: Nothing is stored on the server.
- E: The server response does not contain the payload, so server-side template encoding misses it.

**Sources:** SRC-406, SRC-355. **Revisit:** m18_learning_notes.md Lesson 2.2.

### 13. IT-13185 · S4.A.3.04 · scenario · D4 / L4 · CHALLENGING

**Question.** In one test, a clerk reads another clerk's customer files at the same branch; in another, the clerk approves a loan above their limit by calling the approver API directly. How are these best classified?

- A. Both are authentication failures; both are fixed by requiring MFA for clerks
- B. Both are cross-site scripting; both need output encoding on the customer screens
- C. Horizontal, then vertical escalation; both need server-side checks per request
- D. Vertical escalation, then horizontal escalation; both need stronger passwords for clerks
- E. Both are SQL injection; both are fixed with parameterised queries in the API

**Answer: C** (4-option form: A). Horizontal, then vertical escalation; both need server-side checks per request

**Explanation.** Reading a peer's data is horizontal escalation; gaining an approver's privilege is vertical escalation. Both are broken access control, fixed by server-side, deny-by-default authorisation on every request (SRC-367, SRC-409).

**Why the other options are wrong:**
- A: The clerk is correctly authenticated; authorisation is missing.
- B: No script is injected.
- D: The order is reversed, and passwords do not address authorisation.
- E: No query is being altered by input.

**Sources:** SRC-367, SRC-409. **Revisit:** m18_learning_notes.md Lesson 2.4.
