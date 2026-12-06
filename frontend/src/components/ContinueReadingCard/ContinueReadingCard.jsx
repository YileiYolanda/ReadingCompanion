import "./ContinueReadingCard.css";
import readingSession from "../../data/readingSessions";
import {
  calculateReadingProgress,
  getLatestReadingSession,
} from "../../utils/bookUtils";

import { useNavigate } from "react-router-dom";
import Button from "../Button/Button";

function ContinueReadingCard({ book }) {
  const latestSession = getLatestReadingSession(book.id, readingSession);
  const currentPage = latestSession?.pageReached ?? 0;
  const progress = calculateReadingProgress(currentPage, book.totalPages);
  const navigate = useNavigate();

  return (
    <section className="continue-card"
    onClick={() => {
        navigate(`/book/${book.id}`);
    }}
    >
      <img
        className="book-cover"
        src={book.cover}
        alt={book.title}
      />

      <div className="book-info">
        <h3>{book.title}</h3>

        <p>{book.author}</p>

        <p className="page-info">
          {currentPage} / {book.totalPages} pages
        </p>

        <div className="progress-bar">
        <div
            className="progress-fill"
            style={{
            width: `${progress}%`,
            }}
        ></div>
        </div>

        <span>{progress}% Read</span>

        <p className="last-read">
          Last read: {book.lastReadAt}
        </p>

        <Button>
          Log Reading →
        </Button>
      </div>
    </section>
  );
}

export default ContinueReadingCard;