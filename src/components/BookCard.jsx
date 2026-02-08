import React from 'react';
import { useNavigate } from 'react-router-dom';

const BookCard = ({ book }) => {
  const navigate = useNavigate();
  
  // API ভেদে কভার আইডি চেক
  const coverId = book.cover_i || book.cover_id;

  const handleDetailsClick = () => {
    // API key থেকে ID বের করে ডিটেইলস পেজে পাঠানো
    const bookId = book.key.split('/').pop();
    navigate(`/book/${bookId}`);
  };

  return (
    <div className="book-card mb-4">
      <div className="book-card-content">
        <img 
          src={coverId ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg` : 'https://via.placeholder.com/150x200?text=No+Cover'} 
          className="book-card-image"
          alt={book.title} 
        />
        
        <h4 className="book-card-title">{book.title}</h4>
        
        <p className="book-card-info">
          <strong>Author:</strong> {book.author_name?.join(', ') || book.authors?.map(a => a.name).join(', ') || 'Unknown'}
        </p>
        
        <p className="book-card-info">
          <strong>Year:</strong> {book.first_publish_year || 'N/A'}
        </p>
      </div>

      <button className="view-details-btn" onClick={handleDetailsClick}>
        View Details
      </button>
    </div>
  );
};

export default BookCard;