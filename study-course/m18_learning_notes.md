# Module M18: Web, API and Data Security: Cryptography Basics and Common Web Risks (learning notes)

**Course:** SBI Deputy Manager (Data Scientist) personal study course, Professional Knowledge paper
**Module:** M18. Position 18 of 21 in the canonical order and in the recommended study sequence (Phase 2, after M17). It comes after M16 (identity) and M17 (APIs) because several risks here (CSRF, broken access control) only make sense once logins, tokens and API calls are understood.
**Official scope:** Section iv "Security, Testing, Cloud & Deployment Basics", subsection S4.A "Security": bullets S4.A.2 and S4.A.3 (12 microtopics: 11 taught lessons, 1 beyond-syllabus box; see the module map)
**Version:** m18 v1 (draft), 5 December 2026. Fast-moving facts are dated "as of 2026-12-05".
**Status:** DRAFT_FOR_REVIEW. The academic package v1.1.1 governs content; the study-first policy (`policy/revision_rules_effective.json`) governs how you use it. The official SBI syllabus (SRC-001) is the final authority.

---

## How to use these notes

1. **Read the prerequisites recap (below).** It restates the web and data ideas this module uses.
2. **Study one lesson at a time.** Unit 1 is the toolkit (encryption, hashing, signatures, certificates, secrets, data handling). Unit 2 is the attacks those tools and good coding defend against (injection, XSS, CSRF, broken access control).
3. **Finish each unit.** Each unit ends with a comparison table, misconceptions, banking applications and a revision summary.
4. **Then practise that unit** (`PS-M18-U1`, `PS-M18-U2` in `m18_practice_questions.json`). Check answers in `m18_answer_key.md` only after you finish.
5. **Log every miss** with an error tag (`CONCEPT_GAP`, `CONFUSION_BETWEEN_SIMILAR_TERMS`, `MISREAD_QUESTION`, `CALCULATION_SLIP`, `TIME_PRESSURE_GUESS`, `OVERTHINKING_CHANGED_CORRECT`, `OUT_OF_SYLLABUS_UNKNOWN`).

**References to other modules.** Mentions of other modules (for example "OAuth tokens in M16") are pointers for context only. Ideas used from them are restated here first.

**Optional box.** `S4.A.3.06` (SSRF, security misconfiguration, brute force, DDoS) is ENRICHMENT (beyond the DM syllabus) and sits in an "Optional · Beyond syllabus" box with no practice questions. It does not count towards readiness.

**Supporting lessons.** Two lessons are classified SUPPORTING in the package (adjacent knowledge, not named in a DM bullet): S4.A.2.03 (digital signatures and HMAC) and S4.A.3.05 (awareness of the OWASP Top 10 lists). Both are taught at recognition level with practice. The lists lesson tests what the lists are and how they relate to the risks taught here, not memorisation of every rank.

### Label legend

