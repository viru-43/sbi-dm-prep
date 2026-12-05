import { crossCheckContent } from "./cross-checks.ts";
import { type ContentIssue, ContentLoadError, throwIfIssues } from "./errors.ts";
import { type PilotItem, parsePilotItems } from "./item-schema.ts";
import { type Lesson, parseLessons } from "./lessons.ts";
import { type ContentManifest, verifyContent } from "./manifest.ts";
import { type Microtopic, parseMicrotopics } from "./microtopics.ts";
import { type MockBlueprints, parseMockBlueprints } from "./mock-blueprints.ts";
import { type ModuleNotes, parseNoteSections } from "./note-sections.ts";
import { CONTENT_PATHS as P } from "./paths.ts";
import { type PilotManifest, parsePilotManifest } from "./pilot-manifest.ts";
import { type PriorityPlanRow, parsePriorityPlan } from "./priority-plan.ts";
import { type RevisionRules, parseRevisionRules } from "./revision-rules.ts";
import type { ContentSource } from "./source.ts";
import { type Syllabus, parseSyllabus } from "./syllabus.ts";
import { decodeUtf8 } from "./text.ts";
import { parseStudyPolicy, type StudyPolicy } from "../study/policy.ts";

export interface LoadedContent {
  readonly manifest: ContentManifest;
  readonly verifiedFileCount: number;
  readonly syllabus: Syllabus;
  readonly microtopics: readonly Microtopic[];
  readonly priorityPlan: readonly PriorityPlanRow[];
  readonly mockBlueprints: MockBlueprints;
  readonly pilotManifest: PilotManifest;
  /** From study-course/policy/revision_rules_effective.json: the rules for mastery, SRS and priority. */
  readonly revisionRules: RevisionRules;
  /** Pilot lessons in teaching order. */
  readonly lessons: readonly Lesson[];
  /** The non-lesson parts of the pilot notes: module sections and each unit's opening and closing sections. */
  readonly noteSections: ModuleNotes;
  /** Keyed pilot items (author records). Loading them does not make them servable. */
  readonly pilotItems: readonly PilotItem[];
  /** Study-engine parameters parsed from revision_rules_effective.json and mock_blueprints.json. */
  readonly policy: StudyPolicy;
}

/**
 * Verifies every content file against content-manifest.json, then parses and cross-checks the
 * files the app uses. Parsing reads the same bytes that were hashed. Throws one
 * ContentLoadError listing every problem; never writes anything.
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
  const pilotManifest = step(P.pilotManifest, (t) => parsePilotManifest(t));
  const revisionRules = step(P.revisionRules, (t) => parseRevisionRules(t));
  const lessons = step(P.learningNotes, (t) => parseLessons(t));
  const noteSections = step(P.learningNotes, (t) => parseNoteSections(t));
  const pilotItems = step(P.pilotItems, (t) => parsePilotItems(t));

  if (
    !syllabus || !microtopics || !priorityPlan || !mockBlueprints ||
    !pilotManifest || !revisionRules || !lessons || !noteSections || !pilotItems
  ) {
    throw new ContentLoadError(issues);
  }
  throwIfIssues(issues);

  const lessonUnits = [...new Set(lessons.map((l) => l.unit))].join(",");
  const noteUnits = noteSections.units.map((u) => u.unit).join(",");
  if (lessonUnits !== noteUnits) {
    throw new ContentLoadError([
      { code: "CROSS_CHECK", path: P.learningNotes, message: `unit headings (${noteUnits}) do not match lesson units (${lessonUnits})` },
    ]);
  }

  const content = {
    syllabus,
    microtopics,
    priorityPlan,
    mockBlueprints,
    pilotManifest,
    revisionRules,
    lessons,
    pilotItems,
  };
  throwIfIssues(crossCheckContent({ verified, ...content }));
  const policy = parseStudyPolicy(revisionRules, mockBlueprints);

  return { manifest: verified.manifest, verifiedFileCount: verified.paths.length, ...content, noteSections, policy };
}
