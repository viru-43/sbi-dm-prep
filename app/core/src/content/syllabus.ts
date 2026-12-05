import { z } from "zod";
import { type ContentIssue, throwIfIssues, zodIssues } from "./errors.ts";
import { CONTENT_PATHS } from "./paths.ts";
import { parseJson } from "./text.ts";
import { SECTION_IDS, bulletIdSchema } from "./vocab.ts";

const bulletSchema = z.looseObject({
  id: bulletIdSchema,
  text_verbatim: z.string().min(1),
  microtopic_count: z.int().nonnegative(),
});

const subsectionSchema = z.looseObject({
  id: z.string().min(1),
  name: z.string().min(1),
  bullets: z.array(bulletSchema).min(1),
});

const sectionSchema = z.looseObject({
  id: z.enum(SECTION_IDS),
  name: z.string().min(1),
  questions: z.int().positive(),
  marks: z.number().positive(),
  subsections: z.array(subsectionSchema).min(1),
});

/** Light schema: the parts the app and the cross-checks use; other keys pass through. */
export const syllabusSchema = z.looseObject({
  version: z.literal("1.1.1"),
  total_questions: z.int().positive(),
  total_marks: z.number().positive(),
  duration_minutes: z.number().positive(),
  verification: z.looseObject({ bullet_count: z.int().positive() }),
  sections: z.array(sectionSchema).length(4),
});

export type SyllabusDocument = z.infer<typeof syllabusSchema>;

export interface SyllabusBullet {
  readonly id: string;
  readonly sectionId: (typeof SECTION_IDS)[number];
  readonly subsectionId: string;
  readonly text: string;
  readonly microtopicCount: number;
}

export interface Syllabus {
  readonly document: SyllabusDocument;
  readonly bullets: ReadonlyMap<string, SyllabusBullet>;
  /** Sum of microtopic_count over all bullets. */
  readonly microtopicTotal: number;
}

export function parseSyllabus(text: string, path: string = CONTENT_PATHS.syllabus): Syllabus {
  const parsed = syllabusSchema.safeParse(parseJson(text, path));
  if (!parsed.success) throwIfIssues(zodIssues(parsed.error, path));
  const document = parsed.data as SyllabusDocument;

  const issues: ContentIssue[] = [];
  const bullets = new Map<string, SyllabusBullet>();
  for (const section of document.sections) {
    for (const subsection of section.subsections) {
      for (const bullet of subsection.bullets) {
        if (bullets.has(bullet.id)) issues.push({ code: "SCHEMA_ERROR", path, message: `duplicate bullet ${bullet.id}` });
        bullets.set(bullet.id, {
          id: bullet.id,
          sectionId: section.id,
          subsectionId: subsection.id,
          text: bullet.text_verbatim,
          microtopicCount: bullet.microtopic_count,
        });
      }
    }
  }
  if (bullets.size !== document.verification.bullet_count) {
    issues.push({
      code: "SCHEMA_ERROR",
      path,
      message: `lists ${bullets.size} bullets but verification.bullet_count is ${document.verification.bullet_count}`,
    });
  }
  throwIfIssues(issues);

  const microtopicTotal = [...bullets.values()].reduce((sum, b) => sum + b.microtopicCount, 0);
  return { document, bullets, microtopicTotal };
}
