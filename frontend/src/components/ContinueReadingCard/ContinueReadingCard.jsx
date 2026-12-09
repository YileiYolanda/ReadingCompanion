import "./ContinueReadingCard.css";
import readingSessions from "../../data/readingSessions";
import {
  calculateReadingProgress,
  getLatestReadingSession,
  formatLastReadAt
} from "../../utils/bookUtils";

import { useNavigate } from "react-router-dom";
import Button from "../Button/Button";

function ContinueReadingCard({ book }) {
  const latestSession = getLatestReadingSession(book.id, readingSessions); //最新阅读记录
  const currentPage = latestSession?.pageReached ?? 0; //当前阅读页码，没有则为0
  const progress = calculateReadingProgress(currentPage, book.totalPages); //当前页数占总页数的百分比
  const lastReadAt = formatLastReadAt(latestSession?.createdAt); //将阅读时间转换为日期文本
  const navigate = useNavigate();

  return (
    <section className="continue-card"
    onClick={() => {
        navigate(`/book/${book.id}`);
    }}
    >
      <img
        className="continue-book-cover"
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
          Last read: {lastReadAt}
        </p>

        <Button
          onClick={(event) => {
            event.stopPropagation();
          }}
        >
          Log Reading →
        </Button>
      </div>
    </section>
  );
}

export default ContinueReadingCard;