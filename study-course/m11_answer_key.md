# Module M11: answer key and explanations

**Status:** Reviewed 2026-12-05 (Claude (delegated review for Virendra)): 25 items APPROVED, 0 RETIRED (none), 0 kept DRAFT_FOR_REVIEW. All items stay inactive (active=false). Do not open this file until you have answered the whole set.

**Version:** m11 v1 (5 Dec 2026).

**How to read it.** Each entry gives the keyed answer for the 5-option form and for the 4-option form (`options_4` in the question file), the explanation with source IDs, why each wrong option is wrong, and the lesson to revisit. Source IDs resolve in the source register.

**After checking:** tag each miss with one error tag (CONCEPT_GAP, CONFUSION_BETWEEN_SIMILAR_TERMS, MISREAD_QUESTION, CALCULATION_SLIP, TIME_PRESSURE_GUESS, OVERTHINKING_CHANGED_CORRECT, OUT_OF_SYLLABUS_UNKNOWN) and re-read the named lesson before re-trying.

## PS-M11-U1: Unit 1: AI-agent concepts, planning, memory and tool/function calling

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-10052 | S2.C.1.04 | A | D | D1 / L1 |
| 2 | IT-10053 | S2.C.1.02 | B | C | D1 / L1 |
| 3 | IT-10054 | S2.C.1.01 | E | D | D1 / L2 |
| 4 | IT-10055 | S2.C.1.04 | A | A | D2 / L2 |
| 5 | IT-10056 | S2.C.1.02 | A | B | D2 / L2 |
| 6 | IT-10057 | S2.C.1.02 | D | C | D2 / L2 |
| 7 | IT-10058 | S2.C.1.03 | E | A | D2 / L2 |
| 8 | IT-10059 | S2.C.1.04 | D | A | D2 / L2 |
| 9 | IT-10060 | S2.C.1.05 | D | B | D2 / L2 |
| 10 | IT-10061 | S2.C.1.01 | C | A | D3 / L3 |
| 11 | IT-10062 | S2.C.1.05 | D | D | D3 / L3 |
| 12 | IT-10063 | S2.C.1.03 | B | B | D3 / L3 |
| 13 | IT-10064 | S2.C.1.01 | C | D | D4 / L4 |
| 14 | IT-10065 | S2.C.1.05 | C | C | D4 / L4 |
| 15 | IT-10066 | S2.C.1.03 | E | C | D4 / L4 |

### 1. IT-10052 · S2.C.1.04 · conceptual · D1 / L1 · FOUNDATION

**Question.** In LLM tool (function) calling with tools defined by the developer, who actually executes the tool?

- A. The application, after the model proposes a structured call
- B. The vector database, which runs every function automatically
- C. The tokenizer, before the prompt is passed to the model
- D. The model itself, inside its own weights during generation
- E. The end user, by copying the call into another system

**Answer: A** (4-option form: D). The application, after the model proposes a structured call

**Explanation.** The model returns a structured tool call; for client tools your code runs the operation and sends back the result (SRC-129). OpenAI describes the same flow: receive the tool call, execute code on the application side, send the output back (SRC-134).

**Why the other options are wrong:**
- B: A vector database stores embeddings; it does not execute tools.
- C: The tokenizer only splits text into tokens.
- D: The model only outputs a request; it does not run code.
- E: The application executes calls programmatically; users do not relay them.

**Sources:** SRC-129, SRC-134. **Revisit:** m11_learning_notes.md Lesson 1.2.

### 2. IT-10053 · S2.C.1.02 · conceptual · D1 / L1 · FOUNDATION

**Question.** What is the core idea of the ReAct pattern for LLM agents?

- A. Running every possible action in parallel and then picking the one whose output scored best overall
- B. Interleaving reasoning steps with actions, and using each observed result to decide the next step
- C. Refusing to act until a human has typed the exact sequence of steps to follow
- D. Reacting to the user's tone by changing the style of the reply to match the emotion
- E. Retraining the model's weights after every action so that the next action is better

**Answer: B** (4-option form: C). Interleaving reasoning steps with actions, and using each observed result to decide the next step

**Explanation.** ReAct generates reasoning traces and task actions in an interleaved manner, so the model can reason about what it observes and act again (SRC-064). The name stands for reason + act, not emotional reaction.

