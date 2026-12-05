import { useState } from "react";
import type { MasteryState } from "../api.ts";
import { Card, ErrorBox, Loading, ProgressBar, StateChip } from "../components/common.tsx";
import { RevisionList } from "../components/RevisionList.tsx";
import { errorMessage, percent, useApp, useLoad } from "../context.tsx";

const STATES: MasteryState[] = ["NOT_STARTED", "LEARNING", "DEVELOPING", "MASTERED", "AUTOMATIC"];

export function ProgressPage() {
  const { api, meta } = useApp();
  const { data, error, loading, reload } = useLoad(async () => {
    const [progress, revision] = await Promise.all([api.progress(), api.revision()]);
    return { progress, revision };
  }, [api]);
  if (loading && !data) return <Loading what="Loading progress" />;
  if (error || !data) return <ErrorBox message={error ?? "No data"} onRetry={reload} />;
  const { progress, revision } = data;

  return (
    <div className="progress-page">
      <h1>Progress</h1>
      <div className="stat-row">
        <Card>
          <span className="eyebrow">Lessons studied</span>
          <span className="stat">
            {progress.lessons.studied} / {progress.lessons.total}
          </span>
          <ProgressBar value={progress.lessons.studied} total={progress.lessons.total} label="Lessons studied" />
        </Card>
        {progress.lessons.perUnit.map((u) => (
          <Card key={u.unit}>
            <span className="eyebrow">Unit {u.unit}</span>
            <span className="stat">
              {u.studied} / {u.total}
            </span>
            <ProgressBar value={u.studied} total={u.total} label={`Unit ${u.unit} lessons studied`} />
          </Card>
        ))}
      </div>

      <h2>Practice sets</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">Set</th>
              <th scope="col">Answered</th>
              <th scope="col">Attempts</th>
              <th scope="col">Correct</th>
            </tr>
          </thead>
          <tbody>
            {progress.practiceSets.map((s) => (
              <tr key={s.setId}>
                <td className="mono">{s.setId}</td>
                <td>
                  {s.answeredItems} / {s.totalItems}
                </td>
                <td>{s.attempts}</td>
                <td>{s.attempts === 0 ? "–" : `${s.correctAttempts} (${percent(s.correctAttempts / s.attempts)})`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Microtopic states</h2>
      <ul className="state-summary" aria-label="Microtopics by state">
        {STATES.map((state) => (
          <li key={state}>
            <StateChip state={state} /> <strong>{progress.byState[state] ?? 0}</strong>
          </li>
        ))}
      </ul>
      <div className="table-wrap">
        <table className="microtopics">
          <thead>
            <tr>
              <th scope="col">Microtopic</th>
              <th scope="col">State</th>
              <th scope="col">Mastery</th>
              <th scope="col">Attempts</th>
            </tr>
          </thead>
          <tbody>
            {progress.microtopics.map((m) => (
              <tr key={m.microtopicId}>
                <td>
                  <span className="mono">{m.microtopicId}</span> {m.title}
                </td>
                <td>
                  <StateChip state={m.state} />
                </td>
                <td>{m.attempts === 0 ? "–" : percent(m.pMastery)}</td>
                <td>{m.attempts}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Revision priority</h2>
      <RevisionList items={revision.items} />

      {meta.mode === "pilot_review" && <FeedbackExport />}
    </div>
  );
}

function FeedbackExport() {
  const { api } = useApp();
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const run = async () => {
    setError(null);
    try {
      const exported = await api.exportFlags();
      setResult(`${exported.rows} flag(s) written to ${exported.path}`);
    } catch (err) {
      setError(errorMessage(err));
    }
  };
  return (
    <section className="card feedback-export" aria-labelledby="feedback-title">
      <h2 id="feedback-title">Pilot review feedback</h2>
      <p>Write every flag you raised to pilot_review_feedback.csv in the data folder.</p>
      <button type="button" className="button" onClick={() => void run()}>
        Export flags
      </button>
      {result && <p role="status">{result}</p>}
      {error && (
        <p className="error-text" role="alert">
          {error}
        </p>
      )}
    </section>
  );
}
