# Module M15: User Interaction for AI Applications (learning notes)

**Course:** SBI Deputy Manager (Data Scientist) personal study course, Professional Knowledge paper
**Module:** M15. Position 15 of 21 in the canonical order. In the recommended study sequence it is the first Section iii/iv module of Phase 2, after Phase 1 (M09, M11, M12, M05, M10, M13, M14) and the remaining Section i modules (see `course_structure.md` §5.2)
**Official scope:** Section iii, subsection S3.C "User Interaction and AI-Enabled Interfaces": bullets S3.C.1, S3.C.2, S3.C.3 (14 microtopics)
**Version:** m15 v1 (draft), 5 December 2026. Fast-moving facts are dated "as of 2026-12-05".
**Status:** DRAFT_FOR_REVIEW. The academic package v1.1.1 governs content; the study-first policy (`policy/revision_rules_effective.json`) governs how you use it. The official SBI syllabus (SRC-001) is the final authority.

---

## How to use these notes

1. **Read the prerequisites recap (below).** It restates, in a few lines each, the ideas from earlier modules that this module uses, so you are never assumed to know them already.
2. **Study one lesson at a time.** Each lesson is one microtopic and carries its ID, for example `S3.C.2.02`.
3. **Finish the unit.** Each unit (one official bullet) ends with a comparison table, misconceptions, banking applications and a revision summary.
4. **Then practise.** Open `m15_practice_questions.json` and take the set for that unit. Check answers in `m15_answer_key.md` only after you finish the set.
5. **Log every miss** with an error tag (`CONCEPT_GAP`, `CONFUSION_BETWEEN_SIMILAR_TERMS`, `MISREAD_QUESTION`, `CALCULATION_SLIP`, `TIME_PRESSURE_GUESS`, `OVERTHINKING_CHANGED_CORRECT`, `OUT_OF_SYLLABUS_UNKNOWN`).

**References to other modules.** When a lesson mentions another module (for example "XSS in M18" or "GenAI testing in M20"), it is a pointer for context only. Nothing in this module requires you to study that module first.

### Label legend

