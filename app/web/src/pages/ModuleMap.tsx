import { Link } from "react-router";
import type { ModuleSummary } from "../api.ts";
import { lessonPath, unitPath } from "../api.ts";
import { Card, ErrorBox, Loading, ProgressBar } from "../components/common.tsx";
import { useApp, useLoad } from "../context.tsx";
import { Badge } from "../markdown/Markdown.tsx";

export function ModuleMap() {
  const { api } = useApp();
  const { data, error, loading, reload } = useLoad(() => api.modules(), [api]);
  if (loading && !data) return <Loading what="Loading modules" />;
  if (error || !data) return <ErrorBox message={error ?? "No data"} onRetry={reload} />;

  // The first lesson not yet studied, in the recommended module order. A suggestion only: nothing is locked.
  const nextLesson = data.modules.flatMap((m) => m.units.flatMap((u) => u.lessons)).find((l) => !l.studied);
  const lessonCount = data.modules.reduce((n, m) => n + m.units.reduce((k, u) => k + u.lessons.length, 0), 0);

  return (
    <div className="module-map">
      <h1>Modules</h1>
      <p className="lede">
        {data.modules.length} modules and {lessonCount} lessons in the recommended order. Every lesson is open: study in any order, and practise
        whenever you like.
      </p>
      <nav className="module-jump" aria-label="Jump to a module">
        {data.modules.map((m) => (
          <a key={m.moduleId} href={`#module-${m.moduleId}`}>
            {m.moduleId}
          </a>
        ))}
      </nav>
      {nextLesson && (
        <Card className="continue">
          <span className="eyebrow">Continue</span>
          <Link to={lessonPath(nextLesson)} className="continue-link">
            {nextLesson.moduleId} · {nextLesson.ref}: {nextLesson.title}
          </Link>
        </Card>
      )}
      <ol className="modules">
        {data.modules.map((module) => (
          <li key={module.moduleId} className={module.hasLessons ? "module module-open" : "module"}>
            {module.hasLessons ? <ModuleWithLessons module={module} /> : <ModuleRow module={module} />}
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

function ModuleWithLessons({ module }: { module: ModuleSummary }) {
  return (
    <section aria-labelledby={`module-${module.moduleId}`}>
      <div className="module-row">
        <span className="module-id">{module.moduleId}</span>
        <h2 id={`module-${module.moduleId}`} className="module-title">
          {module.title}
        </h2>
        <span className="module-count">{module.microtopicCount} microtopics</span>
        {module.pilot && <span className="tag-chip">pilot</span>}
        <Link to={`/modules/${module.moduleId}/guide`} className="module-guide-link">
          Module guide
        </Link>
      </div>
      {module.units.map((unit) => {
        const studied = unit.lessons.filter((l) => l.studied).length;
        return (
          <div key={unit.unit} className="unit-block">
            <h3>
              <Link to={unitPath(module.moduleId, unit.unit)}>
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
                  <ProgressBar value={studied} total={unit.lessons.length} label={`${module.moduleId} unit ${unit.unit} lessons studied`} />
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
