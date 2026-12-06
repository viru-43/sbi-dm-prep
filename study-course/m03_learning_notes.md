# Module M03: Version Control and Source-Code Management with Git (learning notes)

**Course:** SBI Deputy Manager (Data Scientist) personal study course, Professional Knowledge paper
**Module:** M03. Position 3 of 21 in the canonical order and third module of Phase 2 in the recommended study sequence (see `course_structure.md` §5.2)
**Official scope:** Section i, subsection S1.A: bullet S1.A.4 (10 microtopics)
**Version:** module v1.0 (draft), 5 December 2026. Written to the M09 pilot standard (study-first, labelled evidence, DM depth only). Git behaviour shown in examples was checked with Git 2 in a scratch repository on 5 December 2026.
**Status:** DRAFT_FOR_REVIEW. The academic package v1.1.1 governs. The official SBI syllabus (SRC-001) is the final authority.

---

## How to use these notes

1. **Start at Lesson 1.1.** This module assumes no Git experience. It does not need any Python: M01 and M02 come before it in the recommended order, but nothing here depends on them. Every Git term is defined the first time it is used, and every command is followed by a plain-language reading of what it does.
2. **Study one lesson at a time.** Each lesson is one microtopic and carries its ID, for example `S1.A.4.03`. Each lesson states what to learn, explains the idea, works an example, lists key terms and common mistakes, and ends with exam takeaways.
3. **Finish the unit.** The unit ends with a comparison table, a misconceptions checklist, banking applications, an unscored self-check and a revision summary.
4. **Only then practise.** Open `m03_practice_questions.json` and take the practice set. Check answers in `m03_answer_key.md` only after you finish the set.
5. **Log every miss** with an error tag (`CONCEPT_GAP`, `CONFUSION_BETWEEN_SIMILAR_TERMS`, `MISREAD_QUESTION`, `CALCULATION_SLIP`, `TIME_PRESSURE_GUESS`, `OVERTHINKING_CHANGED_CORRECT`, `OUT_OF_SYLLABUS_UNKNOWN`). These tags come from `revision_rules.json`.

**You do not need to install Git to study.** Running the commands in a throwaway folder is helpful but optional.

### Label legend

Every block of teaching text carries one of these labels, so you can always tell what is sourced and what is the author's explanation.

| Label | Meaning |
|---|---|
| `[FACT · SRC-xxx]` | Stated in the cited source, which was actually inspected. IDs resolve in `academic-handoff/source_register.csv` or, for new sources, in `m03_source_additions.csv` until they are merged. |
| `[EXPLANATION]` | The author's teaching explanation. It is consistent with the cited sources, but the wording, analogy or simplification is the author's own. |
| `[ILLUSTRATIVE]` | An invented example: file names, branch names, commit messages and scenarios are made up for teaching. They are not real data or claims about SBI. |
| `[DERIVED]` | A result worked out from sourced rules and checked by running the commands in a scratch Git repository. |
| `[VERSIONED as of 2026-12-05]` | A fact that depends on the Git version or a hosting service's current product. Re-check before relying on it. |
| `[DESIGN]` | A course choice, not a fact about the exam. |
| `[HYPOTHESIS]` | An untested inference about the SBI exam. |
| `[FLAG]` | The point is not fully supported by an inspected source, or the term is used differently by different authors. Treat it with caution. |

**Classification badges.** Each lesson heading shows the package classification: `EXPLICIT` (term named in the DM bullet), `IMPLIED` (a necessary part of a named term) and `SUPPORTING` (needed background, not named for DM). Semantic versioning (`S1.A.4.10`) is supporting.

**Hosting services.** `[DESIGN]` Pull requests and review (Lesson 1.8) are features of hosting services, not of Git itself. GitHub's documentation is used as the worked example because it is openly available; GitLab calls the same idea a "merge request". Where a statement is GitHub-specific, it says so.

### Exam facts that frame this module

- `[FACT · SRC-001]` The Professional Knowledge paper has 60 questions, 100 marks and 75 minutes. Section i ("Programming, Data Science & Machine Learning Fundamentals") has 15 questions and 25 marks. There is no negative marking and no calculator.
- `[FACT · external_question_analysis.csv]` No question in the analysed external papers (GATE DA, NIELIT/ICERT/STQC, ISRO) maps to this bullet. There is no external precedent for how Git is examined.
- `[HYPOTHESIS H-14]` Questions will most likely be definitional (what a command does) and short scenarios (which command fits this situation), at levels L1 to L3. These notes still teach to each microtopic's ceiling (L4 for four microtopics), because the ceilings are the package rule.
- `[DESIGN]` SBI publishes no topic weightage. Nothing in these notes claims how many questions a topic will get.

---

## Module map

| Unit | Official bullet (verbatim, SRC-001) | Lessons (microtopic IDs, in teaching order) | Est. minutes (package) |
|---|---|---|---|
| 1 | S1.A.4 "Version control and source-code management using Git" | S1.A.4.01 to .09, then .10 (supporting) | 135 + 10 supporting |
| | **Total** | **10 microtopics**: 9 core (2 explicit, 7 implied), 1 supporting (S1.A.4.10) | **145** |

`[DESIGN]` **Teaching order** follows the life of a change: why version control exists, recording changes locally, branching and merging, rewriting and copying commits, sharing through remotes, undoing work, deciding what never to commit, reviewing through pull requests, team branching strategies, and finally naming releases with version numbers.

`[DESIGN]` Suggested schedule at 15.5 hours a week (35-minute weekday lesson block): about 4 weekday blocks for the lessons, then the practice set in a 25-minute practice block.

