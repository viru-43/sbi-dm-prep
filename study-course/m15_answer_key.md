# Module M15: answer key and explanations

**Status:** Reviewed 2026-12-05 (Claude (delegated review for Virendra)): 22 items APPROVED, 0 RETIRED (none), 0 kept DRAFT_FOR_REVIEW. All items stay inactive (active=false). Do not open this file until you have answered the whole set.

**Version:** m15 v1 (5 Dec 2026).

**How to read it.** Each entry gives the keyed answer for the 5-option form and for the 4-option form (`options_4` in the question file), the explanation with source IDs, why each wrong option is wrong, and the lesson to revisit. Source IDs resolve in the source register.

**After checking:** tag each miss with one error tag (CONCEPT_GAP, CONFUSION_BETWEEN_SIMILAR_TERMS, MISREAD_QUESTION, CALCULATION_SLIP, TIME_PRESSURE_GUESS, OVERTHINKING_CHANGED_CORRECT, OUT_OF_SYLLABUS_UNKNOWN) and re-read the named lesson before re-trying.

## PS-M15-U1: Unit 1: Basic user-interface and user-experience concepts

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-13000 | S3.C.1.04 | E | A | D1 / L1 |
| 2 | IT-13001 | S3.C.1.05 | B | A | D1 / L1 |
| 3 | IT-13002 | S3.C.1.01 | A | A | D1 / L2 |
| 4 | IT-13003 | S3.C.1.03 | E | D | D1 / L2 |
| 5 | IT-13004 | S3.C.1.02 | C | B | D2 / L2 |
| 6 | IT-13005 | S3.C.1.04 | B | D | D2 / L2 |
| 7 | IT-13006 | S3.C.1.02 | E | C | D3 / L3 |
| 8 | IT-13007 | S3.C.1.01 | E | A | D3 / L4 |

### 1. IT-13000 · S3.C.1.04 · conceptual · D1 / L1 · FOUNDATION

**Question.** According to Nielsen Norman Group guidance, which loading indicator suits a process that usually takes 30 seconds?

- A. No indicator, only a final result
- B. A looped spinner animation
- C. A blank screen with a timer hidden
- D. A static "please wait" icon only
- E. A percent-done progress indicator

**Answer: E** (4-option form: A). A percent-done progress indicator

**Explanation.** Looped animations suit actions of about 2 to 10 seconds; "percent-done progress indicators should be used for longer processes that take 10 or more seconds" (SRC-350).

**Why the other options are wrong:**
- A: Any action over about 1 second should show a progress indicator.
- B: Spinners are recommended for roughly 2 to 10 seconds, not 30.
- C: A hidden timer gives the user no feedback at all.
- D: A static icon does not show that progress is being made or how much remains.

**Sources:** SRC-350. **Revisit:** m15_learning_notes.md Lesson 1.4.

### 2. IT-13001 · S3.C.1.05 · conceptual · D1 / L1 · FOUNDATION

**Question.** In a web page, which technology is mainly responsible for dynamic behaviour, such as showing a confirmation dialog when a button is clicked?

- A. XML data documents
- B. JavaScript code
- C. CSS style sheets
- D. SQL database queries
- E. HTML markup

**Answer: B** (4-option form: A). JavaScript code

**Explanation.** MDN describes HTML as structure, CSS as styling and JavaScript as the scripting language that creates dynamically updating content and behaviour (SRC-353).

**Why the other options are wrong:**
- A: XML is a data format, not the page's behaviour layer.
- C: CSS applies styling and layout.
- D: SQL queries databases; it does not run in the page.
- E: HTML structures and gives meaning to content.

**Sources:** SRC-353. **Revisit:** m15_learning_notes.md Lesson 1.5.

### 3. IT-13002 · S3.C.1.01 · conceptual · D1 / L2 · FOUNDATION

**Question.** Which statement best describes the relationship between user interface (UI) and user experience (UX)?

- A. The UI is one part of the UX, which covers the user's whole interaction with the organisation
- B. UX is measured only after release, while UI is designed only before release
- C. UX is the visual styling of screens, while UI covers the back-end services and databases that supply data to those screens
- D. UI and UX are two names for the same thing, used by designers and developers respectively
- E. UI covers mobile apps and UX covers websites, so each channel has one of them

**Answer: A** (4-option form: A). The UI is one part of the UX, which covers the user's whole interaction with the organisation

