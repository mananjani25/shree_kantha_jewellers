'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface ScrollAnimationContextType {
  scrollY: number;
  isScrolled: boolean;
  circleInHeader: boolean;
}

const ScrollAnimationContext = createContext<ScrollAnimationContextType>({
  scrollY: 0,
  isScrolled: false,
  circleInHeader: false,
});

export const useScrollAnimation = () => useContext(ScrollAnimationContext);

export function ScrollAnimationProvider({ children }: { children: ReactNode }) {
  const [scrollY, setScrollY] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [circleInHeader, setCircleInHeader] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      setScrollY(currentScrollY);
      
      // Trigger when scrolled up a little bit (100px threshold)
      setIsScrolled(currentScrollY > 50);
      setCircleInHeader(currentScrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial call

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <ScrollAnimationContext.Provider value={{ scrollY, isScrolled, circleInHeader }}>
      {children}
    </ScrollAnimationContext.Provider>
  );
}

