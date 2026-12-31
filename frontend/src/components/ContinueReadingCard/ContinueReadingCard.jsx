import BookCover from "../BookCover/BookCover";
import "./ContinueReadingCard.css";
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

// 浏览器存储：读取所有记录、保存一条新记录
import {
  loadReadingSessions,
  saveReadingSession,
} from "../../utils/readingStorage";

// 从记录中获取最新进度，并转换为页面显示的格式
import {
  calculateReadingProgress,
  getLatestReadingSession,
  formatLastReadAt,
} from "../../utils/bookUtils";

import Button from "../Button/Button";
import LogReadingDialog from "../LogReadingDialog/LogReadingDialog";

function ContinueReadingCard({ book, onReadingSaved }) {
  // 用于跳转到当前书籍的详情页
  const navigate = useNavigate();

  // 引用弹窗元素，调用它的 showModal() 和 close()
  const dialogRef = useRef(null);

  // 输入框里的草稿；点击 Save 后才成为正式记录
  const [draftPage, setDraftPage] = useState("");
  // 本次阅读的感想草稿；只有点击 Save 才保存
  const [draftReflection, setDraftReflection] = useState("");
  // 本次摘录的草稿，取消后不保存
  const [draftQuote, setDraftQuote] = useState("");
  // 阅读时长草稿，取消时不保存。
  const [draftDuration, setDraftDuration] = useState("");
  // 保存失败时，在弹窗里显示错误信息
  const [saveError, setSaveError] = useState("");

  // 组件挂载时读取记录。
  // 使用函数初始化，避免每次输入数字、重新渲染时都读取存储。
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

  // 读取失败时显示提示，不把读取失败误当成“还没开始阅读”
  // 所有 Hook 都放在这个提前 return 之前
  if (readingData.error) {
    return (
      <section className="continue-card">
        <p role="alert">
          Could not load your reading progress. Please refresh and try again.
        </p>
      </section>
    );
  }

  // 没有阅读记录时，从第 0 页开始
  const currentPage = readingData.latestSession?.pageReached ?? 0;

  // 这些值可以从最新记录计算出来，不需要额外建立状态
  const progress = calculateReadingProgress(currentPage, book.totalPages);
  const lastReadAt = formatLastReadAt(
    readingData.latestSession?.createdAt
  );

  // 打开弹窗：恢复已保存的页码，并清除上一次错误
  function openLogDialog(event) {
    // 防止按钮点击继续传给整张卡片，导致跳转详情页
    event.stopPropagation();

    setDraftPage(String(currentPage));
    // 每次打开都开始一条新记录，不重复带入上次感想
    setDraftReflection("");
    setDraftQuote("");
    setDraftDuration("");
    setSaveError("");
    dialogRef.current.showModal();
  }

  // 提交表单：校验 → 存储 → 更新页面 → 关闭弹窗
  function handleSave(event) {
    // 阻止浏览器默认提交表单，避免页面刷新
    event.preventDefault();

    // 输入框的值是字符串，保存前转换为数字
    const page = Number(draftPage);

    // 在浏览器表单校验之外，再检查一次页码是否合法
    if (
      draftPage.trim() === "" ||
      !Number.isInteger(page) ||
      page < 0 ||
      page > book.totalPages
    ) {
      return;
    }

    try {
      // 先写入 localStorage；失败时会跳到 catch
      const newSession = saveReadingSession(book.id, page, draftReflection, draftQuote, draftDuration);

      // localStorage 不会自动更新 React 界面，
      // 所以还需要更新状态，让页码、进度和日期立即变化
      setReadingData({
        latestSession: newSession,
        error: false,
      });

      setSaveError("");
      dialogRef.current.close();
      // 通知父组件：记录已保存，可以刷新感想卡片
      onReadingSaved?.();
    } catch {
      // 保留弹窗和输入内容，让用户知道没有保存成功
      setSaveError("Could not save your reading. Please try again.");
    }
  }

  return (
    <>
      {/* 点击卡片进入详情页；记录按钮单独处理点击 */}
      <section
        className="continue-card"
        onClick={() => navigate(`/book/${book.id}`)}
      >
        {/* 书籍封面 */}
        <BookCover book={book} className="continue-book-cover" />

        <div className="book-info">
          {/* 书名和作者 */}
          <h3>{book.title}</h3>
          <p>{book.author}</p>

          {/* 当前页码 / 总页数 */}
          <p className="page-info">
            {currentPage} / {book.totalPages} pages
          </p>

          {/* 填充宽度由阅读百分比决定 */}
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <span>{progress}% Read</span>

          {/* 最近一次记录的时间，例如 Today */}
          <p className="last-read">
            Last read: {lastReadAt}
          </p>

          {/* 打开记录弹窗，不跳转页面 */}
          <Button type="button" onClick={openLogDialog}>
            Log Reading →
          </Button>
        </div>
      </section>

      {/* 弹窗放在卡片外，避免弹窗内的点击触发卡片跳转 */}
      <LogReadingDialog
        dialogRef={dialogRef}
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
    </>
  );
}

export default ContinueReadingCard;
