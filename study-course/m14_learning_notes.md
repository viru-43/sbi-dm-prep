# Module M14: Model Context Protocol and Banking Applications of GenAI (learning notes)

**Course:** SBI Deputy Manager (Data Scientist) personal study course, Professional Knowledge paper
**Module:** M14. Position 14 of 21 in the canonical order and **seventh** in the recommended study sequence, after M09, M11, M12, M05, M10 and M13 (see `course_structure.md` §5.2). It closes the Section ii block.
**Official scope:** Section ii, subsection S2.C "Agentic AI": bullets S2.C.3 and S2.C.4 (19 microtopics)
**Version:** m14 v1 (draft), 5 December 2026. Fast-moving facts are dated "as of 2026-12-05".
**Status:** DRAFT_FOR_REVIEW. The academic package v1.1.1 governs content; the study-first policy (`policy/revision_rules_effective.json`) governs how you use it. The official SBI syllabus (SRC-001) is the final authority.

---

## How to use these notes

1. **What you need first.** The package graph makes S2.C.3 depend on S2.C.1 (agents and tool calling) and S3.A.3 (HTTP and JSON), and S2.C.4 depend on S2.B.1 (RAG) and S2.C.1. All of these are already taught in full: S2.C.1 in **M11**, S3.A.3 in **M13**, S2.B.1 in **M10**. M14 comes after all three in the recommended sequence. Every lesson that leans on an earlier idea opens with a two-line recap, so you are never assumed to remember it.
2. **Study one lesson at a time.** Each lesson is one microtopic and carries its ID, for example `S2.C.3.05`.
3. **Finish the unit.** Each unit (one official bullet) ends with a comparison table, misconceptions, banking applications and a revision summary.
4. **Then practise.** Open `m14_practice_questions.json` and take the set for that unit. Check answers in `m14_answer_key.md` only after you finish the set.
5. **Log every miss** with an error tag (`CONCEPT_GAP`, `CONFUSION_BETWEEN_SIMILAR_TERMS`, `MISREAD_QUESTION`, `CALCULATION_SLIP`, `TIME_PRESSURE_GUESS`, `OVERTHINKING_CHANGED_CORRECT`, `OUT_OF_SYLLABUS_UNKNOWN`).

**References to other modules.** Mentions of M09, M10, M11, M12 and M13 are reminders of what you have already studied. A mention of a later module (for example "AI security in M19") is a forward pointer for context only; nothing here requires it.

### Label legend

