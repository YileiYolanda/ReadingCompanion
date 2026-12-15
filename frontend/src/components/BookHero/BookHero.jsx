import "./BookHero.css";
import { useRef, useState } from "react";
import {
  loadReadingSessions,
  saveReadingSession,
} from "../../utils/readingStorage";

import {
  calculateReadingProgress,
  getLatestReadingSession,
} from "../../utils/bookUtils";

function BookHero({ book }) {
  const logDialogRef = useRef(null);
  const [currentPage, setCurrentPage] = useState(() => {
    try {
      const sessions = loadReadingSessions();
      const latestSession = getLatestReadingSession(book.id, sessions);

      return latestSession?.pageReached ?? 0;
    } catch {
      return 0;
    }
  });

  const [saveError, setSaveError] = useState("");
  const [draftPage, setDraftPage] = useState("");

  const progress = calculateReadingProgress(currentPage, book.totalPages);

  function openLogDialog() {
    setSaveError("");
    setDraftPage(String(currentPage));
    logDialogRef.current.showModal();
  }

  function handleSave(event) {
    event.preventDefault();

    const page = Number(draftPage);

    if (
      draftPage.trim() === "" ||
      !Number.isInteger(page) ||
      page < 0 ||
      page > book.totalPages
    ) {
      return;
    }

    try {
      saveReadingSession(book.id, page);
      setSaveError("");
      setCurrentPage(page);
      logDialogRef.current.close();
    } catch {
      setSaveError("Could not save your reading. Please try again.");
    }
  }

  return (
    <section className="book-hero">
      <img
        src={book.cover}
        alt={book.title}
        className="book-hero-cover"
      />

      <div className="book-meta">
        <h1>{book.title}</h1>

        <p className="author">{book.author}</p>

        <p className="pages">
          {currentPage} / {book.totalPages} pages
        </p>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="progress-info">
          <span>{progress}% Read</span>

          <button
            type="button"
            className="continue-button"
            onClick={openLogDialog}
          >
            Log Reading →
          </button>
        </div>
      </div>

      <dialog
        ref={logDialogRef}
        className="log-reading-dialog"
        aria-labelledby="log-reading-title"
      >
        <form onSubmit={handleSave}>
          <h2 id="log-reading-title">Log Reading</h2>
          <p>{book.title}</p>

          <div className="log-reading-field">
            <label htmlFor="page-reached">Page reached</label>

            <input
              id="page-reached"
              name="pageReached"
              type="number"
              min="0"
              max={book.totalPages}
              step="1"
              value={draftPage}
              onChange={(event) => setDraftPage(event.target.value)}
              aria-describedby="page-reached-hint"
              required
            />

            <small id="page-reached-hint">
              Enter a page from 0 to {book.totalPages}.
            </small>
          </div>
          {saveError && <p role="alert">{saveError}</p>}
          <div className="log-reading-actions">
            <button
              type="button"
              className="continue-button"
              onClick={() => logDialogRef.current.close()}
            >
              Cancel
            </button>

            <button type="submit" className="continue-button">
              Save
            </button>
          </div>
        </form>
      </dialog>
    </section>
  );
}

export default BookHero;