**Why the other options are wrong:**
- A: ReAct proceeds step by step, not by exhaustive parallel trial.
- C: The model decides the steps itself; a human script is not required.
- D: ReAct is about reasoning and acting, not matching the user's emotion.
- E: No weights are updated; reasoning happens in the prompt context.

**Sources:** SRC-064. **Revisit:** m11_learning_notes.md Lesson 1.4.

### 3. IT-10054 · S2.C.1.01 · conceptual · D1 / L2 · FOUNDATION

**Question.** Which statement best distinguishes an AI agent from an LLM workflow?

- A. A workflow answers one message at a time, while an agent cannot hold a conversation with a user
- B. An agent always uses a larger model, while a workflow is restricted to small language models
- C. A workflow can call external tools, while an agent can only produce text replies for the user
- D. An agent needs no application code at all, while a workflow must be written in a programming language
- E. In an agent the model chooses its steps and tools at run time; a workflow follows fixed code paths

**Answer: E** (4-option form: D). In an agent the model chooses its steps and tools at run time; a workflow follows fixed code paths

**Explanation.** Workflows orchestrate LLMs and tools through predefined code paths; agents are systems where the LLM dynamically directs its own process and tool usage (SRC-085). Model size and the presence of code are not the distinction.

**Why the other options are wrong:**
- A: Agents can converse; the distinction is who decides the steps.
- B: Model size does not define the difference; both can use any model.
- C: Both can call tools; agents are defined by using tools in a loop.
- D: Agents need application code: the control loop that executes tools (SRC-130).

**Sources:** SRC-085, SRC-130. **Revisit:** m11_learning_notes.md Lesson 1.1.

### 4. IT-10055 · S2.C.1.04 · conceptual · D2 / L2 · STANDARD

**Question.** What does a tool definition sent to a model normally contain?

- A. A name, a plain-language description and a JSON Schema for the input parameters
- B. Only a numeric tool ID, because models cannot read plain-language descriptions of tools
- C. The full source code of the tool, which the model compiles before calling it
- D. A list of past answers the tool returned, used instead of calling the tool
- E. The tool's database password, so the model can connect to the data directly

**Answer: A** (4-option form: A). A name, a plain-language description and a JSON Schema for the input parameters

**Explanation.** Tools are described by name, description and an input schema; these definitions are sent with each request and count as input tokens (SRC-129). OpenAI function definitions likewise carry a JSON Schema of parameters (SRC-134).

**Why the other options are wrong:**
- B: Descriptions are essential; the model chooses tools from them.
- C: The model never receives or compiles tool code; the application runs it.
- D: Cached answers are not a tool definition.
- E: Secrets must never be given to the model (least privilege, SRC-135).

**Sources:** SRC-129, SRC-134, SRC-135. **Revisit:** m11_learning_notes.md Lesson 1.2.

### 5. IT-10056 · S2.C.1.02 · conceptual · D2 / L2 · STANDARD

**Question.** How does a plan-and-execute approach differ from a ReAct-style approach?

- A. It writes the full list of subtasks first and then executes them in order
- B. It can only handle a single step, whereas ReAct can handle several steps
- C. It updates the model's weights before running each planned subtask
- D. It lets a human write the plan, whereas ReAct lets the model write the plan
- E. It never uses tools, whereas ReAct relies on tools for every step it takes

**Answer: A** (4-option form: B). It writes the full list of subtasks first and then executes them in order

**Explanation.** Plan-and-Solve devises a plan dividing the task into smaller subtasks and then carries them out according to the plan (SRC-140); ReAct interleaves reasoning with actions and observations, deciding step by step (SRC-064).

**Why the other options are wrong:**
- B: Plan-and-execute exists precisely to handle multi-step tasks.
- C: Neither approach changes weights at run time.
- D: In both approaches the model can produce the plan.
- E: Plan-and-execute agents also use tools to carry out the steps.

**Sources:** SRC-140, SRC-064. **Revisit:** m11_learning_notes.md Lesson 1.4.

### 6. IT-10057 · S2.C.1.02 · conceptual · D2 / L2 · STANDARD

**Question.** In agent design, what does "reflection" (self-critique) refer to?

