import { z } from "zod";
import { type ContentIssue, throwIfIssues, zodIssues } from "./errors.ts";
import { parseJson } from "./text.ts";
import { bulletIdSchema, itemIdSchema, microtopicIdSchema } from "./vocab.ts";

/** Module manifests live directly in study-course/: mXX_content_manifest.json, plus the M09 pilot's. */
export const MODULE_MANIFEST_PATH = /^study-course\/(?:m\d{2}|pilot)_content_manifest\.json$/;
/** The pilot module's manifest. Its module may serve DRAFT_FOR_REVIEW items in pilot_review mode. */
export const PILOT_MANIFEST_PATH = "study-course/pilot_content_manifest.json";
/** Every path in a manifest's `files` block is relative to this folder. */
export const MODULE_FILES_ROOT = "study-course";

const lineNumber = z.int().positive();

/** A file name relative to study-course/, such as "m06_learning_notes.md" or "authoring/m06_items_full.json". */
const moduleFile = (extension: "md" | "json") =>
  z.string().regex(new RegExp(`^[a-z0-9_]+(?:/[a-z0-9_]+)*\\.${extension}$`), `must be a plain .${extension} path inside study-course/`);

const bridgeSectionSchema = z.looseObject({
  bridge_section: z.string().regex(/^Bridge \d+\.\d+$/),
  heading: z.string().min(1),
  start_line: lineNumber,
  end_line: lineNumber,
  previews_microtopics: z.array(z.looseObject({ microtopic_id: microtopicIdSchema })).min(1),
});

const manifestMicrotopicSchema = z.looseObject({
  microtopic_id: microtopicIdSchema,
  notes_section: z.looseObject({
    section_heading: z.string().min(1),
    /** "1.2" for a lesson; anything else (e.g. "optional box (Beyond syllabus)") is an optional box. */
    lesson: z.string().min(1),
    start_line: lineNumber,
    end_line: lineNumber,
  }),
  practice_items: z.array(z.looseObject({ item_id: itemIdSchema })).optional(),
});

const officialBulletSchema = z.looseObject({
  official_bullet_id: bulletIdSchema,
  unit: z.string().regex(/^Unit \d+$/),
  microtopics: z.array(manifestMicrotopicSchema).min(1),
});

const practiceSetSchema = z.looseObject({
  set_id: z.string().regex(/^PS-M\d{2}-U\d+$/, "must look like PS-M09-U1"),
  bullet: bulletIdSchema,
  item_ids: z.array(itemIdSchema).min(1),
});

/** Light schema for a module content manifest (mXX_content_manifest.json or pilot_content_manifest.json). */
export const moduleManifestSchema = z.looseObject({
  version: z.string().min(1),
  module_id: z.string().regex(/^M\d{2}$/),
  module_title: z.string().min(1),
  status: z.string().min(1),
  files: z.looseObject({
    notes: moduleFile("md"),
    questions_learner: moduleFile("json"),
    item_author_records: moduleFile("json"),
  }),
  foundations_bridge: z.looseObject({ sections: z.array(bridgeSectionSchema).min(1) }).optional(),
  official_bullets: z.array(officialBulletSchema).min(1),
  practice_sets: z.array(practiceSetSchema).min(1),
  counts: z.looseObject({
    microtopics: z.int().nonnegative(),
    bridge_sections: z.int().nonnegative().optional(),
    items: z.int().nonnegative(),
  }),
});

export type ModuleManifest = z.infer<typeof moduleManifestSchema>;
export type ManifestMicrotopic = ModuleManifest["official_bullets"][number]["microtopics"][number];

/** True when a manifest notes_section names a lesson ("1.2"), false for an optional box. */
export const isLessonSection = (lesson: string) => /^\d+\.\d+$/.test(lesson);

export function parseModuleManifest(text: string, path: string): ModuleManifest {
  const parsed = moduleManifestSchema.safeParse(parseJson(text, path));
  if (!parsed.success) throwIfIssues(zodIssues(parsed.error, path));
  const manifest = parsed.data as ModuleManifest;

  const issues: ContentIssue[] = [];
  const microtopicCount = manifest.official_bullets.reduce((n, b) => n + b.microtopics.length, 0);
  if (microtopicCount !== manifest.counts.microtopics) {
    issues.push({ code: "SCHEMA_ERROR", path, message: `lists ${microtopicCount} microtopics, counts.microtopics is ${manifest.counts.microtopics}` });
  }
  const bridgeCount = manifest.foundations_bridge?.sections.length ?? 0;
  if (bridgeCount !== (manifest.counts.bridge_sections ?? 0)) {
    issues.push({ code: "SCHEMA_ERROR", path, message: `lists ${bridgeCount} bridge sections, counts.bridge_sections is ${manifest.counts.bridge_sections ?? 0}` });
  }
  const itemIds = manifest.practice_sets.flatMap((s) => s.item_ids);
  if (itemIds.length !== manifest.counts.items) {
    issues.push({ code: "SCHEMA_ERROR", path, message: `practice sets list ${itemIds.length} items, counts.items is ${manifest.counts.items}` });
  }
  const seen = new Set<string>();
  for (const id of itemIds) {
    if (seen.has(id)) issues.push({ code: "SCHEMA_ERROR", path, message: `item ${id} is in more than one practice set slot` });
    seen.add(id);
  }
  const setIds = manifest.practice_sets.map((s) => s.set_id);
  if (new Set(setIds).size !== setIds.length) issues.push({ code: "SCHEMA_ERROR", path, message: "practice set IDs are not unique" });
  for (const setId of setIds) {
    if (!setId.startsWith(`PS-${manifest.module_id}-`)) {
      issues.push({ code: "SCHEMA_ERROR", path, message: `practice set ${setId} does not belong to ${manifest.module_id}` });
    }
  }
  throwIfIssues(issues);
  return manifest;
}
