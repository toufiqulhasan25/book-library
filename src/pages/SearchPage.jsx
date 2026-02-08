import React, { useState, useEffect } from 'react';
import BookCard from '../components/BookCard';

const SearchPage = () => {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [subject, setSubject] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchInitialBooks();
  }, []);

  const fetchInitialBooks = async () => {
    setLoading(true);
    try {
      const response = await fetch(`https://openlibrary.org/search.json?q=popular&limit=10`);
      const data = await response.json();
      setBooks(data.docs || []);
    } catch (error) {
      console.error("Failed to fetch initial books:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!title && !author && !subject) return;
    setLoading(true);
    
    let url = `https://openlibrary.org/search.json?limit=10`;
    if (title) url += `&title=${encodeURIComponent(title)}`;
    if (author) url += `&author=${encodeURIComponent(author)}`;
    if (subject) url += `&subject=${encodeURIComponent(subject)}`;

    try {
      const response = await fetch(url);
      const data = await response.json();
      setBooks(data.docs || []);
    } catch (error) {
      console.error("Search failed:", error);
    } finally {
      setLoading(false);
    }
  };

  const clearSearch = () => {
    setTitle('');
    setAuthor('');
    setSubject('');
    fetchInitialBooks();
  };

  return (
    <div className="search-page-container">
      <h1 className="main-title">Book Library Manager</h1>
      
      <div className="search-section">
        <input 
          className="search-input"
          placeholder="Search by Title" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
        />
        <input 
          className="search-input"
          placeholder="Search by Author" 
          value={author} 
          onChange={(e) => setAuthor(e.target.value)} 
        />
        
        <select className="search-select" value={subject} onChange={(e) => setSubject(e.target.value)}>
          <option value="">Select Subject</option>
          <option value="fiction">Fiction</option>
          <option value="science">Science</option>
          <option value="history">History</option>
          <option value="biography">Biography</option>
          <option value="fantasy">Fantasy</option>
          <option value="mystery">Mystery</option>
        </select>

        <button className="btn-search" onClick={handleSearch}>Search</button>
        <button className="btn-clear" onClick={clearSearch}>Clear</button>
      </div>

      <hr className="section-divider" />
      
      <h3 className="result-title">
        {title || author || subject ? "Search Results" : "Popular Books"}
      </h3>

      {loading ? (
        <p className="loading-text">Loading books...</p>
      ) : (
        <div className="book-grid">
          {books.length > 0 ? (
            books.map((book) => (
              <BookCard key={book.key} book={book} />
            ))
          ) : (
            <p style={{ textAlign: 'center', width: '100%', gridColumn: '1/-1' }}>
              No books found. Please try a different search.
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchPage;