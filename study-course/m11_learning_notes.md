# Module M11: AI Agents, Tool Calling and Human-in-the-Loop (learning notes)

**Course:** SBI Deputy Manager (Data Scientist) personal study course, Professional Knowledge paper
**Module:** M11. Position 11 of 21 in the canonical order and **second** in the recommended study sequence, straight after M09 (see `course_structure.md` §5.2)
**Official scope:** Section ii, subsection S2.C "Agentic AI": bullets S2.C.1 and S2.C.2 (10 microtopics)
**Version:** m11 v1 (draft), 5 December 2026. Fast-moving facts are dated "as of 2026-12-05".
**Status:** DRAFT_FOR_REVIEW. The academic package v1.1.1 governs content; the study-first policy (`policy/revision_rules_effective.json`) governs how you use it. The official SBI syllabus (SRC-001) is the final authority.

---

## How to use these notes

1. **Check the prerequisites (below).** Everything this module needs was taught in M09, which comes first in the recommended sequence. No other module is needed first.
2. **Study one lesson at a time.** Each lesson is one microtopic and carries its ID, for example `S2.C.1.04`.
3. **Finish the unit.** Each unit (one official bullet) ends with a comparison table, misconceptions, banking applications and a revision summary.
4. **Then practise.** Open `m11_practice_questions.json` and take the set for that unit. Check answers in `m11_answer_key.md` only after you finish the set.
5. **Log every miss** with an error tag (`CONCEPT_GAP`, `CONFUSION_BETWEEN_SIMILAR_TERMS`, `MISREAD_QUESTION`, `CALCULATION_SLIP`, `TIME_PRESSURE_GUESS`, `OVERTHINKING_CHANGED_CORRECT`, `OUT_OF_SYLLABUS_UNKNOWN`).

**References to other modules.** When a lesson mentions another module (for example "MCP in M14" or "AI security in M19"), it is a forward pointer for context only. Nothing in this module requires you to study that module first.

### Label legend