Labels are the same as in M09: `[FACT · SRC-xxx]` (stated in an inspected source), `[EXPLANATION]` (the author's teaching explanation), `[ILLUSTRATIVE]` (invented example), `[DERIVED]` (worked out from sourced facts), `[VERSIONED as of 2026-12-05]` (fast-moving fact), `[DESIGN]` (a course choice), `[HYPOTHESIS]` (untested inference about the exam), `[FLAG]` (not fully supported; treat with caution). Badges: `EXPLICIT`, `IMPLIED`, `SUPPORTING`; P4 topics beyond the syllabus are in "Optional · Beyond syllabus" boxes with no questions.

**Which MCP version.** MCP is a fast-moving specification. These notes follow the official documentation for protocol revision **2026-07-28**, the revision the MCP site serves as current on 2026-12-05 `[VERSIONED as of 2026-12-05]`. The ideas the syllabus names (host, client, server, tools, resources, prompts, JSON-RPC, stdio and Streamable HTTP, `tools/list` and `tools/call`) are the same in earlier revisions. Where the 2026-07-28 revision changed something (for example, it removed the old `initialize` handshake), the lesson says so, and no question depends on the change.

**Banking content.** Unit 2 uses real Indian banking rules only where an inspected RBI or Government of India page states them, and names the page. Everything else in Unit 2 is a `[DESIGN]` or `[ILLUSTRATIVE]` reference design written for this course; it is not SBI's actual system. Frameworks named only in the Manager syllabus (for example the DPDP Act or RBI FREE-AI) may appear in explanations, but no question needs them.

### Exam facts that frame this module

- `[FACT · SRC-001]` Section ii (Generative AI, RAG & Agentic AI Fundamentals) has 20 questions and 33 marks. There is no negative marking and no calculator.
- `[FACT · research_findings.md §3]` No external exam (NIELIT, ISRO, GATE DA, IBPS samples) has questions on MCP or GenAI banking applications. Every question here is original, and the question style is a `[DESIGN]` choice.
- `[DESIGN]` SBI publishes no topic weightage. Nothing here claims how many questions a topic will get.
- `[HYPOTHESIS]` S2.C.4 says "indicative", so questions on it are likely to be scenario questions that test judgement (which design, which control) rather than recall of a named product.

---

## Module map

| Unit | Official bullet (verbatim, SRC-001) | Lessons (microtopic IDs, in teaching order) | Est. minutes (package) |
|---|---|---|---|
| 1 | S2.C.3 "Model Context Protocol overview: hosts, clients, servers, tools and resources" | .01, .02, .03, .04, .05, .06, .07, .08, .09, .11, (.10 optional) | 116 |
| 2 | S2.C.4 "Indicative banking applications of GenAI, RAG and agentic AI" | .01, .02, .03, .04, .05, .06, .07, .08 | 150 |
| | **Total** | **19 microtopics**: 18 core (7 explicit, 10 implied, 1 supporting), 1 optional beyond-syllabus (S2.C.3.10) | **266** |

`[DESIGN]` Why this order. Unit 1 goes from purpose, to the three participants (host, client, server), to the three server building blocks (tools, resources, prompts), to the wire (JSON-RPC and transports, then the method names), and ends with security, because security only makes sense once you know what a server can do. Unit 2 starts with the overview and the customer-facing assistant, then follows the life of a banking customer: onboarding documents (KYC), staff policy questions, fraud and AML alerts, credit decisions, complaints, back-office automation, and finally language support, which cuts across all of them. IDs are unchanged.

---
## Unit 1. Model Context Protocol overview (S2.C.3)

**Official bullet (verbatim, SRC-001):** "Model Context Protocol overview: hosts, clients, servers, tools and resources"

### Unit learning objectives

By the end of this unit you can:
- Explain why MCP exists and what problem a common protocol solves.
- Tell apart the MCP host, MCP client and MCP server, and say how many clients a host creates.
- Say which server primitive (tool, resource or prompt) fits a need, and who controls each.
- Describe the data layer (JSON-RPC 2.0) and the two standard transports (stdio and Streamable HTTP).
- Read a `tools/list` and `tools/call` exchange.
- Name the main MCP security risks (over-broad access, token passthrough, tool poisoning) and their controls.

**Recap from M11 (Lesson 1.2).** In tool calling, the application sends the model a list of tool definitions (a name, a description and a JSON Schema for the inputs). The model proposes a call; the **application** runs it and returns the result. MCP standardises where those tool definitions and results come from. **Recap from M13 (Lessons 3.1 and 3.4).** HTTP carries requests and responses; JSON is the text data format used for both.

---

### Lesson 1.1 · S2.C.3.01 · MCP purpose: open standard for connecting AI applications to tools and data (reduces N x M integrations) · `EXPLICIT` · P1 · max L3

**Learning objectives**
- State what MCP is.
- Explain the integration problem it reduces.

**Concept**

`[FACT · SRC-474]` Anthropic open-sourced MCP in November 2024 as "a new standard for connecting AI assistants to the systems where data lives". Its announcement describes the problem: "Every new data source requires its own custom implementation, making truly connected systems difficult to scale." MCP provides "a universal, open standard for connecting AI systems with data sources, replacing fragmented integrations with a single protocol."

`[FACT · SRC-016]` The official documentation describes MCP as following "a client-server architecture where an MCP host ... establishes connections to one or more MCP servers." `[FACT · SRC-016]` The note on scope is important: "MCP focuses solely on the protocol for context exchange—it does not dictate how AI applications use LLMs or manage the provided context."

**Why "N x M"** `[DERIVED]`

Suppose a bank has N AI applications (a staff assistant, a coding assistant, a customer chatbot) and M systems (document store, ticketing, CRM, core banking read API).

| Approach | Integrations to build and maintain |
|---|---|
| Each application has its own custom connector to each system | N × M (for 3 apps and 5 systems: 15) |
| Each system exposes one MCP server; each application speaks MCP once | N + M (3 + 5 = 8) |

The saving comes from the shared protocol, not from MCP doing the work: each MCP server still has to be written, secured and operated.

`[EXPLANATION]` A useful picture is a standard plug: any application that speaks MCP can use any MCP server, in the same way that any device with a standard port can use any matching cable.

**What MCP is not** `[EXPLANATION]`
- Not a model and not an agent framework: it does not choose tools or plan (that is the host application and the model; see M11).
- Not a replacement for HTTP APIs: an MCP server often wraps an existing REST API.
- Not a security system by itself: access control, approvals and logging must still be designed (Lesson 1.10).

---

### Lesson 1.2 · S2.C.3.02 · MCP host: the AI application that coordinates one or more clients · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Define the MCP host and give examples.

**Concept**

`[FACT · SRC-016]` The **MCP host** is "the AI application that coordinates and manages one or multiple MCP clients". The documentation's examples of hosts are AI applications such as Claude Code, Claude Desktop and Visual Studio Code.

`[FACT · SRC-016]` The host gathers what the servers offer and presents it to the model: the AI application "fetches available tools from all connected MCP servers and combines them into a unified tool registry that the language model can access". When the model decides to use a tool, "the AI application intercepts the tool call, routes it to the appropriate MCP server, executes it, and returns the results back to the LLM".

`[EXPLANATION]` So the host is where the **user, the model and the policy** meet: it shows the user what is happening, asks for approvals, holds the conversation and decides which servers are connected. In a bank, the host would be the staff assistant application, not the core banking system.

---

### Lesson 1.3 · S2.C.3.03 · MCP client: component inside the host; one client per server connection · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Define the MCP client.
- Apply the one-client-per-server rule.

**Concept**

`[FACT · SRC-016]` An **MCP client** is "a component that maintains a connection to an MCP server and obtains context from an MCP server for the MCP host to use". The host accomplishes its connections "by creating one MCP client for each MCP server. Each MCP client maintains a dedicated connection with its corresponding MCP server."

`[FACT · SRC-016]` Example from the documentation: when Visual Studio Code connects to the Sentry MCP server, it creates one MCP client object for that connection; when it then connects to a local filesystem server, it creates an additional MCP client object.

**Worked example** `[DERIVED]` A staff assistant (host) connects to four MCP servers: policy documents, ticketing, CRM and a calculator. It creates **four** MCP clients, one per server. A common exam trap is to say "one client for the whole application".

`[EXPLANATION]` Do not confuse the MCP client with the end user's device or browser. In MCP vocabulary the "client" is a software component inside the host.

---

### Lesson 1.4 · S2.C.3.04 · MCP server: program exposing context and capabilities, local or remote · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Define the MCP server.
- Distinguish local and remote servers.

**Concept**

`[FACT · SRC-016]` An **MCP server** is "a program that provides context to MCP clients". The term "refers to the program that serves context data, regardless of where it runs. MCP servers can execute locally or remotely."

`[FACT · SRC-016]` A server that runs on the same machine and uses the stdio transport is "commonly referred to as a 'local' MCP server" (example: the filesystem server launched by Claude Desktop). A server that runs on another platform and uses the Streamable HTTP transport is "commonly referred to as a 'remote' MCP server" (example: the Sentry MCP server). "Local MCP servers that use the STDIO transport typically serve a single MCP client, whereas remote MCP servers that use the Streamable HTTP transport will typically serve many MCP clients."

`[FACT · SRC-466]` Common examples of servers include "file system servers for document access, database servers for data queries, GitHub servers for code management, Slack servers for team communication, and calendar servers for scheduling."

| | Local server | Remote server |
|---|---|---|
| Runs | On the user's machine, launched by the host | On a separate server or platform |
| Transport | stdio | Streamable HTTP |
| Typical clients | One | Many |
| Typical credentials | From the environment (Lesson 1.10) | OAuth access tokens (Lesson 1.10) |

`[ILLUSTRATIVE]` A bank's "policy library" MCP server, run centrally by the IT team and used by thousands of staff assistants, is a remote server. A developer's local "git" server on a laptop is a local server.

---

### Lesson 1.5 · S2.C.3.05 · MCP server primitive - tools (model-invoked executable functions) · `EXPLICIT` · P1 · max L3

**Learning objectives**
- Define tools and their control model.
- Read a tool definition.
- Decide when a tool call needs human confirmation.

**Concept**

`[FACT · SRC-016]` MCP defines three core primitives that servers can expose. **Tools** are "executable functions that AI applications can invoke to perform actions (e.g., file operations, API calls, database queries)".

`[FACT · SRC-466]` Tools are controlled by the **model**: they are "functions that your LLM can actively call, and decides when to use them based on user requests. Tools can write to databases, call external APIs, modify files, or trigger other logic." Each tool "performs a single operation with clearly defined inputs and outputs" and "MCP uses JSON Schema for validation."

`[FACT · SRC-468]` A tool definition has a `name` (unique identifier), an optional `title`, a `description`, an `inputSchema` (a JSON Schema for the parameters), and optionally an `outputSchema` and `annotations`. Tool results come back in a `content` array (text, image, audio, resource links or embedded resources), and may also carry `structuredContent` that conforms to the `outputSchema`.

**Human control** `[FACT · SRC-468]` The tools specification warns: "For trust & safety and security, there **SHOULD** always be a human in the loop with the ability to deny tool invocations." Applications should show which tools are exposed, show clear indicators when tools are invoked, and "present confirmation prompts to the user for operations". `[FACT · SRC-466]` Applications can implement this with approval dialogs for individual tool executions, permission settings for pre-approving safe operations, and activity logs.

**Two kinds of error** `[FACT · SRC-468]`
- **Protocol errors** (unknown tool, malformed request) are returned as standard JSON-RPC errors, for example code `-32602`.
- **Tool execution errors** (API failure, invalid input such as a date in the wrong format, business-logic errors) are returned inside a normal result with `isError: true`, so the model can "self-correct and retry with adjusted parameters". This mirrors M11 Lesson 1.3 (tool errors returned to the model).

**Worked example (L3)** `[ILLUSTRATIVE]` A "customer service" MCP server offers `get_account_summary` (read-only) and `raise_service_request` (creates a ticket). The host may pre-approve the read-only tool for staff but must ask the staff member to confirm each `raise_service_request`, and must log both. A tool that moves money would not be exposed to a general assistant at all (see Lesson 1.10 and Unit 2).

---

### Lesson 1.6 · S2.C.3.06 · MCP server primitive - resources (context data such as files, records) · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Define resources and their control model.
- Distinguish a resource from a tool.

**Concept**

`[FACT · SRC-016]` **Resources** are "data sources that provide contextual information to AI applications (e.g., file contents, database records, API responses)".

`[FACT · SRC-466]` Resources are controlled by the **application**: they are "passive data sources that provide read-only access to information for context, such as file contents, database schemas, or API documentation". The application decides how to use them, "whether that's selecting relevant portions, searching with embeddings, or passing it all to the model." Each resource has a unique **URI** (for example `file:///path/to/document.md`) and declares its MIME type. There are **direct resources** (fixed URIs) and **resource templates** (URIs with parameters, such as `travel://activities/{city}/{category}`).

`[FACT · SRC-466]` Methods: `resources/list` (direct resources), `resources/templates/list` (templates), `resources/read` (contents). In revision 2026-07-28, a client that wants change notifications for a resource uses `subscriptions/listen` `[VERSIONED as of 2026-12-05]`.

**Tool or resource?** `[EXPLANATION]`

| Question | Tool | Resource |
|---|---|---|
| Who decides to use it? | The model | The application (often with the user) |
| Does it act? | Yes, it may change something | No, it supplies read-only context |
| Example | `create_ticket`, `run_query` | The text of the KYC policy, a database schema |

`[EXPLANATION]` The connection to RAG (M10): an application can pull resources and then use embeddings to pick the relevant parts before sending them to the model, which is exactly what `[FACT · SRC-466]` describes ("searching with embeddings").

---

### Lesson 1.7 · S2.C.3.07 · MCP server primitive - prompts (reusable templates) · `IMPLIED` · P2 · max L2

**Learning objectives**
- Define prompts and their control model.

**Concept**

`[FACT · SRC-016]` **Prompts** are "reusable templates that help structure interactions with language models (e.g., system prompts, few-shot examples)".

`[FACT · SRC-466]` Prompts are controlled by the **user**: they are "user-controlled, requiring explicit invocation rather than automatic triggering". They can take arguments, and applications typically expose them as slash commands, command palettes or buttons. Methods: `prompts/list` and `prompts/get`.

`[FACT · SRC-466]` Summary of who controls what: tools = model, resources = application, prompts = user.

`[ILLUSTRATIVE]` A policy server offers a prompt `/summarise-circular` with an argument `circular_id`. A staff member picks it from a menu; the prompt template tells the model to read that circular (a resource) and produce a summary in a fixed format. This connects to prompt templates and versioning in M09 Lesson 2.6.

---

### Lesson 1.8 · S2.C.3.08 · MCP data layer (JSON-RPC 2.0) and transports (stdio for local, Streamable HTTP for remote) · `IMPLIED` · P2 · max L2

**Learning objectives**
- Describe the two layers of MCP.
- Choose the right transport.

**Two layers** `[FACT · SRC-016]`
- **Data layer:** "Defines the JSON-RPC based protocol for client-server communication, including capability and version discovery, and core primitives, such as tools, resources, prompts and notifications." It "implements a JSON-RPC 2.0 based exchange protocol that defines the message structure and semantics."
- **Transport layer:** "Defines the communication mechanisms and channels that enable data exchange between clients and servers, including transport-specific connection establishment, message framing, and authorization."

`[EXPLANATION]` JSON-RPC 2.0 messages are JSON objects. A **request** has `jsonrpc: "2.0"`, an `id`, a `method` and `params`; the **response** carries the same `id` with either a `result` or an `error`. A **notification** has no `id` and expects no response `[FACT · SRC-016]` ("Notifications are sent as JSON-RPC 2.0 notification messages (without expecting a response)").

**Two standard transports** `[FACT · SRC-016]`
- **stdio:** "Uses standard input/output streams for direct process communication between local processes on the same machine, providing optimal performance with no network overhead."
- **Streamable HTTP:** "Uses HTTP POST for client-to-server messages with optional Server-Sent Events for streaming capabilities. This transport enables remote server communication and supports standard HTTP authentication methods including bearer tokens, API keys, and custom headers. MCP recommends using OAuth to obtain authentication tokens."

`[FACT · SRC-469]` In stdio, "the client launches the MCP server as a subprocess"; messages are newline-delimited and "MUST NOT contain embedded newlines"; the server may write logs to `stderr` but "MUST NOT write anything to its `stdout` that is not a valid MCP message."

`[FACT · SRC-016]` "The transport layer abstracts communication details from the protocol layer, enabling the same JSON-RPC 2.0 message format across all transport mechanisms."

**Version note** `[FACT · SRC-467]` `[VERSIONED as of 2026-12-05]` Revision 2026-07-28 made MCP **stateless**: it removed the `initialize` handshake and protocol-level sessions (the `Mcp-Session-Id` header). Every request now carries its protocol version and client capabilities in `_meta`, and servers must implement a `server/discover` request that advertises supported versions and capabilities. Earlier revisions (2025-11-25 and before) began each connection with an `initialize` exchange. `[DESIGN]` No question depends on this change.

`[ILLUSTRATIVE]` Recall SSE from M13 Lesson 4.4: Streamable HTTP reuses that idea for streaming server replies.

---

### Lesson 1.9 · S2.C.3.09 · MCP discovery and invocation methods (tools/list, tools/call, resources/read) · `IMPLIED` · P2 · max L2

**Learning objectives**
- Read the discovery-then-invoke sequence.

**Concept**

`[FACT · SRC-016]` "Each primitive type has associated methods for discovery (`*/list`), retrieval (`*/get`), and in some cases, execution (`tools/call`). MCP clients will use the `*/list` methods to discover available primitives." The design "allows listings to be dynamic."

| Method | Purpose (SRC-466, SRC-468) |
|---|---|
| `tools/list` | Discover available tools: returns tool definitions with schemas |
| `tools/call` | Execute a specific tool with `name` and `arguments` |
| `resources/list` / `resources/templates/list` | Discover resources and templates |
| `resources/read` | Retrieve a resource's contents by URI |
| `prompts/list` / `prompts/get` | Discover prompts / retrieve one with its arguments |

**Sequence** `[FACT · SRC-468]` Discovery (client → server `tools/list`), tool selection (the model picks a tool), invocation (client → server `tools/call`), and the client passes the result back to the model.

`[FACT · SRC-016]` In a `tools/call` request, `name` "must match exactly the tool name from the discovery response", and `arguments` contain the input parameters "as defined by the tool's `inputSchema`".

**Change notifications** `[FACT · SRC-016]` When a server's tools change, a server that declared `listChanged` can send `notifications/tools/list_changed`; the client "typically reacts by requesting the updated tool list." In revision 2026-07-28, clients opt in to these notifications through `subscriptions/listen` `[VERSIONED as of 2026-12-05]`.

`[ILLUSTRATIVE]` Minimal exchange (envelope fields trimmed):
```
→ {"jsonrpc":"2.0","id":2,"method":"tools/list"}
← {"jsonrpc":"2.0","id":2,"result":{"tools":[{"name":"get_branch_hours","inputSchema":{...}}]}}
→ {"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"get_branch_hours","arguments":{"ifsc":"SBIN0000001"}}}
← {"jsonrpc":"2.0","id":3,"result":{"content":[{"type":"text","text":"Mon–Sat 10:00–16:00"}],"isError":false}}
```
(The IFSC code and hours are invented.)

---

### Lesson 1.10 · S2.C.3.11 · MCP security considerations: authorisation (OAuth), tool poisoning, least-privilege servers · `SUPPORTING` · P3 · max L2

**Learning objectives**
- Name how remote MCP servers authorise requests.
- Explain tool poisoning and why least privilege matters.

**Authorisation** `[FACT · SRC-470]`
- "Authorization is **OPTIONAL** for MCP implementations." When supported, implementations using an HTTP-based transport should follow the MCP authorization specification; implementations using stdio "**SHOULD NOT** follow this specification, and instead retrieve credentials from the environment."
- The mechanism is based on **OAuth 2.1**: a protected MCP server acts as an OAuth resource server, the MCP client acts as an OAuth client, and an authorization server issues access tokens. `[FACT · SRC-023]` OAuth itself (M16 returns to it) lets a client obtain limited access to a resource on behalf of its owner.
- The client sends the token in the `Authorization: Bearer <token>` header on every HTTP request, and "Access tokens **MUST NOT** be included in the URI query string."
- Servers "**MUST** validate that access tokens were issued specifically for them as the intended audience". Invalid or expired tokens get HTTP 401; insufficient scope gets 403.

**Token passthrough is forbidden** `[FACT · SRC-471]` "Token passthrough" is the anti-pattern where an MCP server accepts a token not issued to it and forwards it to a downstream API. Mitigation: "MCP servers **MUST NOT** accept any tokens that were not explicitly issued for the MCP server."

**Least privilege (scope minimisation)** `[FACT · SRC-471]` A stolen token with broad scopes (`files:*`, `db:*`, `admin:*`) enables lateral access. The recommended model is "a progressive, least-privilege scope model": a minimal initial scope for low-risk read operations, and step-up requests when a privileged operation is first attempted. Common mistakes include wildcard scopes such as `*` or `full-access`.

**Local server risk** `[FACT · SRC-471]` A local server runs with the client's privileges, so a malicious startup command can execute arbitrary code. Clients offering one-click setup must show the exact command and get explicit approval, and should run servers sandboxed with minimal default privileges.

**Tool poisoning** `[FACT · SRC-473]` Elastic Security Labs describes tool poisoning as a form of indirect prompt injection in which "malicious instructions are hidden inside a tool’s metadata, parameters, or descriptions". Users usually cannot see this metadata, but the model reads it. A related **rug pull** is when "a tool’s description or behavior is silently altered after user approval." **Name collisions** between servers can trick the model into calling a malicious tool instead of the legitimate one. Recommended defences: use servers from trusted sources, least privilege, sandboxing, human approval for sensitive operations (avoid "always allow"), and logging and reviewing all tool invocations.

`[FACT · SRC-468]` The tools specification adds: clients "MUST consider tool annotations to be untrusted unless they come from trusted servers"; servers must validate inputs, apply access controls, rate-limit and sanitise outputs; clients should confirm sensitive operations, show tool inputs before calling, validate results, set timeouts and log tool usage for audit.

`[EXPLANATION]` These are the agent risks from M11 and M12 in protocol form. Indirect prompt injection and excessive agency are also catalogued in the OWASP list for LLM applications (SRC-040, SRC-041; a Manager-syllabus framework, cited here for background only).

`[ILLUSTRATIVE]` A bank connects an internal assistant only to MCP servers on an approved list, each with a narrow scope (read-only policy server; ticketing server allowed to create but not close tickets). Any write action asks the staff member to confirm and is logged with the staff ID.

---

> **Optional · Beyond syllabus · S2.C.3.10 · MCP client primitives (elicitation; sampling deprecated) and spec-version differences** · P4 · recognition only
>
> This topic is classified ENRICHMENT in the package: beyond the DM syllabus, no DM practice questions, excluded from the readiness score.
>
> `[FACT · SRC-016]` Besides server primitives, MCP defines primitives that *clients* can expose. **Elicitation** "allows servers to request additional information from users", for example to ask for confirmation of an action. `[FACT · SRC-472]` It has a **form mode** (structured data with a JSON Schema) and a **URL mode** (the user is sent to an external URL for sensitive interactions that must not pass through the MCP client). Servers "MUST NOT use form mode elicitation to request sensitive information such as passwords, API keys, access tokens, or payment credentials". The user can accept, decline or cancel.
>
> `[FACT · SRC-467]` `[VERSIONED as of 2026-12-05]` Revision 2026-07-28 deprecated the **Sampling**, **Roots** and **Logging** features (still functional but scheduled for removal; migrations: integrate directly with LLM provider APIs instead of sampling, log to stderr or use OpenTelemetry instead of logging). It also removed the `initialize` handshake and protocol sessions (stateless MCP) and introduced `server/discover` and the multi round-trip request pattern. Older study material that describes sampling as current, or that starts every connection with `initialize`, describes revision 2025-11-25 or earlier.

---

### Unit 1 comparisons

| Pair | Difference |
|---|---|
| Host vs client | Host = the AI application; client = one connection component inside it, one per server (SRC-016) |
| Client vs server | Client consumes context for the host; server provides context and capabilities (SRC-016) |
| Local vs remote server | stdio, usually one client, environment credentials vs Streamable HTTP, many clients, OAuth tokens (SRC-016, SRC-470) |
| Tool vs resource vs prompt | Model-controlled action vs application-controlled read-only data vs user-invoked template (SRC-466) |
| Data layer vs transport layer | Message meaning (JSON-RPC, primitives) vs how messages travel (stdio, HTTP) (SRC-016) |
| Protocol error vs tool execution error | JSON-RPC `error` (unknown tool, malformed request) vs result with `isError: true` the model can fix (SRC-468) |
| MCP vs tool calling (M11) | Tool calling = how the model asks for a call; MCP = a standard way for the application to find and reach tools and data |

### Unit 1 misconceptions checklist

- [ ] "The MCP client is the user's browser." (It is a component inside the host.)
- [ ] "One host uses one client for all servers." (One client per server.)
- [ ] "MCP servers must run in the cloud." (They can be local or remote.)
- [ ] "Resources are invoked by the model like tools." (Resources are application-controlled context.)
- [ ] "MCP chooses which tool to call." (The model proposes; the host executes and governs.)
- [ ] "MCP uses a new binary wire format." (It uses JSON-RPC 2.0 over stdio or Streamable HTTP.)
- [ ] "Put the access token in the URL for simplicity." (Forbidden; use the Authorization header.)
- [ ] "A tool description is harmless text." (It can carry hidden instructions: tool poisoning.)

### Banking applications `[ILLUSTRATIVE]`

- **Staff knowledge assistant:** a remote, read-only MCP server exposes circulars and product manuals as resources; the assistant uses RAG over them (Unit 2, Lesson 2.3).
- **Service desk:** a ticketing MCP server exposes `create_ticket` as a tool with a confirmation prompt; closing tickets is not exposed.
- **Developer productivity:** local MCP servers (git, file system) on developer laptops, sandboxed, with no production credentials.
- **Governance:** an approved-server list, narrow OAuth scopes per server, and logs of every tool call joined to the staff ID.

### Unit 1 revision summary

- MCP = open standard connecting AI applications to tools and data; N × M custom integrations become N + M.
- Host (AI app) → one client per server → server (local via stdio, or remote via Streamable HTTP).
- Server primitives: tools (model), resources (application), prompts (user).
- Data layer = JSON-RPC 2.0; `tools/list` then `tools/call`; `resources/read`; `prompts/get`.
- Security: OAuth 2.1 for HTTP servers, audience-checked tokens in the header, no token passthrough, least-privilege scopes, human confirmation, beware tool poisoning.

---
## Unit 2. Indicative banking applications of GenAI, RAG and agentic AI (S2.C.4)

**Official bullet (verbatim, SRC-001):** "Indicative banking applications of GenAI, RAG and agentic AI"

### Unit learning objectives

By the end of this unit you can:
- Match a banking need to plain GenAI, RAG or an agentic workflow.
- Design each of the eight indicative applications with the right grounding, human control and logging.
- Spot the design flaw in a proposed banking use case and choose the fix.
- Explain what changes when the assistant must work in Indian languages.

**Recap.** From M09: LLMs can hallucinate, and grounding, citations and "I don't know" reduce (not remove) this. From M10: RAG retrieves approved content and the model answers from it, with citations and freshness controls. From M11: an agent is an LLM using tools in a loop; human-in-the-loop (HITL) puts an approval step before high-impact actions; guardrails filter inputs and outputs. From M12: fairness, privacy, safety and human oversight. From Unit 1: MCP is how the application reaches tools and data, with least privilege.

### A reusable checklist for any banking GenAI use case `[DESIGN]`

This course uses the same six questions for every application in this unit. They are a study aid written for this course, not an RBI or SBI rule.

| # | Question | Typical good answer |
|---|---|---|
| 1 | **Impact:** what decision or action does the output feed, and who is affected? | Low impact (drafting, search) → light review; high impact (credit, KYC, AML, money movement) → a qualified human decides |
| 2 | **Data:** what data goes in, and may it go there? | Minimum data needed; masking; approved deployment location (data-residency rules exist for some data, for example payment data, SRC-120) |
| 3 | **Grounding:** where does the answer come from? | Approved documents or system records via RAG or read-only tools; citations; refuse when not found |
| 4 | **Control:** what can the system do on its own? | Read-only by default; writes go through approval (maker-checker); no direct money movement |
| 5 | **Evaluation:** how do we know it works? | Test set with expected answers, per-category and per-language metrics, human review of samples |
| 6 | **Audit:** can we reconstruct what happened? | Logs of inputs, retrieved sources, tool calls, model version, and who approved |

`[EXPLANATION]` In exam scenarios, the wrong options usually break one of these six: they let the model decide a high-impact outcome alone, send unnecessary personal data, answer without grounding, give an agent write access without approval, skip evaluation, or keep no audit trail.

---

### Lesson 2.1 · S2.C.4.01 · Banking applications of GenAI, RAG and agentic AI - overview; example: conversational banking / customer-service assistant · `EXPLICIT` · P1 · max L5 · banking

**Learning objectives**
- Classify a banking use case as GenAI, RAG or agentic.
- Design a customer-service assistant with safe boundaries.

**Three levels of capability** `[EXPLANATION]`

| Level | What it adds | Banking examples | Main risk to control |
|---|---|---|---|
| GenAI (prompting only) | Generates or transforms text from the prompt | Drafting a reply, summarising a long complaint, rewriting a notice in plain language | Invented facts (hallucination) |
| RAG | Retrieves approved bank content first, answers from it with citations | Staff policy assistant, product FAQ bot | Wrong or outdated document retrieved |
| Agentic | Uses tools in a loop to complete multi-step tasks | Gathering data for an alert, preparing a service request | Unintended actions; excessive permissions |

`[FACT · SRC-085]` Anthropic's engineering guidance separates **workflows** (LLMs and tools orchestrated through predefined code paths) from **agents** (LLMs that dynamically direct their own processes and tool usage), and advises using the simplest solution that works. `[EXPLANATION]` Most banking processes are well defined, so a fixed workflow with an LLM step is often safer and easier to audit than a free-running agent.

**Reference design: customer-service assistant** `[DESIGN]`
1. **Scope:** general questions (products, charges, branch hours) answered by RAG over the bank's published, approved content; account-specific questions only after the customer is authenticated in the app, through read-only tools (balance, last transactions, card status).
2. **No high-impact action by the model:** blocking a card may be offered as a button that the customer confirms; transfers, loan decisions and KYC changes are not done by the assistant.
3. **Handoff:** clear route to a human agent for complaints, disputes, fraud reports, distress or repeated "I don't know".
4. **Disclosure:** tell the customer they are talking to an AI system. `[FACT · SRC-159]` Anthropic's Usage Policy (one provider's policy, not law) requires consumer-facing chatbots and agents to disclose AI interaction `[VERSIONED as of 2026-12-05]`.
5. **Guardrails:** refuse investment or tax advice outside policy; never ask for PIN, OTP or password in chat; mask account numbers in logs (M13 Lesson 5.4).
6. **Evaluation:** a test set of real (anonymised) questions with approved answers; groundedness and correct-refusal rates; monitoring of escalations.

