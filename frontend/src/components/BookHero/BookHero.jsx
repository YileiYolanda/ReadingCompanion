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
      <div className="book-meta">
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

        <div className="progress-info">
          <span>{progress}% Read</span>

          <button className="continue-button">
            Log Reading →
          </button>
        </div>
      </div>
    </section>
  );
}

export default BookHero;