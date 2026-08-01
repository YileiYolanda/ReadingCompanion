import { useParams } from "react-router-dom";

import books from "../../data/books";

import BookHero from "../../components/BookHero/BookHero";

function BookDetail() {

    const { id } = useParams();

    const book = books.find((book) => {
        return book.id === Number(id);
    });

    if (!book) {
        return <h1>Book not found</h1>;
    }

    return (
        <main>

            <BookHero
                book={book}
            />

        </main>
    );
}

export default BookDetail;