Labels are the same as in M09: `[FACT · SRC-xxx]` (stated in an inspected source), `[EXPLANATION]` (the author's teaching explanation), `[ILLUSTRATIVE]` (invented example), `[DERIVED]` (arithmetic on sourced facts), `[VERSIONED as of 2026-12-05]` (fast-moving vendor fact), `[DESIGN]` (a course choice), `[HYPOTHESIS]` (untested inference about the exam), `[FLAG]` (not fully supported; treat with caution). Badges: `EXPLICIT`, `IMPLIED`, `SUPPORTING`, `OPTIONAL · MANAGER SYLLABUS`.

**Source access note.** Most sources new in this module were read through a web-fetch tool that returns an extract of the page rather than the raw page. Quotes are as returned by that tool. Each source's access method is recorded in `m15_source_additions.csv`.

**Vendor and standard neutrality.** UX heuristics, accessibility rules and AI-interface guidelines come from several publishers (Nielsen Norman Group, W3C, OWASP, Microsoft Research, Google PAIR). Where a field name or feature belongs to one provider (for example a citations API), the lesson names the provider and says it is one example, not a universal standard.

### Exam facts that frame this module

- `[FACT · SRC-001]` Section iii (Application Development, APIs and Integration) has 15 questions and 25 marks. There is no negative marking and no calculator.
- `[FACT · external_question_analysis.csv]` Three analysed external questions map to S3.C.1 (order of user-interface design stages, CSS rule syntax, the HTML tag that embeds JavaScript). They are pattern evidence only: they show that definitional UI questions occur in comparable technical exams. They are not SBI questions and are not reproduced here. No analysed external question maps to S3.C.2 or S3.C.3.
- `[DESIGN]` SBI publishes no topic weightage. Nothing here claims how many questions a topic will get.

---

## Prerequisites recap

`[DESIGN]` The package graph (`prerequisite_graph_design_D03`) says S3.C.2 depends on S3.C.1 (Unit 1 of this module), and S3.C.3 depends on S3.C.1, S2.B.3 (RAG evaluation and grounding, module M10) and S2.C.2 (human-in-the-loop, module M11). In the recommended sequence you study M10 and M11 in Phase 1, before this module. So that this module stands on its own, the four ideas it uses are restated here.

| Idea used here | Short recap | Full lesson |
|---|---|---|
| Hallucination | `[FACT · SRC-108]` A model can produce text that is fluent but factually wrong or unsupported. Grounding the answer in supplied documents and asking for quotes reduces this. | M09 Lesson 3.1 |
| Retrieval-augmented generation (RAG) | `[FACT · SRC-059]` RAG combines the model with a retrievable document index, so answers can be based on, and traced back to, retrieved passages. | M10 |
| Streaming | `[FACT · SRC-103]` A model API can send a response incrementally as server-sent events, so text can be shown as it is generated. | M09 Lesson 1.8 |
| Human-in-the-loop | `[FACT · SRC-041]` For high-impact actions, an AI application should require a human to approve the action before it is taken. | M11 Unit 2 |

If one of these still feels unclear, the recap is enough for this module; the full lesson adds depth.

---

## Module map

| Unit | Official bullet (verbatim, SRC-001) | Lessons (microtopic IDs, in teaching order) | Est. minutes (package) |
|---|---|---|---|
| 1 | S3.C.1 "Basic user-interface and user-experience concepts" | S3.C.1.01, .02, .03, .04, (.05 supporting) | 65 |
| 2 | S3.C.2 "Responsive design, accessibility and secure handling of user inputs" | S3.C.2.01, .02, .03, .04 | 50 |
| 3 | S3.C.3 "Presentation of AI-generated responses, citations, alerts and human-approval steps" | S3.C.3.01, .02, .05, .03, .04 | 70 |
| | **Total** | **14 microtopics**: 13 core (8 explicit, 5 implied), 1 supporting (S3.C.1.05) | **185** |

`[DESIGN]` Why this order. In Unit 3, feedback capture (`S3.C.3.05`) is taught straight after citations, because both are parts of how one AI answer is shown on screen. Alerts and human-approval steps come last because they are about actions and events, not single answers, and human approval builds on everything before it. IDs are unchanged.

`[DESIGN]` Suggested schedule at 15.5 hours a week: Unit 1 over 2 weekday blocks, Unit 2 over 2, Unit 3 over 2, then the three practice sets. About one and a half weeks of weekday lesson time.

---


## Unit 1. Basic user-interface and user-experience concepts (S3.C.1)

**Official bullet (verbatim, SRC-001):** "Basic user-interface and user-experience concepts"

### Unit learning objectives

By the end of this unit you should be able to:

1. Tell user interface (UI) apart from user experience (UX), and classify a design problem as one or the other.
2. Name and apply Nielsen's ten usability heuristics.
3. Place user flows, wireframes, prototypes and design systems in the design process.
4. Design loading states, empty states and error messages that help the user.
5. Recognise the roles of HTML, CSS and JavaScript and of component frameworks (supporting).

### The big picture

```mermaid
flowchart LR
    A[Who are the users and what are their tasks?] --> B[User flow: steps to finish a task]
    B --> C[Wireframe: page layout, no styling]
    C --> D[Prototype: clickable model to test]
    D --> E[Built UI from design-system components]
    E --> F[Usability check against heuristics]
    F -->|problems found| B
    E --> G[User experience: the whole interaction, including service and support]
```

`[EXPLANATION]` The UI is the screen the user touches. The UX is everything the user experiences while getting a task done, of which the UI is one part. Design moves from tasks, to flows, to layouts, to testable prototypes, to the built interface, and loops back whenever testing finds a problem.

---

### Lesson 1.1 · S3.C.1.01 · User interface vs user experience · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Define UI and UX.
- Classify a problem as a UI problem, a UX problem, or both.

**Concept**

`[FACT · SRC-075]` User experience "encompasses all aspects of the end-user's interaction with the company, its services, and its products." The source stresses that "it's important to distinguish the total user experience from the user interface (UI)": the interface is a major part of the design, but only one part of the experience. Usability is described as "a quality attribute of the UI."

`[EXPLANATION]` A simple way to remember it:

| | User interface (UI) | User experience (UX) |
|---|---|---|
| What it is | The visible, touchable part: screens, buttons, forms, text, colours, layout | The whole journey of using a product or service to reach a goal |
| Scope | One channel (a web page, an app screen) | All touchpoints: app, branch, call centre, SMS, the time a process takes |
| Typical question | "Is this button clear? Is the form readable?" | "Can the customer finish the task quickly and without frustration?" |
| Can be good while the other is bad? | Yes: a beautiful screen can sit inside a process that takes two weeks | Yes: a plain screen can serve a fast, reliable process |

**How to classify a problem (L4 skill)**

`[EXPLANATION]` Ask: would fixing the screen alone solve it? If yes, it is mainly a UI problem. If the pain comes from the process, policy, waiting time or other channels, it is a UX problem, even if the screen is perfect.

**Worked example** `[ILLUSTRATIVE]`

A bank's loan app has a clean, modern screen. Customers still abandon applications because, after submitting, they hear nothing for ten days and must visit a branch to sign. A redesign of the screen colours will not help. This is a **UX** problem (process and communication). By contrast, if customers cannot find the "Submit" button because it is grey on grey, that is a **UI** problem.

**Key terms**

| Term | Meaning |
|---|---|
| User interface (UI) | The part of a system the user sees and interacts with |
| User experience (UX) | All aspects of the user's interaction with the organisation, its services and products |
| Usability | How easy and efficient an interface is to use; a quality attribute of the UI |

**Common mistakes**
- Treating UX as "the look" of the app. Look and feel is UI. UX is broader.
- Thinking good UI guarantees good UX. A slow or confusing process can ruin a good screen.

**Exam takeaways**
- UI = the interface; UX = the whole experience, of which the UI is one part (SRC-075).
- If the pain is in the process, waiting or other channels, it is a UX issue.

---

### Lesson 1.2 · S3.C.1.02 · UX principles and usability heuristics (feedback, consistency, error prevention, recognition over recall) · `IMPLIED` · P2 · max L3

**Learning objectives**
- List Nielsen's ten usability heuristics.
- Match a design flaw to the heuristic it breaks.

**Concept**

`[FACT · SRC-340]` Jakob Nielsen's ten usability heuristics (first developed with Rolf Molich in 1990, published as an article in 1994, last reviewed in January 2024) are general rules of thumb for interaction design:

| # | Heuristic | Core idea (quoted or paraphrased from SRC-340) |
|---|---|---|
| 1 | Visibility of system status | "Keep users informed about what is going on, through appropriate feedback within a reasonable amount of time." |
| 2 | Match between the system and the real world | "The design should speak the users' language." |
| 3 | User control and freedom | Users need "a clearly marked 'emergency exit'" from an unwanted action (undo, cancel). |
| 4 | Consistency and standards | "Users should not have to wonder whether different words, situations, or actions mean the same thing." |
| 5 | Error prevention | "The best designs carefully prevent problems from occurring in the first place." |
| 6 | Recognition rather than recall | "Minimize the user's memory load by making elements, actions, and options visible." |
| 7 | Flexibility and efficiency of use | Shortcuts, hidden from novices, can speed up expert users. |
| 8 | Aesthetic and minimalist design | Interfaces "should not contain information that is irrelevant or rarely needed." |
| 9 | Help users recognise, diagnose and recover from errors | Error messages in plain language that "precisely indicate the problem" and suggest a solution. |
| 10 | Help and documentation | Best if no explanation is needed, but help should be easy to find when it is. |

`[EXPLANATION]` The syllabus names four of these: **feedback** (heuristic 1), **consistency** (4), **error prevention** (5) and **recognition over recall** (6). Learn those four especially well.

**Worked example: match the flaw** `[ILLUSTRATIVE]`

| Flaw in a banking app | Heuristic broken |
|---|---|
| After "Transfer", nothing happens for 8 seconds; no spinner | 1 Visibility of system status (feedback) |
| "Beneficiary" on one screen, "Payee" on the next, for the same thing | 4 Consistency and standards |
| The app lets you type a 9-digit IFSC and fails only at the last step | 5 Error prevention (validate early, or constrain input) |
| You must remember and type the beneficiary's account number each time, instead of picking from a saved list | 6 Recognition rather than recall |
| Error shown as "ERR_5021" | 9 Help users recognise and recover from errors |

**Common mistakes**
- Confusing error prevention (5) with error recovery (9). Prevention stops the error happening; recovery helps after it happened.
- Thinking "recognition over recall" is about memory tests. It means showing options so users choose rather than remember.

**Exam takeaways**
- Feedback = visibility of system status. Consistency = same words and actions mean the same thing. Error prevention = design so the error cannot easily happen. Recognition over recall = show, do not make users remember.

---

### Lesson 1.3 · S3.C.1.03 · User flows, wireframes, prototypes, design systems and reusable components · `IMPLIED` · P2 · max L2

**Learning objectives**
- Define user flow, wireframe, prototype and design system.
- Put them in the usual order.

**Concept**

`[FACT · SRC-356]` Wireframes are "a common deliverable to show page-level layout ideas," and flowcharts are "useful for documenting complex workflows and user tasks." A wireflow combines wireframe-style page layouts with a simplified flowchart of the interactions between them.

`[FACT · SRC-354]` "A design system is a complete set of standards intended to manage design at scale using reusable components and patterns." It usually holds a style guide (visual and content rules), a component library ("predetermined, reusable UI elements" with names, states and code snippets) and a pattern library (groupings and layouts). Its benefits are consistency across products and efficiency, because design and development work "can be created and replicated quickly and at scale."

`[EXPLANATION]` Definitions in plain terms:

| Artefact | What it shows | Fidelity |
|---|---|---|
| User flow | The steps (screens and decisions) a user takes to finish one task | Diagram, no visual design |
| Wireframe | The layout of one screen: where things go | Low: boxes and labels, no colours |
| Prototype | A model of the product that people can click through, used to test before building | Low (paper, linked wireframes) to high (looks like the real app) |
| Design system | The shared, reusable building blocks and rules used to build every screen | Code and documentation |

`[EXPLANATION]` The usual order is: understand users and tasks → user flow → wireframes → prototype and test → build with design-system components. Teams loop back whenever a test finds problems.

**Worked example** `[ILLUSTRATIVE]` A team designs "block my debit card". The user flow is: Cards screen → select card → Block → choose reason → confirm → success message. Wireframes sketch each screen as boxes. A clickable prototype is tested with five branch customers, who miss the Block button; the team moves it. The final screens use the bank's design-system button and dialog components, so "Block" looks and behaves the same as every other destructive action in the app.

**Common mistakes**
- Calling a wireframe a prototype. A wireframe shows layout; a prototype can be interacted with and tested.
- Thinking a design system is only a colour palette. It also contains reusable components and usage rules.

**Exam takeaways**
- Flow (steps) → wireframe (layout) → prototype (testable model) → build with reusable components.
- A design system gives consistency and speed through reusable components and patterns (SRC-354).

---

### Lesson 1.4 · S3.C.1.04 · Loading states, empty states and error messages · `IMPLIED` · P2 · max L2

**Learning objectives**
- Choose the right loading indicator for a wait.
- Design an empty state and an error message that help the user.

**Loading states**

`[FACT · SRC-350]` Use a progress indicator "for any action that takes longer than about 1.0 second." Looped animations (spinners) suit "actions that take between 2-10 seconds"; "percent-done progress indicators should be used for longer processes that take 10 or more seconds." Indicators reassure users that the system is working and reduce uncertainty.

**Empty states**

`[FACT · SRC-349]` Empty states are "containers, screens, or panels for which content does not yet exist or otherwise cannot be displayed." Three guidelines: communicate system status (is it still loading, finished with no results, or failed?), help users learn unused features, and "provide direct pathways for getting started with key tasks."

**Error messages**

`[FACT · SRC-348]` Good error messages are shown close to the source of the error, use plain language without jargon, describe the specific problem, offer a remedy ("merely stating the problem is also not enough"), let users correct their original input instead of starting over, and do not blame the user.

**Worked example** `[ILLUSTRATIVE]`

| Situation | Weak design | Better design |
|---|---|---|
| Statement download takes 15 s | Blank screen | Percent-done bar: "Preparing statement, 40%" |
| New user opens "Saved payees" | Empty white panel | "No saved payees yet. Add a payee to pay faster next time. [Add payee]" |
| Wrong IFSC format | "Invalid input" at top of page | Next to the field: "IFSC has 11 characters, for example SBIN0001234. You entered 9." Input kept for editing |

**Common mistakes**
- Showing a spinner for a long, measurable task. Over 10 seconds, show progress.
- Treating "no results" and "error" as the same empty state. They mean different things and need different messages.

**Exam takeaways**
- About 1 s: start showing feedback. 2–10 s: spinner. 10 s or more: percent-done (SRC-350).
- Error messages: near the field, plain words, precise, constructive, keep the input, no blame.

---

### Lesson 1.5 · S3.C.1.05 · Front-end basics: HTML5, CSS3, JavaScript/TypeScript, component frameworks (React/Angular) · `SUPPORTING` · P3 · max L2

> **Classification note.** `SUPPORTING` means this is background needed to understand the official topics. It comes from the DM job profile, not the DM syllabus bullet. It is taught here at recognition level (L2).

**Learning objectives**
- State what HTML, CSS and JavaScript each do.
- Explain what a component framework is for.

**Concept**

`[FACT · SRC-353]` MDN describes the three standard web technologies as layers: HTML "is the markup language that we use to structure and give meaning to our web content"; CSS "is a language of style rules that we use to apply styling to our HTML content"; JavaScript "is a scripting language that enables you to create dynamically updating content, control multimedia, animate images, and pretty much everything else."

`[EXPLANATION]` Remember **structure → presentation → behaviour**:

| Layer | Language | Example |
|---|---|---|
| Structure and meaning | HTML (HTML5 is the current living standard) | `<button>Transfer</button>`, `<form>`, `<label>` |
| Presentation | CSS (CSS3 modules: layout, colour, media queries) | `button { background: navy; }` |
| Behaviour | JavaScript (TypeScript adds static types and compiles to JavaScript) | Show a confirmation dialog when the button is clicked |

`[EXPLANATION]` JavaScript is embedded in a page with the `<script>` element. A **component framework** such as React or Angular lets developers build the UI from reusable components (a "PayeeCard", a "TransferForm"), each combining its markup, style and behaviour. This is how a design system's component library (Lesson 1.3) becomes code.

**Common mistakes**
- Saying CSS adds behaviour or HTML adds styling. HTML structures, CSS styles, JavaScript adds behaviour.
- Thinking TypeScript runs directly in the browser. It is compiled to JavaScript first.

**Exam takeaways**
- HTML = structure, CSS = presentation, JavaScript = behaviour (SRC-353).
- Component frameworks build interfaces from reusable components.

---

### Unit 1 comparisons

| Pair | First | Second | How to tell them apart |
|---|---|---|---|
| UI vs UX | The screen and controls | The whole experience across channels and time | Would fixing only the screen solve it? |
| Wireframe vs prototype | Static layout, low fidelity | Interactive model for testing | Can a user click through it? |
| Error prevention vs error recovery | Stops the error (constrain, validate early, confirm) | Helps after the error (clear message, fix) | Before or after the mistake? |
| Spinner vs percent-done | 2–10 s, unknown progress | 10 s or more, shows progress | How long is the wait? |
| Empty state vs error state | No content yet or no results | Something failed | Did something go wrong? |

### Unit 1 misconceptions checklist

- [ ] "UX is the visual design." No: visual design is part of UI; UX is the whole experience.
- [ ] "A design system is a style guide." It also includes reusable components and patterns.
- [ ] "Error messages should show the technical code so support can help." Users need plain language; codes can be logged.
- [ ] "Any wait needs a spinner." Under about 1 s no indicator is needed; long waits need percent-done.
- [ ] "HTML styles the page." CSS styles it.

### Banking applications `[ILLUSTRATIVE]`

- A mobile-banking team checks every new screen against the ten heuristics before release (a heuristic review).
- A loan-origination redesign starts with user flows for the branch officer and the customer, because most delays are in hand-offs (a UX problem), not in screens.
- Shared design-system components ensure "Confirm transfer" behaves identically in the app, internet banking and the branch tablet.

### Unit 1 revision summary

1. UI is one part of UX (SRC-075).
2. Ten heuristics; know feedback, consistency, error prevention and recognition over recall (SRC-340).
3. Flow → wireframe → prototype → build with reusable components; design systems give consistency and efficiency (SRC-354, SRC-356).
4. Loading: about 1 s feedback, 2–10 s spinner, 10 s or more percent-done (SRC-350). Empty states explain and offer a next step (SRC-349). Error messages are near, plain, precise, constructive and blame-free (SRC-348).
5. HTML structure, CSS presentation, JavaScript behaviour (SRC-353).

---

## Unit 2. Responsive design, accessibility and secure handling of user inputs (S3.C.2)

**Official bullet (verbatim, SRC-001):** "Responsive design, accessibility and secure handling of user inputs"

### Unit learning objectives

By the end of this unit you should be able to:

1. Explain how a responsive page adapts to screen sizes (viewport, fluid layout, flexible images, media queries, breakpoints).
2. State the four WCAG principles and the three conformance levels, and recall the main contrast ratios.
3. Choose the right accessibility technique (semantic HTML, ARIA, keyboard access, alt text, contrast).
4. Explain why user input must be validated on the server, encoded on output, and checked on upload, and how CSRF tokens protect forms.

### The big picture

```mermaid
flowchart LR
    U[User on any device and any ability] --> R[Responsive layout: fits the screen]
    U --> A[Accessible UI: perceivable, operable, understandable, robust]
    U --> I[User input: forms, uploads]
    I --> V[Server-side validation: allow-list, type, range]
    V --> P[Processing and storage]
    P --> O[Output encoding when shown again]
    I --> C[CSRF token checked for state-changing requests]
```

`[EXPLANATION]` One interface must work for every screen size (responsive), every user including people with disabilities (accessible), and must never trust what users type or upload (secure input handling). The three ideas share a bullet because all three are about the boundary between the user and the application.

---

### Lesson 2.1 · S3.C.2.01 · Responsive design: mobile-first, fluid grids, flexible images, media queries, breakpoints, viewport meta tag · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Explain what each responsive technique does.
- Write the standard viewport meta tag.

**Concept**

`[FACT · SRC-345]` The viewport meta tag `<meta name="viewport" content="width=device-width, initial-scale=1">` "tells the browser how to control the page's dimensions and scaling." Without it, mobile browsers render the page at a desktop width (about 980 px) and shrink it. `width=device-width` matches the page width to the screen; `initial-scale=1` sets a 1:1 scale.

`[FACT · SRC-345]` "Media queries are simple filters that you can apply to CSS styles" based on device features such as width, height and orientation. Breakpoints should be chosen by content, not device: "Don't define breakpoints based on device classes, or any product, brand name, or operating system." Images can be made flexible with `max-width: 100%`, so they shrink to fit their container. The source recommends picking breakpoints "by starting small, then working up": design for a small screen first, then widen until a breakpoint is needed.

`[EXPLANATION]` The techniques in one table:

| Technique | What it does |
|---|---|
| Viewport meta tag | Stops mobile browsers pretending to be a desktop screen |
| Fluid grid | Column widths in relative units (%, fr) instead of fixed pixels |
| Flexible images | `max-width: 100%` so images never overflow |
| Media query | Applies CSS only when a condition holds, for example `@media (min-width: 40em)` |
| Breakpoint | The width at which the layout changes, set where the content starts to look wrong |
| Mobile-first | Write the small-screen CSS as the default, then add `min-width` media queries for larger screens |

**Worked example** `[ILLUSTRATIVE]`

```css
/* Mobile-first: one column by default */
.accounts { display: grid; grid-template-columns: 1fr; }
/* From 48em (about tablet width) upward: two columns */
@media (min-width: 48em) { .accounts { grid-template-columns: 1fr 1fr; } }
```

Reading note: the first rule applies everywhere. The `@media` rule adds a second column only when the screen is at least 48em wide.

**Common mistakes**
- Building separate fixed-width sites per device instead of one fluid layout.
- Choosing breakpoints from a list of phone models. Choose them where the content breaks.
- Forgetting the viewport tag, so the "responsive" CSS never takes effect on phones.

**Exam takeaways**
- Viewport tag: `width=device-width, initial-scale=1`.
- Mobile-first = small-screen styles first, `min-width` media queries to enhance.
- Breakpoints are set by content, not device brands (SRC-345).

---

### Lesson 2.2 · S3.C.2.02 · Accessibility: WCAG principles (perceivable, operable, understandable, robust), conformance levels A/AA/AAA · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Name the four WCAG principles (POUR).
- Explain the three conformance levels and recall the contrast ratios.

**Concept**

`[FACT · SRC-025]` The Web Content Accessibility Guidelines (WCAG) 2.2 became a W3C Recommendation on 12 December 2024 `[VERSIONED as of 2026-12-05]`. Its principles include: **Perceivable** – "Information and user interface components must be presentable to users in ways they can perceive"; **Operable** – "User interface components and navigation must be operable"; **Understandable** – "Information and the operation of the user interface must be understandable."

`[FACT · SRC-025]` The fourth principle, **Robust**, means content must be robust enough to be interpreted reliably by a wide variety of user agents, including assistive technologies such as screen readers. (Wording checked on 5 Dec 2026 in review against W3C's WCAG material as quoted by the GOV.UK Service Manual.)

`[FACT · SRC-025]` WCAG defines three conformance levels: A (lowest), AA and AAA (highest). Examples of success criteria and their levels:

| Success criterion | Level | Requirement (from SRC-025) |
|---|---|---|
| 1.1.1 Non-text content | A | Non-text content has a text alternative serving the same purpose |
| 1.4.1 Use of colour | A | Colour is not the only visual means of conveying information |
| 2.1.1 Keyboard | A | All functionality operable through a keyboard interface |
| 3.3.1 Error identification | A | The item in error is identified and the error described in text |
| 1.4.3 Contrast (minimum) | AA | Text contrast at least **4.5:1**; large text at least **3:1** |
| 1.4.10 Reflow | AA | Usable without two-dimensional scrolling at a width of 320 CSS pixels |
| 2.4.7 Focus visible | AA | A visible keyboard focus indicator |
| 1.4.6 Contrast (enhanced) | AAA | Text contrast at least **7:1**; large text at least 4.5:1 |

`[FACT · SRC-025]` Conformance is cumulative: "For Level AA conformance, the web page satisfies all the Level A and Level AA success criteria", and Level AAA requires all A, AA and AAA criteria (conformance requirement 5.2.1; wording checked on 5 Dec 2026 in review against W3C's Understanding Conformance page). `[EXPLANATION]` Organisations and regulators most often target **AA**.

**Worked example** `[ILLUSTRATIVE]` Grey text on a white background measures 3.2:1. For normal-size body text this fails AA (needs 4.5:1). For large headings (18 pt, or 14 pt bold) it passes AA (needs 3:1). To pass AAA for body text, it would need 7:1.

**Common mistakes**
- Thinking AAA is the usual legal target. AA is the common target; AAA is not achievable for all content.
- Mixing up the principles. Remember POUR: Perceivable, Operable, Understandable, Robust.

**Exam takeaways**
- POUR; levels A < AA < AAA.
- Contrast: 4.5:1 normal text and 3:1 large text at AA; 7:1 at AAA.

---

### Lesson 2.3 · S3.C.2.03 · Accessibility techniques: semantic HTML, ARIA, keyboard navigation, alt text, colour contrast, screen readers · `IMPLIED` · P2 · max L2

**Learning objectives**
- Choose the right technique for an accessibility problem.
- State the first rule of ARIA.

**Concept**

`[FACT · SRC-347]` The W3C notes on using ARIA set out rules of use. First rule: if you can use a native HTML element or attribute with the semantics and behaviour you need already built in, use it instead of adding ARIA to another element. Second: "Do not change native semantics, unless you really have to." Third: "All interactive ARIA controls must be usable with the keyboard." Fourth: "Do not use role="presentation" or aria-hidden="true" on a focusable element." `[VERSIONED as of 2026-12-05]` That W3C note is now marked as a discontinued draft kept for reference; current guidance is the ARIA Authoring Practices Guide.

`[EXPLANATION]` The main techniques:

| Technique | What it solves | Example |
|---|---|---|
| Semantic HTML | Screen readers and keyboards understand real elements | Use `<button>`, not a clickable `<div>`; `<label for>` on form fields; proper heading order |
| ARIA (Accessible Rich Internet Applications) attributes | Adds roles, states and names where HTML has no native element | `aria-expanded="true"` on a menu toggle; `aria-live` region for a new chat message |
| Keyboard navigation | Users who cannot use a mouse | Every control reachable with Tab, activated with Enter or Space, visible focus |
| Alternative text | Images understood without sight | `alt="Bar chart: spending up 12% in March"`; decorative image gets `alt=""` |
| Colour contrast and not colour alone | Low vision, colour blindness | Error shown in red **and** with an icon and text |
| Screen-reader testing | Checks the whole result | Test with a real screen reader, not only an automated checker |

**Worked example** `[ILLUSTRATIVE]` A chat assistant shows a new answer without moving focus. Blind users never hear it. Fix: put the message list in an `aria-live="polite"` region so screen readers announce new text, and keep the "Send" control a real `<button>`.

**Common mistakes**
- Adding ARIA everywhere. Native HTML first; wrong ARIA can make things worse.
- `alt="image"` or a file name as alt text. Alt text should convey the image's purpose.
- Hiding the focus outline for looks. Keyboard users then cannot see where they are.

**Exam takeaways**
- First rule of ARIA: use native HTML elements when they exist (SRC-347).
- Keyboard access, meaningful alt text, sufficient contrast, and never colour alone.

---

### Lesson 2.4 · S3.C.2.04 · Secure handling of user inputs: server-side validation, output encoding, sanitisation, file-upload checks, CSRF tokens · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Explain why server-side validation is essential even when the browser validates.
- Distinguish validation, output encoding and sanitisation.
- List file-upload checks and explain what a CSRF token does.

**Validation**

`[FACT · SRC-351]` Validate both "syntax (the expected type and format) and semantics (whether the value makes sense for the operation)." Use an allow-list: "Define what the application accepts and reject values outside those rules. Do not try to recognize every malicious string." "Validate on the server even when the browser checks the same fields": client-side validation is bypassable and is for quick feedback only. Validation does not by itself make data safe for every use: use "parameterized queries for SQL and context-aware output encoding to prevent cross-site scripting (XSS)."

**Output encoding and sanitisation**

`[FACT · SRC-355]` Output encoding converts untrusted input "into a safe form" for the place where it is displayed, and the correct encoding depends on the context, because "browsers parse HTML, JS, URLs, and CSS differently." When users must be allowed to author HTML, encoding would break it, so the HTML is sanitised instead (OWASP recommends the DOMPurify library). Many frameworks auto-escape output by default; escape hatches such as React's `dangerouslySetInnerHTML` without sanitisation reintroduce risk.

**File uploads**

`[FACT · SRC-342]` OWASP file-upload advice includes: an allow-list of extensions; do not trust the Content-Type header, because it can be spoofed; check the file signature, but not on its own; rename files to an application-generated name; set a size limit; store files outside the webroot or on a different server; scan with antivirus or a sandbox; and only allow authorised users to upload.

**CSRF tokens**

`[FACT · SRC-352]` Cross-site request forgery "tricks an authenticated user's web browser into performing an unwanted action on a trusted site." In the synchronizer-token pattern, the server issues a token that is unique per user session and verifies "the existence and validity of the token" in each state-changing request. SameSite cookies help as defence in depth but do not replace a CSRF defence. Do not use GET requests for state-changing operations. (The full attack mechanics are taught in M18.)

`[EXPLANATION]` Three ideas students mix up:

| Control | When | What it does |
|---|---|---|
| Validation | On input, on the server | Rejects data that is the wrong type, format or range |
| Sanitisation | On input or before output | Removes or neutralises dangerous parts while keeping allowed content (for example, allowed HTML tags) |
| Output encoding | On output, for its context | Turns special characters into harmless text so the browser shows them instead of running them |

**Worked example (L4 analysis)** `[ILLUSTRATIVE]`

A complaint form checks in JavaScript that "amount" is a number. An attacker sends the request directly with a script tag in the "description" field. What went wrong, and what fixes it?

1. Client-side checks were the only checks. Fix: validate type and length on the server (allow-list).
2. The description is later shown to a staff member. Fix: HTML-encode it on output (or sanitise if rich text is needed).
3. The form changes data. Fix: require a CSRF token tied to the session.
4. An attached "receipt.pdf" is really a script. Fix: extension allow-list, signature check, rename, store outside webroot, scan.

**Common mistakes**
- "The browser already validates, so the server need not." Client checks are bypassable (SRC-351).
- "Validation prevents XSS." Validation reduces risk; context-aware output encoding is the main XSS defence (SRC-355).
- "Check the Content-Type header to verify the file type." It can be spoofed (SRC-342).

**Exam takeaways**
- Validate on the server with an allow-list; encode on output for the right context; sanitise when rich HTML is allowed.
- File uploads: allow-list, do not trust Content-Type, rename, limit size, store outside webroot, scan.
- CSRF token: unpredictable, per session, verified on every state-changing request.

---

### Unit 2 comparisons

| Pair | First | Second | How to tell them apart |
|---|---|---|---|
| Responsive vs adaptive thinking | One fluid layout that adapts with media queries | Separate fixed layouts per device | One codebase, fluid units |
| AA vs AAA contrast | 4.5:1 normal, 3:1 large | 7:1 normal, 4.5:1 large | Which level? |
| Semantic HTML vs ARIA | Native element with built-in behaviour | Attributes added when no native element fits | Native first |
| Validation vs output encoding | Input side: reject bad data | Output side: make data harmless where shown | Which direction is the data going? |
| Client-side vs server-side validation | Fast feedback, bypassable | The real security check | Can the user skip it? |

### Unit 2 misconceptions checklist

- [ ] "Mobile-first means mobile-only." It means small screens are the default and larger screens are enhanced.
- [ ] "WCAG AAA is the normal target." AA is the usual target.
- [ ] "More ARIA is more accessible." Native HTML first.
- [ ] "Input validation alone stops XSS and SQL injection." Encoding and parameterised queries are needed too.
- [ ] "A file named .pdf is a PDF." Check signature, rename, scan.

### Banking applications `[ILLUSTRATIVE]`

- Internet banking pages tested at 320 CSS pixels wide (WCAG reflow) so customers on small phones can still complete payments.
- One-time-password screens that announce the countdown to screen-reader users and let keyboard users resend.
- Loan-document uploads restricted to PDF and JPG by allow-list, renamed, size-limited and virus-scanned before an officer opens them.

### Unit 2 revision summary

1. Viewport tag, fluid grids, flexible images, media queries, content-based breakpoints, small-screen first (SRC-345).
2. POUR; A < AA < AAA; contrast 4.5:1 and 3:1 (AA), 7:1 (AAA) (SRC-025).
3. Native HTML before ARIA; keyboard operable; meaningful alt text; never colour alone (SRC-347, SRC-025).
4. Server-side allow-list validation; context-aware output encoding; sanitise rich HTML; file-upload checks; CSRF tokens (SRC-351, SRC-355, SRC-342, SRC-352).

---

## Unit 3. Presentation of AI-generated responses, citations, alerts and human-approval steps (S3.C.3)

**Official bullet (verbatim, SRC-001):** "Presentation of AI-generated responses, citations, alerts and human-approval steps"

### Unit learning objectives

By the end of this unit you should be able to:

1. Design how an AI answer is shown: streaming, clear AI labelling, disclaimers and uncertainty.
2. Explain how citations link an answer to its source passages and why that matters.
3. Design feedback capture that is useful for evaluation.
4. Design alerts that are actionable and avoid alert fatigue.
5. Design human-approval steps (approve, reject, edit; maker-checker) with an audit trail.

### The big picture

```mermaid
flowchart TD
    Q[User asks] --> M[Model generates answer, often from retrieved documents]
    M --> S[Stream text as it arrives]
    S --> L[Label it as AI-generated; show limits and uncertainty]
    L --> C[Attach citations to source passages]
    C --> F[Capture feedback: thumbs up/down, corrections]
    M --> P{Does the answer lead to an action with real impact?}
    P -- yes --> H[Human approval: approve / reject / edit; maker-checker]
    H --> T[Audit trail: who, what, when, decision]
    M --> A[Events and risks raise alerts with severity and a next step]
```

`[EXPLANATION]` An AI answer is not just text on a screen. The interface tells the user that it is AI-generated, how far to trust it, where it came from, how to give feedback and, when the answer would trigger an action, who must approve it.

---

### Lesson 3.1 · S3.C.3.01 · Presenting AI-generated responses: streaming display, clear AI labelling, disclaimers, uncertainty indication · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Explain why AI answers are streamed and how to display a stream.
- Explain clear AI labelling, disclaimers and uncertainty indication, and when each helps.

**Streaming display**

`[FACT · SRC-103]` A model API can return a response incrementally as server-sent events: a start event, a series of content deltas that each add text, and a final stop event. Errors can also arrive in the middle of the stream. (`[VERSIONED as of 2026-12-05]` The event names `message_start`, `content_block_delta` and `message_stop` are Anthropic's; other providers use different names for the same idea.)

`[EXPLANATION]` Streaming improves **perceived** speed: the first words appear in a second or two instead of after the full answer is ready. The interface must therefore handle: a "thinking" or typing indicator before the first token, text that grows in place, a Stop button, and an error that arrives half-way (keep the partial text, mark it as incomplete, offer Retry). This is heuristic 1, visibility of system status (Lesson 1.2), applied to AI.

**Clear AI labelling and disclaimers**

`[FACT · SRC-341]` The Microsoft Research guidelines for human-AI interaction (Amershi et al., CHI 2019; 18 guidelines) begin with G1 "Make clear what the system can do" and G2 "Make clear how well the system can do what it can do." Others include G11 "Make clear why the system did what it did" and G9 "Support efficient correction."

`[FACT · SRC-357]` Google's People + AI Guidebook advises: "Communicate the product's capabilities and limitations clearly to set expectations, and do this early." Users "shouldn't implicitly trust your AI system in all circumstances, but rather calibrate their trust correctly."

`[EXPLANATION]` In practice: label AI-generated content visibly ("AI-generated answer"), say what the assistant can and cannot do at the start, and add a short, specific disclaimer where the stakes are high ("This summary may contain errors. Check the cited circular before advising a customer."). Specific disclaimers help; a generic wall of legal text at the bottom of every answer is ignored.

**Uncertainty indication**

`[FACT · SRC-357]` "Numeric confidence indicators are risky because they presume your users have a good baseline understanding of probability." If categories are used (for example high / medium / low), teams must think carefully about the cut-offs and "clearly indicate what action a user should take under each category of confidence." Confidence displays should be left out if they do not change user decisions.

`[EXPLANATION]` Other ways to show uncertainty: let the model say "I could not find this in the documents" (abstaining), show which parts are supported by citations, and highlight unsupported statements. Hallucination (M09) is the reason all of this matters: a fluent answer can still be wrong.

**Worked example (L4 design decision)** `[ILLUSTRATIVE]`

A branch-staff assistant answers questions about deposit rules from internal circulars. Which design is best?

| Option | Assessment |
|---|---|
| Show the full answer only when complete, no label | Slow perceived response; users may think it is an official answer |
| Stream the answer; label "AI-generated, check sources"; show citations; when no source is found, say so instead of guessing | Best: fast feedback, clear origin, verifiable, honest about gaps |
| Stream the answer with "Confidence: 0.83" after every sentence | Numeric confidence is hard to interpret and does not tell staff what to do (SRC-357) |

**Common mistakes**
- Treating streaming as a model-quality feature. It changes when text is shown, not what the model knows.
- Showing raw probabilities as "confidence" with no guidance on what to do.
- Hiding the AI label to make the product feel more natural.

**Exam takeaways**
- Stream for perceived speed; handle partial failures (SRC-103).
- Label AI content clearly and state capabilities and limits early (SRC-341, SRC-357).
- Prefer actionable categories or "not found" over raw numeric confidence (SRC-357).

---

### Lesson 3.2 · S3.C.3.02 · Citations: linking answers to source documents and passages · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Explain what a citation in an AI answer contains and why it is shown.

**Concept**

`[FACT · SRC-059]` RAG combines a model with a retrievable document index, which helps answers to be based on retrieved passages. Showing those passages to the user is what a citation does.

`[FACT · SRC-346]` `[VERSIONED as of 2026-12-05]` As one provider's example, Anthropic's citations feature returns "the exact passages that support each claim, so you can verify answers and surface sources to your users." Each cited block carries the quoted text and its location in the supplied documents: a character range for plain text, a page range for PDFs, or a content-block range for custom content, plus the document index and title. The documentation states the quoted text is extracted directly, so the pointers are valid references into the supplied documents.

`[EXPLANATION]` A good citation display, whatever the provider:

| Element | Purpose |
|---|---|
| Marker next to the claim, for example [1] | Shows which sentence the source supports |
| Document title and section or page | Lets the user find it |
| The quoted passage, shown on click or hover | Lets the user check the claim in seconds |
| Link to the original document | Lets the user read the context |

`[EXPLANATION]` A citation proves that a passage exists and was used. It does **not** prove that the passage supports the claim correctly; that is checked by groundedness testing (M20). Users and testers should still read the cited passage.

**Worked example** `[ILLUSTRATIVE]` "The minimum balance for this account is ₹1,000 [1]." Clicking [1] opens "Circular 14/2026, para 3.2: 'The minimum average monthly balance shall be ₹1,000.'" The officer can confirm in five seconds.

**Common mistakes**
- Citing a whole document without a passage. Users cannot verify quickly.
- Assuming a citation guarantees a correct answer.

**Exam takeaways**
- Citations link each claim to a specific passage in a source document so users can verify it (SRC-346).
- Citations support verification; they do not replace it.

---

### Lesson 3.3 · S3.C.3.05 · User feedback capture (thumbs up/down, corrections) for evaluation · `IMPLIED` · P2 · max L2

**Learning objectives**
- Distinguish implicit and explicit feedback.
- Design feedback controls that produce useful evaluation data.

**Concept**

`[FACT · SRC-341]` Guideline G15 is "Encourage granular feedback"; G9 is "Support efficient correction."

`[EXPLANATION]` Two kinds of feedback:

| Kind | Example | Use |
|---|---|---|
| Explicit | Thumbs up / down, a reason chosen from a list, an edited answer | Labelled examples for evaluation and golden datasets |
| Implicit | User copied the answer, re-asked the same question, abandoned the chat | Signals at scale, but harder to interpret |

`[EXPLANATION]` Good practice: make feedback one tap; after a thumbs-down, offer short reasons (wrong, out of date, no source, unsafe); let users submit a correction; tell users what is collected and why; never feed raw feedback straight back into a model without review. In a bank, a thumbs-down with "wrong rule" plus the cited circular becomes a test case for regression testing (M20).

**Common mistakes**
- Collecting only thumbs ratings. Without a reason or correction they are hard to act on.
- Using feedback to retrain automatically with no review. Feedback can be wrong or malicious.

**Exam takeaways**
- Explicit (ratings, corrections) vs implicit (behaviour) feedback.
- Granular feedback (G15) turns user reactions into evaluation data.

---

### Lesson 3.4 · S3.C.3.03 · Alerts: severity levels, actionable notifications, alert fatigue · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Explain severity levels and what makes an alert actionable.
- Explain alert fatigue and how to avoid it.

**Concept**

`[FACT · SRC-344]` Google's Site Reliability Engineering book says: "Every page should be actionable," and "If a page merely merits a robotic response, it shouldn't be a page." "When pages occur too frequently, employees second-guess, skim, or even ignore incoming alerts." It distinguishes pages (urgent, a person must act now), tickets, and email alerts, which "tend to easily become overrun with noise."

`[EXPLANATION]` The same rules apply to alerts shown to business users of an AI system (for example a fraud-risk flag shown to a branch officer):

| Design rule | Meaning |
|---|---|
| Severity levels | For example Critical, High, Medium, Low (or Info), each with a defined response |
| Actionable | The alert says what happened, why it matters and what to do next, with a link to do it |
| Route by severity | Critical interrupts; low severity goes to a queue or daily summary |
| Tune thresholds | Too many false alarms train users to ignore alerts |
| Deduplicate and group | One alert per incident, not fifty |

`[EXPLANATION]` **Alert fatigue** is the state in which people receive so many alerts, many of them unimportant or false, that they stop paying attention and miss the real ones. Colour alone must not carry severity (WCAG, Lesson 2.2): use text and icons too.

**Worked example** `[ILLUSTRATIVE]` A transaction-monitoring screen raised 400 "possible fraud" alerts a day, 97% of them false. Officers began bulk-closing them. The redesign: three severities with clear thresholds, an explanation of the triggering pattern, a one-click "freeze card" action on critical alerts, and low-severity items moved to a daily digest.

**Common mistakes**
- Treating every event as critical. If everything is urgent, nothing is.
- Alerts that state a metric ("score 0.91") without saying what to do.

**Exam takeaways**
- Alerts need severity, a clear next action and routing by severity (SRC-344).
- Too many non-actionable alerts cause alert fatigue, and real alerts get missed.

---

### Lesson 3.5 · S3.C.3.04 · Human-approval steps: approve/reject/edit flows, maker-checker, audit trail · `EXPLICIT` · P1 · max L4 · banking context

**Learning objectives**
- Design an approve / reject / edit flow for an AI-proposed action.
- Explain maker-checker (dual control) and why the checker must be a different person.
- Say what an audit trail must record.

**Concept**

`[FACT · SRC-041]` OWASP's guidance on excessive agency in LLM applications: "Utilise human-in-the-loop control to require a human to approve high-impact actions before they are taken." Authorisation should be enforced in downstream systems rather than relying on the model to decide whether an action is allowed.

`[FACT · SRC-085]` Agents may pause at checkpoints, "returning to the human for further information or judgement."

`[FACT · SRC-343]` `[VERSIONED as of 2026-12-05]` As one example of how banking software describes it, Oracle's treasury product documentation describes maker-checker as "dual control methodology, wherein every operation performed has to be authorized by another user with the requisite rights."

`[FACT · SRC-142]` RBI's own guidance uses the same control: its Master Circular on Customer Service for UCBs describes a maker-checker process for branch-requested transactions, in which one employee inputs and another checks.

`[EXPLANATION]` In maker-checker, the **maker** creates or proposes a transaction or change; the **checker**, a different authorised person, reviews it and approves or rejects it. The rule that maker and checker must be different people stops one person (or one compromised account) from completing a sensitive action alone. When an AI drafts an action, the AI is effectively the maker's assistant; a human still makes and checks.

**The approval screen**

`[EXPLANATION]` A good approval step shows:

| Element | Why |
|---|---|
| The proposed action in plain words and its consequences | The approver must understand what will happen (G16 "Convey the consequences of user actions", SRC-341) |
| The evidence: inputs, sources, model reasoning summary | So the approver can judge, not rubber-stamp |
| Three choices: Approve, Reject (with reason), Edit then approve | Edit lets a human fix a nearly-right draft |
| Who can approve | Role-based; maker cannot be checker |
| Audit trail entry | Who proposed, who approved or rejected, what was changed, when, and why |

`[EXPLANATION]` An **audit trail** is a record of who did what, when and with what result, kept so that it can be reviewed later and cannot be silently changed. (Tamper-evident logging is taught in M19.)

**Worked example (L4)** `[ILLUSTRATIVE]`

An AI assistant drafts a waiver of a ₹2,500 late fee after reading a customer's complaint.

1. The assistant shows: "Proposed: waive late fee ₹2,500 on loan A/c ending 4417. Reason: payment delayed by bank-side outage on 12 Nov (source: incident note INC-882)."
2. Officer A (maker) edits the reason and submits.
3. Officer B (checker), with waiver rights, sees the draft, the original complaint and the incident note, and approves.
4. The log records: AI draft text, A's edits, A's submit time, B's approval time and both user IDs.

If Officer A tried to approve their own submission, the system would block it.

**Common mistakes**
- Showing only "Approve?" with no evidence. That produces rubber-stamping.
- Letting the same user make and check.
- Logging only the final decision, not the AI draft and the human edits.

**Exam takeaways**
- High-impact AI actions need human approval before execution (SRC-041).
- Maker-checker = dual control: a different authorised person approves (SRC-142, SRC-343).
- Approval UI: action, consequences, evidence, approve / reject / edit, audit trail.

---

### Unit 3 comparisons

| Pair | First | Second | How to tell them apart |
|---|---|---|---|
| Streaming vs non-streaming | Text appears as generated | Whole answer at once | When does the user see the first word? |
| Disclaimer vs uncertainty indicator | Standing statement of limits | Per-answer signal of how far to trust it | General or per answer? |
| Citation vs groundedness check | Shows which passage was used | Tests whether the passage supports the claim | Display vs verification |
| Explicit vs implicit feedback | User deliberately rates or corrects | Inferred from behaviour | Did the user mean to give it? |
| Page (critical alert) vs ticket | Needs action now | Needs action, not urgently | Urgency |
| Maker vs checker | Creates or proposes | Independently approves or rejects | Must be different people |

### Unit 3 misconceptions checklist

- [ ] "Streaming makes the model faster." It shows text earlier; total generation time is similar.
- [ ] "A numeric confidence score always helps." It often confuses users (SRC-357).
- [ ] "If there is a citation, the answer is correct." The passage may not support the claim.
- [ ] "More alerts mean more safety." Too many cause alert fatigue (SRC-344).
- [ ] "Human approval means any human can click OK." The approver must be authorised and different from the maker, and see the evidence.

### Banking applications `[ILLUSTRATIVE]`

- A circular-search assistant for branch staff that streams answers, cites paragraph numbers and says "not found in current circulars" instead of guessing.
- A credit-memo drafting tool where the AI draft is the maker's starting point and a sanctioning authority acts as checker, with every edit logged.
- A fraud dashboard with three alert severities, each with a one-click next step, and low-severity items in a daily digest.

### Unit 3 revision summary

1. Stream, label as AI, state capabilities and limits, show uncertainty in actionable form (SRC-103, SRC-341, SRC-357).
2. Citations link claims to exact passages so users can verify (SRC-346, SRC-059).
3. Capture granular explicit feedback and corrections for evaluation (SRC-341).
4. Alerts: severity, actionable, routed; avoid alert fatigue (SRC-344).
5. Human approval for high-impact actions; maker-checker dual control; full audit trail (SRC-041, SRC-343, SRC-085).

---

## Module M15 final revision sheet (one page)

| Topic | Remember |
|---|---|
| UI vs UX | UI = interface; UX = whole experience; usability is a quality of the UI |
| Heuristics | Feedback (visibility of status), consistency, error prevention, recognition over recall, plus six more |
| Design artefacts | Flow → wireframe → prototype → build with design-system components |
| Waiting | About 1 s feedback; 2–10 s spinner; 10 s or more percent-done |
| Empty / error states | Explain status, offer a next step; errors near the field, plain, precise, constructive |
| Front end | HTML structure, CSS presentation, JavaScript behaviour; components |
| Responsive | Viewport tag, fluid grid, flexible images, media queries, content-based breakpoints, small-screen first |
| WCAG | POUR; A < AA < AAA; 4.5:1 and 3:1 at AA; 7:1 at AAA |
| Techniques | Native HTML first, ARIA when needed, keyboard, alt text, never colour alone |
| Input security | Server-side allow-list validation; context-aware output encoding; sanitise rich HTML; upload checks; CSRF tokens |
| AI answers | Stream; label; state limits; actionable uncertainty; abstain when unsupported |
| Citations | Claim → exact passage → verify |
| Feedback | Explicit and implicit; granular; reviewed before use |
| Alerts | Severity, action, routing; avoid fatigue |
| Human approval | Approve / reject / edit; maker ≠ checker; audit trail |

## Sources cited in this module

All IDs resolve in `academic-handoff/source_register.csv` or, for SRC-340 onward, in `m15_source_additions.csv` (pending merge into the register). New sources were read through a web-fetch tool that returns an extract; see each row's notes.

| ID | Source | Used for |
|---|---|---|
| SRC-001 | SBI advertisement CRPD/SCO/2026-27/31 | Bullet texts, exam facts |
| SRC-025 | W3C, WCAG 2.2 | Principles, levels, success criteria |
| SRC-041 | OWASP, LLM06:2025 Excessive Agency | Human approval of high-impact actions |
| SRC-059 | Lewis et al., Retrieval-Augmented Generation | RAG recap, citations |
| SRC-075 | Nielsen Norman Group, The Definition of User Experience | UI vs UX |
| SRC-085 | Anthropic, Building effective AI agents | Human checkpoints |
| SRC-103 | Anthropic, Streaming messages | Streaming display |
| SRC-108 | Anthropic, Reduce hallucinations | Hallucination recap |
| SRC-340 | Nielsen Norman Group, 10 Usability Heuristics | Heuristics |
| SRC-341 | Amershi et al. (Microsoft Research), Guidelines for Human-AI Interaction | AI labelling, feedback, consequences |
| SRC-342 | OWASP, File Upload Cheat Sheet | Upload checks |
| SRC-142 | RBI, Master Circular on Customer Service (UCBs), 2015 | Maker-checker as an RBI-described banking control |
| SRC-343 | Oracle, Maker-Checker (banking treasury documentation) | Maker-checker definition |
| SRC-344 | Google, SRE book chapter 6, Monitoring Distributed Systems | Actionable alerts, alert fatigue |
| SRC-345 | web.dev, Responsive web design basics | Responsive techniques |
| SRC-346 | Anthropic, Citations | Citation structure (one provider's example) |
| SRC-347 | W3C, Notes on ARIA Use in HTML | Rules of ARIA use |
| SRC-348 | Nielsen Norman Group, Error-Message Guidelines | Error messages |
| SRC-349 | Nielsen Norman Group, Designing Empty States in Complex Applications | Empty states |
| SRC-350 | Nielsen Norman Group, Progress Indicators | Loading states |
| SRC-351 | OWASP, Input Validation Cheat Sheet | Validation |
| SRC-352 | OWASP, CSRF Prevention Cheat Sheet | CSRF tokens |
| SRC-353 | MDN, What is JavaScript? | HTML, CSS, JavaScript layers |
| SRC-354 | Nielsen Norman Group, Design Systems 101 | Design systems |
| SRC-355 | OWASP, Cross Site Scripting Prevention Cheat Sheet | Output encoding, sanitisation |
| SRC-356 | Nielsen Norman Group, Wireflows | Wireframes, flows |
| SRC-357 | Google PAIR, People + AI Guidebook: Explainability + Trust | Limits, trust calibration, confidence display |
