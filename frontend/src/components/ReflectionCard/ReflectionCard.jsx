import "./ReflectionCard.css";
import { loadReadingSessions } from "../../utils/readingStorage";
import { getLastReflection } from "../../utils/bookUtils";

function ReflectionCard({ book }) {
  let lastReflection;

  try {
    // 从浏览器读取记录，而不是读取固定的示例数据
    const sessions = loadReadingSessions();

    // 跳过没有感想的记录，找到当前书籍最新的非空感想
    lastReflection = getLastReflection(book.id, sessions);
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