# Module M03: answer key and explanations

**Status:** Reviewed 2026-12-05 (Claude (delegated review for Virendra)): 20 items APPROVED, 0 RETIRED (none), 0 kept DRAFT_FOR_REVIEW. All items stay inactive (active=false). Do not open this file until you have answered the whole set.

**Version:** m03 v1 (5 Dec 2026).

**How to read it.** Each entry gives the keyed answer for the 5-option form and for the 4-option form (`options_4` in the question file), the explanation with source IDs, why each wrong option is wrong, and the lesson to revisit. Source IDs resolve in the source register.

**After checking:** tag each miss with one error tag (CONCEPT_GAP, CONFUSION_BETWEEN_SIMILAR_TERMS, MISREAD_QUESTION, CALCULATION_SLIP, TIME_PRESSURE_GUESS, OVERTHINKING_CHANGED_CORRECT, OUT_OF_SYLLABUS_UNKNOWN) and re-read the named lesson before re-trying.

## PS-M03-U1: Unit 1: Version control and source-code management using Git

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-11087 | S1.A.4.02 | A | C | D1 / L1 |
| 2 | IT-11088 | S1.A.4.05 | D | D | D1 / L1 |
| 3 | IT-11089 | S1.A.4.07 | B | B | D1 / L1 |
| 4 | IT-11090 | S1.A.4.08 | C | A | D1 / L1 |
| 5 | IT-11091 | S1.A.4.09 | A | B | D1 / L1 |
| 6 | IT-11092 | S1.A.4.01 | D | A | D1 / L2 |
| 7 | IT-11093 | S1.A.4.03 | C | A | D2 / L2 |
| 8 | IT-11094 | S1.A.4.04 | D | B | D2 / L2 |
| 9 | IT-11095 | S1.A.4.06 | A | C | D2 / L2 |
| 10 | IT-11096 | S1.A.4.07 | E | B | D2 / L2 |
| 11 | IT-11097 | S1.A.4.09 | B | A | D2 / L2 |
| 12 | IT-11098 | S1.A.4.02 | C | D | D2 / L2 |
| 13 | IT-11099 | S1.A.4.05 | C | C | D2 / L2 |
| 14 | IT-11100 | S1.A.4.10 | E | C | D2 / L2 |
| 15 | IT-11101 | S1.A.4.06 | A | B | D2 / L3 |
| 16 | IT-11102 | S1.A.4.03 | D | C | D3 / L3 |
| 17 | IT-11103 | S1.A.4.01 | B | D | D3 / L4 |
| 18 | IT-11104 | S1.A.4.03 | E | D | D4 / L4 |
| 19 | IT-11105 | S1.A.4.04 | B | D | D4 / L4 |
| 20 | IT-11106 | S1.A.4.06 | E | A | D4 / L4 |

### 1. IT-11087 · S1.A.4.02 · conceptual · D1 / L1 · FOUNDATION

**Question.** In Git, what does git add do to a modified file?

- A. Stages its current content for the next commit
- B. Uploads it to the remote repository named origin
- C. Removes it from the working tree after saving it
- D. Creates a new branch that contains only that file
- E. Records it permanently in the repository history

**Answer: A** (4-option form: C). Stages its current content for the next commit

**Explanation.** git add stages content: it adds precisely that version of the file to the next commit (SRC-247). The commit itself, not add, stores the snapshot in the Git directory (SRC-246).

**Why the other options are wrong:**
- B: Uploading to a remote is git push (SRC-248).
- C: The file stays in the working tree.
- D: Branches are created with git branch or git switch -c.
- E: Recording in history is what git commit does (SRC-246).

**Sources:** SRC-246, SRC-247. **Revisit:** m03_learning_notes.md Lesson 1.2.

### 2. IT-11088 · S1.A.4.05 · conceptual · D1 / L1 · FOUNDATION

**Question.** How does git fetch differ from git pull?

- A. fetch works on tags only; pull works on branches only
- B. fetch deletes remote branches; pull creates new branches
- C. fetch uploads local commits; pull downloads remote commits
- D. fetch only downloads; pull also merges into the current branch
- E. fetch merges into the current branch; pull only downloads

**Answer: D** (4-option form: D). fetch only downloads; pull also merges into the current branch