Labels are the same as in M09: `[FACT · SRC-xxx]` (stated in an inspected source), `[EXPLANATION]` (the author's teaching explanation), `[ILLUSTRATIVE]` (invented example), `[DERIVED]` (arithmetic on sourced facts), `[VERSIONED as of 2026-12-05]` (fast-moving vendor fact), `[DESIGN]` (a course choice), `[HYPOTHESIS]` (untested inference about the exam), `[FLAG]` (not fully supported; treat with caution). Badges: `EXPLICIT`, `IMPLIED`, `SUPPORTING`, `OPTIONAL · MANAGER SYLLABUS`.

**Vendor neutrality.** Tool-calling mechanics are shown with two providers' documentation (Anthropic and OpenAI) so that you learn the shared pattern. Field names such as `tool_use`, `is_error` or `strict` are one provider's names, not universal standards.

### Exam facts that frame this module

- `[FACT · SRC-001]` Section ii (Generative AI, RAG and Agentic AI Fundamentals) has 20 questions and 33 marks. There is no negative marking and no calculator.
- `[FACT · research_findings.md §3]` No analysed external paper has a Section ii question. Every question here is authored from primary sources.
- `[DESIGN]` SBI publishes no topic weightage. Nothing here claims how many questions a topic will get.

---

## Prerequisites (all taught in M09)

`[DESIGN]` The package graph (`prerequisite_graph_design_D03`) says S2.C.1 depends on S2.A.2 (prompt engineering), and S2.C.2 depends on S2.C.1 (taught in Unit 1 of this module). You studied S2.A.2 in M09. The M09 lessons this module builds on:

| Idea used here | Where you learned it |
|---|---|
| System / developer instructions and message roles | M09 Lesson 1.4 (S2.A.1.02) |
| Context window, tokens, re-sent history | M09 Lesson 1.5 (S2.A.1.03) |
| Stop or finish reasons in a model response | M09 Lesson 1.8 (S2.A.1.07) |
| Structured output, JSON Schema, validate-and-retry | M09 Lesson 2.5 (S2.A.2.03) |
| Hallucination and verification | M09 Lessons 3.1 and 3.2 (S2.A.3.01, S2.A.3.02) |

If one of these feels unclear, re-read that M09 lesson. It is already available to you.

---

## Module map

| Unit | Official bullet (verbatim, SRC-001) | Lessons (microtopic IDs, in teaching order) | Est. minutes (package) |
|---|---|---|---|
| 1 | S2.C.1 "AI-agent concepts, planning, memory and tool/function calling" | S2.C.1.01, .04, .05, .02, .03, (.06 optional) | 86 |
| 2 | S2.C.2 "Human-in-the-loop, task completion and guardrails" | S2.C.2.01, .02, .03, .04 | 80 |
| | **Total** | **10 microtopics**: 9 core (7 explicit, 2 implied), 1 optional Manager-syllabus (S2.C.1.06) | **166** |

`[DESIGN]` Why this order. Tool calling (`S2.C.1.04`) and its error handling (`S2.C.1.05`) come right after the agent concept, because planning patterns such as ReAct (`S2.C.1.02`) are defined in terms of actions, and an action in an LLM application is a tool call. Memory (`S2.C.1.03`) comes last in Unit 1 because it needs both the context window (M09) and the agent loop. IDs are unchanged.

---

## Unit 1. AI-agent concepts, planning, memory and tool/function calling (S2.C.1)

**Official bullet (verbatim, SRC-001):** "AI-agent concepts, planning, memory and tool/function calling"

### Unit learning objectives

By the end of this unit you can:
- Define an AI agent as an LLM plus tools in a control loop, and tell an agent apart from a workflow and a chatbot.
- Explain how tool (function) calling works, step by step, and who executes the tool.
- Handle tool-call errors and validate tool arguments safely.
- Recognise the main planning patterns: task decomposition, ReAct, plan-and-execute and reflection.
- Distinguish short-term from long-term memory, and episodic from semantic memory.

### The big picture

```mermaid
flowchart LR
    U[User goal] --> M[LLM decides next step]
    M -- needs data or action --> T[Tool call proposed]
    T --> A[Application validates and executes]
    A --> R[Tool result fed back]
    R --> M
    M -- task done or stop condition --> F[Final answer]
```

`[EXPLANATION]` An agent repeats one cycle: the model decides what to do next, the application carries out any tool call the model proposes, the result goes back to the model, and the cycle continues until the task is done or a stopping condition is reached. Unit 2 adds the human checkpoints, stopping rules and guardrails that make this loop safe.

---

### Lesson 1.1 · S2.C.1.01 · AI-agent concepts: LLM + tools + control loop; agent vs workflow vs chatbot; autonomy levels · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Define an AI agent in terms of its three parts.
- Distinguish an agent from a workflow and from a chatbot.
- Choose the least autonomous design that meets a requirement.

**Concept**

`[FACT · SRC-085]` The basic building block of agentic systems is an "augmented LLM": an LLM enhanced with retrieval, tools and memory. Anthropic's engineering guidance draws an architectural distinction between **workflows**, "systems where LLMs and tools are orchestrated through predefined code paths", and **agents**, "systems where LLMs dynamically direct their own processes and tool usage, maintaining control over how they accomplish tasks."

`[EXPLANATION]` So an agent has three parts:

| Part | Role | Example `[ILLUSTRATIVE]` |
|---|---|---|
| LLM | Decides the next step from the goal and what it has seen so far | "I need the customer's last 5 transactions first" |
| Tools | Functions the application exposes: look up data or take an action | `get_transactions(account_id, n)` |
| Control loop | Application code that runs tool calls, feeds results back and repeats until done or stopped | A `while` loop that checks the model's stop reason |

`[FACT · SRC-130]` In Anthropic's API the client-side agentic loop is "a while loop keyed on stop_reason": the application keeps running tools and sending results while the model asks for tools, and the loop exits on any other stop reason (for example the end of the turn or the output limit). `[VERSIONED as of 2026-12-05]`

**Agent vs workflow vs chatbot**

| | Chatbot (plain LLM chat) | Workflow | Agent |
|---|---|---|---|
| Who decides the steps? | No steps: one reply per message | The developer, in code | The model, at run time |
| Uses tools? | No (or not in a loop) | Yes, at fixed points | Yes, chosen by the model |
| Predictability | High | High | Lower |
| Best for | Answering questions | Well-defined, repeatable tasks | Open-ended tasks where the steps cannot be predicted |

`[FACT · SRC-085]` Workflows "offer predictability and consistency for well-defined tasks, whereas agents are the better option when flexibility and model-driven decision-making are needed at scale." Agents suit "open-ended problems where it's difficult or impossible to predict the required number of steps". Their autonomy brings "higher costs, and the potential for compounding errors", so the guidance recommends "extensive testing in sandboxed environments, along with the appropriate guardrails", and advises "finding the simplest solution possible, and only increasing complexity when needed."

`[FACT · SRC-085]` Two common workflow patterns: **prompt chaining** (each LLM call processes the output of the previous one, for tasks that split cleanly into fixed subtasks) and **routing** (classify an input and send it to a specialised follow-up, for example general questions, refund requests and technical support).

**Autonomy levels** `[EXPLANATION]`

Autonomy is a dial, not a switch. A practical scale:

| Level | What the system may do | Banking example `[ILLUSTRATIVE]` |
|---|---|---|
| 0. Assist | Suggest text; a human does everything | Draft a reply to a complaint for an officer to edit |
| 1. Recommend | Gather data with read-only tools and recommend an action | Pull an account's history and recommend "reverse the charge" |
| 2. Act with approval | Take actions, but a human approves each consequential one | Prepare the reversal; an officer clicks approve |
| 3. Act within limits | Act alone inside fixed limits; humans monitor and can intervene | Auto-reverse duplicate charges under ₹500; others go to a queue |
| 4. Fully autonomous | Act alone without human involvement | Rarely acceptable for consequential banking actions |

`[DESIGN]` This five-level scale is the course's teaching device, not an industry standard. Unit 2 (Lesson 2.2) gives the sourced terms human-in-the-loop, human-on-the-loop and human-out-of-the-loop.

**Worked example (L4: choose a design)** `[ILLUSTRATIVE]`
- Requirement A: every evening, summarise the day's 200 branch complaints into a fixed report format. Steps are known in advance. **Workflow** (prompt chain: classify, then summarise per category). An agent adds cost and risk for no benefit.
- Requirement B: an operations analyst asks, "Why did UPI failures spike at 3 pm?" The steps (which logs, which systems) depend on what each query reveals. **Agent** with read-only tools. `[FACT · SRC-135]` Anthropic's guidance says to "scope permissions as narrowly as possible" (principle of least privilege), so a diagnostic agent that must not change systems gets read-only tools and a step limit.
- Requirement C: a customer FAQ assistant that answers from policy text. **Chatbot with retrieval**; no actions are needed.

**Common mistakes**
- "Any LLM app that calls an API is an agent." If the code fixes the sequence, it is a workflow.
- "More autonomy is always better." The guidance says start simple and add autonomy only when needed.
- "The model executes the tools." The application does (Lesson 1.2).

**Exam takeaways**
- Agent = LLM + tools + control loop; the model chooses the steps.
- Workflow = predefined code paths; predictable. Agent = model-directed; flexible but costlier and riskier.
- Prefer the simplest design that meets the need.

---

### Lesson 1.2 · S2.C.1.04 · Tool/function calling: tool definitions with JSON Schema, model proposes call, application executes, result fed back; parallel calls · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Describe the four steps of tool calling.
- Explain what a tool definition contains.
- Explain parallel tool calls.

**The four steps**

`[FACT · SRC-134]` OpenAI's function-calling guide lists the flow as: make a request with tools the model could call; receive a tool call from the model; execute code on the application side with the input from the tool call; make a second request with the tool output; receive a final response (or more tool calls).

`[FACT · SRC-129]` Anthropic describes the same pattern: the model returns a structured call; for client tools, the response has stop reason `tool_use` with one or more `tool_use` blocks, "your code runs the operation and sends back a tool_result". Server tools (for example web search) run on the provider's infrastructure instead. `[VERSIONED as of 2026-12-05]`

`[EXPLANATION]` In one line: **the model proposes, the application executes, the result goes back.** The model never runs code or touches your database itself. It only outputs a structured request, and your code decides whether and how to run it. This is the single most important point in the lesson, and it is why validation (Lesson 1.3) and permissions (Lesson 2.4) belong in your code.

**The tool definition**

`[EXPLANATION]` Each tool is described to the model with:
- a **name** (`get_account_balance`);
- a **description** in plain language (what it does, when to use it);
- an **input schema** in JSON Schema: the parameters, their types, which are required (M09 Lesson 2.5).

```json
{
  "name": "get_account_balance",
  "description": "Return the current balance for one savings account. Use only for accounts the signed-in customer owns.",
  "input_schema": {
    "type": "object",
    "properties": { "account_id": { "type": "string", "pattern": "^[0-9]{11}$" } },
    "required": ["account_id"]
  }
}
```

`[ILLUSTRATIVE]` (Field names follow Anthropic's format; OpenAI uses `parameters` for the schema. The idea is identical.)

`[FACT · SRC-129]` Tool names, descriptions and schemas are sent with every request and count as input tokens, and the API adds a tool-use system prompt. `[EXPLANATION]` So many large tool definitions cost tokens on every call.

**Parallel tool calls**

`[FACT · SRC-132]` By default the model may call multiple tools in a single response. Independent, read-only operations are usually safe to run in parallel for lower latency, and parallel use can be disabled when needed. `[FACT · SRC-134]` Because a response can contain zero, one or several calls, OpenAI advises assuming there may be several.

`[ILLUSTRATIVE]` "What is the balance in my savings and my current account?" → two independent `get_account_balance` calls in one response. "Transfer ₹5,000 if my balance is above ₹10,000" → **not** parallel: the transfer depends on the balance result.

**Common mistakes**
- "The model calls the bank's API directly." It proposes; your code calls.
- "Tool definitions are free." They are sent, and counted as tokens, on every request.
- Running dependent calls in parallel.

**Exam takeaways**
- Tool calling = define tools (name, description, JSON Schema) → model proposes a call → application executes → result fed back → model continues.
- Parallel calls = several independent calls in one response.

---

### Lesson 1.3 · S2.C.1.05 · Tool-call error handling and validation of arguments · `IMPLIED` · P2 · max L4

**Learning objectives**
- Validate tool arguments before executing.
- Return errors to the model in a way it can act on.
- Diagnose and fix failing tool calls in a scenario.

**Two kinds of failure** `[FACT · SRC-131]`

| Failure | Example | What the documentation says to do |
|---|---|---|
| Tool execution error | The weather service returns HTTP 500 | Return the error message in the tool result with `is_error: true`; the model "can then call the tool again or tell the user what happened" |
| Invalid tool call | A required parameter is missing | Return a tool result that states the error (for example "Missing required 'location' parameter") with `is_error: true`; the model can retry with the missing information |

`[VERSIONED as of 2026-12-05]` `is_error` is Anthropic's field. Other providers return the error text in the tool output. The principle is shared: **tell the model what went wrong, in plain words, instead of failing silently or crashing the loop.**

**Schema-constrained arguments** `[FACT · SRC-133]` Anthropic's strict tool use (`strict: true`) "guarantees Claude's tool inputs match your JSON Schema" by constraining sampling. Without it, the model "might return incompatible types ("2" instead of 2) or omit required fields". `[FACT · SRC-134]` OpenAI's function definitions also have a `strict` field ("whether to enforce strict mode").

`[EXPLANATION]` **Schema-valid is not the same as safe or correct.** A strict schema guarantees the *shape*: `amount` is a number and `account_id` is present. It does not check that the account belongs to this customer, that the amount is within limits, or that the action is allowed. Those **business-rule and permission checks** stay in your code (Lesson 2.4). `[FACT · SRC-135]` The same guidance lists the principle of least privilege: "don't give Claude access to secrets it doesn't need, run tools in sandboxed environments, and scope permissions as narrowly as possible". So a tool definition never carries passwords or keys, and the code behind the tool checks what this user is allowed to do. This mirrors M09 Lesson 2.5: valid JSON can still hold a wrong PAN.

**A safe execution sequence** `[EXPLANATION]`

1. **Parse** the proposed call; reject unknown tool names.
2. **Validate against the schema** (types, required fields, patterns, ranges).
3. **Check business rules and permissions**: ownership, limits, user role, time of day.
4. **Execute** with a timeout; for actions, use an idempotency key so a retry does not repeat a payment. `[EXPLANATION]` An idempotency key is a unique ID sent with a request; if the same request arrives twice, the server performs it only once.
5. **Return** the result, or an error the model can act on.
6. **Limit retries**: count consecutive failures; after a few, stop and escalate (Lesson 2.3).

**Diagnosis (L4)** `[ILLUSTRATIVE]` An agent's `block_card` tool fails repeatedly. The logs show the model sends `card_number: "4111 1111 1111 1111"` with spaces, but the schema pattern expects 16 digits. Each failure was swallowed and the model was told nothing, so it kept trying the same input until the token limit ended the run.
- Cause 1: the error was not fed back, so the model could not correct itself.
- Cause 2: there was no retry cap.
- Fix: return "card_number must be 16 digits without spaces" as an error result; normalise or reject in code; cap retries at, say, 3, and then hand over to a human.

**Common mistakes**
- Trusting arguments because "the model generated them". Treat them like user input.
- Swallowing tool errors: the model then repeats or invents a result.
- Thinking strict schemas remove the need for permission checks.

**Exam takeaways**
- Validate arguments (schema, then business rules) before executing.
- Feed errors back as tool results so the model can retry or explain.
- Cap retries and escalate; make actions idempotent.

---

### Lesson 1.4 · S2.C.1.02 · Planning: task decomposition, ReAct (reason + act), plan-and-execute, reflection/self-critique · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Define task decomposition.
- Recognise ReAct, plan-and-execute and reflection, and say how they differ.

**Task decomposition** `[EXPLANATION]` Breaking a goal into smaller steps that can each be done with one model call or one tool call. Every planning pattern below is a way of decomposing a task.

**ReAct (reason + act)** `[FACT · SRC-064]` ReAct has the model produce reasoning traces and actions in an interleaved way: it reasons about what to do, takes an action (for example a lookup), observes the result, and reasons again. `[FACT · SRC-085]` This matches the general agent loop in which the agent gains "ground truth" from the environment (such as tool results) at each step to assess progress.

`[ILLUSTRATIVE]`
- Thought: I need the failed UPI transactions between 2 and 4 pm.
- Action: `query_failures(start="14:00", end="16:00")`
- Observation: 1,240 failures, 1,180 with error code U30.
- Thought: U30 dominates; check the switch status for that window.
- Action: …

**Plan-and-execute** `[FACT · SRC-140]` Plan-and-Solve prompting first devises "a plan to divide the entire task into smaller subtasks", then carries "out the subtasks according to the plan." `[EXPLANATION]` In agent design, plan-and-execute means: make the whole plan first, then run the steps, re-planning only if something fails. ReAct decides one step at a time.

**Reflection / self-critique** `[FACT · SRC-139]` In Reflexion, agents "verbally reflect on task feedback signals" and keep that reflective text in an episodic memory buffer to make better decisions in later attempts, without updating model weights. `[FACT · SRC-085]` A related workflow, evaluator-optimizer, has one LLM call generate a response while another evaluates it and gives feedback in a loop.

| Pattern | Plans when? | Strength | Weakness |
|---|---|---|---|
| ReAct | One step at a time, after each observation | Adapts to surprises | Can wander; more calls |
| Plan-and-execute | All steps up front | Predictable, cheaper to check | Plan can be wrong if early facts change |
| Reflection | After an attempt | Learns from its own errors | Extra calls; critique can be wrong too |

`[DESIGN]` The microtopic names these patterns, so you should recognise them. The exam ceiling here is L2 (recognise and describe), not implementation.

**Common mistakes**
- "ReAct means the model reacts to the user." It means **re**asoning plus **act**ing.
- "Reflection retrains the model." In Reflexion, no weights change; the feedback is text kept in memory.

**Exam takeaways**
- Decomposition = split the goal into steps.
- ReAct = interleave thought, action and observation.
- Plan-and-execute = plan first, then run.
- Reflection = critique an attempt and use the critique next time.

---

### Lesson 1.5 · S2.C.1.03 · Memory: short-term (context window), long-term (vector store), episodic vs semantic memory, summarisation · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Distinguish short-term from long-term memory in an agent.
- Distinguish episodic from semantic memory.
- Choose a memory strategy for a scenario.

**Short-term memory = the context window**

`[FACT · SRC-100]` The context window is all the text the model can reference when generating a response, including the response itself; it works like the model's working memory, distinct from its training data. `[EXPLANATION]` In an agent, every tool result is added to the context. Long tasks therefore fill the window quickly (M09 Lesson 1.5).

**Long-term memory = stored outside the model**

`[FACT · SRC-059]` RAG pairs a model's parametric memory (its weights) with a non-parametric memory: a retrievable index of documents. `[EXPLANATION]` An agent's long-term memory works the same way. Facts, past interactions or notes are stored outside the model (often as embeddings in a vector store, module M10) and retrieved into the context when relevant.

`[FACT · SRC-137]` As one vendor example, Anthropic's memory tool lets the model create, read, update and delete files that persist between sessions, "building up knowledge over time without keeping everything in the context window." `[VERSIONED as of 2026-12-05]`

**Episodic vs semantic memory**

`[FACT · SRC-138]` The CoALA framework for language agents defines **working memory** as information kept active for the current decision cycle, **episodic memory** as storing "experience from earlier decision cycles", and **semantic memory** as storing "an agent's knowledge about the world and itself".

| Type | Holds | Example `[ILLUSTRATIVE]` |
|---|---|---|
| Working / short-term | The current task's context | Messages and tool results of this session |
| Episodic | What happened before | "On 2 Dec this customer disputed a duplicate charge; it was reversed" |
| Semantic | General facts and knowledge | "Duplicate card charges are reversed within 5 working days per policy X" |

**Summarisation**

`[FACT · SRC-136]` When a conversation grows long, context can be managed by clearing old tool results that are no longer needed, or by compaction, which "generates a summary and replaces full conversation history". `[EXPLANATION]` Summarising keeps the gist while freeing tokens. The cost is that details are lost, so exact figures that must survive (amounts, reference numbers) should be stored explicitly, not left to a summary.

**Choosing a strategy (L4)** `[ILLUSTRATIVE]` A relationship-manager assistant must remember each customer's preferences across months and answer policy questions.
- Preferences and past interactions → **episodic**, long-term store, retrieved per customer.
- Policy facts → **semantic**, a policy document index (RAG), not stored per conversation.
- Today's chat → **short-term** context; summarise if it grows long.
- Risk: long-term memory of customers is personal data, so access control, retention limits and the right to correct or delete apply (data protection is covered in M19). Never store more than is needed.

**Common mistakes**
- "A bigger context window is the same as long-term memory." The window empties when the session ends.
- "Summaries are lossless." They drop detail.
- Storing everything about every customer "just in case".

**Exam takeaways**
- Short-term = context window. Long-term = external store retrieved into context.
- Episodic = past events; semantic = general knowledge.
- Summarisation frees tokens but loses detail.

> **Optional · Manager syllabus · S2.C.1.06 · Multi-agent systems and frameworks** · `MANAGER_ADJACENT` · P4 · recognition only (max L2)
>
> This topic is named only in the Manager syllabus of the same notification. It is **not required for DM readiness**, carries no DM practice questions, and is excluded from the readiness score.
>
> `[FACT · SRC-085]` In the orchestrator-workers pattern, a central LLM dynamically breaks down tasks, delegates them to worker LLMs and combines their results. The same guidance notes that many frameworks make agentic systems easier to build, and advises that if you use one, you should understand the underlying code.
> Recognition-level takeaway: multi-agent = several LLM roles coordinating; frameworks are libraries that package the loop, tools and memory.

---

### Unit 1 comparisons

| Pair | Difference |
|---|---|
| Agent vs workflow | Model chooses the steps vs code fixes the steps (SRC-085) |
| Agent vs chatbot | Tools in a loop toward a goal vs one reply per message |
| Model vs application in tool calling | Model proposes a structured call; application validates and executes (SRC-129, SRC-134) |
| Schema validation vs business-rule check | Shape and types vs permission, ownership and limits |
| ReAct vs plan-and-execute | Step by step after each observation vs whole plan first |
| Short-term vs long-term memory | Context window (this session) vs external store (across sessions) |
| Episodic vs semantic memory | Past events vs general knowledge (SRC-138) |

### Unit 1 misconceptions checklist

- [ ] The LLM itself executes tool calls. (No: the application does.)
- [ ] Strict schemas make tool calls safe. (They fix shape, not permission.)
- [ ] An error should be hidden from the model. (Feed it back.)
- [ ] ReAct is about reacting to users. (Reason + act.)
- [ ] Reflection updates weights. (No: text feedback in memory.)
- [ ] A large context window is long-term memory. (It is per session.)

### Banking applications `[ILLUSTRATIVE]`

- **Fraud-alert triage:** an agent with read-only tools pulls transaction history, device data and past alerts, then recommends "close" or "escalate"; actions stay with analysts.
- **Operations investigation:** ReAct-style agent querying logs to explain a spike in failed transactions.
- **Relationship-manager assistant:** episodic memory of customer preferences plus a semantic policy index.
- **Fixed reports:** a prompt-chain workflow, not an agent, for the nightly complaints summary.

### Unit 1 revision summary

- Agent = LLM + tools + loop; workflows use predefined paths; prefer the simplest design.
- Tool calling: define (name, description, JSON Schema) → propose → execute in your code → feed back; parallel for independent calls.
- Validate arguments (schema, then business rules); return errors as tool results; cap retries.
- Planning: decomposition, ReAct, plan-and-execute, reflection.
- Memory: short-term context, long-term store; episodic vs semantic; summarise with care.

---

## Unit 2. Human-in-the-loop, task completion and guardrails (S2.C.2)

**Official bullet (verbatim, SRC-001):** "Human-in-the-loop, task completion and guardrails"

### Unit learning objectives

By the end of this unit you can:
- Design human approval gates, escalation and maker-checker controls for an agent.
- Distinguish human-in-the-loop, human-on-the-loop and human-out-of-the-loop, and pick one for a risk level.
- Define success criteria and stopping conditions so an agent ends safely.
- Choose guardrails for inputs, outputs and actions.

### The big picture

```mermaid
flowchart LR
    I[User input] --> G1[Input guardrails]
    G1 --> L[Agent loop]
    L --> P{Consequential action?}
    P -- yes --> H[Human approval gate]
    P -- no --> X[Execute within permissions]
    H --> X
    X --> L
    L --> S{Success criteria met or stop condition?}
    S -- no --> L
    S -- yes --> G2[Output guardrails] --> O[Response]
```

`[EXPLANATION]` Unit 1 built the engine. This unit adds the brakes and the steering: guardrails on what goes in and out, humans at the points where mistakes are costly, and clear rules for when the loop must stop.

---

### Lesson 2.1 · S2.C.2.01 · Human-in-the-loop: approval gates, escalation, review queues, maker-checker · `EXPLICIT` · P1 · max L4 · banking context

**Learning objectives**
- Define human-in-the-loop controls and the four mechanisms in the bullet.
- Place approval gates by risk in a banking scenario.

**Concept**

`[FACT · SRC-141]` Human oversight means "governance mechanisms that ensure human involvement in supervising, approving, or auditing AI actions to maintain accountability and safety." `[FACT · SRC-085]` Agents "can then pause for human feedback at checkpoints or when encountering blockers", and agents add most value where tasks have clear success criteria and "meaningful human oversight". `[FACT · SRC-041]` OWASP lists requiring human approval for high-impact actions among the mitigations for excessive agency.

| Mechanism | What it is `[EXPLANATION]` | Example `[ILLUSTRATIVE]` |
|---|---|---|
| Approval gate | The agent prepares an action and pauses; a person approves or rejects before it runs | Refund above ₹10,000 waits for an officer's click |
| Escalation | The agent hands the case to a human when it is unsure, blocked or outside policy | "Customer alleges fraud" → route to the fraud desk |
| Review queue | Outputs wait in a queue for human review, often sampled or by risk score | 10% of auto-closed complaints reviewed daily; all low-confidence ones |
| Maker-checker | One party prepares (maker), a different party verifies and authorises (checker) | Agent drafts the beneficiary change; an officer checks and authorises |

`[FACT · SRC-142]` Maker-checker is an established banking control. An RBI master circular, for example, requires "a maker-checker process" for branch-requested transactions, in which one employee inputs the transaction and another checks it. `[EXPLANATION]` With agents, the agent can take the maker role, but the checker must be a human (or an independent, separately controlled system) with authority to reject.

**Placing gates by risk (L4)** `[ILLUSTRATIVE]` An agent helps branch staff with customer-service requests:

| Action | Reversible? | Impact | Control |
|---|---|---|---|
| Look up balance or statement | n/a (read-only) | Low | No gate; log access |
| Draft a reply to a complaint | Yes | Low | Officer edits and sends |
| Reverse a duplicate charge ≤ ₹500 | Yes | Low | Auto within limit; review-queue sample |
| Refund > ₹10,000 | Hard | High | Approval gate (maker-checker) |
| Change registered mobile number | Hard; fraud target | High | Approval gate + strong customer verification |

`[EXPLANATION]` Gate where an action is **irreversible, high-value, or a known fraud target**. Gating everything causes "approval fatigue", where people click approve without reading, which defeats the control.

**Common mistakes**
- Letting the agent act as both maker and checker.
- Approval screens that do not show the reviewer what exactly will happen (amount, account, reason).
- Gating every trivial step.

**Exam takeaways**
- HITL mechanisms: approval gates, escalation, review queues, maker-checker.
- Gate irreversible, high-value or fraud-prone actions; keep low-risk ones flowing with monitoring.

---

### Lesson 2.2 · S2.C.2.02 · Human-in-the-loop vs human-on-the-loop vs human-out-of-the-loop · `IMPLIED` · P2 · max L4

**Learning objectives**
- Define the three oversight modes.
- Choose a mode for a given risk level.

`[FACT · SRC-141]` The Australian Government's agentic-AI key terms define:
- **Human-in-the-loop (HITL):** "systems where a human actively participates in the decision-making process";
- **Human-on-the-loop (HOTL):** the system "operate[s] autonomously while supervised by a human" who monitors and can intervene;
- **Human-out-of-the-loop (HOOTL):** the system "operates fully autonomously and makes decisions independently without human interaction."

| Mode | Human role | Speed | Suits `[ILLUSTRATIVE]` |
|---|---|---|---|
| In the loop | Approves each decision before it takes effect | Slowest | Loan sanction, large refunds, account changes |
| On the loop | Watches dashboards and alerts; can stop or override | Fast | Auto-reversal of small duplicate charges, with monitoring |
| Out of the loop | None during operation (only design and audit) | Fastest | Low-impact tasks such as spam filtering of internal mail |

`[EXPLANATION]` The modes map to the autonomy levels in Lesson 1.1: level 2 ≈ in the loop, level 3 ≈ on the loop, level 4 ≈ out of the loop. HOTL is only real if monitoring is timely and someone can actually stop the system: a dashboard nobody watches is out of the loop in practice.

**Scenario (L4)** `[ILLUSTRATIVE]` A bank wants an agent to block cards automatically when fraud risk is very high, because waiting for a person lets fraud continue. Blocking is reversible and protects the customer. Suitable design: **on the loop**: auto-block above a high threshold, notify the customer, alert analysts who can unblock quickly, and review a sample. Unblocking a card or raising limits stays **in the loop**.

**Common mistakes**
- Calling a system "human-in-the-loop" when humans only see a monthly report.
- Assuming HOOTL is never allowed: it can suit low-impact, well-tested tasks.

**Exam takeaways**
- In = human decides each time; on = human supervises and can intervene; out = no human during operation.
- Higher risk and lower reversibility → more human involvement.

---

### Lesson 2.3 · S2.C.2.03 · Task completion: success criteria, stopping conditions, max-iteration limits, failure recovery · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Define success criteria and stopping conditions for an agent.
- Explain max-iteration limits and failure recovery.
- Diagnose an agent that never finishes or finishes wrongly.

**Success criteria** `[FACT · SRC-109]` Building good evaluations starts with defining success criteria and test cases, including edge cases. `[FACT · SRC-085]` Agents add most value for tasks that have "clear success criteria". `[EXPLANATION]` For an agent, write down what "done" means in checkable terms: "a reconciliation report listing every unmatched entry with its amount, date and reason code", not "investigate the mismatch".

**Stopping conditions** `[FACT · SRC-085]` "The task often terminates upon completion, but it's also common to include stopping conditions (such as a maximum number of iterations) to maintain control." `[FACT · SRC-130]` In the client-side loop, the application keeps going while the model requests tools and stops on any other stop reason, such as end of turn or the output-token limit. The provider's own server-side tool loop also has an iteration limit. `[VERSIONED as of 2026-12-05]`

| Stop condition | Why it is needed `[EXPLANATION]` |
|---|---|
| Success criteria met | The normal end |
| Max iterations (tool calls or turns) | Prevents endless loops and runaway cost |
| Budget limits (tokens, money, time) | Caps cost and latency |
| Repeated identical failure | Stops a loop that is not making progress |
| Policy or risk trigger | Stops and escalates when a guardrail fires (Lesson 2.4) |
| Human stop | An operator can halt the agent at any time |

**Failure recovery** `[EXPLANATION]`
- **Retry** transient errors (timeouts) a limited number of times, with backoff (Lesson 1.3).
- **Re-plan**: if a step fails for a reason the model can work around, let it try another route.
- **Roll back or compensate** partly completed actions, for example cancel a hold that was placed.
- **Escalate** with a summary of what was done and what failed, so a person can take over.
- **Never report success that was not achieved.** The final message must match the actual tool results.

`[FACT · SRC-131]` An error returned to the model as a tool result lets it "call the tool again or tell the user what happened".

**Diagnosis (L4)** `[ILLUSTRATIVE]` A reconciliation agent ran 140 tool calls overnight and produced no report. The logs show it re-queried the same ledger page after each timeout. Missing: a max-iteration limit, a repeated-failure rule and an escalation path. Fix: cap at, say, 30 tool calls; after 3 identical failures stop, record progress, and raise a ticket for operations.

**Common mistakes**
- No definition of "done", so the agent stops early or never.
- Relying only on the model to decide when to stop.
- Claiming success because the loop ended, without checking the criteria.

**Exam takeaways**
- Define checkable success criteria.
- Always add stopping conditions: max iterations, budgets, repeated-failure and policy stops.
- Recover by retry, re-plan, compensate or escalate, and report truthfully.

---

### Lesson 2.4 · S2.C.2.04 · Guardrails: input/output filtering, topic restriction, PII redaction, schema validation, policy and permission checks · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Name guardrails for inputs, outputs and actions.
- Choose guardrails for a banking agent and explain why the model's instructions alone are not enough.

**Where guardrails sit**

| Layer | Guardrail | Example `[ILLUSTRATIVE]` |
|---|---|---|
| Input | Filtering / screening | Block known injection phrases; screen for abusive or off-topic requests |
| Input | Topic restriction | Banking-service assistant declines investment tips or unrelated tasks |
| Input/output | PII redaction | Mask Aadhaar, PAN and card numbers before logging or sending to an external model |
| Output | Output filtering | Check the reply for disallowed content, unsupported claims or leaked data |
| Output / action | Schema validation | Tool arguments and structured outputs must match the JSON Schema (Lesson 1.3) |
| Action | Policy and permission checks | The agent can only read accounts the signed-in customer owns; payments above a limit need approval |

`[FACT · SRC-135]` Anthropic's guidance on jailbreaks and prompt injection lists: **harmlessness screens** (a lightweight model pre-screens user input before it reaches the main conversation), **input validation** (filter input for known injection patterns), the **principle of least privilege** ("don't give Claude access to secrets it doesn't need, run tools in sandboxed environments, and scope permissions as narrowly as possible") and **continuous monitoring** of outputs. `[FACT · SRC-085]` A parallel guardrail design, in which one model instance handles the query while another screens it, "tends to perform better than having the same LLM call handle both".

`[FACT · SRC-065]` OWASP's sensitive-information-disclosure entry covers PII and financial details and recommends sanitisation, redaction and access control. `[FACT · SRC-040]` For prompt injection, OWASP's mitigations include segregating external content, least privilege and human approval for high-risk actions. `[FACT · SRC-041]` For excessive agency, it names three root causes (excessive functionality, excessive permissions and excessive autonomy) and recommends minimising tools and permissions.

**Why instructions alone are not enough** `[EXPLANATION]` A system prompt saying "never transfer money without approval" guides the model but is not a control: a prompt injection or a model error can override it (M09 Lesson 1.4). Real guardrails are enforced **in code, outside the model**: the payment tool itself refuses amounts above the limit without an approval token, whatever the model says.

**Design (L4)** `[ILLUSTRATIVE]` A customer-service agent can look up balances, raise disputes and send emails.
1. Input: screen for injection and off-topic requests; redact card numbers before logging.
2. Tools: least privilege, so the tools are read-only plus "raise dispute". There is no free-form "send email to any address" tool; email goes only to the registered address.
3. Permissions: every tool call is checked against the signed-in customer's identity in code.
4. Output: check that replies quote only retrieved balances; block replies containing full card numbers.
5. Monitoring: log tool calls; alert on unusual volumes.

**Common mistakes**
- Treating the system prompt as a guardrail.
- Giving the agent broad tools "for flexibility".
- Redacting PII in outputs but logging it in full.

**Exam takeaways**
- Guardrails act at input (filter, topic restriction, PII redaction), output (filter, validation) and action (schema, policy, permissions).
- Enforce them in code; apply least privilege; monitor.

---

### Unit 2 comparisons

| Pair | Difference |
|---|---|
| Approval gate vs review queue | Before the action runs vs after the output is produced (often sampled) |
| Maker vs checker | Prepares vs independently verifies and authorises (SRC-142) |
| In vs on vs out of the loop | Human decides vs supervises vs absent during operation (SRC-141) |
| Success criterion vs stopping condition | What "done" means vs any rule that ends the loop (incl. failure and limits) |
| Prompt instruction vs guardrail | Guidance the model may not follow vs a check enforced in code |
| Schema validation vs permission check | Correct shape vs allowed action for this user |

### Unit 2 misconceptions checklist

- [ ] A system prompt is a security control. (No: enforce in code.)
- [ ] Human-on-the-loop means a human approves each action. (That is in-the-loop.)
- [ ] The agent can be maker and checker. (Checker must be independent.)
- [ ] The loop ending means the task succeeded. (Check the criteria.)
- [ ] More tools make an agent safer. (Fewer, narrower tools reduce risk.)

### Banking applications `[ILLUSTRATIVE]`

- **Refund agent:** auto within a small limit (on the loop), approval gate above it (in the loop), maker-checker for exceptions.
- **Credit-underwriting assistant:** prepares the analysis; sanction decisions remain with an authorised officer (in the loop).
- **Card-fraud agent:** auto-block at very high risk (on the loop); unblock and limit increases need a human.
- **Customer chatbot:** topic restriction to banking services, PII redaction in logs, output checks against retrieved data.

### Unit 2 revision summary

- HITL tools: approval gates, escalation, review queues, maker-checker.
- Oversight modes: in, on, out of the loop; match to risk and reversibility.
- Task completion: success criteria, stop conditions (max iterations, budgets, repeated failure, policy), recovery and truthful reporting.
- Guardrails: input, output and action layers, enforced in code with least privilege and monitoring.

---

## Module M11 final revision sheet (one page)

| Topic | Remember |
|---|---|
| Agent | LLM + tools + control loop; model chooses steps (SRC-085) |
| Workflow | Predefined code paths; predictable; prefer when steps are known |
| Tool calling | Define → model proposes → app executes → result back; parallel for independent calls |
| Tool errors | Validate schema then business rules; return errors to the model; cap retries |
| Planning | Decomposition; ReAct (thought-action-observation); plan-and-execute; reflection |
| Memory | Short-term = context; long-term = external store; episodic = events; semantic = knowledge; summaries lose detail |
| HITL | Approval gates, escalation, review queues, maker-checker |
| Oversight modes | In (decides), on (supervises), out (absent) |
| Completion | Checkable success criteria; max iterations; budgets; escalate on repeated failure |
| Guardrails | Input filter, topic restriction, PII redaction, output filter, schema, permissions; in code; least privilege |

---

## Sources cited in this module

All IDs resolve in the source register (`academic-handoff/source_register.csv`). Existing sources reused: SRC-001, SRC-040, SRC-041, SRC-059, SRC-064, SRC-065, SRC-085, SRC-100, SRC-109. New sources added for this module: SRC-129 to SRC-142 (see `m11_content_manifest.json` → `sources` for what each supports and how it was accessed).

*End of module M11 notes.*
