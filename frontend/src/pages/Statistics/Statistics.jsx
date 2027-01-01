import { loadReadingSessions } from "../../utils/readingStorage";
import { useState } from "react";
import { getReadingStatistics } from "../../utils/readingStatistics";
import "./Statistics.css";

function Statistics() {
  // 切换范围时重新计算汇总和每日数据。
  const [period, setPeriod] = useState(7);
  let stats;
  try {
    stats = getReadingStatistics(loadReadingSessions(), new Date(), period);
  } catch {
    return <main><p role="alert">Could not load reading statistics.</p></main>;
  }
  const { days, totals } = stats;
  const maxPages = Math.max(1, ...days.map((day) => day.pages));
  return (
    <main className="statistics">
      <h1>Reading Statistics</h1>
      <div className="statistics-period" role="group" aria-label="Statistics period">
        {[7, 30].map((days) => (
          <button type="button" key={days} aria-pressed={period === days} onClick={() => setPeriod(days)}>
            Last {days} days
          </button>
        ))}
      </div>
      <p>Includes today</p>
      <div className="statistics-totals">
        {[ ["Reading sessions", totals.sessions], ["Minutes logged", totals.minutes], ["Pages advanced", totals.pages] ].map(([label, value]) => (
          <section className="statistics-card" key={label}>
            <h2>{label}</h2><p>{value}</p>
          </section>
        ))}
      </div>
      <section className="statistics-card">
        <h2>Daily progress</h2>
        {/* 条形长度表示新增页数，文字同时提供具体数值。 */}
        <ul className="statistics-days">
          {days.map((day) => (
            <li key={day.key}>
              <span>{day.date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}</span>
              <div className="statistics-track" aria-hidden="true"><div style={{ width: `${day.pages / maxPages * 100}%` }} /></div>
              <span>{day.pages} pages · {day.minutes} min · {day.sessions} sessions</span>
            </li>
          ))}
        </ul>
        <p className="statistics-hint">Pages count increases in each book’s highest recorded page. Minutes include only sessions with a recorded duration.</p>
      </section>
    </main>
  );
}
export default Statistics;
