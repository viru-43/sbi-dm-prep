import type { z } from "zod";

export type ContentIssueCode =
  | "MANIFEST_INVALID"
  | "FILE_MISSING"
  | "FILE_EMPTY"
  | "SIZE_MISMATCH"
  | "HASH_MISMATCH"
  | "UNLISTED_FILE"
  | "PARSE_ERROR"
  | "SCHEMA_ERROR"
  | "CROSS_CHECK";

export interface ContentIssue {
  readonly code: ContentIssueCode;
  /** The content file the issue is about, when there is one. */
  readonly path?: string;
  readonly message: string;
}

export function formatIssue(issue: ContentIssue): string {
  return issue.path ? `[${issue.code}] ${issue.path}: ${issue.message}` : `[${issue.code}] ${issue.message}`;
}

/** Thrown when content cannot be trusted or parsed. Carries every problem found, not just the first. */
export class ContentLoadError extends Error {
  readonly issues: readonly ContentIssue[];

  constructor(issues: readonly ContentIssue[]) {
    const count = issues.length;
    super(
      `Content failed to load (${count} problem${count === 1 ? "" : "s"}):\n` +
        issues.map((i) => `  - ${formatIssue(i)}`).join("\n"),
    );
    this.name = "ContentLoadError";
    this.issues = issues;
  }
}

export function fail(code: ContentIssueCode, path: string | undefined, message: string): never {
  throw new ContentLoadError([path === undefined ? { code, message } : { code, path, message }]);
}

/** Throws one ContentLoadError holding all issues, if there are any. */
export function throwIfIssues(issues: readonly ContentIssue[]): void {
  if (issues.length > 0) throw new ContentLoadError(issues);
}

/** Converts a Zod error into content issues, one per Zod issue. */
export function zodIssues(
  error: z.ZodError,
  path: string,
  code: ContentIssueCode = "SCHEMA_ERROR",
  prefix = "",
): ContentIssue[] {
  return error.issues.map((issue) => {
    const where = issue.path.map(String).join(".");
    const label = [prefix, where].filter(Boolean).join(" ");
    return { code, path, message: label ? `${label}: ${issue.message}` : issue.message };
  });
}