**Explanation.** User experience "encompasses all aspects of the end-user's interaction with the company, its services, and its products", and the source stresses distinguishing the total experience from the user interface, which is one part of it (SRC-075).

**Why the other options are wrong:**
- B: Both are designed and evaluated before and after release; timing does not separate them.
- C: Visual styling belongs to the UI; back-end services are neither UI nor UX by definition.
- D: The source explicitly says the two must be distinguished.
- E: Both apply to every channel; they are not split by channel.

**Sources:** SRC-075. **Revisit:** m15_learning_notes.md Lesson 1.1.

### 4. IT-13003 · S3.C.1.03 · conceptual · D1 / L2 · FOUNDATION

**Question.** What does a design system mainly provide to a product team?

- A. A low-fidelity sketch of where elements sit on a single page, without styling
- B. A clickable model of one new feature that is tested with real users before any code is written
- C. A diagram of the steps a user takes to complete one task across several screens
- D. A record of which users approved each screen design and when they approved it
- E. A shared set of standards, reusable components and patterns that keep screens consistent

**Answer: E** (4-option form: D). A shared set of standards, reusable components and patterns that keep screens consistent

**Explanation.** "A design system is a complete set of standards intended to manage design at scale using reusable components and patterns"; it brings consistency and efficiency (SRC-354).

**Why the other options are wrong:**
- A: That is a wireframe, which shows page-level layout (SRC-356).
- B: That is a prototype.
- C: That is a user flow (flowchart of a task).
- D: An approval record is project governance, not a design system.

**Sources:** SRC-354, SRC-356. **Revisit:** m15_learning_notes.md Lesson 1.3.

### 5. IT-13004 · S3.C.1.02 · conceptual · D2 / L2 · FOUNDATION

**Question.** In Nielsen's usability heuristics, what does "recognition rather than recall" ask designers to do?

- A. Use the same words and actions for the same meaning on every screen of the product
- B. Keep users informed about what is happening through timely feedback after each action
- C. Make elements, actions and options visible so users choose instead of remembering
- D. Hide advanced shortcuts so that novice users are not distracted by them
- E. Ask users to recall a password and a security answer before every sensitive action

**Answer: C** (4-option form: B). Make elements, actions and options visible so users choose instead of remembering

**Explanation.** Heuristic 6 is "Minimize the user's memory load by making elements, actions, and options visible" (SRC-340), for example picking a saved payee instead of retyping an account number.

**Why the other options are wrong:**
- A: That describes consistency and standards (heuristic 4).
- B: That describes visibility of system status (heuristic 1).
- D: Shortcuts relate to flexibility and efficiency of use (heuristic 7).
- E: This increases memory load; it is a security step, not the heuristic.

**Sources:** SRC-340. **Revisit:** m15_learning_notes.md Lesson 1.2.

### 6. IT-13005 · S3.C.1.04 · application · D2 / L2 · STANDARD

**Question.** A user enters a mobile number with 9 digits. Which error message best follows NN/g error-message guidelines?

- A. In a pop-up: "You made a mistake. Please be more careful when entering details."
- B. Next to the field: "Mobile number needs 10 digits; you entered 9." The entered digits stay editable
- C. Next to the field, in red only with no text, the field border changes colour
- D. At the bottom of the page: "Something went wrong. Please try again later."
- E. At the top of the page: "Error 4021: invalid input." The form is cleared so the user can start again

**Answer: B** (4-option form: D). Next to the field: "Mobile number needs 10 digits; you entered 9." The entered digits stay editable

**Explanation.** Good error messages appear close to the source, use plain language, describe the problem precisely, offer a remedy, preserve the user's input and do not blame the user (SRC-348).

**Why the other options are wrong:**
- A: Blames the user and does not say what is wrong.
- C: Colour alone is not enough to communicate an error (also WCAG 1.4.1).
- D: Vague and not actionable; it does not identify the problem.
- E: Uses a code instead of plain words, is far from the field and discards the input.

**Sources:** SRC-348. **Revisit:** m15_learning_notes.md Lesson 1.4.

### 7. IT-13006 · S3.C.1.02 · application · D3 / L3 · STANDARD

**Question.** A payments app lets users type a 9-character IFSC code and only reports the problem at the final confirmation step. Which change applies the "error prevention" heuristic most directly?

