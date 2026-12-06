import { optionalBoxFields, parseOptionalBoxTitle } from "./labels.ts";

/** The fixed reminder every optional box shows. */
export const OPTIONAL_BOX_NOTE = "Optional: not required for DM readiness, no practice questions";

interface MdNode {
  type: string;
  value?: string;
  children?: MdNode[];
  data?: { hName?: string; hProperties?: Record<string, unknown> };
}

const textOf = (node: MdNode): string => node.value ?? (node.children ?? []).map(textOf).join("");

const span = (className: string, children: MdNode[]): MdNode => ({
  type: "emphasis",
  data: { hName: "span", hProperties: { className: [className] } },
  children,
});

/**
 * Splits a header paragraph into the nodes on its first line (after the bold title) and the rest,
 * in case the blockquote's first paragraph runs on to the next line.
 */
function splitFirstLine(nodes: readonly MdNode[]): { header: MdNode[]; rest: MdNode[] } {
  const header: MdNode[] = [];
  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i]!;
    if (node.type === "break") return { header, rest: nodes.slice(i + 1) };
    if (node.type === "text" && node.value?.includes("\n")) {
      const cut = node.value.indexOf("\n");
      header.push({ type: "text", value: node.value.slice(0, cut) });
      const after = node.value.slice(cut + 1);
      return { header, rest: [...(after ? [{ type: "text", value: after }] : []), ...nodes.slice(i + 1)] };
    }
    header.push(node);
  }
  return { header, rest: [] };
}

/** The " · "-separated fields after the title. Inline code is kept whole, because one badge contains " · ". */
function headerFields(nodes: readonly MdNode[]): string[] {
  const codes: string[] = [];
  const joined = nodes
    .map((n) => (n.type === "inlineCode" ? `\u0000${codes.push(n.value ?? "") - 1}\u0000` : textOf(n)))
    .join("");
  return joined
    .split("·")
    .map((f) => f.trim().replace(/\u0000(\d+)\u0000/g, (_, i: string) => codes[Number(i)] ?? ""))
    .filter((f) => f !== "");
}

function toOptionalBox(quote: MdNode): void {
  const first = quote.children?.[0];
  const strong = first?.type === "paragraph" ? first.children?.[0] : undefined;
  if (!first || strong?.type !== "strong") return;
  const title = parseOptionalBoxTitle(textOf(strong));
  if (!title) return;

  const { header, rest } = splitFirstLine(first.children!.slice(1));
  const { badge, tags } = optionalBoxFields(title.scope, headerFields(header));
  const scopeClass = title.scope === "Beyond syllabus" ? "optional-beyond" : "optional-manager";

  quote.data = {
    hName: "aside",
    hProperties: { className: ["optional-box", scopeClass], role: "note", ariaLabel: `Optional box: ${title.title}` },
  };
  const head: MdNode = {
    type: "paragraph",
    data: { hProperties: { className: ["optional-box-head"] } },
    children: [
      span("optional-box-kicker", [{ type: "text", value: `Optional · ${title.scope}` }]),
      { type: "text", value: " " },
      { type: "strong", children: [{ type: "text", value: title.title }] },
      ...(badge ? [{ type: "text", value: " " }, { type: "inlineCode", value: badge }] : []),
      { type: "text", value: " " },
      span("optional-box-meta", [{ type: "text", value: [title.microtopicId, ...tags].join(" · ") }]),
    ],
  };
  const note: MdNode = {
    type: "paragraph",
    data: { hProperties: { className: ["optional-box-note"] } },
    children: [{ type: "text", value: OPTIONAL_BOX_NOTE }],
  };
  const carriedOver: MdNode[] = rest.length > 0 ? [{ type: "paragraph", children: rest }] : [];
  quote.children = [head, note, ...carriedOver, ...quote.children!.slice(1)];
}

/**
 * Renders the notes' optional boxes ("> **Optional · Beyond syllabus · <ID> · <title>** · …") as an
 * aside with one header: the scope, the title, the badge as a chip (ENRICHMENT whether it was
 * written in backticks, as plain text or not at all), the microtopic ID and the other fields.
 */
export function remarkOptionalBoxes() {
  const walk = (node: MdNode) => {
    node.children?.forEach(walk);
    if (node.type === "blockquote") toOptionalBox(node);
  };
  return (tree: MdNode) => walk(tree);
}
