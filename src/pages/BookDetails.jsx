import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const BookDetails = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [authors, setAuthors] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBookData = async () => {
      setLoading(true);
      try {
        // ১. মেইন বুক ডিটেইলস ফেচ করা
        const bookRes = await fetch(`https://openlibrary.org/works/${id}.json`);
        const bookData = await bookRes.json();

        // ২. এডিশন থেকে পাবলিশার এবং পেজ সংখ্যা বের করা
        const editionsRes = await fetch(`https://openlibrary.org/works/${id}/editions.json?limit=1`);
        const editionsData = await editionsRes.json();
        const edition = editionsData.entries?.[0] || {};

        // ৩. লেখকের নাম ফেচ করা (যেহেতু Works API তে শুধু ID থাকে)
        if (bookData.authors) {
          const authorPromises = bookData.authors.map(async (a) => {
            const authorKey = a.author?.key || a.key;
            const res = await fetch(`https://openlibrary.org${authorKey}.json`);
            return res.json();
          });
          const authorDetails = await Promise.all(authorPromises);
          setAuthors(authorDetails.map(auth => auth.name));
        }

        setBook({
          ...bookData,
          publishers: edition.publishers || [],
          number_of_pages: bookData.number_of_pages || edition.number_of_pages,
          publish_date: bookData.first_publish_date || edition.publish_date
        });
      } catch (error) {
        console.error("Error fetching book details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBookData();
  }, [id]);

  if (loading) return <h2 className="loading-text">Loading Details...</h2>;
  if (!book) return <h2 className="loading-text">Book not found!</h2>;

  return (
    <div className="details-page-wrapper">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back to Results
      </button>

      <div className="details-card">
        <div className="cover-section">
          <img
            className="large-cover"
            src={book.covers ? `https://covers.openlibrary.org/b/id/${book.covers[0]}-L.jpg` : 'https://via.placeholder.com/300x450?text=No+Cover'}
            alt={book.title}
          />
        </div>

        <div className="info-section">
          <h1 className="book-main-title">{book.title}</h1>

          <p className="detail-item">
            <strong>Author(s):</strong> 
            <span>{authors.length > 0 ? authors.join(', ') : 'Loading authors...'}</span>
          </p>

          <p className="detail-item">
            <strong>First Published:</strong> {book.publish_date || 'N/A'}
          </p>

          <p className="detail-item">
            <strong>Pages:</strong> {book.number_of_pages || 'N/A'}
          </p>

          <p className="detail-item">
            <strong>Publisher:</strong> {book.publishers.length > 0 ? book.publishers.join(', ') : 'N/A'}
          </p>

          <p className="detail-item"><strong>Subjects:</strong></p>
          <div className="subjects-container">
            {book.subjects ? book.subjects.slice(0, 10).map((s, index) => (
              <span key={index} className="subject-tag">{s}</span>
            )) : 'No subjects listed'}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;