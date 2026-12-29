// 获取最新的阅读记录
export function getLatestReadingSession(bookId, readingSessions) {
  // 根据 bookId 筛选出属于这本书的所有阅读记录
  const bookSessions = readingSessions.filter((session) => {
    return session.bookId === bookId;
  });

  // 如果这本书没有任何阅读记录，则返回 null
  if (bookSessions.length === 0) {
    return null;
  }

  // 按照 createdAt 将阅读记录从新到旧排列
  const sortedSessions = [...bookSessions].sort((a, b) => {
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  // 返回排序后的第一条记录，即最新的阅读记录
  return sortedSessions[0];
}

// 根据当前页码和总页数计算阅读进度
export function calculateReadingProgress(currentPage, totalPages) {
  // 防止总页数为 0 或负数
  if (totalPages <= 0) {
    return 0;
  }
  // 计算百分比并四舍五入取整
   return Math.round((currentPage / totalPages) * 100);
}

// 将阅读记录的时间转换为易读的日期文本
export function formatLastReadAt(createdAt){
  // 如果没有阅读记录，则显示尚未开始阅读
  if (!createdAt) {
    return "Not started";
  }

  const now = new Date();
  const readDate = new Date(createdAt);

  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const readingDay = new Date(readDate.getFullYear(), readDate.getMonth(), readDate.getDate());
  // 计算阅读日期与今天相差的天数
  const diffDays = Math.round((today - readingDay) / (1000 * 60 * 60 * 24));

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

// 获取指定书籍最近一次包含阅读感想的记录
export function getLastReflection(bookId, readingSessions){
  // 筛选出包含有效阅读感想的所有记录
  const reflectionSessions = readingSessions.filter((session) => {
    return session.reflection?.trim();//trim()排除没有写感想的记录
  }); 
  
  //获取最新记录
  return getLatestReadingSession(bookId, reflectionSessions); 
}
// 首页跨书籍查找感想：忽略空白、无效日期以及不在书架中的记录。
// 时间相同时选择数组中后加入的记录，不改变原始数组顺序。
export function getLatestLibraryReflection(books, sessions) {
  const bookIds = new Set(books.map((book) => book.id));
  return sessions.reduce((latest, session) => {
    if (!bookIds.has(session.bookId) ||
        typeof session.reflection !== "string" || !session.reflection.trim()) return latest;
    const time = Date.parse(session.createdAt);
    if (!Number.isFinite(time)) return latest;
    return !latest || time >= Date.parse(latest.createdAt) ? session : latest;
  }, null);
}
