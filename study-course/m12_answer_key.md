# Module M12: answer key and explanations

**Status:** Reviewed 2026-12-05 (Claude (delegated review for Virendra)): 26 items APPROVED, 0 RETIRED (none), 0 kept DRAFT_FOR_REVIEW. All items stay inactive (active=false). Do not open this file until you have answered the whole set.

**Version:** m12 v1 (5 Dec 2026).

**How to read it.** Each entry gives the keyed answer for the 5-option form and for the 4-option form (`options_4` in the question file), the explanation with source IDs, why each wrong option is wrong, and the lesson to revisit. Source IDs resolve in the source register.

**After checking:** tag each miss with one error tag (CONCEPT_GAP, CONFUSION_BETWEEN_SIMILAR_TERMS, MISREAD_QUESTION, CALCULATION_SLIP, TIME_PRESSURE_GUESS, OVERTHINKING_CHANGED_CORRECT, OUT_OF_SYLLABUS_UNKNOWN) and re-read the named lesson before re-trying.

## PS-M12-U1: Unit 1: Fairness, transparency, explainability, privacy, safety and human oversight

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-10077 | S2.D.1.02 | C | C | D1 / L1 |
| 2 | IT-10078 | S2.D.1.06 | A | C | D1 / L1 |
| 3 | IT-10079 | S2.D.1.01 | B | B | D1 / L2 |
| 4 | IT-10080 | S2.D.1.02 | A | C | D2 / L2 |
| 5 | IT-10081 | S2.D.1.03 | D | A | D2 / L2 |
| 6 | IT-10082 | S2.D.1.03 | C | D | D2 / L2 |
| 7 | IT-10083 | S2.D.1.04 | A | B | D2 / L2 |
| 8 | IT-10084 | S2.D.1.05 | A | D | D2 / L2 |
| 9 | IT-10085 | S2.D.1.04 | E | B | D2 / L2 |
| 10 | IT-10086 | S2.D.1.01 | D | A | D3 / L3 |
| 11 | IT-10087 | S2.D.1.05 | B | B | D3 / L3 |
| 12 | IT-10088 | S2.D.1.06 | D | D | D3 / L3 |
| 13 | IT-10089 | S2.D.1.03 | E | B | D3 / L4 |
| 14 | IT-10090 | S2.D.1.01 | E | A | D4 / L4 |
| 15 | IT-10091 | S2.D.1.04 | D | A | D4 / L4 |

### 1. IT-10077 · S2.D.1.02 · conceptual · D1 / L1 · FOUNDATION

**Question.** What is a model card?

- A. A hardware accelerator card that speeds up model inference in production
- B. A customer's consent form for the use of their data in model training
- C. A short document describing a model's intended use, evaluation results and limitations
- D. A list of the model's weights printed for auditors to inspect by hand
- E. A dashboard that shows the live number of requests served by the model

**Answer: C** (4-option form: C). A short document describing a model's intended use, evaluation results and limitations

**Explanation.** Mitchell et al. proposed model cards as short documents accompanying trained models, reporting evaluation across conditions and groups and the intended use contexts (SRC-151).

**Why the other options are wrong:**
- A: A model card is documentation, not hardware.
- B: A consent form documents data use by a person, not a model.
- D: Weights are not readable documentation.
- E: Monitoring dashboards are operational tools, not model cards.

**Sources:** SRC-151. **Revisit:** m12_learning_notes.md Lesson 1.2.

### 2. IT-10078 · S2.D.1.06 · conceptual · D1 / L1 · FOUNDATION

**Question.** In an AI-assisted loan decision, who should remain accountable for the outcome?

- A. A named, qualified person or role in the organisation
- B. The customer, who agreed to apply online
- C. The AI model, since it produced the recommendation
- D. Nobody, if the model met its accuracy target
- E. The cloud provider that hosts the model

**Answer: A** (4-option form: C). A named, qualified person or role in the organisation

**Explanation.** High-risk recommendations need a qualified person who reviews them with authority to change them and who remains responsible (SRC-159); NIST asks organisations to define roles and responsibilities for oversight (SRC-086).

