function BookCard(props) {
  return (
    <div className="book-card">
      <div className="cover"></div>

      <h3>{props.title}</h3>

      <p>{props.author}</p>

      <div className="progress">
        Progress: {props.progress}%
      </div>
    </div>
  );
}

export default BookCard;