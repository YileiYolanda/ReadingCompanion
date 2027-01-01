// 使用本地日期分组，避免 UTC 日期与用户看到的日期不一致。
function dayKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export function getReadingStatistics(sessions, now = new Date(), periodDays = 7) {
  // 只接受界面支持的时间范围。
  const count = periodDays === 30 ? 30 : 7;
  const days = Array.from({ length: count }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() - count + 1 + index);
    return { key: dayKey(date), date, sessions: 0, minutes: 0, pages: 0 };
  });
  const byDay = new Map(days.map((day) => [day.key, day]));
  const highPages = new Map();
  // 先处理全部历史，才能用窗口之前的最高页码作为基准。
  const ordered = sessions.filter((session) => session && Number.isFinite(Date.parse(session.createdAt)))
    .sort((a, b) => Date.parse(a.createdAt) - Date.parse(b.createdAt));
  for (const session of ordered) {
    if (!Number.isSafeInteger(session.pageReached) || session.pageReached < 0) continue;
    const previous = highPages.get(session.bookId) ?? 0;
    const advance = Math.max(0, session.pageReached - previous);
    highPages.set(session.bookId, Math.max(previous, session.pageReached));
    const day = byDay.get(dayKey(new Date(session.createdAt)));
    if (!day || Date.parse(session.createdAt) > now.getTime()) continue;
    day.sessions++;
    day.pages += advance;
    if (Number.isSafeInteger(session.durationMinutes) && session.durationMinutes > 0) {
      day.minutes += session.durationMinutes;
    }
  }
  return { days, totals: days.reduce((sum, day) => ({
    sessions: sum.sessions + day.sessions,
    minutes: sum.minutes + day.minutes,
    pages: sum.pages + day.pages,
  }), { sessions: 0, minutes: 0, pages: 0 }) };
}
