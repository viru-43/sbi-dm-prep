import { Link } from "react-router";
import { ErrorBox, Loading } from "../components/common.tsx";
import { RevisionList } from "../components/RevisionList.tsx";
import { useApp, useLoad } from "../context.tsx";

export function ReviewPage() {
  const { api } = useApp();
  const { data, error, loading, reload } = useLoad(() => api.revision(), [api]);
  if (loading && !data) return <Loading what="Loading reviews" />;
  if (error || !data) return <ErrorBox message={error ?? "No data"} onRetry={reload} />;
  const due = data.items.flatMap((entry) => entry.dueItems);

  return (
    <div className="review-page">
      <h1>Review due</h1>
      <div className="card due-card">
        {due.length > 0 ? (
          <>
            <p>
              <strong>{due.length}</strong> question{due.length === 1 ? "" : "s"} due for spaced-repetition review today ({data.today}).
            </p>
            <Link to="/review/session" className="button button-primary">
              Start review
            </Link>
          </>
        ) : (
          <p>No reviews are due today ({data.today}). Answered questions come back here on their review dates.</p>
        )}
      </div>
      <h2>Revision priority</h2>
      <RevisionList items={data.items} />
    </div>
  );
}
