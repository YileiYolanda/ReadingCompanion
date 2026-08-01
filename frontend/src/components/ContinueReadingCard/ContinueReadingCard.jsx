import "./ContinueReadingCard.css";
import { calculateProgress } from "../../utils/bookUtils";
import Button from "../Button/Button";

function ContinueReadingCard({ book }) {
  const progress = calculateProgress(book);

  return (
    <section className="continue-card">
      <img
        className="book-cover"
        src={book.cover}
        alt={book.title}
      />

      <div className="book-info">
        <h3>{book.title}</h3>

        <p>{book.author}</p>

        <p className="page-info">
          {book.currentPage} / {book.totalPages} pages
        </p>

        <div className="progress-bar">
        <div
            className="progress-fill"
            style={{
            width: `${progress}%`,
            }}
        ></div>
        </div>

        <span>{progress}% Completed</span>

        <p className="last-read">
          Last read: {book.lastReadAt}
        </p>

        <Button>
          Continue Reading →
        </Button>
      </div>
    </section>
  );
}

export default ContinueReadingCard;