import "./BookHero.css";

import { calculateProgress } from "../../utils/bookUtils";

function BookHero({ book }) {

  const progress = calculateProgress(book);

  return (
    <section className="book-hero">

      <img
        src={book.cover}
        alt={book.title}
        className="book-cover"
      />

      <h1>{book.title}</h1>

      <p className="author">
        {book.author}
      </p>

      <p className="pages">
        {book.currentPage} / {book.totalPages} pages
      </p>

      <div className="progress-bar">

        <div
          className="progress-fill"
          style={{
            width: `${progress}%`,
          }}
        />

      </div>

      <span>{progress}% Completed</span>

    </section>
  );
}

export default BookHero;