- A. Rewrite the final error message in plain language and suggest how to correct the code
- B. Use the label "IFSC" on every screen instead of mixing it with "branch code"
- C. Show a spinner while the final confirmation step is being processed by the server
- D. Add a help page that explains what an IFSC code is and where to find it
- E. Check the IFSC format as it is typed, so an 11-character code is needed to continue

**Answer: E** (4-option form: C). Check the IFSC format as it is typed, so an 11-character code is needed to continue

**Explanation.** Error prevention means designing so that the problem does not occur in the first place: "the best designs carefully prevent problems from occurring" (SRC-340). Checking the format at entry prevents the late failure. Better messages help recovery, not prevention.

**Why the other options are wrong:**
- A: This improves recovery after the error (heuristic 9), not prevention.
- B: Consistent labels apply heuristic 4, consistency and standards.
- C: A spinner gives feedback on status (heuristic 1); it does not prevent the error.
- D: Documentation is heuristic 10; it does not stop the mistake.

**Sources:** SRC-340. **Revisit:** m15_learning_notes.md Lesson 1.2.

### 8. IT-13007 · S3.C.1.01 · scenario · D3 / L4 · CHALLENGING

**Question.** A bank's loan app scores well in screen-level usability tests, yet many customers abandon applications because, after submitting, they hear nothing for ten days and must then visit a branch to sign. What is the most accurate diagnosis?

- A. A responsive-design problem, because the layout must be breaking on smaller phone screens
- B. An input-validation problem, because the server must be rejecting part of the submitted data
- C. A user-interface problem, because the submit screen must be breaking one or more of the usability heuristics
- D. An accessibility problem, because the app must be failing WCAG Level AA conformance
- E. A user-experience problem in the end-to-end process and communication, not fixable by screen redesign alone

**Answer: E** (4-option form: A). A user-experience problem in the end-to-end process and communication, not fixable by screen redesign alone

**Explanation.** The pain comes from waiting, lack of status updates and a branch visit: parts of the total experience beyond the screen. UX covers all aspects of the interaction with the organisation and its services; the UI is only one part (SRC-075). The screens already test well, so this is not a UI fault.

**Why the other options are wrong:**
- A: Nothing suggests layout failures; customers do submit successfully.
- B: Applications are submitted; the drop-off happens afterwards, during the wait.
- C: The scenario says screen-level usability tests are good; the problem lies outside the screen.
- D: Nothing in the scenario points to users with disabilities being blocked.

**Sources:** SRC-075. **Revisit:** m15_learning_notes.md Lesson 1.1.

## PS-M15-U2: Unit 2: Responsive design, accessibility and secure handling of user inputs

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-13008 | S3.C.2.01 | A | B | D1 / L1 |
| 2 | IT-13009 | S3.C.2.02 | C | A | D1 / L1 |
| 3 | IT-13010 | S3.C.2.04 | A | B | D2 / L2 |
| 4 | IT-13011 | S3.C.2.01 | B | C | D2 / L2 |
| 5 | IT-13012 | S3.C.2.02 | D | C | D2 / L2 |
| 6 | IT-13013 | S3.C.2.03 | A | D | D2 / L2 |
| 7 | IT-13014 | S3.C.2.04 | A | C | D4 / L4 |

### 1. IT-13008 · S3.C.2.01 · conceptual · D1 / L1 · FOUNDATION

**Question.** What is the purpose of the meta tag <meta name="viewport" content="width=device-width, initial-scale=1">?

- A. To match the page width to the device screen so the layout can reflow
- B. To lock the page at a fixed desktop width of about 980 pixels on every device
- C. To prevent users from zooming in on the page on touch-screen devices
- D. To make the browser download smaller image files automatically on mobile networks
- E. To tell search engines which device types the page is designed to support

**Answer: A** (4-option form: B). To match the page width to the device screen so the layout can reflow

**Explanation.** The viewport tag "tells the browser how to control the page's dimensions and scaling"; without it mobile browsers render at a desktop width of about 980 px and scale down. width=device-width matches the screen width; initial-scale=1 sets 1:1 scale (SRC-345).

**Why the other options are wrong:**
- B: That is the behaviour the tag prevents.
- C: This tag does not disable zoom; disabling zoom harms accessibility.
- D: Image sizes are controlled by other techniques, not by the viewport tag.
- E: The tag controls rendering, not search-engine targeting.

