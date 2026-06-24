import React, { useState } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Hero from '../../components/Hero/Hero';
import Footer from '../../components/Footer/Footer';
import './Home.css';
import CourseCard from '../../components/Card/CourseCard';
import Auth from '../../components/Auth/Auth';

const Home: React.FC = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');

  const openLogin = () => {
    setAuthMode('login');
    setIsAuthOpen(true);
  };

  const openSignup = () => {
    setAuthMode('signup');
    setIsAuthOpen(true);
  };

  const closeAuth = () => {
    setIsAuthOpen(false);
  };

  return (
    <div className="home-page">
      <Navbar onLoginClick={openLogin} onSignupClick={openSignup} />
      <main>
        <Hero />
        <section className="courses-section">
          <h2 className="courses-heading">Featured Courses</h2>
          <div className="courses-grid">
            <CourseCard
              title="React Basics"
              instructor="John Doe"
              duration="8 Hours"
              image="https://miro.medium.com/v2/resize:fit:1400/1*x0d41ns8PTQZz4a3VbMrBg.png"
            />
            <CourseCard
              title="TypeScript Fundamentals"
              instructor="Jane Smith"
              duration="6 Hours"
              image="https://miro.medium.com/v2/resize:fit:1400/1*x0d41ns8PTQZz4a3VbMrBg.png"
            />
            <CourseCard
              title="Node.js in Depth"
              instructor="Alex Johnson"
              duration="10 Hours"
              image="https://miro.medium.com/v2/resize:fit:1400/1*x0d41ns8PTQZz4a3VbMrBg.png"
            />
            <CourseCard
              title="CSS Mastery"
              instructor="Sara Lee"
              duration="5 Hours"
              image="https://miro.medium.com/v2/resize:fit:1400/1*x0d41ns8PTQZz4a3VbMrBg.png"
            />
          </div>
        </section>
      </main>
      <Footer />
      
      {isAuthOpen && (
        <Auth onClose={closeAuth} initialMode={authMode} />
      )}
    </div>
  );
};

export default Home;