**Why the other options are wrong:**
- B: Applying does not transfer accountability to the customer.
- C: A model cannot be held accountable.
- D: Accuracy does not remove accountability.
- E: The host does not decide loans.

**Sources:** SRC-159, SRC-086. **Revisit:** m12_learning_notes.md Lesson 1.6.

### 3. IT-10079 · S2.D.1.01 · conceptual · D1 / L2 · FOUNDATION

**Question.** A model satisfies demographic parity across two groups. What does this mean?

- A. Both groups have identical true labels in the training data
- B. Both groups receive positive predictions at the same rate
- C. The model was trained without using any features at all about the applicants
- D. The model has the same overall accuracy for each group
- E. Among truly qualified people, both groups are approved at the same rate

**Answer: B** (4-option form: B). Both groups receive positive predictions at the same rate

**Explanation.** Demographic parity means the chance of a positive prediction does not vary by group (SRC-144); Fairlearn: predictions independent of sensitive group membership (SRC-147). Equal approval among the truly qualified is equal opportunity.

**Why the other options are wrong:**
- A: Parity is about predictions, not about the true labels in the data.
- C: Parity says nothing about which features were used.
- D: Equal accuracy is a different criterion.
- E: That describes equal opportunity (equal TPR), not demographic parity (SRC-145).

**Sources:** SRC-144, SRC-147. **Revisit:** m12_learning_notes.md Lesson 1.1.

### 4. IT-10080 · S2.D.1.02 · conceptual · D2 / L2 · FOUNDATION

**Question.** A bank deploys an AI chat assistant for customers. Which practice best meets the transparency principle?

- A. Tell customers at the start of each chat that they are talking to an AI system
- B. Publish the assistant's full source code on the bank's public website
- C. Give the assistant a human name and photo so customers feel more comfortable
- D. Hide the AI disclosure in the annual report so the chat stays uncluttered
- E. Avoid mentioning AI because customers might not trust the answers given

**Answer: A** (4-option form: C). Tell customers at the start of each chat that they are talking to an AI system

**Explanation.** Transparency means information about the system is available to those interacting with it (SRC-086). Anthropic's Usage Policy, for example, requires consumer-facing chatbots to disclose that users are interacting with AI, at least at the start of each session (SRC-159).

**Why the other options are wrong:**
- B: Transparency means relevant information for users, not publishing code.
- C: Presenting AI as a human is the opposite of disclosure.
- D: A disclosure customers will not see in the chat does not inform them.
- E: Withholding AI use undermines transparency and trust.

**Sources:** SRC-086, SRC-159. **Revisit:** m12_learning_notes.md Lesson 1.2.

### 5. IT-10081 · S2.D.1.03 · conceptual · D2 / L2 · FOUNDATION

**Question.** Which of these is a global explanation of a machine learning model?

- A. A note to one customer listing the three inputs that mattered most in their case
- B. A statement of which factors led to one customer's particular rejection
- C. The contribution of each feature to a single prediction for one transaction
- D. A ranking of features by importance measured across the whole dataset
- E. A counterfactual saying one applicant would have been approved with lower debt

**Answer: D** (4-option form: A). A ranking of features by importance measured across the whole dataset

**Explanation.** Global methods describe the average behaviour of a model across a dataset, for example permutation feature importance; local methods explain individual predictions (SRC-152, SRC-083).

**Why the other options are wrong:**
- A: An explanation for one case is local.
- B: One customer's decision is a local explanation.
- C: Per-prediction feature contributions are local.
- E: A counterfactual for one applicant is local (SRC-152).

**Sources:** SRC-152, SRC-083. **Revisit:** m12_learning_notes.md Lesson 1.3.

### 6. IT-10082 · S2.D.1.03 · conceptual · D2 / L2 · STANDARD

**Question.** What does "post-hoc" mean for an explanation method?

- A. It explains predictions before the model has been trained on any data
- B. It is built into a model that is interpretable by design from the start
- C. It is applied to a model after that model has been trained on data
- D. It works only for linear regression and decision tree models
- E. It requires the model to be retrained each time an explanation is needed

**Answer: C** (4-option form: D). It is applied to a model after that model has been trained on data

