import { z } from "zod";
import { type ContentIssue, throwIfIssues, zodIssues } from "./errors.ts";
import { CONTENT_PATHS } from "./paths.ts";
import { parseJson } from "./text.ts";

const section = z.looseObject({});

/**
 * Light schema for study-course/policy/revision_rules_effective.json, the rules the app uses
 * for mastery, SRS and priority. Detailed shapes arrive with the code that uses each section.
 */
export const revisionRulesSchema = z.looseObject({
  version: z.string().min(1),
  mastery_model: section,
  spaced_repetition: section,
  dynamic_priority: section,
  study_first_policy: section,
  precedence: z.array(z.looseObject({ rank: z.int().positive(), layer: z.string().min(1) })).length(4),
  _provenance: z.looseObject({
    base_file: z.string().min(1),
    base_sha256: z.string().regex(/^[0-9a-f]{64}$/),
  }),
});

export type RevisionRules = z.infer<typeof revisionRulesSchema>;

export function parseRevisionRules(text: string, path: string = CONTENT_PATHS.revisionRules): RevisionRules {
  const parsed = revisionRulesSchema.safeParse(parseJson(text, path));
  if (!parsed.success) throwIfIssues(zodIssues(parsed.error, path));
  const rules = parsed.data as RevisionRules;

  const issues: ContentIssue[] = [];
  rules.precedence.forEach((p, i) => {
    if (p.rank !== i + 1) issues.push({ code: "SCHEMA_ERROR", path, message: `precedence[${i}] has rank ${p.rank}, expected ${i + 1}` });
  });
  throwIfIssues(issues);
  return rules;
}
