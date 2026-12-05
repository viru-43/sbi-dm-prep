import { z } from "zod";
import { parseCsvTable } from "./csv.ts";
import { type ContentIssue, throwIfIssues, zodIssues } from "./errors.ts";
import { CONTENT_PATHS, EXPECTED_MICROTOPIC_ROWS } from "./paths.ts";
import { intCell, microtopicIdSchema, yesNoCell } from "./vocab.ts";

const rowSchema = z.object({
  global_seq: intCell,
  module_id: z.string().regex(/^M\d{2}$/, "must look like M09"),
  module_seq: intCell,
  module_title: z.string().min(1),
  lesson_seq_in_module: intCell,
  microtopic_id: microtopicIdSchema,
  pilot_flag: yesNoCell,
  content_status: z.string().min(1),
});

export interface PriorityPlanRow {
  readonly globalSeq: number;
  readonly moduleId: string;
  readonly moduleSeq: number;
  readonly moduleTitle: string;
  readonly lessonSeqInModule: number;
  readonly microtopicId: string;
  readonly pilot: boolean;
  readonly contentStatus: string;
  /** Every column as written, for fields not yet modelled. */
  readonly raw: Readonly<Record<string, string>>;
}

export function parsePriorityPlan(
  text: string,
  path: string = CONTENT_PATHS.priorityPlan,
  expectedRows: number = EXPECTED_MICROTOPIC_ROWS,
): PriorityPlanRow[] {
  const table = parseCsvTable(text, path, Object.keys(rowSchema.shape));
  const issues: ContentIssue[] = [];
  if (table.records.length !== expectedRows) {
    issues.push({ code: "SCHEMA_ERROR", path, message: `has ${table.records.length} data rows, expected ${expectedRows}` });
  }

  const rows: PriorityPlanRow[] = [];
  const seen = new Set<string>();
  table.records.forEach((record, index) => {
    const parsed = rowSchema.safeParse(record);
    if (!parsed.success) {
      issues.push(...zodIssues(parsed.error, path, "SCHEMA_ERROR", `row ${index + 1}`));
      return;
    }
    const r = parsed.data;
    if (r.global_seq !== index + 1) {
      issues.push({ code: "SCHEMA_ERROR", path, message: `row ${index + 1} has global_seq ${r.global_seq}` });
    }
    if (seen.has(r.microtopic_id)) {
      issues.push({ code: "SCHEMA_ERROR", path, message: `duplicate microtopic_id ${r.microtopic_id}` });
    }
    seen.add(r.microtopic_id);
    rows.push({
      globalSeq: r.global_seq,
      moduleId: r.module_id,
      moduleSeq: r.module_seq,
      moduleTitle: r.module_title,
      lessonSeqInModule: r.lesson_seq_in_module,
      microtopicId: r.microtopic_id,
      pilot: r.pilot_flag,
      contentStatus: r.content_status,
      raw: record,
    });
  });
  throwIfIssues(issues);
  return rows;
}
