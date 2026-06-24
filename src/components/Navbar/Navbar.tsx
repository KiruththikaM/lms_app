import React, { useState, useEffect } from 'react';
import './Navbar.css';

interface NavbarProps {
  onLoginClick: () => void;
  onSignupClick: () => void;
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
        <a href="/" className="logo">
          Learnify<span className="text-gradient">.</span>
        </a>
        <ul className="nav-links">
          <li><a href="#home"></a></li>
        </ul>
        <div className="nav-actions">
          <button className="btn btn-text" onClick={onLoginClick}>Log in</button>
          <button className="btn btn-primary" onClick={onSignupClick}>Sign up</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