- A. The agent mirrors the user's question back before answering it, to confirm it
- B. The agent reduces its temperature setting to zero after each failed step
- C. The developer fine-tunes the model on its mistakes every night, producing new weights each morning
- D. The agent critiques a previous attempt in text and uses that critique to improve its next attempt
- E. The agent copies its previous answer word for word to keep its replies consistent

**Answer: D** (4-option form: C). The agent critiques a previous attempt in text and uses that critique to improve its next attempt

**Explanation.** In Reflexion, agents verbally reflect on task feedback and keep the reflective text in memory to make better decisions in later trials, without updating weights (SRC-139). The evaluator-optimizer workflow similarly pairs generation with evaluation feedback in a loop (SRC-085).

**Why the other options are wrong:**
- A: Echoing the question is a confirmation step, not self-critique.
- B: Changing temperature alters randomness, not the agent's reasoning about its errors.
- C: Reflection works through text feedback, not weight updates (SRC-139).
- E: Repeating an answer is not critique and cannot fix errors.

**Sources:** SRC-139, SRC-085. **Revisit:** m11_learning_notes.md Lesson 1.4.

### 7. IT-10058 · S2.C.1.03 · conceptual · D2 / L2 · STANDARD

**Question.** In an LLM agent, what usually serves as short-term (working) memory?

- A. The tool definitions, which store the facts the user has mentioned
- B. A vector store that keeps every past conversation for many years
- C. The model's weights, which are updated after every message in the session
- D. The provider's training data, which includes the user's earlier chats
- E. The context window: the messages and tool results in the current request

**Answer: E** (4-option form: A). The context window: the messages and tool results in the current request

**Explanation.** The context window is all the text the model can reference when responding and acts as its working memory, distinct from training data (SRC-100). CoALA defines working memory as information kept active for the current decision cycle (SRC-138).

**Why the other options are wrong:**
- A: Tool definitions describe tools; they do not record the conversation.
- B: A long-lived vector store is long-term memory, not short-term.
- C: Weights do not change during a conversation.
- D: Training data is fixed before deployment and does not hold the session.

**Sources:** SRC-100, SRC-138. **Revisit:** m11_learning_notes.md Lesson 1.5.

### 8. IT-10059 · S2.C.1.04 · application · D2 / L2 · STANDARD

**Question.** Which customer request is best suited to parallel tool calls in a single model response?

- A. "Check my loan status and, depending on it, schedule a call"
- B. "Find my last transaction and then raise a dispute about that one"
- C. "Block my card, and after it is blocked, order a replacement card"
- D. "Show the balances of my savings account and my current account"
- E. "Transfer ₹5,000 to my sister only if my balance is above ₹10,000"

**Answer: D** (4-option form: A). "Show the balances of my savings account and my current account"

**Explanation.** Independent, read-only operations are usually safe to run in parallel for lower latency (SRC-132). The two balance lookups do not depend on each other; every other request has a step that depends on an earlier result.

**Why the other options are wrong:**
- A: Scheduling depends on the loan status returned first.
- B: The dispute needs the transaction found in the first step.
- C: Ordering a replacement depends on the block completing first.
- E: The transfer depends on the balance result, so the calls are sequential.

**Sources:** SRC-132. **Revisit:** m11_learning_notes.md Lesson 1.2.

### 9. IT-10060 · S2.C.1.05 · application · D2 / L2 · STANDARD

**Question.** A tool that the agent called fails because the external service returns HTTP 500. What should the application do with this failure?

- A. Delete the tool from the definitions list for every future request
- B. Restart the conversation from the beginning without telling the model
- C. Hide the error and send an empty success result to keep the loop running
- D. Return the error to the model as the tool result, flagged as an error
- E. Invent a plausible result so the user is not shown an error message

**Answer: D** (4-option form: B). Return the error to the model as the tool result, flagged as an error

**Explanation.** When a tool fails, send a tool result containing the error (Anthropic: is_error true); the model can then call the tool again or tell the user what happened (SRC-131). Hiding or faking results leads to wrong answers.

**Why the other options are wrong:**
- A: One transient failure is no reason to remove the tool permanently.
- B: Restarting loses progress and the model never learns what went wrong.
- C: A fake success misleads the model into reporting a result that does not exist.
- E: Invented data is a fabricated result, which is unacceptable.

