import { useState } from "react";
import { updateBookStatus } from "../../utils/bookStorage";
import Button from "../Button/Button";
import "./ReadingStatusForm.css";

// 选择是草稿；点击保存并写入成功后才更新正式状态。
function ReadingStatusForm({ book, onSaved }) {
  const [draftStatus, setDraftStatus] = useState(book.status);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    try {
      updateBookStatus(book.id, draftStatus);
      onSaved();
      setError("");
      setMessage("Reading status saved.");
    } catch {
      // 失败时保留草稿供重试，不伪装成保存成功。
      setMessage("");
      setError("Could not save the status. Please try again.");
    }
  }

  return (
    <form className="reading-status-form" onSubmit={handleSubmit}>
      <div className="reading-status-controls">
        <label htmlFor="reading-status">Reading status</label>
        <select id="reading-status" value={draftStatus} onChange={(event) => {
          setDraftStatus(event.target.value);
          setError("");
          setMessage("");
        }}>
          <option value="wishlist">Want to Read</option>
          <option value="reading">Reading</option>
          <option value="finished">Finished</option>
        </select>
        <Button type="submit" disabled={draftStatus === book.status}>Save Status</Button>
      </div>
      {/* 状态与实际页码分开记录，标记读完不会改写阅读历史 */}
      <p className="reading-status-hint">Changing status keeps your recorded page and notes unchanged.</p>
      {error && <p role="alert">{error}</p>}
      <p role="status">{message}</p>
    </form>
  );
}

export default ReadingStatusForm;