---
## Unit 1. Version control and source-code management using Git (S1.A.4)

**Official bullet (verbatim, SRC-001):** "Version control and source-code management using Git"

### Unit learning objectives

By the end of this unit you should be able to:

1. Explain why version control exists and compare centralised and distributed systems.
2. Move a change through Git's working tree, staging area and repository with `add`, `commit`, `status`, `log` and `diff`.
3. Create branches, tell a fast-forward merge from a three-way merge, and resolve a merge conflict.
4. Choose between merge and rebase, and use cherry-pick.
5. Share work with `fetch`, `pull` and `push`.
6. Undo work safely with `revert`, `reset` (soft, mixed, hard) and `stash`, and mark releases with tags.
7. Decide what belongs in `.gitignore` and what must never be committed.
8. Describe pull requests and code review, and compare GitFlow, trunk-based development and feature branches.
9. Read and increment a semantic version number.

### The big picture

```mermaid
flowchart LR
    W[Working tree: files you edit] -- git add --> S[Staging area / index]
    S -- git commit --> R[Local repository: commits]
    R -- git push --> O[Remote repository e.g. origin]
    O -- git fetch --> R
    O -- git pull = fetch + merge --> W
    R -- branches, merge, rebase --> R
```

`[EXPLANATION]` Read the diagram left to right. You edit files in the working tree, choose what goes into the next snapshot by staging it, and record it as a commit in your local repository (Lessons 1.1 and 1.2). Inside the repository you branch, merge and rewrite history (1.3 and 1.4). Remotes connect your repository to others (1.5). The remaining lessons cover undoing work (1.6), what to keep out (1.7) and how teams collaborate (1.8 to 1.10).

---

### Lesson 1.1 · S1.A.4.01 · Version control concepts: why VCS, centralised vs distributed · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Define version control and list what it gives a team.
- Compare local, centralised and distributed version control systems.
- Judge which model suits a described situation.

**Concept**

`[FACT · SRC-245]` "Version control is a system that records changes to a file or set of files over time so that you can recall specific versions later." Early **local** version control systems kept a simple database of changes on one computer; RCS, for example, stored patch sets (the differences between versions) and rebuilt any version by adding up the patches.

`[FACT · SRC-245]` **Centralised** systems (CVCS) such as CVS, Subversion and Perforce have a single server holding all the versioned files, and clients check files out from it. Their most obvious weakness is the **single point of failure**: if the server is down, nobody can collaborate or save versioned changes during that time.

`[FACT · SRC-245]` In a **distributed** system (DVCS) such as Git, Mercurial or Darcs, clients do not just check out the latest snapshot; they fully mirror the repository, including its full history. If a server dies, any client's copy can restore it: "Every clone is really a full backup of all the data."

`[FACT · SRC-246]` Two consequences for Git: nearly every operation is **local** (it needs only files on your own machine, so viewing history or committing works offline), and everything is **checksummed** with a SHA-1 hash, a 40-character hexadecimal string calculated from the content, so Git notices if any file is changed or corrupted. `[FACT · SRC-246]` Git also thinks of its data as a stream of **snapshots** of the project, not as a list of file differences.

| | Centralised (CVCS) | Distributed (DVCS) |
|---|---|---|
| Examples | CVS, Subversion, Perforce | Git, Mercurial, Darcs |
| Full history on each machine? | No, only on the server | Yes, every clone |
| Work offline (commit, view log)? | Mostly no | Yes |
| Server outage | Nobody can commit | Work continues; any clone can restore the server |

**Worked example (choosing, L4)** `[ILLUSTRATIVE]`

A model-risk team has analysts at three regional offices with unreliable network links. They must keep committing during outages and need protection against losing the central server. `[EXPLANATION]` A distributed system fits: each analyst commits locally while offline, and every clone holds the full history, so the central copy can be rebuilt from any analyst's clone. A centralised system would stop all commits whenever the link or server failed.

**Key terms**

| Term | Meaning |
|---|---|
| Version control system (VCS) | Records changes over time so any version can be recalled |
| Repository | The database of a project's files and full history |
| Centralised VCS | One server holds the history; clients check out from it |
| Distributed VCS | Every clone holds the complete history |
| Commit | A recorded snapshot of the project |
| SHA-1 hash | 40-hex-character checksum that identifies Git content |

**Common mistakes**
- Saying a DVCS has no server. Teams usually still share a central remote; the difference is that every clone is complete.
- Thinking Git stores only differences between files. It treats data as snapshots.

**Exam takeaways**
- VCS = recall any earlier version, see who changed what, work in parallel.
- Centralised: one server, single point of failure. Distributed (Git): every clone is a full backup; most operations are local.
- Git identifies content by a 40-character SHA-1 checksum.

---

### Lesson 1.2 · S1.A.4.02 · Git basics: init, clone, add, commit, status, log, diff; working directory, staging area, repository · `EXPLICIT` · P1 · max L3

**Learning objectives**
- Name Git's three states and three areas, and move a change through them.
- Say what `init`, `clone`, `add`, `commit`, `status`, `log` and `diff` do.
- Predict what `git diff` and `git diff --staged` show.

**Concept**

`[FACT · SRC-246]` Files in Git are in one of three states: **modified** (changed but not committed), **staged** (marked to go into the next commit) and **committed** (safely stored in the local database). These match three areas of a project: the **working tree** (one checked-out version that you edit), the **staging area** (also called the index: a file recording what will go into the next commit) and the **Git directory** (where Git stores the metadata and object database). The basic workflow: modify files in the working tree, stage just the changes you want, then commit, which stores the staged snapshot permanently.