Labels are the same as in M09: `[FACT · SRC-xxx]` (stated in an inspected source), `[EXPLANATION]` (the author's teaching explanation), `[ILLUSTRATIVE]` (invented example), `[DERIVED]` (arithmetic on sourced facts), `[VERSIONED as of 2026-12-05]` (fast-moving fact), `[DESIGN]` (a course choice), `[HYPOTHESIS]` (untested inference about the exam), `[FLAG]` (not fully supported; treat with caution). Badges: `EXPLICIT`, `IMPLIED`, `SUPPORTING`, `OPTIONAL · MANAGER SYLLABUS`.

**Source access note.** Definitions come from primary sources where possible: NIST (glossary, FIPS 180-4, FIPS 186-5, SP 800-88), IETF RFCs (X.509 certificates, HMAC), the PCI Security Standards Council, MDN and the OWASP Cheat Sheet Series (practical defensive guidance). OWASP cheat sheets are cited for **defensive techniques**, not for any OWASP list. All new sources were read through a web-fetch tool that returns an extract; quotes are as returned. Access methods are in `m18_source_additions.csv`.

### Exam facts that frame this module

- `[FACT · SRC-001]` Section iv (Security, Testing, Cloud & Deployment Basics) has 10 questions and 17 marks. There is no negative marking and no calculator.
- `[FACT · external_question_analysis.csv]` Four analysed questions from official NIELIT and ISRO papers map to S4.A.2 (which key a sender uses in public-key encryption; number of keys for pairwise secret communication; where asymmetric encryption is unsuitable; definition of a digital signature). Six map to S4.A.3, all to the beyond-syllabus topic S4.A.3.06 (firewalls, DDoS, malware), including one SBI Security Analyst sample question on DDoS. These are **pattern evidence** for style and level, not predictions or answer keys.
- `[DESIGN]` SBI publishes no topic weightage. Nothing here claims how many questions a topic will get.

---

## Prerequisites recap

`[DESIGN]` The package graph (`prerequisite_graph_design_D03`) says S4.A.2 depends on S3.A.3 (HTTP/HTTPS, JSON, XML; module M13) and S4.A.3 depends on S3.A.5 (input validation, error handling, logging; M13) and S1.B.3 (SQL; module M06). This module uses only these ideas:

| Idea used here | Short recap | Full lesson |
|---|---|---|
| HTTP request, headers, cookies | `[EXPLANATION]` A browser sends requests with headers. A **cookie** is a small value the server asks the browser to store and send back automatically with later requests to the same site; session cookies keep a user logged in. | M13, M17 |
| HTTPS / TLS | `[EXPLANATION]` HTTPS is HTTP inside a TLS connection that encrypts traffic and lets the browser check the server's certificate. Lesson 1.1 and 1.4 explain the cryptography underneath. | M13 |
| SQL query | `[EXPLANATION]` SQL statements such as `SELECT * FROM accounts WHERE id = 42` read and change database rows. | M06 |
| Input validation | `[EXPLANATION]` Checking that input has the expected type, length, format and range before using it; allow-lists ("only these values") are stronger than block-lists. | M13, M15 |
| HTML and JavaScript in the browser | `[FACT · SRC-353]` JavaScript is a scripting language that lets web pages update content dynamically and respond to the user. A browser builds the page from HTML and runs the page's JavaScript. | M15 |
| Authentication vs authorisation | `[EXPLANATION]` Authentication proves who a user is; authorisation decides what that user may do. | M16 |

If one of these still feels unclear, the recap is enough for this module.

---

## Module map

| Unit | Official bullet (verbatim, SRC-001) | Lessons (microtopic IDs, in teaching order) | Est. minutes (package) |
|---|---|---|---|
| 1 | S4.A.2 "Encryption, hashing, certificates, secrets management and secure data handling" | S4.A.2.01, .02, .03 (supporting), .04, .05, .06 | 80 |
| 2 | S4.A.3 "Common web and API risks: injection, Cross-Site Scripting, Cross-Site Request Forgery and insecure access control" | S4.A.3.01, .02, .03, .04, .05 (supporting) (+ optional box .06 beyond syllabus) | 90 (+6 optional) |
| | **Total** | **12 microtopics**: 11 taught lessons (9 explicit, 2 supporting), 1 optional box | **170 core (+6 optional)** |

`[DESIGN]` S4.A.2.03 (digital signatures and HMAC) is SUPPORTING and outside the DM bullets in the package, but it is taught as a full lesson with practice, because certificates (Lesson 1.4) and webhook verification (M17) cannot be understood without it, and analysed official papers test the definition of a digital signature. It is a general cryptographic concept, not a Manager-only framework.

`[DESIGN]` Suggested schedule at 15.5 hours a week: Unit 1 in two weekday blocks, Unit 2 in two weekday blocks, then both practice sets in one weekend block with mistakes review.
## Unit 1. Encryption, hashing, certificates, secrets management and secure data handling (S4.A.2)

**Official bullet (verbatim, SRC-001):** "Encryption, hashing, certificates, secrets management and secure data handling"

### Unit learning objectives

By the end of this unit you should be able to:

1. Distinguish symmetric from asymmetric encryption, explain how they are combined, and tell encryption at rest from encryption in transit.
2. State the properties of a cryptographic hash, and explain why passwords need slow, salted hashing; tell hashing, encryption and encoding apart.
3. Explain what a digital signature and an HMAC prove, and which keys each uses.
4. Describe X.509 certificates, certificate authorities, the chain of trust, expiry and revocation.
5. Apply secrets-management practice: vaults/KMS, rotation, no secrets in code or logs.
6. Use data classification, masking, tokenisation, retention and secure deletion appropriately.

### The big picture

```mermaid
flowchart LR
    subgraph Confidentiality
      E1[Symmetric encryption: one shared key, fast] --- E2[Asymmetric encryption: public/private key pair]
    end
    subgraph Integrity_and_origin
      H[Hash: fingerprint, no key] --> M[HMAC: hash + shared secret]
      H --> S[Digital signature: hash + private key]
    end
    S --> C[Certificate: CA signs 'this public key belongs to this bank']
    K[(Secrets vault / KMS)] -. protects keys .-> E1
    D[Data handling: classify, mask, tokenise, retain, delete]
```

`[EXPLANATION]` Security aims at three properties: **confidentiality** (only authorised parties can read data), **integrity** (changes are detected) and **authenticity** (you know who sent it). Encryption gives confidentiality; hashes, HMACs and signatures give integrity and authenticity; certificates tie public keys to real identities; secrets management protects the keys; data-handling practice limits how much sensitive data exists at all.

---

### Lesson 1.1 · S4.A.2.01 · Encryption: symmetric (AES) vs asymmetric (RSA, ECC); key exchange; encryption at rest vs in transit · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Contrast symmetric and asymmetric encryption, naming typical algorithms.
- Explain how a key exchange lets two parties agree a symmetric key.
- Distinguish encryption at rest from encryption in transit and pick the right one.

**Concept**

`[FACT · SRC-392]` NIST defines a **symmetric key algorithm** as "a cryptographic algorithm that uses the same secret key for an operation and its complement (e.g., encryption and decryption)".

`[FACT · SRC-393]` NIST defines an **asymmetric key algorithm** as one that "uses two related keys: a public key and a private key", where "determining the private key from the public key is computationally infeasible"; it is also known as a **public-key algorithm**.

`[FACT · SRC-396]` The OWASP Cryptographic Storage Cheat Sheet names **AES** as the preferred symmetric algorithm, with a key of at least 128 bits and ideally 256 bits, used in an **authenticated mode** such as GCM or CCM where available. If RSA must be used, keys should be at least 2048 bits. Keys should be stored separately from the data they encrypt, and custom cryptographic algorithms should never be written ("Don't do this").

`[FACT · SRC-431]` MDN: TLS provides **encryption** (data cannot be read in transit), **integrity** (data cannot be secretly modified in transit) and **authentication** (usually the server proves its identity to the client). During the handshake, client and server agree on a secret key used to encrypt and decrypt the messages. The current version is TLS 1.3; TLS 1.1 and 1.0 should no longer be used. `[VERSIONED as of 2026-12-05]`

`[EXPLANATION]`

| | Symmetric | Asymmetric (public-key) |
|---|---|---|
| Keys | One shared secret key | Key pair: public (shareable) and private (kept secret) |
| Examples | AES | RSA, elliptic-curve cryptography (ECC) |
| Speed | Fast; suits bulk data | Much slower; suits small data and key exchange |
| Main problem | How to share the key safely | Need to trust that a public key really belongs to the right party (certificates, Lesson 1.4) |
| To send a secret to Bank B | Both already share key K | Encrypt with **B's public key**; only B's private key decrypts |

`[EXPLANATION]` **Hybrid use and key exchange.** Real systems combine both. In a TLS handshake, public-key techniques (and the server's certificate) let the client and server agree a fresh **symmetric session key** without ever sending it in the clear; the rest of the session is encrypted with fast symmetric encryption. This is why asymmetric encryption is unsuitable for encrypting large volumes of data directly.

`[DERIVED]` Key counts: if n people each need a private channel with every other person using symmetric keys, they need one key per pair, n(n−1)/2 keys (for 100 people, 4,950). With public-key cryptography each person needs one key pair, 2n keys in total (200).

`[EXPLANATION]` **At rest vs in transit.**

| | Encryption in transit | Encryption at rest |
|---|---|---|
| Protects data while | Moving over a network | Stored on disk, in databases, backups, laptops |
| Typical mechanism | TLS (HTTPS, mutual TLS between services) | AES on disks, database files, columns or backups; keys in a KMS |
| Threat addressed | Eavesdropping, tampering on the network | Stolen disks, backups, or database files |
| Does not protect against | Data stolen from the server after arrival | An attacker who uses the application with valid access |

**Worked example (L4 analysis)** `[ILLUSTRATIVE]`

A bank sends a nightly file of loan records to a credit bureau over HTTPS and keeps a copy on a shared drive. HTTPS protects the transfer only. The shared-drive copy is unprotected at rest; a stolen backup tape would expose it. Fix: encrypt the stored file (AES-256 with keys in a KMS), restrict access, and delete it when no longer needed (Lesson 1.6). Encrypting the file with RSA alone would be slow and unnecessary; the usual pattern is AES for the data and public-key techniques only to protect or exchange the AES key.

**Common mistakes**
- Encrypting with your **own private key** to keep a message secret. Anyone with your public key could decrypt it; secrecy needs the **recipient's public key**. (Using your private key is how signatures work, Lesson 1.3.)
- Thinking HTTPS also protects stored data.
- Inventing a "custom" cipher.

**Exam takeaways**
- Symmetric = one shared key (AES), fast. Asymmetric = public/private pair (RSA, ECC), slow, solves key distribution (SRC-392, SRC-393).
- Send a secret: encrypt with the recipient's public key. Real systems are hybrid: public-key exchange, symmetric session.
- In transit = TLS; at rest = stored-data encryption with separately managed keys (SRC-431, SRC-396).

---

### Lesson 1.2 · S4.A.2.02 · Hashing: properties (one-way, collision resistance), SHA-256; salted password hashing (bcrypt, Argon2); hashing vs encryption vs encoding · `EXPLICIT` · P1 · max L4

**Learning objectives**
- State the properties of a cryptographic hash function.
- Explain why passwords are stored with a slow, salted password-hashing algorithm.
- Classify a technique as hashing, encryption or encoding.

**Concept**

`[FACT · SRC-394]` NIST's glossary (citing FIPS 186-5 and other publications) describes a hash function as mapping a bit string of arbitrary length to a **fixed-length** output, with two key properties: **one-way** ("computationally infeasible to find any input that maps to any new pre-specified output") and **collision-resistant** ("computationally infeasible to find any two distinct inputs that map to the same output").

`[FACT · SRC-401]` FIPS 180-4, the Secure Hash Standard (August 2015), specifies hash algorithms used to generate message digests, which "are used to detect whether messages have been changed since the digests were generated". SHA-256 is one of the SHA-2 algorithms specified there `[EXPLANATION: the algorithm list was not in the extract read; SHA-256 producing a 256-bit digest is standard knowledge]`.

`[FACT · SRC-076]` OWASP's Password Storage Cheat Sheet: hashing is a **one-way** function, while encryption is **two-way**, so passwords should be hashed, not encrypted (except in rare cases where the original must be recovered). A **salt** is "a unique, randomly generated string that is added to each password as part of the hashing process"; it forces attackers to crack each hash separately and defeats precomputed tables. Fast general-purpose hashes such as SHA-256 alone are unsuitable because they allow attackers to try huge numbers of guesses quickly. Recommended: **Argon2id** first, then scrypt; **bcrypt** for legacy systems (work factor at least 10); PBKDF2 where FIPS-140 compliance is needed. The **work factor** (iterations) makes each guess more expensive.

`[EXPLANATION]` Hashing vs encryption vs encoding:

| | Hashing | Encryption | Encoding |
|---|---|---|---|
| Reversible? | No (one-way) | Yes, with the key | Yes, by anyone |
| Key? | None (HMAC adds one, Lesson 1.3) | Yes | None |
| Purpose | Integrity checks, password verification | Confidentiality | Format conversion for transport |
| Examples | SHA-256; Argon2id, bcrypt for passwords | AES, RSA | Base64, URL encoding |
| Security? | Yes, for its purpose | Yes | **None** |

`[EXPLANATION]` **Avalanche effect.** Changing one character of the input changes the hash completely, so a stored digest reveals any change to a file.

**Worked example (L4 analysis)** `[ILLUSTRATIVE]`

A vendor stores staff passwords as plain SHA-256 hashes with no salt. After a database leak, attackers find that 300 staff share the same hash and crack it in seconds using a precomputed table: it is "Welcome@123". With per-user salts, identical passwords would give different hashes; with Argon2id, each guess would cost far more time and memory. Encrypting the passwords instead would be worse in a different way: whoever steals the key can recover every password.

**Common mistakes**
- Calling Base64 "encryption".
- Storing passwords with fast hashes (MD5, SHA-1, plain SHA-256) or without salt.
- Thinking a salt must be secret. It is stored next to the hash; its job is to be unique.

**Exam takeaways**
- Hash: fixed-length, one-way, collision-resistant; detects changes (SRC-394, SRC-401).
- Passwords: unique salt + slow algorithm (Argon2id, scrypt, bcrypt, PBKDF2) (SRC-076).
- Hashing (one-way) ≠ encryption (two-way, key) ≠ encoding (reversible, no security).

---

### Lesson 1.3 · S4.A.2.03 · Digital signatures and message authentication (HMAC) (digital signatures named in Manager syllabus) · `SUPPORTING` · P3 · max L2

**Learning objectives**
- State what a digital signature provides and which key signs and which verifies.
- State what an HMAC provides and how it differs from a signature.

**Concept**

`[FACT · SRC-400]` FIPS 186-5, the Digital Signature Standard (3 February 2023): "Digital signatures are used to detect unauthorized modifications to data and to authenticate the identity of the signatory." The recipient can also use a signature as evidence to a third party that it was generated by the claimed signatory: "This is known as **non-repudiation** since the signatory cannot easily repudiate the signature at a later time."

`[FACT · SRC-399]` RFC 2104 (February 1997) describes **HMAC**, "a mechanism for message authentication using cryptographic hash functions" in combination with a **secret shared key**, used to check the integrity of information exchanged between parties that share the key.

`[EXPLANATION]` How they work:
- **Signature:** the sender hashes the message and transforms the hash with the sender's **private key**. Anyone with the sender's **public key** can verify it. Only the private-key holder could have produced it.
- **HMAC:** sender and receiver share one secret key; the sender computes a keyed hash of the message; the receiver recomputes it with the same key and compares (M17 webhook verification uses exactly this).

| | Digital signature | HMAC |
|---|---|---|
| Keys | Private key signs, public key verifies | Same shared secret computes and verifies |
| Integrity | Yes | Yes |
| Authenticity | Yes | Yes (between key holders) |
| Non-repudiation | **Yes** (only the signer holds the private key) | **No** (either party could have computed it) |
| Speed | Slower | Fast |
| Example | Signed loan agreement, signed software update, CA signing a certificate | API request signing, webhook verification |

**Common mistakes**
- Thinking a signature encrypts the message. It proves origin and integrity; the message itself may be readable.
- Verifying a signature with the signer's private key. Verification uses the **public** key.
- Expecting non-repudiation from an HMAC.

**Exam takeaways**
- Signature: private key signs, public key verifies; integrity + authenticity + non-repudiation (SRC-400).
- HMAC: hash + shared secret; integrity + authenticity, no non-repudiation (SRC-399).

---

### Lesson 1.4 · S4.A.2.04 · Certificates: X.509, certificate authorities, PKI, chain of trust, expiry and revocation · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Explain what an X.509 certificate binds and who vouches for it.
- Describe the chain of trust, validity period and revocation.

**Concept**

`[FACT · SRC-398]` RFC 5280 (May 2008), the profile for X.509 certificates on the internet: certificates are "data structures that bind public key values to subjects". "The binding is asserted by having a trusted CA digitally sign each certificate." Because a relying party starts with only a few trusted CA keys (trust anchors), it needs **certification paths** (chains) from a trusted CA to the certificate being checked. Each certificate has a **validity period** marked by `notBefore` and `notAfter`. A **CRL** (certificate revocation list) is "a time-stamped list identifying revoked certificates that is signed by a CA or CRL issuer".

`[EXPLANATION]` **PKI (public key infrastructure)** is the whole system of CAs, certificates, policies, registration and revocation that makes public keys trustworthy. A typical web chain: **root CA** (self-signed, pre-installed in browsers and operating systems as a trust anchor) → **intermediate CA** (signed by the root) → **server (leaf) certificate** for `netbanking.examplebank.in` (signed by the intermediate). The browser checks each signature up to a trusted root, checks the name matches, checks the dates, and checks revocation status (by CRL or an online status protocol, OCSP).

| Check | Fails when | Typical browser result |
|---|---|---|
| Chain to a trusted root | Self-signed or unknown issuer | "Not trusted" warning |
| Name match | Certificate is for a different host | Name mismatch warning |
| Validity dates | Past `notAfter` (expired) | Expired-certificate error |
| Revocation | CA has revoked it (for example, private key stolen) | Connection refused or warning |

**Common mistakes**
- Thinking a certificate contains the private key. It contains the **public** key; the private key stays with the owner.
- Thinking an expired certificate is fine "because encryption still works". Clients reject it, and the CA no longer vouches for its status.

**Exam takeaways**
- X.509 certificate = CA-signed binding of a public key to a subject (SRC-398).
- Chain of trust: leaf → intermediate → root trust anchor; checks: signature chain, name, dates, revocation (CRL/OCSP).

---

### Lesson 1.5 · S4.A.2.05 · Secrets management: vaults/KMS, rotation, no secrets in code or logs · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Define a secret and list where secrets must never be kept.
- Explain vaults, KMS and envelope encryption, and why rotation matters.

**Concept**

`[FACT · SRC-402]` The OWASP Secrets Management Cheat Sheet: "Centralizing secrets storage reduces secret sprawl" and lets an organisation apply lifecycle, access and auditing policies consistently. "Enforce the principle of least privilege across all secrets infrastructure." "Automated rotation must be triggered immediately upon suspected compromise," with rotation frequency based on risk. Secrets should not be hard-coded (for example in container build files) but supplied at deployment time, and must "never be logged" (mask or encrypt them). In **envelope encryption**, a data key encrypts the secret, and a key-encryption key managed through a **KMS** protects the data key. It also recommends alerting on unauthorised access to secrets.

`[EXPLANATION]` A **secret** is any value that grants access: passwords, API keys, OAuth client secrets, database credentials, private keys, encryption keys, signing keys. A **vault / secrets manager** stores them encrypted, controls and logs who reads them, and can issue short-lived (dynamic) credentials. A **KMS (key management service)** generates and holds encryption keys, often in hardware security modules (HSMs), and performs cryptographic operations so the master key never leaves it.

| Never | Instead |
|---|---|
| Hard-code an API key in source code or a container image | Fetch from a vault at runtime |
| Commit `.env` files or keys to Git | Secret scanning in CI; revoke and rotate anything committed |
| Print tokens or passwords in logs or error messages | Mask secrets in logs |
| Share one admin password across teams | Per-service identities with least privilege |
| Keep the same key for years | Scheduled rotation, and immediate rotation on suspected compromise |

**Worked example** `[ILLUSTRATIVE]`

A developer pushes a database password to a shared Git repository. Deleting the commit is not enough: copies may exist in clones and logs. Correct response: rotate the password immediately, check access logs for misuse, move the credential to the vault, and add secret scanning to the pipeline.

**Common mistakes**
- Thinking a private repository makes hard-coded secrets safe.
- Treating rotation as optional once a vault is in place.

**Exam takeaways**
- Secrets live in a vault/KMS, with least privilege, audit and rotation (SRC-402).
- Never in code, images, repositories or logs; on leak: rotate first.

---

### Lesson 1.6 · S4.A.2.06 · Secure data handling: data classification, masking, tokenisation (e.g., card data), retention and secure deletion · `EXPLICIT` · P1 · max L2 · banking context

**Learning objectives**
- Explain data classification and how it drives controls.
- Distinguish masking, tokenisation and encryption.
- Explain retention and secure deletion.

**Concept**

`[FACT · SRC-395]` NIST (SP 800-188, NISTIR 8053) defines **masking** as "the process of systematically removing a field or replacing it with a value in a way that does not preserve the analytic utility of the value, such as replacing a phone number with asterisks or a randomly generated pseudonym".

`[FACT · SRC-403]` The PCI Security Standards Council's Tokenization Product Security Guidelines (version 1.0, April 2015) define **tokenisation** as "a process by which a surrogate value, called a 'token,' replaces the primary account number (PAN)". "The token can be stored in lieu of a PAN, reducing the risk of unauthorized disclosure of a PAN." **Irreversible** tokens can never be converted back to the PAN; **reversible** tokens can, through an access-controlled de-tokenisation process.

`[FACT · SRC-404]` NIST SP 800-88 Revision 2 (September 2025): "Media sanitization refers to a process that renders access to target data on the media infeasible for a given level of effort."

`[EXPLANATION]` **Data classification** labels data by sensitivity (for example Public, Internal, Confidential, Restricted) so controls match risk: Restricted data (card numbers, Aadhaar numbers, account credentials) gets encryption, strict access, masking in displays and logs, and shorter retention. Category names vary by organisation; the bank's own policy governs.

| Technique | What happens | Reversible? | Example |
|---|---|---|---|
| Masking | Hide or replace part of a value for display or test data | Usually no | Card shown as `XXXX-XXXX-XXXX-4321` |
| Tokenisation | Replace the value with a surrogate token; real value kept in a secured vault (if reversible) | Only via the token vault, if reversible | Merchant stores `tok_8f2a…` instead of the PAN |
| Encryption | Transform with a key | Yes, with the key | Encrypted PAN column |

`[EXPLANATION]` **Retention and secure deletion.** Keep data only as long as law, regulation and business need require, then delete it securely. Deleting a file usually only removes the pointer; secure deletion (overwriting, cryptographic erase by destroying the encryption key, or physical destruction of media) makes recovery infeasible. Backups and copies must be covered too.

**Worked example** `[ILLUSTRATIVE]`

A data-science team asks for a copy of card transactions to build a fraud model. Good handling: classify the extract as Restricted; replace PANs with tokens (consistent tokens let the model link transactions of the same card without seeing the card number); mask names; keep the extract only for the project period; delete securely at the end and record the deletion.

**Common mistakes**
- Treating masking in the UI as protection of the stored data. The database may still hold the full value.
- Deleting the production copy but forgetting test copies, exports and backups.

**Exam takeaways**
- Classify data, then apply controls by class.
- Masking hides (not meant to be reversed); tokenisation substitutes a surrogate (PAN example) (SRC-395, SRC-403).
- Retain only as needed; secure deletion makes recovery infeasible (SRC-404).

---

### Unit 1 comparisons

| Pair | A | B | Quick test |
|---|---|---|---|
| Symmetric vs asymmetric | One shared key, fast | Public/private pair, slow | How many keys does each party hold? |
| Encrypt for secrecy vs sign | Recipient's public key | Sender's private key | Is the goal secrecy or proof of origin? |
| At rest vs in transit | Stored data | Moving data (TLS) | Is the threat a stolen disk or a network eavesdropper? |
| Hashing vs encryption | One-way, no key | Two-way, key | Can the original be recovered? |
| Encryption vs encoding | Needs a key; security | No key; no security | Can anyone reverse it? |
| HMAC vs digital signature | Shared secret; no non-repudiation | Private key; non-repudiation | Could the receiver have forged it? |
| Root vs intermediate CA | Trust anchor, self-signed | Signed by the root, issues leaf certificates | Is it pre-installed as trusted? |
| Masking vs tokenisation | Hides for display/test | Surrogate value replacing the real one | Can authorised systems get the original back? |

### Unit 1 misconceptions checklist

- [ ] "Encrypt with my private key to keep it secret." Use the recipient's public key.
- [ ] "HTTPS protects data on the server's disk." Only in transit.
- [ ] "Base64 is encryption." Encoding only.
- [ ] "Salts must be secret." They must be unique.
- [ ] "SHA-256 alone is fine for passwords." Use Argon2id, scrypt, bcrypt or PBKDF2.
- [ ] "HMAC gives non-repudiation." Only signatures do.
- [ ] "A certificate holds the private key." It holds the public key.
- [ ] "Deleting the commit removes a leaked secret." Rotate it.

### Banking applications `[ILLUSTRATIVE]`

- Internet banking: TLS 1.3 in transit; AES-encrypted databases and backups at rest with keys in an HSM-backed KMS.
- Customer passwords and MPIN verifiers stored with salted, slow hashing; never encrypted or logged.
- Signed documents and software: digitally signed loan agreements and signed mobile-app updates; HMAC-signed partner API requests and webhooks.
- Certificate inventory with expiry alerts, so that net-banking or API certificates never expire unnoticed.
- Card data: tokenised in most systems, masked in screens and logs, kept in a small, tightly controlled environment.

### Unit 1 revision summary

1. Symmetric (AES, one key, fast) vs asymmetric (RSA/ECC, key pair, slow); hybrid TLS; at rest vs in transit (SRC-392, SRC-393, SRC-396, SRC-431).
2. Hash: fixed-length, one-way, collision-resistant (SRC-394, SRC-401); passwords: salt + Argon2id/scrypt/bcrypt/PBKDF2 (SRC-076); hashing ≠ encryption ≠ encoding.
3. Signature: private signs, public verifies, non-repudiation (SRC-400); HMAC: shared secret, no non-repudiation (SRC-399).
4. X.509: CA-signed public-key binding; chain to trust anchor; validity dates; CRL revocation (SRC-398).
5. Secrets: vault/KMS, least privilege, rotation, never in code or logs; envelope encryption (SRC-402).
6. Classification, masking, tokenisation, retention, secure deletion (SRC-395, SRC-403, SRC-404).

---
## Unit 2. Common web and API risks: injection, Cross-Site Scripting, Cross-Site Request Forgery and insecure access control (S4.A.3)

**Official bullet (verbatim, SRC-001):** "Common web and API risks: injection, Cross-Site Scripting, Cross-Site Request Forgery and insecure access control"

### Unit learning objectives

By the end of this unit you should be able to:

1. Explain SQL and command injection and choose the right defence (parameterised queries, ORM, avoiding shell calls, allow-list validation).
2. Distinguish stored, reflected and DOM-based XSS, and apply output encoding and Content Security Policy.
3. Explain how CSRF works and defend with anti-CSRF tokens and SameSite cookies.
4. Recognise IDOR/BOLA, privilege escalation and missing function-level checks, and fix them with server-side authorisation on every request.

### The big picture

```mermaid
flowchart LR
    A[Attacker-controlled input] -->|into a SQL or shell command| INJ[Injection: data treated as code on the server]
    A -->|into a web page| XSS[XSS: data treated as script in a victim's browser]
    V[Victim logged in] -->|browser sends cookies automatically| CSRF[CSRF: forged request rides on the victim's session]
    U[Logged-in user] -->|changes an ID or calls an admin URL| BAC[Broken access control: server forgets to check permission]
```

`[EXPLANATION]` Three of these four risks share one root cause: **untrusted data is mixed with code** (SQL, shell commands, HTML/JavaScript). The fourth, broken access control, is a missing **authorisation** check. The defences follow: keep data and code separate (parameters, encoding), validate input, and check permissions on the server for every request.

---

### Lesson 2.1 · S4.A.3.01 · Injection attacks: SQL injection, command injection; parameterised queries, ORM, input validation · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Explain how SQL injection and OS command injection happen.
- Choose the primary defence for each and explain why input validation is secondary.

**Concept**

`[FACT · SRC-077]` OWASP's SQL Injection Prevention Cheat Sheet: SQL injection occurs when user input is concatenated into a query string so that it changes the query's meaning. The primary defence is **prepared statements with parameterised queries**, which make the database treat input strictly as data; other options are properly built stored procedures and **allow-list input validation** (for parts that cannot be parameterised, such as sort-column names); escaping is a last resort. Least privilege for database accounts limits damage.

`[FACT · SRC-405]` OWASP's OS Command Injection Defense Cheat Sheet: command injection happens when software builds a system command from externally influenced input without neutralising special elements, so the input can change the command. "The primary defense is to avoid calling OS commands directly"; use built-in library functions instead. If a command is unavoidable, use structured mechanisms that separate data from the command, validate commands and arguments with **allow-lists**, and run with the lowest privileges needed.

`[EXPLANATION]` A vulnerable query and its fix:

```python
# VULNERABLE: input is pasted into the SQL text
acc = request.args["acc"]               # attacker sends: 1 OR 1=1
sql = "SELECT * FROM accounts WHERE id = " + acc
# runs: SELECT * FROM accounts WHERE id = 1 OR 1=1   -> every account returned

# SAFE: parameterised query; the driver sends acc only as a value
cur.execute("SELECT * FROM accounts WHERE id = %s", (acc,))
```

Reading note: in the safe version the SQL text never changes; `1 OR 1=1` is treated as a (non-numeric) value and matches nothing. An **ORM** (object-relational mapper) generates parameterised queries for you, but building raw SQL strings inside an ORM brings the risk back.

`[EXPLANATION]` Command injection example: a tool runs `ping <host>` through the shell with a user-supplied host. Input `8.8.8.8; cat /etc/passwd` makes the shell run a second command. Fix: use a library function (or pass arguments as a list without a shell) and allow-list the host format.

**Worked example (L4 analysis)** `[ILLUSTRATIVE]`

A team "fixes" SQL injection by blocking the words `OR`, `DROP` and the quote character. Attackers bypass block-lists with encodings and other syntax, and legitimate names such as "O'Brien" now fail. The real fix is parameterised queries everywhere, plus allow-list validation of fields like `sort=amount|date` that cannot be parameterised, and a database account that can read only the tables it needs.

**Common mistakes**
- Relying on input filtering or escaping instead of parameterisation.
- Assuming an ORM makes raw string-built queries safe.
- Running the application's database account as an administrator.

**Exam takeaways**
- SQL injection: concatenated input changes the query; defence = parameterised queries / prepared statements (ORM helps); validation and least privilege as extra layers (SRC-077).
- Command injection: avoid shell calls; library functions, argument separation, allow-lists, least privilege (SRC-405).

---

### Lesson 2.2 · S4.A.3.02 · Cross-Site Scripting: stored, reflected, DOM-based; output encoding, Content Security Policy · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Define XSS and distinguish its three types.
- Apply context-specific output encoding, sanitisation and CSP.

**Concept**

`[FACT · SRC-355]` OWASP's XSS Prevention Cheat Sheet: "XSS happens when an application puts untrusted data into a page in a way that lets the browser treat it as code." The main defence is **output encoding** appropriate to where the data is placed, because browsers parse HTML, JavaScript, URLs and CSS differently. Where users must be allowed to write HTML, **HTML sanitisation** strips dangerous content. Many frameworks escape values by default, but unsafe APIs and framework bypasses can reintroduce XSS. **Content Security Policy** is "an additional layer of defense" and "should not be your primary defense mechanism".

`[FACT · SRC-406]` OWASP's "Types of XSS" page: **stored** XSS occurs when user input is stored on the target server (for example in a database) and later served to victims; **reflected** XSS occurs when user input is immediately returned by the application in a response without being made safe; **DOM-based** XSS is an attack where the payload executes as a result of modifying the page's DOM in the browser, while the HTTP response itself does not change.

`[FACT · SRC-407]` MDN: CSP is a set of instructions from a website to the browser, delivered in the `Content-Security-Policy` response header, mainly used to control which resources, especially **JavaScript**, a page may load, as a defence against XSS. It provides defence in depth "even if sanitization fails", but "is not an alternative to sanitizing input".

`[EXPLANATION]`

| Type | Where the payload lives | Example |
|---|---|---|
| Stored | Saved on the server, served to every viewer | A complaint form saves `<script>…</script>`; every agent who opens the complaint runs it |
| Reflected | In the request (often a link), echoed back immediately | `search?q=<script>…</script>` link sent to a victim by phishing |
| DOM-based | Handled entirely by client-side JavaScript | Page script writes `location.hash` into the page with `innerHTML` |

`[EXPLANATION]` Output encoding turns `<script>` into `&lt;script&gt;`, which the browser displays as text instead of running it. Encode for the **context** (HTML body, HTML attribute, JavaScript, URL). In client-side code, write untrusted values with safe properties such as `textContent` rather than `innerHTML`. A typical CSP: `Content-Security-Policy: default-src 'self'; script-src 'self'` (load scripts only from the site's own origin; inline scripts blocked).

`[EXPLANATION]` XSS is dangerous because the script runs **as the victim, on the real site**: it can read what the page shows, act with the victim's session, and capture keystrokes. Marking session cookies `HttpOnly` stops scripts from reading them, but does not stop the script from acting within the page.

**Worked example (L4 analysis)** `[ILLUSTRATIVE]`

A bank's internal complaint portal shows customer comments to staff. A comment contains a script that sends the staff member's page data to an outside server: stored XSS. The team adds a CSP but still renders comments with `innerHTML`. Better: render comments as text with context-aware encoding (or sanitise if rich text is truly needed), keep CSP as a second layer, and use `HttpOnly` cookies.

**Common mistakes**
- Treating input validation or CSP alone as the fix. Encoding at output is primary.
- Thinking XSS attacks the server. It runs in users' browsers.

**Exam takeaways**
- XSS = untrusted data executed as script in the browser (SRC-355). Stored, reflected, DOM-based (SRC-406).
- Primary defence: context-specific output encoding (and sanitisation for rich HTML); CSP is defence in depth (SRC-355, SRC-407).

---

### Lesson 2.3 · S4.A.3.03 · Cross-Site Request Forgery: mechanism; anti-CSRF tokens, SameSite cookies · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Explain how a CSRF attack uses a victim's logged-in session.
- Apply anti-CSRF tokens and SameSite cookies, and explain their limits.

**Concept**

`[FACT · SRC-352]` OWASP's CSRF Prevention Cheat Sheet: CSRF "tricks an authenticated user's web browser into performing an unwanted action on a trusted site". In the **synchronizer token pattern**, the server issues a token, stores it in the user's session and rejects any state-changing request that does not carry the matching token. The **SameSite** cookie attribute controls whether cookies are sent with cross-site requests: **Strict** does not send them with cross-site requests (even top-level links), **Lax** sends them only on cross-site top-level navigations using safe methods, **None** allows cross-site use and requires `Secure`. SameSite is "useful as a defense-in-depth control but it does not replace a proper CSRF defense in most deployments". "Do not use GET requests for state changing operations." API-driven sites can require a **custom request header**, which cross-site forms cannot add. And: "Cross-Site Scripting (XSS) can defeat all CSRF mitigation techniques!"

`[EXPLANATION]` Why CSRF works: browsers attach a site's cookies to requests for that site automatically, even when the request is triggered by **another** site. If a user logged in to net banking visits a malicious page containing a hidden auto-submitting form that posts to `https://netbanking.examplebank.in/transfer`, the browser sends the bank's session cookie with it, and the bank sees a valid session. The attacker cannot read the response; they only need the action to happen.

| Defence | How it helps | Limit |
|---|---|---|
| Anti-CSRF (synchronizer) token | Attacker's page cannot read or guess the per-session token | Defeated if the site also has XSS |
| SameSite=Lax/Strict cookies | Browser withholds the cookie on cross-site POSTs | Defence in depth; browser support and Lax exceptions |
| No state change via GET | Links and images cannot trigger actions | Needs the other defences too |
| Custom header for APIs | Cross-site forms cannot set it | Only for script-driven clients |
| Re-authentication / OTP for high-risk actions | Attacker cannot supply it | Adds friction |

`[EXPLANATION]` APIs that authenticate with an `Authorization: Bearer` header (M16) rather than cookies are not exposed to classic CSRF, because browsers do not attach that header automatically.

**Worked example (L4 analysis)** `[ILLUSTRATIVE]`

A beneficiary-addition endpoint accepts `POST /beneficiaries` with only the session cookie. Fix: require a synchronizer token in each form, set the session cookie `SameSite=Lax; Secure; HttpOnly`, and confirm new beneficiaries with an OTP. If the same site has an XSS flaw, the attacker's script can read the token from the page, which is why XSS must be fixed too.

**Common mistakes**
- Thinking HTTPS prevents CSRF. The forged request is a valid HTTPS request.
- Thinking SameSite alone is enough.
- Confusing CSRF (forged request using the victim's session) with XSS (attacker script running in the victim's page).

**Exam takeaways**
- CSRF = forged cross-site request that rides on the victim's automatically sent cookies (SRC-352).
- Defences: synchronizer tokens, SameSite cookies (depth), no GET for changes, custom headers for APIs; XSS defeats CSRF defences.

---

### Lesson 2.4 · S4.A.3.04 · Insecure/broken access control: IDOR/BOLA, privilege escalation, missing function-level checks · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Recognise IDOR/BOLA, vertical and horizontal privilege escalation, and missing function-level checks.
- Fix them with server-side, deny-by-default authorisation on every request.

**Concept**

`[FACT · SRC-409]` MDN: "Insecure Direct Object Reference (IDOR) is a vulnerability that allows an attacker to exploit insufficient access control and insecure exposure of object identifiers, such as database keys or file paths." The most important mitigation is "server-side access control checks for each object that users try to access": always verify that the authenticated user has the right to access the target object. Hard-to-guess identifiers such as UUIDs only reduce the chance of guessing and "do not replace the need for proper access control". MDN's example shows that checking authentication alone is not enough.

`[FACT · SRC-408]` OWASP's IDOR Prevention Cheat Sheet: IDOR arises "when attackers can access or modify objects by manipulating identifiers" (for example changing `/users/123` to `/users/124`), because object-level authorisation checks are missing. Defence: access-control checks for each object, deriving the current user from the session and scoping database lookups to that user's records; complex IDs are defence in depth only.

`[FACT · SRC-367]` OWASP's Authorization Cheat Sheet: enforce **least privilege**, **deny by default**, and validate permissions **on every request**, on the server.

`[EXPLANATION]` Vocabulary:
- **IDOR / BOLA (broken object level authorisation):** the API returns or changes an object because the caller supplied its ID, without checking that the caller owns or may access it. "BOLA" is the usual name in API security; it is the same idea as IDOR.
- **Horizontal privilege escalation:** a user reaches another user's data at the same privilege level (customer A sees customer B's statement).
- **Vertical privilege escalation:** a user gains higher privileges (a customer or clerk performs an admin or approver action).
- **Missing function-level check:** an admin or privileged endpoint (for example `POST /admin/limits`) is hidden from the menu but not protected on the server, so anyone who calls it directly succeeds.

```python
# VULNERABLE: authenticated, but no ownership check (IDOR / BOLA)
@app.get("/accounts/<acc_id>/statement")
def statement(acc_id):
    require_login()
    return db.statement(acc_id)

# FIXED: scope the lookup to the logged-in customer
@app.get("/accounts/<acc_id>/statement")
def statement(acc_id):
    user = require_login()
    if not db.account_belongs_to(acc_id, user.customer_id):
        abort(403)            # or 404, to avoid confirming the account exists
    return db.statement(acc_id)
```

Reading note: the fix checks the relationship between the **caller** and the **object** on the server, on every request.

**Worked example (L4 analysis)** `[ILLUSTRATIVE]`

A penetration tester logged in as customer A changes `acc_id` in the statement API from A's account to a neighbouring number and receives customer B's statement: horizontal escalation through IDOR/BOLA. The same tester calls `/admin/limits` directly and raises a daily limit: vertical escalation through a missing function-level check. Neither problem is fixed by hiding buttons, switching to random IDs alone, or adding MFA; both need server-side authorisation checks (object-level and function-level), deny by default.

**Common mistakes**
- "The user is logged in, so the request is allowed." Authentication is not authorisation.
- Hiding admin links in the UI instead of checking permissions on the server.
- Relying on unguessable IDs as the only control.

**Exam takeaways**
- IDOR/BOLA = object accessed by ID without an ownership/permission check (SRC-409, SRC-408).
- Horizontal (peer data) vs vertical (higher privilege) escalation; missing function-level checks on privileged endpoints.
- Fix: server-side checks on every request, deny by default, least privilege (SRC-367).

---

### Lesson 2.5 · S4.A.3.05 · OWASP Top 10 (web) and OWASP API Security Top 10 awareness · `SUPPORTING` · P3 · max L2

**Learning objectives**
- State what the OWASP Top 10 and the OWASP API Security Top 10 are and how they are used.
- Connect their leading categories to the lessons of this unit.

**Concept**

`[DESIGN]` The package classifies this topic SUPPORTING (adjacent knowledge, not named in a DM bullet). It is taught at awareness level only. Practice questions test what the lists are and how they relate to the risks above, not memorisation of every rank.

`[FACT · SRC-620]` The OWASP Top 10:2025 (web applications) lists: A01 Broken Access Control; A02 Security Misconfiguration; A03 Software Supply Chain Failures; A04 Cryptographic Failures; A05 Injection; A06 Insecure Design; A07 Authentication Failures; A08 Software or Data Integrity Failures; A09 Security Logging & Alerting Failures; A10 Mishandling of Exceptional Conditions. `[VERSIONED as of 2026-12-05]`

`[FACT · SRC-621]` The OWASP API Security Top 10 2023 lists: API1 Broken Object Level Authorization; API2 Broken Authentication; API3 Broken Object Property Level Authorization; API4 Unrestricted Resource Consumption; API5 Broken Function Level Authorization; API6 Unrestricted Access to Sensitive Business Flows; API7 Server Side Request Forgery; API8 Security Misconfiguration; API9 Improper Inventory Management; API10 Unsafe Consumption of APIs. Its summary of API1 notes that APIs expose endpoints taking object identifiers, so authorisation checks are needed in every function that uses a user-supplied ID to access data.

`[EXPLANATION]` Both are **awareness documents**: periodically revised rankings of common risk **categories**, published by the OWASP community, used for training, prioritising testing and framing secure-coding standards. They are not complete security standards or checklists. How the lessons map:

| Lesson | Web Top 10:2025 | API Security Top 10 2023 |
|---|---|---|
| 2.1 Injection | A05 Injection | (input handling across several) |
| 2.4 Broken access control, IDOR/BOLA | A01 Broken Access Control | API1 BOLA, API5 Broken Function Level Authorization |
| M16 Authentication | A07 Authentication Failures | API2 Broken Authentication |
| Unit 1 cryptography | A04 Cryptographic Failures | - |
| M17 rate limiting | - | API4 Unrestricted Resource Consumption |

**Common mistakes**
- Treating a Top 10 list as a complete security checklist. It ranks common categories; it does not cover everything.
- Assuming the rankings are permanent. Both lists are revised over time.

**Exam takeaways**
- OWASP Top 10 = periodically updated awareness ranking of web-application risk categories; broken access control is first in the 2025 edition (SRC-620).
- OWASP API Security Top 10 = the API equivalent; broken object level authorisation is first in the 2023 edition (SRC-621).

> **Optional · Beyond syllabus · S4.A.3.06 · SSRF, security misconfiguration, brute force, DDoS** · ENRICHMENT · P4 · recognition only (max L2)
>
> This topic is **beyond the DM syllabus** (classified ENRICHMENT in the package). It is **not required for DM readiness**, carries no DM practice questions, and is excluded from the readiness score. It appears because six analysed questions from official NIELIT, ISRO and SBI Security Analyst papers touch these themes (firewalls, DDoS, malware).
>
> `[EXPLANATION]` **SSRF (server-side request forgery):** the attacker makes the server fetch a URL of the attacker's choosing, often an internal address the attacker cannot reach directly (for example a cloud metadata service). Defence: allow-list destinations and block internal ranges. **Security misconfiguration:** default passwords, unnecessary services, verbose error pages, open storage buckets. **Brute force:** guessing passwords or OTPs by trying many values; defences are rate limiting, lockout or delays, MFA and monitoring. **DDoS (distributed denial of service):** many machines flood a service to make it unavailable; defences include upstream scrubbing services, CDNs, rate limiting and autoscaling, and application-layer (layer 7) protection for floods of valid-looking HTTP requests. A **firewall** filters traffic by rules (addresses, ports, protocols); a **web application firewall (WAF)** inspects HTTP traffic for attack patterns.
> Recognition-level takeaway: SSRF = server tricked into fetching; brute force = mass guessing; DDoS = distributed flood; misconfiguration = insecure settings.

---

### Unit 2 comparisons

| Pair | A | B | Quick test |
|---|---|---|---|
| SQL injection vs XSS | Attacker data runs as SQL on the server | Attacker data runs as script in a victim's browser | Where does the injected code execute? |
| XSS vs CSRF | Attacker's script runs in the victim's page | Victim's browser sends a forged request with its cookies | Does attacker code run on the real site? |
| Stored vs reflected XSS | Saved on the server, hits every viewer | Echoed from a crafted request/link | Does the payload persist? |
| Reflected vs DOM-based XSS | Server response contains the payload | Client-side script inserts it; response unchanged | Does the server's HTML change? |
| Parameterised query vs input filtering | Separates code and data (primary) | Blocks some patterns (secondary) | Can the input ever change the SQL text? |
| Output encoding vs CSP | Primary XSS defence | Defence-in-depth header | Which stops the payload being treated as code? |
| Anti-CSRF token vs SameSite | Primary CSRF defence | Defence in depth | Does the request carry a secret the attacker cannot know? |
| Horizontal vs vertical escalation | Same level, other user's data | Higher privilege | Did the role change? |
| Authentication vs object-level authorisation | Who you are | Whether you may access **this** object | Would a different logged-in user also get it? |

### Unit 2 misconceptions checklist

- [ ] "Escaping quotes fixes SQL injection." Use parameterised queries.
- [ ] "An ORM makes any query safe." Raw string-built queries in an ORM are still injectable.
- [ ] "CSP alone stops XSS." It is a second layer; encode output.
- [ ] "XSS attacks the server." It runs in users' browsers.
- [ ] "HTTPS stops CSRF." The forged request is valid HTTPS.
- [ ] "Random IDs fix IDOR." Only server-side checks do.
- [ ] "Hidden admin buttons are protection." Check permissions on the server.

### Banking applications `[ILLUSTRATIVE]`

- Statement and account APIs: every lookup scoped to the logged-in customer's accounts (object-level checks), admin functions behind role checks, deny by default.
- Search, filters and reports: parameterised queries only; database accounts with read-only, table-limited access.
- Complaint and chat portals: comments rendered as encoded text; CSP on all pages.
- Fund transfer and beneficiary addition: anti-CSRF tokens, SameSite cookies and OTP confirmation.
- Back-office tools that call system utilities: library calls instead of shell commands; allow-listed parameters.

### Unit 2 revision summary

1. Injection: concatenated input changes SQL or shell commands; parameterised queries/ORM, avoid shell, allow-list validation, least privilege (SRC-077, SRC-405).
2. XSS: stored, reflected, DOM-based; context-specific output encoding, sanitisation for rich HTML; CSP as defence in depth (SRC-355, SRC-406, SRC-407).
3. CSRF: cookies sent automatically on forged cross-site requests; synchronizer tokens, SameSite, no GET for changes, custom headers; XSS defeats CSRF defences (SRC-352).
4. Broken access control: IDOR/BOLA, horizontal/vertical escalation, missing function-level checks; server-side checks on every request, deny by default (SRC-409, SRC-408, SRC-367).
5. OWASP Top 10 (web, 2025) and API Security Top 10 (2023): awareness rankings; broken access control and BOLA lead (SRC-620, SRC-621).

---

## Module M18 final revision sheet (one page)

| Topic | Remember |
|---|---|
| Symmetric vs asymmetric | One shared key (AES, fast) vs public/private pair (RSA, ECC, slow) |
| Secrecy vs signing | Encrypt with recipient's public key; sign with own private key |
| Key counts | Pairwise symmetric n(n−1)/2; public-key 2n |
| At rest vs in transit | Stored-data encryption + KMS vs TLS (1.3 current) |
| Hash | Fixed-length, one-way, collision-resistant; SHA-256 |
| Passwords | Unique salt + slow hash: Argon2id, scrypt, bcrypt, PBKDF2 |
| Hash vs encrypt vs encode | One-way / two-way with key / reversible, no security |
| Signature vs HMAC | Private key + non-repudiation vs shared secret |
| Certificates | CA signs public-key binding; leaf → intermediate → root; notBefore/notAfter; CRL/OCSP |
| Secrets | Vault/KMS, least privilege, rotation, never in code or logs |
| Data handling | Classify; mask; tokenise (PAN → token); retain only as needed; secure deletion |
| Injection | Parameterised queries; avoid shell; allow-lists; least privilege |
| XSS | Stored/reflected/DOM; output encoding; CSP as depth |
| CSRF | Forged request + auto cookies; synchronizer token; SameSite; no GET changes |
| Access control | IDOR/BOLA; horizontal/vertical; function-level; check every request, deny by default |

## Sources cited in this module

All IDs resolve in `academic-handoff/source_register.csv` (including earlier study-course additions already merged) or, for SRC-392 onward and SRC-620 onward, in `m18_source_additions.csv` (pending merge). New sources were read through a web-fetch tool that returns an extract.

| ID | Source | Used for |
|---|---|---|
| SRC-001 | SBI advertisement CRPD/SCO/2026-27/31 | Bullet text, exam facts |
| SRC-076 | OWASP, Password Storage Cheat Sheet (re-accessed 5 Dec 2026) | Salted, slow password hashing; hashing vs encryption |
| SRC-077 | OWASP, SQL Injection Prevention Cheat Sheet | SQL injection defences |
| SRC-352 | OWASP, CSRF Prevention Cheat Sheet (re-accessed 5 Dec 2026) | CSRF mechanism and defences |
| SRC-353 | MDN, What is JavaScript? | Prerequisite recap |
| SRC-355 | OWASP, XSS Prevention Cheat Sheet (re-accessed 5 Dec 2026) | XSS definition and defences |
| SRC-367 | OWASP, Authorization Cheat Sheet | Least privilege, deny by default, check every request |
| SRC-392 | NIST CSRC Glossary, symmetric key algorithm | Symmetric definition |
| SRC-393 | NIST CSRC Glossary, asymmetric key algorithm | Asymmetric definition |
| SRC-394 | NIST CSRC Glossary, cryptographic hash function | Hash properties |
| SRC-395 | NIST CSRC Glossary, masking | Masking definition |
| SRC-396 | OWASP, Cryptographic Storage Cheat Sheet | AES, modes, RSA key size, key separation |
| SRC-398 | IETF RFC 5280, X.509 certificate and CRL profile | Certificates, chains, validity, CRLs |
| SRC-399 | IETF RFC 2104, HMAC | Message authentication |
| SRC-400 | NIST FIPS 186-5, Digital Signature Standard | Digital signatures, non-repudiation |
| SRC-401 | NIST FIPS 180-4, Secure Hash Standard | Message digests |
| SRC-402 | OWASP, Secrets Management Cheat Sheet | Vaults, rotation, logging, envelope encryption |
| SRC-403 | PCI SSC, Tokenization Product Security Guidelines v1.0 | Tokenisation of PAN |
| SRC-404 | NIST SP 800-88 Rev. 2, Guidelines for Media Sanitization | Secure deletion |
| SRC-405 | OWASP, OS Command Injection Defense Cheat Sheet | Command injection |
| SRC-406 | OWASP Community, Types of XSS | Stored, reflected, DOM-based XSS |
| SRC-407 | MDN, Content Security Policy | CSP |
| SRC-408 | OWASP, IDOR Prevention Cheat Sheet | IDOR |
| SRC-409 | MDN, Insecure Direct Object Reference | IDOR definition and defence |
| SRC-431 | MDN, Transport Layer Security | Encryption in transit |
| SRC-620 | OWASP, Top 10:2025 introduction | Lesson 2.5 (awareness) |
| SRC-621 | OWASP, API Security Project (Top 10 2023) | Lesson 2.5 (awareness) |
