import Greeting from "../components/Greeting/Greeting";
import ContinueReadingCard from "../components/ContinueReadingCard/ContinueReadingCard";

import books from "../data/books";

function Home() {
  return (
    <main>
      <Greeting />

      <ContinueReadingCard
        book={books[0]}
      />
    </main>
  );
}

export default Home;