import type { ReactNode } from "react";
import ReactMarkdown, { type Components, type Options } from "react-markdown";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import { badgeClass, isBadge, parseLabel, slugify } from "./labels.ts";
import { Mermaid } from "./Mermaid.tsx";
import { remarkOptionalBoxes } from "./optional-box.ts";

interface MdNode {
  type: string;
  value?: string;
  children?: MdNode[];
}

/** Shows any raw HTML in the markdown as literal text: the app never renders HTML from content. */
export function remarkHtmlAsText() {
  const walk = (node: MdNode) => {
    if (node.type === "html") node.type = "text";
    node.children?.forEach(walk);
  };
  return (tree: MdNode) => walk(tree);
}

interface HastNode {
  type: string;
  value?: string;
  tagName?: string;
  properties?: { className?: unknown };
  children?: HastNode[];
}

const hastText = (node: HastNode | undefined): string =>
  node === undefined ? "" : node.type === "text" ? (node.value ?? "") : (node.children ?? []).map(hastText).join("");

type PluggableList = NonNullable<Options["remarkPlugins"]>;
const remarkPlugins: PluggableList = [remarkHtmlAsText, remarkGfm, [remarkMath, { singleDollarTextMath: false }], remarkOptionalBoxes];
const rehypePlugins: PluggableList = [[rehypeKatex, { throwOnError: false, strict: "ignore" }]];

export function LabelChip({ text, kind }: { text: string; kind: string }) {
  return (
    <span className={`label label-${kind.toLowerCase()}`} title={text} aria-label={`label ${text.slice(1, -1)}`}>
      {text.slice(1, -1)}
    </span>
  );
}

export function Badge({ badge }: { badge: string }) {
  return <span className={badgeClass(badge)}>{badge}</span>;
}

const isMermaidPre = (node: HastNode | undefined) => {
  const code = node?.children?.find((c) => c.tagName === "code");
  const className = code?.properties?.className;
  return Array.isArray(className) && className.includes("language-mermaid");
};

const headingWithId = (Tag: "h2" | "h3" | "h4" | "h5") =>
  function Heading({ node, children }: { node?: unknown; children?: ReactNode }) {
    return <Tag id={slugify(hastText(node as HastNode))}>{children}</Tag>;
  };

const components: Components = {
  code({ node, className, children }) {
    const text = String(children ?? "");
    if (className?.includes("language-mermaid")) return <Mermaid code={text.replace(/\n$/, "")} />;
    if (!className && !text.includes("\n")) {
      const label = parseLabel(text);
      if (label) return <LabelChip text={label.text} kind={label.kind} />;
      if (isBadge(text)) return <Badge badge={text} />;
    }
    void node;
    return <code className={className}>{children}</code>;
  },
  pre({ node, children }) {
    if (isMermaidPre(node as HastNode)) return <>{children}</>;
    return <pre>{children}</pre>;
  },
  table({ children }) {
    return (
      <div className="table-wrap">
        <table>{children}</table>
      </div>
    );
  },
  a({ href, children }) {
    const external = href !== undefined && /^https?:\/\//.test(href);
    return (
      <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  },
  h2: headingWithId("h2"),
  h3: headingWithId("h3"),
  h4: headingWithId("h4"),
  h5: headingWithId("h5"),
};

const inlineComponents: Components = { ...components, p: ({ children }) => <>{children}</> };

/** Renders note markdown: GFM tables, code blocks, $$ math, Mermaid diagrams, label chips and optional boxes. No raw HTML. */
export function Markdown({ children, className }: { children: string; className?: string }) {
  return (
    <div className={className ? `markdown ${className}` : "markdown"}>
      <ReactMarkdown remarkPlugins={remarkPlugins} rehypePlugins={rehypePlugins} components={components}>
        {children}
      </ReactMarkdown>
    </div>
  );
}

/** One line of markdown (a title or an option) without a wrapping paragraph. */
export function InlineMarkdown({ children }: { children: string }) {
  return (
    <ReactMarkdown remarkPlugins={remarkPlugins} rehypePlugins={rehypePlugins} components={inlineComponents}>
      {children}
    </ReactMarkdown>
  );
}
