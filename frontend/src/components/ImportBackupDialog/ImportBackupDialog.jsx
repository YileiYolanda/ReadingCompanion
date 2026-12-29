import { useRef, useState } from "react";
import { restoreBackup, validateBackup } from "../../utils/importBackup";
import "../LogReadingDialog/LogReadingDialog.css";

function ImportBackupDialog({ dialogRef, onRestored }) {
  const fileRef = useRef(null);
  const requestRef = useRef(0);
  const [backup, setBackup] = useState(null);
  const [error, setError] = useState("");

  // 选文件只做读取和预览，不修改本地数据。
  async function handleFile(event) {
    const request = ++requestRef.current;
    const file = event.target.files?.[0];
    setBackup(null);
    setError("");
    if (!file) return;
    try {
      const data = validateBackup(JSON.parse(await file.text()));
      if (request === requestRef.current) setBackup(data);
    } catch {
      if (request === requestRef.current) setError("Invalid backup file. Select a Reading Companion JSON backup.");
    }
  }

  function handleRestore(event) {
    event.preventDefault();
    if (!backup) return;
    try {
      restoreBackup(backup);
      onRestored(backup.books);
      dialogRef.current.close();
    } catch (err) {
      setError(err.message || "Could not restore your backup.");
    }
  }

  function reset() {
    ++requestRef.current;
    setBackup(null);
    setError("");
    if (fileRef.current) fileRef.current.value = "";
  }

  return (
    <dialog ref={dialogRef} className="log-reading-dialog" aria-labelledby="import-backup-title" onClose={reset}>
      <form onSubmit={handleRestore}>
        <h2 id="import-backup-title">Import Backup</h2>
        <div className="log-reading-field">
          <label htmlFor="backup-file">Backup JSON file</label>
          <input ref={fileRef} id="backup-file" type="file" accept=".json,application/json" onChange={handleFile} />
        </div>
        {backup && (
          <p role="status">
            {backup.books.length} books and {backup.readingSessions.length} reading records. Restoring replaces your current library and records.
          </p>
        )}
        {error && <p role="alert">{error}</p>}
        <div className="log-reading-actions">
          <button type="button" className="continue-button" onClick={() => dialogRef.current.close()}>Cancel</button>
          <button type="submit" className="continue-button" disabled={!backup}>Replace and Restore</button>
        </div>
      </form>
    </dialog>
  );
}

export default ImportBackupDialog;