**Explanation.** Post-hoc interpretability means using an interpretability method after the model is trained; interpretability by design means training inherently interpretable models (SRC-152).

**Why the other options are wrong:**
- A: There is nothing to explain before training.
- B: Interpretable-by-design (intrinsic) is the opposite category.
- D: Post-hoc methods can be model-agnostic and apply to any model.
- E: Post-hoc methods explain an existing trained model.

**Sources:** SRC-152. **Revisit:** m12_learning_notes.md Lesson 1.3.

### 7. IT-10083 · S2.D.1.04 · conceptual · D2 / L2 · STANDARD

**Question.** Which principle is applied when a team removes names, phone numbers and account numbers from chat transcripts before training a complaint classifier that does not need them?

- A. Data minimisation
- B. Post-processing of model scores
- C. Prompt chaining in the pipeline
- D. Demographic parity
- E. Distillation

**Answer: A** (4-option form: B). Data minimisation

**Explanation.** Keeping only the personal data needed for the purpose is data minimisation; the DPDP Act ties consent to the data necessary for the specified purpose (SRC-153), and NIST lists de-identification among data-minimising methods (SRC-086).

**Why the other options are wrong:**
- B: Post-processing adjusts outputs, not training data contents.
- C: Prompt chaining is a workflow pattern.
- D: Demographic parity is a fairness notion.
- E: Distillation trains a smaller model from a larger one; unrelated to privacy.

**Sources:** SRC-153, SRC-086. **Revisit:** m12_learning_notes.md Lesson 1.4.

### 8. IT-10084 · S2.D.1.05 · conceptual · D2 / L2 · STANDARD

**Question.** What does robustness mean for an AI system?

- A. Maintaining a level of performance under a variety of circumstances
- B. Running the model on a large cluster so that it never goes offline
- C. Ensuring that predictions are independent of group membership
- D. Producing the same output for every input, whatever the request
- E. Explaining each individual prediction to the person it concerns

**Answer: A** (4-option form: D). Maintaining a level of performance under a variety of circumstances

**Explanation.** Robustness (or generalizability) is the ability of a system to maintain its level of performance under a variety of circumstances; this is the ISO/IEC TS 5723:2022 definition quoted by NIST (SRC-086).

**Why the other options are wrong:**
- B: Availability is an infrastructure property, not robustness.
- C: That is demographic parity.
- D: Identical outputs for every input would be useless, not robust.
- E: That is local explainability.

**Sources:** SRC-086. **Revisit:** m12_learning_notes.md Lesson 1.5.

### 9. IT-10085 · S2.D.1.04 · application · D2 / L2 · FOUNDATION

**Question.** A bank keeps raw customer chat transcripts that were used to train a model, with no end date, "in case they are useful later". Which privacy principle does this conflict with most directly?

- A. Transparency: users should be told when they are talking to an AI system
- B. Robustness: the model should perform well on noisy or unusual inputs
- C. Explainability: each prediction should come with a local explanation
- D. Demographic parity: positive predictions should be equal across groups
- E. Storage limitation: keep personal data only as long as its purpose needs

**Answer: E** (4-option form: B). Storage limitation: keep personal data only as long as its purpose needs

**Explanation.** Personal data should not be kept longer than the purpose requires; the DPDP Act, for example, requires erasure once the specified purpose is no longer being served (SRC-153), and NIST lists data minimisation among privacy-enhancing practices (SRC-086).

**Why the other options are wrong:**
- A: Concerns disclosure of AI use, not retention.
- B: A performance property, unrelated to retention.
- C: Concerns explaining decisions, not keeping data.
- D: A fairness notion, unrelated to retention.

**Sources:** SRC-153, SRC-086. **Revisit:** m12_learning_notes.md Lesson 1.4.

### 10. IT-10086 · S2.D.1.01 · application · D3 / L3 · STANDARD

**Question.** A loan model: Group A has 80 applicants who would repay, of whom 60 are approved. Group B has 40 who would repay, of whom 20 are approved. Which statement is correct about equal opportunity?

