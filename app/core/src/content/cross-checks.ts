import type { ContentIssue } from "./errors.ts";
import { checkItemSchemaDrift, LESSON_REF, type StudyItem } from "./item-schema.ts";
import type { StudyModule } from "./load.ts";
import type { VerifiedContent } from "./manifest.ts";
import type { Microtopic } from "./microtopics.ts";
import type { MockBlueprints } from "./mock-blueprints.ts";
import { isLessonSection } from "./module-manifest.ts";
import { CONTENT_PATHS as P } from "./paths.ts";
import type { PriorityPlanRow } from "./priority-plan.ts";
import type { RevisionRules } from "./revision-rules.ts";
import type { Syllabus } from "./syllabus.ts";

export interface CrossCheckInput {
  readonly verified: VerifiedContent;
  readonly syllabus: Syllabus;
  readonly microtopics: readonly Microtopic[];
  readonly priorityPlan: readonly PriorityPlanRow[];
  readonly mockBlueprints: MockBlueprints;
  readonly revisionRules: RevisionRules;
  readonly modules: readonly StudyModule[];
}

const sameSet = (a: Iterable<string>, b: Iterable<string>) => {
  const x = new Set(a);
  const y = new Set(b);
  return x.size === y.size && [...x].every((v) => y.has(v));
};

/** Checks that need more than one file. Returns every problem found. */
export function crossCheckContent(input: CrossCheckInput): ContentIssue[] {
  const issues: ContentIssue[] = [];
  const add = (path: string, message: string) => issues.push({ code: "CROSS_CHECK", path, message });
  const { syllabus, microtopics, priorityPlan, modules } = input;
  const microtopicIds = new Set(microtopics.map((m) => m.id));

  // Syllabus <-> microtopics
  if (syllabus.microtopicTotal !== microtopics.length) {
    add(P.microtopics, `has ${microtopics.length} rows but the syllabus bullets total ${syllabus.microtopicTotal} microtopics`);
  }
  const perBullet = new Map<string, number>();
  for (const m of microtopics) {
    if (!syllabus.bullets.has(m.bulletId)) add(P.microtopics, `${m.id} names bullet ${m.bulletId}, which is not in the syllabus`);
    perBullet.set(m.bulletId, (perBullet.get(m.bulletId) ?? 0) + 1);
  }
  for (const bullet of syllabus.bullets.values()) {
    const count = perBullet.get(bullet.id) ?? 0;
    if (count !== bullet.microtopicCount) {
      add(P.microtopics, `bullet ${bullet.id} has ${count} rows, the syllabus says ${bullet.microtopicCount}`);
    }
  }

  // Priority plan <-> microtopics
  if (!sameSet(priorityPlan.map((r) => r.microtopicId), microtopicIds)) {
    add(P.priorityPlan, "does not cover exactly the microtopic IDs in microtopics.csv");
  }

  // Item schema in the content <-> the Zod schema's reviewed copy
  for (const diff of checkItemSchemaDrift(input.mockBlueprints.item_schema)) {
    add(P.mockBlueprints, `item_schema differs from the copy the Zod schema was written from: ${diff}`);
  }

  // Effective revision rules were built on the frozen base file that is in the package
  const baseHash = input.verified.sha256(P.frozenRevisionRules);
  if (input.revisionRules._provenance.base_sha256 !== baseHash) {
    add(P.revisionRules, `_provenance.base_sha256 does not match ${P.frozenRevisionRules} (${baseHash})`);
  }

  // Modules <-> priority plan: one manifest per plan module, each covering exactly its plan rows.
  const planModules = new Map<string, string[]>();
  for (const row of priorityPlan) planModules.set(row.moduleId, [...(planModules.get(row.moduleId) ?? []), row.microtopicId]);
  const seenModules = new Map<string, string>();
  for (const module of modules) {
    const previous = seenModules.get(module.moduleId);
    if (previous) add(module.manifestPath, `module ${module.moduleId} is also described by ${previous}`);
    seenModules.set(module.moduleId, module.manifestPath);
  }
  for (const moduleId of planModules.keys()) {
    if (!seenModules.has(moduleId)) add(P.priorityPlan, `module ${moduleId} has no content manifest in study-course/`);
  }
  const pilots = modules.filter((m) => m.pilot);
  if (pilots.length !== 1) add(P.priorityPlan, `expected one pilot module, found ${pilots.length}`);
  if (!sameSet(priorityPlan.filter((r) => r.pilot).map((r) => r.microtopicId), pilots.flatMap(manifestMicrotopicIds))) {
    add(P.priorityPlan, "pilot_flag=Y rows do not match the microtopics in pilot_content_manifest.json");
  }

  // Item and practice-set IDs are unique across modules.
  const itemOwner = new Map<string, string>();
  const setOwner = new Map<string, string>();
  for (const module of modules) {
    for (const item of module.items) {
      const owner = itemOwner.get(item.item_id);
      if (owner) add(module.paths.itemRecords, `item_id ${item.item_id} is also used in ${owner}`);
      else itemOwner.set(item.item_id, module.moduleId);
    }
    for (const set of module.manifest.practice_sets) {
      const owner = setOwner.get(set.set_id);
      if (owner) add(module.manifestPath, `practice set ${set.set_id} is also used in ${owner}`);
      else setOwner.set(set.set_id, module.moduleId);
    }
  }

  for (const module of modules) checkModule(module, planModules.get(module.moduleId) ?? [], microtopicIds, add);
  return issues;
}