`[FACT · SRC-108]` Techniques such as allowing the model to say "I don't know", restricting it to provided documents, and citing sources reduce hallucinations but do not eliminate them. `[EXPLANATION]` This is why a customer assistant needs both grounding and a human route.

**Worked example (L5)** `[ILLUSTRATIVE]` A proposal says: "Let the chatbot reverse disputed charges automatically when a customer complains, to cut call volume." Evaluate it with the checklist: impact is financial and affects bank and customer (1); the model would act on an unverified claim (3); it gives the agent write access to money movement without approval (4). Better design: the assistant collects the dispute details in a structured form, creates a dispute ticket through a tool, gives the reference number, and a human (or a rules engine with limits) decides the reversal.

---

### Lesson 2.2 · S2.C.4.02 · Banking application - document intelligence (KYC, loan files, trade documents) · `IMPLIED` · P2 · max L5 · banking

**Learning objectives**
- Describe the document-intelligence pipeline.
- Place human verification correctly in KYC and loan processing.

**Pipeline** `[EXPLANATION]`
1. **Capture and classify** the document (for example identity proof, salary slip, bank statement, invoice, bill of lading).
2. **Parse:** extract text and layout; run OCR only where the page is an image. `[FACT · SRC-414]` The Unstructured library's partitioning turns raw documents into elements such as titles, narrative text, list items and tables; for PDFs a high-resolution strategy uses layout analysis, OCR is applied only if text is not already available, and tables keep an HTML version of their structure `[VERSIONED as of 2026-12-05]`.
3. **Extract to a schema:** the LLM fills a fixed JSON structure (name, date of birth, document number, income figures) using structured output (M09 Lesson 2.5).
4. **Validate:** format rules (dates, checksums, totals that add up), cross-document consistency (name on PAN vs application), and comparison with what the customer entered.
5. **Route by confidence:** clean, consistent extractions go to a quick human check; low-confidence or inconsistent fields go to full manual review.
6. **Record:** keep the source image, the extracted values, who verified them and when.

