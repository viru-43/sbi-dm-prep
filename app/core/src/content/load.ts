import { crossCheckContent } from "./cross-checks.ts";
import { type ContentIssue, ContentLoadError, throwIfIssues } from "./errors.ts";
import { parseItemRecords, parseLearnerItemIds, type StudyItem } from "./item-schema.ts";
import { type Lesson, parseLessons } from "./lessons.ts";
import { type ContentManifest, verifyContent } from "./manifest.ts";
import { type Microtopic, parseMicrotopics } from "./microtopics.ts";
import { type MockBlueprints, parseMockBlueprints } from "./mock-blueprints.ts";
import {
  MODULE_FILES_ROOT,
  MODULE_MANIFEST_PATH,
  type ModuleManifest,
  parseModuleManifest,
  PILOT_MANIFEST_PATH,
} from "./module-manifest.ts";
import { type ModuleNotes, parseNoteSections } from "./note-sections.ts";
import { type OptionalBox, parseOptionalBoxes } from "./optional-boxes.ts";
import { CONTENT_PATHS as P } from "./paths.ts";
import { type PriorityPlanRow, parsePriorityPlan } from "./priority-plan.ts";
import { type RevisionRules, parseRevisionRules } from "./revision-rules.ts";
import type { ContentSource } from "./source.ts";
import { type Syllabus, parseSyllabus } from "./syllabus.ts";
import { decodeUtf8 } from "./text.ts";
import { parseStudyPolicy, type StudyPolicy } from "../study/policy.ts";

/** A lesson of one module. Lesson numbers ("1.2") repeat across modules; `key` does not. */
export interface ModuleLesson extends Lesson {
  readonly moduleId: string;
  /** Unique across all modules: "M06-1.2", "M09-0.3". */
  readonly key: string;
}

export const lessonKey = (moduleId: string, id: string) => `${moduleId}-${id}`;

/** One study module, found through its content manifest. */
export interface StudyModule {
  readonly moduleId: string;
  readonly title: string;
  /** True for the module described by pilot_content_manifest.json (M09). */
  readonly pilot: boolean;
  readonly manifestPath: string;
  readonly manifest: ModuleManifest;
  /** Repo paths of the module's files, from the manifest's `files` block. */
  readonly paths: { readonly notes: string; readonly learnerQuestions: string; readonly itemRecords: string };
  /** The notes file name used in lesson_ref, e.g. "m06_learning_notes.md". */
  readonly notesFile: string;
  /** Lessons in teaching order. */
  readonly lessons: readonly ModuleLesson[];
  /** The non-lesson parts of the notes: module sections and each unit's opening and closing sections. */
  readonly noteSections: ModuleNotes;
  /** Optional boxes inside lesson bodies. None of them has practice questions. */
  readonly optionalBoxes: readonly OptionalBox[];
  /** Author records, each with its own reviewed status. Loading an item does not make it servable. */
  readonly items: readonly StudyItem[];
}

export interface LoadedContent {
  readonly manifest: ContentManifest;
  readonly verifiedFileCount: number;
  readonly syllabus: Syllabus;
  readonly microtopics: readonly Microtopic[];
  readonly priorityPlan: readonly PriorityPlanRow[];
  readonly mockBlueprints: MockBlueprints;
  /** From study-course/policy/revision_rules_effective.json: the rules for mastery, SRS and priority. */
  readonly revisionRules: RevisionRules;
  /** Every module, in module-ID order. */
  readonly modules: readonly StudyModule[];
  /** The pilot module's ID (M09). */
  readonly pilotModuleId: string;
  /** All lessons: modules in module-ID order, each in teaching order. */
  readonly lessons: readonly ModuleLesson[];
  /** All author records, in module-ID order. Item IDs are unique across modules. */
  readonly items: readonly StudyItem[];
  /** Study-engine parameters parsed from revision_rules_effective.json and mock_blueprints.json. */
  readonly policy: StudyPolicy;
}

/** A module file path from a manifest's `files` block, as a repo path. */
const modulePath = (file: string) => `${MODULE_FILES_ROOT}/${file}`;

/**
 * Verifies every content file against content-manifest.json, then parses and cross-checks the
 * files the app uses. Modules are found from the module content manifests in study-course/
 * (mXX_content_manifest.json and pilot_content_manifest.json); each manifest names its notes,
 * learner questions and author records. Parsing reads the same bytes that were hashed. Throws
 * one ContentLoadError listing every problem; never writes anything.
 */
