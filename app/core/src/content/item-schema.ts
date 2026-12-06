import { z } from "zod";
import { type ContentIssue, throwIfIssues, zodIssues } from "./errors.ts";
import { ITEM_SCHEMA_SPEC as S } from "./item-schema-spec.ts";
import { describeJsonSchema, diffDescriptions } from "./schema-describe.ts";
import { parseJson } from "./text.ts";

/** JSON Schema patterns are ECMA-262 regular expressions, so they can be used as written. */
const re = (pattern: string) => new RegExp(pattern);

const rationaleKey = S.distractor_rationales.patternProperties[0];

/** Mirrors item_schema property by property. Unknown properties are allowed, as in the JSON schema. */
const itemObject = z.looseObject({
  item_id: z.string().regex(re(S.item_id.pattern)),
  microtopic_id: z.string().regex(re(S.microtopic_id.pattern)),
  bullet_id: z.string(),
  section_id: z.enum(S.section_id.enum),
  stem: z.string().min(S.stem.minLength),
  options: z.array(z.string()).min(S.options.minItems).max(S.options.maxItems),
  answer_index: z.int().min(S.answer_index.minimum).max(S.answer_index.maximum),
  drop_if_4: z.int().nullable().optional(),
  difficulty: z.enum(S.difficulty.enum),
  cognitive_level: z.enum(S.cognitive_level.enum),
  qbank_tier: z.enum(S.qbank_tier.enum),
  classification: z.enum(S.classification.enum),
  banking_context: z.boolean().optional(),
  source_basis: z.enum(S.source_basis.enum),
  ext_pattern_record_ids: z.array(z.string().regex(re(S["ext_pattern_record_ids[]"].pattern))).optional(),
  ext_source_ids: z.array(z.string().regex(re(S["ext_source_ids[]"].pattern))).optional(),
  explanation: z.string().min(S.explanation.minLength),
  reference_source_ids: z
    .array(z.string().regex(re(S["reference_source_ids[]"].pattern)))
    .min(S.reference_source_ids.minItems),
  distractor_rationales: z.record(z.string().regex(re(rationaleKey)), z.string()).optional(),
  four_option_variant: z
    .strictObject({
      options: z
        .array(z.string())
        .min(S["four_option_variant.options"].minItems)
        .max(S["four_option_variant.options"].maxItems)
        .refine((o) => new Set(o).size === o.length, "options must be unique"),
      answer_index: z
        .int()
        .min(S["four_option_variant.answer_index"].minimum)
        .max(S["four_option_variant.answer_index"].maximum),
      derived_from: z.string(),
      shuffle_seed: z.string(),
    })
    .optional(),
  standards_detail_flag: z.boolean().optional(),
  standards_detail_note: z.string().min(S.standards_detail_note.minLength).optional(),
  stage: z.string().optional(),
  // Required, and only these four exact values: a missing or unknown status fails.
  status: z.enum(S.status.enum),
  as_of_date: z.iso.date().optional(),
  author: z.string().optional(),
  reviewer: z.string().nullable().optional(),
});

type ItemBase = z.output<typeof itemObject>;

function requireFields(item: ItemBase, fields: readonly string[], because: string, ctx: z.RefinementCtx): void {
  for (const field of fields) {
    if (!(field in item) || (item as Record<string, unknown>)[field] === undefined) {
      ctx.addIssue({ code: "custom", path: [field], message: `is required when ${because}` });
    }
  }
}

/** The four allOf conditionals of item_schema, then the content-pipeline checks from its compatibility_note. */
function refineItem(item: ItemBase, ctx: z.RefinementCtx): void {
  // allOf[0..3]
  if (item.source_basis === "PATTERN_FROM_EXTERNAL") {
    requireFields(item, ["ext_pattern_record_ids", "ext_source_ids"], "source_basis is PATTERN_FROM_EXTERNAL", ctx);
  }
  if (item.options.length >= 5) {
    requireFields(item, ["drop_if_4", "four_option_variant"], "options has 5 items", ctx);
  }
  if (item.standards_detail_flag === true) {
    requireFields(item, ["standards_detail_note"], "standards_detail_flag is true", ctx);
  }
  if (item.stage === "BP-DIAG-1") {
    requireFields(item, ["as_of_date", "author", "reviewer"], "stage is BP-DIAG-1", ctx);
  }

  // Pipeline checks: answer_index < len(options) and != drop_if_4; the 4-option variant is derived correctly.
  const { options, answer_index: answer, drop_if_4: drop, four_option_variant: fov } = item;
  if (answer >= options.length) {
    ctx.addIssue({ code: "custom", path: ["answer_index"], message: `is ${answer} but there are only ${options.length} options` });
  }
  if (options.length === 5 && drop === null) {
    ctx.addIssue({ code: "custom", path: ["drop_if_4"], message: "must be an option index when options has 5 items" });
  }
  if (typeof drop === "number") {
    if (drop < 0 || drop >= options.length) {
      ctx.addIssue({ code: "custom", path: ["drop_if_4"], message: `is ${drop}, outside the ${options.length} options` });
    } else if (drop === answer) {
      ctx.addIssue({ code: "custom", path: ["drop_if_4"], message: "must not be the keyed answer" });
    }
  }
  if (fov) {
    if (fov.derived_from !== item.item_id) {
      ctx.addIssue({ code: "custom", path: ["four_option_variant", "derived_from"], message: `is ${fov.derived_from}, expected ${item.item_id}` });
    }
    if (fov.options[fov.answer_index] !== options[answer]) {
      ctx.addIssue({ code: "custom", path: ["four_option_variant", "answer_index"], message: "does not point at the keyed answer of the 5-option item" });
    }
    if (typeof drop === "number" && drop >= 0 && drop < options.length && drop !== answer) {
      const dropped = options[drop]!;
      if (fov.options.includes(dropped)) {
        ctx.addIssue({ code: "custom", path: ["four_option_variant", "options"], message: "still contains the dropped option" });
      }
      const expected = options.filter((_, i) => i !== drop).sort();
      const actual = [...fov.options].sort();
      if (expected.join("\u0000") !== actual.join("\u0000")) {
        ctx.addIssue({ code: "custom", path: ["four_option_variant", "options"], message: "is not the 5 options minus options[drop_if_4]" });
      }
    }
  }
}