**Explanation.** git fetch downloads data you do not yet have but does not merge it or modify your work; git pull fetches and then merges the tracked remote branch into the current branch (SRC-248).

**Why the other options are wrong:**
- A: Both commands work with branches; tags are not their distinguishing feature.
- B: Neither command deletes or creates branches in this way.
- C: Uploading is git push (SRC-248).
- E: This reverses the two commands.

**Sources:** SRC-248. **Revisit:** m03_learning_notes.md Lesson 1.5.

### 3. IT-11089 · S1.A.4.07 · conceptual · D1 / L1 · FOUNDATION

**Question.** A developer accidentally commits and pushes a file containing a production database password. According to GitHub's guidance, what is the first step?

- A. Delete the file in a new commit
- B. Revoke or rotate the password
- C. Add the file to .gitignore
- D. Make the repository private
- E. Rename the file and push again

**Answer: B** (4-option form: B). Revoke or rotate the password

**Explanation.** If a secret such as a password is committed, the first step is to revoke and/or rotate it (SRC-261). Removing it from history needs a coordinated rewrite; a new commit that deletes the file leaves it in earlier commits, and .gitignore does not affect tracked files (SRC-257).

**Why the other options are wrong:**
- A: Earlier commits, and every clone, still contain the password.
- C: .gitignore does not affect files that are already tracked (SRC-257).
- D: People who already cloned or viewed it still have the secret.
- E: Renaming leaves the password in history and in the renamed file.

**Sources:** SRC-257, SRC-261. **Revisit:** m03_learning_notes.md Lesson 1.7.

### 4. IT-11090 · S1.A.4.08 · conceptual · D1 / L1 · FOUNDATION

**Question.** On GitHub, which pull request review outcome signals that the author must address feedback before the change is merged?

- A. Fork
- B. Draft
- C. Request changes
- D. Comment
- E. Approve

**Answer: C** (4-option form: A). Request changes

**Explanation.** GitHub reviews have three outcomes: Comment (general feedback without approving or requesting changes), Approve (ready to merge) and Request changes (feedback the author should address before merging) (SRC-259).

**Why the other options are wrong:**
- A: A fork is a copy of a repository, not a review outcome.
- B: Draft is a pull request state chosen by the author, not a review outcome (SRC-258).
- D: Comment leaves feedback without approving or requesting changes.
- E: Approve signals the changes are ready to merge.

**Sources:** SRC-258, SRC-259. **Revisit:** m03_learning_notes.md Lesson 1.8.

### 5. IT-11091 · S1.A.4.09 · conceptual · D1 / L1 · FOUNDATION

**Question.** In the GitFlow branching model, where does a hotfix branch start, and where is it merged when finished?

- A. From master; merged into master and develop
- B. From master; merged into a release branch only
- C. From develop; merged into master only
- D. From a feature branch; merged into develop
- E. From develop; merged into develop only

**Answer: A** (4-option form: B). From master; merged into master and develop

**Explanation.** In GitFlow, hotfix branches branch off master and merge back into both master and develop, so the fix reaches production and future work (SRC-263).

**Why the other options are wrong:**
- B: The fix must also reach develop so it is not lost in the next release.
- C: Hotfixes start from master, the production line, not from develop.
- D: Hotfixes do not start from feature branches.
- E: Starting from develop and merging into develop describes a feature branch.

**Sources:** SRC-263. **Revisit:** m03_learning_notes.md Lesson 1.9.

### 6. IT-11092 · S1.A.4.01 · conceptual · D1 / L2 · FOUNDATION

**Question.** Which statement correctly distinguishes a distributed version control system such as Git from a centralised one such as Subversion?

- A. Only a distributed system can store more than one version of a file
- B. A centralised system lets developers commit while the server is offline
- C. A distributed system has no server, so teams cannot share any changes
- D. Each clone holds the full project history, not just a working copy
- E. A distributed system records only the latest version of each file

**Answer: D** (4-option form: A). Each clone holds the full project history, not just a working copy

**Explanation.** In a DVCS, clients fully mirror the repository including its full history, so every clone is a full backup; a centralised system keeps the history on a single server (SRC-245).