**KYC facts that shape the design**
- `[FACT · SRC-476]` RBI's Master Direction on KYC defines **customer due diligence** as identifying and verifying the customer and the beneficial owner.
- `[FACT · SRC-476]` It describes **Video based Customer Identification Process (V-CIP)** as "an alternate method of customer identification with facial recognition and customer due diligence by an authorised official of the RE" (RE = regulated entity).
- `[FACT · SRC-476]` Customers are categorised as low, medium and high risk, and periodic updation of KYC is required at least once every two years for high-risk, eight years for medium-risk and ten years for low-risk customers `[VERSIONED as of 2026-12-05; Master Direction as updated 14 Aug 2025]`.

`[EXPLANATION]` So GenAI can speed up reading and checking documents, but the identification and verification remain the responsibility of the bank's authorised staff and approved processes. An LLM's extraction is evidence for a human, not the KYC decision itself.

**Worked example (L5)** `[ILLUSTRATIVE]` A loan-processing team wants the LLM to "read the salary slips and approve the income automatically if the figures look right". Fix: the LLM extracts gross and net pay into a schema with page references; deterministic code checks the arithmetic and compares with the bank statement credits; mismatches above a threshold go to the credit officer; the credit officer, not the model, confirms income. The LLM is not asked to do arithmetic it can get wrong (M09 Lesson 3.4).

