import React, { useState } from 'react';
import BookCard from '../components/BookCard';

const SubjectPage = () => {
  const subjects = ['fiction', 'science', 'history', 'biography', 'fantasy', 'mystery'];
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeSubject, setActiveSubject] = useState('');

  const fetchBySubject = async (sub) => {
    setLoading(true);
    setActiveSubject(sub);
    try {
      const response = await fetch(`https://openlibrary.org/subjects/${sub}.json?limit=12`);
      const data = await response.json();
      setBooks(data.works || []);
    } catch (error) {
      console.error("Error fetching subject books:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="subject-page-container">
      <h1 className="main-title">Browse by Subject</h1>
      
      <div className="subject-btn-container">
        {subjects.map((sub) => (
          <button 
            key={sub} 
            onClick={() => fetchBySubject(sub)}
            className={`subject-btn ${activeSubject === sub ? 'active' : ''}`}
          >
            {sub}
          </button>
        ))}
      </div>

      <hr className="section-divider" />
      
      {activeSubject && !loading && (
        <h3 className="subject-title">
          Showing books for: <span>{activeSubject}</span>
        </h3>
      )}

      {loading ? (
        <p className="loading-text">Fetching books for you...</p>
      ) : (
        <div className="book-grid">
          {books.length > 0 ? (
            books.map((book) => (
              <BookCard key={book.key} book={book} />
            ))
          ) : (
            activeSubject && <p style={{textAlign: 'center', gridColumn: '1/-1'}}>No books found for this subject.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default SubjectPage;