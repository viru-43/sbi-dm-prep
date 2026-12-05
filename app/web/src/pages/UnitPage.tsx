import { Link, useParams } from "react-router";
import { lessonPath } from "../api.ts";
import { Card, ErrorBox, Loading } from "../components/common.tsx";
import { useApp, useLoad } from "../context.tsx";
import { Badge, Markdown } from "../markdown/Markdown.tsx";
import { NoteSections } from "./NoteSections.tsx";

export function UnitPage() {
  const { api } = useApp();
  const unitNumber = Number(useParams().unit);
  const { data: unit, error, loading, reload } = useLoad(() => api.unit(unitNumber), [api, unitNumber]);
  if (loading && !unit) return <Loading what="Loading unit" />;
  if (error || !unit) return <ErrorBox message={error ?? "No data"} onRetry={reload} />;

  return (
    <article className="unit-page reading">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/">Modules</Link> / Unit {unit.unit}
      </nav>
      <h1>
        Unit {unit.unit}. {unit.title}
      </h1>
      {unit.preamble && <Markdown>{unit.preamble}</Markdown>}
      <NoteSections sections={unit.intro} />

      <section aria-labelledby="unit-lessons">
        <h2 id="unit-lessons">Lessons</h2>
        <p className="muted">
          {unit.studiedLessons} of {unit.lessons.length} studied. Open any lesson in any order.
        </p>
        <ol className="lesson-list">
          {unit.lessons.map((lesson) => (
            <li key={lesson.id} className={lesson.studied ? "lesson-item studied" : "lesson-item"}>
              <span className="check" aria-label={lesson.studied ? "studied" : "not studied"}>
                {lesson.studied ? "✓" : "○"}
              </span>
              <Link to={lessonPath(lesson)}>
                <span className="lesson-ref">{lesson.ref}</span> {lesson.title}
              </Link>
              <Badge badge={lesson.badge} />
            </li>
          ))}
        </ol>
      </section>

      {unit.closing.length > 0 && (
        <div id="wrap-up">
          <h2 className="wrap-up-title">Unit wrap-up</h2>
          <NoteSections sections={unit.closing} level={3} />
        </div>
      )}

      {unit.practiceSet && (
        <Card className="practice-card">
          <div>
            <strong>Practice set {unit.practiceSet.setId}</strong>
            <span className="muted">
              {" "}
              · {unit.practiceSet.itemCount} questions · {unit.studiedLessons} of {unit.lessons.length} lessons studied
            </span>
          </div>
          <Link to={`/practice/${unit.practiceSet.setId}`} className="button">
            Practise
          </Link>
        </Card>
      )}

      <nav className="pager" aria-label="Units">
        {unit.previousUnit !== null ? <Link to={`/units/${unit.previousUnit}`}>← Unit {unit.previousUnit}</Link> : <span />}
        {unit.nextUnit !== null ? <Link to={`/units/${unit.nextUnit}`}>Unit {unit.nextUnit} →</Link> : <span />}
      </nav>
    </article>
  );
}
