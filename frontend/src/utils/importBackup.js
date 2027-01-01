import { BOOKS_STORAGE_KEY } from "./bookStorage";
import { SESSIONS_STORAGE_KEY } from "./readingStorage";

// 先验证整个文件，避免无效数据覆盖现有书架。
export function validateBackup(data) {
  if (!data || data.version !== 1 || !Array.isArray(data.books) || !Array.isArray(data.readingSessions)) {
    throw new Error("Unsupported backup format.");
  }
  const ids = new Map();
  for (const book of data.books) {
    if (!book || !((typeof book.id === "string" && book.id.trim()) || Number.isSafeInteger(book.id)) ||
      ids.has(String(book.id)) || typeof book.title !== "string" || !book.title.trim() ||
      typeof book.author !== "string" || !book.author.trim() ||
      !Number.isSafeInteger(book.totalPages) || book.totalPages < 1 ||
      !["reading", "finished", "wishlist"].includes(book.status) ||
      (book.cover != null && typeof book.cover !== "string")) throw new Error("Invalid book data.");
    ids.set(String(book.id), book);
  }
  for (const session of data.readingSessions) {
    const book = session && ids.get(String(session.bookId));
    if (!book || book.id !== session.bookId ||
      !["string", "number"].includes(typeof session.id) ||
      typeof session.createdAt !== "string" || !Number.isFinite(Date.parse(session.createdAt)) ||
      !Number.isSafeInteger(session.pageReached) || session.pageReached < 0 || session.pageReached > book.totalPages ||
      typeof session.reflection !== "string" || !Array.isArray(session.quotes) ||
      (session.durationMinutes != null && (!Number.isSafeInteger(session.durationMinutes) || session.durationMinutes < 1)) ||
      session.quotes.some((quote) => typeof quote !== "string")) throw new Error("Invalid reading records.");
  }
  return data;
}

// 确认后写入两份数据；第二次写入失败时尝试恢复原值。
export function restoreBackup(data) {
  validateBackup(data);
  const keys = [BOOKS_STORAGE_KEY, SESSIONS_STORAGE_KEY];
  const previous = keys.map((key) => localStorage.getItem(key));
  const values = [JSON.stringify(data.books), JSON.stringify(data.readingSessions)];
  let written = 0;
  try {
    for (; written < keys.length; written++) localStorage.setItem(keys[written], values[written]);
  } catch {
    try {
      for (let i = 0; i < written; i++) {
        if (previous[i] === null) localStorage.removeItem(keys[i]);
        else localStorage.setItem(keys[i], previous[i]);
      }
    } catch {
      throw new Error("Restore failed and previous data could not be fully recovered.");
    }
    throw new Error("Restore failed. Previous data was retained.");
  }
}
