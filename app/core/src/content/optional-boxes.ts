import { type ContentIssue, throwIfIssues } from "./errors.ts";
import { FENCE_OPEN } from "./lessons.ts";

/**
 * Badges an optional box may carry. Beyond-syllabus boxes are ENRICHMENT (written as `ENRICHMENT`,
 * as plain ENRICHMENT, or left out). Manager-syllabus boxes name one of the other two.
 */
export const OPTIONAL_BOX_BADGES = ["ENRICHMENT", "MANAGER_ADJACENT", "OPTIONAL · MANAGER SYLLABUS"] as const;
export type OptionalBoxBadge = (typeof OPTIONAL_BOX_BADGES)[number];

export type OptionalBoxScope = "beyond" | "manager";

/**
 * An optional box: a blockquote that starts
 * "> **Optional · Beyond syllabus · <ID> · <title>** · <badge?> · P4 · …" (or "Manager syllabus").
 * It sits inside a lesson's body, is not required for DM readiness and never has practice questions.
 */
export interface OptionalBox {
  readonly microtopicId: string;
  readonly title: string;
  readonly scope: OptionalBoxScope;
  readonly badge: OptionalBoxBadge;
  /** How the badge was written: in backticks, as plain text, or not at all (ENRICHMENT implied). */
  readonly badgeWritten: "code" | "plain" | "missing";
  /** The other header fields, such as "P4" and "recognition only (max L2)". */
  readonly tags: readonly string[];
  /** 1-based lines of the header and of the blockquote's last line. */
  readonly line: number;
  readonly endLine: number;
}

const BOX_LIKE = /^>\s*\*\*Optional\b/;
const BOX_HEADER = /^> \*\*Optional · (Beyond syllabus|Manager syllabus) · (S[1-4]\.[A-D]\.\d+\.\d{2}) · (.+?)\*\*(.*)$/;
const SEPARATOR = " · ";

export interface OptionalBoxHeader {
  readonly scope: OptionalBoxScope;
  readonly microtopicId: string;
  readonly title: string;
  readonly badge: OptionalBoxBadge;
  readonly badgeWritten: OptionalBox["badgeWritten"];
  readonly tags: readonly string[];
}

/** Parses one optional-box header line. Returns an error message instead of a header when it does not fit. */
export function parseOptionalBoxHeader(line: string): OptionalBoxHeader | { error: string } {
  const match = BOX_HEADER.exec(line.trimEnd());
  if (!match) return { error: "malformed optional box header" };
  const [, scopeText, microtopicId, title, rest] = match as unknown as [string, string, string, string, string];
  const scope: OptionalBoxScope = scopeText === "Beyond syllabus" ? "beyond" : "manager";

  // The badge "OPTIONAL · MANAGER SYLLABUS" contains the separator, so backtick tokens are taken out first.
  const codeTokens: string[] = [];
  const protectedRest = rest.replace(/`([^`]+)`/g, (_, token: string) => `\u0000${codeTokens.push(token) - 1}\u0000`);
  const fields = protectedRest.split(SEPARATOR).map((s) => s.trim()).filter((s) => s !== "");

  let badge: OptionalBoxBadge | null = null;
  let badgeWritten: OptionalBox["badgeWritten"] = "missing";
  const tags: string[] = [];
  for (const field of fields) {
    const code = /^\u0000(\d+)\u0000$/.exec(field);
    const value = code ? codeTokens[Number(code[1])]! : field.replace(/\u0000(\d+)\u0000/g, (_, i: string) => `\`${codeTokens[Number(i)]}\``);
    if ((OPTIONAL_BOX_BADGES as readonly string[]).includes(value)) {
      if (badge !== null) return { error: `has two badges (${badge}, ${value})` };
      badge = value as OptionalBoxBadge;
      badgeWritten = code ? "code" : "plain";
    } else if (code) {
      return { error: `unknown badge \`${value}\`` };
    } else {
      tags.push(value);
    }
  }

  if (scope === "beyond") {
    if (badge !== null && badge !== "ENRICHMENT") return { error: `a Beyond-syllabus box must be ENRICHMENT, not ${badge}` };
    badge = "ENRICHMENT";
  } else {
    if (badge === null) return { error: "a Manager-syllabus box needs a badge (MANAGER_ADJACENT or OPTIONAL · MANAGER SYLLABUS)" };
    if (badge === "ENRICHMENT") return { error: "a Manager-syllabus box cannot be ENRICHMENT" };
  }
  return { scope, microtopicId, title: title.trim(), badge, badgeWritten, tags };
}

/**
 * Finds every optional box in a notes file, outside code fences. A line that starts like a box
 * ("> **Optional") but does not parse is an error, so a box is never dropped silently.
 */
export function parseOptionalBoxes(markdown: string, path: string): OptionalBox[] {
  const lines = markdown.split(/\r?\n/);
  const issues: ContentIssue[] = [];
  const boxes: OptionalBox[] = [];
  let fence: { char: string; length: number } | null = null;

  lines.forEach((text, index) => {
    const open = FENCE_OPEN.exec(text)?.[1];
    if (fence) {
      if (open && open[0] === fence.char && open.length >= fence.length && text.trim() === open) fence = null;
      return;
    }
    if (open) {
      fence = { char: open[0]!, length: open.length };
      return;
    }
    if (!BOX_LIKE.test(text)) return;
    const header = parseOptionalBoxHeader(text);
    if ("error" in header) {
      issues.push({ code: "PARSE_ERROR", path, message: `line ${index + 1}: ${header.error}` });
      return;
    }
    let end = index;
    while (end + 1 < lines.length && lines[end + 1]!.startsWith(">")) end++;
    boxes.push({ ...header, line: index + 1, endLine: end + 1 });
  });

  const seen = new Set<string>();
  for (const box of boxes) {
    if (seen.has(box.microtopicId)) issues.push({ code: "PARSE_ERROR", path, message: `line ${box.line}: second optional box for ${box.microtopicId}` });
    seen.add(box.microtopicId);
  }
  throwIfIssues(issues);
  return boxes;
}
