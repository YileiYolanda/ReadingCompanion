import { loadBooks } from "./bookStorage";
import { loadReadingSessions } from "./readingStorage";

// 导出书架和阅读记录，包括感想、摘录及书籍 ID 的关联。
export function exportBackup() {
  const backup = {
    version: 1,
    exportedAt: new Date().toISOString(),
    books: loadBooks(),
    readingSessions: loadReadingSessions(),
  };

  // 浏览器通过临时 URL 下载 JSON 文件，随后释放 URL。
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `reading-companion-backup-${backup.exportedAt.slice(0, 10)}.json`;
  try {
    document.body.appendChild(link);
    link.click();
  } finally {
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}
