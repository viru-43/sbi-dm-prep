import { type FormEvent, useEffect, useId, useRef, useState } from "react";
import type { FlagResult } from "../api.ts";
import { errorMessage, useApp } from "../context.tsx";

/** Flag button plus its dialog. Only rendered in pilot_review mode. */
export function FlagButton({ itemId, attemptId }: { itemId: string; attemptId?: number }) {
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState<FlagResult | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const close = () => {
    setOpen(false);
    button.current?.focus();
  };
  return (
    <>
      <button ref={button} type="button" className="button button-quiet flag-button" onClick={() => setOpen(true)} aria-haspopup="dialog">
        {saved ? "Flagged ✓" : "Flag"}
      </button>
      {open && (
        <FlagDialog
          itemId={itemId}
          {...(attemptId === undefined ? {} : { attemptId })}
          onClose={close}
          onSaved={(result) => {
            setSaved(result);
          }}
        />
      )}
    </>
  );
}

function FlagDialog({
  itemId,
  attemptId,
  onClose,
  onSaved,
}: {
  itemId: string;
  attemptId?: number;
  onClose: () => void;
  onSaved: (result: FlagResult) => void;
}) {
  const { api, meta } = useApp();
  const [flag, setFlag] = useState(meta.flags[0]?.flag ?? "");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<FlagResult | null>(null);
  const titleId = useId();
  const dialog = useRef<HTMLDivElement>(null);
  const selected = meta.flags.find((f) => f.flag === flag);
  const noteMissing = selected?.noteRequired === true && note.trim() === "";

  useEffect(() => {
    dialog.current?.querySelector<HTMLElement>("input, textarea, button")?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
      }
    };
    document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
  }, [onClose]);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (noteMissing || busy) return;
    setBusy(true);
    setError(null);
    try {
      const trimmed = note.trim();
      const saved = await api.flag(itemId, {
        flag,
        ...(trimmed === "" ? {} : { note: trimmed }),
        ...(attemptId === undefined ? {} : { attemptId }),
      });
      setResult(saved);
      onSaved(saved);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="dialog-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={dialog} className="dialog" role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <h2 id={titleId}>Flag {itemId}</h2>
        {result ? (
          <>
            <p role="status">
              Flag saved.{" "}
              {result.suspended ? "This item is suspended and will not be served again until it is reviewed." : "It will be included in the feedback export."}
            </p>
            <div className="dialog-actions">
              <button type="button" className="button" onClick={onClose}>
                Close
              </button>
            </div>
          </>
        ) : (
          <form onSubmit={submit}>
            <fieldset>
              <legend>What is wrong?</legend>
              {meta.flags.map((f) => (
                <label key={f.flag} className="radio-row">
                  <input type="radio" name="flag" value={f.flag} checked={flag === f.flag} onChange={() => setFlag(f.flag)} />
                  <span>
                    <strong>{f.flag}</strong>
                    <small>{f.description}</small>
                  </span>
                </label>
              ))}
            </fieldset>
            <label className="field">
              <span>Note{selected?.noteRequired ? " (required)" : " (optional)"}</span>
              <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} maxLength={2000} />
            </label>
            {error && (
              <p className="error-text" role="alert">
                {error}
              </p>
            )}
            <div className="dialog-actions">
              <button type="button" className="button button-quiet" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="button" disabled={noteMissing || busy}>
                Send flag
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
