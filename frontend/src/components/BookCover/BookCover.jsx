import "./BookCover.css";

// 三处共用封面：未设置图片时，显示书名占位，避免破图。
function BookCover({ book, className }) {
  return book.cover ? (
    <img className={className} src={book.cover} alt={book.title} />
  ) : (
    <div className={`${className} book-cover-placeholder`} role="img" aria-label={`Cover placeholder for ${book.title}`}>
      <span>{book.title}</span>
    </div>
  );
}
export default BookCover;
