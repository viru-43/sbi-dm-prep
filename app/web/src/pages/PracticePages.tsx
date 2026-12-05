import { useCallback, useRef } from "react";
import { Link, useParams } from "react-router";
import type { NextQuestion } from "../api.ts";
import { type DoneInfo, QuestionFlow } from "../components/QuestionFlow.tsx";
import { useApp } from "../context.tsx";

function DoneView({ done, title }: { done: DoneInfo; title: string }) {
  const { meta } = useApp();
  const noneServable = done.counts.notServable > 0 && done.counts.answered + done.counts.suspended < done.counts.total;
  return (
    <div className="done card" role="status">
      <h2>{title}</h2>
      <p>{sentence(done.reason)}.</p>
      {noneServable && meta.mode === "production" && (
        <p>
          Production mode serves only items whose status is exactly {meta.serving.approvedStatus}. The current questions are still drafts, so none can be
          served here yet. Every lesson stays open.
        </p>
      )}
      {done.counts.suspended > 0 && <p>{done.counts.suspended} flagged item(s) are suspended until they are reviewed.</p>}
      <p className="links">
        <Link to="/progress">Progress</Link> · <Link to="/review">Review due</Link> · <Link to="/mistakes">Mistakes</Link> · <Link to="/">Modules</Link>
      </p>
    </div>
  );
}

const sentence = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

export function PracticePage() {
  const { api } = useApp();
  const setId = useParams().setId ?? "";
  const loadNext = useCallback((count: number) => api.nextQuestion(setId, count), [api, setId]);
  return (
    <div className="practice-page">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/">Modules</Link> / Practice {setId}
      </nav>
      <QuestionFlow
        key={setId}
        loadNext={loadNext}
        activity="topic_practice"
        heading={(q) => (
          <>
            <span className="eyebrow">Practice set {q.setId}</span>
            <span>
              Question {q.position} of {q.total}
            </span>
          </>
        )}
        renderDone={(done) => <DoneView done={done} title={`Practice set ${setId}`} />}
      />
    </div>
  );
}

const noReviews = (mode: DoneInfo["mode"], reason: string): NextQuestion => ({
  done: true,
  mode,
  setId: "",
  reason,
  counts: { total: 0, answered: 0, suspended: 0, notServable: 0 },
});

/** Works through every item that is due, in revision-priority order. */
export function ReviewSessionPage() {
  const { api, meta } = useApp();
  const loadNext = useCallback(
    async (count: number): Promise<NextQuestion> => {
      const revision = await api.revision();
      const due = revision.items.flatMap((entry) => entry.dueItems);
      const first = due[0];
      if (!first) return noReviews(meta.mode, "no more reviews are due today");
      return { done: false, ...(await api.itemQuestion(first.itemId, count)) };
    },
    [api, meta.mode],
  );
  return (
    <div className="practice-page">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/review">Review due</Link> / Session
      </nav>
      <QuestionFlow
        loadNext={loadNext}
        activity="srs_review"
        heading={(q) => (
          <>
            <span className="eyebrow">Spaced-repetition review</span>
            <span>
              {q.setId} · question {q.position}
            </span>
          </>
        )}
        renderDone={(done) => <DoneView done={done} title="Reviews finished" />}
      />
    </div>
  );
}

/** Answers one item again (from the mistake log), recorded as a spaced-repetition review. */
export function ReviewItemPage() {
  const { api, meta } = useApp();
  const itemId = useParams().itemId ?? "";
  const answered = useRef(false);
  const loadNext = useCallback(
    async (count: number): Promise<NextQuestion> => {
      if (answered.current) return noReviews(meta.mode, `you have answered ${itemId} again`);
      return { done: false, ...(await api.itemQuestion(itemId, count)) };
    },
    [api, itemId, meta.mode],
  );
  return (
    <div className="practice-page">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/mistakes">Mistakes</Link> / Retry {itemId}
      </nav>
      <QuestionFlow
        key={itemId}
        loadNext={loadNext}
        activity="srs_review"
        onAnswered={() => {
          answered.current = true;
        }}
        heading={(q) => (
          <>
            <span className="eyebrow">Retry</span>
            <span>
              {q.setId} · question {q.position}
            </span>
          </>
        )}
        renderDone={(done) => <DoneView done={done} title="Retry finished" />}
      />
    </div>
  );
}
