import React, { useEffect, useRef } from 'react';
import frontPhoto from '../assets/FRONT.jpeg';

const Home: React.FC = () => {
  const touchStartY = useRef<number | null>(null);
  const triggered = useRef(false);

  useEffect(() => {
    // Only trigger Description (about) via scroll/touch when currently on Home
    const isOnHome = () => {
      const root = document.documentElement;
      return !root.classList.contains('show-about') && !root.classList.contains('show-skills') && !root.classList.contains('show-work') && !root.classList.contains('show-contact');
    };

    const triggerDescription = () => {
      if (triggered.current) return;
      const root = document.documentElement;
      root.classList.add('show-about');
      triggered.current = true;
    };

    const onWheel = (e: WheelEvent) => {
      if (!isOnHome()) return;
      // lower threshold for touchpads and gentle scrolls
      if (e.deltaY > 10) {
        e.preventDefault();
        triggerDescription();
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches && e.touches.length > 0) touchStartY.current = e.touches[0].clientY;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!isOnHome()) return;
      if (touchStartY.current == null) return;
      const currentY = e.touches[0].clientY;
      // lower threshold so a normal swipe triggers the transition
      if (touchStartY.current - currentY > 30) {
        e.preventDefault();
        triggerDescription();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (!isOnHome()) return;
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        triggerDescription();
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('keydown', onKeyDown);

    // expose programmatic navigation for Navbar / other components
    (window as any).navigateTo = (view: 'home' | 'about' | 'skills' | 'work' | 'contact') => {
      const root = document.documentElement;
      root.classList.remove('show-about', 'show-skills', 'show-work', 'show-contact');
      if (view === 'about') root.classList.add('show-about');
      if (view === 'skills') root.classList.add('show-skills');
      if (view === 'work') root.classList.add('show-work');
      if (view === 'contact') root.classList.add('show-contact');
      // reset triggered flag when going back to home
      if (view === 'home') triggered.current = false;
    };

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <main className="home" id="home" role="main" aria-label="Home">
      <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'clamp(1rem, 4vw, 2rem)' }}>
        <h1 style={{ fontSize: 'clamp(3rem, 8vw, 8rem)', margin: 0, lineHeight: 1 }}>Hi, I am Varsha</h1>
        
        {/* Profile Photo Section */}
        <div className="profile-photo-container">
          <img 
            src={frontPhoto} 
            alt="Varsha's profile photo" 
            className="profile-photo"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        </div>
      </div>

      {/* Visible fallback: clicking this reveals the Description page. Useful for testing. */}
      <button
        className="scroll-hint"
        aria-label="See description"
        onClick={() => {
          const nav = (window as any).navigateTo as ((v: string) => void) | undefined;
          if (nav) nav('about');
          else document.documentElement.classList.add('show-about');
        }}
      >
        ↓
      </button>
      
      {/* Contact / quick links shown only on Home */}
      <div className="home-links" aria-hidden={false}>
        <a href="/resume.pdf" className="home-link" target="_blank" rel="noopener noreferrer">Resume</a>
        <a href="mailto:varshahirthic123@gmail.com" className="home-link">Email</a>
        <a href="https://github.com/varsha0513" className="home-link" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="https://www.linkedin.com/in/varsha-nadarajan/" className="home-link" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </div>
    </main>
  );
};

export default Home;
