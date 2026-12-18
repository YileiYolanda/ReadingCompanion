import { useId } from "react";
import "./LogReadingDialog.css";

function LogReadingDialog({
  dialogRef,
  book,
  draftPage,
  onPageChange,
  onSave,
  saveError,
}) {
  const id = useId();
  const titleId = `${id}-title`;
  const inputId = `${id}-page`;
  const hintId = `${id}-hint`;

  return (
    <dialog
      ref={dialogRef}
      className="log-reading-dialog"
      aria-labelledby={titleId}
    >
      <form onSubmit={onSave}>
        <h2 id={titleId}>Log Reading</h2>
        <p>{book.title}</p>

        <div className="log-reading-field">
          <label htmlFor={inputId}>Page reached</label>

          <input
            id={inputId}
            name="pageReached"
            type="number"
            min="0"
            max={book.totalPages}
            step="1"
            value={draftPage}
            onChange={(event) => onPageChange(event.target.value)}
            aria-describedby={hintId}
            required
          />

          <small id={hintId}>
            Enter a page from 0 to {book.totalPages}.
          </small>
        </div>

        {saveError && <p role="alert">{saveError}</p>}

        <div className="log-reading-actions">
          <button
            type="button"
            className="continue-button"
            onClick={() => dialogRef.current.close()}
          >
            Cancel
          </button>

          <button type="submit" className="continue-button">
            Save
          </button>
        </div>
      </form>
    </dialog>
  );
}

export default LogReadingDialog;