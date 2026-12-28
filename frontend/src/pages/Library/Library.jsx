import "./Library.css";
import { useRef, useState } from "react";
import { loadBooks } from "../../utils/bookStorage";
import BookCard from "../../components/BookCard/BookCard";
import Button from "../../components/Button/Button";
import AddBookDialog from "../../components/AddBookDialog/AddBookDialog";

function Library() {
  const dialogRef = useRef(null);
  // 初始化读取本地书架；null 单独表示读取失败。
  const [books, setBooks] = useState(() => {
    try { return loadBooks(); } catch { return null; }
  });
  if (books === null) return <main className="library"><p role="alert">Could not load your library. Please refresh and try again.</p></main>;

  return (
    <main className="library">
      <div className="library-toolbar">
        <p className="library-summary">
          {books.length} {books.length === 1 ? "book" : "books"} in your library
        </p>
        <Button type="button" onClick={() => dialogRef.current.showModal()}>Add Book</Button>
      </div>
      {/* 遍历所有书籍，生成书籍卡片 */}
      <div className="book-grid">
        {books.map((book) => <BookCard key={book.id} book={book} />)}
      </div>
      {books.length === 0 && <p>Your library is empty. Add your first book.</p>}
      {/* 保存后更新 React 状态，数量与书架立即刷新 */}
      <AddBookDialog dialogRef={dialogRef} onSaved={setBooks} />
    </main>
  );
}
export default Library;
