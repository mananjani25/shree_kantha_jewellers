'use client';

import Image from 'next/image';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export default function SpotlightSection() {
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section className="bg-brand-bg-light py-12 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={elementRef} className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Column - Image */}
          <div className={`order-2 lg:order-1 scroll-animate scroll-animate-fade-right ${isVisible ? 'animate' : ''}`}>
            <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] rounded-lg overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&h=800&fit=crop"
                alt="Luxury jewelry display"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className={`order-1 lg:order-2 flex flex-col justify-center space-y-6 md:space-y-8 scroll-animate scroll-animate-fade-left ${isVisible ? 'animate' : ''}`}>
            {/* Small Heading */}
            <p className="text-xs md:text-sm uppercase tracking-wider text-gray-600 font-medium">
              MAXIMUM BRILLIANCE
            </p>

            {/* Main Heading */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight font-primary">
              The Home Of Design Led Fine Jewellery
            </h2>

            {/* Description */}
            <p className="text-base md:text-lg text-gray-600 leading-relaxed">
              A gift they'll treasure forever, Shree Kantha Jewellers creates exquisite jewelry that combines precious metals with fine craftsmanship to form captivating collections. Our designs reflect timeless elegance, rooted in tradition yet refined for the modern world.
            </p>

            {/* CTA Button */}
            <div className="pt-2">
              <button className="btn-brand btn-brand-lg">
                Explore More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

