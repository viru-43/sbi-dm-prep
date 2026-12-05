import type { ContentIssue } from "./errors.ts";
import { checkItemSchemaDrift, type PilotItem } from "./item-schema.ts";
import type { Lesson } from "./lessons.ts";
import type { VerifiedContent } from "./manifest.ts";
import type { Microtopic } from "./microtopics.ts";
import type { MockBlueprints } from "./mock-blueprints.ts";
import { CONTENT_PATHS as P } from "./paths.ts";
import type { PilotManifest } from "./pilot-manifest.ts";
import type { PriorityPlanRow } from "./priority-plan.ts";
import type { RevisionRules } from "./revision-rules.ts";
import type { Syllabus } from "./syllabus.ts";

export interface CrossCheckInput {
  readonly verified: VerifiedContent;
  readonly syllabus: Syllabus;
  readonly microtopics: readonly Microtopic[];
  readonly priorityPlan: readonly PriorityPlanRow[];
  readonly mockBlueprints: MockBlueprints;
  readonly pilotManifest: PilotManifest;
  readonly revisionRules: RevisionRules;
  readonly lessons: readonly Lesson[];
  readonly pilotItems: readonly PilotItem[];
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
  const { syllabus, microtopics, priorityPlan, pilotManifest, lessons, pilotItems } = input;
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

  // Priority plan <-> microtopics <-> pilot manifest
  if (!sameSet(priorityPlan.map((r) => r.microtopicId), microtopicIds)) {
    add(P.priorityPlan, "does not cover exactly the microtopic IDs in microtopics.csv");
  }
  const manifestMicrotopics = pilotManifest.official_bullets.flatMap((b) => b.microtopics.map((m) => m.microtopic_id));
  if (!sameSet(priorityPlan.filter((r) => r.pilot).map((r) => r.microtopicId), manifestMicrotopics)) {
    add(P.priorityPlan, "pilot_flag=Y rows do not match the microtopics in pilot_content_manifest.json");
  }
  for (const id of manifestMicrotopics) {
    if (!microtopicIds.has(id)) add(P.pilotManifest, `microtopic ${id} is not in microtopics.csv`);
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

  // Lessons <-> pilot manifest and microtopics
  const lessonByLine = new Map(lessons.map((l) => [l.headingLine, l]));
  const lessonByRef = new Map(lessons.map((l) => [l.ref, l]));
  // Manifest sections that are not lessons of their own (e.g. the S2.A.1.09 optional box).
  // The manifest ends the host lesson just before such a box; the parsed lesson body keeps it.
  const embedded = pilotManifest.official_bullets
    .flatMap((b) => b.microtopics)
    .filter((m) => !/^\d+\.\d+$/.test(m.notes_section.lesson));
  const expectSection = (label: string, start: number, end: number, heading: string, ids: readonly string[]) => {
    const lesson = lessonByLine.get(start);
    if (!lesson) {
      add(P.learningNotes, `${label}: pilot manifest puts it at line ${start}, but no lesson heading is there`);
      return;
    }
    const boxFillsRest = embedded.some(
      (m) => m.notes_section.start_line === end + 1 && m.notes_section.end_line === lesson.endLine,
    );
    if (lesson.endLine !== end && !boxFillsRest) {
      add(P.learningNotes, `${lesson.ref} ends at line ${lesson.endLine}, pilot manifest says ${end}`);
    }
    // The manifest truncates long headings, so it must be a prefix of the real one.
    if (!lesson.heading.startsWith(heading.replace(/^### /, ""))) {
      add(P.learningNotes, `${lesson.ref} heading does not start with the pilot manifest heading`);
    }
    if (!sameSet(lesson.microtopicIds, ids)) {
      add(P.learningNotes, `${lesson.ref} has microtopics ${lesson.microtopicIds.join(", ")}, pilot manifest says ${ids.join(", ")}`);
    }
  };
  const manifestLessonLines = new Set<number>();
  for (const section of pilotManifest.foundations_bridge.sections) {
    manifestLessonLines.add(section.start_line);
    expectSection(section.bridge_section, section.start_line, section.end_line, section.heading, section.previews_microtopics.map((m) => m.microtopic_id));
  }
  for (const bullet of pilotManifest.official_bullets) {
    for (const m of bullet.microtopics) {
      const ns = m.notes_section;
      if (/^\d+\.\d+$/.test(ns.lesson)) {
        manifestLessonLines.add(ns.start_line);
        expectSection(`Lesson ${ns.lesson}`, ns.start_line, ns.end_line, ns.section_heading, [m.microtopic_id]);
      } else {
        // Not a lesson of its own: it must sit inside a lesson's body.
        const host = lessons.find((l) => l.headingLine < ns.start_line && ns.end_line <= l.endLine);
        if (!host) add(P.learningNotes, `${m.microtopic_id} (${ns.lesson}) lines ${ns.start_line}-${ns.end_line} are not inside any lesson`);
      }
    }
  }
  for (const lesson of lessons) {
    if (!manifestLessonLines.has(lesson.headingLine)) add(P.learningNotes, `${lesson.ref} is not listed in pilot_content_manifest.json`);
    for (const id of lesson.microtopicIds) {
      if (!microtopicIds.has(id)) add(P.learningNotes, `${lesson.ref} names microtopic ${id}, which is not in microtopics.csv`);
    }
  }

  // Items <-> practice sets, lessons and microtopics
  const bySet = new Map<string, PilotItem[]>();
  for (const item of pilotItems) {
    bySet.set(item.practice_set_id, [...(bySet.get(item.practice_set_id) ?? []), item]);
    if (!microtopicIds.has(item.microtopic_id)) add(P.pilotItems, `${item.item_id} microtopic ${item.microtopic_id} is not in microtopics.csv`);
    const ref = item.lesson_ref.replace(/^pilot_learning_notes\.md /, "");
    const lesson = lessonByRef.get(ref);
    if (!lesson) add(P.pilotItems, `${item.item_id} lesson_ref "${ref}" does not match any lesson`);
    else if (!lesson.microtopicIds.includes(item.microtopic_id)) {
      add(P.pilotItems, `${item.item_id} is for ${item.microtopic_id} but ${ref} teaches ${lesson.microtopicIds.join(", ")}`);
    }
  }
  const manifestSets = new Set(pilotManifest.practice_sets.map((s) => s.set_id));
  for (const set of pilotManifest.practice_sets) {
    const ordered = (bySet.get(set.set_id) ?? []).sort((a, b) => a.set_position - b.set_position).map((i) => i.item_id);
    if (ordered.join(",") !== set.item_ids.join(",")) {
      add(P.pilotItems, `${set.set_id} items in set_position order are [${ordered.join(", ")}], pilot manifest lists [${set.item_ids.join(", ")}]`);
    }
  }
  for (const setId of bySet.keys()) {
    if (!manifestSets.has(setId)) add(P.pilotItems, `practice set ${setId} is not in pilot_content_manifest.json`);
  }

  return issues;
}