**Sources:** SRC-131. **Revisit:** m11_learning_notes.md Lesson 1.3.

### 10. IT-10061 · S2.C.1.01 · application · D3 / L3 · STANDARD

**Question.** Every evening a bank must classify the day's branch complaints and produce a summary per category in a fixed format. The steps never change. Which design is most appropriate?

- A. A multi-agent system in which separate agents negotiate the order of the steps each night
- B. A chatbot that waits for a staff member to ask about each complaint one by one
- C. A workflow that chains fixed steps: classify each complaint, then summarise per category
- D. A fully autonomous agent that decides its own steps and tools for each evening run
- E. An agent with write access to the complaints system so it can close cases as it goes

**Answer: C** (4-option form: A). A workflow that chains fixed steps: classify each complaint, then summarise per category

**Explanation.** When a task decomposes cleanly into fixed subtasks, a prompt-chaining workflow gives predictability and consistency; agents suit open-ended tasks whose steps cannot be predicted, at higher cost and risk (SRC-085). The guidance recommends the simplest solution that works.

**Why the other options are wrong:**
- A: Multiple negotiating agents add complexity to a fixed, repeatable task.
- B: A chatbot needs a person to drive it and does not produce the nightly report.
- D: Autonomy adds cost and compounding-error risk without benefit when the steps are fixed.
- E: Write access is not required for a summary and adds unnecessary risk.

**Sources:** SRC-085. **Revisit:** m11_learning_notes.md Lesson 1.1.

### 11. IT-10062 · S2.C.1.05 · application · D3 / L3 · STANDARD

**Question.** A "transfer_funds" tool uses schema-constrained (strict) arguments, so every call has a valid account number and a numeric amount. Which check must the application still perform before executing?

- A. That the account number field is present in the arguments that the model has generated for the call
- B. That the tool name in the call matches one of the tools in the definitions
- C. That the amount argument is a number rather than a text string like "two"
- D. That the source account belongs to the signed-in customer and the amount is within limits
- E. That the arguments are valid JSON that can be parsed by the application

**Answer: D** (4-option form: D). That the source account belongs to the signed-in customer and the amount is within limits

**Explanation.** Strict tool use guarantees that inputs match the JSON Schema: required fields present, correct types, valid tool name (SRC-133). It cannot know business rules, so ownership, limits and permissions must still be checked in code (SRC-135: scope permissions narrowly).

**Why the other options are wrong:**
- A: Presence of required fields is what the schema already guarantees.
- B: A valid tool name is among the strict-mode guarantees (SRC-133).
- C: Correct types are guaranteed by schema conformance (SRC-133).
- E: Schema-conformant output is already valid JSON.

**Sources:** SRC-133, SRC-135. **Revisit:** m11_learning_notes.md Lesson 1.3.

### 12. IT-10063 · S2.C.1.03 · application · D3 / L3 · STANDARD

**Question.** An assistant stores the note "On 2 December this customer disputed a duplicate card charge, which was reversed." Which type of memory is this?

- A. Procedural memory: the code that runs the agent
- B. Episodic memory: a record of a specific past event
- C. Semantic memory: general knowledge about banking
- D. Working memory: the current request's context only
- E. Parametric memory: a fact learned during pre-training

**Answer: B** (4-option form: B). Episodic memory: a record of a specific past event

**Explanation.** Episodic memory stores experience from earlier decision cycles, while semantic memory stores knowledge about the world (SRC-138). A dated record of what happened with this customer is an event, so it is episodic.

**Why the other options are wrong:**
- A: Procedural memory is how the agent acts (weights and code), not records of events.
- C: Semantic memory holds general facts, such as policy rules, not one customer's history.
- D: The note is stored for later sessions, beyond the current context.
- E: Pre-training cannot contain a specific customer's recent dispute.

**Sources:** SRC-138. **Revisit:** m11_learning_notes.md Lesson 1.5.

### 13. IT-10064 · S2.C.1.01 · scenario · D4 / L4 · CHALLENGING

**Question.** An operations analyst asks, "Why did failed UPI transactions spike between 2 and 4 pm?" Which logs and systems to check depends on what each query reveals. The tool must not change any system. Which design best fits?