**Why the other options are wrong:**
- A: Both kinds of system store many versions; that is what version control is for (SRC-245).
- B: The reverse: with a centralised system, nobody can save versioned changes while the server is down (SRC-245).
- C: DVCS teams usually still share changes through a server; any clone can even restore it.
- E: A DVCS keeps the full history, not just the latest version.

**Sources:** SRC-245. **Revisit:** m03_learning_notes.md Lesson 1.1.

### 7. IT-11093 · S1.A.4.03 · conceptual · D2 / L2 · FOUNDATION

**Question.** The main branch has had no new commits since the feature branch was created from it. What happens when feature is merged into main?

- A. Git rebases main onto feature and rewrites all the commits on main
- B. Git deletes the feature branch automatically once the merge is done
- C. Git fast-forwards main to the feature tip; no merge commit is made
- D. Git refuses the merge because the two branches have not diverged
- E. Git creates a merge commit with two parents using a three-way merge

**Answer: C** (4-option form: A). Git fast-forwards main to the feature tip; no merge commit is made

**Explanation.** When the commit being merged can be reached by following the current branch's history, there is no divergent work, so Git just moves the pointer forward: a fast-forward (SRC-251).

**Why the other options are wrong:**
- A: merge does not rebase or rewrite commits.
- B: Branches are deleted only when you run git branch -d.
- D: Git merges happily; no divergence simply means a fast-forward.
- E: A three-way merge with a merge commit happens only when both branches have new commits (SRC-251).

**Sources:** SRC-251. **Revisit:** m03_learning_notes.md Lesson 1.3.

### 8. IT-11094 · S1.A.4.04 · conceptual · D2 / L2 · FOUNDATION

**Question.** What does git cherry-pick <commit> do?

- A. Moves that commit off its original branch and deletes it from there
- B. Shows the diff of that commit without changing any branch or file
- C. Replays every commit of the current branch onto that commit as a base
- D. Applies that commit's change to the current branch as a new commit
- E. Marks that commit with a tag so it can be found again more quickly

**Answer: D** (4-option form: B). Applies that commit's change to the current branch as a new commit

**Explanation.** cherry-pick applies the change each given commit introduces, recording a new commit for each (SRC-256). The original commit stays where it was.

**Why the other options are wrong:**
- A: The original commit is untouched; cherry-pick copies its change.
- B: Viewing a commit's diff is git show, which changes nothing.
- C: Replaying a branch onto a new base is rebase (SRC-252).
- E: Tagging is git tag (SRC-249).

**Sources:** SRC-249, SRC-252, SRC-256. **Revisit:** m03_learning_notes.md Lesson 1.4.

### 9. IT-11095 · S1.A.4.06 · conceptual · D2 / L2 · FOUNDATION

**Question.** After git reset --soft HEAD~1, where are the changes from the undone commit?

- A. Still staged in the index, ready to be committed again
- B. Saved automatically onto the stash stack
- C. Recorded in a new commit that reverses them
- D. Discarded from both the index and the working tree
- E. In the working tree only, no longer staged

**Answer: A** (4-option form: C). Still staged in the index, ready to be committed again

**Explanation.** reset first moves the branch HEAD points to; with --soft it stops there, so the index and working tree are unchanged and the changes remain staged (SRC-254).

**Why the other options are wrong:**
- B: reset does not stash anything.
- C: A new reversing commit is what git revert does (SRC-255).
- D: Discarding everything is --hard (SRC-254).
- E: Unstaged changes in the working tree is the result of --mixed, the default (SRC-254).

**Sources:** SRC-254, SRC-255. **Revisit:** m03_learning_notes.md Lesson 1.6.

### 10. IT-11096 · S1.A.4.07 · conceptual · D2 / L2 · FOUNDATION

**Question.** A file config.ini has already been committed. A developer now adds config.ini to .gitignore. What happens to it?

- A. Git deletes the file from the working tree on the next commit
- B. Git moves the file into the staging area and leaves it there
- C. Git raises an error because tracked files cannot be listed in .gitignore
- D. Git stops tracking it at once and deletes it from the repository history
- E. Git keeps tracking it; it must be untracked with git rm --cached first

**Answer: E** (4-option form: B). Git keeps tracking it; it must be untracked with git rm --cached first

