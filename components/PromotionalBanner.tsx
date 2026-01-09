'use client';

import { useState, useEffect } from 'react';

const promotionalMessages = [
  'FREE DELIVERY FOR NEXT 3 ORDERS',
  '20% OFF MOST LOVELED - NEW LINES ADDED',
  'UP TO 30% OFF EVERYTHING',
  'REGISTER TO ACCOUNT',
];

export default function PromotionalBanner() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % promotionalMessages.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-brand-primary text-white py-2 overflow-hidden relative">
      <div className="max-w-full mx-auto">
        <div className="flex items-center justify-center gap-2">
          <span className="text-xs md:text-sm font-medium uppercase tracking-wide whitespace-nowrap animate-fade-in">
            ⭐ {promotionalMessages[currentIndex]}
          </span>
        </div>
      </div>
    </div>
  );
}