`[FACT · SRC-247]` **Tracked** files are those in the last snapshot plus any newly staged files; everything else in the working directory is **untracked**. `git add` is best read as "add precisely this content to the next commit". If you modify a file after `git add`, you must run `git add` again to stage the latest version. `git commit -a` automatically stages every already-tracked file before committing, skipping `git add` (it does not add untracked files).

`[FACT · SRC-247]` `git diff` with no options compares the working directory with the staging area, so it shows only **unstaged** changes; `git diff --staged` compares staged changes with the last commit. `git status` reports which files are modified, staged or untracked. `git rm` removes a file from tracking and from the working directory; `git rm --cached` stops tracking but keeps the file on disk. `[EXPLANATION]` `git init` creates a new, empty repository in the current folder; `git clone <url>` copies an existing repository, including its full history (Lesson 1.1); `git log` lists commits, newest first.

**How it works** `[DERIVED]` (checked in a scratch repository)

```text
echo x >> a.txt          # change a tracked file
git add a.txt            # stage that version
echo y >> a.txt          # change it AGAIN after staging
git status --short       # MM a.txt   -> staged change AND a newer unstaged change
git diff                 # shows only the "y" line (working tree vs staging area)
git diff --staged        # shows only the "x" line (staging area vs last commit)
git commit -m "Add x"    # commits the staged version (with x, without y)
```

`[EXPLANATION]` In `git status --short`, the first column is the staging area and the second is the working tree. `MM` means "modified and staged, then modified again". The commit records exactly what was staged, so the `y` line is still waiting in the working tree afterwards.

**Key terms**

| Term | Meaning |
|---|---|
| Working tree | The files you see and edit |
| Staging area / index | What will go into the next commit |
| Git directory (`.git`) | Where commits and metadata are stored |
| Tracked / untracked | Known to Git / not in the last snapshot or the staging area |
| `git diff` / `git diff --staged` | Unstaged changes / staged changes |

**Common mistakes**
- Thinking `git add` adds a file once and for all. It stages a version; later edits need another `git add`.
- Thinking `git diff` shows everything since the last commit. It shows only unstaged changes.
- Expecting `git commit -a` to include new files. It stages only files that are already tracked.

**Exam takeaways**
- Three areas: working tree → (add) → staging area → (commit) → repository.
- `diff` = unstaged; `diff --staged` = staged vs last commit.
- `init` new repo; `clone` copy with full history; `log` history; `status` current state.

---

### Lesson 1.3 · S1.A.4.03 · Branching and merging; merge conflicts; fast-forward vs three-way merge · `IMPLIED` · P2 · max L4

**Learning objectives**
- Explain what a branch and HEAD are.
- Predict whether a merge will be fast-forward or three-way.
- Resolve a merge conflict in the right order of steps.

**Concept**

`[FACT · SRC-250]` A branch in Git is "simply a lightweight movable pointer" to a commit, so creating one is cheap (writing a 41-byte file). `git branch <name>` creates a new pointer at the current commit but does not switch to it. **HEAD** is a pointer to the local branch you are currently on. You switch branches with `git checkout <name>` or, from Git 2.23, `git switch <name>`; `git checkout -b <name>` or `git switch -c <name>` creates and switches in one step. `[FACT · SRC-250]` The default branch name in Git is `master`. `[VERSIONED as of 2026-12-05]` `[EXPLANATION]` Many hosting services and teams now name the default branch `main`; the name is configurable and has no special meaning to Git.

`[FACT · SRC-251]` When the commit you merge in can be reached by following your current branch's history forward, there is no divergent work, and Git simply moves the branch pointer forward: a **fast-forward**. When the branches have diverged, Git performs a **three-way merge** using the two branch tips and their **common ancestor**, and creates a **merge commit**, which is special because it has more than one parent.

`[FACT · SRC-251]` If the same part of the same file was changed differently in the two branches, Git cannot merge cleanly and reports a **merge conflict**. It writes conflict markers into the file: the version from HEAD between `<<<<<<<` and `=======`, and the other branch's version between `=======` and `>>>>>>>`. To resolve: edit the file to keep one side or combine them (removing the markers), run `git add` on the file to mark it resolved, then `git commit` to finish the merge commit. `git branch -d <name>` deletes a branch that is no longer needed.

**How it works** `[DERIVED]` (checked in a scratch repository)

```text
main:  c1 - c2                      main:  c1 - c2 - m1 ------ M   (M has two parents)
               \                                   \          /
feat:           f1                  feat2:          g1 ------
git merge feat  -> "Fast-forward"   git merge feat2 -> three-way merge, new merge commit M
(main simply moves to f1)           (main and feat2 had both moved on since c2)
```

**Worked example (diagnosing a conflict, L4)** `[ILLUSTRATIVE]`

```text
<<<<<<< HEAD
INTEREST_RATE = 7.10
=======
INTEREST_RATE = 7.25
>>>>>>> rate-update
```

`[EXPLANATION]` Your branch (HEAD) set 7.10 and the `rate-update` branch set 7.25 on the same line. Git cannot know which is right, so a person decides: check which value was approved, edit the file to leave one line, delete the three marker lines, then `git add` and `git commit`. Running `git commit` before `git add` fails, because the file is still marked as conflicted.

**Key terms**

| Term | Meaning |
|---|---|
| Branch | Movable pointer to a commit |
| HEAD | Pointer to the branch you are on |
| Fast-forward merge | Pointer moves forward; no merge commit |
| Three-way merge | Uses both tips plus the common ancestor; creates a merge commit |
| Merge commit | Commit with more than one parent |
| Merge conflict | Same lines changed differently on both sides |

