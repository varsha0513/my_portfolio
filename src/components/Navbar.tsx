import React from 'react';

const setView = (view: 'home' | 'about' | 'work') => {
  // remove any show-* classes
  const root = document.documentElement;
  root.classList.remove('show-about', 'show-work', 'show-contact');
  if (view === 'about') root.classList.add('show-about');
  if (view === 'work') root.classList.add('show-work');
  // expose globally for other components
  (window as any).navigateTo = setView;
};

const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <a
          href="#home"
          className="nav-logo"
          onClick={(e) => {
            e.preventDefault();
            setView('home');
          }}
        >
          My Portfolio
        </a>
        <div className="nav-links">
          <a
            href="#home"
            className="nav-link"
            onClick={(e) => {
              e.preventDefault();
              setView('home');
            }}
          >
            Home
          </a>
          <a
            href="#work"
            className="nav-link"
            onClick={(e) => {
              e.preventDefault();
              setView('work');
            }}
          >
            Work
          </a>
          <a
            href="#about"
            className="nav-link"
            onClick={(e) => {
              e.preventDefault();
              setView('about');
            }}
          >
            About Me
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
