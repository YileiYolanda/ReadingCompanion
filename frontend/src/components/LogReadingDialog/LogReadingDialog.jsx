import { useId } from "react";
import "./LogReadingDialog.css";

function LogReadingDialog({
  dialogRef,
  book,
  draftPage,
  onPageChange,
  draftReflection,
  onReflectionChange,
  draftQuote,
  onQuoteChange,
  draftDuration,
  onDurationChange,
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

        {/* 阅读时长选填，单位为分钟。 */}
        <div className="log-reading-field">
          <label htmlFor={`${id}-duration`}>Reading time in minutes (optional)</label>
          <input id={`${id}-duration`} name="durationMinutes" type="number" min="1" step="1"
            value={draftDuration} onChange={(event) => onDurationChange(event.target.value)} />
        </div>

        {/* 摘录保存书中原句，与自己的感想分开记录 */}
        <div className="log-reading-field">
          <label htmlFor={`${id}-quote`}>Quote (optional)</label>
          <textarea
            id={`${id}-quote`}
            name="quote"
            rows={3}
            value={draftQuote}
            onChange={(event) => onQuoteChange(event.target.value)}
            placeholder="A sentence worth keeping."
          />
        </div>

        {/* 感想为选填，多行输入允许记录较长的想法 */}
        <div className="log-reading-field">
          <label htmlFor={`${id}-reflection`}>
            Reflection (optional)
          </label>

          <textarea
            id={`${id}-reflection`}
            name="reflection"
            rows={4}
            value={draftReflection}
            onChange={(event) => onReflectionChange(event.target.value)}
            placeholder="What stayed with you?"
          />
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
