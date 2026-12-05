import { type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import type { AnswerActivity, AnswerResult, Confidence, NextQuestion, Question } from "../api.ts";
import { lessonPath } from "../api.ts";
import { errorMessage, percent, useApp, useOptionCount } from "../context.tsx";
import { InlineMarkdown, Markdown } from "../markdown/Markdown.tsx";
import { formatSeconds, useQuestionTimer } from "../stopwatch.ts";
import { DraftTag, ErrorBox, Loading, StateChip } from "./common.tsx";
import { FlagButton } from "./FlagDialog.tsx";
import { TagPicker } from "./TagPicker.tsx";

export type DoneInfo = Extract<NextQuestion, { done: true }>;

type Phase =
  | { readonly kind: "loading" }
  | { readonly kind: "error"; readonly message: string }
  | { readonly kind: "done"; readonly done: DoneInfo }
  | { readonly kind: "question"; readonly question: Question }
  | { readonly kind: "review"; readonly question: Question; readonly result: AnswerResult };

const LETTERS = ["A", "B", "C", "D", "E", "F"];
const CONFIDENCE_TEXT: Record<Confidence, { label: string; key: string }> = {
  sure: { label: "Sure", key: "S" },
  unsure: { label: "Unsure", key: "U" },
  guess: { label: "Guess", key: "G" },
};

export interface QuestionFlowProps {
  /** Loads the next question with the chosen option count. Keep it stable (useCallback). */
  readonly loadNext: (optionCount: number) => Promise<NextQuestion>;
  readonly activity: AnswerActivity;
  readonly heading: (question: Question) => ReactNode;
  readonly renderDone: (done: DoneInfo) => ReactNode;
  readonly onAnswered?: (result: AnswerResult) => void;
}

/** Question screen then review screen, repeated until the source reports it is done. */
export function QuestionFlow({ loadNext, activity, heading, renderDone, onAnswered }: QuestionFlowProps) {
  const { api, meta } = useApp();
  const [optionCount, setOptionCount] = useOptionCount(meta);
  const [phase, setPhase] = useState<Phase>({ kind: "loading" });
  const [choice, setChoice] = useState<number | null>(null);
  const [confidence, setConfidence] = useState<Confidence | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [round, setRound] = useState(0);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  const timer = useQuestionTimer(phase.kind === "question", round);

  const load = useCallback(
    async (count: number) => {
      setPhase({ kind: "loading" });
      setChoice(null);
      setConfidence(null);
      setSubmitError(null);
      try {
        const next = await loadNext(count);
        setPhase(next.done ? { kind: "done", done: next } : { kind: "question", question: next });
      } catch (err) {
        setPhase({ kind: "error", message: errorMessage(err) });
      }
      setRound((r) => r + 1);
    },
    [loadNext],
  );

  // Load on first render and when the option setting changes, but never replace a review screen.
  useEffect(() => {
    if (phaseRef.current.kind !== "review") void load(optionCount);
  }, [load, optionCount]);

  const question = phase.kind === "question" || phase.kind === "review" ? phase.question : null;
  const ready = phase.kind === "question" && choice !== null && confidence !== null && !submitting;

  const submit = useCallback(async () => {
    if (phase.kind !== "question" || choice === null || confidence === null || submitting) return;
    setSubmitting(true);
    setSubmitError(null);
    const seconds = Math.round(timer.elapsedMs() / 100) / 10;
    try {
      const result = await api.answer({
        itemId: phase.question.itemId,
        chosen: choice,
        optionsServed: phase.question.optionCount,
        seconds,
        confidence,
        activity,
      });
      setPhase({ kind: "review", question: phase.question, result });
      onAnswered?.(result);
    } catch (err) {
      setSubmitError(errorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }, [phase, choice, confidence, submitting, timer, api, activity, onAnswered]);

  const next = useCallback(() => void load(optionCount), [load, optionCount]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest?.('[role="dialog"]')) return;
      const tag = target?.tagName ?? "";
      const inputType = tag === "INPUT" ? (target as HTMLInputElement).type : "";
      if (tag === "TEXTAREA" || tag === "SELECT" || (tag === "INPUT" && inputType !== "radio" && inputType !== "checkbox")) return;
      const activatesNatively = tag === "BUTTON" || tag === "A" || inputType === "checkbox";

      if (phase.kind === "question") {
        const n = Number(event.key);
        if (/^[1-9]$/.test(event.key) && n <= phase.question.options.length) {
          event.preventDefault();
          setChoice(n - 1);
          return;
        }
        const conf = (Object.keys(CONFIDENCE_TEXT) as Confidence[]).find((c) => CONFIDENCE_TEXT[c].key === event.key.toUpperCase());
        if (conf && meta.confidence.includes(conf)) {
          event.preventDefault();
          setConfidence(conf);
          return;
        }
        if (event.key === "Enter" && !activatesNatively) {
          event.preventDefault();
          void submit();
        }
      } else if (phase.kind === "review" && event.key === "Enter" && !activatesNatively) {
        event.preventDefault();
        next();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, submit, next, meta.confidence]);

  const pilot = meta.mode === "pilot_review";
  const over = timer.seconds > meta.timing.confidentSeconds;

  return (
    <div className="question-flow">
      <div className="flow-toolbar">
        <fieldset className="segmented" aria-label="Number of options">
          <legend>Options</legend>
          {meta.serving.allowedOptionCounts.map((count) => (
            <label key={count} className={count === optionCount ? "segment segment-on" : "segment"}>
              <input type="radio" name="option-count" value={count} checked={count === optionCount} onChange={() => setOptionCount(count)} />
              {count}
            </label>
          ))}
        </fieldset>
        {phase.kind === "review" && <span className="hint">The option setting applies from the next question.</span>}
      </div>

      {phase.kind === "loading" && <Loading what="Loading question" />}
      {phase.kind === "error" && <ErrorBox message={phase.message} onRetry={next} />}
      {phase.kind === "done" && renderDone(phase.done)}

      {question && (
        <article className="question-card" aria-label="Question">
          <header className="question-head">
            <div className="question-title">{heading(question)}</div>
            <div className="question-meta">
              {question.label !== null && <DraftTag />}
              {pilot && <FlagButton itemId={question.itemId} {...(phase.kind === "review" ? { attemptId: phase.result.attemptId } : {})} />}
              {phase.kind === "question" && (
                <span
                  className={over ? "timer timer-over" : "timer"}
                  role="timer"
                  aria-label="Time on this question"
                  title={`Over ${meta.timing.confidentSeconds} s, a correct answer is graded lower.`}
                >
                  {formatSeconds(timer.seconds)}
                  {timer.paused ? " (paused)" : ""}
                </span>
              )}
            </div>
          </header>

          <Markdown className="stem">{question.stem}</Markdown>

          {phase.kind === "question" ? (
            <>
              <fieldset className="options">
                <legend className="visually-hidden">Options</legend>
                {question.options.map((option, index) => (
                  <label key={`${question.itemId}-${index}`} className={choice === index ? "option option-on" : "option"}>
                    <input type="radio" name="answer" value={index} checked={choice === index} onChange={() => setChoice(index)} />
                    <span className="option-letter" aria-hidden="true">
                      {LETTERS[index]}
                    </span>
                    <span className="option-text">
                      <InlineMarkdown>{option}</InlineMarkdown>
                    </span>
                    <kbd aria-hidden="true">{index + 1}</kbd>
                  </label>
                ))}
              </fieldset>

              <fieldset className="confidence">
                <legend>How sure are you? (required)</legend>
                {meta.confidence.map((c) => (
                  <label key={c} className={confidence === c ? "segment segment-on" : "segment"}>
                    <input type="radio" name="confidence" value={c} checked={confidence === c} onChange={() => setConfidence(c)} />
                    {CONFIDENCE_TEXT[c].label} <kbd aria-hidden="true">{CONFIDENCE_TEXT[c].key}</kbd>
                  </label>
                ))}
              </fieldset>

              {submitError && (
                <p className="error-text" role="alert">
                  {submitError}
                </p>
              )}
              <div className="actions">
                <button type="button" className="button button-primary" disabled={!ready} onClick={() => void submit()}>
                  Submit answer <kbd aria-hidden="true">Enter</kbd>
                </button>
                <span className="hint">Keys: 1–{question.options.length} choose, S/U/G confidence, Enter submits.</span>
              </div>
            </>
          ) : (
            phase.kind === "review" && <ReviewPanel question={question} result={phase.result} onNext={next} />
          )}
        </article>
      )}
    </div>
  );
}

function ReviewPanel({ question, result, onNext }: { question: Question; result: AnswerResult; onNext: () => void }) {
  const { api } = useApp();
  const [grade, setGrade] = useState(result.grade);
  const [nextReviewDue, setNextReviewDue] = useState(result.nextReviewDue);
  const [recognised, setRecognised] = useState(result.recognisedAfterReveal);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggleRecognised = async (value: boolean) => {
    setSaving(true);
    setError(null);
    try {
      const saved = await api.setRecognised(result.attemptId, value);
      setRecognised(saved.recognised);
      setGrade(saved.grade);
      setNextReviewDue(saved.nextReviewDue);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="review" aria-label="Answer review">
      <h2 className={result.correct ? "verdict verdict-right" : "verdict verdict-wrong"}>{result.correct ? "Correct" : "Not quite"}</h2>

      <ol className="options options-review">
        {question.options.map((option, index) => {
          const isKey = index === result.answerIndex;
          const isChosen = index === result.chosen;
          const className = ["option", isKey ? "option-key" : "", isChosen && !isKey ? "option-wrong" : ""].filter(Boolean).join(" ");
          return (
            <li key={index} className={className}>
              <span className="option-letter" aria-hidden="true">
                {LETTERS[index]}
              </span>
              <span className="option-text">
                <InlineMarkdown>{option}</InlineMarkdown>
              </span>
              {isKey && <span className="option-note">Correct answer</span>}
              {isChosen && !isKey && <span className="option-note">Your answer</span>}
            </li>
          );
        })}
      </ol>

      <div className="explanation">
        <h3>Explanation</h3>
        <Markdown>{result.explanation}</Markdown>
      </div>

      {!result.correct && result.chosenRationale && (
        <div className="rationale">
          <h3>Why your choice is wrong</h3>
          <Markdown>{result.chosenRationale}</Markdown>
        </div>
      )}

      <p className="lesson-return">
        Revisit the lesson: <Link to={lessonPath(result.lessonLink)}>{`${result.lessonLink.ref}: ${result.lessonLink.title}`}</Link>
      </p>

      {!result.correct && (
        <div className="wrong-tools">
          <label className="check-row">
            <input type="checkbox" checked={recognised} disabled={saving} onChange={(e) => void toggleRecognised(e.target.checked)} />
            <span>I recognised it after seeing the answer</span>
          </label>
          {error && (
            <p className="error-text" role="alert">
              {error}
            </p>
          )}
          <TagPicker attemptId={result.attemptId} />
        </div>
      )}

      <dl className="schedule">
        <div>
          <dt>SRS grade</dt>
          <dd data-testid="grade">{grade} of 4</dd>
        </div>
        <div>
          <dt>Next review</dt>
          <dd data-testid="next-review">{nextReviewDue}</dd>
        </div>
        <div>
          <dt>{result.mastery.microtopicId}</dt>
          <dd>
            <StateChip state={result.mastery.state} /> {percent(result.mastery.pMastery)}
          </dd>
        </div>
      </dl>

      <div className="actions">
        <button type="button" className="button button-primary" onClick={onNext}>
          Next <kbd aria-hidden="true">Enter</kbd>
        </button>
      </div>
    </section>
  );
}
