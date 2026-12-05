import { z } from "zod";
import { type ContentIssue, throwIfIssues, zodIssues } from "./errors.ts";
import { CONTENT_PATHS } from "./paths.ts";
import { parseJson } from "./text.ts";
import { bulletIdSchema, itemIdSchema, microtopicIdSchema } from "./vocab.ts";

const lineNumber = z.int().positive();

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
    lesson: z.string().min(1),
    start_line: lineNumber,
    end_line: lineNumber,
  }),
});

const officialBulletSchema = z.looseObject({
  official_bullet_id: bulletIdSchema,
  unit: z.string().regex(/^Unit \d+$/),
  microtopics: z.array(manifestMicrotopicSchema).min(1),
});

const practiceSetSchema = z.looseObject({
  set_id: z.string().regex(/^PS-[A-Z0-9]+-U\d+$/, "must look like PS-M09-U1"),
  bullet: bulletIdSchema,
  item_ids: z.array(itemIdSchema).min(1),
});

/**
 * Light schema for the pilot manifest. Its `files` block is out of date (it names `_build/` and
 * `../academic-handoff/`) and is deliberately not used: the loader takes paths from paths.ts.
 */
export const pilotManifestSchema = z.looseObject({
  version: z.string().min(1),
  module_id: z.string().regex(/^M\d{2}$/),
  status: z.string().min(1),
  foundations_bridge: z.looseObject({ sections: z.array(bridgeSectionSchema).min(1) }),
  official_bullets: z.array(officialBulletSchema).min(1),
  practice_sets: z.array(practiceSetSchema).min(1),
  counts: z.looseObject({
    microtopics: z.int().nonnegative(),
    bridge_sections: z.int().nonnegative(),
    items: z.int().nonnegative(),
  }),
});

export type PilotManifest = z.infer<typeof pilotManifestSchema>;

export function parsePilotManifest(text: string, path: string = CONTENT_PATHS.pilotManifest): PilotManifest {
  const parsed = pilotManifestSchema.safeParse(parseJson(text, path));
  if (!parsed.success) throwIfIssues(zodIssues(parsed.error, path));
  const manifest = parsed.data as PilotManifest;

  const issues: ContentIssue[] = [];
  const microtopicCount = manifest.official_bullets.reduce((n, b) => n + b.microtopics.length, 0);
  if (microtopicCount !== manifest.counts.microtopics) {
    issues.push({ code: "SCHEMA_ERROR", path, message: `lists ${microtopicCount} microtopics, counts.microtopics is ${manifest.counts.microtopics}` });
  }
  const bridgeCount = manifest.foundations_bridge.sections.length;
  if (bridgeCount !== manifest.counts.bridge_sections) {
    issues.push({ code: "SCHEMA_ERROR", path, message: `lists ${bridgeCount} bridge sections, counts.bridge_sections is ${manifest.counts.bridge_sections}` });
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
  throwIfIssues(issues);
  return manifest;
}
