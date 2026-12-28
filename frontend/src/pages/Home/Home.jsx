import "./Home.css";
import { useState } from "react";
import Greeting from "../../components/Greeting/Greeting";
import ContinueReadingCard from "../../components/ContinueReadingCard/ContinueReadingCard";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import { loadBooks } from "../../utils/bookStorage";
import { Link } from "react-router-dom";
import ReflectionCard from "../../components/ReflectionCard/ReflectionCard";
import FloatingButton from "../../components/FloatingButton/FloatingButton";

function Home() {
  // 每次保存后增加版本号，让感想卡片重新读取记录
  const [reflectionVersion, setReflectionVersion] = useState(0);

  function handleReadingSaved() {
    setReflectionVersion((version) => version + 1);
  }
  // 与书架、详情页读取同一份数据。
  let books;
  try { books = loadBooks(); } catch {
    return <main className="home"><p role="alert">Could not load your library. Please refresh and try again.</p></main>;
  }
  // filter 返回所有正在读的书；每张卡片以书籍 ID 保持独立状态。
  const readingBooks = books.filter((book) => {
    return book.status === "reading";
  });
  return (
    <main className="home">
      <Greeting />

      <SectionTitle
        title="Continue Reading"
      />

      {/* 阅读卡片保存成功后，通知首页更新感想；卡片之间统一留白 */}
      {readingBooks.length > 0 ? (
        <div className="home-reading-list">
          {readingBooks.map((book) => (
            <ContinueReadingCard
              key={book.id}
              book={book}
              onReadingSaved={handleReadingSaved}
            />
          ))}
        </div>
      ) : (
        <p>No books in progress. <Link to="/library">Visit My Library</Link> to add a book with Reading status.</p>
      )}

      <SectionTitle
        title="Latest Reflection"
      />

      {/* key 改变时，React 会重新创建这个组件并读取最新记录 */}
      <ReflectionCard
        key={reflectionVersion}
        books={books}
      />

      <FloatingButton />
    </main>
  );
}

export default Home;