**Sources:** SRC-345. **Revisit:** m15_learning_notes.md Lesson 2.1.

### 2. IT-13009 · S3.C.2.02 · conceptual · D1 / L1 · FOUNDATION

**Question.** Which set lists the four WCAG principles?

- A. Visible, audible, tactile, compatible
- B. Accurate, available, auditable, adaptable
- C. Perceivable, operable, understandable, robust
- D. Readable, navigable, responsive, secure
- E. Simple, consistent, flexible, efficient

**Answer: C** (4-option form: A). Perceivable, operable, understandable, robust

**Explanation.** WCAG 2.2 is organised under four principles: perceivable, operable, understandable and robust (POUR) (SRC-025).

**Why the other options are wrong:**
- A: These describe senses, not the WCAG principles.
- B: These are invented terms unrelated to WCAG.
- D: These are not the WCAG principle names; security is not one of them.
- E: These sound like usability heuristics, not WCAG principles.

**Sources:** SRC-025. **Revisit:** m15_learning_notes.md Lesson 2.2.

### 3. IT-13010 · S3.C.2.04 · conceptual · D2 / L2 · STANDARD

**Question.** Why must a web application validate input on the server even when the browser already validates the same fields?

- A. Because client-side checks can be bypassed, so they are feedback, not a security control
- B. Because server-side checks remove the need for output encoding when the data is later displayed
- C. Because browsers cannot check data types, so all format checks must happen on the server
- D. Because validation on both sides is required only for accessibility conformance
- E. Because client-side validation slows the page, so it should be removed once the server checks

**Answer: A** (4-option form: B). Because client-side checks can be bypassed, so they are feedback, not a security control

**Explanation.** "Validate on the server even when the browser checks the same fields"; client-side validation is bypassable and is for immediate feedback only (SRC-351).

**Why the other options are wrong:**
- B: Output encoding is still needed; validation does not make data safe in every context (SRC-351, SRC-355).
- C: Browsers can check types and formats; the issue is that attackers can skip the browser.
- D: Server-side validation is a security requirement, not an accessibility one.
- E: Client checks are kept for user feedback; they are not removed.

**Sources:** SRC-351. **Revisit:** m15_learning_notes.md Lesson 2.4.

### 4. IT-13011 · S3.C.2.01 · application · D2 / L2 · STANDARD

**Question.** A team writes single-column CSS as the default and adds "@media (min-width: 48em)" rules for two columns on wider screens. Which approach is this?

- A. Fixed-width design, because a breakpoint value is measured in em units
- B. Mobile-first design that enhances the small-screen layout for wider screens
- C. Server-side rendering, because the server picks the number of columns
- D. Separate mobile and desktop sites, chosen by checking the device model
- E. Desktop-first design, which removes columns step by step as the screen becomes narrower

**Answer: B** (4-option form: C). Mobile-first design that enhances the small-screen layout for wider screens

**Explanation.** Starting from the small-screen layout and adding min-width media queries as the screen widens is the "start small, then work up" approach (SRC-345), known as mobile-first.

**Why the other options are wrong:**
- A: Media queries make the layout adapt; it is not fixed-width.
- C: Media queries are evaluated by the browser, not the server.
- D: One stylesheet serves all devices; nothing checks device models.
- E: Desktop-first would default to the wide layout and use max-width queries to remove columns.

**Sources:** SRC-345. **Revisit:** m15_learning_notes.md Lesson 2.1.

### 5. IT-13012 · S3.C.2.02 · application · D2 / L2 · STANDARD

**Question.** Body text on a bank web page has a contrast ratio of 3.2:1 against its background. Under WCAG 2.2, what is the result for normal-size text?

- A. It passes Level AA, which needs at least 3:1 for all text sizes
- B. It fails only Level A, which needs at least 7:1 for normal-size text
- C. It cannot be judged, because WCAG sets no contrast ratios for text
- D. It fails Level AA, which needs at least 4.5:1 for normal-size text
- E. It passes Level AAA, which needs at least 3:1 for normal-size text

**Answer: D** (4-option form: C). It fails Level AA, which needs at least 4.5:1 for normal-size text

**Explanation.** SC 1.4.3 (Level AA) requires at least 4.5:1 for text, with 3:1 allowed only for large text; SC 1.4.6 (AAA) requires 7:1 (SRC-025). 3.2:1 therefore fails AA for normal text.

