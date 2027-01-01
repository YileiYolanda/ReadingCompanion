import "./Library.css";
import { useRef, useState } from "react";
import { loadBooks } from "../../utils/bookStorage";
import { exportBackup } from "../../utils/exportBackup";
import BookCard from "../../components/BookCard/BookCard";
import Button from "../../components/Button/Button";
import AddBookDialog from "../../components/AddBookDialog/AddBookDialog";
import ImportBackupDialog from "../../components/ImportBackupDialog/ImportBackupDialog";

function Library() {
  const dialogRef = useRef(null);
  const importDialogRef = useRef(null);
  const [exportError, setExportError] = useState("");
  // 搜索和筛选只影响当前展示，不修改书架数据。
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  // 读取失败时提示用户，避免下载不完整的备份。
  function handleExport() {
    try {
      exportBackup();
      setExportError("");
    } catch {
      setExportError("Could not export your backup. Please try again.");
    }
  }
  // 初始化读取本地书架；null 单独表示读取失败。
  const [books, setBooks] = useState(() => {
    try { return loadBooks(); } catch { return null; }
  });
  const searchText = query.trim().toLowerCase();
  const visibleBooks = books?.filter((book) =>
    (statusFilter === "all" || book.status === statusFilter) &&
    (!searchText || `${book.title} ${book.author}`.toLowerCase().includes(searchText))
  );
  return (
    <main className="library">
      <div className="library-toolbar">
        <p className="library-summary">
          {books === null ? "Library unavailable" : `${books.length} ${books.length === 1 ? "book" : "books"} in your library`}
        </p>
        <div className="library-actions">
          <Button type="button" onClick={() => importDialogRef.current.showModal()}>Import Backup</Button>
          <Button type="button" disabled={books === null} onClick={handleExport}>Export Backup</Button>
          <Button type="button" disabled={books === null} onClick={() => dialogRef.current.showModal()}>Add Book</Button>
        </div>
      </div>
      {exportError && <p role="alert">{exportError}</p>}
      {/* 书架读取失败时仍允许从备份恢复。 */}
      {books === null && <p role="alert">Could not load your library. You can restore a backup.</p>}
      {books !== null && (
        <div className="library-filters">
          <label>
            Search books
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Title or author" />
          </label>
          <label>
            Reading status
            <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
              <option value="all">All statuses</option>
              <option value="reading">Reading</option>
              <option value="finished">Finished</option>
              <option value="wishlist">Want to Read</option>
            </select>
          </label>
          {(query || statusFilter !== "all") && (
            <button type="button" onClick={() => { setQuery(""); setStatusFilter("all"); }}>Clear filters</button>
          )}
        </div>
      )}
      {/* 遍历所有书籍，生成书籍卡片 */}
      <div className="book-grid">
        {visibleBooks?.map((book) => <BookCard key={book.id} book={book} />)}
      </div>
      {books?.length > 0 && visibleBooks.length === 0 && <p role="status">No books match your filters.</p>}
      {books?.length === 0 && <p>Your library is empty. Add your first book.</p>}
      {/* 保存后更新 React 状态，数量与书架立即刷新 */}
      <AddBookDialog dialogRef={dialogRef} onSaved={setBooks} />
      <ImportBackupDialog dialogRef={importDialogRef} onRestored={setBooks} />
    </main>
  );
}
export default Library;
