import { Link } from "react-router";
import type { RevisionEntry } from "../api.ts";
import { lessonPath } from "../api.ts";
import { percent } from "../context.tsx";
import { StateChip } from "./common.tsx";

/** Microtopics you have practised, highest revision priority first. */
export function RevisionList({ items }: { items: readonly RevisionEntry[] }) {
  if (items.length === 0) {
    return <p className="empty">Nothing to rank yet. Microtopics join this list once you answer a question on them.</p>;
  }
  return (
    <div className="table-wrap">
      <table className="revision-list">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Microtopic</th>
            <th scope="col">State</th>
            <th scope="col">Mastery</th>
            <th scope="col">Priority</th>
            <th scope="col">Due now</th>
            <th scope="col">Lesson</th>
          </tr>
        </thead>
        <tbody>
          {items.map((entry, index) => (
            <tr key={entry.microtopicId}>
              <td>{index + 1}</td>
              <td>
                <span className="mono">{entry.microtopicId}</span> {entry.title}
              </td>
              <td>
                <StateChip state={entry.state} />
              </td>
              <td>{percent(entry.pMastery)}</td>
              <td>{entry.priority === null ? "–" : entry.priority.toFixed(2)}</td>
              <td>{entry.dueItems.length}</td>
              <td>{entry.lessonLink ? <Link to={lessonPath(entry.lessonLink)}>{entry.lessonLink.ref}</Link> : "–"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