**Common mistakes**
- Thinking `git branch new` also switches to it. It only creates the pointer.
- Thinking every merge creates a merge commit. A fast-forward does not.
- Thinking Git resolves conflicts automatically by taking the newer change. A person must decide.

**Exam takeaways**
- Branch = cheap movable pointer; HEAD = current branch.
- Fast-forward when no divergence; three-way merge (two tips + common ancestor) when diverged, giving a merge commit with two parents.
- Conflict: edit → remove markers → `git add` → `git commit`.

---

### Lesson 1.4 · S1.A.4.04 · Rebase vs merge; cherry-pick · `IMPLIED` · P2 · max L4

**Learning objectives**
- Explain what rebase does and how its history differs from a merge.
- State the golden rule of rebasing and apply it to a scenario.
- Explain what cherry-pick does.

**Concept**

`[FACT · SRC-252]` `git rebase` takes all the changes committed on one branch and replays them on a different branch. For example, on branch `experiment`, `git rebase master` replays experiment's commits on top of master. The result looks like a **linear history**, as if the work happened in series even though it happened in parallel. There is no difference in the end product of the integration; rebasing only makes for a cleaner history.

`[FACT · SRC-252]` The rule: **"Do not rebase commits that exist outside your repository and that people may have based work on."** The book's advice is to rebase local changes before pushing to clean up your work, but never rebase anything you have pushed. `[EXPLANATION]` Rebasing creates new commits with new hashes; collaborators who built on the old commits would then have history that no longer matches.

`[FACT · SRC-252]` Which is better depends on what you think history is for: one view is that commit history is a record of what actually happened (favouring merge); the other is that it is the story of how the project was made (favouring a cleaned-up, rebased history).

`[FACT · SRC-256]` `git cherry-pick` applies the change introduced by one or more existing commits, recording a new commit for each. It requires a clean working tree.

| | Merge | Rebase | Cherry-pick |
|---|---|---|---|
| What it does | Joins two histories | Replays a branch's commits onto another base | Copies the change of chosen commits |
| History | Keeps the true shape; may add a merge commit | Linear; rewrites the replayed commits | Adds new commits (copies) |
| Safe on shared, pushed commits? | Yes | No (golden rule) | Yes (it adds, does not rewrite) |

**Worked example (choosing, L4)** `[ILLUSTRATIVE]`

| Situation | Best choice | Why |
|---|---|---|
| Your local, unpushed feature branch is behind `main`; you want a clean history before opening a review | Rebase onto `main` | Commits are only in your repository |
| The shared `release` branch, used by five colleagues, is behind `main` | Merge | Rebasing pushed commits breaks colleagues' history |
| One bug-fix commit on `main` must also go onto the `release-2.3` branch, without the other new features | Cherry-pick that commit | Copies just that change |

**Key terms**

| Term | Meaning |
|---|---|
| Rebase | Replay commits onto a new base, producing linear history |
| Golden rule | Never rebase commits others may have based work on |
| Cherry-pick | Apply the change from a specific commit as a new commit |

**Common mistakes**
- Thinking rebase and merge give different final file contents. The end product is the same; only history differs.
- Rebasing a branch that others have already pulled.
- Thinking cherry-pick moves the original commit. It creates a new commit with the same change.

**Exam takeaways**
- Rebase = replay onto a new base, linear history, rewrites commits; never on pushed/shared commits.
- Merge = preserves history, safe for shared branches.
- Cherry-pick = copy specific commits' changes as new commits.

---

### Lesson 1.5 · S1.A.4.05 · Remotes: fetch, pull, push, origin/upstream · `IMPLIED` · P2 · max L2

**Learning objectives**
- Explain what a remote is and what `origin` means.
- Distinguish `fetch` from `pull`, and say when `push` is rejected.

**Concept**

`[FACT · SRC-248]` **Remote repositories** are versions of your project hosted on the internet or a network; you can have several, each read-only or read/write for you. After `git clone`, you will see a remote named `origin`, the default name Git gives to the server you cloned from. `git fetch <remote>` downloads all the data from the remote that you do not yet have, but it does **not** merge it into your work or modify what you are working on. `git pull` (on a branch that tracks a remote branch) fetches and then merges that remote branch into your current branch; Git can be configured to rebase instead (`pull.rebase`). `git push <remote> <branch>` uploads your commits; it works only if nobody has pushed in the meantime. If someone else pushed first, your push is rejected, and you must fetch their work and incorporate it before you can push.

`[FLAG]` "Upstream" is used in two senses. In Git, the upstream of a local branch is the remote branch it tracks (what `git pull` and `git push` use by default). In forking workflows on hosting services, `upstream` is also a common name for the original project's remote, alongside `origin` for your own fork. Read the context.

```text
git clone https://example.org/bank/risk-models.git   # creates remote "origin"
git fetch origin            # download new commits; your files are unchanged
git pull                    # fetch + merge into the current branch
git push origin main        # upload; rejected if someone pushed first
```

`[ILLUSTRATIVE]` The URL is invented.

**Key terms**

| Term | Meaning |
|---|---|
| Remote | Another copy of the repository, usually on a server |
| `origin` | Default name of the remote you cloned from |
| `fetch` | Download only; nothing merged |
| `pull` | Fetch, then merge (or rebase if configured) |
| `push` | Upload your commits; rejected if the remote has commits you lack |

**Common mistakes**
- Thinking `git fetch` updates your working files. It only downloads.
- Thinking `origin` is a reserved keyword. It is just the default name.
- Forcing a push after a rejection instead of fetching and integrating first.

