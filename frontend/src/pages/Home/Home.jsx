import "./Home.css";
import { useState } from "react";
import Greeting from "../../components/Greeting/Greeting";
import ContinueReadingCard from "../../components/ContinueReadingCard/ContinueReadingCard";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import books from "../../data/books";
import ReflectionCard from "../../components/ReflectionCard/ReflectionCard";
import FloatingButton from "../../components/FloatingButton/FloatingButton";

function Home() {
  // 每次保存后增加版本号，让感想卡片重新读取记录
  const [reflectionVersion, setReflectionVersion] = useState(0);

  function handleReadingSaved() {
    setReflectionVersion((version) => version + 1);
  }
  const currentBook = books.find((book) => {
    return book.status === "reading";
  });
  return (
    <main className="home">
      <Greeting />

      <SectionTitle
        title="Continue Reading"
      />

      {/* 阅读卡片保存成功后，通知首页更新感想 */}
      <ContinueReadingCard
        book={currentBook}
        onReadingSaved={handleReadingSaved}
      />

      <SectionTitle
        title="Latest Reflection"
      />

      {/* key 改变时，React 会重新创建这个组件并读取最新记录 */}
      <ReflectionCard
        key={reflectionVersion}
        book={currentBook}
      />

      <FloatingButton />
    </main>
  );
}

export default Home;