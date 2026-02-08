import { useState } from "react";
import BookCard from "../components/BookCard";

export default function Books() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [books, setBooks] = useState([]);

  const searchBooks = async () => {
    let url = "https://openlibrary.org/search.json?limit=10";
    if (title) url += `&title=${title}`;
    if (author) url += `&author=${author}`;

    const res = await fetch(url);
    const data = await res.json();
    setBooks(data.docs);
  };

  return (
    <div>
      <h2>Book Search</h2>

      <input
        placeholder="Search by title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Search by author"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />

      <button onClick={searchBooks}>Search</button>

      <hr />

      {books.map((book) => (
        <BookCard key={book.key} book={book} />
      ))}
    </div>
  );
}
