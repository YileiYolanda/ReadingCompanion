import "./ReflectionCard.css";
import { loadReadingSessions } from "../../utils/readingStorage";
import { getLatestLibraryReflection } from "../../utils/bookUtils";

function ReflectionCard({ books }) {
  let lastReflection;

  try {
    // 从浏览器读取记录，而不是读取固定的示例数据
    const sessions = loadReadingSessions();

    // 从整个书架中找最新的非空感想，包括已经读完的书。
    lastReflection = getLatestLibraryReflection(books, sessions);
  } catch {
    return (
      <section className="reflection-card">
        <p role="alert">
          Could not load your reflection. Please refresh and try again.
        </p>
      </section>
    );
  }

  const reflection = lastReflection?.reflection;
  const book = books.find((item) => item.id === lastReflection?.bookId);

  return (
    <section className="reflection-card">
      {reflection ? (
        <>
          {/* 显示保存的感想 */}
          <blockquote>{reflection}</blockquote>

          {/* 标明这条感想对应的书籍 */}
          <p>
            You wrote this while reading{" "}
            <strong>{book.title}</strong>.
          </p>
        </>
      ) : (
        <p>No reflection yet.</p>
      )}
    </section>
  );
}

export default ReflectionCard;