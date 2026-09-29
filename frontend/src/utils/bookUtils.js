export function calculateProgress(book) {
  if (book.totalPages <= 0) {
    return 0;
  }

  return Math.round(
    (book.currentPage / book.totalPages) * 100
  );
}

export function getLatestReadingSession(bookId, readingSessions) {
  const bookSessions = readingSessions.filter((session) => {
    return session.bookId === bookId;
  });

  if (bookSessions.length === 0) {
    return null;
  }

  const sortedSessions = [...bookSessions].sort((a, b) => {
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  return sortedSessions[0];
}