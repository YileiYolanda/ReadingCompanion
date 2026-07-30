import "./ContinueReadingCard.css";

function ContinueReadingCard({ book }) {
  return (
    <section className="continue-card">
      <div className="cover-placeholder">
        📕
      </div>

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
            width: `${book.progress}%`,
            }}
        ></div>
        </div>

        <span>{book.progress}% Completed</span>

        <p className="last-read">
          Last read: {book.lastReadAt}
        </p>

        <button>
          Continue Reading →
        </button>
      </div>
    </section>
  );
}

export default ContinueReadingCard;