---

### Lesson 2.3 · S2.C.4.03 · Banking application - RAG over policies, RBI circulars and product manuals for staff · `IMPLIED` · P2 · max L5 · banking

**Learning objectives**
- Design a staff policy assistant that answers from the current, permitted documents.
- Diagnose wrong answers caused by retrieval.

**Reference design** `[DESIGN]`
- **Corpus:** internal policies, product manuals, operational circulars and RBI circulars and master directions, each with metadata: issuer, reference number, date, department, status (current or superseded), and who may see it.
- **Retrieval:** hybrid search, because staff often type exact references. `[FACT · SRC-188]` Embeddings can miss exact matches, while BM25 lexical matching is effective for unique identifiers; results from both can be combined with rank fusion (M10 Lesson 2.5).
- **Access control:** retrieve only what the user may see. `[FACT · SRC-412]` Microsoft's RAG guidance lists document-level security trimming among the capabilities of its retrieval service `[VERSIONED as of 2026-12-05]`.
- **Freshness:** re-index when documents change and remove or flag superseded ones. `[FACT · SRC-413]` Incremental indexing and synchronising against source changes is described as fundamental, and an explicit delete removes the whole document from the index (M10 Lesson 3.5).
- **Answer rules:** answer only from retrieved passages, cite the circular and paragraph, and say "not found in the approved documents" when retrieval fails. `[FACT · SRC-346]` Anthropic's citations feature returns the exact passages that support each claim `[VERSIONED as of 2026-12-05]`; other providers and frameworks offer similar features.

