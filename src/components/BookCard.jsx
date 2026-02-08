import { Link } from "react-router-dom";

export default function BookCard({ book }) {
  return (
    <div style={{ border: "1px solid gray", margin: 10, padding: 10 }}>
      <h4>{book.title}</h4>
      <p>{book.author_name?.join(", ")}</p>

      <Link to={`/book${book.key}`}>
        <button>Details</button>
      </Link>
    </div>
  );
}