/** An item valid under mock_blueprints.json item_schema (status included) and the pipeline checks. */
export const itemSchema = itemObject.superRefine(refineItem);
export type Item = z.output<typeof itemSchema>;

/** Lesson references in author records: "<notes file> Lesson 1.2", e.g. "m06_learning_notes.md Lesson 1.3". */
export const LESSON_REF = /^([a-z0-9_]+_learning_notes\.md) ((?:Bridge|Lesson) \d+\.\d+)$/;

/** Author records (authoring/*_items_full.json) carry practice-set and lesson placement on top of item_schema. */
export const studyItemSchema = itemObject
  .extend({
    practice_set_id: z.string().regex(/^PS-M\d{2}-U\d+$/, "must look like PS-M09-U1"),
    set_position: z.int().positive(),
    lesson_ref: z.string().regex(LESSON_REF, 'must look like "m06_learning_notes.md Lesson 1.3"'),
  })
  .superRefine(refineItem);
export type StudyItem = z.output<typeof studyItemSchema>;

/**
 * Compares the item_schema found in the content with the reviewed copy the Zod schema was
 * written from. Returns one line per difference; empty means no drift.
 */
export function checkItemSchemaDrift(itemSchemaJson: unknown): string[] {
  return diffDescriptions(S as unknown as Record<string, Record<string, unknown>>, describeJsonSchema(itemSchemaJson));
}

const itemRecordsFileSchema = z.looseObject({
  items: z.array(z.unknown()),
});

/**
 * Parses an author-records file: exactly `expected` items (the module manifest's counts.items),
 * unique item_ids, each valid. Each item's status is its own; the file's top-level status is ignored.
 */
export function parseItemRecords(text: string, path: string, expected: number): StudyItem[] {
  const file = itemRecordsFileSchema.safeParse(parseJson(text, path));
  if (!file.success) throwIfIssues(zodIssues(file.error, path));
  const rawItems = (file.data as z.output<typeof itemRecordsFileSchema>).items;

  const issues: ContentIssue[] = [];
  if (rawItems.length !== expected) {
    issues.push({ code: "SCHEMA_ERROR", path, message: `has ${rawItems.length} items, expected ${expected}` });
  }
  const items: StudyItem[] = [];
  const seen = new Set<string>();
  rawItems.forEach((raw, index) => {
    const id = raw && typeof raw === "object" && typeof (raw as { item_id?: unknown }).item_id === "string"
      ? (raw as { item_id: string }).item_id
      : `items[${index}]`;
    const parsed = studyItemSchema.safeParse(raw);
    if (!parsed.success) {
      issues.push(...zodIssues(parsed.error, path, "SCHEMA_ERROR", id));
      return;
    }
    if (seen.has(parsed.data.item_id)) issues.push({ code: "SCHEMA_ERROR", path, message: `duplicate item_id ${parsed.data.item_id}` });
    seen.add(parsed.data.item_id);
    items.push(parsed.data);
  });
  throwIfIssues(issues);
  return items;
}

const learnerFileSchema = z.looseObject({
  sets: z.array(z.looseObject({ set_id: z.string(), items: z.array(z.looseObject({ item_id: z.string() })) })).min(1),
});

/**
 * Reads only the item_ids of a learner-facing questions file (mXX_practice_questions.json). Its
 * per-item status is not used: an item's status comes from its author record.
 */
export function parseLearnerItemIds(text: string, path: string): string[] {
  const parsed = learnerFileSchema.safeParse(parseJson(text, path));
  if (!parsed.success) throwIfIssues(zodIssues(parsed.error, path));
  const ids = (parsed.data as z.output<typeof learnerFileSchema>).sets.flatMap((s) => s.items.map((i) => i.item_id));
  const duplicates = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (duplicates.length > 0) throwIfIssues([{ code: "SCHEMA_ERROR", path, message: `duplicate item_id ${duplicates[0]}` }]);
  return ids;
}
