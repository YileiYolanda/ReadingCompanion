import BookCover from "../BookCover/BookCover";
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
      <BookCover book={book} className="book-card-cover" />

      <h3>{book.title}</h3>

      <p>{book.author}</p>

      <span className="book-card-status">
        {statusLabels[book.status]}
      </span>
    </Link>
  );
}

export default BookCard;