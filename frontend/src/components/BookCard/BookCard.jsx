import "./BookCard.css";
import { Link } from "react-router-dom";

function BookCard({ book }) {
  return (
    <Link
      to={`/book/${book.id}`}
      className="book-card"
    >

      {/* 展示书籍封面 */}
      <img
        className="book-cover"
        src={book.cover}
        alt={book.title}
      />

      {/* 展示书名 */}
      <h3>{book.title}</h3>

      {/* 展示作者 */}
      <p>{book.author}</p>

    </Link>
  );
}

export default BookCard;