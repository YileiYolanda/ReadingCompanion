import "./BookCard.css";
import { Link } from "react-router-dom";

const statusLabels = {
  reading: "Reading",
  finished: "Finished",
  wishlist: "Want to Read",
};

function BookCard({ book }) {
  return (
    <Link
      to={`/book/${book.id}`}
      className="book-card"
    >
      <img
        className="book-card-cover"
        src={book.cover}
        alt={book.title}
      />

      <h3>{book.title}</h3>

      <p>{book.author}</p>

      <span className="book-card-status">
        {statusLabels[book.status]}
      </span>
    </Link>
  );
}

export default BookCard;