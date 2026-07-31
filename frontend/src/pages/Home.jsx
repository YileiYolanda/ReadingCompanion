import Greeting from "../components/Greeting/Greeting";
import ContinueReadingCard from "../components/ContinueReadingCard/ContinueReadingCard";
import SectionTitle from "../components/SectionTitle/SectionTitle";
import books from "../data/books";
import ReflectionCard from "../components/ReflectionCard/ReflectionCard";
import FloatingButton from "../components/FloatingButton/FloatingButton";

function Home() {
  return (
    <main>
      <Greeting />

      <SectionTitle
        title="Continue Reading"
      />

      <ContinueReadingCard
        book={books[0]}
      />

      <SectionTitle
        title="Today's Reflection"
      />

      <ReflectionCard
        book={books[0]}
      />

      <FloatingButton />
    </main>
  );
}

export default Home;