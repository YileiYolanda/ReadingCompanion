import "./ReflectionCard.css";
import readingSessions from "../../data/readingSessions";
import { getLastReflection } from "../../utils/bookUtils";

function ReflectionCard({ book }) {

  // 获取这本书最近一次包含阅读感想的记录
  const lastReflection = getLastReflection(book.id, readingSessions);

  // 提取阅读感想，如果没有记录则返回 undefined
  const reflection = lastReflection?.reflection;

  return (
    <section className="reflection-card">
      {reflection ? (
        // 如果有阅读感想，则显示感想内容和书籍信息
        <>
          <blockquote>
            "{reflection}"
          </blockquote>

          <p>
            You wrote this while reading{" "}
            <strong>{book.title}</strong>.
          </p>
        </>
      ) : (
        // 如果没有阅读感想，则显示提示信息
        <p>No reflection yet.</p>
      )}

    </section>
  );
}

export default ReflectionCard;