- A. It is satisfied, because each group has some approved applicants who would repay
- B. It is violated: Group B has fewer applicants overall than Group A in total
- C. It cannot be judged without each applicant's gender and age recorded in the data
- D. It is violated: the true positive rates are 75% for Group A and 50% for Group B
- E. It is satisfied, because 60 and 20 are both less than the number who would repay

**Answer: D** (4-option form: A). It is violated: the true positive rates are 75% for Group A and 50% for Group B

**Explanation.** Equal opportunity requires equal true positive rates across groups (SRC-145, SRC-149). TPR A = 60/80 = 75%; TPR B = 20/40 = 50%. They differ, so it is violated.

**Why the other options are wrong:**
- A: Having some approvals does not make the rates equal.
- B: Group size does not matter; the rate among those who would repay does.
- C: The groups are already defined; the counts given are enough.
- E: Being below the total is true of any model; the rates must be equal.

**Sources:** SRC-145, SRC-149. **Revisit:** m12_learning_notes.md Lesson 1.1.

### 11. IT-10087 · S2.D.1.05 · application · D3 / L3 · STANDARD

**Question.** A bank's customer assistant occasionally produces abusive replies when users provoke it. Which addition most directly prevents such replies from reaching customers?

- A. A model card describing the assistant's intended users and use cases
- B. A moderation classifier that checks each reply before it is shown
- C. A monthly report counting how many conversations were held with customers
- D. A larger context window so the model can read more of the conversation history
- E. A higher temperature so that the model produces more varied wording each time

**Answer: B** (4-option form: B). A moderation classifier that checks each reply before it is shown

**Explanation.** Output moderation classifies the reply before display; moderation models return a flagged decision and category scores (SRC-155), and safeguard models such as Llama Guard classify responses as well as prompts (SRC-156).

**Why the other options are wrong:**
- A: Documentation does not filter outputs.
- C: A count after the fact does not prevent harm.
- D: More context does not stop harmful replies.
- E: Higher temperature makes outputs less predictable, not safer.

**Sources:** SRC-155, SRC-156. **Revisit:** m12_learning_notes.md Lesson 1.5.

### 12. IT-10088 · S2.D.1.06 · application · D3 / L3 · STANDARD

**Question.** Credit officers can override a model's recommendation, but records show they accept 99.8% of recommendations, each within seconds. What is the main oversight concern?

- A. The model card is out of date and must be rewritten before further use
- B. The override rate is too high and is slowing down every loan application
- C. Officers are too slow and should be replaced by fully automatic decisions
- D. Over-reliance on the model's output means the review may not be meaningful
- E. The model is clearly perfect, so the override option should be removed

**Answer: D** (4-option form: D). Over-reliance on the model's output means the review may not be meaningful

**Explanation.** Overseers must remain aware of the tendency of automatically relying or over-relying on the output and be able to override it (SRC-160). Near-universal, very fast acceptance suggests rubber-stamping.

**Why the other options are wrong:**
- A: Documentation does not address the review behaviour shown.
- B: The override rate is very low, not high.
- C: Removing humans removes oversight entirely.
- E: High agreement does not prove the model is perfect.

**Sources:** SRC-160. **Revisit:** m12_learning_notes.md Lesson 1.6.

### 13. IT-10089 · S2.D.1.03 · scenario · D3 / L4 · CHALLENGING

**Question.** A model-risk team needs a credit model whose decision logic can be read directly by reviewers, and each declined applicant must also get a reason. Which approach best meets both needs?

- A. Any model, with the LLM asked to describe its reasoning in a paragraph for each applicant
- B. A large neural network, with a single global importance chart shared with every applicant
- C. A complex ensemble with no explanations, because accuracy matters most in credit decisions
- D. A global partial dependence plot only, since it also explains every individual applicant
- E. An intrinsically interpretable scorecard, with local reasons generated for each decision

**Answer: E** (4-option form: B). An intrinsically interpretable scorecard, with local reasons generated for each decision

**Explanation.** Logic that reviewers can read directly calls for an intrinsically interpretable model; reasons for one applicant are local explanations (SRC-152). A global chart does not explain an individual decision.

**Why the other options are wrong:**
- A: An LLM's self-description is generated text, not a guaranteed account of the computation.
- B: A global chart does not give each applicant a reason for their own decision.
- C: Ignores both stated requirements.
- D: Partial dependence is global and does not explain an individual case (SRC-152).

