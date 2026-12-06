import { render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { outlineHeadings, parseLabel, slugify } from "../src/markdown/labels.ts";
import { InlineMarkdown, Markdown } from "../src/markdown/Markdown.tsx";

const mermaid = vi.hoisted(() => ({ initialize: vi.fn(), render: vi.fn() }));
vi.mock("mermaid", () => ({ default: mermaid }));

beforeEach(() => {
  mermaid.render.mockReset();
});

describe("Markdown", () => {
  it("renders GFM tables, fenced code and lists", () => {
    const { container } = render(
      <Markdown>{"| A | B |\n|---|---|\n| 1 | 2 |\n\n```python\nx = 1\n```\n\n- one\n- two"}</Markdown>,
    );
    expect(screen.getByRole("table")).toBeInTheDocument();
    expect(container.querySelector(".table-wrap > table")).not.toBeNull();
    expect(container.querySelector("pre > code.language-python")).toHaveTextContent("x = 1");
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });

  it("turns teaching labels into chips with the full text in the title", () => {
    render(<Markdown>{"`[FACT · SRC-107]` A fact. `[VERSIONED as of 2026-12-05]` `[HYPOTHESIS H-14]` `[FLAG]` `[DESIGN]`"}</Markdown>);
    const fact = screen.getByLabelText("label FACT · SRC-107");
    expect(fact).toHaveClass("label", "label-fact");
    expect(fact).toHaveAttribute("title", "[FACT · SRC-107]");
    expect(screen.getByLabelText("label VERSIONED as of 2026-12-05")).toHaveClass("label-versioned");
    expect(screen.getByLabelText("label HYPOTHESIS H-14")).toHaveClass("label-hypothesis");
    expect(screen.getByLabelText("label FLAG")).toHaveClass("label-flag");
    expect(screen.getByLabelText("label DESIGN")).toBeInTheDocument();
  });

  it("shows classification badges as badges and other inline code as code", () => {
    const { container } = render(<Markdown>{"`EXPLICIT` and `OPTIONAL · MANAGER SYLLABUS` but `S2.A.1.03` and `[NOTE]`"}</Markdown>);
    expect(screen.getByText("EXPLICIT")).toHaveClass("badge", "badge-explicit");
    expect(screen.getByText("OPTIONAL · MANAGER SYLLABUS")).toHaveClass("badge-optional-manager-syllabus");
    expect([...container.querySelectorAll("code")].map((c) => c.textContent)).toEqual(["S2.A.1.03", "[NOTE]"]);
  });

  it("renders $$ math with KaTeX but leaves single dollars alone", () => {
    const { container } = render(<Markdown>{"Cost is $5 and $6.\n\n$$\np = \\frac{1}{n}\n$$"}</Markdown>);
    expect(container.querySelector(".katex-display")).not.toBeNull();
    expect(container).toHaveTextContent("Cost is $5 and $6.");
  });

  it("never renders raw HTML: it is shown as text", () => {
    const { container } = render(<Markdown>{"Before <b>bold</b> <script>alert(1)</script>\n\n<div onclick=\"x()\">block</div>"}</Markdown>);
    expect(container.querySelector("b, script, div[onclick]")).toBeNull();
    expect(container).toHaveTextContent("<b>bold</b>");
    expect(container).toHaveTextContent('<div onclick="x()">block</div>');
  });

  it("gives headings ids for the outline", () => {
    render(<Markdown>{"#### Worked example: tokens `[ILLUSTRATIVE]`"}</Markdown>);
    expect(screen.getByRole("heading", { level: 4 })).toHaveAttribute("id", "worked-example-tokens-illustrative");
  });

  it("opens external links in a new tab without an opener", () => {
    render(<Markdown>{"[docs](https://example.org/x) and [local](/lessons/1.1)"}</Markdown>);
    expect(screen.getByRole("link", { name: "docs" })).toHaveAttribute("rel", "noopener noreferrer");
    expect(screen.getByRole("link", { name: "local" })).not.toHaveAttribute("target");
  });

  it("draws Mermaid diagrams lazily with strict security", async () => {
    mermaid.render.mockResolvedValue({ svg: '<svg data-testid="diagram-svg"></svg>' });
    const { container } = render(<Markdown>{"```mermaid\nflowchart LR\n  A --> B\n```"}</Markdown>);
    expect(screen.getByText("Drawing diagram…")).toBeInTheDocument();
    expect(await screen.findByTestId("diagram-svg")).toBeInTheDocument();
    expect(mermaid.initialize).toHaveBeenCalledWith(expect.objectContaining({ securityLevel: "strict", startOnLoad: false }));
    expect(mermaid.render.mock.calls[0]![1]).toBe("flowchart LR\n  A --> B");
    expect(container.querySelector("pre")).toBeNull();
  });

  it("falls back to the diagram source when Mermaid fails", async () => {
    mermaid.render.mockRejectedValue(new Error("parse error"));
    const { container } = render(<Markdown>{"```mermaid\nnot a diagram\n```"}</Markdown>);
    expect(await screen.findByText("The diagram could not be drawn, so its source is shown.")).toBeInTheDocument();
    await waitFor(() => expect(container.querySelector("pre code.language-mermaid")).toHaveTextContent("not a diagram"));
  });

  it("renders inline markdown without a paragraph", () => {
    const { container } = render(<InlineMarkdown>{"Banking applications `[ILLUSTRATIVE]`"}</InlineMarkdown>);
    expect(container.querySelector("p")).toBeNull();
    expect(screen.getByLabelText("label ILLUSTRATIVE")).toBeInTheDocument();
  });
});

describe("label helpers", () => {
  it("recognises only the known label kinds", () => {
    expect(parseLabel("[FACT · SRC-001]")).toEqual({ kind: "FACT", text: "[FACT · SRC-001]" });
    expect(parseLabel("[FACT · research_findings.md §3]")?.kind).toBe("FACT");
    expect(parseLabel("[EXPLANATION]")?.kind).toBe("EXPLANATION");
    expect(parseLabel("[EXPLANATION, consistent with SRC-100]")?.kind).toBe("EXPLANATION");
    expect(parseLabel("[FACTS]")).toBeNull();
    expect(parseLabel("[OTHER]")).toBeNull();
    expect(parseLabel("FACT")).toBeNull();
  });

  it("builds the outline from level-4 headings outside code fences", () => {
    expect(outlineHeadings("#### One\ntext\n```\n#### not this\n```\n#### Two `[DERIVED]`\n### Not level 4")).toEqual([
      { text: "One", id: "one" },
      { text: "Two [DERIVED]", id: "two-derived" },
    ]);
    expect(slugify("What is a `token`?")).toBe("what-is-a-token");
  });
});

describe("optional boxes", () => {
  const box = (scope: string, rest: string, body = ">\n> Box body with `[FACT · SRC-204]` evidence.") =>
    `Lesson text.\n\n> **Optional · ${scope} · S1.A.1.16 · Iterators and generators**${rest}\n${body}\n\nAfter the box.`;

  const renderBox = (markdown: string) => {
    const { container } = render(<Markdown>{markdown}</Markdown>);
    const aside = container.querySelector("aside.optional-box") as HTMLElement | null;
    return { container, aside };
  };

  it.each([
    ["in backticks", " · `ENRICHMENT` · P4 · recognition only (max L2)"],
    ["as plain text", " · ENRICHMENT · P4 · recognition only (max L2)"],
    ["left out", " · P4 · recognition only (max L2)"],
  ])("renders a Beyond-syllabus box with the ENRICHMENT badge written %s", (_, rest) => {
    const { container, aside } = renderBox(box("Beyond syllabus", rest));
    expect(aside).not.toBeNull();
    expect(container.querySelector("blockquote")).toBeNull();
    expect(aside).toHaveClass("optional-beyond");
    expect(aside).toHaveAttribute("role", "note");
    expect(aside).toHaveAttribute("aria-label", "Optional box: Iterators and generators");
    const head = aside!.querySelector(".optional-box-head") as HTMLElement;
    expect(head.querySelector(".optional-box-kicker")).toHaveTextContent("Optional · Beyond syllabus");
    expect(head.querySelector("strong")).toHaveTextContent("Iterators and generators");
    expect(head.querySelectorAll(".badge")).toHaveLength(1);
    expect(head.querySelector(".badge")).toHaveTextContent("ENRICHMENT");
    expect(head.querySelector(".badge")).toHaveClass("badge-enrichment");
    expect(head.querySelector(".optional-box-meta")).toHaveTextContent("S1.A.1.16 · P4 · recognition only (max L2)");
    // The plain word is not repeated beside the chip.
    expect(head.textContent!.match(/ENRICHMENT/g)).toHaveLength(1);
    expect(aside!.querySelector(".optional-box-note")).toHaveTextContent("Optional: not required for DM readiness, no practice questions");
    expect(aside!.querySelector(".label")).toHaveTextContent("FACT · SRC-204");
    expect(container).toHaveTextContent("After the box.");
  });

  it("keeps a Manager-syllabus box's own badge, including the one that contains the separator", () => {
    const adjacent = renderBox(box("Manager syllabus", " · `MANAGER_ADJACENT` · P4")).aside!;
    expect(adjacent).toHaveClass("optional-manager");
    expect(adjacent.querySelector(".badge")).toHaveTextContent("MANAGER_ADJACENT");
    document.body.innerHTML = "";
    const manager = renderBox(box("Manager syllabus", " · `OPTIONAL · MANAGER SYLLABUS` · P4 · recognition only")).aside!;
    expect(manager.querySelector(".badge")).toHaveTextContent("OPTIONAL · MANAGER SYLLABUS");
    expect(manager.querySelector(".optional-box-meta")).toHaveTextContent("S1.A.1.16 · P4 · recognition only");
  });

  it("keeps text that runs on from the header line", () => {
    const { aside } = renderBox(box("Beyond syllabus", " · ENRICHMENT · P4", "> First body line on the next line."));
    expect(aside!.querySelector(".optional-box-meta")).toHaveTextContent("S1.A.1.16 · P4");
    expect(aside).toHaveTextContent("First body line on the next line.");
    expect(aside!.querySelector(".optional-box-meta")).not.toHaveTextContent("First body line");
  });

  it("leaves ordinary quotes alone", () => {
    const { container, aside } = renderBox("> **Note:** an ordinary quote.\n\n> **Optional · reading** elsewhere.");
    expect(aside).toBeNull();
    expect(container.querySelectorAll("blockquote")).toHaveLength(2);
  });
});
