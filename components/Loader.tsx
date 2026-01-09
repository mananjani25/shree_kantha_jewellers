'use client';

import { useState, useEffect, useLayoutEffect } from 'react';

export default function Loader({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  // Initialize with actual window dimensions if available, otherwise use safe defaults
  const [windowWidth, setWindowWidth] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth;
    }
    return 1920;
  });
  const [windowHeight, setWindowHeight] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.innerHeight;
    }
    return 1080;
  });

  useEffect(() => {
    // Show loader for 2.5 seconds
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500); // 2.5 seconds

    return () => clearTimeout(timer);
  }, []);

  useLayoutEffect(() => {
    // Track window width and height for responsive loader
    // useLayoutEffect runs synchronously before browser paint to prevent layout shift
    const updateDimensions = () => {
      if (typeof window !== 'undefined') {
        setWindowWidth(window.innerWidth);
        setWindowHeight(window.innerHeight);
      }
    };
    
    updateDimensions();
    if (typeof window !== 'undefined') {
      window.addEventListener('resize', updateDimensions);
      return () => window.removeEventListener('resize', updateDimensions);
    }
  }, []);

  const getResponsiveCircleSize = () => {
    // Ensure circle doesn't exceed viewport width (with padding)
    const viewportWidth = windowWidth;
    const viewportHeight = windowHeight;
    const padding = 32; // 16px padding on each side
    const maxSize = Math.min(viewportWidth - padding, viewportHeight - padding);
    
    let baseSize;
    if (windowWidth <= 480) {
      baseSize = 100; // Small mobile circle size - much smaller for mobile
    } else if (windowWidth <= 640) {
      baseSize = 120; // Mobile circle size - smaller for mobile
    } else if (windowWidth <= 768) {
      baseSize = 180; // Tablet circle size
    } else if (windowWidth <= 1024) {
      baseSize = 280; // Small desktop circle size
    } else {
      baseSize = 400; // Desktop circle size
    }
    
    // Ensure it doesn't exceed viewport and is always square (circular)
    return Math.min(baseSize, maxSize);
  };

  const getResponsiveLogoSize = () => {
    const circleSize = getResponsiveCircleSize();
    // Logo should be smaller on mobile for better fit
    if (windowWidth <= 480) {
      return Math.round(circleSize * 0.65); // Small mobile: ~65px - much smaller
    } else if (windowWidth <= 640) {
      return Math.round(circleSize * 0.7); // Mobile: ~84px - smaller
    } else if (windowWidth <= 768) {
      return Math.round(circleSize * 0.75); // Tablet: ~135px
    } else if (windowWidth <= 1024) {
      return Math.round(circleSize * 0.8); // Small desktop: ~224px
    }
    return Math.round(circleSize * 0.85); // Desktop: ~340px
  };

  const circleSize = getResponsiveCircleSize();
  const logoSize = getResponsiveLogoSize();

  return (
    <>
      {/* Main Content */}
      <div className={isLoading ? 'opacity-0' : 'opacity-100 transition-opacity duration-500'}>
        {children}
      </div>

      {/* Loader Overlay - Shows on initial page load */}
      {isLoading && (
        <div 
          className="fixed inset-0 z-[9999] bg-brand-bg-light transition-opacity duration-700 ease-in-out overflow-hidden"
        >
          {/* Circle with text - Exact same structure and classes as hero section */}
          <div className="relative z-10 h-full w-full flex items-center justify-center p-4">
            <div className="hero-circle-container w-full h-full flex items-center justify-center">
              {/* Concentric pulsating circles */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div 
                  className="pulsating-circle pulsating-circle-1"
                  style={{
                    width: `${circleSize}px`,
                    height: `${circleSize}px`,
                  }}
                ></div>
                <div 
                  className="pulsating-circle pulsating-circle-2"
                  style={{
                    width: `${circleSize}px`,
                    height: `${circleSize}px`,
                  }}
                ></div>
                <div 
                  className="pulsating-circle pulsating-circle-3"
                  style={{
                    width: `${circleSize}px`,
                    height: `${circleSize}px`,
                  }}
                ></div>
                <div 
                  className="pulsating-circle pulsating-circle-4"
                  style={{
                    width: `${circleSize}px`,
                    height: `${circleSize}px`,
                  }}
                ></div>
              </div>
              <div 
                className="hero-circle relative z-10"
                style={{
                  width: `${circleSize}px`,
                  height: `${circleSize}px`,
                  minWidth: `${circleSize}px`,
                  minHeight: `${circleSize}px`,
                  maxWidth: `${circleSize}px`,
                  maxHeight: `${circleSize}px`,
                  aspectRatio: '1 / 1',
                }}
              >
                {/* <h1 className="hero-circle-title font-primary text-brand-primary">
                  Shree Kantha
                </h1>
                <p className="hero-circle-subtitle font-secondary text-brand-primary uppercase tracking-wider">
                  Jewellers
                </p> */}
                <img
                  src="/logo.svg"
                  alt="Shree Kantha Jewellers"
                  className="border-0 outline-none object-contain loader-logo-pulse"
                  style={{ 
                    width: `${logoSize}px`, 
                    height: `${logoSize}px`,
                    maxWidth: `${logoSize}px`,
                    maxHeight: `${logoSize}px`
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