- A. A prompt chain that summarises yesterday's report and sends it as the answer to the analyst
- B. An agent with write access to the payment switch so that it can restart components it suspects
- C. An agent with read-only query tools, a step limit, and its findings reported to the analyst
- D. A plain chatbot that answers from its training data without querying any system
- E. A fixed workflow that runs the same five queries for every question, whatever the earlier results show

**Answer: C** (4-option form: D). An agent with read-only query tools, a step limit, and its findings reported to the analyst

**Explanation.** Steps that cannot be predicted in advance suit an agent, because the model decides each next query from the previous result (SRC-085). The requirement not to change systems calls for read-only tools (least privilege), and a step limit keeps control (SRC-085, SRC-135).

**Why the other options are wrong:**
- A: Yesterday's report does not answer a question about today's spike.
- B: Write access violates the requirement and least privilege (SRC-135).
- D: Training data cannot know today's logs.
- E: A fixed sequence cannot adapt to what each query reveals.

**Sources:** SRC-085, SRC-135. **Revisit:** m11_learning_notes.md Lesson 1.1.

### 14. IT-10065 · S2.C.1.05 · scenario · D4 / L4 · CHALLENGING

**Question.** An agent's "block_card" tool kept failing because the model sent the card number with spaces. The application caught each error but told the model nothing, and the agent repeated the same call until the run hit its token limit. Which change best fixes both problems?

- A. Raise the token limit so the agent has more room to keep trying the same call
- B. Increase the temperature so the model produces more varied card number formats
- C. Return a clear error result describing the format, and cap retries before escalating to staff
- D. Remove the schema pattern so that any card number format at all is accepted and executed straight away
- E. Hide the tool from the model after the first failure without telling the user

**Answer: C** (4-option form: C). Return a clear error result describing the format, and cap retries before escalating to staff

**Explanation.** Feeding the error back lets the model correct its input (SRC-131); a retry cap and escalation stop a loop that is not making progress (SRC-085: stopping conditions such as maximum iterations maintain control).

**Why the other options are wrong:**
- A: More tokens only prolong a loop that cannot succeed without feedback.
- B: Randomness does not tell the model what the correct format is.
- D: Dropping validation risks acting on malformed or wrong card numbers.
- E: Silently removing the tool leaves the task unfinished and the user uninformed.

**Sources:** SRC-131, SRC-085. **Revisit:** m11_learning_notes.md Lesson 1.3.

### 15. IT-10066 · S2.C.1.03 · scenario · D4 / L4 · CHALLENGING

**Question.** A long customer-support session is compacted into a summary to save tokens. Later the agent cannot find the dispute reference number it was given earlier, and asks the customer again. What is the best fix?

- A. Ask the model to memorise the reference number permanently in its weights
- B. Raise the temperature so the model is more likely to recall the number
- C. Turn off summarisation completely and let the context keep growing until the session is cut off
- D. Delete the earlier messages without any summary so the context stays short
- E. Keep exact facts such as reference numbers in explicit memory; summarise the rest

**Answer: E** (4-option form: C). Keep exact facts such as reference numbers in explicit memory; summarise the rest

**Explanation.** Compaction generates a summary and replaces the full history (SRC-136), so exact details can be lost. Facts that must survive should be stored explicitly, for example in a memory store that persists outside the context window (SRC-137).

**Why the other options are wrong:**
- A: Models do not learn into their weights during a session.
- B: Temperature changes randomness, not access to lost information.
- C: Unlimited growth eventually exceeds the context window and raises cost.
- D: Dropping history without a summary loses even more information.

**Sources:** SRC-136, SRC-137. **Revisit:** m11_learning_notes.md Lesson 1.5.

## PS-M11-U2: Unit 2: Human-in-the-loop, task completion and guardrails

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-10067 | S2.C.2.01 | B | A | D1 / L2 |
| 2 | IT-10068 | S2.C.2.02 | B | C | D2 / L2 |
| 3 | IT-10069 | S2.C.2.03 | A | A | D2 / L2 |
| 4 | IT-10070 | S2.C.2.04 | A | B | D2 / L2 |
| 5 | IT-10071 | S2.C.2.01 | B | A | D3 / L3 |
| 6 | IT-10072 | S2.C.2.04 | E | B | D3 / L3 |
| 7 | IT-10073 | S2.C.2.01 | C | D | D4 / L4 |
| 8 | IT-10074 | S2.C.2.02 | D | B | D4 / L4 |
| 9 | IT-10075 | S2.C.2.03 | C | D | D4 / L4 |
| 10 | IT-10076 | S2.C.2.04 | E | C | D4 / L4 |