**Explanation.** A .gitignore file specifies intentionally untracked files to ignore; files already tracked are not affected. To stop tracking one, remove it from the index with git rm --cached and then add it to .gitignore (SRC-257).

**Why the other options are wrong:**
- A: Nothing is deleted from the working tree.
- B: .gitignore does not stage anything.
- C: Listing a tracked file is allowed; it simply has no effect on that file (SRC-257).
- D: .gitignore never rewrites history; past commits still contain the file.

**Sources:** SRC-257. **Revisit:** m03_learning_notes.md Lesson 1.7.

### 11. IT-11097 · S1.A.4.09 · conceptual · D2 / L2 · FOUNDATION

**Question.** Which description best fits trunk-based development?

- A. Every developer keeps a personal branch that is merged only before major releases
- B. Everyone integrates into one trunk branch; long-lived branches are avoided
- C. Each release gets its own long-lived develop branch that is merged once a year
- D. Feature work happens on master, and hotfixes go to a separate develop branch
- E. Changes are shared by emailing patches, with no central branch at all

**Answer: B** (4-option form: A). Everyone integrates into one trunk branch; long-lived branches are avoided

**Explanation.** In trunk-based development, developers collaborate on code in a single branch called trunk and resist pressure to create other long-lived development branches; short-lived feature branches may be used for review and CI (SRC-264).

**Why the other options are wrong:**
- A: Personal long-lived branches contradict the single-trunk idea.
- C: Long-lived branches merged rarely are what trunk-based development avoids.
- D: This garbles GitFlow's branch roles (SRC-263) and is not trunk-based.
- E: Trunk-based development has a central trunk branch.

**Sources:** SRC-263, SRC-264. **Revisit:** m03_learning_notes.md Lesson 1.9.

### 12. IT-11098 · S1.A.4.02 · application · D2 / L2 · STANDARD

**Question.** Before committing, an analyst wants to review the exact line changes that are already staged and will go into the next commit. Which command shows them?

- A. git diff
- B. git fetch --dry-run
- C. git diff --staged
- D. git log
- E. git show HEAD

**Answer: C** (4-option form: D). git diff --staged

**Explanation.** git diff --staged compares the staged changes with the last commit, which is exactly what the next commit will contain; plain git diff compares the working tree with the staging area and shows only unstaged changes (SRC-247).

**Why the other options are wrong:**
- A: Plain git diff shows only changes that are not yet staged (SRC-247).
- B: fetch talks to a remote; it shows nothing about the staging area (SRC-248).
- D: git log lists existing commits; it does not show staged changes.
- E: git show HEAD shows the last commit, not what is staged for the next one.

**Sources:** SRC-247, SRC-248. **Revisit:** m03_learning_notes.md Lesson 1.2.

### 13. IT-11099 · S1.A.4.05 · application · D2 / L2 · FOUNDATION

**Question.** A developer runs git push origin main and the push is rejected because a colleague pushed new commits to main first. What should the developer do?

- A. Run git stash, because stashing uploads work that the push missed
- B. Clone the repository again and copy the local files over the clone
- C. Fetch the colleague's work, integrate it locally, then push again
- D. Rename the local branch to origin so that Git accepts the push
- E. Delete the remote main branch and push the local main in its place

**Answer: C** (4-option form: C). Fetch the colleague's work, integrate it locally, then push again

**Explanation.** A push succeeds only if nobody has pushed in the meantime; otherwise it is rejected, and you must fetch their work and incorporate it before you are allowed to push (SRC-248).

**Why the other options are wrong:**
- A: Stash only sets local changes aside; it uploads nothing (SRC-253).
- B: Re-cloning is unnecessary and risks losing local history; fetch and integrate instead.
- D: origin is the remote's name; renaming a branch does not help.
- E: Deleting the shared branch would destroy the colleague's commits.

**Sources:** SRC-248, SRC-253. **Revisit:** m03_learning_notes.md Lesson 1.5.

### 14. IT-11100 · S1.A.4.10 · application · D2 / L2 · FOUNDATION

**Question.** A library at version 3.7.2 adds a new optional function without breaking existing callers. Under Semantic Versioning 2.0.0, what should the next version be?

