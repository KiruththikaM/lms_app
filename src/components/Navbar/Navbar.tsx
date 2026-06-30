import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

interface NavbarProps {
  onLoginClick?: () => void;
  onSignupClick?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onLoginClick, onSignupClick }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <Link to="/" className="logo">
          Learnify<span className="text-gradient">.</span>
        </Link>
        <ul className="nav-links">
          <li><Link to="/courses">Courses</Link></li>
        </ul>
        <div className="nav-actions">
          {onLoginClick && <button className="btn btn-text" onClick={onLoginClick}>Log in</button>}
          {onSignupClick && <button className="btn btn-primary" onClick={onSignupClick}>Sign up</button>}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
