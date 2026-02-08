import { useState } from "react";
import BookCard from "../components/BookCard";

const subjects = ["fiction", "science", "history"];

export default function Subjects() {
  const [books, setBooks] = useState([]);

  const loadSubject = async (subject) => {
    const res = await fetch(
      `https://openlibrary.org/subjects/${subject}.json?limit=10`
    );
    const data = await res.json();
    setBooks(data.works);
  };

  return (
    <div>
      <h2>Subjects</h2>

      {subjects.map((s) => (
        <button key={s} onClick={() => loadSubject(s)}>
          {s}
        </button>
      ))}

      {books.map((book) => (
        <BookCard key={book.key} book={book} />
      ))}
    </div>
  );
}
