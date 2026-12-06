import { Link, useParams } from "react-router";
import { unitPath } from "../api.ts";
import { ErrorBox, Loading } from "../components/common.tsx";
import { useApp, useLoad } from "../context.tsx";
import { Markdown } from "../markdown/Markdown.tsx";
import { NoteSections } from "./NoteSections.tsx";

/** The module's own guidance: how to use the notes (with the label legend), the module map, the final revision sheet. */
export function GuidePage() {
  const { api } = useApp();
  const moduleId = useParams().moduleId ?? "";
  const { data, error, loading, reload } = useLoad(() => api.moduleNotes(moduleId), [api, moduleId]);
  if (loading && !data) return <Loading what="Loading module guide" />;
  if (error || !data) return <ErrorBox message={error ?? "No data"} onRetry={reload} />;
  return (
    <article className="guide reading">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/">Modules</Link> / {data.moduleId} guide
      </nav>
      <h1>{data.title}</h1>
      <nav className="toc" aria-label="Units">
        {data.units.map((u) => (
          <Link key={u.unit} to={unitPath(data.moduleId, u.unit)}>
            Unit {u.unit}
          </Link>
        ))}
      </nav>
      {data.preamble && <Markdown>{data.preamble}</Markdown>}
      <NoteSections sections={data.before} />
      <NoteSections sections={data.after} />
    </article>
  );
}
