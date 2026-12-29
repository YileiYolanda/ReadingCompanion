import initialBooks from "../data/books";

export const BOOKS_STORAGE_KEY = "reading-companion-books";
const STORAGE_KEY = BOOKS_STORAGE_KEY;
const statuses = ["reading", "finished", "wishlist"];

// 没有本地数据时沿用示例书架；读取失败交给页面提示，不覆盖旧数据。
export function loadBooks() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === null) return initialBooks;
  const books = JSON.parse(saved);
  if (!Array.isArray(books) || books.some((book) =>
    !book || !["string", "number"].includes(typeof book.id) ||
    typeof book.title !== "string" || typeof book.author !== "string" ||
    !Number.isSafeInteger(book.totalPages) || book.totalPages < 1 ||
    !statuses.includes(book.status)
  )) throw new Error("Invalid book data");
  return books;
}

// 校验后保存完整书架；使用字符串 ID，避免与示例书籍的数字 ID 冲突。
export function addBook({ title, author, totalPages, status }) {
  const pages = Number(totalPages);
  if (!title.trim() || !author.trim() || !Number.isSafeInteger(pages) || pages < 1 || !statuses.includes(status)) {
    throw new Error("Please enter a title, author, and a positive whole number of pages.");
  }
  const book = { id: crypto.randomUUID(), title: title.trim(), author: author.trim(),
    totalPages: pages, status, cover: "" };
  const books = [...loadBooks(), book];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
  return books;
}

// 只更新指定书籍的状态，保留书籍信息和所有阅读记录。
export function updateBookStatus(bookId, status) {
  if (!statuses.includes(status)) throw new Error("Invalid reading status");
  const books = loadBooks();
  if (!books.some((book) => book.id === bookId)) throw new Error("Book not found");
  const updatedBooks = books.map((book) =>
    book.id === bookId ? { ...book, status } : book
  );
  // 先写入存储，成功后才把新数据返回给界面。
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedBooks));
  return updatedBooks;
}
