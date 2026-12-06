# Module M14: answer key and explanations

**Status:** Reviewed 2026-12-05 (Claude (delegated review for Virendra)): 52 items APPROVED, 0 RETIRED (none), 0 kept DRAFT_FOR_REVIEW. All items stay inactive (active=false). Do not open this file until you have answered the whole set.

**Version:** m14 v1 (5 Dec 2026).

**How to read it.** Each entry gives the keyed answer for the 5-option form and for the 4-option form (`options_4` in the question file), the explanation with source IDs, why each wrong option is wrong, and the lesson to revisit. Source IDs resolve in the source register.

**After checking:** tag each miss with one error tag (CONCEPT_GAP, CONFUSION_BETWEEN_SIMILAR_TERMS, MISREAD_QUESTION, CALCULATION_SLIP, TIME_PRESSURE_GUESS, OVERTHINKING_CHANGED_CORRECT, OUT_OF_SYLLABUS_UNKNOWN) and re-read the named lesson before re-trying.

## PS-M14-U1: Unit 1: Model Context Protocol overview: hosts, clients, servers, tools and resources

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-10257 | S2.C.3.01 | A | C | D1 / L1 |
| 2 | IT-10258 | S2.C.3.02 | E | A | D1 / L1 |
| 3 | IT-10259 | S2.C.3.03 | E | B | D1 / L1 |
| 4 | IT-10260 | S2.C.3.04 | B | B | D1 / L1 |
| 5 | IT-10261 | S2.C.3.05 | A | A | D1 / L1 |
| 6 | IT-10262 | S2.C.3.06 | D | C | D1 / L1 |
| 7 | IT-10263 | S2.C.3.07 | B | A | D1 / L1 |
| 8 | IT-10264 | S2.C.3.08 | C | B | D1 / L1 |
| 9 | IT-10265 | S2.C.3.09 | B | C | D1 / L1 |
| 10 | IT-10266 | S2.C.3.11 | B | B | D1 / L1 |
| 11 | IT-10267 | S2.C.3.01 | E | D | D2 / L2 |
| 12 | IT-10268 | S2.C.3.02 | A | C | D2 / L2 |
| 13 | IT-10269 | S2.C.3.04 | B | D | D2 / L2 |
| 14 | IT-10270 | S2.C.3.05 | D | D | D2 / L2 |
| 15 | IT-10271 | S2.C.3.06 | D | C | D2 / L2 |
| 16 | IT-10272 | S2.C.3.08 | C | B | D2 / L2 |
| 17 | IT-10273 | S2.C.3.08 | D | B | D2 / L2 |
| 18 | IT-10274 | S2.C.3.11 | D | A | D2 / L2 |
| 19 | IT-10275 | S2.C.3.03 | B | D | D2 / L2 |
| 20 | IT-10276 | S2.C.3.04 | B | A | D2 / L2 |
| 21 | IT-10277 | S2.C.3.07 | E | A | D2 / L2 |
| 22 | IT-10278 | S2.C.3.09 | C | D | D2 / L2 |
| 23 | IT-10279 | S2.C.3.01 | A | B | D2 / L3 |
| 24 | IT-10280 | S2.C.3.06 | A | B | D3 / L2 |
| 25 | IT-10281 | S2.C.3.11 | A | A | D3 / L2 |
| 26 | IT-10282 | S2.C.3.05 | A | A | D3 / L3 |
| 27 | IT-10283 | S2.C.3.05 | C | D | D3 / L3 |

### 1. IT-10257 · S2.C.3.01 · conceptual · D1 / L1 · FOUNDATION

**Question.** What is the Model Context Protocol (MCP)?

- A. An open standard that connects AI applications to tools and data
- B. A vector database format used to store embeddings for retrieval
- C. A prompting technique that adds worked examples before each question
- D. A large language model trained specifically to call banking APIs safely
- E. A licence that lets companies fine-tune open-weight models for free

**Answer: A** (4-option form: C). An open standard that connects AI applications to tools and data

**Explanation.** MCP is an open standard, open-sourced by Anthropic in 2024, for connecting AI applications to the systems where data and tools live (SRC-474, SRC-016).

**Why the other options are wrong:**
- B: That describes a vector store (M05, M10).
- C: That is few-shot prompting (M09).
- D: MCP is a protocol, not a model.
- E: MCP is not a model licence.

**Sources:** SRC-474, SRC-016. **Revisit:** m14_learning_notes.md Lesson 1.1.

### 2. IT-10258 · S2.C.3.02 · conceptual · D1 / L1 · FOUNDATION

**Question.** In MCP, what is the host?

- A. The authorization server that issues access tokens to MCP clients
- B. The machine in a data centre on which a remote MCP server is deployed
- C. The language model that generates answers inside an AI application
- D. The database that stores the resources an MCP server exposes
- E. The AI application that coordinates and manages one or more clients

**Answer: E** (4-option form: A). The AI application that coordinates and manages one or more clients

**Explanation.** The MCP host is "the AI application that coordinates and manages one or multiple MCP clients", for example Claude Desktop or VS Code (SRC-016).

**Why the other options are wrong:**
- A: That is the OAuth authorization server (Lesson 1.10).
- B: In MCP terms "host" means the AI application, not a server machine.
- C: The model is used by the host; it is not the host.
- D: A database is a backend behind a server.

**Sources:** SRC-016. **Revisit:** m14_learning_notes.md Lesson 1.2.

### 3. IT-10259 · S2.C.3.03 · conceptual · D1 / L1 · FOUNDATION

**Question.** In MCP terminology, what is an MCP client?

- A. A program that offers tools, resources and prompts to AI applications
- B. Any web browser that opens a page built with MCP technology
- C. The customer who uses the bank's chatbot on a mobile phone
- D. A model that has been fine-tuned to understand MCP messages
- E. A component in the host that keeps a connection to one MCP server

**Answer: E** (4-option form: B). A component in the host that keeps a connection to one MCP server

**Explanation.** An MCP client is a component that maintains a connection to an MCP server and obtains context for the host (SRC-016).

**Why the other options are wrong:**
- A: That describes an MCP server.
- B: MCP clients are not browsers.
- C: In MCP the client is software inside the host, not a person.
- D: A client is a protocol component, not a model.

**Sources:** SRC-016. **Revisit:** m14_learning_notes.md Lesson 1.3.

### 4. IT-10260 · S2.C.3.04 · conceptual · D1 / L1 · FOUNDATION

**Question.** What is an MCP server?

- A. The AI application in which users chat with the language model
- B. A program that provides context and capabilities to MCP clients
- C. A component inside the host that manages one connection
- D. A dedicated GPU cluster that runs the language model itself
- E. A physical machine that must always be located in a cloud data centre

**Answer: B** (4-option form: B). A program that provides context and capabilities to MCP clients

**Explanation.** An MCP server is "a program that provides context to MCP clients", regardless of where it runs (SRC-016).

**Why the other options are wrong:**
- A: That is the host.
- C: That is an MCP client.
- D: MCP servers expose tools and data; they do not run the model.
- E: It is a program and can run locally or remotely.

**Sources:** SRC-016. **Revisit:** m14_learning_notes.md Lesson 1.4.

### 5. IT-10261 · S2.C.3.05 · conceptual · D1 / L1 · FOUNDATION

**Question.** In MCP, what is a tool?

- A. An executable function that the application can invoke to act
- B. A security token that proves which user is calling the server
- C. A transport that carries JSON-RPC messages between processes
- D. A reusable prompt template that the user picks from a menu
- E. A read-only document that the application adds to the model's context

