import "./ContinueReadingCard.css";
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  loadReadingSessions,
  saveReadingSession,
} from "../../utils/readingStorage";

import {
  calculateReadingProgress,
  getLatestReadingSession,
  formatLastReadAt,
} from "../../utils/bookUtils";

import Button from "../Button/Button";
import LogReadingDialog from "../LogReadingDialog/LogReadingDialog";

function ContinueReadingCard({ book }) {
  const navigate = useNavigate();
  const dialogRef = useRef(null);

  const [draftPage, setDraftPage] = useState("");
  const [saveError, setSaveError] = useState("");

  const [readingData, setReadingData] = useState(() => {
    try {
      const sessions = loadReadingSessions();

      return {
        latestSession: getLatestReadingSession(book.id, sessions),
        error: false,
      };
    } catch {
      return { latestSession: null, error: true };
    }
  });

  if (readingData.error) {
    return (
      <section className="continue-card">
        <p role="alert">
          Could not load your reading progress. Please refresh and try again.
        </p>
      </section>
    );
  }

  const currentPage = readingData.latestSession?.pageReached ?? 0;
  const progress = calculateReadingProgress(currentPage, book.totalPages);
  const lastReadAt = formatLastReadAt(
    readingData.latestSession?.createdAt
  );

  function openLogDialog(event) {
    event.stopPropagation();
    setDraftPage(String(currentPage));
    setSaveError("");
    dialogRef.current.showModal();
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
      const newSession = saveReadingSession(book.id, page);

      setReadingData({
        latestSession: newSession,
        error: false,
      });

      setSaveError("");
      dialogRef.current.close();
    } catch {
      setSaveError("Could not save your reading. Please try again.");
    }
  }

  return (
    <>
      <section
        className="continue-card"
        onClick={() => navigate(`/book/${book.id}`)}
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
              style={{ width: `${progress}%` }}
            />
          </div>

          <span>{progress}% Read</span>

          <p className="last-read">
            Last read: {lastReadAt}
          </p>

          <Button type="button" onClick={openLogDialog}>
            Log Reading →
          </Button>
        </div>
      </section>

      <LogReadingDialog
        dialogRef={dialogRef}
        book={book}
        draftPage={draftPage}
        onPageChange={setDraftPage}
        onSave={handleSave}
        saveError={saveError}
      />
    </>
  );
}

export default ContinueReadingCard;