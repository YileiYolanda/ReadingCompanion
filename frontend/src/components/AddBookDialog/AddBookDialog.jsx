import { useState } from "react";
import { addBook } from "../../utils/bookStorage";
import "../LogReadingDialog/LogReadingDialog.css";

function AddBookDialog({ dialogRef, onSaved }) {
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    // FormData 通过输入框的 name 收集这次填写的数据。
    const fields = Object.fromEntries(new FormData(form));
    let books;
    try {
      books = addBook(fields);
    } catch {
      // 保存失败时保留输入，不关闭弹窗，也不假装添加成功。
      setError("Could not add the book. Check the fields and try again.");
      return;
    }
    dialogRef.current.close();
    onSaved?.(books);
  }

  return (
    <dialog ref={dialogRef} className="log-reading-dialog" aria-labelledby="add-book-title"
      onClose={(event) => {
        // 保存或取消后恢复初始表单，下一次打开是全新的草稿。
        event.currentTarget.querySelector("form").reset();
        setError("");
      }}>
      <form onSubmit={handleSubmit}>
        <h2 id="add-book-title">Add Book</h2>
        <div className="log-reading-field">
          <label htmlFor="book-title">Title</label>
          <input id="book-title" name="title" required maxLength={200} />
        </div>
        <div className="log-reading-field">
          <label htmlFor="book-author">Author</label>
          <input id="book-author" name="author" required maxLength={200} />
        </div>
        <div className="log-reading-field">
          <label htmlFor="book-pages">Total pages</label>
          <input id="book-pages" name="totalPages" type="number" min="1" max={Number.MAX_SAFE_INTEGER} step="1" required />
        </div>
        <div className="log-reading-field">
          <label htmlFor="book-status">Reading status</label>
          <select id="book-status" name="status" defaultValue="wishlist">
            <option value="wishlist">Want to Read</option>
            <option value="reading">Reading</option>
            <option value="finished">Finished</option>
          </select>
        </div>
        {error && <p role="alert">{error}</p>}
        <div className="log-reading-actions">
          <button type="button" className="continue-button" onClick={() => dialogRef.current.close()}>Cancel</button>
          <button type="submit" className="continue-button">Add Book</button>
        </div>
      </form>
    </dialog>
  );
}
export default AddBookDialog;