### 1. IT-10067 · S2.C.2.01 · conceptual · D1 / L2 · FOUNDATION

**Question.** In banking operations, what does a maker-checker control mean?

- A. The same officer prepares a transaction and then confirms it a second time
- B. One party prepares a transaction and a different party verifies and authorises it
- C. Customers check their own statements once a month for any errors
- D. An auditor reviews a random sample of transactions once each year
- E. A computer checks the spelling of a transaction before an officer reads it

**Answer: B** (4-option form: A). One party prepares a transaction and a different party verifies and authorises it

**Explanation.** Under maker-checker, one person inputs a transaction and another checks it (SRC-142, RBI master circular). With agents, the agent can be the maker but the checker must be independent, typically an authorised officer.

**Why the other options are wrong:**
- A: Self-checking by the same person defeats the purpose of separation.
- C: Customer statement review is a separate, after-the-fact control.
- D: Annual sampling is audit, not the per-transaction maker-checker control.
- E: A spell-check is not independent authorisation.

**Sources:** SRC-142. **Revisit:** m11_learning_notes.md Lesson 2.1.

### 2. IT-10068 · S2.C.2.02 · conceptual · D2 / L2 · STANDARD

**Question.** Which description matches "human-on-the-loop" oversight of an AI system?

- A. The system acts with no human involvement at any time while operating
- B. The system acts on its own while a human supervises and can intervene
- C. The system acts only during office hours when a human is at work
- D. A human performs the task and the system only records the results
- E. A human approves every decision before the system is allowed to act

**Answer: B** (4-option form: C). The system acts on its own while a human supervises and can intervene

**Explanation.** Human-on-the-loop allows the system to operate autonomously while supervised by a human; human-in-the-loop has a human actively participating in each decision; human-out-of-the-loop operates without human interaction (SRC-141).

**Why the other options are wrong:**
- A: No human involvement is human-out-of-the-loop.
- C: Operating hours do not define the oversight mode.
- D: A human doing the task is not autonomous AI operation.
- E: Approving each decision is human-in-the-loop.

**Sources:** SRC-141. **Revisit:** m11_learning_notes.md Lesson 2.2.

### 3. IT-10069 · S2.C.2.03 · conceptual · D2 / L2 · STANDARD

**Question.** Why do agent designers add a maximum-iteration limit to the agent loop?

- A. To stop runaway loops and cost when the agent is not reaching its goal
- B. To increase the size of the model's context window during the run
- C. To let the agent call tools that it has not been given permission for
- D. To guarantee that the task always finishes successfully in time
- E. To make the model more accurate on each individual step it takes

**Answer: A** (4-option form: A). To stop runaway loops and cost when the agent is not reaching its goal

**Explanation.** Tasks often end on completion, but stopping conditions such as a maximum number of iterations are added to maintain control (SRC-085). A limit prevents endless loops; it does not make the task succeed.

**Why the other options are wrong:**
- B: The context window is fixed by the model, not by the loop limit.
- C: Iteration limits have nothing to do with tool permissions.
- D: A limit can end a run before success; it guarantees termination, not success.
- E: A limit caps the number of steps; it does not improve each step.

**Sources:** SRC-085. **Revisit:** m11_learning_notes.md Lesson 2.3.

### 4. IT-10070 · S2.C.2.04 · conceptual · D2 / L2 · STANDARD

**Question.** Why is a system-prompt instruction such as "never transfer money without approval" not enough on its own as a guardrail?

- A. The model can be manipulated or err, so the rule must also be enforced in code outside the model
- B. Approval rules can only be written in the user message and not anywhere else
- C. The rule is too short, and longer, more detailed system prompts are always obeyed in full by the model
- D. System prompts are ignored by every model and are never read during generation
- E. Instructions only work when they are written in capital letters and repeated

**Answer: A** (4-option form: B). The model can be manipulated or err, so the rule must also be enforced in code outside the model

