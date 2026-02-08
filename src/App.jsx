import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import SearchPage from './pages/SearchPage';
import BookDetails from './pages/BookDetails';
import SubjectPage from './pages/SubjectPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Homepage browse korle /books e redirect hobe */}
        <Route path="/" element={<Navigate to="/books" />} />
        <Route path="/books" element={<SearchPage />} />
        <Route path="/book/:id" element={<BookDetails />} />
        <Route path="/subjects" element={<SubjectPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;