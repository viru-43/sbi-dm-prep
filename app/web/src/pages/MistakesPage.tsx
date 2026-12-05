import { Link, useSearchParams } from "react-router";
import { lessonPath } from "../api.ts";
import { DraftTag, ErrorBox, Loading } from "../components/common.tsx";
import { TagPicker } from "../components/TagPicker.tsx";
import { useApp, useLoad } from "../context.tsx";
import { InlineMarkdown, Markdown } from "../markdown/Markdown.tsx";

export function MistakesPage() {
  const { api, meta } = useApp();
  const [params, setParams] = useSearchParams();
  const tag = params.get("tag") ?? undefined;
  const { data, error, loading, reload } = useLoad(() => api.mistakes(tag), [api, tag]);

  return (
    <div className="mistakes-page">
      <h1>Mistake log</h1>
      <div className="filter" role="group" aria-label="Filter by error tag">
        <button type="button" className={tag === undefined ? "tag tag-on" : "tag"} aria-pressed={tag === undefined} onClick={() => setParams({})}>
          All
        </button>
        {meta.errorTags.map((t) => (
          <button
            key={t.tag}
            type="button"
            className={tag === t.tag ? "tag tag-on" : "tag"}
            aria-pressed={tag === t.tag}
            onClick={() => setParams({ tag: t.tag })}
            title={t.action ?? undefined}
          >
            {t.tag} {data ? `(${data.counts[t.tag] ?? 0})` : ""}
          </button>
        ))}
      </div>

      {loading && !data && <Loading what="Loading mistakes" />}
      {error && <ErrorBox message={error} onRetry={reload} />}
      {data && data.items.length === 0 && (
        <p className="empty">{tag ? `No wrong answers are tagged ${tag}.` : "No wrong answers yet."}</p>
      )}
      {data && (
        <ol className="mistakes">
          {data.items.map((m) => (
            <li key={m.attemptId} className="card mistake">
              <header className="mistake-head">
                <span className="mono">{m.itemId}</span>
                <span className="muted">
                  {m.studyDate} · {m.microtopicId} {m.microtopicTitle} · {m.confidence} · {Math.round(m.seconds)} s · grade {m.grade}
                </span>
                {m.itemStatus !== meta.serving.approvedStatus && <DraftTag />}
                {m.recognisedAfterReveal && <span className="tag-chip">Recognised after reveal</span>}
              </header>
              {m.stem && <Markdown className="stem">{m.stem}</Markdown>}
              <dl className="answers">
                <div>
                  <dt>Your answer</dt>
                  <dd className="wrong">{m.chosenOption ? <InlineMarkdown>{m.chosenOption}</InlineMarkdown> : "–"}</dd>
                </div>
                <div>
                  <dt>Correct answer</dt>
                  <dd className="right">{m.correctOption ? <InlineMarkdown>{m.correctOption}</InlineMarkdown> : "–"}</dd>
                </div>
              </dl>
              {m.chosenRationale && (
                <details>
                  <summary>Why your choice is wrong</summary>
                  <Markdown>{m.chosenRationale}</Markdown>
                </details>
              )}
              {m.explanation && (
                <details>
                  <summary>Explanation</summary>
                  <Markdown>{m.explanation}</Markdown>
                </details>
              )}
              <TagPicker key={`${m.attemptId}-${m.tags.length}`} attemptId={m.attemptId} initialTags={m.tags.map((t) => t.tag)} />
              <p className="links">
                {m.lessonLink && <Link to={lessonPath(m.lessonLink)}>{`${m.lessonLink.ref}: ${m.lessonLink.title}`}</Link>}
                {" · "}
                <Link to={`/review/item/${m.itemId}`}>Try it again</Link>
              </p>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