function manifestMicrotopicIds(module: StudyModule): string[] {
  return module.manifest.official_bullets.flatMap((b) => b.microtopics.map((m) => m.microtopic_id));
}

function checkModule(
  module: StudyModule,
  planMicrotopics: readonly string[],
  microtopicIds: ReadonlySet<string>,
  add: (path: string, message: string) => void,
): void {
  const { manifest, lessons, optionalBoxes, items, manifestPath } = module;
  const notesPath = module.paths.notes;
  const itemsPath = module.paths.itemRecords;
  const entries = manifest.official_bullets.flatMap((b) => b.microtopics);

  // Manifest <-> priority plan and microtopics.csv
  if (!sameSet(manifestMicrotopicIds(module), planMicrotopics)) {
    add(manifestPath, `microtopics do not match the learning_priority_plan.csv rows for ${module.moduleId}`);
  }
  for (const entry of entries) {
    if (!microtopicIds.has(entry.microtopic_id)) add(manifestPath, `microtopic ${entry.microtopic_id} is not in microtopics.csv`);
  }

  // Lessons <-> manifest. Several microtopics may share one lesson, so entries are grouped by lesson.
  const lessonByLine = new Map(lessons.map((l) => [l.headingLine, l]));
  const boxEntries = entries.filter((m) => !isLessonSection(m.notes_section.lesson));
  const expectSection = (label: string, start: number, end: number, heading: string, ids: readonly string[]) => {
    const lesson = lessonByLine.get(start);
    if (!lesson) {
      add(notesPath, `${label}: ${manifestPath} puts it at line ${start}, but no lesson heading is there`);
      return;
    }
    // The manifest may end a lesson just before an optional box that the parsed lesson body keeps.
    const boxFillsRest = boxEntries.some((m) => m.notes_section.start_line === end + 1 && m.notes_section.end_line === lesson.endLine);
    if (lesson.endLine !== end && !boxFillsRest) add(notesPath, `${lesson.ref} ends at line ${lesson.endLine}, ${manifestPath} says ${end}`);
    // Long headings may be truncated in a manifest, so it must be a prefix of the real one.
    if (!lesson.heading.startsWith(heading.replace(/^### /, ""))) add(notesPath, `${lesson.ref} heading does not start with the manifest heading`);
    if (!sameSet(lesson.microtopicIds, ids)) {
      add(notesPath, `${lesson.ref} has microtopics ${lesson.microtopicIds.join(", ")}, ${manifestPath} says ${ids.join(", ")}`);
    }
  };
  const manifestLessonLines = new Set<number>();
  for (const section of manifest.foundations_bridge?.sections ?? []) {
    manifestLessonLines.add(section.start_line);
    expectSection(section.bridge_section, section.start_line, section.end_line, section.heading, section.previews_microtopics.map((m) => m.microtopic_id));
  }
  const byLesson = new Map<string, typeof entries>();
  for (const entry of entries) {
    if (isLessonSection(entry.notes_section.lesson)) byLesson.set(entry.notes_section.lesson, [...(byLesson.get(entry.notes_section.lesson) ?? []), entry]);
  }
  for (const [number, group] of byLesson) {
    const first = group[0]!.notes_section;
    if (group.some((g) => g.notes_section.start_line !== first.start_line)) add(manifestPath, `lesson ${number} is listed with different start lines`);
    manifestLessonLines.add(first.start_line);
    expectSection(`Lesson ${number}`, first.start_line, first.end_line, first.section_heading, group.map((g) => g.microtopic_id));
  }
  for (const lesson of lessons) {
    if (!manifestLessonLines.has(lesson.headingLine)) add(notesPath, `${lesson.ref} is not listed in ${manifestPath}`);
    for (const id of lesson.microtopicIds) {
      if (!microtopicIds.has(id)) add(notesPath, `${lesson.ref} names microtopic ${id}, which is not in microtopics.csv`);
    }
  }

  // Optional boxes <-> manifest: same microtopic, same first line, inside a lesson, no practice items.
  const boxById = new Map(optionalBoxes.map((b) => [b.microtopicId, b]));
  for (const entry of boxEntries) {
    const ns = entry.notes_section;
    const box = boxById.get(entry.microtopic_id);
    if (!box) add(notesPath, `${entry.microtopic_id} (${ns.lesson}): ${manifestPath} puts an optional box at line ${ns.start_line}, but there is none`);
    else if (box.line !== ns.start_line) add(notesPath, `optional box ${box.microtopicId} starts at line ${box.line}, ${manifestPath} says ${ns.start_line}`);
    if ((entry.practice_items ?? []).length > 0) add(manifestPath, `optional box ${entry.microtopic_id} lists practice items; optional boxes have none`);
  }
  const boxEntryIds = new Set(boxEntries.map((m) => m.microtopic_id));
  for (const box of optionalBoxes) {
    if (!boxEntryIds.has(box.microtopicId)) add(notesPath, `optional box ${box.microtopicId} at line ${box.line} is not listed as an optional box in ${manifestPath}`);
    if (!lessons.some((l) => l.headingLine < box.line && box.endLine <= l.endLine)) {
      add(notesPath, `optional box ${box.microtopicId} at lines ${box.line}-${box.endLine} is not inside a lesson`);
    }
    if (lessons.some((l) => l.microtopicIds.includes(box.microtopicId))) {
      add(notesPath, `${box.microtopicId} is both an optional box and a lesson`);
    }
  }

  // Items <-> practice sets, lessons, optional boxes and microtopics
  const lessonByRef = new Map(lessons.map((l) => [l.ref, l]));
  const moduleMicrotopics = new Set(manifestMicrotopicIds(module));
  const bySet = new Map<string, StudyItem[]>();
  for (const item of items) {
    bySet.set(item.practice_set_id, [...(bySet.get(item.practice_set_id) ?? []), item]);
    if (!microtopicIds.has(item.microtopic_id)) add(itemsPath, `${item.item_id} microtopic ${item.microtopic_id} is not in microtopics.csv`);
    else if (!moduleMicrotopics.has(item.microtopic_id)) add(itemsPath, `${item.item_id} microtopic ${item.microtopic_id} is not a ${module.moduleId} microtopic`);
    if (boxById.has(item.microtopic_id)) {
      add(itemsPath, `${item.item_id} is for ${item.microtopic_id}, an optional box; optional boxes have no practice questions`);
    }
    const [, file, ref] = LESSON_REF.exec(item.lesson_ref) ?? [];
    if (file !== module.notesFile) {
      add(itemsPath, `${item.item_id} lesson_ref "${item.lesson_ref}" does not name ${module.notesFile}`);
      continue;
    }
    const lesson = lessonByRef.get(ref!);
    if (!lesson) add(itemsPath, `${item.item_id} lesson_ref "${ref}" does not match any lesson`);
    else if (!lesson.microtopicIds.includes(item.microtopic_id)) {
      add(itemsPath, `${item.item_id} is for ${item.microtopic_id} but ${ref} teaches ${lesson.microtopicIds.join(", ")}`);
    }
  }
  const manifestSets = new Set(manifest.practice_sets.map((s) => s.set_id));
  for (const set of manifest.practice_sets) {
    const ordered = (bySet.get(set.set_id) ?? []).sort((a, b) => a.set_position - b.set_position).map((i) => i.item_id);
    if (ordered.join(",") !== set.item_ids.join(",")) {
      add(itemsPath, `${set.set_id} items in set_position order are [${ordered.join(", ")}], ${manifestPath} lists [${set.item_ids.join(", ")}]`);
    }
  }
  for (const setId of bySet.keys()) {
    if (!manifestSets.has(setId)) add(itemsPath, `practice set ${setId} is not in ${manifestPath}`);
  }
}