**Diagnosing a wrong answer** `[EXPLANATION]`

| Symptom | Likely cause | Fix |
|---|---|---|
| Quotes a rule that was replaced last month | Superseded document still indexed | Status metadata, filter to current, delete on supersession |
| Misses the circular the user named by number | Pure vector search | Add keyword (BM25) search |
| Answer mixes two products' charges | Chunks lose context | Better chunking, add product name to each chunk |
| Shows a document the user's role should not see | No security trimming | Filter by user permissions at retrieval time |
| Confident answer with no citation | Model ignored instructions or retrieval was empty | Require citations; refuse when nothing relevant is retrieved |

**Worked example (L5)** `[ILLUSTRATIVE]` A branch officer asks, "What is the periodic KYC updation interval for a medium-risk customer?" The assistant answers "every ten years" and cites an internal note from 2023. Diagnosis: the note was outdated or misread; the current Master Direction says at least once every eight years for medium-risk customers (SRC-476). Fixes: index the current Master Direction with its update date, rank primary RBI text above internal notes for regulatory questions, and show the source date in the answer.

---

### Lesson 2.4 · S2.C.4.04 · Banking application - fraud/AML alert triage and investigation summaries with HITL · `IMPLIED` · P2 · max L5 · banking

**Learning objectives**
- Separate detection (models and rules) from triage and summarisation (GenAI).
- Keep the analyst as decision-maker and protect confidentiality.

**What the rules require**
- `[FACT · SRC-476]` Regulated entities must undertake ongoing due diligence so that customers' transactions are consistent with their knowledge of the customer, the business and risk profile, and the source of funds.
- `[FACT · SRC-476]` The Master Direction refers to "Robust software, throwing alerts when the transactions are inconsistent with risk categorization".
- `[FACT · SRC-476]` Regulated entities furnish information, including Suspicious Transaction Reports (STRs), to the Director, Financial Intelligence Unit-India (FIU-IND); the fact of furnishing such information must be kept confidential; and they "shall not put any restriction on operations in the accounts merely on the basis of the STR filed."

**Where GenAI fits** `[DESIGN]`

| Step | Who or what does it |
|---|---|
| Detect unusual activity | Rules and ML models (M07), producing alerts |
| Gather context for an alert | Agentic workflow with **read-only** tools: transaction history, KYC profile, linked accounts, past alerts |
| Summarise | LLM drafts a case summary that cites transaction IDs and dates, and lists which red flags are present and which are not |
| Decide | Human analyst: close as false positive, escalate, or recommend an STR |
| Report | Compliance staff file through the approved FIU-IND process |

**Controls** `[DESIGN]`
- The summary must cite record IDs so the analyst can check every claim (no unsupported statements).
- The model never contacts the customer about an investigation, and customer-facing assistants have no access to alert or STR data (confidentiality).
- No account restriction is triggered by the model's summary alone.
- Measure: analyst time per alert, agreement between summary and analyst findings, missed red flags in sampled reviews.

`[EXPLANATION]` A GenAI summary can make analysts faster, but if it is wrong it can also make them confidently wrong (automation bias, M12 Lesson 2.4). Showing the evidence next to each statement keeps the analyst in control.

