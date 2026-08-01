import "./Home.css";

import Greeting from "../../components/Greeting/Greeting";
import ContinueReadingCard from "../../components/ContinueReadingCard/ContinueReadingCard";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import books from "../../data/books";
import ReflectionCard from "../../components/ReflectionCard/ReflectionCard";
import FloatingButton from "../../components/FloatingButton/FloatingButton";

function Home() {
  const currentBook = books.find((book) => {
    return book.status === "reading";
  });
  return (
    <main className="home">
      <Greeting />

      <SectionTitle
        title="Continue Reading"
      />

      <ContinueReadingCard
        book={currentBook}
      />

      <SectionTitle
        title="Today's Reflection"
      />

      <ReflectionCard
        book={currentBook}
      />

      <FloatingButton />
    </main>
  );
}

export default Home;