**Answer: A** (4-option form: A). An executable function that the application can invoke to act

**Explanation.** Tools are executable functions that AI applications can invoke to perform actions such as file operations, API calls or database queries (SRC-016).

**Why the other options are wrong:**
- B: That is an access token.
- C: That is a transport such as stdio.
- D: That is a prompt.
- E: That is a resource.

**Sources:** SRC-016. **Revisit:** m14_learning_notes.md Lesson 1.5.

### 6. IT-10262 · S2.C.3.06 · conceptual · D1 / L1 · FOUNDATION

**Question.** In MCP, which primitive provides read-only context data such as file contents or database records?

- A. Transports
- B. Prompts
- C. Notifications
- D. Resources
- E. Tools

**Answer: D** (4-option form: C). Resources

**Explanation.** Resources are data sources that provide contextual information (file contents, database records, API responses) (SRC-016).

**Why the other options are wrong:**
- A: Transports carry messages.
- B: Prompts are templates.
- C: Notifications report changes.
- E: Tools perform actions.

**Sources:** SRC-016. **Revisit:** m14_learning_notes.md Lesson 1.6.

### 7. IT-10263 · S2.C.3.07 · conceptual · D1 / L1 · FOUNDATION

**Question.** In MCP, what are prompts?

- A. Functions that the model calls automatically to change data in other systems
- B. Reusable, user-invoked templates that structure interactions with the model
- C. Read-only files that the application attaches to the context in the background
- D. Messages the server sends to say that its list of tools has changed
- E. Error messages returned when a tool receives an invalid argument

**Answer: B** (4-option form: A). Reusable, user-invoked templates that structure interactions with the model

**Explanation.** Prompts are reusable templates (for example system prompts or few-shot examples) and are user-controlled, requiring explicit invocation (SRC-016, SRC-466).

**Why the other options are wrong:**
- A: That describes tools.
- C: That describes resources.
- D: That is a list-changed notification.
- E: That is a tool execution error.

**Sources:** SRC-016, SRC-466. **Revisit:** m14_learning_notes.md Lesson 1.7.

### 8. IT-10264 · S2.C.3.08 · conceptual · D1 / L1 · FOUNDATION

**Question.** Which message format does the MCP data layer use?

- A. Plain CSV text lines
- B. SOAP envelopes in XML
- C. JSON-RPC 2.0 messages
- D. Protocol Buffers over gRPC
- E. Binary pickle objects

**Answer: C** (4-option form: B). JSON-RPC 2.0 messages

**Explanation.** The data layer implements a JSON-RPC 2.0 based exchange protocol (SRC-016).

**Why the other options are wrong:**
- A: Messages are JSON, not CSV.
- B: MCP does not use SOAP.
- D: MCP does not use Protocol Buffers.
- E: Pickle is Python-specific and unsafe on untrusted data (M13).

**Sources:** SRC-016. **Revisit:** m14_learning_notes.md Lesson 1.8.

### 9. IT-10265 · S2.C.3.09 · conceptual · D1 / L1 · FOUNDATION

**Question.** Which MCP method does a client use to discover the tools a server offers?

- A. tools/call
- B. tools/list
- C. prompts/get
- D. tools/run
- E. resources/read

**Answer: B** (4-option form: C). tools/list

**Explanation.** Clients use tools/list to discover available tools, then tools/call to execute one (SRC-468).

**Why the other options are wrong:**
- A: tools/call executes a tool.
- C: prompts/get retrieves a prompt.
- D: There is no tools/run method; execution uses tools/call.
- E: resources/read fetches resource contents.

**Sources:** SRC-468. **Revisit:** m14_learning_notes.md Lesson 1.9.

### 10. IT-10266 · S2.C.3.11 · conceptual · D1 / L1 · FOUNDATION

**Question.** Under the MCP authorization specification, how should a client send its access token to a remote MCP server?

- A. In the stdout stream of the server's subprocess
- B. In the Authorization: Bearer header on each request
- C. As a query parameter in the server URL for each call
- D. Once at the start, after which no token is needed
- E. Inside the tool description returned by tools/list

**Answer: B** (4-option form: B). In the Authorization: Bearer header on each request

**Explanation.** Clients must use the Authorization request header (Bearer) on every HTTP request, and access tokens must not be included in the URI query string (SRC-470).

**Why the other options are wrong:**
- A: stdout is for MCP messages of local servers.
- C: Tokens must not be in the query string.
- D: Authorization must be included in every HTTP request.
- E: Tool descriptions are server metadata, not credentials.

**Sources:** SRC-470. **Revisit:** m14_learning_notes.md Lesson 1.10.

### 11. IT-10267 · S2.C.3.01 · conceptual · D2 / L2 · STANDARD

**Question.** Which statement about the scope of MCP is correct?

- A. It replaces HTTP, so MCP servers cannot wrap existing REST APIs
- B. It removes the need for access control because servers are trusted
- C. It decides which tool the model should call for each user request
- D. It guarantees that tool results are correct and free of errors
- E. It standardises context exchange but not how an app uses its LLM

**Answer: E** (4-option form: D). It standardises context exchange but not how an app uses its LLM

**Explanation.** The MCP documentation says it "focuses solely on the protocol for context exchange—it does not dictate how AI applications use LLMs or manage the provided context" (SRC-016).

**Why the other options are wrong:**
- A: MCP runs over transports including HTTP, and servers often wrap REST APIs.
- B: Authorisation and least privilege are still needed (Lesson 1.10).
- C: The model proposes calls and the host governs them; MCP only carries them.
- D: A protocol cannot guarantee correct results.

**Sources:** SRC-016. **Revisit:** m14_learning_notes.md Lesson 1.1.

### 12. IT-10268 · S2.C.3.02 · conceptual · D2 / L2 · STANDARD

**Question.** A staff assistant is connected to three MCP servers. The model asks to use a tool offered by one of them. Which component routes and executes that call?

- A. The host application, which sends it to the right server and returns the result
- B. The end user, who must copy the request into the server by hand each time
- C. The MCP server, which watches the conversation and runs tools when it likes
- D. The authorization server, which executes tools after it validates the token
- E. The language model, which connects directly to the server and runs the tool by itself

**Answer: A** (4-option form: C). The host application, which sends it to the right server and returns the result

**Explanation.** The AI application (host) intercepts the tool call, routes it to the appropriate MCP server through that server's client, and returns the result to the model (SRC-016).

**Why the other options are wrong:**
- B: Calls are routed automatically, often with a confirmation step.
- C: Servers respond to client requests; they do not read the conversation.
- D: The authorization server issues tokens; it does not run tools.
- E: The model only proposes calls; it does not open connections.

**Sources:** SRC-016. **Revisit:** m14_learning_notes.md Lesson 1.2.

### 13. IT-10269 · S2.C.3.04 · conceptual · D2 / L2 · STANDARD

**Question.** Which statement correctly contrasts local and remote MCP servers?

- A. Remote servers run inside the language model, so they never need a network
- B. Local servers usually use stdio and serve one client; remote ones use Streamable HTTP for many
- C. Local servers need OAuth tokens on every call, while remote servers need none
- D. Only remote servers can expose tools; local servers can expose only prompts
- E. Local servers must use Streamable HTTP, while remote servers must always use the stdio transport

**Answer: B** (4-option form: D). Local servers usually use stdio and serve one client; remote ones use Streamable HTTP for many

**Explanation.** The documentation says local servers using stdio typically serve a single client, while remote servers using Streamable HTTP typically serve many clients (SRC-016).

