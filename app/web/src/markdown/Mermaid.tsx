import { useEffect, useId, useState } from "react";

let initialised = false;

/**
 * Draws a Mermaid diagram. The library loads only when a diagram is on screen, runs with
 * securityLevel "strict" (it sanitises its own SVG), and any failure shows the diagram source.
 */
export function Mermaid({ code }: { code: string }) {
  const [svg, setSvg] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const id = `mermaid-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  useEffect(() => {
    let cancelled = false;
    setSvg(null);
    setFailed(false);
    (async () => {
      try {
        const mermaid = (await import("mermaid")).default;
        if (!initialised) {
          const dark = globalThis.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
          mermaid.initialize({ startOnLoad: false, securityLevel: "strict", theme: dark ? "dark" : "neutral", fontFamily: "inherit" });
          initialised = true;
        }
        const result = await mermaid.render(id, code);
        if (!cancelled) setSvg(result.svg);
      } catch {
        document.getElementById(id)?.remove();
        if (!cancelled) setFailed(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [code, id]);

  if (svg !== null) {
    return <figure className="diagram" role="img" aria-label="Diagram" dangerouslySetInnerHTML={{ __html: svg }} />;
  }
  return (
    <figure className="diagram diagram-source">
      <pre>
        <code className="language-mermaid">{code}</code>
      </pre>
      <figcaption>{failed ? "The diagram could not be drawn, so its source is shown." : "Drawing diagram…"}</figcaption>
    </figure>
  );
}
