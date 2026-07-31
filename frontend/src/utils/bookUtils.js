export function calculateProgress(book) {
  if (book.totalPages <= 0) {
    return 0;
  }

  return Math.round(
    (book.currentPage / book.totalPages) * 100
  );
}