**Why the other options are wrong:**
- A: 3:1 applies only to large text (at least 18 pt, or 14 pt bold).
- B: 7:1 is the AAA (enhanced) requirement, and contrast minimum is a Level AA criterion.
- C: WCAG does set contrast ratios (SC 1.4.3 and 1.4.6).
- E: AAA is stricter (7:1), not looser.

**Sources:** SRC-025. **Revisit:** m15_learning_notes.md Lesson 2.2. Standards-detail item: a miss here alone does not mark the bullet weak.

### 6. IT-13013 · S3.C.2.03 · application · D2 / L2 · STANDARD

**Question.** A developer builds a "Transfer" control from a clickable <div> and adds ARIA attributes so screen readers announce it as a button. What does the first rule of ARIA use recommend instead?

- A. Use a native HTML <button>, which has the semantics and keyboard behaviour built in
- B. Make the control work only with a mouse and give keyboard users a phone number
- C. Add aria-hidden="true" to the <div> so assistive technology ignores it
- D. Replace the control with an image of a button that has descriptive alt text
- E. Keep the <div> and keep adding more ARIA roles and properties until every screen reader announces it

**Answer: A** (4-option form: D). Use a native HTML <button>, which has the semantics and keyboard behaviour built in

**Explanation.** The first rule of ARIA use: if a native HTML element with the required semantics and behaviour exists, use it rather than re-purposing another element with ARIA (SRC-347). A <button> is focusable and keyboard-operable by default.

**Why the other options are wrong:**
- B: All functionality must be keyboard operable (WCAG 2.1.1).
- C: Hiding an interactive control from assistive technology makes it unusable; the fourth rule warns against aria-hidden on focusable elements.
- D: An image of a button is not an operable control.
- E: More ARIA does not fix a non-native control; native HTML comes first.

**Sources:** SRC-347, SRC-025. **Revisit:** m15_learning_notes.md Lesson 2.3.

### 7. IT-13014 · S3.C.2.04 · scenario · D4 / L4 · CHALLENGING

**Question.** A loan portal accepts a "receipt" upload. It checks that the file name ends in .pdf and that the Content-Type header says application/pdf, then saves the file under the public web folder with its original name. Which change addresses the most serious weaknesses together?

- A. Check the file signature as well, rename it to an application-generated name, store it outside the webroot and scan it
- B. Allow more extensions such as .exe and .js so customers are not blocked from uploading receipts
- C. Also check that the Content-Type header is lower-case, which proves the browser was not modified
- D. Keep the original file name but add the upload date to it so that files are easier to find later
- E. Move the extension check to client-side JavaScript so that bad files are rejected sooner

**Answer: A** (4-option form: C). Check the file signature as well, rename it to an application-generated name, store it outside the webroot and scan it

**Explanation.** OWASP advises not trusting the Content-Type header (it can be spoofed), validating the file signature (not alone), renaming files to an application-generated name, storing them outside the webroot or on another server, and scanning them (SRC-342).

**Why the other options are wrong:**
- B: Extensions should be restricted to an allow-list of what the business needs, not widened to executable types.
- C: The Content-Type header is attacker-controlled; its letter case proves nothing.
- D: Keeping user-supplied names remains risky; OWASP advises generated names.
- E: Client-side checks are bypassable; server-side checks are required (SRC-351).

**Sources:** SRC-342, SRC-351. **Revisit:** m15_learning_notes.md Lesson 2.4.

## PS-M15-U3: Unit 3: Presentation of AI responses, citations, alerts and human-approval steps

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-13015 | S3.C.3.01 | D | A | D2 / L2 |
| 2 | IT-13016 | S3.C.3.02 | B | D | D2 / L2 |
| 3 | IT-13017 | S3.C.3.05 | C | C | D2 / L2 |
| 4 | IT-13018 | S3.C.3.03 | B | B | D2 / L2 |
| 5 | IT-13019 | S3.C.3.04 | D | B | D3 / L3 |
| 6 | IT-13020 | S3.C.3.01 | D | B | D4 / L4 |
| 7 | IT-13021 | S3.C.3.04 | C | D | D4 / L4 |

### 1. IT-13015 · S3.C.3.01 · conceptual · D2 / L2 · FOUNDATION