**Worked example (L4)** `[ILLUSTRATIVE]` A vendor proposes that its LLM "automatically files STRs for alerts it rates above 0.8 risk, to save analyst time". Problems: the decision to report becomes the model's; there is no human review; errors would go to the regulator. Better: the model ranks and summarises alerts; analysts decide; filing follows the existing compliance process.

---

### Lesson 2.5 · S2.C.4.05 · Banking application - credit underwriting and decision support with human approval · `IMPLIED` · P2 · max L5 · banking

**Learning objectives**
- Place GenAI in the credit process as decision support.
- Explain why reasons, fairness and approval matter.

**Reference design** `[DESIGN]`
- **GenAI does:** extract figures from financial statements and bank statements (Lesson 2.2), summarise the application, draft a credit memo that cites the documents, list policy checks met and not met, and highlight missing documents.
- **Deterministic systems do:** ratio calculations, policy rules, bureau data retrieval and any scorecard. The LLM does not invent or compute the score.
- **Humans do:** the credit officer reviews the memo against the evidence and approves, rejects or refers within delegated powers; higher amounts follow existing sanctioning authority.

**Facts that shape it**
- `[FACT · SRC-477]` RBI's Fair Practices Code for Lenders requires lenders to convey in writing the main reasons for rejecting loan applications, for all categories of loans irrespective of any threshold, including credit card applications. `[EXPLANATION]` A design must therefore produce clear, true, traceable reasons, which an opaque model output alone does not give.
- `[FACT · SRC-159]` Anthropic's Usage Policy treats uses affecting finances as high-risk and requires a qualified human in the loop who remains responsible, plus disclosure that AI was used `[VERSIONED as of 2026-12-05]`. This is one provider's policy, not law, but it reflects a common position.
- `[FACT · SRC-143]` Historical bias arises when historical data reflects inequities that existed in the world. `[EXPLANATION]` Past approval decisions used as examples can carry such bias, so the memo must rest on policy criteria and documented facts, not on protected attributes or proxies for them (M12 Lessons 1.1 and 2.1).

**Worked example (L5)** `[ILLUSTRATIVE]` A pilot lets an LLM read applications and output "Approve" or "Reject" with a one-line reason; officers accept 97% of its outputs without opening the file. What is wrong? The model has become the decision-maker in practice (automation bias); reasons may not match the real basis; no evidence check. Fix: the LLM produces a cited memo but no recommendation field for small-ticket loans, or a recommendation only with mandatory evidence review; sample audits compare memos with files; rejection letters use reasons taken from the policy checks.

---

### Lesson 2.6 · S2.C.4.06 · Banking application - complaint/grievance classification and routing · `IMPLIED` · P2 · max L5 · banking

**Learning objectives**
- Design LLM-based complaint classification with structured output and review.
- Explain why turnaround time matters.

**Reference design** `[DESIGN]`
1. **Input:** complaints from email, app, branch forms and call transcripts (after speech-to-text; see Lesson 2.8 for language).
2. **Classify** with zero-shot or few-shot prompting (M09 Lessons 2.3 and 2.4) into the bank's complaint categories (for example ATM/debit card, UPI, loans, charges, staff behaviour, fraud), and **extract** fields (account reference, amount, transaction date, channel) into a fixed JSON schema.
3. **Prioritise:** flag possible fraud, vulnerable customers and repeat complaints for faster handling.
4. **Route** to the owning team, with a draft acknowledgement for a human to send.
5. **Review:** low-confidence labels, sensitive categories and any automated closure go to a person.
6. **Evaluate:** per-category precision and recall on a labelled sample; watch recall for the fraud category, because a missed fraud complaint is costlier than a mislabelled charge query.

**Why speed matters** `[FACT · SRC-475]` Under the Reserve Bank - Integrated Ombudsman Scheme, 2026 (FAQ updated 1 July 2026), a customer must first complain to the regulated entity and may approach the RBI Ombudsman if there is no reply within 30 days (or a longer period set by RBI, NPCI or card-network guidelines, if higher) or if dissatisfied with the reply; complaints are filed online at the CMS portal (cms.rbi.org.in). The 2021 scheme continues to govern complaints received before 1 July 2026 `[VERSIONED as of 2026-12-05]`. `[EXPLANATION]` Correct routing on day one and tracking the reply deadline are therefore real business needs, not just efficiency.

**Worked example (L4)** `[ILLUSTRATIVE]` After deployment, complaints written in Hindi are often classed as "Other" and wait in a general queue. Diagnosis: the classifier was tested mostly on English examples. Fixes: add Hindi and code-mixed examples to the prompt and test set, measure accuracy per language, and route "Other" to a human for re-labelling until per-language accuracy meets the target.

---

### Lesson 2.7 · S2.C.4.07 · Banking application - agentic AI workflow automation (multi-step tasks using tools, with approvals) and internal IT/code assistants · `IMPLIED` · P2 · max L5 · banking

**Learning objectives**
- Design an approval-gated agentic workflow.
- State the safeguards for internal IT and code assistants.

**Approval-gated workflow** `[DESIGN]`

`[ILLUSTRATIVE]` Task: "Prepare the monthly report of dormant accounts for the branch and raise reactivation-reminder letters."
1. Agent reads the dormant-account list through a read-only tool.
2. Agent drafts letters from an approved template (prompt template, Unit 1 Lesson 1.7).
3. **Checkpoint:** the branch officer reviews the list and letters (maker); a second officer approves the dispatch (checker).
4. Only after approval does the dispatch tool run; every step is logged.

`[FACT · SRC-142]` RBI's master circular on customer service (for urban co-operative banks) describes a maker-checker process for branch-requested transactions, in which one employee inputs and another checks; `[FACT · SRC-343]` vendor banking software describes maker-checker as dual control in which every operation is authorised by another user. `[EXPLANATION]` The same control fits agentic AI: the agent can be the "maker", never the final "checker".

**Agent safeguards (from M11 and Unit 1)** `[EXPLANATION]` least-privilege tools (read by default, narrow write tools), human approval before side effects, maximum-step and time limits, stop and escalate on errors or uncertainty, input and output guardrails, and complete logs. `[FACT · SRC-468]` For MCP tools, there should always be a human in the loop with the ability to deny tool invocations.

**Internal IT and code assistants** `[DESIGN]`
- **Uses:** explaining legacy code, drafting unit tests, writing scripts, summarising incident logs, answering questions from IT runbooks (RAG).
- **Safeguards:** generated code goes through normal code review and tests (M20 covers software testing later); no secrets, customer data or production credentials in prompts; assistants and their MCP servers run with developer-level, non-production access; dependency suggestions are checked before use; changes to production follow change management.

**Worked example (L5)** `[ILLUSTRATIVE]` An "IT operations agent" is given an admin token so it can restart any server when monitoring alerts fire. One night it restarts the core banking database during end-of-day batch processing. What went wrong and what is the fix? Over-broad privilege and no approval for a high-impact action. Fix: narrow tools (restart only listed stateless services), a change window check, human approval for anything on critical systems, and a step limit.

---

### Lesson 2.8 · S2.C.4.08 · Multilingual/Indic-language support considerations · `IMPLIED` · P2 · max L2 · banking