**Explanation.** Prompt injection can override instructions; mitigations include least privilege and human approval for high-risk actions (SRC-040). Anthropic recommends scoping permissions narrowly so that a successful injection does minimal damage (SRC-135). The payment tool itself should refuse unapproved transfers.

**Why the other options are wrong:**
- B: Where the instruction sits does not make it enforceable.
- C: Length does not guarantee obedience.
- D: System prompts do guide behaviour; they are just not a guarantee.
- E: Formatting does not turn guidance into enforcement.

**Sources:** SRC-040, SRC-135. **Revisit:** m11_learning_notes.md Lesson 2.4.

### 5. IT-10071 · S2.C.2.01 · application · D3 / L3 · STANDARD

**Question.** A branch-service agent can perform the actions below. Which one most needs a human approval gate before it is executed?

- A. Looking up the branch's working hours
- B. Changing the customer's registered mobile number
- C. Drafting a reply that an officer will edit and send
- D. Summarising a policy document for the officer
- E. Displaying the customer's last five transactions

**Answer: B** (4-option form: A). Changing the customer's registered mobile number

**Explanation.** Approval gates belong on consequential actions that are hard to reverse or prone to fraud; changing the registered mobile number redirects OTPs and is a common fraud target. OWASP lists human approval for high-impact actions as a mitigation for excessive agency (SRC-041); agents can pause for human feedback at checkpoints (SRC-085).

**Why the other options are wrong:**
- A: Public information carries no transaction risk.
- C: The officer already reviews the draft before it is sent.
- D: A summary for staff is informational and reviewed by the officer.
- E: Read-only display of the customer's own data is low risk; access is logged instead.

**Sources:** SRC-041, SRC-085. **Revisit:** m11_learning_notes.md Lesson 2.1.

### 6. IT-10072 · S2.C.2.04 · application · D3 / L3 · STANDARD

**Question.** A bank's support agent writes full conversation transcripts to its logs, and customers sometimes type card and PAN numbers. Which guardrail addresses this most directly?

- A. Raise the model's temperature so the numbers are less likely to be repeated
- B. Store the logs on a larger server so that nothing is ever truncated
- C. Switch to a model with a longer context window for the conversations
- D. Add a line to the system prompt asking customers not to type such numbers
- E. Detect and mask card and PAN numbers before transcripts are logged or sent onward

**Answer: E** (4-option form: B). Detect and mask card and PAN numbers before transcripts are logged or sent onward

**Explanation.** Sensitive information such as PII and financial details should be protected through sanitisation, redaction and access control (SRC-065). Redaction acts on the data itself; asking users or changing model settings does not stop numbers reaching the logs.

**Why the other options are wrong:**
- A: Temperature does not control what the customer types or what is logged.
- B: Storage size does not protect sensitive data.
- C: Context length is unrelated to logging of sensitive data.
- D: Customers may still type numbers; the logging path remains exposed.

**Sources:** SRC-065. **Revisit:** m11_learning_notes.md Lesson 2.4.

### 7. IT-10073 · S2.C.2.01 · scenario · D4 / L4 · CHALLENGING

**Question.** Officers must approve every action of a service agent, about 400 a day, most of them low-value and reversible. Audits show many approvals take under two seconds. What is the best redesign?

- A. Remove all approvals so that the agent acts alone on every type of request
- B. Keep gating every action and add a second officer to approve each one as well, for extra safety
- C. Gate only irreversible, high-value or fraud-prone actions; sample-review low-risk ones
- D. Let the agent approve its own low-value actions in place of the officers
- E. Hide the action details from officers so that approvals become even faster

**Answer: C** (4-option form: D). Gate only irreversible, high-value or fraud-prone actions; sample-review low-risk ones

**Explanation.** Placing gates by risk keeps human attention for the actions where mistakes are costly; low-risk actions can run within limits under monitoring and sampled review (human-on-the-loop). OWASP recommends human approval for high-impact actions (SRC-041); human oversight means involvement in supervising, approving or auditing AI actions (SRC-141).

**Why the other options are wrong:**
- A: Removing all approvals leaves high-impact actions uncontrolled.
- B: Doubling approvals worsens fatigue without restoring real review.
- D: An agent approving itself breaks maker-checker separation.
- E: Reviewers need to see what will happen; hiding details defeats the control.

