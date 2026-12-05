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
    return new Date(b.createdAt) - new Date(a.createdAt);//按照时间从新到旧排列
  });

  return sortedSessions[0];
}

export function calculateReadingProgress(currentPage, totalPages) {
  if (totalPages <= 0) {
    return 0;
  }
   return Math.round((currentPage / totalPages) * 100);
}