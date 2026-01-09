'use client';

import { useState, useEffect } from 'react';
import { useScrollAnimation } from '@/contexts/ScrollAnimationContext';
import { useMenu } from '@/contexts/MenuContext';

const heroSlides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1920&h=1080&fit=crop',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=1920&h=1080&fit=crop',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1920&h=1080&fit=crop',
  },
];

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [windowHeight, setWindowHeight] = useState(1000);
  const [windowWidth, setWindowWidth] = useState(1920);
  const { scrollY, circleInHeader } = useScrollAnimation();
  const { isMenuOpen } = useMenu();

  useEffect(() => {
    // Set window height and width on mount and resize
    const updateDimensions = () => {
      setWindowHeight(window.innerHeight);
      setWindowWidth(window.innerWidth);
    };
    
    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index: number) => {
    if (index !== currentSlide) {
      setCurrentSlide(index);
    }
  };

  // Calculate circle position based on scroll
  const headerHeight = 80; // Header height
  const transitionDistance = 150; // Smooth transition over 150px
  const scrollProgress = Math.min(scrollY / transitionDistance, 1);
  
  // Circle starts at center (50vh), moves to top when scrolling
  const startTop = windowHeight / 2; // Center of viewport
  const endTop = 0; // Top of viewport
  const currentTop = startTop - (startTop - endTop) * scrollProgress;
  
  const finalTop = circleInHeader 
    ? '0px' 
    : scrollY === 0 
      ? '50vh' 
      : `${currentTop}px`;
  

  const getResponsiveCircleSize = () => {
    // Ensure circle doesn't exceed viewport (with padding)
    const padding = 32; // 16px padding on each side
    const maxSize = Math.min(windowWidth - padding, windowHeight - padding);
    
    let baseSize;
    if (circleInHeader) {
      // Semicircle in header - smaller sizes
      if (windowWidth <= 480) {
        baseSize = 140; // Small mobile semicircle size
      } else if (windowWidth <= 640) {
        baseSize = 160; // Mobile semicircle size
      } else if (windowWidth <= 768) {
        baseSize = 190; // Tablet semicircle size
      } else if (windowWidth <= 1024) {
        baseSize = 240; // Small desktop semicircle size
      } else {
        baseSize = 280; // Desktop semicircle size
      }
    } else {
      // Full circle in hero - larger sizes
      if (windowWidth <= 480) {
        baseSize = 180; // Small mobile circle size
      } else if (windowWidth <= 640) {
        baseSize = 220; // Mobile circle size
      } else if (windowWidth <= 768) {
        baseSize = 280; // Tablet circle size
      } else if (windowWidth <= 1024) {
        baseSize = 340; // Small desktop circle size
      } else {
        baseSize = 400; // Desktop circle size
      }
    }
    
    // Ensure it doesn't exceed viewport
    return Math.min(baseSize, maxSize);
  };
  
  const circleSize = getResponsiveCircleSize();
  

  const getPaddingTop = () => {
    if (!circleInHeader) {
      // Responsive padding for hero circle
      if (windowWidth <= 480) {
        return '1rem';
      } else if (windowWidth <= 640) {
        return '1.25rem';
      } else if (windowWidth <= 768) {
        return '1.5rem';
      } else if (windowWidth <= 1024) {
        return '2.5rem';
      }
      return '4rem';
    }
    // Ratio: 190px / 280px = 0.6785
    return `${Math.round(circleSize * 0.6785)}px`;
  };
  
  // Responsive font sizes for hero circle
  const getTitleFontSize = () => {
    if (circleInHeader) {
      // Semicircle title sizes
      if (windowWidth <= 480) {
        return '1rem';
      } else if (windowWidth <= 640) {
        return '1.25rem';
      } else if (windowWidth <= 768) {
        return '1.5rem';
      }
      return '1.75rem';
    } else {
      // Hero circle title sizes
      if (windowWidth <= 480) {
        return '1.5rem';
      } else if (windowWidth <= 640) {
        return '1.75rem';
      } else if (windowWidth <= 768) {
        return '2.25rem';
      } else if (windowWidth <= 1024) {
        return '3rem';
      }
      return '4rem';
    }
  };
  
  const getSubtitleFontSize = () => {
    if (circleInHeader) {
      // Semicircle subtitle sizes
      if (windowWidth <= 480) {
        return '0.45rem';
      } else if (windowWidth <= 640) {
        return '0.5rem';
      } else if (windowWidth <= 768) {
        return '0.6rem';
      }
      return '0.65rem';
    } else {
      // Hero circle subtitle sizes
      if (windowWidth <= 480) {
        return '0.65rem';
      } else if (windowWidth <= 640) {
        return '0.7rem';
      } else if (windowWidth <= 768) {
        return '0.8rem';
      } else if (windowWidth <= 1024) {
        return '0.85rem';
      }
      return '0.9rem';
    }
  };
  
  const translateY = circleInHeader ? '-60%' : '-50%';

  return (
    <section className="relative h-screen overflow-hidden -mt-[80px] pt-[80px]">
      <div className="absolute inset-0">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100 z-0' : 'opacity-0 z-[-1] pointer-events-none'
            }`}
            style={{
              backgroundImage: `url(${slide.image})`,
            }}
          />
        ))}
      </div>

      <div 
        className="fixed pointer-events-none"
        style={{
          top: finalTop,
          left: '50%',
          transform: `translate(-50%, ${translateY})`,
          transition: scrollY < 10 ? 'none' : 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          zIndex: isMenuOpen ? 1 : 100,
        }}
      >
        <div 
          className="hero-circle"
          style={{
            width: `${circleSize}px`,
            height: `${circleSize}px`,
            minWidth: '0',
            minHeight: '0',
            maxWidth: `${circleSize}px`,
            maxHeight: `${circleSize}px`,
            transition: scrollY < 10 ? 'none' : 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
            justifyContent: circleInHeader ? 'flex-start' : 'center',
            alignItems: 'center',
            paddingTop: getPaddingTop(),
            paddingBottom: circleInHeader 
              ? (windowWidth <= 480 ? '0.75rem' : windowWidth <= 640 ? '1rem' : windowWidth <= 768 ? '1.25rem' : '1.5rem')
              : (windowWidth <= 480 ? '1rem' : windowWidth <= 640 ? '1.25rem' : windowWidth <= 768 ? '1.5rem' : windowWidth <= 1024 ? '2.5rem' : '4rem'),
            paddingLeft: windowWidth <= 480 ? '0.75rem' : windowWidth <= 640 ? '1rem' : windowWidth <= 768 ? '1.5rem' : windowWidth <= 1024 ? '1.75rem' : '2rem',
            paddingRight: windowWidth <= 480 ? '0.75rem' : windowWidth <= 640 ? '1rem' : windowWidth <= 768 ? '1.5rem' : windowWidth <= 1024 ? '1.75rem' : '2rem',
          }}
        >
          <h1 
            className="hero-circle-title font-primary text-brand-primary"
            style={{
              fontSize: getTitleFontSize(),
              transition: scrollY < 10 ? 'none' : 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
              marginBottom: circleInHeader 
                ? (windowWidth <= 480 ? '0.2rem' : windowWidth <= 640 ? '0.25rem' : windowWidth <= 768 ? '0.3rem' : '0.4rem')
                : (windowWidth <= 480 ? '0.4rem' : windowWidth <= 640 ? '0.5rem' : windowWidth <= 768 ? '0.6rem' : windowWidth <= 1024 ? '0.7rem' : '0.75rem'),
              lineHeight: circleInHeader ? '1.2' : '1.1',
            }}
          >
            Shree Kantha
          </h1>
          <p 
            className="hero-circle-subtitle font-secondary text-brand-primary uppercase tracking-wider"
            style={{
              fontSize: getSubtitleFontSize(),
              transition: scrollY < 10 ? 'none' : 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
              marginTop: circleInHeader ? '0' : (windowWidth <= 480 ? '0.1rem' : windowWidth <= 640 ? '0.15rem' : windowWidth <= 768 ? '0.2rem' : '0.25rem'),
              letterSpacing: circleInHeader 
                ? (windowWidth <= 480 ? '0.08em' : windowWidth <= 640 ? '0.1em' : windowWidth <= 768 ? '0.12em' : '0.15em')
                : (windowWidth <= 480 ? '0.12em' : windowWidth <= 640 ? '0.15em' : windowWidth <= 768 ? '0.18em' : windowWidth <= 1024 ? '0.19em' : '0.2em'),
            }}
          >
            Jewellers
          </p>
          {/* <img
                src="/logo.svg"
                alt="Shree Kantha Jewellers"
                className="w-auto border-0 outline-none"
                style={{ height: '320px' }}
              /> */}
        </div>
      </div>

      {/* Pagination Dots */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'bg-brand-secondary w-8'
                : 'bg-white/50 hover:bg-white/75 w-2'
            }`}
            aria-label={`Go to slide ${index + 1}`}
            style={{ willChange: 'auto' }}
          />
        ))}
      </div>
    </section>
  );
}