**Sources:** SRC-041, SRC-141. **Revisit:** m11_learning_notes.md Lesson 2.1.

### 8. IT-10074 · S2.C.2.02 · scenario · D4 / L4 · CHALLENGING

**Question.** A bank wants cards blocked immediately when an agent's fraud score is very high, because waiting for an analyst lets fraud continue. Blocking is reversible. Which oversight design fits best?

- A. Human-out-of-the-loop: block and unblock cards automatically with no analyst involvement
- B. No automation: analysts review every transaction themselves before the card is used
- C. Human-in-the-loop: wait for an analyst to approve each block before the card is blocked
- D. Human-on-the-loop: auto-block above a high threshold, alert analysts who can unblock quickly
- E. Block every card with any fraud score and let customers phone in to unblock them

**Answer: D** (4-option form: B). Human-on-the-loop: auto-block above a high threshold, alert analysts who can unblock quickly

**Explanation.** The mode should match risk and reversibility. A reversible, protective action that loses value with delay suits autonomous operation under human supervision with the ability to intervene, which is human-on-the-loop (SRC-141). Higher-impact actions such as unblocking stay with humans.

**Why the other options are wrong:**
- A: Unblocking without people removes oversight of a sensitive action.
- B: Reviewing every transaction manually is not feasible at scale.
- C: Waiting for approval allows the fraud to continue, which defeats the purpose.
- E: Blocking on any score would disrupt many genuine customers.

**Sources:** SRC-141. **Revisit:** m11_learning_notes.md Lesson 2.2.

### 9. IT-10075 · S2.C.2.03 · scenario · D4 / L4 · CHALLENGING

**Question.** A reconciliation agent ran 140 tool calls overnight and produced no report. Logs show it re-queried the same ledger page after every timeout. Which set of controls was missing?

- A. A longer summary of the conversation so that the agent can remember more
- B. Parallel tool calls so the same ledger page is queried many times at once
- C. A step limit, a repeated-failure rule and escalation to a person with progress recorded
- D. A larger model and a higher temperature so the agent keeps finding new approaches until one works
- E. Removal of the timeout so that each query waits as long as it needs

**Answer: C** (4-option form: D). A step limit, a repeated-failure rule and escalation to a person with progress recorded

**Explanation.** Stopping conditions such as a maximum number of iterations maintain control (SRC-085). Returning errors lets the model try another route or report the failure (SRC-131); after repeated identical failures, the agent should stop and escalate.

**Why the other options are wrong:**
- A: Memory was not the problem; the agent never stopped repeating.
- B: Parallel duplicate queries multiply the problem.
- D: Bigger or more random models do not stop a failing loop.
- E: Unlimited waits can hang the run indefinitely.

**Sources:** SRC-085, SRC-131. **Revisit:** m11_learning_notes.md Lesson 2.3.

### 10. IT-10076 · S2.C.2.04 · scenario · D4 / L4 · CHALLENGING

**Question.** A customer-service agent has a generic "send_email(to, body)" tool. A test shows that text hidden in an uploaded document makes the agent email account details to an outside address. Which change best reduces this risk?

- A. Keep the generic tool but raise the model's temperature to make attacks less reliable
- B. Give the agent more tools so that it has alternatives to sending email
- C. Allow the email tool to send only during office hours so staff can watch it
- D. Add a sentence to the system prompt telling the model never to follow instructions hidden in web pages or emails
- E. Replace it with a tool that emails only the customer's registered address, and check permissions in code

**Answer: E** (4-option form: C). Replace it with a tool that emails only the customer's registered address, and check permissions in code

**Explanation.** Excessive agency stems from excessive functionality, permissions or autonomy; minimising tools and permissions is the mitigation (SRC-041). Least privilege limits the damage of a successful injection (SRC-135), and segregating external content and limiting privileges are OWASP prompt-injection mitigations (SRC-040).

**Why the other options are wrong:**
- A: Randomness does not remove the dangerous capability.
- B: More tools widen the attack surface.
- C: Time windows do not stop the exfiltration itself.
- D: Instructions alone can be overridden by the injected text.

**Sources:** SRC-041, SRC-135, SRC-040. **Revisit:** m11_learning_notes.md Lesson 2.4.