- A. 3.8.2
- B. 4.7.2
- C. 3.7.3
- D. 4.0.0
- E. 3.8.0

**Answer: E** (4-option form: C). 3.8.0

**Explanation.** Backward-compatible new functionality increments MINOR, and PATCH must be reset to 0 when MINOR is incremented: 3.7.2 becomes 3.8.0 (SRC-265).

**Why the other options are wrong:**
- A: PATCH must reset to 0 when MINOR increases.
- B: This bumps MAJOR without resetting the lower numbers, which matches no rule.
- C: PATCH is for backward-compatible bug fixes, not new functionality.
- D: MAJOR is for incompatible API changes; nothing breaks here.

**Sources:** SRC-265. **Revisit:** m03_learning_notes.md Lesson 1.10.

### 15. IT-11101 · S1.A.4.06 · application · D2 / L3 · STANDARD

**Question.** A developer has unfinished edits to tracked files and must switch branches for an urgent fix. After git stash, the fix and a switch back, which command restores the edits and removes them from the stash stack?

- A. git stash pop
- B. git stash list
- C. git stash apply
- D. git reset --hard
- E. git revert HEAD

**Answer: A** (4-option form: B). git stash pop

**Explanation.** git stash pop applies the most recent stash and immediately drops it from the stack; git stash apply reapplies it but keeps it on the stack (SRC-253).

**Why the other options are wrong:**
- B: list only shows the stashes.
- C: apply restores the edits but keeps the stash on the stack.
- D: reset --hard would discard working-tree changes, not restore them (SRC-254).
- E: revert adds a commit undoing an earlier commit; it does not touch the stash (SRC-255).

**Sources:** SRC-253, SRC-254, SRC-255. **Revisit:** m03_learning_notes.md Lesson 1.6.

### 16. IT-11102 · S1.A.4.03 · application · D3 / L3 · STANDARD

**Question.** A merge stops with a conflict in rates.cfg. The developer edits the file, keeps the correct line and removes the conflict markers. What should come next to complete the merge?

- A. Run git stash, then restart the merge
- B. Run git commit, then git add rates.cfg
- C. Run git branch -d on the other branch
- D. Run git add rates.cfg, then git commit
- E. Run git fetch, then git push --force

**Answer: D** (4-option form: C). Run git add rates.cfg, then git commit

**Explanation.** After resolving each conflicted section, run git add on the file to mark it resolved, then git commit to finalise the merge commit (SRC-251).

**Why the other options are wrong:**
- A: Stashing would set aside the resolution instead of recording it.
- B: The commit cannot complete while the file is still marked as conflicted; staging must come first.
- C: Deleting a branch does not resolve or complete anything.
- E: Fetching and force-pushing are unrelated to finishing a local merge.

**Sources:** SRC-251. **Revisit:** m03_learning_notes.md Lesson 1.3.

### 17. IT-11103 · S1.A.4.01 · scenario · D3 / L4 · CHALLENGING

**Question.** A bank's analytics team works from three regional offices with unreliable network links. They must keep recording commits during outages, and they want the project history to survive if the central server is lost. Which approach best meets both needs?

- A. Emailing changed files to a coordinator who keeps the master copy up to date
- B. A distributed system: commits are local and every clone has full history
- C. A centralised system with nightly backups, because commits can queue while offline
- D. A centralised system, because one server keeps a single authoritative copy of history
- E. Shared network folders with dated file names, because they need no special software

**Answer: B** (4-option form: D). A distributed system: commits are local and every clone has full history

**Explanation.** In a DVCS, nearly every operation (including commit) is local, and every clone fully mirrors the repository, so any clone can restore a lost server (SRC-245, SRC-246). A centralised system is a single point of failure: during an outage nobody can save versioned changes (SRC-245).

**Why the other options are wrong:**
- A: Emailing files is manual and error-prone and gives no version history.
- C: With a centralised system, nobody can save versioned changes while the server is unreachable (SRC-245); commits do not queue locally.
- D: A single server is exactly the single point of failure the team wants to avoid.
- E: Dated file copies give no real history, merging or integrity checking; this is the manual practice VCSs replaced.

**Sources:** SRC-245, SRC-246. **Revisit:** m03_learning_notes.md Lesson 1.1.