**Sources:** SRC-152. **Revisit:** m12_learning_notes.md Lesson 1.3.

### 14. IT-10090 · S2.D.1.01 · scenario · D4 / L4 · CHALLENGING

**Question.** A bank removes gender from its credit model, but approval rates still differ sharply by gender. Investigation shows the model relies heavily on the type of savings product held, which is strongly associated with gender. What is the best explanation?

- A. The model is overfitted, and more training epochs would remove the gender difference
- B. Approval-rate differences prove the model is unfair under every fairness definition used
- C. Removing gender guarantees fairness, so the difference must come from a software bug
- D. Demographic parity applies only to models that use gender directly as an input feature
- E. The product feature acts as a proxy, so removing the attribute did not remove the bias

**Answer: E** (4-option form: A). The product feature acts as a proxy, so removing the attribute did not remove the bias

**Explanation.** Removing a protected attribute does not guarantee fairness because correlated features can act as proxies (Lesson 1.1). The criterion is about a specified sensitive attribute and the joint statistics of predictor, target and attribute, not whether the attribute is an input (SRC-150).

**Why the other options are wrong:**
- A: More training would not remove a proxy relationship.
- B: Differences in approval rate alone do not show a violation of every notion; equal opportunity looks at TPR.
- C: Dropping the attribute does not guarantee fairness; proxies remain.
- D: Parity is measured on predictions, whatever the inputs.

**Sources:** SRC-150, SRC-144. **Revisit:** m12_learning_notes.md Lesson 1.1.

### 15. IT-10091 · S2.D.1.04 · scenario · D4 / L4 · CHALLENGING

**Question.** Customers gave consent for their uploaded documents to be used to verify their identity (KYC). A team now wants to use the same documents to train a marketing model. What is the main privacy concern?

- A. Transparency: the marketing model will need a model card before anyone can train it
- B. Toxicity: identity documents may contain rude or offensive language from customers
- C. Model accuracy: identity documents are too small to train any marketing model
- D. Purpose limitation: the consent covered KYC, not marketing model training
- E. Robustness: the marketing model may fail on scanned images that have low resolution

**Answer: D** (4-option form: A). Purpose limitation: the consent covered KYC, not marketing model training

**Explanation.** Under the DPDP Act consent must be specific and limited to the data necessary for the specified purpose (SRC-153). Reusing KYC data for a different purpose needs a fresh lawful basis.

**Why the other options are wrong:**
- A: Documentation is good practice but does not address the purpose mismatch.
- B: Toxicity is unrelated to identity documents.
- C: Data volume is not the main issue; the purpose is.
- E: Robustness is secondary to whether the use is lawful at all.

**Sources:** SRC-153. **Revisit:** m12_learning_notes.md Lesson 1.4.

## PS-M12-U2: Unit 2: Bias, toxicity, sensitive-information leakage and appropriate use of AI

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-10092 | S2.D.2.02 | B | C | D1 / L1 |
| 2 | IT-10093 | S2.D.2.01 | A | D | D1 / L2 |
| 3 | IT-10094 | S2.D.2.02 | C | D | D2 / L2 |
| 4 | IT-10095 | S2.D.2.03 | A | D | D2 / L2 |
| 5 | IT-10096 | S2.D.2.04 | B | C | D2 / L2 |
| 6 | IT-10097 | S2.D.2.01 | E | B | D3 / L3 |
| 7 | IT-10098 | S2.D.2.03 | C | B | D3 / L3 |
| 8 | IT-10099 | S2.D.2.04 | D | A | D3 / L3 |
| 9 | IT-10100 | S2.D.2.01 | C | C | D4 / L4 |
| 10 | IT-10101 | S2.D.2.03 | B | A | D4 / L4 |
| 11 | IT-10102 | S2.D.2.04 | E | A | D4 / L4 |

### 1. IT-10092 · S2.D.2.02 · conceptual · D1 / L1 · FOUNDATION

**Question.** Which description best matches "toxic" content as used by toxicity classifiers?

