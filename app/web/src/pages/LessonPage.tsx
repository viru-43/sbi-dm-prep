import { useState } from "react";
import { Link, useParams } from "react-router";
import { lessonPath, unitPath } from "../api.ts";
import { Card, ErrorBox, Loading } from "../components/common.tsx";
import { errorMessage, useApp, useLoad } from "../context.tsx";
import { outlineHeadings } from "../markdown/labels.ts";
import { Badge, InlineMarkdown, Markdown } from "../markdown/Markdown.tsx";

export function LessonPage() {
  const { api } = useApp();
  const id = useParams().id ?? "";
  const { data, error, loading, reload, setData } = useLoad(async () => {
    const lesson = await api.lesson(id);
    const unit = await api.unit(lesson.moduleId, lesson.unit);
    return { lesson, unit };
  }, [api, id]);
  const [marking, setMarking] = useState(false);
  const [markError, setMarkError] = useState<string | null>(null);

  if (loading && !data) return <Loading what="Loading lesson" />;
  if (error || !data) return <ErrorBox message={error ?? "No data"} onRetry={reload} />;
  const { lesson, unit } = data;
  const outline = outlineHeadings(lesson.bodyMarkdown);
  const lastInUnit = unit.lessons.at(-1)?.id === lesson.id;

  const markStudied = async () => {
    setMarking(true);
    setMarkError(null);
    try {
      const result = await api.markStudied(lesson.id);
      setData({
        lesson: { ...lesson, studied: true, studiedAt: result.studiedAt },
        unit: {
          ...unit,
          studiedLessons: unit.lessons.filter((l) => l.studied || l.id === lesson.id).length,
          lessons: unit.lessons.map((l) => (l.id === lesson.id ? { ...l, studied: true } : l)),
        },
      });
    } catch (err) {
      setMarkError(errorMessage(err));
    } finally {
      setMarking(false);
    }
  };

  return (
    <div className="lesson-layout">
      <aside className="outline" aria-label="Outline">
        <p className="outline-title">
          <Link to={unitPath(unit.moduleId, unit.unit)}>
            {unit.moduleId} · Unit {unit.unit}. {unit.title}
          </Link>
        </p>
        <ol>
          {unit.lessons.map((l) => (
            <li key={l.id} className={l.id === lesson.id ? "current" : undefined}>
              <span className="check" aria-label={l.studied ? "studied" : "not studied"}>
                {l.studied ? "✓" : "○"}
              </span>
              <Link to={lessonPath(l)} aria-current={l.id === lesson.id ? "page" : undefined}>
                {l.ref}
              </Link>
            </li>
          ))}
        </ol>
        {unit.closing.length > 0 && (
          <p>
            <Link to={`${unitPath(unit.moduleId, unit.unit)}#wrap-up`}>Unit wrap-up</Link>
          </p>
        )}
        {outline.length > 0 && (
          <>
            <p className="outline-title">In this lesson</p>
            <ul>
              {outline.map((h) => (
                <li key={h.id}>
                  <a href={`#${h.id}`}>{h.text}</a>
                </li>
              ))}
            </ul>
          </>
        )}
      </aside>

      <article className="lesson reading">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Modules</Link> / <Link to={`/#module-${unit.moduleId}`}>{unit.moduleId}</Link> /{" "}
          <Link to={unitPath(unit.moduleId, unit.unit)}>Unit {unit.unit}</Link> / {lesson.ref}
        </nav>
        <header className="lesson-head">
          <p className="eyebrow">
            {lesson.moduleId} · {lesson.ref} · <span className="mono">{lesson.microtopicIds.join(" with ")}</span>
          </p>
          <h1>
            <InlineMarkdown>{lesson.title}</InlineMarkdown>
          </h1>
          <div className="chips">
            {lesson.badges.map((b) => (
              <Badge key={b} badge={b} />
            ))}
            {lesson.tags.map((t) => (
              <span key={t} className="tag-chip">
                {t}
              </span>
            ))}
          </div>
        </header>

        <Markdown>{lesson.bodyMarkdown}</Markdown>

        <div className="studied-bar">
          {lesson.studied ? (
            <p className="studied-note" role="status">
              ✓ Studied{lesson.studiedAt ? ` on ${lesson.studiedAt.slice(0, 10)}` : ""}
            </p>
          ) : (
            <button type="button" className="button button-primary" onClick={() => void markStudied()} disabled={marking}>
              Mark as studied
            </button>
          )}
          {markError && (
            <p className="error-text" role="alert">
              {markError}
            </p>
          )}
        </div>

        {(lastInUnit || lesson.practiceSet) && (
          <Card className="after-lesson">
            {lastInUnit && unit.closing.length > 0 && (
              <p>
                Last lesson of the unit. Next: <Link to={`${unitPath(unit.moduleId, unit.unit)}#wrap-up`}>Unit {unit.unit} wrap-up</Link> (comparisons, misconceptions, summary).
              </p>
            )}
            {lesson.practiceSet && (
              <p>
                <Link to={`/practice/${lesson.practiceSet.setId}`}>Practice set {lesson.practiceSet.setId}</Link>
                <span className="muted">
                  {" "}
                  · {lesson.practiceSet.itemCount} questions · {unit.studiedLessons} of {unit.lessons.length} lessons studied · open any time
                </span>
              </p>
            )}
          </Card>
        )}

        <nav className="pager" aria-label="Lessons">
          {lesson.previous ? <Link to={lessonPath(lesson.previous)}>← {lesson.previous.ref}</Link> : <span />}
          {lesson.next ? <Link to={lessonPath(lesson.next)}>{lesson.next.ref} →</Link> : <span />}
        </nav>
      </article>
    </div>
  );
}
