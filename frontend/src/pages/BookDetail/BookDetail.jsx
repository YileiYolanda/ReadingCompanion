import { useParams } from "react-router-dom";
import { useState } from "react";
import ReadingStatusForm from "../../components/ReadingStatusForm/ReadingStatusForm";
import ReadingHistory from "../../components/ReadingHistory/ReadingHistory";

import { loadBooks } from "../../utils/bookStorage";

import BookHero from "../../components/BookHero/BookHero";

function BookDetail() {

    const { id } = useParams();
    // 保存状态后触发重新渲染，从存储读取最新书籍信息。
    const [version, setVersion] = useState(0);

    // 路由参数是字符串，同时兼容示例数字 ID 和新增书籍 ID。
    let books;
    try { books = loadBooks(); } catch {
        return <main><p role="alert">Could not load your library. Please refresh and try again.</p></main>;
    }
    const book = books.find((book) => {
        return String(book.id) === id;
    });

    if (!book) {
        return <h1>Book not found</h1>;
    }

    return (
        <main>

            <BookHero
                key={book.id}
                book={book}
                onReadingSaved={() => setVersion((value) => value + 1)}
            />
            {/* 保存新记录后刷新历史列表。 */}
            <ReadingHistory key={`${book.id}-${version}`} bookId={book.id} />
            <ReadingStatusForm
                key={book.id}
                book={book}
                onSaved={() => setVersion((version) => version + 1)}
            />

        </main>
    );
}

export default BookDetail;