**Exam takeaways**
- `pull = fetch + merge`; `fetch` never touches your work.
- `origin` = default remote name after clone.
- Push rejected → fetch, integrate, push again.

---
### Lesson 1.6 · S1.A.4.06 · revert vs reset (soft/mixed/hard); stash; tags · `IMPLIED` · P2 · max L4

**Learning objectives**
- Explain what `git revert` does and why it is safe on shared branches.
- Predict where changes end up after `reset --soft`, `--mixed` and `--hard`.
- Use `stash` to set work aside, and create and share tags.

**Concept: revert**

`[FACT · SRC-255]` `git revert` takes one or more existing commits, reverses the changes they introduced, and records new commits for the reversal; it requires a clean working tree. It is used to undo the effect of earlier commits (often a single faulty one). The documentation contrasts it with `git reset --hard` (throws away uncommitted changes) and `git restore --source` (extracts files as they were in another commit), both of which can discard uncommitted work. `[EXPLANATION]` Because revert adds a commit instead of removing one, history that colleagues already have stays valid. That is why revert is the normal way to undo a commit that has been pushed.

**Concept: reset**

`[FACT · SRC-254]` Git manages three "trees": **HEAD** (the last commit snapshot, the next commit's parent), the **index** (the proposed next commit) and the **working directory** (your sandbox). `git reset <commit>` works in up to three steps:
1. Move the branch that HEAD points to, to `<commit>`. With `--soft`, it stops here.
2. Update the index to match that commit. With `--mixed`, it stops here; **`--mixed` is the default** when no option is given.
3. Update the working directory to match the index. Only `--hard` goes this far.

`[FACT · SRC-254]` `--hard` is the only way to make reset dangerous, and one of the very few cases where Git actually destroys data.

| Command | Branch pointer | Index (staging) | Working files | Where the undone commit's changes end up |
|---|---|---|---|---|
| `git reset --soft HEAD~1` | Moves back | Unchanged | Unchanged | Still staged, ready to recommit |
| `git reset HEAD~1` (mixed) | Moves back | Reset | Unchanged | In the working tree, unstaged |
| `git reset --hard HEAD~1` | Moves back | Reset | Reset | Gone from the working tree |

`[DERIVED]` Checked in a scratch repository: after `reset --soft HEAD~1`, `git status --short` showed `M  a.txt` (staged); after a further `git reset HEAD` it showed ` M a.txt` (unstaged, still in the file). `[EXPLANATION]` `HEAD~1` means "the commit before HEAD".

**Concept: stash**

`[FACT · SRC-253]` Stashing takes the dirty state of your working directory (modified tracked files and staged changes) and saves it on a stack of unfinished changes that you can reapply at any time, even on a different branch. `git stash` (or `git stash push`) saves; `git stash list` shows the stack; `git stash apply` reapplies the most recent stash but keeps it on the stack; `git stash pop` reapplies it and immediately drops it. By default only tracked files are stashed; `-u` (`--include-untracked`) also stashes untracked files.

**Concept: tags**

`[FACT · SRC-249]` Tags typically mark release points such as `v1.0`. A **lightweight** tag is just a pointer to a specific commit, like a branch that does not move. An **annotated** tag (`git tag -a`) is stored as a full object with the tagger's name, email, date and a message, and can be signed. By default `git push` does not transfer tags; push one with `git push origin <tagname>` or all with `--tags`.

**Worked example (choosing an undo, L4)** `[ILLUSTRATIVE]`

| Situation | Command | Why |
|---|---|---|
| A commit with a wrong rate table is already on the shared `main` branch | `git revert <commit>` | Adds an undo commit; colleagues' history stays valid |
| Your last local commit had a poor message and a missing file; nothing pushed | `git reset --soft HEAD~1`, fix, recommit | Changes stay staged, ready to recommit |
| You staged files by mistake but want to keep the edits | `git reset` (mixed, default) | Unstages; files keep your edits |
| An urgent fix is needed but your half-finished edits are not ready to commit | `git stash`, fix, then `git stash pop` | Sets the edits aside and restores them |
| Throw away all local experiments since the last commit | `git reset --hard` | Discards changes: the dangerous option |

**Key terms**

| Term | Meaning |
|---|---|
| `revert` | New commit that reverses an earlier commit |
| `reset --soft / --mixed / --hard` | Move branch only / also reset index (default) / also reset files |
| `HEAD~1` | The commit before HEAD |
| Stash | Stack of set-aside uncommitted changes |
| `apply` vs `pop` | Reapply and keep / reapply and drop |
| Lightweight vs annotated tag | Bare pointer / full object with author, date, message |

**Common mistakes**
- Using `reset` to undo a pushed commit on a shared branch. Use `revert`.
- Thinking plain `git reset` is `--soft`. The default is `--mixed`.
- Expecting `git stash` to save new untracked files. Add `-u`.
- Expecting `git push` to send tags. Push them explicitly.

**Exam takeaways**
- revert = add an undo commit (safe for shared history); reset = move the branch (rewrites local history).
- soft → staged; mixed (default) → unstaged; hard → discarded.
- stash saves tracked changes; pop = apply + drop.
- Tags mark releases; annotated tags carry metadata; push tags explicitly.

---

### Lesson 1.7 · S1.A.4.07 · .gitignore and what not to commit (secrets, large binaries) · `IMPLIED` · P2 · max L2

**Learning objectives**
- Read `.gitignore` patterns.
- Explain why `.gitignore` does not affect files that are already tracked.
- List what should not be committed and what to do if a secret is committed.

**Concept**

`[FACT · SRC-257]` A `.gitignore` file specifies intentionally untracked files that Git should ignore. Files already tracked by Git are not affected: to stop tracking one, remove it from the index with `git rm --cached <file>` and then add it to `.gitignore`.

`[FACT · SRC-247]` Pattern rules: blank lines and lines starting with `#` are ignored; standard glob patterns apply recursively through the whole working tree; a leading `/` avoids recursion (matches only at that level); a trailing `/` matches a directory; a leading `!` negates a pattern; `**` matches nested directories (`a/**/z` matches `a/z`, `a/b/z`, `a/b/c/z`).

```text
# .gitignore for a data science project (illustrative)
.env                 # secrets and credentials
*.pkl                # serialised models
data/                # any directory named data, at any level
/notes.txt           # only notes.txt at the top level
*.log
!keep.log            # but do track keep.log
```

`[FACT · SRC-261]` If a secret such as a password, token or credential is committed, the first step is to **revoke or rotate** it. Removing it from history requires rewriting history, which needs careful coordination with collaborators. To prevent leaks, list such files in `.gitignore`, avoid hardcoding secrets in code, and use environment variables or a secret-management service. `[EXPLANATION]` Deleting the file in a new commit is not enough: earlier commits still contain it, and every clone has the full history (Lesson 1.1).

`[FACT · SRC-262]` `[VERSIONED as of 2026-12-05]` On GitHub, Git warns when you add a file larger than 50 MiB and GitHub blocks files larger than 100 MiB; repositories should ideally stay under 1 GB. Larger files need Git Large File Storage (Git LFS), and large databases are better kept in a file-sharing service. `[EXPLANATION]` For a data team, raw datasets, model weights and generated outputs usually belong in data storage, not in the code repository.

**Key terms**

| Term | Meaning |
|---|---|
| `.gitignore` | Patterns for untracked files Git should ignore |
| `git rm --cached` | Stop tracking a file but keep it on disk |
| Secret | Password, API key, token or credential |
| Rotate | Replace a leaked credential with a new one |
| Git LFS | Extension for tracking large files outside normal Git storage |

**Common mistakes**
- Adding an already-committed file to `.gitignore` and expecting Git to stop tracking it.
- Thinking that deleting a committed secret in the next commit removes it.
- Committing datasets or model files "just once" to share them.

**Exam takeaways**
- `.gitignore` affects only untracked files; use `git rm --cached` for tracked ones.
- `/x` top level only; `x/` directory; `!x` negate; `**` nested.
- Leaked secret: revoke or rotate first; history rewrite is a separate, coordinated step.
- Large binaries: keep out of Git (or use Git LFS).

---

### Lesson 1.8 · S1.A.4.08 · Pull/merge requests and code review · `IMPLIED` · P2 · max L2

**Learning objectives**
- Explain what a pull (merge) request is and why teams use one.
- Name the review outcomes and the role of draft pull requests and required reviews.

**Concept**

`[FACT · SRC-258]` On GitHub, "Pull requests are proposals to merge code changes into a project"; they let a team discuss and review changes before merging them. A **draft** pull request cannot be merged, and code owners are not automatically asked to review it until it is marked ready for review. `[FACT · SRC-259]` Anyone with read access can review and comment. A review can **Comment** (general feedback without approving or requesting changes), **Approve** (signals the changes are ready to merge) or **Request changes** (feedback the author should address before merging). Repository administrators can require approvals before merging, to protect important branches.

`[FACT · SRC-260]` GitHub flow, a lightweight branch-based workflow, puts the pull request in context: create a branch, make changes, create a pull request, address review comments, merge the pull request, delete the branch. Changes do not reach the default branch until the branch is merged.

`[FLAG]` "Merge request" is GitLab's name for the same idea; this course did not inspect GitLab's documentation, so only the GitHub terms are sourced here.

`[EXPLANATION]` Code review catches bugs, shares knowledge and enforces standards before code reaches the main branch. In a bank, required reviews also create an audit trail: who proposed a change, who approved it and when.

**Key terms**

| Term | Meaning |
|---|---|
| Pull request (PR) / merge request | Proposal to merge a branch's changes, with discussion and review |
| Draft PR | Work in progress; cannot be merged |
| Approve / Request changes / Comment | The three review outcomes on GitHub |
| Required reviews | Rule that approvals are needed before merging |

**Common mistakes**
- Thinking a pull request is a Git command. It is a hosting-service feature (`git pull` is unrelated).
- Thinking "Comment" blocks a merge. "Request changes" signals that the author must address feedback.

**Exam takeaways**
- PR = proposal to merge, reviewed before merging.
- Review outcomes: Comment, Approve, Request changes. Draft PRs cannot be merged.
- GitHub flow: branch → change → PR → review → merge → delete branch.

---

### Lesson 1.9 · S1.A.4.09 · Branching strategies: GitFlow, trunk-based development, feature branches · `IMPLIED` · P2 · max L2

**Learning objectives**
- Describe the branches in GitFlow and where each starts and merges.
- Describe trunk-based development and how feature branches fit in it.
- Match a strategy to a team's release style.

**Concept**

`[FACT · SRC-263]` **GitFlow** (Vincent Driessen's "successful Git branching model") has two main branches with an infinite lifetime, `master` and `develop`, plus supporting branches:
- **feature** branches start from `develop` and merge back into `develop`;
- **release** branches start from `develop` and merge into both `develop` and `master`;
- **hotfix** branches start from `master` and merge into both `master` and `develop`.

Merges use `--no-ff`, which always creates a merge commit so a feature's commits stay grouped. `[FACT · SRC-263]` In a 2020 note, the author says the model was designed for explicitly versioned software and suggests that teams doing continuous delivery of web apps adopt a much simpler workflow, such as GitHub flow.

`[FACT · SRC-264]` In **trunk-based development**, developers collaborate on code in a single branch called "trunk" and resist pressure to create other long-lived development branches. Short-lived feature branches may be used for code review and build checks (continuous integration). Release branches may be cut from trunk just in time and deleted some time after release. Trunk-based development is described as a key enabler of continuous integration.

`[EXPLANATION]` A **feature branch** is simply a branch for one piece of work, merged when done. GitHub flow (Lesson 1.8) is a feature-branch workflow with a single long-lived default branch.

| | GitFlow | Trunk-based | Feature branches (e.g. GitHub flow) |
|---|---|---|---|
| Long-lived branches | `master` + `develop` | Trunk only | Default branch only |
| Typical fit | Scheduled, versioned releases | Continuous integration and delivery | Small teams, frequent merges |
| Branch life | Features can live long | Hours to a day or two | Short |

`[FLAG]` The "typical fit" and "branch life" rows are the author's summary of the two sources, not quoted rules.

**Key terms**

| Term | Meaning |
|---|---|
| GitFlow | `master` + `develop` with feature, release and hotfix branches |
| Hotfix branch | From `master`, merged into `master` and `develop` |
| Trunk-based development | Everyone integrates into one trunk; no long-lived branches |
| Feature branch | Branch for one piece of work |

**Common mistakes**
- Saying hotfix branches start from `develop`. They start from `master`.
- Thinking trunk-based development forbids all branches. Short-lived branches for review are allowed.

**Exam takeaways**
- GitFlow: feature (develop → develop), release (develop → develop + master), hotfix (master → master + develop).
- Trunk-based: one trunk, short-lived branches, enables continuous integration.

---

### Lesson 1.10 · S1.A.4.10 · Semantic versioning (MAJOR.MINOR.PATCH) · `SUPPORTING` · P3 · max L2

**Learning objectives**
- Increment a semantic version correctly for a described change.
- Read pre-release labels and version zero.

**Concept**

`[FACT · SRC-265]` Semantic Versioning 2.0.0 uses version numbers of the form **MAJOR.MINOR.PATCH**. Increment:
- **MAJOR** when you make incompatible API changes;
- **MINOR** when you add functionality in a backward-compatible manner;
- **PATCH** when you make backward-compatible bug fixes.

`[FACT · SRC-265]` The patch number must be reset to 0 when the minor number is incremented. `[EXPLANATION]` Likewise, minor and patch both reset to 0 when major is incremented. `[FACT · SRC-265]` Pre-release and build-metadata labels can be added as extensions (for example `1.0.0-alpha`), and a pre-release has lower precedence than the normal version: `1.0.0-alpha < 1.0.0`. Major version zero (`0.y.z`) is for initial development.

**Worked example** `[ILLUSTRATIVE]` `[DERIVED]`

A credit-scoring library is at version 2.4.1.

| Change | New version |
|---|---|
| Fix a rounding bug; no interface change | 2.4.2 |
| Add an optional `explain()` method; old code still works | 2.5.0 |
| Rename `score()` to `predict_score()`, breaking existing callers | 3.0.0 |

`[EXPLANATION]` Git tags (Lesson 1.6) are the usual way to mark these versions in a repository, for example `git tag -a v2.5.0`.

**Key terms**

| Term | Meaning |
|---|---|
| MAJOR | Incompatible change |
| MINOR | New backward-compatible functionality |
| PATCH | Backward-compatible bug fix |
| Pre-release | Label such as `-alpha`; ranks below the release |

**Common mistakes**
- Bumping MINOR for a breaking change.
- Forgetting to reset PATCH to 0 when MINOR goes up (2.4.1 → 2.5.0, not 2.5.1).

**Exam takeaways**
- MAJOR.MINOR.PATCH = breaking . feature . fix; reset the numbers to the right.
- `1.0.0-alpha` < `1.0.0`; `0.y.z` = initial development.

---

### Unit 1 comparisons

| Pair | Difference |
|---|---|
| Centralised vs distributed VCS | One server holds history vs every clone holds full history |
| Working tree vs staging area vs repository | Files you edit vs next commit's content vs recorded commits |
| `git diff` vs `git diff --staged` | Unstaged changes vs staged changes |
| Fast-forward vs three-way merge | Pointer moves, no merge commit vs merge commit with two parents |
| Merge vs rebase | Preserves history vs linear history by rewriting commits |
| Rebase vs cherry-pick | Replay a whole branch onto a new base vs copy chosen commits |
| `fetch` vs `pull` | Download only vs download and merge |
| `revert` vs `reset` | New undo commit vs move the branch pointer |
| `reset --soft` vs `--mixed` vs `--hard` | Keep staged vs unstage (default) vs discard |
| `stash apply` vs `stash pop` | Reapply and keep vs reapply and drop |
| Lightweight vs annotated tag | Pointer vs full object with metadata |
| GitFlow vs trunk-based | `master` + `develop` + supporting branches vs one trunk with short-lived branches |

### Unit 1 misconceptions checklist

- [ ] "A distributed VCS has no central server." No: teams usually share one, but every clone is complete.
- [ ] "`git add` stages a file permanently." No: it stages that version only.
- [ ] "`git diff` shows all changes since the last commit." No: only unstaged ones.
- [ ] "`git branch x` switches to x." No: it only creates the pointer.
- [ ] "Every merge makes a merge commit." No: not a fast-forward.
- [ ] "Rebase is fine on shared branches." No: never rebase pushed commits others use.
- [ ] "`git fetch` changes my files." No: it only downloads.
- [ ] "Plain `git reset` is soft." No: the default is mixed.
- [ ] "`.gitignore` untracks committed files." No: use `git rm --cached`.
- [ ] "Deleting a committed password fixes the leak." No: rotate it first; it is still in history.
- [ ] "A hotfix branch starts from develop." No: from master.
- [ ] "Adding a feature bumps MAJOR." No: MINOR, unless it breaks compatibility.

### Banking applications `[ILLUSTRATIVE]`

- **Audit trail for models:** every change to a credit-scoring model's code is a commit with an author, a time and a message; tags such as `v3.1.0` mark the exact code behind each production release.
- **Controlled releases:** a required-review rule means no change reaches the main branch without an approver, supporting change-management controls.
- **Safe rollback:** if a pushed change breaks a nightly risk report, `git revert` adds an undo commit without rewriting the shared history.
- **Urgent fixes:** a hotfix branch from the release line (GitFlow) or a cherry-picked fix commit gets a correction into production without unreleased features.
- **Keeping secrets out:** database passwords and API keys live in environment variables or a vault, with `.env` in `.gitignore`; a leaked key is rotated immediately.
- **Data stays out of the repo:** customer data and large model files are never committed; the repository holds code and configuration only.

### Unit 1 self-check (for your own understanding, not scored)

1. Which VCS model loses all ability to commit when its server is down? *(Centralised.)*
2. You staged a file and then edited it again. What does `git diff` show? *(Only the newer, unstaged edit.)*
3. `main` has not moved since `feature` branched off. What kind of merge happens? *(Fast-forward.)*
4. A pushed commit broke the build on a shared branch. Revert or reset? *(Revert.)*
5. After `git reset --soft HEAD~1`, where are the undone changes? *(Staged.)*
6. Version 4.2.7 gains a backward-compatible feature. New version? *(4.3.0.)*

### Unit 1 revision summary

- **Concepts:** VCS records versions; centralised = one server, single point of failure; distributed (Git) = every clone has full history; SHA-1 checksums; snapshots.
- **Basics:** working tree → `add` → staging area → `commit` → repository; `diff` unstaged, `diff --staged` staged; `commit -a` tracked files only.
- **Branching:** branch = pointer, HEAD = current branch; fast-forward vs three-way merge (merge commit, two parents); conflict → edit, `add`, `commit`.
- **Rewriting:** rebase = linear history, never on pushed commits; cherry-pick copies commits.
- **Remotes:** `origin`; `fetch` downloads only; `pull` = fetch + merge; push rejected if behind.
- **Undo:** revert adds an undo commit; reset soft/mixed (default)/hard; stash apply/pop; tags lightweight/annotated, pushed explicitly.
- **Ignore:** `.gitignore` for untracked files; `git rm --cached`; rotate leaked secrets; keep large files out (Git LFS).
- **Collaboration:** PR = proposal to merge with review (Comment, Approve, Request changes); GitHub flow.
- **Strategies:** GitFlow (master, develop, feature, release, hotfix); trunk-based (one trunk, short-lived branches).
- **SemVer:** MAJOR breaking, MINOR feature, PATCH fix; reset to the right.

---

## Module M03 final revision sheet (one page)

| Topic | Remember |
|---|---|
| VCS | Records changes so versions can be recalled |
| CVCS vs DVCS | One server (single point of failure) vs full history in every clone |
| Git internals | Snapshots; SHA-1 40-hex checksums; most operations local |
| Three areas | Working tree → staging area (index) → repository |
| States | Modified → staged → committed |
| Commands | init, clone, add, commit, status, log, diff |
| diff | Plain = unstaged; `--staged` = staged vs last commit |
| Branch | Lightweight movable pointer; HEAD = current branch; `switch -c` creates and switches |
| Merge | Fast-forward (no divergence) vs three-way (common ancestor, merge commit, 2 parents) |
| Conflict | Markers `<<<<<<<` `=======` `>>>>>>>`; edit → add → commit |
| Rebase | Replay onto new base; linear; never rebase pushed commits |
| Cherry-pick | Apply chosen commits' changes as new commits |
| Remotes | `origin`; fetch (download) vs pull (fetch + merge); push rejected if behind |
| revert | New commit undoing an old one; safe on shared branches |
| reset | soft (staged) / mixed default (unstaged) / hard (discarded, dangerous) |
| stash | Tracked changes only unless `-u`; apply keeps, pop drops |
| Tags | Lightweight pointer vs annotated object; push explicitly |
| .gitignore | Untracked only; `/` top level, trailing `/` dir, `!` negate, `**` nested |
| Secrets | Revoke/rotate first; history keeps old commits |
| Large files | GitHub warns >50 MiB, blocks >100 MiB; Git LFS |
| Pull request | Proposal to merge; Comment / Approve / Request changes; drafts can't merge |
| GitFlow | master + develop; feature, release, hotfix branches |
| Trunk-based | Single trunk; short-lived branches; enables CI |
| SemVer | MAJOR.MINOR.PATCH = breaking.feature.fix; `1.0.0-alpha` < `1.0.0` |

## Sources cited in this module

All IDs resolve in `academic-handoff/source_register.csv` (SRC-001) or, for the new sources SRC-245 to SRC-265, in `m03_source_additions.csv` until they are merged into the register. See `m03_content_manifest.json` → `sources` for what each supports and how it was accessed.

*End of module M03 notes.*
