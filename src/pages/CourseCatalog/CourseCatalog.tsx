import React, { useState } from 'react';
import './CourseCatalog.css';
import CourseCard from '../../components/Card/CourseCard';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';

const MOCK_COURSES = [
  {
    id: 1,
    title: 'Complete Web Development Bootcamp',
    instructor: 'Dr. Angela Yu',
    duration: '65 hours',
    category: 'Development',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 2,
    title: 'UI/UX Design Masterclass',
    instructor: 'Gary Simon',
    duration: '22 hours',
    category: 'Design',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 3,
    title: 'Advanced React and Next.js',
    instructor: 'Stephen Grider',
    duration: '35 hours',
    category: 'Development',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 4,
    title: 'Digital Marketing Fundamentals',
    instructor: 'Sarah Jenkins',
    duration: '15 hours',
    category: 'Marketing',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 5,
    title: 'Machine Learning A-Z',
    instructor: 'Kirill Eremenko',
    duration: '44 hours',
    category: 'Data Science',
    image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 6,
    title: 'Photography for Beginners',
    instructor: 'Chris Bray',
    duration: '8 hours',
    category: 'Photography',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=600'
  }
];

const CATEGORIES = ['All', 'Development', 'Design', 'Marketing', 'Data Science', 'Photography'];

const CourseCatalog: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredCourses = MOCK_COURSES.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || course.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="course-catalog-page">
      <Navbar />
      
      <main className="catalog-main">
        <div className="catalog-header">
          <div className="header-content">
            <h1>Browse Our Course Catalog</h1>
            <p>Discover thousands of courses from top instructors around the globe.</p>
            
            <div className="search-bar-container">
              <input 
                type="text" 
                className="catalog-search-input" 
                placeholder="Search for courses, skills, or instructors..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button className="search-button">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              </button>
            </div>
          </div>
        </div>

        <div className="catalog-content">
          <aside className="catalog-sidebar">
            <div className="filter-section">
              <h3>Categories</h3>
              <ul className="category-list">
                {CATEGORIES.map(category => (
                  <li 
                    key={category} 
                    className={`category-item ${activeCategory === category ? 'active' : ''}`}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                  </li>
                ))}
              </ul>
            </div>
            
            
            <div className="filter-section">
              <h3>Level</h3>
              <label className="checkbox-label"><input type="checkbox" /> Beginner</label>
              <label className="checkbox-label"><input type="checkbox" /> Intermediate</label>
              <label className="checkbox-label"><input type="checkbox" /> Advanced</label>
            </div>
          </aside>

          <section className="catalog-grid-section">
            <div className="results-header">
              <h2>{activeCategory === 'All' ? 'All Courses' : `${activeCategory} Courses`}</h2>
              <span className="results-count">{filteredCourses.length} results found</span>
            </div>

            {filteredCourses.length > 0 ? (
              <div className="course-grid">
                {filteredCourses.map(course => (
                  <CourseCard 
                    key={course.id}
                    title={course.title}
                    instructor={course.instructor}
                    duration={course.duration}
                    image={course.image}
                  />
                ))}
              </div>
            ) : (
              <div className="no-results">
                <h3>No courses found</h3>
                <p>Try adjusting your search or filters to find what you're looking for.</p>
                <button className="btn-clear" onClick={() => {setSearchTerm(''); setActiveCategory('All');}}>Clear all filters</button>
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CourseCatalog;
