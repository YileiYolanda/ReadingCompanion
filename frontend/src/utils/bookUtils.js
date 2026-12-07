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

export function formatLastReadAt(createdAt){
  if (!createdAt) {
    return "Not started";
  }

  const now = new Date();
  const readDate = new Date(createdAt);

  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const readingDay = new Date(readDate.getFullYear(), readDate.getMonth(), readDate.getDate());

  const diffDays = Math.floor((today - readingDay) / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    return "Today";
  }

  if (diffDays === 1) {
    return "Yesterday";
  }

  if (diffDays > 1 && diffDays < 7) {
    return `${diffDays} days ago`;
  }

  return readDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function getLastReflection(bookId, readingSessions){
  const reflectionSessions = readingSessions.filter((session) => {
    return session.reflection?.trim();
  }); //排除没有写感想的记录

  return getLatestReadingSession(bookId, reflectionSessions); //获取最新记录
}