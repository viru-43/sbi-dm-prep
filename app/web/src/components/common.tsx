import type { ReactNode } from "react";
import { Link } from "react-router";
import type { LessonLink, MasteryState } from "../api.ts";
import { lessonPath } from "../api.ts";

export function Loading({ what = "Loading" }: { what?: string }) {
  return (
    <p className="loading" role="status">
      {what}…
    </p>
  );
}

export function ErrorBox({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="error-box" role="alert">
      <p>{message}</p>
      {onRetry && (
        <button type="button" className="button" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}

const STATE_TEXT: Record<MasteryState, string> = {
  NOT_STARTED: "Not started",
  LEARNING: "Learning",
  DEVELOPING: "Developing",
  MASTERED: "Mastered",
  AUTOMATIC: "Automatic",
};

export function StateChip({ state }: { state: MasteryState }) {
  return <span className={`state state-${state.toLowerCase().replace("_", "-")}`}>{STATE_TEXT[state]}</span>;
}

export function LessonLinkText({ link, prefix }: { link: LessonLink; prefix?: string }) {
  return (
    <Link to={lessonPath(link)}>
      {prefix}
      {link.ref}: {link.title}
    </Link>
  );
}

export function DraftTag() {
  return (
    <span className="draft-tag" title="DRAFT_FOR_REVIEW: not yet human-reviewed">
      DRAFT
    </span>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={className ? `card ${className}` : "card"}>{children}</div>;
}

export function ProgressBar({ value, total, label }: { value: number; total: number; label: string }) {
  const pct = total === 0 ? 0 : Math.round((value / total) * 100);
  return (
    <div className="progress-bar" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={total} aria-valuenow={value}>
      <span style={{ width: `${pct}%` }} />
    </div>
  );
}