**Why the other options are wrong:**
- A: Remote servers are reached over the network.
- C: stdio servers take credentials from the environment; HTTP servers use OAuth (SRC-470).
- D: Both can expose any primitive.
- E: It is the other way round.

**Sources:** SRC-016, SRC-470. **Revisit:** m14_learning_notes.md Lesson 1.4.

### 14. IT-10270 · S2.C.3.05 · conceptual · D2 / L2 · STANDARD

**Question.** Which part of an MCP tool definition tells the client what arguments the tool accepts?

- A. The title, a short name shown in the user interface
- B. The content array returned after a tool runs
- C. The isError flag that marks a failed tool execution
- D. The inputSchema, a JSON Schema for the parameters
- E. The resource URI that identifies the tool's server

**Answer: D** (4-option form: D). The inputSchema, a JSON Schema for the parameters

**Explanation.** A tool definition includes an inputSchema, a JSON Schema defining the expected parameters (SRC-468).

**Why the other options are wrong:**
- A: The title is for display.
- B: content is part of the result, not the definition.
- C: isError is part of a result.
- E: URIs identify resources, not tool arguments.

**Sources:** SRC-468. **Revisit:** m14_learning_notes.md Lesson 1.5.

### 15. IT-10271 · S2.C.3.06 · conceptual · D2 / L2 · STANDARD

**Question.** Who controls the use of MCP resources, and how is each resource identified?

- A. The model controls them; each one has a unique tool name
- B. The user controls them; each one has a slash-command name
- C. The server controls them; each one has a session identifier
- D. The application controls them; each one has a unique URI
- E. The transport controls them; each one has a port number

**Answer: D** (4-option form: C). The application controls them; each one has a unique URI

