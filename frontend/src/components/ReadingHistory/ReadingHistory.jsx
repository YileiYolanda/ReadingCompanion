import { loadReadingSessions } from "../../utils/readingStorage";
import "./ReadingHistory.css";

function ReadingHistory({ bookId }) {
  let sessions;
  try {
    // 只显示这本书的记录，最新记录排在前面。
    sessions = loadReadingSessions().filter((session) => session.bookId === bookId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } catch {
    return <section className="reading-history"><h2>Reading History</h2><p role="alert">Could not load reading history.</p></section>;
  }
  return (
    <section className="reading-history">
      <h2>Reading History</h2>
      {sessions.length === 0 ? <p>No reading records yet.</p> : (
        <ul>
          {sessions.map((session, index) => (
            <li key={session.id ?? index}>
              <p><time dateTime={session.createdAt}>{new Date(session.createdAt).toLocaleDateString("en-US", { dateStyle: "medium" })}</time> · Page {session.pageReached}</p>
              {/* 感想和摘录分别展示，空内容不占空间。 */}
              {session.durationMinutes != null && <p>{session.durationMinutes} min read</p>}
              {session.reflection?.trim() && <p className="history-note">{session.reflection}</p>}
              {Array.isArray(session.quotes) && session.quotes.map((quote, i) => <blockquote key={i}>{quote}</blockquote>)}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
export default ReadingHistory;
