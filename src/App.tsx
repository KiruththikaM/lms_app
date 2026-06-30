import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home/Home';
import CourseCatalog from './pages/CourseCatalog/CourseCatalog';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<CourseCatalog />} />
      </Routes>
    </Router>
  );
}

export default App;
