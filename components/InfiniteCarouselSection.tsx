'use client';

const carouselItems = [
  'The Iconic Collection',
  'Color In Your Look',
  'Elegant And Everlasting',
  'Black Friday Offer',
];

export default function InfiniteCarouselSection() {
  return (
    <section className="bg-brand-bg-light py-6 md:py-8 border-y border-gray-200 overflow-hidden">
      <div className="relative">
        {/* Animated Carousel */}
        <div className="flex animate-scroll">
          {/* First set of items */}
          {carouselItems.map((item, index) => (
            <div key={`first-${index}`} className="flex items-center shrink-0 px-6 md:px-8">
              <span className="text-base md:text-lg font-medium text-gray-900 whitespace-nowrap">
                {item}
              </span>
              <svg
                className="w-5 h-5 md:w-6 md:h-6 mx-6 md:mx-8 text-brand-secondary shrink-0"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" />
                <circle cx="12" cy="12" r="1.5" fill="currentColor" />
              </svg>
            </div>
          ))}
          {/* Duplicate set for seamless loop */}
          {carouselItems.map((item, index) => (
            <div key={`second-${index}`} className="flex items-center shrink-0 px-6 md:px-8">
              <span className="text-base md:text-lg font-medium text-gray-900 whitespace-nowrap">
                {item}
              </span>
              <svg
                className="w-5 h-5 md:w-6 md:h-6 mx-6 md:mx-8 text-brand-secondary shrink-0"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" />
                <circle cx="12" cy="12" r="1.5" fill="currentColor" />
              </svg>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