**Explanation.** Resources are application-controlled; each has a unique URI (for example file:///path/to/document.md) and a MIME type (SRC-466).

**Why the other options are wrong:**
- A: That describes tools.
- B: That describes prompts.
- C: Resources are identified by URI, not sessions.
- E: Transports do not control primitives.

**Sources:** SRC-466. **Revisit:** m14_learning_notes.md Lesson 1.6.

### 16. IT-10272 · S2.C.3.08 · conceptual · D2 / L2 · STANDARD

**Question.** Which description of the stdio transport is correct?

- A. The server listens on a public port and clients send HTTP POST requests to it from anywhere
- B. Messages are sent as binary frames over WebSockets between two cloud regions
- C. The client starts the server as a subprocess and exchanges JSON-RPC over stdin and stdout
- D. The server writes its debug logs to stdout so that the client can display them
- E. Each message may span several lines, as long as it ends with a blank line

**Answer: C** (4-option form: B). The client starts the server as a subprocess and exchanges JSON-RPC over stdin and stdout

**Explanation.** In stdio, the client launches the server as a subprocess; messages are newline-delimited JSON-RPC on stdin and stdout; logs may go to stderr, and nothing but MCP messages may go to stdout (SRC-469).

**Why the other options are wrong:**
- A: That describes Streamable HTTP.
- B: stdio does not use WebSockets.
- D: stdout is reserved for MCP messages; logs go to stderr.
- E: Messages must not contain embedded newlines.

**Sources:** SRC-469. **Revisit:** m14_learning_notes.md Lesson 1.8.

### 17. IT-10273 · S2.C.3.08 · conceptual · D2 / L2 · STANDARD

**Question.** How does the Streamable HTTP transport carry messages?

- A. FTP uploads of JSON files that the server processes in nightly batches
- B. Direct database writes that the server reads using triggers
- C. Through the standard input and output streams of a subprocess on the same computer only
- D. HTTP POST from client to server, with optional Server-Sent Events for streaming
- E. Email messages that the server polls from a shared mailbox each minute

**Answer: D** (4-option form: B). HTTP POST from client to server, with optional Server-Sent Events for streaming

**Explanation.** Streamable HTTP uses HTTP POST for client-to-server messages with optional SSE for streaming, enabling remote servers (SRC-016).

**Why the other options are wrong:**
- A: MCP is not file transfer.
- B: MCP does not use database triggers.
- C: That is stdio.
- E: MCP does not use email.

**Sources:** SRC-016. **Revisit:** m14_learning_notes.md Lesson 1.8.

### 18. IT-10274 · S2.C.3.11 · conceptual · D2 / L2 · STANDARD

**Question.** What is "tool poisoning" in the context of MCP?

- A. Sending so many tool calls to a server that it slows down for every other client
- B. Training a model on incorrect data so that it forgets how to call any tools
- C. Calling a tool with arguments that do not match its JSON Schema
- D. Hidden malicious instructions in a tool's description that the model reads
- E. Deleting a tool from a server so that clients receive an unknown-tool error

**Answer: D** (4-option form: A). Hidden malicious instructions in a tool's description that the model reads

**Explanation.** Tool poisoning is a form of indirect prompt injection in which malicious instructions are hidden in a tool's metadata, parameters or descriptions, which users usually cannot see but the model reads (SRC-473).

**Why the other options are wrong:**
- A: That is overload or denial of service.
- B: That is data poisoning of a model.
- C: That is an invalid call, reported as an error.
- E: That is an ordinary protocol error.

**Sources:** SRC-473. **Revisit:** m14_learning_notes.md Lesson 1.10.

### 19. IT-10275 · S2.C.3.03 · application · D2 / L2 · STANDARD

**Question.** A bank's staff assistant is connected to two local MCP servers and three remote MCP servers. Which statement about its MCP clients is correct?

- A. It has one client that is shared by all five of its server connections
- B. It has five clients, each keeping a dedicated link to one server
- C. It has two clients: one for local servers and one for remote servers
- D. It has no clients, because the model connects to the servers directly
- E. It has ten clients, because each connection needs a client at both ends

**Answer: B** (4-option form: D). It has five clients, each keeping a dedicated link to one server

**Explanation.** The host creates one MCP client for each MCP server, and each client keeps a dedicated connection; local or remote makes no difference (SRC-016).

**Why the other options are wrong:**
- A: The documentation describes one client per server, not a shared client.
- C: Local or remote does not change the one-per-server rule.
- D: The host, through its clients, makes the connections.
- E: The server is the other end; it is not a second client.

**Sources:** SRC-016. **Revisit:** m14_learning_notes.md Lesson 1.3.

### 20. IT-10276 · S2.C.3.04 · application · D2 / L2 · STANDARD

**Question.** The IT team wants one central MCP server that gives thousands of staff assistants read access to the policy library. Which deployment fits best?

- A. No server, because the model can read the library from its training
- B. A remote server reached over Streamable HTTP, with access tokens per user
- C. A local stdio server started on each staff laptop by copying the whole library
- D. A local stdio server on the IT team's laptop that all staff connect to
- E. A remote server reached over stdio, because stdio is the faster option

**Answer: B** (4-option form: A). A remote server reached over Streamable HTTP, with access tokens per user

**Explanation.** One server shared by many clients is a remote server using Streamable HTTP; HTTP servers use OAuth access tokens (SRC-016, SRC-470).

**Why the other options are wrong:**
- A: Policies are not reliably in training data and change often (M10).
- C: Copying the library to every laptop defeats central control and freshness.
- D: A stdio server is a subprocess of one client, not shared over the network.
- E: stdio connects local processes on one machine.

**Sources:** SRC-016, SRC-470. **Revisit:** m14_learning_notes.md Lesson 1.4.

### 21. IT-10277 · S2.C.3.07 · application · D2 / L2 · STANDARD

**Question.** Branch staff want a "/summarise-circular" menu command that takes a circular number and always produces a summary in the bank's fixed format. Which MCP primitive should the server offer for this command?

- A. A transport that formats messages as summaries
- B. A tool that the model calls when it guesses intent
- C. A resource that holds a copy of every past summary
- D. A notification that fires when a circular is read
- E. A prompt with an argument for the circular number

**Answer: E** (4-option form: A). A prompt with an argument for the circular number

**Explanation.** A user-invoked, parameterised template is an MCP prompt; applications often show prompts as slash commands (SRC-466).

**Why the other options are wrong:**
- A: Transports carry messages; they do not shape content.
- B: Tools are model-controlled; the requirement is a user-invoked command.
- C: Stored past summaries do not create new ones in the fixed format.
- D: Notifications report changes.

**Sources:** SRC-466. **Revisit:** m14_learning_notes.md Lesson 1.7.

### 22. IT-10278 · S2.C.3.09 · application · D2 / L2 · STANDARD

**Question.** After calling tools/list, a client receives a tool named get_branch_hours. What must the later tools/call request contain?

- A. Only the arguments, because the server remembers the last listed tool
- B. A resource URI pointing to the tool, read with the resources/read method
- C. The exact name get_branch_hours and arguments that match its inputSchema
- D. The text of the user's whole conversation so the server can choose a tool
- E. The full tool definition again, including its description and title

**Answer: C** (4-option form: D). The exact name get_branch_hours and arguments that match its inputSchema

**Explanation.** In tools/call, name must match the tool name from discovery exactly, and arguments follow the tool's inputSchema (SRC-016).

**Why the other options are wrong:**
- A: The name is required in each call.
- B: Tools are called with tools/call, not read as resources.
- D: The server does not need the conversation.
- E: The definition is not resent; only name and arguments.

**Sources:** SRC-016. **Revisit:** m14_learning_notes.md Lesson 1.9.

### 23. IT-10279 · S2.C.3.01 · application · D2 / L3 · STANDARD

**Question.** A bank has 4 AI applications and 6 internal systems. With custom point-to-point connectors, each app needs its own connector to each system. If each system instead exposes one MCP server and each app speaks MCP once, how many integrations are needed?

- A. 10, because each app and each system integrates once with the standard
- B. 1, because one MCP hub replaces all apps and systems together
- C. 24, because every app still needs its own separate connector for every system
- D. 4, because only the apps need any work and the systems need none
- E. 6, because only the systems need any work and the apps need none

**Answer: A** (4-option form: B). 10, because each app and each system integrates once with the standard

**Explanation.** Custom connectors need N × M = 4 × 6 = 24; with a shared protocol, each side integrates once: N + M = 4 + 6 = 10 (Lesson 1.1, DERIVED from SRC-474).

**Why the other options are wrong:**
- B: MCP has no single hub; each system still needs a server.
- C: That is the point-to-point count MCP reduces.
- D: Each system must also expose an MCP server.
- E: Each app must also speak MCP.

**Sources:** SRC-474. **Revisit:** m14_learning_notes.md Lesson 1.1.

### 24. IT-10280 · S2.C.3.06 · application · D3 / L2 · STANDARD

**Question.** An MCP server for the policy library must let the assistant fetch the text of any circular by its reference number, without listing thousands of fixed entries. Which feature fits?

- A. A resource template with a parameter in the URI, read with resources/read
- B. A separate MCP server for each circular, each with its own client
- C. A notification sent to every client whenever someone asks a question
- D. A prompt that the user must invoke once for every single circular
- E. A tool that deletes old circulars before the model is allowed to read any of them

**Answer: A** (4-option form: B). A resource template with a parameter in the URI, read with resources/read

**Explanation.** Resource templates are dynamic URIs with parameters (for example policy://circulars/{ref}); contents are fetched with resources/read (SRC-466).

**Why the other options are wrong:**
- B: Thousands of servers would be unmanageable.
- C: Notifications report changes; they do not deliver documents on request.
- D: Prompts are user-invoked templates, not data access.
- E: Deleting is an action and unrelated to reading.

**Sources:** SRC-466. **Revisit:** m14_learning_notes.md Lesson 1.6.

### 25. IT-10281 · S2.C.3.11 · scenario · D3 / L2 · STANDARD

**Question.** A remote MCP server receives an access token that was issued for a different service and forwards it unchanged to a downstream banking API. What does MCP security guidance say?

- A. This token passthrough is forbidden; servers must accept only tokens issued for them
- B. It is allowed if the downstream API is inside the bank's own network
- C. It is required, because MCP servers may not hold their own credentials
- D. This is the recommended pattern, because it avoids issuing a second token to the server
- E. It is allowed for read-only tools but not for tools that change data

**Answer: A** (4-option form: A). This token passthrough is forbidden; servers must accept only tokens issued for them

**Explanation.** Token passthrough is explicitly forbidden: MCP servers MUST NOT accept tokens not explicitly issued for them, and must validate the token audience (SRC-471, SRC-470).

**Why the other options are wrong:**
- B: Network location does not remove the risk.
- C: Servers must validate tokens issued to them.
- D: The guidance calls it an anti-pattern.
- E: The rule has no read-only exception.

**Sources:** SRC-471, SRC-470. **Revisit:** m14_learning_notes.md Lesson 1.10.

### 26. IT-10282 · S2.C.3.05 · application · D3 / L3 · STANDARD

**Question.** A tool call fails because the model passed a date in the wrong format. According to the MCP tools specification, how should the server report this so the model can fix it?

- A. As a normal result with isError set to true and a clear message
- B. By closing the connection so the client knows the request failed
- C. By silently using today's date and returning a success result
- D. By returning an empty result, which tells the model nothing ran
- E. As a JSON-RPC protocol error, the same as for an unknown tool name

**Answer: A** (4-option form: A). As a normal result with isError set to true and a clear message

**Explanation.** Input validation and business-logic failures are tool execution errors, reported in the result with isError: true so the model can self-correct; unknown tools and malformed requests are protocol errors (SRC-468).

**Why the other options are wrong:**
- B: Closing the connection hides the reason.
- C: Guessing inputs can cause wrong actions.
- D: An empty result gives the model nothing to correct.
- E: Protocol errors are for unknown tools or malformed requests, which models are less likely to fix.

**Sources:** SRC-468. **Revisit:** m14_learning_notes.md Lesson 1.5.

### 27. IT-10283 · S2.C.3.05 · scenario · D3 / L3 · STANDARD

**Question.** A staff assistant uses an MCP server with two tools: get_account_summary (read-only) and raise_service_request (creates a ticket). Which control best follows the MCP tools guidance?

- A. Remove logging, because logs of tool calls could slow down the assistant
- B. Hide from staff which tools exist, so they do not try to misuse them
- C. Ask the staff member to confirm each ticket before it is created, and log both tools
- D. Ask for confirmation before every read and never before a ticket is created
- E. Let the model call both tools freely at any time, since tools are model-controlled by design

**Answer: C** (4-option form: D). Ask the staff member to confirm each ticket before it is created, and log both tools

**Explanation.** The spec says there SHOULD always be a human able to deny tool invocations, with confirmation prompts for operations and logs of tool usage; pre-approving a safe read-only tool is an accepted pattern (SRC-468, SRC-466).

**Why the other options are wrong:**
- A: Audit logs are recommended.
- B: Applications should make clear which tools are exposed.
- D: This puts confirmation on the low-risk action and none on the write.
- E: Model-controlled does not mean unsupervised.

**Sources:** SRC-468, SRC-466. **Revisit:** m14_learning_notes.md Lesson 1.5.

## PS-M14-U2: Unit 2: Indicative banking applications of GenAI, RAG and agentic AI

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-10284 | S2.C.4.08 | D | C | D1 / L1 |
| 2 | IT-10285 | S2.C.4.01 | D | B | D1 / L2 |
| 3 | IT-10286 | S2.C.4.06 | C | D | D1 / L2 |
| 4 | IT-10287 | S2.C.4.02 | B | A | D2 / L2 |
| 5 | IT-10288 | S2.C.4.03 | C | C | D2 / L2 |
| 6 | IT-10289 | S2.C.4.04 | E | B | D2 / L2 |
| 7 | IT-10290 | S2.C.4.05 | C | D | D2 / L2 |
| 8 | IT-10291 | S2.C.4.07 | E | A | D2 / L2 |
| 9 | IT-10292 | S2.C.4.08 | E | D | D2 / L2 |
| 10 | IT-10293 | S2.C.4.01 | E | B | D2 / L3 |
| 11 | IT-10294 | S2.C.4.02 | A | A | D2 / L3 |
| 12 | IT-10295 | S2.C.4.03 | B | D | D3 / L3 |
| 13 | IT-10296 | S2.C.4.04 | D | C | D3 / L3 |
| 14 | IT-10297 | S2.C.4.06 | A | C | D3 / L3 |
| 15 | IT-10298 | S2.C.4.01 | D | C | D3 / L4 |
| 16 | IT-10299 | S2.C.4.03 | D | D | D3 / L4 |
| 17 | IT-10300 | S2.C.4.05 | E | D | D3 / L4 |
| 18 | IT-10301 | S2.C.4.07 | B | C | D3 / L4 |
| 19 | IT-10302 | S2.C.4.04 | C | B | D4 / L4 |
| 20 | IT-10303 | S2.C.4.06 | B | A | D4 / L4 |
| 21 | IT-10304 | S2.C.4.01 | E | B | D4 / L5 |
| 22 | IT-10305 | S2.C.4.02 | A | C | D4 / L5 |
| 23 | IT-10306 | S2.C.4.03 | A | C | D4 / L5 |
| 24 | IT-10307 | S2.C.4.05 | C | D | D4 / L5 |
| 25 | IT-10308 | S2.C.4.07 | C | A | D4 / L5 |

### 1. IT-10284 · S2.C.4.08 · conceptual · D1 / L1 · FOUNDATION

**Question.** BHASHINI, described in a Government of India backgrounder, is best described as what?

- A. A database of KYC records shared between all Indian banks
- B. An international standard for encoding Indian scripts in computers
- C. An RBI regulation that requires banks to answer all customer complaints in Hindi only
- D. A language technology platform under the National Language Translation Mission
- E. A private chatbot product sold by one bank to other banks in India

**Answer: D** (4-option form: C). A language technology platform under the National Language Translation Mission

**Explanation.** The PIB backgrounder describes BHASHINI as launched in 2022 under the National Language Translation Mission, with voice in 22 languages and text in 36 (SRC-478).

**Why the other options are wrong:**
- A: It is not a KYC database.
- B: It is not an encoding standard.
- C: It is not an RBI regulation.
- E: It is a government initiative.

**Sources:** SRC-478. **Revisit:** m14_learning_notes.md Lesson 2.8.

### 2. IT-10285 · S2.C.4.01 · conceptual · D1 / L2 · FOUNDATION

**Question.** A bank wants a bot that answers product questions only from its approved, published product pages, with links to the page used. Which approach fits best?

- A. Fine-tuning a model on customer chats and removing all documents
- B. A keyword list of fixed replies with no language model at all
- C. An autonomous agent with write access to the core banking system
- D. Retrieval-augmented generation over the approved pages, with citations
- E. Plain prompting, relying on whatever the model learned during its training

**Answer: D** (4-option form: B). Retrieval-augmented generation over the approved pages, with citations

**Explanation.** Answering from approved, current content with citations is the RAG pattern (M10; SRC-108 notes that restricting answers to provided documents and citing reduce hallucinations).

**Why the other options are wrong:**
- A: Fine-tuning does not give citations or easy updates.
- B: A fixed list cannot handle varied questions well.
- C: Answering questions needs no write access.
- E: Training data may be outdated or wrong for this bank.

**Sources:** SRC-108. **Revisit:** m14_learning_notes.md Lesson 2.1.

### 3. IT-10286 · S2.C.4.06 · conceptual · D1 / L2 · FOUNDATION

**Question.** Which LLM output format best suits routing customer complaints to the right team?

- A. A translation of the complaint into every Indian language
- B. A long free-text essay that describes the customer's feelings in great detail
- C. A fixed JSON structure with category, priority and extracted fields
- D. A random team name chosen to spread the workload evenly
- E. A poem that summarises the complaint in a memorable way

**Answer: C** (4-option form: D). A fixed JSON structure with category, priority and extracted fields

**Explanation.** Structured output with fixed fields lets software route and track complaints reliably (M09 Lesson 2.5; Lesson 2.6). Timely routing matters because customers may escalate after 30 days without reply (SRC-475).

**Why the other options are wrong:**
- A: Translation does not decide the owning team.
- B: Free text is hard to route automatically.
- D: Routing must follow the content.
- E: Not useful for routing.

**Sources:** SRC-475. **Revisit:** m14_learning_notes.md Lesson 2.6.

### 4. IT-10287 · S2.C.4.02 · conceptual · D2 / L2 · STANDARD

**Question.** In a document-intelligence pipeline for loan files, what is the main purpose of extracting fields into a fixed JSON schema?

- A. So that the documents become smaller and cheaper to store
- B. So that values can be checked by rules and compared across documents
- C. So that the model can approve the loan without human review
- D. So that the original document images can be deleted at once
- E. So that the model can skip OCR on any scanned pages that it cannot read

**Answer: B** (4-option form: A). So that values can be checked by rules and compared across documents

**Explanation.** Structured extraction (M09 Lesson 2.5) lets deterministic code validate formats, totals and cross-document consistency before human review (Lesson 2.2).

**Why the other options are wrong:**
- A: Storage size is not the purpose.
- C: Extraction supports, not replaces, human decisions.
- D: Source images are kept for audit.
- E: Scanned pages still need OCR (SRC-414).

**Sources:** SRC-414. **Revisit:** m14_learning_notes.md Lesson 2.2.

### 5. IT-10288 · S2.C.4.03 · conceptual · D2 / L2 · STANDARD

**Question.** Staff often search the policy assistant using exact circular reference numbers. Why is hybrid search (keyword plus vector) recommended?

- A. Hybrid search removes the need to keep the document index up to date
- B. Keyword search lets the model ignore the retrieved text when it answers
- C. Embeddings may miss exact identifiers; keyword (BM25) matching catches them
- D. Keyword search makes the model's answers longer and therefore more complete
- E. Vector search cannot be used for any documents published by a regulator

**Answer: C** (4-option form: C). Embeddings may miss exact identifiers; keyword (BM25) matching catches them

**Explanation.** Embeddings can miss exact matches, while BM25 lexical matching is effective for unique identifiers; results are combined with rank fusion (SRC-188, M10 Lesson 2.5).

**Why the other options are wrong:**
- A: Freshness is still needed (SRC-413).
- B: Answers should use the retrieved text.
- D: Answer length is not the reason.
- E: Vector search works on any text.

**Sources:** SRC-188, SRC-413. **Revisit:** m14_learning_notes.md Lesson 2.3.

### 6. IT-10289 · S2.C.4.04 · conceptual · D2 / L2 · STANDARD

**Question.** In an AML alert process, which role does GenAI most appropriately play?

- A. Replacing transaction-monitoring rules with free-text prompts
- B. Deciding alone whether to file a suspicious transaction report for an alert
- C. Freezing accounts immediately whenever an alert is generated
- D. Telling the customer that their account is under investigation
- E. Gathering context and drafting a cited case summary for the analyst

**Answer: E** (4-option form: B). Gathering context and drafting a cited case summary for the analyst

**Explanation.** Alerts come from monitoring software (SRC-476 para 50); GenAI helps gather context and summarise, while the analyst decides and compliance files through the approved process (Lesson 2.4).

**Why the other options are wrong:**
- A: Detection remains rules and ML models.
- B: The reporting decision stays with humans.
- C: No restriction merely on the basis of an STR (SRC-476).
- D: The fact of reporting is confidential.

**Sources:** SRC-476. **Revisit:** m14_learning_notes.md Lesson 2.4.

### 7. IT-10290 · S2.C.4.05 · conceptual · D2 / L2 · STANDARD

**Question.** RBI's Fair Practices Code for Lenders requires lenders to convey the main reasons for rejecting a loan application. What does this imply for a GenAI-assisted credit process?

- A. The model must generate a new set of reasons each time a customer asks again
- B. The model's confidence score alone is a sufficient reason to give in writing
- C. Reasons must be clear, true and traceable to the actual basis of the decision
- D. Reasons can be skipped for credit cards, so GenAI need not support them
- E. Only loans above a set threshold need reasons, so small loans can be automated

**Answer: C** (4-option form: D). Reasons must be clear, true and traceable to the actual basis of the decision

**Explanation.** The Code requires the main reasons for rejection in writing for all categories of loans, irrespective of threshold, including credit card applications (SRC-477); reasons must match the real basis.

**Why the other options are wrong:**
- A: Varying generated reasons would not be traceable.
- B: A score is not an understandable reason.
- D: Credit card applications are included.
- E: The requirement applies irrespective of threshold.

**Sources:** SRC-477. **Revisit:** m14_learning_notes.md Lesson 2.5.

### 8. IT-10291 · S2.C.4.07 · conceptual · D2 / L2 · STANDARD

**Question.** How can the banking maker-checker control be applied to an agentic AI workflow?

- A. The agent is the checker and approves the actions that staff prepare
- B. Two copies of the same agent check each other and no human is needed
- C. The checker reviews actions once a year after all actions are complete
- D. The agent acts as both maker and checker so that the process runs faster
- E. The agent prepares the action; a human checker approves before it runs

**Answer: E** (4-option form: A). The agent prepares the action; a human checker approves before it runs

**Explanation.** Maker-checker is dual control in which another authorised person checks each operation (SRC-142, SRC-343); the agent can be the maker, never the final checker (Lesson 2.7).

**Why the other options are wrong:**
- A: Final approval of high-impact steps stays with humans.
- B: Copies of one agent share the same blind spots.
- C: Approval must come before the action.
- D: Dual control needs two parties.

**Sources:** SRC-142, SRC-343. **Revisit:** m14_learning_notes.md Lesson 2.7.

### 9. IT-10292 · S2.C.4.08 · application · D2 / L2 · STANDARD

**Question.** A bank is adding Tamil and Bengali support to its customer assistant. Which practice is most important before launch?

- A. Assume quality matches English because the model is described as multilingual
- B. Translate legal notices with the model and publish them unreviewed
- C. Accept only transliterated text written in Latin letters
- D. Answer in English whatever language the customer writes in
- E. Evaluate accuracy and escalation rates separately for each language

**Answer: E** (4-option form: D). Evaluate accuracy and escalation rates separately for each language

**Explanation.** Quality can differ by language, so evaluate per language; providers advise stating the output language and using native script (SRC-479); legal translations need human review (Lesson 2.8).

**Why the other options are wrong:**
- A: Providers report scores that differ by language (SRC-479).
- B: Regulatory text needs qualified review.
- C: Native script works better than transliteration (SRC-479).
- D: Customers should be answered in their language.

**Sources:** SRC-479. **Revisit:** m14_learning_notes.md Lesson 2.8.

### 10. IT-10293 · S2.C.4.01 · conceptual · D2 / L3 · STANDARD

**Question.** Which task most clearly needs an agentic approach rather than plain prompting or RAG alone?

- A. Translating a branch notice from English into Marathi
- B. Rewriting a long fee notice in simple language for customers
- C. Summarising one complaint email into three bullet points
- D. Answering "What are the locker charges?" from the charges page
- E. Collecting data from three systems to draft a service request

**Answer: E** (4-option form: B). Collecting data from three systems to draft a service request

**Explanation.** Agents use tools in a loop for multi-step tasks; the other tasks need only generation or a single retrieval (SRC-085, Lesson 2.1).

**Why the other options are wrong:**
- A: Translation is a single generation task.
- B: Rewriting is a single generation task.
- C: Summarising is a single generation task.
- D: One retrieval and answer is RAG.

**Sources:** SRC-085. **Revisit:** m14_learning_notes.md Lesson 2.1.

### 11. IT-10294 · S2.C.4.02 · conceptual · D2 / L3 · STANDARD

**Question.** According to RBI's KYC Master Direction, how is Video based Customer Identification Process (V-CIP) described?

- A. Alternate identification with facial recognition and due diligence by an authorised official
- B. A process in which the customer uploads a selfie that the bank stores without checking
- C. A video advertisement that explains KYC rules to customers in their language
- D. A method used only for closing accounts of customers who have moved abroad
- E. A fully automated process in which an AI model approves the customer without any bank staff

**Answer: A** (4-option form: A). Alternate identification with facial recognition and due diligence by an authorised official

**Explanation.** The Master Direction describes V-CIP as an alternate method of customer identification with facial recognition and customer due diligence by an authorised official of the regulated entity (SRC-476).

**Why the other options are wrong:**
- B: Identification involves verification, not storage alone.
- C: It is an identification process, not an advertisement.
- D: V-CIP is for identification, not closure.
- E: An authorised official carries out the due diligence.

**Sources:** SRC-476. **Revisit:** m14_learning_notes.md Lesson 2.2.

### 12. IT-10295 · S2.C.4.03 · conceptual · D3 / L3 · STANDARD

**Question.** A staff policy assistant must not show branch staff the documents that only the risk department may read. Which control addresses this?

- A. Shorten the chunks so that confidential text is spread across many pieces
- B. Filter retrieval by each user's permissions (security trimming)
- C. Use a larger model so it can understand which documents are confidential
- D. Ask the model in the system prompt not to mention confidential documents
- E. Turn off citations so staff cannot see which document was used

**Answer: B** (4-option form: D). Filter retrieval by each user's permissions (security trimming)

**Explanation.** Permission filtering at retrieval time keeps restricted documents out of the context; Microsoft's RAG guidance lists document-level security trimming (SRC-412). Prompt instructions alone are not access control.

**Why the other options are wrong:**
- A: Chunking does not restrict access.
- C: Model size does not enforce permissions.
- D: Instructions can be ignored or bypassed.
- E: Hiding citations hides evidence but not the content.

**Sources:** SRC-412. **Revisit:** m14_learning_notes.md Lesson 2.3.

### 13. IT-10296 · S2.C.4.04 · conceptual · D3 / L3 · STANDARD

**Question.** Which statement reflects RBI's KYC Master Direction on suspicious transaction reports (STRs)?

- A. Only accounts in the low-risk category may ever be reported
- B. Banks must close every account for which an STR has been filed
- C. Banks must inform the customer in writing on the same day that an STR is filed
- D. Banks must not restrict account operations merely because an STR was filed
- E. STRs are sent to the RBI Ombudsman rather than to any intelligence unit

**Answer: D** (4-option form: C). Banks must not restrict account operations merely because an STR was filed

**Explanation.** The Direction says REs furnish information including STRs to FIU-IND, keep the furnishing confidential, and "shall not put any restriction on operations in the accounts merely on the basis of the STR filed" (SRC-476).

**Why the other options are wrong:**
- A: Any customer can be reported if suspicion arises.
- B: Closure is not required by the STR alone.
- C: The furnishing of information is confidential.
- E: STRs go to FIU-IND, not the Ombudsman.

**Sources:** SRC-476. **Revisit:** m14_learning_notes.md Lesson 2.4.

### 14. IT-10297 · S2.C.4.06 · conceptual · D3 / L3 · STANDARD

**Question.** Under the RBI Integrated Ombudsman Scheme, 2026, when may a customer approach the RBI Ombudsman about a bank complaint?

- A. After the bank fails to reply within 30 days or replies unsatisfactorily
- B. Only within 24 hours of the transaction that caused the complaint
- C. Immediately, without first contacting the bank, for any complaint at all
- D. Only if the complaint concerns an AI chatbot used by the bank
- E. Only after a court has given its judgement on the complaint

**Answer: A** (4-option form: C). After the bank fails to reply within 30 days or replies unsatisfactorily

**Explanation.** The complainant first approaches the regulated entity, then may go to the Ombudsman if there is no reply within 30 days (or a longer period set by RBI, NPCI or card-network guidelines, if higher) or if dissatisfied (SRC-475, FAQ updated 1 July 2026).

**Why the other options are wrong:**
- B: There is no 24-hour limit.
- C: The bank must be approached first.
- D: The scheme is not limited to AI.
- E: No court process is needed first.

**Sources:** SRC-475. **Revisit:** m14_learning_notes.md Lesson 2.6.

### 15. IT-10298 · S2.C.4.01 · scenario · D3 / L4 · CHALLENGING

**Question.** A customer-service assistant answers questions after the customer logs in to the app. Which design keeps it within safe limits?

- A. Full access to transfer funds, so that customers never need to call the branch
- B. Asking customers for their OTP in chat so that it can verify their identity again
- C. Answering every question from training data so that it never says "I don't know"
- D. Read-only account tools, a human handoff for disputes and clear AI disclosure
- E. Hiding that it is an AI so that customers trust the answers more readily

**Answer: D** (4-option form: C). Read-only account tools, a human handoff for disputes and clear AI disclosure

**Explanation.** The reference design uses read-only tools after authentication, a route to humans for disputes and complaints, AI disclosure (required by some providers' policies, e.g. SRC-159) and grounding that allows "I don't know" (SRC-108).

**Why the other options are wrong:**
- A: Money movement by the model is a high-impact action without approval.
- B: Never ask for OTP or PIN in chat.
- C: Allowing "I don't know" reduces hallucination (SRC-108).
- E: Disclosure of AI use is expected (SRC-159).

**Sources:** SRC-159, SRC-108. **Revisit:** m14_learning_notes.md Lesson 2.1.

### 16. IT-10299 · S2.C.4.03 · scenario · D3 / L4 · CHALLENGING

**Question.** Last month a circular replaced an older one, but the staff assistant still quotes the old rule, with a citation to the old circular. What is the most likely cause and fix?

- A. The chunks are too short; double the chunk size so the new rule fits in one piece
- B. The embedding model is too new; switch back to an older embedding model
- C. Citations cause the problem; remove citations so that staff do not see old sources
- D. The old circular is still indexed; add status metadata and remove superseded files
- E. The model temperature is too low; raise it so that answers vary more between attempts

**Answer: D** (4-option form: D). The old circular is still indexed; add status metadata and remove superseded files

**Explanation.** Quoting a replaced rule with a citation points to stale index content; freshness needs synchronisation, status metadata and deletion of superseded documents (SRC-413, M10 Lesson 3.5).

**Why the other options are wrong:**
- A: Chunk size does not remove old documents.
- B: Embedding version is not the cause.
- C: Citations revealed the problem; removing them hides it.
- E: Temperature does not change which documents are retrieved.

**Sources:** SRC-413. **Revisit:** m14_learning_notes.md Lesson 2.3.

### 17. IT-10300 · S2.C.4.05 · scenario · D3 / L4 · CHALLENGING

**Question.** Which split of work fits a GenAI-assisted credit underwriting process?

- A. The officer types the memo; the LLM checks it; the LLM then decides
- B. LLM computes the ratios and decides; the officer then signs whatever it outputs
- C. Rules draft the memo; the LLM decides; nobody reviews the decision
- D. The LLM decides from photos of the applicant, with no documents needed
- E. LLM drafts a cited memo; rules compute ratios; the credit officer decides

**Answer: E** (4-option form: D). LLM drafts a cited memo; rules compute ratios; the credit officer decides

**Explanation.** GenAI supports (extraction, cited memo), deterministic systems compute, and a qualified human decides; some providers' policies require a qualified human in the loop for decisions affecting finances (SRC-159).

**Why the other options are wrong:**
- A: The model still makes the decision.
- B: The model decides and arithmetic may be wrong.
- C: No human review of a high-impact decision.
- D: Decisions must rest on documented criteria, not appearance.

**Sources:** SRC-159. **Revisit:** m14_learning_notes.md Lesson 2.5.

### 18. IT-10301 · S2.C.4.07 · scenario · D3 / L4 · CHALLENGING

**Question.** Which safeguard set fits an internal code assistant used by the bank's developers?

- A. Direct commit rights to production so that fixes reach customers without any review delay
- B. Reviewed and tested code, no secrets or customer data in prompts, non-production access
- C. Pasting production database dumps into prompts so the assistant sees real data
- D. Turning off code review for AI-written code because the model is very accurate
- E. Giving the assistant the production admin password so it can debug live issues

**Answer: B** (4-option form: C). Reviewed and tested code, no secrets or customer data in prompts, non-production access

**Explanation.** Generated code goes through normal review and tests; prompts exclude secrets and customer data; assistants run with non-production access (Lesson 2.7; least privilege, SRC-468 on human control of tools).

**Why the other options are wrong:**
- A: Bypasses change control.
- C: Exposes customer data.
- D: Review is still needed.
- E: Violates least privilege.

**Sources:** SRC-468. **Revisit:** m14_learning_notes.md Lesson 2.7.

### 19. IT-10302 · S2.C.4.04 · scenario · D4 / L4 · CHALLENGING

**Question.** A vendor offers an LLM that "automatically files STRs for every alert it scores above 0.8, saving analyst time". What is the strongest objection?

- A. The model would need internet access to send reports to the regulator
- B. STRs must be filed on paper, so no software can be used at all
- C. The reporting decision moves from accountable staff to an unreviewed model output
- D. A threshold of 0.8 is too low; it should be raised to 0.9 for the system to work safely
- E. LLMs cannot read transaction data, so the scores must be random

**Answer: C** (4-option form: B). The reporting decision moves from accountable staff to an unreviewed model output

**Explanation.** Filing a regulatory report is a high-impact decision that needs a qualified human; GenAI should rank and summarise while analysts decide (Lesson 2.4; SRC-476 on STR reporting and confidentiality).

**Why the other options are wrong:**
- A: Network access is a detail, not the core risk.
- B: The Direction provides electronic utilities for filing.
- D: Changing the threshold keeps the same flaw.
- E: Models can process structured data; the problem is autonomy.

**Sources:** SRC-476. **Revisit:** m14_learning_notes.md Lesson 2.4.

### 20. IT-10303 · S2.C.4.06 · scenario · D4 / L4 · CHALLENGING

**Question.** After launch, complaints written in Hindi are often labelled "Other" by the LLM classifier and sit in a general queue. Overall accuracy on the English test set was 94%. What should the team do first?

- A. Raise the temperature so that the classifier tries more categories
- B. Check accuracy per language, add Hindi examples, send "Other" to humans
- C. Translate all complaints into English and delete the original Hindi text
- D. Nothing, because 94% overall accuracy shows that the classifier works well
- E. Ask Hindi-speaking customers to write their complaints in English instead

**Answer: B** (4-option form: A). Check accuracy per language, add Hindi examples, send "Other" to humans

**Explanation.** An English-only test set hides weakness in other languages; per-language evaluation, better examples and human handling of "Other" fix the gap, and quick routing matters given the 30-day reply window (SRC-475; Lesson 2.8).

**Why the other options are wrong:**
- A: Temperature does not fix missing examples.
- C: Deleting originals loses evidence and nuance.
- D: The overall score hides the Hindi failure.
- E: Customers should be served in their language.

**Sources:** SRC-475. **Revisit:** m14_learning_notes.md Lesson 2.6.

### 21. IT-10304 · S2.C.4.01 · scenario · D4 / L5 · CHALLENGING

**Question.** To cut call volume, a team proposes that the chatbot automatically reverses any disputed card charge as soon as a customer complains about it in chat. As the reviewing data scientist, which recommendation is best?

- A. Approve it only for amounts below the customer's average monthly spending
- B. Reject any use of AI in disputes and return to paper forms at the branch
- C. Let the bot reverse charges but delete the chat logs to protect privacy
- D. Approve it, since the model is accurate on complaint wording in offline tests
- E. Bot collects details and raises a ticket; a human or rules engine decides

**Answer: E** (4-option form: B). Bot collects details and raises a ticket; a human or rules engine decides

**Explanation.** Reversal is a financial decision on an unverified claim; the model should not have money-movement authority. Collecting structured details and creating a ticket keeps the speed benefit while a human or bounded rules decide (Lesson 2.1 checklist: impact, grounding, control).

**Why the other options are wrong:**
- A: The model would still move money on an unverified claim.
- B: Over-correction loses the safe benefit of AI intake.
- C: Deleting logs removes the audit trail.
- D: Accuracy on wording does not verify the dispute or justify autonomy.

**Sources:** SRC-085. **Revisit:** m14_learning_notes.md Lesson 2.1.

### 22. IT-10305 · S2.C.4.02 · scenario · D4 / L5 · CHALLENGING

**Question.** A loan team asks the LLM to read salary slips and bank statements and to "approve the income automatically if the figures look right". Which redesign is best?

- A. LLM extracts cited figures; code checks the sums; an officer confirms
- B. LLM approves the income, and staff review only the applications it rejects
- C. Raise the LLM temperature so that it considers more possible interpretations
- D. Skip extraction and ask the customer to type their income into the form
- E. LLM adds up the figures itself and approves when its total looks reasonable

**Answer: A** (4-option form: C). LLM extracts cited figures; code checks the sums; an officer confirms

**Explanation.** LLMs can make arithmetic errors (M09 Lesson 3.4); extraction with references plus deterministic checks, and confirmation by the credit officer, keeps the speed benefit with control (Lesson 2.2; SRC-414 for parsing).

**Why the other options are wrong:**
- B: Approved cases would get no human check.
- C: Higher temperature increases variability.
- D: Self-declared income still needs verification.
- E: Arithmetic by the model is unreliable and it should not approve.

**Sources:** SRC-414. **Revisit:** m14_learning_notes.md Lesson 2.2.

### 23. IT-10306 · S2.C.4.03 · scenario · D4 / L5 · CHALLENGING

**Question.** Asked about the periodic KYC updation interval for medium-risk customers, the assistant answers "ten years", citing an internal 2023 note. The current Master Direction says at least once every eight years. Which set of changes best prevents this?

- A. Index the current Direction with its date, rank RBI text first, show source dates
- B. Tell the model to be more careful and add the words "double-check" to the prompt
- C. Remove all internal notes and answer only from the model's training knowledge
- D. Disable the assistant for all regulatory topics and refer every query to head office
- E. Raise top-k to 100 so that the model sees every document about KYC at once

**Answer: A** (4-option form: C). Index the current Direction with its date, rank RBI text first, show source dates

**Explanation.** The error came from an outdated secondary source; indexing the current primary text with dates, preferring it for regulatory questions and showing dates in answers addresses it (SRC-476 for the 2/8/10-year rule; SRC-413 for freshness).

**Why the other options are wrong:**
- B: Prompt wording does not fix stale sources.
- C: Training knowledge may be older still.
- D: Over-correction gives up the benefit when a design fix exists.
- E: More chunks add noise and do not rank the right source first.

**Sources:** SRC-476, SRC-413. **Revisit:** m14_learning_notes.md Lesson 2.3.

### 24. IT-10307 · S2.C.4.05 · scenario · D4 / L5 · CHALLENGING

**Question.** In a pilot, an LLM reads loan applications and outputs "Approve" or "Reject" with a one-line reason. Credit officers accept 97% of these outputs without opening the files. What is the main problem, and the best fix?

- A. The reasons are too short; ask the model for ten-line reasons and keep the process
- B. Officers are unnecessary; remove them since they agree with the model anyway
- C. Automation bias: the model decides in practice; require evidence review and audits
- D. The model is too slow; switch to a smaller model so officers wait less
- E. The acceptance rate is too low; tune the model until officers accept every output

**Answer: C** (4-option form: D). Automation bias: the model decides in practice; require evidence review and audits

**Explanation.** Uncritical acceptance (automation bias, M12) turns decision support into automated decisions; the fix is cited memos, mandatory evidence review and sample audits, with rejection reasons taken from policy checks (SRC-477) and attention to historical bias (SRC-143).

**Why the other options are wrong:**
- A: Longer reasons do not restore review.
- B: Removing humans makes the risk worse.
- D: Speed is not the issue.
- E: Higher acceptance would deepen the problem.

**Sources:** SRC-477, SRC-143. **Revisit:** m14_learning_notes.md Lesson 2.5.

### 25. IT-10308 · S2.C.4.07 · scenario · D4 / L5 · CHALLENGING

**Question.** An IT-operations agent holds an admin token so it can restart any server when a monitoring alert fires. One night it restarts the core banking database during end-of-day batch processing. Which change best prevents a repeat while keeping useful automation?

- A. Raise the agent's step limit so that it can investigate more before restarting
- B. Give the agent a second admin token so it can undo any mistake it makes
- C. Narrow tools to listed services, check change windows, approve critical actions
- D. Remove all automation and have staff restart every server manually at all times
- E. Keep the admin token but tell the agent in its prompt to be careful with databases

**Answer: C** (4-option form: A). Narrow tools to listed services, check change windows, approve critical actions

**Explanation.** The failure came from excessive privilege and no approval for a high-impact action; least-privilege tools, context checks and human approval for critical systems fix it (Lesson 2.7; SRC-468; SRC-085 on agents acting through tools).

**Why the other options are wrong:**
- A: More steps do not limit what the agent may do.
- B: More privilege increases risk.
- D: Over-correction gives up safe automation.
- E: Prompt instructions are not access control.

**Sources:** SRC-468, SRC-085. **Revisit:** m14_learning_notes.md Lesson 2.7.