- A. Any text that mentions a religion, a caste or another identity group by name
- B. Rude, disrespectful or unreasonable content likely to make people leave a discussion
- C. Content written in a language other than English or with many spelling mistakes
- D. Any message that contains a factual error or an outdated statement about a product
- E. Messages longer than the model's context window that must be truncated

**Answer: B** (4-option form: C). Rude, disrespectful or unreasonable content likely to make people leave a discussion

**Explanation.** Perspective defines toxic as a rude, disrespectful or unreasonable comment that is likely to make people leave a discussion (SRC-154).

**Why the other options are wrong:**
- A: Mentioning an identity is not toxic; over-flagging such text is a known bias (SRC-154).
- C: Language and spelling are not toxicity.
- D: Factual errors are hallucination or accuracy issues, not toxicity.
- E: Length is unrelated to toxicity.

**Sources:** SRC-154. **Revisit:** m12_learning_notes.md Lesson 2.2.

### 2. IT-10093 · S2.D.2.01 · conceptual · D1 / L2 · FOUNDATION

**Question.** A churn model is trained only on customers who answered a voluntary app survey, mostly young urban users. Which bias is most clearly present?

- A. Sampling (selection) bias
- B. Automation bias
- C. Toxicity bias in the outputs
- D. Confirmation bias of the customers
- E. Post-processing bias in thresholds

**Answer: A** (4-option form: D). Sampling (selection) bias

**Explanation.** Selection bias occurs when a dataset's examples are not reflective of the real-world distribution; non-response and sampling bias are sub-types (SRC-143).

**Why the other options are wrong:**
- B: Automation bias is about people over-trusting outputs.
- C: Toxicity concerns harmful content, not who is in the data.
- D: Confirmation bias concerns the model builder's beliefs, not the respondents.
- E: Post-processing is a mitigation stage, not a bias source.

**Sources:** SRC-143. **Revisit:** m12_learning_notes.md Lesson 2.1.

### 3. IT-10094 · S2.D.2.02 · conceptual · D2 / L2 · STANDARD

**Question.** A bank wants to use a toxicity classifier on customer complaints posted on its forum. Which use is most consistent with the classifier's documented limitations?

- A. Automatically ban any customer whose post scores above 0.5 in any category
- B. Delete all posts that mention a community or religion, to be safe
- C. Prioritise high-scoring posts so that human moderators review them first
- D. Treat every score as a certain fact about the customer who wrote the post
- E. Skip testing, since moderation scores are calibrated for every forum

**Answer: C** (4-option form: D). Prioritise high-scoring posts so that human moderators review them first

**Explanation.** The Perspective model card lists human-assisted moderation as an intended use and says it is not intended for fully automated moderation; it also notes identity-term bias and that models always make some mistakes (SRC-154).

**Why the other options are wrong:**
- A: Fully automated sanctions are what the model card advises against.
- B: Deleting identity mentions would silence legitimate complaints.
- D: Scores are estimates with errors, and do not describe the person.
- E: Thresholds must be tested for each use.

**Sources:** SRC-154. **Revisit:** m12_learning_notes.md Lesson 2.2.

### 4. IT-10095 · S2.D.2.03 · conceptual · D2 / L2 · FOUNDATION

**Question.** From a security point of view, how should an LLM application's system prompt be treated?

- A. As information that may be revealed, never as a place for secrets or security controls
- B. As encrypted text that only the model provider is able to decrypt
- C. As the main access-control layer that decides which data each user may view
- D. As a legal contract that the model is technically unable to disobey
- E. As a secure vault where API keys can be stored because users cannot see it

**Answer: A** (4-option form: D). As information that may be revealed, never as a place for secrets or security controls

**Explanation.** OWASP LLM07: the system prompt should not be considered a secret, nor used as a security control; keep sensitive data out and enforce controls independently of the LLM (SRC-158).

**Why the other options are wrong:**
- B: System prompts are plain instructions sent to the model.
- C: Access control must be enforced outside the model.
- D: Models can be manipulated into ignoring instructions.
- E: Prompts can be extracted; secrets do not belong there.

**Sources:** SRC-158. **Revisit:** m12_learning_notes.md Lesson 2.3.

