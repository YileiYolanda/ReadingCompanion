import initialSessions from "../data/readingSessions";

const STORAGE_KEY = "reading-companion-sessions";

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

export function saveReadingSession(bookId, pageReached) {
  const sessions = loadReadingSessions();

  const newSession = {
    id: crypto.randomUUID(),
    bookId,
    createdAt: new Date().toISOString(),
    pageReached,
    reflection: "",
    quotes: [],
  };

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([...sessions, newSession])
  );

  return newSession;
}