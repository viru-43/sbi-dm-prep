import { z } from "zod";
import { parseCsvTable } from "./csv.ts";
import { type ContentIssue, throwIfIssues, zodIssues } from "./errors.ts";
import { CONTENT_PATHS, EXPECTED_MICROTOPIC_ROWS } from "./paths.ts";
import {
  CLASSIFICATIONS,
  COGNITIVE_LEVELS,
  PRIORITY_TIERS,
  SECTION_IDS,
  SUBSECTION_ID,
  bulletIdSchema,
  intCell,
  microtopicIdSchema,
  numberCell,
  yesNoCell,
} from "./vocab.ts";

const rowSchema = z
  .object({
    microtopic_id: microtopicIdSchema,
    section_id: z.enum(SECTION_IDS),
    subsection_id: z.string().regex(SUBSECTION_ID),
    official_bullet_id: bulletIdSchema,
    official_bullet_text: z.string().min(1),
    microtopic: z.string().min(1),
    classification: z.enum(CLASSIFICATIONS),
    in_dm_official_scope: yesNoCell,
    banking_context: yesNoCell,
    target_cognitive_levels: z
      .string()
      .transform((v) => v.split(";"))
      .pipe(z.array(z.enum(COGNITIVE_LEVELS)).min(1)),
    max_cognitive_level: z.enum(COGNITIVE_LEVELS),
    est_learning_minutes: intCell,
    static_priority_score: numberCell,
    priority_tier: z.enum(PRIORITY_TIERS),
  })
  .superRefine((row, ctx) => {
    if (!row.microtopic_id.startsWith(`${row.official_bullet_id}.`)) {
      ctx.addIssue({ code: "custom", path: ["microtopic_id"], message: `is not under bullet ${row.official_bullet_id}` });
    }
    if (!row.official_bullet_id.startsWith(`${row.subsection_id}.`)) {
      ctx.addIssue({ code: "custom", path: ["official_bullet_id"], message: `is not under subsection ${row.subsection_id}` });
    }
    if (!row.subsection_id.startsWith(`${row.section_id}.`)) {
      ctx.addIssue({ code: "custom", path: ["subsection_id"], message: `is not under section ${row.section_id}` });
    }
  });

export interface Microtopic {
  readonly id: string;
  readonly sectionId: (typeof SECTION_IDS)[number];
  readonly subsectionId: string;
  readonly bulletId: string;
  readonly bulletText: string;
  readonly title: string;
  readonly classification: (typeof CLASSIFICATIONS)[number];
  readonly inDmOfficialScope: boolean;
  readonly bankingContext: boolean;
  readonly targetCognitiveLevels: readonly (typeof COGNITIVE_LEVELS)[number][];
  readonly maxCognitiveLevel: (typeof COGNITIVE_LEVELS)[number];
  readonly estLearningMinutes: number;
  readonly staticPriorityScore: number;
  readonly priorityTier: (typeof PRIORITY_TIERS)[number];
  /** Every column as written, for fields not yet modelled. */
  readonly raw: Readonly<Record<string, string>>;
}

export function parseMicrotopics(
  text: string,
  path: string = CONTENT_PATHS.microtopics,
  expectedRows: number = EXPECTED_MICROTOPIC_ROWS,
): Microtopic[] {
  const table = parseCsvTable(text, path, Object.keys(rowSchema.shape));
  const issues: ContentIssue[] = [];
  if (table.records.length !== expectedRows) {
    issues.push({ code: "SCHEMA_ERROR", path, message: `has ${table.records.length} data rows, expected ${expectedRows}` });
  }

  const microtopics: Microtopic[] = [];
  const seen = new Set<string>();
  table.records.forEach((record, index) => {
    const parsed = rowSchema.safeParse(record);
    if (!parsed.success) {
      issues.push(...zodIssues(parsed.error, path, "SCHEMA_ERROR", `row ${index + 1} (${record.microtopic_id})`));
      return;
    }
    const r = parsed.data;
    if (seen.has(r.microtopic_id)) {
      issues.push({ code: "SCHEMA_ERROR", path, message: `duplicate microtopic_id ${r.microtopic_id}` });
    }
    seen.add(r.microtopic_id);
    microtopics.push({
      id: r.microtopic_id,
      sectionId: r.section_id,
      subsectionId: r.subsection_id,
      bulletId: r.official_bullet_id,
      bulletText: r.official_bullet_text,
      title: r.microtopic,
      classification: r.classification,
      inDmOfficialScope: r.in_dm_official_scope,
      bankingContext: r.banking_context,
      targetCognitiveLevels: r.target_cognitive_levels,
      maxCognitiveLevel: r.max_cognitive_level,
      estLearningMinutes: r.est_learning_minutes,
      staticPriorityScore: r.static_priority_score,
      priorityTier: r.priority_tier,
      raw: record,
    });
  });
  throwIfIssues(issues);
  return microtopics;
}
