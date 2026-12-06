# CLAUDE.md

A local study app for one user, built for the SBI Deputy Manager (Data Scientist) exam.

## Read-only inputs

- `academic/` and `study-course/` are read-only. Never edit, reformat, re-encode, rename or regenerate any file in them, and that includes line endings (some files are CRLF).
- `.gitattributes` turns off line-ending conversion for these folders, so git keeps them byte-exact. Do not remove those rules.
- All code lives in `app/`. Nothing else in the repo is written by code changes.
- `content-manifest.json` records the SHA-256 of every input file. If a hash no longer matches, stop and tell the user. Do not "fix" the file and do not refresh the manifest. Regenerate the manifest only when the user says the inputs were updated on purpose, with `npm run content:manifest -w @sbi-dm/core -- --inputs-changed-on-purpose`.

## Precedence

When sources conflict, the higher one wins:

1. SBI official syllabus (`academic/source/official_syllabus.json`)
2. Academic package v1.1.1 (`academic/source/`)
3. `study-course/policy/revision_rules_effective.json`, which governs the workflow
4. The diagnostic (`academic/diagnostic/`)

For mastery, SRS and priority, use `study-course/policy/revision_rules_effective.json`. Never use `academic/source/revision_rules.json` for these.

## Serving rules

- **Production (default):** serve an item only if it passes `item_schema` in `academic/source/mock_blueprints.json` AND its `status` is exactly `"APPROVED"`.
- **Pilot review mode (`APP_MODE=pilot_review`):** may also serve `DRAFT_FOR_REVIEW`, and must label those items as drafts on screen. Never serve `REVISE`, `RETIRED` or an item without a status, in any mode.
- The status check is an exact string comparison on each item's own `status`. A value such as `"DRAFT_FOR_REVIEW: not yet human-reviewed"` does not count as `DRAFT_FOR_REVIEW`.
- A file's top-level `status` (for example in `pilot_practice_questions.json`, `authoring/*_items_full.json` and `diagnostic_stage1_v1.json`) describes the file. It is never an item and never grants or blocks serving on its own.
- An item's status comes from its author record in `study-course/authoring/*_items_full.json`, matched by `item_id`. The learner copies (`*_practice_questions.json`) still say `DRAFT_FOR_REVIEW` and their status is ignored; loading fails if a learner file and its author records hold different `item_id`s.
- Count items by `item_id`, never by counting `"status"` strings. Item IDs are unique across all modules. Current inventory:
  - Diagnostic: 50 items, IT-00001 to IT-00050 (`academic/diagnostic/diagnostic_stage1_v1.json`, `items[]`).
  - Pilot (M09): 51 items, IT-10001 to IT-10051, all `DRAFT_FOR_REVIEW`.
  - The other 20 modules (M01-M08, M10-M21): 780 items, 778 `APPROVED` and 2 `RETIRED` (IT-13177, IT-13200).
- So production mode serves 778 items, and pilot_review mode serves 829 (the 778 plus the 51 M09 drafts, labelled).

## Modules

- The loader finds the 21 modules from `study-course/mXX_content_manifest.json` and `study-course/pilot_content_manifest.json`; each manifest's `files` block names its notes, learner questions and author records. Do not hard-code module file paths.
- Lesson numbers ("1.2") repeat across modules, so a lesson's key is `M06-1.2`. Units are addressed per module.
- Optional boxes (`> **Optional · Beyond syllabus|Manager syllabus · <ID> · <title>** · …`) sit inside lesson bodies. Beyond-syllabus boxes are ENRICHMENT whether the badge is written in backticks, as plain text or left out. Optional boxes never have practice questions; loading fails if an item targets one.

## Study-first

- Never lock, hide or skip a lesson. Every lesson stays reachable whatever the user's mastery or diagnostic results are.
- Diagnostic results never change `p_mastery`.

## Stack

- Windows, Node 24, npm workspaces:
  - `app/core`: pure TypeScript domain logic, with no I/O, no Node APIs and no framework imports. `app/core/src` must stay free of Node APIs, and a test enforces this. Content arrives through the `ContentSource` interface, and the only Node adapter is `app/core/node/` (`@sbi-dm/core/node`).
  - Load content only through `loadContent()` in `app/core/src/content/`. It checks every input against `content-manifest.json` before parsing.
  - `app/server`: Fastify, with storage in `node:sqlite`.
  - `app/web`: React + Vite. It talks to the server only through `/api` (Vite proxies it in development) and renders note markdown without raw HTML.
- `npm run dev` (`scripts/dev.mjs`) starts the server (`node --watch`) and Vite together; open the web URL it prints. Both listen on 127.0.0.1 only.
- Zod for validation, Vitest for tests.
- Shell commands must work on Windows. Use Node scripts rather than POSIX-only tools in npm scripts.

## Working rules

- Every change needs tests. Serving, precedence and study-first rules each need explicit tests, including the edge cases above.
- Run `npm test` from the repo root before finishing, and report any failures as they are.
