import BookCover from "../BookCover/BookCover";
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
import LogReadingDialog from "../LogReadingDialog/LogReadingDialog";

function BookHero({ book, onReadingSaved }) {
  // 引用弹窗元素，用于打开和关闭弹窗
  const logDialogRef = useRef(null);

  // 初始化已保存的页码：
  // 没有记录时使用 0；读取失败时使用 null
  const [currentPage, setCurrentPage] = useState(() => {
    try {
      const sessions = loadReadingSessions();
      const latestSession = getLatestReadingSession(book.id, sessions);

      return latestSession?.pageReached ?? 0;
    } catch {
      return null;
    }
  });

  // 读取最近一条非空摘录；以后只保存页码也不会清空它。
  const [latestQuote, setLatestQuote] = useState(() => {
    try {
      const sessions = loadReadingSessions().filter(
        (session) => session.quotes?.some((quote) => typeof quote === "string" && quote.trim())
      );
      return getLatestReadingSession(book.id, sessions)?.quotes.find(
        (quote) => typeof quote === "string" && quote.trim()
      ) ?? "";
    } catch {
      return "";
    }
  });

  // 保存失败时显示的错误信息
  const [saveError, setSaveError] = useState("");

  // 输入框中的草稿，点击 Save 后才保存
  const [draftPage, setDraftPage] = useState("");
  // 本次阅读的感想草稿；只有点击 Save 才保存
  const [draftReflection, setDraftReflection] = useState("");
  // 本次摘录的草稿，取消后不保存
  const [draftQuote, setDraftQuote] = useState("");
  // 阅读时长以分钟输入，留空表示未记录。
  const [draftDuration, setDraftDuration] = useState("");
  // 所有 Hook 都调用完之后，再判断是否提前返回
  if (currentPage === null) {
    return (
      <section className="book-hero">
        <div className="book-meta">
          <h1>{book.title}</h1>

          {/* 读取失败时显示提示，不显示虚假的进度 */}
          <p role="alert">
            Could not load your reading progress. Please refresh and try again.
          </p>
        </div>
      </section>
    );
  }

  // 读取成功后，根据当前页码计算阅读百分比
  const progress = calculateReadingProgress(currentPage, book.totalPages);

  function openLogDialog() {
    setSaveError("");
    setDraftPage(String(currentPage));
    // 每次打开都开始一条新记录，不重复带入上次感想
    setDraftReflection("");
    setDraftQuote("");
    setDraftDuration("");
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
      saveReadingSession(book.id, page, draftReflection, draftQuote, draftDuration);
      setSaveError("");
      setCurrentPage(page);
      if (draftQuote.trim()) setLatestQuote(draftQuote.trim());
      logDialogRef.current.close();
      onReadingSaved?.();
    } catch {
      setSaveError("Could not save your reading. Please try again.");
    }
  }

  return (
    <section className="book-hero">
      <BookCover book={book} className="book-hero-cover" />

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
        {/* 保存后立即显示摘录，刷新后从历史记录恢复 */}
        <section className="book-hero-quote" aria-label="Latest quote">
          <h2>Latest Quote</h2>
          {latestQuote ? <blockquote>{latestQuote}</blockquote> : <p>No quote yet.</p>}
        </section>
      </div>

      <LogReadingDialog
        dialogRef={logDialogRef}
        book={book}
        draftPage={draftPage}
        onPageChange={setDraftPage}
        draftReflection={draftReflection}
        onReflectionChange={setDraftReflection}
        draftQuote={draftQuote}
        onQuoteChange={setDraftQuote}
        draftDuration={draftDuration}
        onDurationChange={setDraftDuration}
        onSave={handleSave}
        saveError={saveError}
      />
    </section>
  );
}

export default BookHero;
