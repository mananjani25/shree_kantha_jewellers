'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface LogoAnimationContextType {
  scrollProgress: number;
  logoInHeader: boolean;
  logoPosition: { x: number; y: number };
  isAtTop: boolean;
}

const LogoAnimationContext = createContext<LogoAnimationContextType>({
  scrollProgress: 0,
  logoInHeader: false,
  logoPosition: { x: 0, y: 0 },
  isAtTop: true,
});

export const useLogoAnimation = () => useContext(LogoAnimationContext);

export function LogoAnimationProvider({ children }: { children: ReactNode }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [logoInHeader, setLogoInHeader] = useState(false);
  const [logoPosition, setLogoPosition] = useState({ x: 0, y: 0 });
  const [isAtTop, setIsAtTop] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const headerHeight = 80; // Approximate header height
      
      // Check if at top (within 10px threshold)
      const atTop = scrollY < 10;
      setIsAtTop(atTop);
      
      // Calculate scroll progress (0 to 1)
      // Transition happens over ~400px of scroll for smooth animation
      const transitionDistance = 400;
      const progress = Math.min(scrollY / transitionDistance, 1);
      
      setScrollProgress(progress);

      // Calculate logo position
      if (progress < 1) {
        // Logo is transitioning
        const startY = windowHeight / 2; // Center of viewport
        const endY = headerHeight / 2; // Center of header
        const currentY = startY - (startY - endY) * progress;
        
        // X position stays centered
        const currentX = window.innerWidth / 2;
        
        setLogoPosition({ x: currentX, y: currentY });
        setLogoInHeader(false);
      } else {
        // Logo has reached header
        setLogoInHeader(true);
        setLogoPosition({ x: window.innerWidth / 2, y: headerHeight / 2 });
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    // Initial calculation
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <LogoAnimationContext.Provider value={{ scrollProgress, logoInHeader, logoPosition, isAtTop }}>
      {children}
    </LogoAnimationContext.Provider>
  );
}

