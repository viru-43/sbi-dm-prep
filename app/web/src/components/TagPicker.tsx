import { useState } from "react";
import { errorMessage, useApp } from "../context.tsx";

/**
 * Error tags for a wrong answer, from error_taxonomy, each with its action. A tag is saved as
 * soon as it is picked; the API keeps tags, so a saved tag cannot be removed here.
 */
export function TagPicker({ attemptId, initialTags = [] }: { attemptId: number; initialTags?: readonly string[] }) {
  const { api, meta } = useApp();
  const [tags, setTags] = useState<readonly string[]>(initialTags);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const pick = async (tag: string) => {
    if (tags.includes(tag) || busy) return;
    setBusy(tag);
    setError(null);
    try {
      const result = await api.tagMistake(attemptId, tag);
      setTags(result.tags);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(null);
    }
  };

  return (
    <fieldset className="tag-picker">
      <legend>Why did you miss it? Pick every tag that applies.</legend>
      <ul>
        {meta.errorTags.map(({ tag, action }) => {
          const on = tags.includes(tag);
          return (
            <li key={tag}>
              <button type="button" className={on ? "tag tag-on" : "tag"} aria-pressed={on} disabled={on || busy !== null} onClick={() => pick(tag)}>
                {on ? "✓ " : ""}
                {tag}
              </button>
              {action && <span className="tag-action">{action}</span>}
            </li>
          );
        })}
      </ul>
      {tags.length === 0 && <p className="hint">The revision rules ask for at least one tag on every wrong answer.</p>}
      {error && (
        <p className="error-text" role="alert">
          {error}
        </p>
      )}
    </fieldset>
  );
}