### 18. IT-11104 · S1.A.4.03 · scenario · D4 / L4 · CHALLENGING

**Question.** Two analysts branch from the same commit. One changes the threshold line in limits.py from 0.40 to 0.35; the other changes the same line to 0.45. Both commit, and the second branch is then merged into the first. What should the team expect, and why?

- A. A fast-forward merge, because both branches started from the same commit
- B. A clean merge keeping 0.35, because Git always prefers the current branch
- C. A clean merge with both lines kept, one after the other, in limits.py
- D. A clean merge keeping 0.45, because Git always prefers the branch merged in
- E. A merge conflict, since both sides changed the same line differently

**Answer: E** (4-option form: D). A merge conflict, since both sides changed the same line differently

**Explanation.** Both branches have new commits, so Git attempts a three-way merge; when the same part of the same file was changed differently on both sides, it cannot merge cleanly and reports a conflict for a person to resolve (SRC-251).

**Why the other options are wrong:**
- A: A fast-forward needs one branch to be unchanged since they split; here both moved on (SRC-251).
- B: Git does not silently keep the current side either; it stops with conflict markers.
- C: Git does not keep both lines automatically; it marks the conflict for a decision.
- D: Git does not silently pick the incoming side when the same lines conflict.

**Sources:** SRC-251. **Revisit:** m03_learning_notes.md Lesson 1.3.

### 19. IT-11105 · S1.A.4.04 · scenario · D4 / L4 · CHALLENGING

**Question.** Five colleagues have pulled the shared release branch and built work on it. It is now behind main, and one developer wants a tidy linear history by rebasing release onto main and force-pushing. What is the best advice?

- A. Rebase as planned, because rebasing and merging produce different final file contents
- B. Merge main into release, since rebasing shared, pushed commits breaks history
- C. Reset release to main with --hard, then reapply changes by hand
- D. Cherry-pick every release commit onto main, then delete the release branch
- E. Rebase as planned, because rebase never changes commit identities, so colleagues are unaffected

**Answer: B** (4-option form: D). Merge main into release, since rebasing shared, pushed commits breaks history

**Explanation.** Pro Git's rule is: do not rebase commits that exist outside your repository and that people may have based work on; rebase only local, unpushed work (SRC-252). Merging integrates main without rewriting the shared commits; the end product is the same either way, only the history differs.

**Why the other options are wrong:**
- A: Rebase and merge give the same end product; only the history differs (SRC-252).
- C: reset --hard discards data and rewrites the shared branch (SRC-254).
- D: Copying and deleting the shared branch disrupts colleagues even more.
- E: Rebase replays changes as new commits; that is why it breaks history others built on.

**Sources:** SRC-252, SRC-254. **Revisit:** m03_learning_notes.md Lesson 1.4.

### 20. IT-11106 · S1.A.4.06 · scenario · D4 / L4 · CHALLENGING

**Question.** A commit that changed the interest calculation was pushed to the shared main branch yesterday, and colleagues have since pulled and committed on top of it. It turns out to be wrong. Which way of undoing it is most appropriate?

- A. git stash the faulty change, then push the stash to main
- B. git reset --soft to the commit before it, then push normally
- C. Delete the commit's files by hand and amend the latest commit
- D. git reset --hard to the commit before it, then force-push main
- E. git revert that commit, adding a new commit that undoes it

**Answer: E** (4-option form: A). git revert that commit, adding a new commit that undoes it

**Explanation.** git revert records new commits that reverse the effect of earlier ones (SRC-255), so the shared history colleagues already have stays valid. reset moves the branch pointer and rewrites history; --hard also destroys data (SRC-254).

**Why the other options are wrong:**
- A: Stash holds uncommitted local changes only (SRC-253); it cannot remove a pushed commit.
- B: A soft reset still moves the branch backwards; a normal push of rewritten history would be rejected.
- C: Amending rewrites the latest commit and does not cleanly reverse the faulty one.
- D: Resetting and force-pushing rewrites shared history that colleagues have built on, and --hard can destroy data (SRC-254).

**Sources:** SRC-253, SRC-254, SRC-255. **Revisit:** m03_learning_notes.md Lesson 1.6.
