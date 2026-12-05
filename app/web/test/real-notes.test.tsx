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

/** Every markdown block the web app shows from the verified pilot notes. */
const blocks = () => {
  const n = content.noteSections;
  return [
    ...content.lessons.map((l) => ({ where: l.ref, markdown: l.bodyMarkdown })),
    ...[...n.before, ...n.after].map((s) => ({ where: s.title, markdown: s.bodyMarkdown })),
    ...n.units.flatMap((u) => [
      { where: `Unit ${u.unit} preamble`, markdown: u.preamble },
      ...[...u.intro, ...u.closing].map((s) => ({ where: `Unit ${u.unit} ${s.title}`, markdown: s.bodyMarkdown })),
    ]),
  ];
};

describe("the real pilot notes", () => {
  it("render without raw HTML, with every teaching label as a chip", () => {
    let chips = 0;
    let tables = 0;
    let diagrams = 0;
    for (const { where, markdown } of blocks()) {
      const { container, unmount } = render(<Markdown>{markdown}</Markdown>);
      expect(container.querySelector("script, iframe, style, [onclick]"), where).toBeNull();
      const leftover = [...container.querySelectorAll("code")].map((c) => c.textContent ?? "").filter((t) => /^\[(FACT|EXPLANATION|ILLUSTRATIVE|DERIVED|VERSIONED|DESIGN|HYPOTHESIS|FLAG)\b/.test(t));
      expect(leftover, where).toEqual([]);
      chips += container.querySelectorAll(".label").length;
      tables += container.querySelectorAll("table").length;
      diagrams += container.querySelectorAll(".diagram").length;
      unmount();
    }
    expect(chips).toBeGreaterThan(200);
    expect(tables).toBeGreaterThan(10);
    expect(diagrams).toBe(4);
  }, 60_000);

  it("show the fenced prompt examples as literal text", () => {
    const lesson = content.lessons.find((l) => l.bodyMarkdown.includes("<instructions>Classify the complaint"))!;
    const { container } = render(<Markdown>{lesson.bodyMarkdown}</Markdown>);
    expect(container.querySelector("instructions")).toBeNull();
    expect(container.textContent).toContain("<instructions>Classify the complaint into exactly one category from the list.</instructions>");
  });
});
