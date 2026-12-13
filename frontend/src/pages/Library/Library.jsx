import "./Library.css";
import books from "../../data/books";
import BookCard from "../../components/BookCard/BookCard";

function Library() {
  return (
    <main className="library">

      <p className="library-summary">
        {books.length} {books.length === 1 ? "book" : "books"} in your library
      </p>

      {/* 遍历所有书籍，生成书籍卡片 */}
      <div className="book-grid">
        {books.map((book) => (
          <BookCard
            key={book.id}
            book={book}
          />
        ))}
      </div>

    </main>
  );
}

export default Library;