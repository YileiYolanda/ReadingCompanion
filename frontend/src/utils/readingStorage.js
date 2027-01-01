import initialSessions from "../data/readingSessions";

export const SESSIONS_STORAGE_KEY = "reading-companion-sessions";
const STORAGE_KEY = SESSIONS_STORAGE_KEY;

export function loadReadingSessions() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (saved === null) {
    return initialSessions;
  }

  const sessions = JSON.parse(saved);

  if (!Array.isArray(sessions)) {
    throw new Error("Invalid reading records");
  }

  return sessions;
}

// 保存一条阅读记录。
// reflection 默认是空字符串，因此只记录页码也可以。
export function saveReadingSession(
  bookId,
  pageReached,
  reflection = "",
  quote = "",
  durationMinutes = ""
) {
  // 时长选填，空值表示没有记录；填写时必须为正整数分钟。
  const minutes = durationMinutes === "" ? null : Number(durationMinutes);
  if (minutes !== null && (!Number.isSafeInteger(minutes) || minutes < 1)) {
    throw new Error("Invalid reading duration");
  }
  // 读取已有记录，新增时保留阅读历史
  const sessions = loadReadingSessions();

  const newSession = {
    id: crypto.randomUUID(),
    bookId,
    createdAt: new Date().toISOString(),
    pageReached,
    durationMinutes: minutes,

    // 去掉文字首尾空白；不影响正文内部的换行
    reflection: reflection.trim(),

    // 每次可摘录一句；空白不生成摘录，数组方便以后支持多句。
    quotes: quote.trim() ? [quote.trim()] : [],
  };

  // localStorage 只能存字符串，所以先转换为 JSON
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([...sessions, newSession])
  );

  // 返回新记录，供调用它的组件更新页面
  return newSession;
}
