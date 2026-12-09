import "./BookCard.css";
import { Link } from "react-router-dom";

function BookCard({ book }) {
  return (
    <Link
      to={`/book/${book.id}`}
      className="book-card"
    >
      {/* 书籍封面 */}
      <img
        className="book-card-cover"
        src={book.cover}
        alt={book.title}
      />

      {/* 书名 */}
      <h3>{book.title}</h3>

      {/* 作者 */}
      <p>{book.author}</p>

    </Link>
  );
}

export default BookCard;