**Question.** What is the main user-experience benefit of streaming an AI-generated answer to the screen?

- A. The answer no longer needs an AI label, because streamed text is clearly machine-generated
- B. The answer uses fewer tokens, because streamed responses are automatically shortened
- C. The model can no longer hallucinate, because the user can stop the stream at any time
- D. The first words appear quickly, so the user sees progress instead of a long wait
- E. The model produces more accurate answers, because each token is checked before it is shown

**Answer: D** (4-option form: A). The first words appear quickly, so the user sees progress instead of a long wait

**Explanation.** Streaming returns the response incrementally (server-sent events with content deltas), so text can be shown as it arrives (SRC-103). It improves perceived speed and status visibility; it does not change what the model generates.

**Why the other options are wrong:**
- A: AI content should still be labelled clearly (SRC-341).
- B: Streaming does not shorten responses or reduce token use.
- C: Stopping a stream does not prevent hallucination.
- E: Streaming changes when text is shown, not its accuracy.

**Sources:** SRC-103, SRC-341. **Revisit:** m15_learning_notes.md Lesson 3.1.

### 2. IT-13016 · S3.C.3.02 · conceptual · D2 / L2 · FOUNDATION

**Question.** In an AI answer built from supplied documents, what does a citation give the user?

- A. A record of which user asked the question and when they asked it
- B. A pointer from a claim to the exact source passage, so it can be checked
- C. A list of every document in the index, whether or not it was used
- D. A guarantee that the claim is correct, because the model has checked the passage
- E. A score showing how confident the model is in the whole answer

**Answer: B** (4-option form: D). A pointer from a claim to the exact source passage, so it can be checked

