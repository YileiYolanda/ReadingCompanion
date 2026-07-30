import BookCard from "../components/BookCard";
import books from "../data/books";
import Greeting from "../components/Greeting/Greeting";

function Home() {
  return (
    <main>
      <Greeting />

      {books.map((book) => (
        <BookCard
          key={book.id}
          title={book.title}
          author={book.author}
          progress={book.progress}
        />
      ))}
    </main>
  );
}

export default Home;