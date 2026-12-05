import { Link } from "react-router";
import type { ModuleSummary } from "../api.ts";
import { lessonPath } from "../api.ts";
import { Card, ErrorBox, Loading, ProgressBar } from "../components/common.tsx";
import { useApp, useLoad } from "../context.tsx";
import { Badge } from "../markdown/Markdown.tsx";

export function ModuleMap() {
  const { api, meta } = useApp();
  const { data, error, loading, reload } = useLoad(() => api.modules(), [api]);
  if (loading && !data) return <Loading what="Loading modules" />;
  if (error || !data) return <ErrorBox message={error ?? "No data"} onRetry={reload} />;

  const pilot = data.modules.find((m) => m.moduleId === meta.pilotModuleId);
  const nextLesson = pilot?.units.flatMap((u) => u.lessons).find((l) => !l.studied);

  return (
    <div className="module-map">
      <h1>Modules</h1>
      <p className="lede">
        {data.modules.length} modules in the recommended order. Every lesson is open: study in any order, and practise whenever you like.
      </p>
      {nextLesson && (
        <Card className="continue">
          <span className="eyebrow">Continue</span>
          <Link to={lessonPath(nextLesson)} className="continue-link">
            {nextLesson.ref}: {nextLesson.title}
          </Link>
        </Card>
      )}
      <ol className="modules">
        {data.modules.map((module) => (
          <li key={module.moduleId} className={module.hasLessons ? "module module-open" : "module"}>
            {module.hasLessons ? <PilotModule module={module} /> : <ModuleRow module={module} />}
          </li>
        ))}
      </ol>
    </div>
  );
}

function ModuleRow({ module }: { module: ModuleSummary }) {
  return (
    <div className="module-row">
      <span className="module-id">{module.moduleId}</span>
      <span className="module-title">{module.title}</span>
      <span className="module-count">{module.microtopicCount} microtopics</span>
      <span className="module-status">Lessons not written yet</span>
    </div>
  );
}

function PilotModule({ module }: { module: ModuleSummary }) {
  return (
    <section aria-labelledby={`module-${module.moduleId}`}>
      <div className="module-row">
        <span className="module-id">{module.moduleId}</span>
        <h2 id={`module-${module.moduleId}`} className="module-title">
          {module.title}
        </h2>
        <span className="module-count">{module.microtopicCount} microtopics</span>
        <Link to={`/modules/${module.moduleId}/guide`} className="module-guide-link">
          Module guide
        </Link>
      </div>
      {module.units.map((unit) => {
        const studied = unit.lessons.filter((l) => l.studied).length;
        return (
          <div key={unit.unit} className="unit-block">
            <h3>
              <Link to={`/units/${unit.unit}`}>
                Unit {unit.unit}. {unit.title}
              </Link>
            </h3>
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
            {unit.practiceSet && (
              <Card className="practice-card">
                <div>
                  <strong>Practice set {unit.practiceSet.setId}</strong>
                  <span className="muted">
                    {" "}
                    · {unit.practiceSet.itemCount} questions · {studied} of {unit.lessons.length} lessons studied
                  </span>
                  <ProgressBar value={studied} total={unit.lessons.length} label={`Unit ${unit.unit} lessons studied`} />
                </div>
                <Link to={`/practice/${unit.practiceSet.setId}`} className="button">
                  Practise
                </Link>
              </Card>
            )}
          </div>
        );
      })}
    </section>
  );
}