export async function loadContent(source: ContentSource): Promise<LoadedContent> {
  const verified = await verifyContent(source);
  const issues: ContentIssue[] = [];

  const step = <T>(path: string, parse: (text: string) => T): T | undefined => {
    try {
      return parse(decodeUtf8(verified.read(path), path));
    } catch (error) {
      if (error instanceof ContentLoadError) {
        issues.push(...error.issues);
        return undefined;
      }
      throw error;
    }
  };

  const syllabus = step(P.syllabus, (t) => parseSyllabus(t));
  const microtopics = step(P.microtopics, (t) => parseMicrotopics(t));
  const priorityPlan = step(P.priorityPlan, (t) => parsePriorityPlan(t));
  const mockBlueprints = step(P.mockBlueprints, (t) => parseMockBlueprints(t));
  const revisionRules = step(P.revisionRules, (t) => parseRevisionRules(t));

  const manifestPaths = verified.paths.filter((p) => MODULE_MANIFEST_PATH.test(p)).sort();
  if (manifestPaths.length === 0) {
    issues.push({ code: "FILE_MISSING", path: PILOT_MANIFEST_PATH, message: "no module content manifests found in study-course/" });
  }
  if (!manifestPaths.includes(PILOT_MANIFEST_PATH)) {
    issues.push({ code: "FILE_MISSING", path: PILOT_MANIFEST_PATH, message: "the pilot module manifest is not in content-manifest.json" });
  }

  const modules: StudyModule[] = [];
  for (const manifestPath of manifestPaths) {
    const manifest = step(manifestPath, (t) => parseModuleManifest(t, manifestPath));
    if (!manifest) continue;
    const paths = {
      notes: modulePath(manifest.files.notes),
      learnerQuestions: modulePath(manifest.files.questions_learner),
      itemRecords: modulePath(manifest.files.item_author_records),
    };
    const missing = Object.values(paths).filter((p) => !verified.paths.includes(p));
    for (const path of missing) {
      issues.push({ code: "FILE_MISSING", path, message: `is named in ${manifestPath} but is not in content-manifest.json` });
    }
    if (missing.length > 0) continue;

    const lessons = step(paths.notes, (t) => parseLessons(t, paths.notes));
    const noteSections = step(paths.notes, (t) => parseNoteSections(t, paths.notes));
    const optionalBoxes = step(paths.notes, (t) => parseOptionalBoxes(t, paths.notes));
    const learnerIds = step(paths.learnerQuestions, (t) => parseLearnerItemIds(t, paths.learnerQuestions));
    const items = step(paths.itemRecords, (t) => parseItemRecords(t, paths.itemRecords, manifest.counts.items));
    if (!lessons || !noteSections || !optionalBoxes || !learnerIds || !items) continue;

    // Status comes from the author records; the learner copy must hold exactly the same items.
    const authorIds = new Set(items.map((i) => i.item_id));
    const learnerSet = new Set(learnerIds);
    const onlyLearner = [...learnerSet].filter((id) => !authorIds.has(id));
    const onlyAuthor = [...authorIds].filter((id) => !learnerSet.has(id));
    if (onlyLearner.length > 0 || onlyAuthor.length > 0) {
      issues.push({
        code: "CROSS_CHECK",
        path: paths.learnerQuestions,
        message:
          `item_ids differ from ${paths.itemRecords}: ` +
          [onlyLearner.length > 0 ? `only in learner file [${onlyLearner.join(", ")}]` : "", onlyAuthor.length > 0 ? `only in author records [${onlyAuthor.join(", ")}]` : ""]
            .filter(Boolean)
            .join("; "),
      });
    }

    const lessonUnits = [...new Set(lessons.map((l) => l.unit))].join(",");
    const noteUnits = noteSections.units.map((u) => u.unit).join(",");
    if (lessonUnits !== noteUnits) {
      issues.push({ code: "CROSS_CHECK", path: paths.notes, message: `unit headings (${noteUnits}) do not match lesson units (${lessonUnits})` });
    }

    const moduleId = manifest.module_id;
    modules.push({
      moduleId,
      title: manifest.module_title,
      pilot: manifestPath === PILOT_MANIFEST_PATH,
      manifestPath,
      manifest,
      paths,
      notesFile: manifest.files.notes,
      lessons: lessons.map((l) => ({ ...l, moduleId, key: lessonKey(moduleId, l.id) })),
      noteSections,
      optionalBoxes,
      items,
    });
  }

  if (!syllabus || !microtopics || !priorityPlan || !mockBlueprints || !revisionRules) throw new ContentLoadError(issues);
  throwIfIssues(issues);

  modules.sort((a, b) => (a.moduleId < b.moduleId ? -1 : a.moduleId > b.moduleId ? 1 : 0));
  const content = { syllabus, microtopics, priorityPlan, mockBlueprints, revisionRules, modules };
  throwIfIssues(crossCheckContent({ verified, ...content }));
  const policy = parseStudyPolicy(revisionRules, mockBlueprints);

  return {
    manifest: verified.manifest,
    verifiedFileCount: verified.paths.length,
    ...content,
    pilotModuleId: modules.find((m) => m.pilot)!.moduleId,
    lessons: modules.flatMap((m) => m.lessons),
    items: modules.flatMap((m) => m.items),
    policy,
  };
}