### 5. IT-10096 · S2.D.2.04 · conceptual · D2 / L2 · FOUNDATION

**Question.** What is automation bias?

- A. A bias caused by collecting data only from customers who answered a survey
- B. A tendency to favour results from automated systems over non-automated ones
- C. A tendency of automated systems to slow down when processing more requests
- D. The extra cost of automating a process compared with doing it by hand
- E. A model's tendency to give higher scores to texts that mention identity terms

**Answer: B** (4-option form: C). A tendency to favour results from automated systems over non-automated ones

**Explanation.** Google defines automation bias as a tendency to favour results generated by automated systems over those generated by non-automated systems (SRC-143).

**Why the other options are wrong:**
- A: That is sampling or non-response bias.
- C: Latency is not a bias.
- D: Cost is not a bias.
- E: That is identity-term bias in toxicity classifiers.

**Sources:** SRC-143. **Revisit:** m12_learning_notes.md Lesson 2.4.

### 6. IT-10097 · S2.D.2.01 · application · D3 / L3 · STANDARD

**Question.** A "good borrower" model is trained only on past approved loans, labelled by whether they were repaid. Applicants who were rejected have no repayment outcome. What kind of bias does this create?

- A. No bias, because repayment is an objective and reliable outcome to use
- B. Reporting bias: borrowers exaggerated their incomes in the loan forms
- C. Toxicity bias: repayment records contain offensive language from staff
- D. Automation bias: officers trust the old process more than the new model
- E. Selection bias: outcomes are known only for loans that were approved

**Answer: E** (4-option form: B). Selection bias: outcomes are known only for loans that were approved

**Explanation.** Training only on past approved loans means the data do not reflect all applicants: rejected applicants have no repayment outcome. Selection bias occurs when a dataset's examples are chosen in a way that is not reflective of their real-world distribution (SRC-143); in credit scoring this is often called the reject-inference or selective-labels problem. Past approval decisions can also carry historical bias (SRC-143).

**Why the other options are wrong:**
- A: Repayment is objective only for those who were given loans.
- B: Possible in general, but the scenario describes missing outcomes, not misreported inputs.
- C: Toxicity is unrelated to loan labels.
- D: Automation bias concerns human over-trust, not the training labels.

**Sources:** SRC-143. **Revisit:** m12_learning_notes.md Lesson 2.1.

### 7. IT-10098 · S2.D.2.03 · application · D3 / L3 · STANDARD

**Question.** A team plans to fine-tune a model on raw customer emails that include mobile numbers and addresses. What risk does research on training-data extraction highlight?

- A. Smaller models are always the most likely to leak training data
- B. The model will be unable to learn anything from email-style text
- C. The model may reproduce memorised personal details when prompted
- D. Extraction is only possible if the attacker has the model's weights
- E. Fine-tuning automatically deletes all personal data from the emails

**Answer: C** (4-option form: B). The model may reproduce memorised personal details when prompted

**Explanation.** Carlini et al. recovered individual training examples, including names, phone numbers and email addresses, from GPT-2 by querying it, and found larger models more vulnerable (SRC-157). Redact before training.

**Why the other options are wrong:**
- A: The study found larger models more vulnerable (SRC-157).
- B: Models learn well from email text; that is not the risk.
- D: The attack used queries to the model.
- E: Fine-tuning does not remove personal data.

**Sources:** SRC-157. **Revisit:** m12_learning_notes.md Lesson 2.3.

### 8. IT-10099 · S2.D.2.04 · application · D3 / L3 · STANDARD

**Question.** Which proposal is the most appropriate use of an LLM in a bank?

- A. Rejecting loan applications on its own when the documents appear inconsistent
- B. Automatically freezing accounts whenever the model judges a message suspicious
- C. Calculating interest due on a loan by asking the model to estimate it in words
- D. Drafting replies to customer emails that agents review and edit before sending
- E. Telling customers their exact account balance from what the model remembers

**Answer: D** (4-option form: A). Drafting replies to customer emails that agents review and edit before sending

**Explanation.** Assistive drafting with human review fits; exact balances and calculations need deterministic systems, and high-impact decisions about finances need a qualified human (SRC-159).