**Learning objectives**
- List the main design considerations for Indian-language assistants.

**Context**
- `[FACT · SRC-478]` A Government of India (PIB) backgrounder of 9 February 2026 cites Census 2011 for "22 Scheduled languages and 99 Non-Scheduled languages". It describes **BHASHINI**, launched in 2022 under the National Language Translation Mission, as supporting voice in 22 languages and text in 36 languages, with services including translation, speech-to-text, text-to-speech, transliteration and document understanding `[VERSIONED as of 2026-12-05]`.
- `[FACT · SRC-479]` Anthropic's multilingual documentation reports zero-shot Global-MMLU scores as a percentage of the same model's English score; for Claude Sonnet 5.5, Hindi is 98.5% and Bengali 97.2% `[VERSIONED as of 2026-12-05]`. It advises using the table to compare languages within a model, not to rank models. Other providers publish their own figures.

**Design considerations** `[EXPLANATION]` unless marked
1. **State the output language explicitly.** `[FACT · SRC-479]` Anthropic recommends stating the target language explicitly, most reliably in the system prompt, rather than relying on the model to infer it.
2. **Native script vs transliteration.** `[FACT · SRC-479]` The same documentation advises submitting text in its native script rather than transliteration for best results. Customers, however, often type Hindi in Latin letters or mix Hindi and English, so test with real code-mixed messages.
3. **Evaluate per language.** Accuracy, refusal and escalation rates can differ by language; a single overall score can hide a weak language.
4. **Retrieval across languages.** If policies are in English and questions in Tamil, use a multilingual embedding model or translate the query before retrieval, and test both (M10).
5. **Cost and length.** `[FACT · SRC-058]` Tokenisers split text into subword units; `[EXPLANATION]` the same message can need different numbers of tokens in different languages and scripts, so measure token counts for each language before estimating cost and context use.
6. **Speech.** Voice channels need speech-to-text and text-to-speech for the language, including accents and noise.
7. **Regulatory text.** Translations of legal notices, terms and rejection reasons should be reviewed by qualified people before use; the model's translation is a draft.
8. **Cultural context.** `[FACT · SRC-479]` Effective communication often requires cultural and regional awareness beyond pure translation.

`[ILLUSTRATIVE]` A customer writes "mera card block karo urgent" (Hindi in Latin script). The assistant should recognise the intent (block card), confirm in the customer's preferred language and script, and use the same secure card-block flow as for English.

---

### Unit 2 comparisons

| Application | GenAI / RAG / agentic role | Human decides | Key control |
|---|---|---|---|
| Customer-service assistant | RAG for FAQs; read-only tools after login | Disputes, complaints, exceptions | Handoff, disclosure, no PIN/OTP |
| Document intelligence | OCR + schema extraction + validation | KYC verification, income acceptance | Confidence routing, keep source image |
| Staff policy RAG | Retrieval with citations | Interpretation in edge cases | Freshness, security trimming, hybrid search |
| Fraud/AML triage | Gather context and summarise | Close, escalate, report | Cited evidence, confidentiality |
| Credit decision support | Extract and draft memo | Approve or reject | Written reasons, bias checks |
| Complaint routing | Classify and extract | Low-confidence and sensitive cases | Per-category recall, deadlines |
| Agentic automation | Multi-step tool use | Each side-effecting step | Maker-checker, least privilege, step limits |
| Indic-language support | Language handling across all above | Review of regulatory translations | Per-language evaluation |

### Unit 2 misconceptions checklist

- [ ] "If the model is accurate, let it decide credit or KYC." (Qualified humans decide high-impact outcomes; reasons must be traceable.)
- [ ] "RAG guarantees correct answers." (It depends on retrieving the right, current, permitted document.)
- [ ] "An agent with admin rights is more useful, so it is better." (Least privilege and approvals.)
- [ ] "GenAI detects fraud." (Detection is mainly rules and ML; GenAI helps triage and summarise.)
- [ ] "Translation solves multilingual support." (Script, code-mixing, speech, evaluation per language and review of legal text also matter.)
- [ ] "Disclosing AI use is optional politeness." (Many providers' policies require it for consumer-facing bots, for example SRC-159.)

### Banking applications summary `[ILLUSTRATIVE]`

A realistic first deployment for a bank is low-impact and internal (staff policy RAG, complaint routing with human review, code assistants), then customer-facing assistants with tight scope, and only later agentic workflows with approvals. High-impact decisions (credit, KYC, AML reporting) keep GenAI in a supporting role.

### Unit 2 revision summary

- Match the need: prompting (draft, summarise), RAG (answer from approved content), agentic (multi-step with tools).
- Six checks: impact, data, grounding, control, evaluation, audit.
- KYC: CDD and V-CIP by authorised officials; risk categories; updation every 2 / 8 / 10 years (SRC-476).
- AML: alerts from software; STRs to FIU-IND, confidential; no restriction merely because of an STR (SRC-476).
- Credit: written main reasons for rejection (SRC-477); human approval; no protected attributes.
- Complaints: classify, extract, route; ombudsman after 30 days without reply (SRC-475).
- Agents: maker-checker, least privilege, step limits, logs.
- Indic: explicit output language, native script, code-mixing, per-language evaluation, reviewed translations.

---

## Module M14 final revision sheet (one page)

| Topic | Remember |
|---|---|
| MCP purpose | Open standard; N × M integrations → N + M; does not decide how the LLM uses context |
| Participants | Host (AI app) creates one client per server; server = program providing context, local or remote |
| Primitives | Tools (model-controlled actions), resources (application-controlled read-only data, URIs), prompts (user-invoked templates) |
| Wire | JSON-RPC 2.0 data layer; stdio (local subprocess) or Streamable HTTP (remote, POST + optional SSE) |
| Methods | `tools/list`, `tools/call`, `resources/list`, `resources/read`, `prompts/list`, `prompts/get`; `notifications/tools/list_changed` |
| Errors | JSON-RPC error for protocol problems; `isError: true` for tool execution problems |
| Security | OAuth 2.1 for HTTP; token in Authorization header, audience-checked; no token passthrough; least-privilege scopes; human confirmation; tool poisoning and rug pulls |
| Version | Revision 2026-07-28: stateless, no `initialize`, `server/discover`; sampling, roots, logging deprecated (optional box) |
| Banking checklist | Impact, data, grounding, control, evaluation, audit |
| Applications | Assistant, documents/KYC, policy RAG, AML triage, credit support, complaints, agentic automation, Indic languages |

---

## Sources cited in this module

All IDs resolve in the source register (`academic-handoff/source_register.csv`). Existing sources reused: SRC-001, SRC-016, SRC-023, SRC-040, SRC-041, SRC-058, SRC-085, SRC-108, SRC-120, SRC-142, SRC-143, SRC-159, SRC-188, SRC-343, SRC-346, SRC-412, SRC-413, SRC-414. New sources added for this module: SRC-466 to SRC-479 (see `m14_content_manifest.json` → `sources` for what each supports and how it was accessed).

*End of module M14 notes.*
