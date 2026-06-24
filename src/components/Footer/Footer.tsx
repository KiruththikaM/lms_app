import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <a href="/" className="logo">
            Learnify<span className="text-gradient">.</span>
          </a>
          <p className="footer-desc">
            Empowering learners worldwide to achieve their goals through premium online education.
          </p>
        </div>
        <div className="footer-links">
          <div className="link-group">
            <h4>Platform</h4>
            <ul>
              <li><a href="#browse">Browse Courses</a></li>
              <li><a href="#mentors">Our Mentors</a></li>
              <li><a href="#pricing">Pricing</a></li>
            </ul>
          </div>
          <div className="link-group">
            <h4>Resources</h4>
            <ul>
              <li><a href="#blog">Blog</a></li>
              <li><a href="#support">Support Center</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </div>
          <div className="link-group">
            <h4>Company</h4>
            <ul>
              <li><a href="#about">About Us</a></li>
              <li><a href="#careers">Careers</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>&copy; {new Date().getFullYear()} Learnify LMS. All rights reserved.</p>
        <div className="footer-legal">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