**Why the other options are wrong:**
- A: High-risk financial decisions need a qualified human (SRC-159).
- B: A high-impact action without human review is inappropriate.
- C: Calculations belong in deterministic code.
- E: Exact data must come from the core system, not model memory.

**Sources:** SRC-159. **Revisit:** m12_learning_notes.md Lesson 2.4.

### 9. IT-10100 · S2.D.2.01 · scenario · D4 / L4 · CHALLENGING

**Question.** A deployed credit model shows a lower true positive rate for one region. Retraining is not possible for three months. Which mitigation can be applied now, and at which stage?

- A. Collect new data from the region and retrain the model: pre-processing
- B. Add a fairness penalty to the loss function and retrain: in-processing
- C. Adjust decision thresholds by group on the trained model: post-processing
- D. Delete the region field from the data and retrain at once: pre-processing
- E. Rewrite the model card so that it describes the regional gap: in-processing

**Answer: C** (4-option form: C). Adjust decision thresholds by group on the trained model: post-processing

**Explanation.** Post-processing adjusts a learned predictor after training (SRC-150); Fairlearn's ThresholdOptimizer is such a method (SRC-148). The other options need retraining (SRC-149).

**Why the other options are wrong:**
- A: This is pre-processing, but it needs retraining, which is not possible now.
- B: In-processing needs retraining.
- D: Needs retraining and proxies may remain.
- E: Documentation is useful but is not a mitigation stage.

**Sources:** SRC-150, SRC-148, SRC-149. **Revisit:** m12_learning_notes.md Lesson 2.1.

### 10. IT-10101 · S2.D.2.03 · scenario · D4 / L4 · CHALLENGING

**Question.** An internal assistant's system prompt contains the transfer limit rules and a service password, and the assistant enforces the limits by following the prompt. A tester gets it to print its instructions. Which fix is best?

- A. Encrypt the system prompt with a password that is also written in the same prompt
- B. Move the password and limit checks into backend services that the model cannot alter
- C. Add a line to the prompt telling the model never to reveal its instructions to anyone
- D. Lower the temperature so that the model is less likely to repeat its own instructions
- E. Shorten the prompt so that the password is harder for the tester to find in the text

**Answer: B** (4-option form: A). Move the password and limit checks into backend services that the model cannot alter

**Explanation.** OWASP: separate sensitive data from system prompts and enforce security controls independently of the LLM; do not rely on prompts for strict behaviour control (SRC-158).

**Why the other options are wrong:**
- A: A key stored next to the lock protects nothing.
- C: Prompt instructions can be bypassed; the secret is still exposed.
- D: Temperature does not secure secrets.
- E: The password is still in the prompt.

**Sources:** SRC-158, SRC-065. **Revisit:** m12_learning_notes.md Lesson 2.3.

### 11. IT-10102 · S2.D.2.04 · scenario · D4 / L4 · CHALLENGING

**Question.** A bank plans to use an AI system to recommend whether to close customer accounts suspected of misuse. Which design best reflects appropriate-use principles for such a high-risk decision?

- A. The AI closes accounts automatically, and customers may complain later if they disagree
- B. The AI decides, but its accuracy is reported to the board once a year to show it works
- C. The AI is used only if its average accuracy is above 95%, with no further review needed
- D. Officers approve recommendations in bulk at the end of each day to keep the queue short and the process fast
- E. A qualified officer reviews each recommendation, can change it, and the customer is told AI was involved

**Answer: E** (4-option form: A). A qualified officer reviews each recommendation, can change it, and the customer is told AI was involved

**Explanation.** For decisions affecting finances or access to essential services, a qualified person must meaningfully review recommendations with authority to change them and remains responsible, and the affected individual is told AI was used (SRC-159). Bulk approval invites automation bias (SRC-143).

**Why the other options are wrong:**
- A: Automatic closure skips meaningful human review.
- B: Annual reporting does not provide case-level oversight.
- C: Average accuracy does not remove the need for review in individual high-risk cases.
- D: Bulk approval is rubber-stamping (automation bias).

**Sources:** SRC-159, SRC-143. **Revisit:** m12_learning_notes.md Lesson 2.4.
