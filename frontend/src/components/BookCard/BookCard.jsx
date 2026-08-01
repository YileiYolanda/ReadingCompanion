import "./BookCard.css";
import { Link } from "react-router-dom";

function BookCard({ book }) {
  return (
    <Link
        to={`/book/${book.id}`}
        className="book-card"
    >

      <div className="book-cover">
        📕
      </div>

      <h3>{book.title}</h3>

      <p>{book.author}</p>

    </Link>
  );
}

export default BookCard;