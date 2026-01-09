'use client';

import { useState, useEffect } from 'react';
import { useScrollAnimation } from '@/contexts/ScrollAnimationContext';
import { useMenu } from '@/contexts/MenuContext';

export default function Header() {
  const { isMenuOpen, setIsMenuOpen } = useMenu();
  const { circleInHeader, scrollY } = useScrollAnimation();
  const [windowWidth, setWindowWidth] = useState(1920);

  // Track window width for responsive header height
  useEffect(() => {
    const updateDimensions = () => {
      setWindowWidth(window.innerWidth);
    };
    
    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const navLinks = [
    { name: 'HOME', href: '/' },
    { name: 'ABOUT', href: '#about' },
    { name: 'COLLECTIONS', href: '#collections', featured: true },
    { name: 'CUSTOM-MADE JEWELLERY', href: '#custom-made' },
    { name: 'CONTACTS', href: '#contact' },
  ];

  const getResponsiveHeaderHeight = () => {
    if (!circleInHeader) return 80;
    
    // Match the semicircle sizes from HeroSection: 140, 160, 190, 240, 280
    // Header height is approximately 40% of semicircle size
    if (windowWidth <= 480) {
      return 56; // Small mobile: 140px * 0.4 = 56px
    } else if (windowWidth <= 640) {
      return 64; // Mobile: 160px * 0.4 = 64px
    } else if (windowWidth <= 768) {
      return 76; // Tablet: 190px * 0.4 = 76px
    } else if (windowWidth <= 1024) {
      return 96; // Small desktop: 240px * 0.4 = 96px
    }
    return 112; // Desktop: 280px * 0.4 = 112px
  };
  
  const getResponsiveLogoSize = () => {
    // Hide logo on mobile (<= 768px)
    if (windowWidth <= 768) {
      return 0; // Will be hidden
    } else if (windowWidth <= 1024) {
      // Tablet: smaller logo to prevent overflow
      return 120;
    }
    // Desktop: 150px for testing
    return 150;
  };
  
  const headerHeight = getResponsiveHeaderHeight();
  const logoSize = getResponsiveLogoSize();
  
  const headerStyle: React.CSSProperties = {
    height: `${headerHeight}px`,
    minHeight: `${headerHeight}px`,
  };
  
  if (scrollY > 0) {
    headerStyle.backgroundColor = 'var(--color-bg-light)';
    headerStyle.boxShadow = '0 1px 3px 0 rgba(0, 0, 0, 0.1)';
  }

  return (
    <header 
      className="sticky top-0 z-50 relative"
      style={{
        ...headerStyle,
        overflowY: 'hidden', // Prevent vertical overflow (logo)
        overflowX: 'visible', // Allow horizontal overflow for semicircle animation
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 h-full">
        <div className="relative flex items-center justify-between h-full w-full">
          {/* Left - Logo Icon */}
          {logoSize > 0 ? (
            <div className="flex items-center h-full overflow-hidden flex-shrink-0">
              <a href="/" className="flex items-center justify-center outline-none border-none h-full">
                <img
                  src="/logo.svg"
                  alt="Shree Kantha Jewellers"
                  className="border-0 outline-none object-contain"
                  style={{ 
                    width: `${logoSize}px`, 
                    height: `${logoSize}px`
                  }}
                />
              </a>
            </div>
          ) : (
            <div className="flex-shrink-0"></div>
          )}

          {/* Right - Hamburger Menu Button */}
          <div className="flex items-center ml-auto">
            <button
              className="header-menu-button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Menu"
            >
              <div className="header-menu-icon">
                <span className="header-menu-line"></span>
                <span className="header-menu-text">MENU</span>
                <span className="header-menu-line"></span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Full Screen Menu Overlay */}
      {isMenuOpen && (
        <div className="menu-overlay">
          {/* Close Button */}
          <button
            className="menu-close-button"
            onClick={() => setIsMenuOpen(false)}
            aria-label="Close menu"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M18 6L6 18M6 6L18 18"
                stroke="#7E261E"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {/* Menu Items */}
          <nav className="menu-nav">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`menu-link ${link.featured ? 'menu-link-featured' : ''}`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.featured && (
                  <span className="menu-star">★</span>
                )}
                {link.name}
              </a>
            ))}
          </nav>

        </div>
      )}
    </header>
  );
}

