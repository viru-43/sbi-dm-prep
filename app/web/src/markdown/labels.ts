/** Teaching labels used in the notes, written as inline code, for example `[FACT · SRC-107]`. */
export const LABEL_KINDS = ["FACT", "EXPLANATION", "ILLUSTRATIVE", "DERIVED", "VERSIONED", "DESIGN", "HYPOTHESIS", "FLAG"] as const;
export type LabelKind = (typeof LABEL_KINDS)[number];

const LABEL = new RegExp(String.raw`^\[(${LABEL_KINDS.join("|")})(?=[\]\s·:,;])[^\]\n]*\]$`);

export function parseLabel(text: string): { kind: LabelKind; text: string } | null {
  const match = LABEL.exec(text.trim());
  return match ? { kind: match[1] as LabelKind, text: text.trim() } : null;
}

/** Classification badges from the lesson headings. */
export const BADGES = ["EXPLICIT", "IMPLIED", "SUPPORTING", "OPTIONAL · MANAGER SYLLABUS", "MANAGER_ADJACENT"] as const;

export function isBadge(text: string): boolean {
  return (BADGES as readonly string[]).includes(text.trim());
}

export function badgeClass(badge: string): string {
  return `badge badge-${badge.toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "")}`;
}

/** Heading ids for the outline: lowercase words joined by dashes. */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/`/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Level-4 headings of a lesson body, outside code fences, for the "In this lesson" outline. */
export function outlineHeadings(markdown: string): { text: string; id: string }[] {
  const result: { text: string; id: string }[] = [];
  let fence: string | null = null;
  for (const line of markdown.split(/\r?\n/)) {
    const marker = /^\s*(`{3,}|~{3,})/.exec(line)?.[1];
    if (marker) {
      if (fence === null) fence = marker[0]!;
      else if (marker[0] === fence) fence = null;
      continue;
    }
    if (fence !== null) continue;
    const heading = /^####\s+(.+?)\s*#*\s*$/.exec(line);
    if (heading) result.push({ text: heading[1]!.replace(/`/g, ""), id: slugify(heading[1]!) });
  }
  return result;
}
