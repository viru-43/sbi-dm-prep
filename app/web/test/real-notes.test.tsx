import { render } from "@testing-library/react";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { type ContentSource, type LoadedContent, loadContent } from "@sbi-dm/core";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { Markdown } from "../src/markdown/Markdown.tsx";

// Diagrams are drawn by the browser; here they stay as source.
vi.mock("mermaid", () => ({ default: { initialize: vi.fn(), render: vi.fn(() => new Promise(() => {})) } }));

// Tests run from app/web. Read-only access to the verified inputs (import.meta.url is not a file URL under jsdom).
const repoRoot = join(process.cwd(), "..", "..");
const source: ContentSource = { readFile: async (path) => new Uint8Array(await readFile(join(repoRoot, path))) };

let content: LoadedContent;
beforeAll(async () => {
  content = await loadContent(source);
}, 30_000);

/** Every markdown block the web app shows from the verified notes of every module. */
const blocks = () =>
  content.modules.flatMap((m) => {
    const n = m.noteSections;
    return [
      ...m.lessons.map((l) => ({ where: `${m.moduleId} ${l.ref}`, markdown: l.bodyMarkdown })),
      ...[...n.before, ...n.after].map((s) => ({ where: `${m.moduleId} ${s.title}`, markdown: s.bodyMarkdown })),
      ...n.units.flatMap((u) => [
        { where: `${m.moduleId} Unit ${u.unit} preamble`, markdown: u.preamble },
        ...[...u.intro, ...u.closing].map((s) => ({ where: `${m.moduleId} Unit ${u.unit} ${s.title}`, markdown: s.bodyMarkdown })),
      ]),
    ];
  });

const BADGE_TEXT = /^(EXPLICIT|IMPLIED|SUPPORTING|OPTIONAL · MANAGER SYLLABUS|MANAGER_ADJACENT|ENRICHMENT)$/;

describe("the real notes of all 21 modules", () => {
  it("render without raw HTML, with every teaching label and badge as a chip, and every optional box as a box", () => {
    let chips = 0;
    let tables = 0;
    let diagrams = 0;
    const boxes: { where: string; scope: string; badge: string | null; head: string }[] = [];
    for (const { where, markdown } of blocks()) {
      const { container, unmount } = render(<Markdown>{markdown}</Markdown>);
      expect(container.querySelector("script, iframe, style, [onclick]"), where).toBeNull();
      const codes = [...container.querySelectorAll("code")].map((c) => c.textContent ?? "");
      expect(codes.filter((t) => /^\[(FACT|EXPLANATION|ILLUSTRATIVE|DERIVED|VERSIONED|DESIGN|HYPOTHESIS|FLAG)\b/.test(t)), where).toEqual([]);
      expect(codes.filter((t) => BADGE_TEXT.test(t)), where).toEqual([]);
      // No optional box is left as a plain quote.
      const quotes = [...container.querySelectorAll("blockquote")].map((q) => q.textContent ?? "");
      expect(quotes.filter((t) => t.trimStart().startsWith("Optional ·")), where).toEqual([]);
      for (const box of container.querySelectorAll("aside.optional-box")) {
        boxes.push({
          where,
          scope: box.classList.contains("optional-beyond") ? "beyond" : "manager",
          badge: box.querySelector(".optional-box-head .badge")?.textContent ?? null,
          head: box.querySelector(".optional-box-head")?.textContent ?? "",
        });
      }
      chips += container.querySelectorAll(".label").length;
      tables += container.querySelectorAll("table").length;
      diagrams += container.querySelectorAll(".diagram").length;
      unmount();
    }
    expect(chips).toBeGreaterThan(2000);
    expect(tables).toBeGreaterThan(100);
    expect(diagrams).toBeGreaterThanOrEqual(4);

    expect(boxes).toHaveLength(23);
    const beyond = boxes.filter((b) => b.scope === "beyond");
    expect(beyond.every((b) => b.badge === "ENRICHMENT")).toBe(true);
    expect([...new Set(beyond.map((b) => b.where.slice(0, 3)))]).toEqual(["M01", "M02", "M05", "M06", "M10", "M13", "M14", "M17", "M18", "M21"]);
    const manager = boxes.filter((b) => b.scope === "manager");
    expect(new Set(manager.map((b) => b.badge))).toEqual(new Set(["MANAGER_ADJACENT", "OPTIONAL · MANAGER SYLLABUS"]));
    // Each box sits in the lesson body, with its microtopic in the header.
    expect(boxes.find((b) => b.head.includes("S2.A.1.09"))?.where).toBe("M09 Lesson 1.3");
  }, 240_000);

  it("show the fenced prompt examples as literal text", () => {
    const lesson = content.lessons.find((l) => l.bodyMarkdown.includes("<instructions>Classify the complaint"))!;
    const { container } = render(<Markdown>{lesson.bodyMarkdown}</Markdown>);
    expect(container.querySelector("instructions")).toBeNull();
    expect(container.textContent).toContain("<instructions>Classify the complaint into exactly one category from the list.</instructions>");
  });
});
