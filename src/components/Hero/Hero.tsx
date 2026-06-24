import React from 'react';
import './Hero.css';

const Hero: React.FC = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="blob blob-1 animate-float"></div>
        <div className="blob blob-2 animate-float" style={{ animationDelay: '1.5s' }}></div>
      </div>
      <div className="container hero-container animate-slide-up">
        <div className="hero-content">
          <span className="badge"> Future of Learning</span>
          <h1 className="hero-title">
            Unlock Your Potential with <span className="text-gradient">Learnify</span>
          </h1>
          <p className="hero-subtitle">
            Master new skills with industry experts. Join thousands of learners achieving their goals with our premium online courses.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary btn-large">Start Learning Now</button>
            <button className="btn btn-outline btn-large">Explore Courses</button>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">200+</span>
              <span className="stat-label">Courses</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <span className="stat-number">50k+</span>
              <span className="stat-label">Students</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <span className="stat-number">4.8/5</span>
              <span className="stat-label">Rating</span>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="glass-card main-card">
            <img src="https://netexam.com/wp-content/uploads/2022/10/LMS-for-Associations-1.jpg" alt="Students learning" className="hero-img" />
            <div className="floating-badge badge-1 animate-float">Best UI/UX Course</div>
            <div className="floating-badge badge-2 animate-float" style={{ animationDelay: '1s' }}>Top Rated</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