**Explanation.** Citations return the exact passages that support each claim, with their location in the source documents, so answers can be verified and sources shown to users (SRC-346, one provider's documentation). A citation supports verification but does not by itself prove the claim is correctly drawn from the passage.

**Why the other options are wrong:**
- A: That is an audit-log entry, not a citation.
- C: Citations point to the passages used for a claim, not to every document.
- D: A citation shows which passage was used; groundedness still has to be checked.
- E: A confidence score is a different signal from a citation.

**Sources:** SRC-346. **Revisit:** m15_learning_notes.md Lesson 3.2.

### 3. IT-13017 · S3.C.3.05 · conceptual · D2 / L2 · FOUNDATION

**Question.** Which feedback design is most useful for later evaluation of an AI assistant's answers?

- A. A free-text box that appears only after the user closes the application
- B. Automatic retraining of the model on every thumbs-down, immediately and without any human review
- C. A thumbs-down with short reasons (wrong, no source) and an option to submit a correction
- D. A single star rating shown once per month, with no link to any particular answer
- E. Recording only how long the user kept the chat window open each day

**Answer: C** (4-option form: C). A thumbs-down with short reasons (wrong, no source) and an option to submit a correction

**Explanation.** Guideline G15 "Encourage granular feedback" and G9 "Support efficient correction" (SRC-341). Reasons and corrections tied to a specific answer turn reactions into labelled evaluation data.

**Why the other options are wrong:**
- A: Feedback asked after the session has ended is rarely given and not linked to answers.
- B: Feedback can be wrong or malicious; it should be reviewed before use.
- D: Not tied to specific answers, so it cannot be used to evaluate them.
- E: Implicit signals like this are hard to interpret on their own.

**Sources:** SRC-341. **Revisit:** m15_learning_notes.md Lesson 3.3.

### 4. IT-13018 · S3.C.3.03 · conceptual · D2 / L2 · STANDARD

**Question.** A fraud dashboard shows 400 alerts a day, most of them false, and officers have started closing them in bulk. Which term describes this situation?

- A. Alert escalation
- B. Alert fatigue
- C. Alert routing
- D. Alert correlation
- E. Alert enrichment

**Answer: B** (4-option form: B). Alert fatigue

**Explanation.** When alerts occur too frequently, people "second-guess, skim, or even ignore incoming alerts" (SRC-344). This is alert fatigue; the fix is fewer, actionable, severity-ranked alerts.

**Why the other options are wrong:**
- A: Escalation means passing an alert to a higher level; it is not the cause here.
- C: Routing sends alerts to the right place by severity; it is a remedy.
- D: Correlation groups related alerts; it is a remedy, not the problem.
- E: Enrichment adds context to an alert; it does not describe ignoring alerts.

**Sources:** SRC-344. **Revisit:** m15_learning_notes.md Lesson 3.4.

### 5. IT-13019 · S3.C.3.04 · application · D3 / L3 · STANDARD

**Question.** In a maker-checker control for a fee waiver drafted with an AI assistant, which rule must the system enforce?

- A. Any logged-in user may act as checker, provided the waiver is under a set amount
- B. The maker must approve their own waiver a second time after a short delay
- C. The checker must approve within one minute or the waiver is approved automatically
- D. The checker must be an authorised user other than the maker who submitted it
- E. The AI assistant must approve the waiver if its confidence is above a set threshold

**Answer: D** (4-option form: B). The checker must be an authorised user other than the maker who submitted it

**Explanation.** Maker-checker is dual control: one employee inputs and another checks (RBI, SRC-142); banking software describes every operation as one that "has to be authorized by another user with the requisite rights" (SRC-343). High-impact AI-proposed actions need human approval before they are taken (SRC-041).

**Why the other options are wrong:**
- A: The checker needs the requisite rights; any user is not enough.
- B: Self-approval defeats dual control, whatever the delay.
- C: Automatic approval on timeout removes the human check entirely.
- E: The model must not decide whether an action is allowed; a human approves (SRC-041).

**Sources:** SRC-142, SRC-343, SRC-041. **Revisit:** m15_learning_notes.md Lesson 3.5.

### 6. IT-13020 · S3.C.3.01 · scenario · D4 / L4 · CHALLENGING

**Question.** A branch-staff assistant answers questions from internal circulars. The team wants staff to trust it appropriately. Which presentation design is best supported by human-AI interaction guidance?

- A. Show only answers whose model confidence is above 0.5 and silently drop all other questions
- B. Show a numeric confidence such as 0.83 after each sentence and let staff decide what the numbers mean
- C. Hide the AI label so staff treat answers as official guidance and do not waste time checking
- D. Label answers as AI, state limits early, cite circular passages and say when no source is found
- E. Add a long legal disclaimer under every answer and remove citations to keep the screen simple

**Answer: D** (4-option form: B). Label answers as AI, state limits early, cite circular passages and say when no source is found

**Explanation.** Guidance says to make clear what the system can do and how well (G1, G2, SRC-341), to communicate capabilities and limitations early so users calibrate trust, and warns that numeric confidence is risky without clear actions (SRC-357). Citations let staff verify.

**Why the other options are wrong:**
- A: Silently dropping questions hides the system status from users.
- B: Numeric confidence presumes probability literacy and gives no action to take (SRC-357).
- C: Hiding the AI origin prevents calibrated trust and contradicts G1/G2.
- E: Generic legal text is ignored and removing citations removes verification.

**Sources:** SRC-341, SRC-357. **Revisit:** m15_learning_notes.md Lesson 3.1.

### 7. IT-13021 · S3.C.3.04 · scenario · D4 / L4 · CHALLENGING

**Question.** An AI agent can propose refunds to customers. Which approval-step design best balances control and efficiency?

- A. Let the agent issue refunds directly and send a weekly summary email listing all refunds to the operations head for review
- B. Let the agent ask itself whether the refund is allowed and proceed if it answers yes
- C. Show the refund, its consequences and evidence; an authorised human approves, rejects or edits; all logged
- D. Block all refunds and require customers to visit a branch, so that the agent never acts
- E. Show a pop-up asking "Approve?" with no details, so that approvers can process refunds quickly

**Answer: C** (4-option form: D). Show the refund, its consequences and evidence; an authorised human approves, rejects or edits; all logged

**Explanation.** High-impact actions should need human approval before execution, with authorisation enforced outside the model (SRC-041). Showing consequences (G16, SRC-341) and evidence prevents rubber-stamping; edit lets humans fix near-correct drafts; the audit trail records who did what and when.

**Why the other options are wrong:**
- A: A weekly summary is after the fact; no one approves before money moves.
- B: OWASP warns against relying on the LLM to decide whether an action is allowed (SRC-041).
- D: This removes the benefit of the assistant entirely; control is possible without blocking.
- E: Without details the approver cannot judge; this invites rubber-stamping.

**Sources:** SRC-041, SRC-341. **Revisit:** m15_learning_notes.md Lesson 3.5.
