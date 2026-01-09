'use client';

import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const features = [
  {
    id: 1,
    title: 'Complimentary Shipping',
    description: 'We offer complimentary shipping and returns on all orders over $130.',
    icon: (
      <svg className="w-12 h-12 md:w-16 md:h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        {/* Package box */}
        <rect x="4" y="6" width="16" height="12" rx="1" />
        <path d="M4 6l8-3 8 3M12 3v15" />
        {/* Upward arrow inside box */}
        <path d="M10 12l2-2 2 2M12 10v4" />
        {/* Circular return arrow */}
        <circle cx="18" cy="8" r="2.5" strokeWidth={1.5} />
        <path d="M17 8l1-1 1 1M18 7v2" />
      </svg>
    ),
  },
  {
    id: 2,
    title: 'Shree Kantha At Your Service',
    description: 'Our client care experts are always here to help.',
    icon: (
      <svg className="w-12 h-12 md:w-16 md:h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        {/* Headset */}
        <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        {/* Speech bubble with chat icon */}
        <path d="M17 13h-1.5a1.5 1.5 0 01-1.5-1.5V9a1.5 1.5 0 011.5-1.5H20a1.5 1.5 0 011.5 1.5v2.5a1.5 1.5 0 01-1.5 1.5z" />
        <path d="M16.5 10h.01M18 10h.01M19.5 10h.01" />
      </svg>
    ),
  },
  {
    id: 3,
    title: 'Book an Appointment',
    description: "We're happy to help with in-store or virtual appointments.",
    icon: (
      <svg className="w-12 h-12 md:w-16 md:h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        {/* Calendar */}
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
        {/* Grid lines */}
        <path d="M3 14h6M3 18h6M15 14h6M15 18h6" />
        {/* Checkmark */}
        <path d="M9 16l2 2 4-4" strokeWidth={2} />
      </svg>
    ),
  },
  {
    id: 4,
    title: 'The Iconic Blue Box',
    description: 'Your Shree Kantha purchase comes wrapped in our elegant packaging.',
    icon: (
      <svg className="w-12 h-12 md:w-16 md:h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        {/* Gift box */}
        <path d="M12 7v13M12 7L8 5M12 7l4-2M8 5l4 2M16 5l-4 2" />
        <path d="M8 5v13l4 2M16 5v13l-4 2" />
        {/* Ribbon bow */}
        <path d="M12 7l-1.5-1M12 7l1.5-1" strokeWidth={2} />
        <circle cx="10.5" cy="6" r="0.5" fill="currentColor" />
        <circle cx="13.5" cy="6" r="0.5" fill="currentColor" />
        {/* Hearts */}
        <path d="M9 2.5c-.5 0-1 .5-1 1 0 .75 1 1.5 1 1.5s1-.75 1-1.5c0-.5-.5-1-1-1z" fill="currentColor" />
        <path d="M15 2.5c-.5 0-1 .5-1 1 0 .75 1 1.5 1 1.5s1-.75 1-1.5c0-.5-.5-1-1-1z" fill="currentColor" />
      </svg>
    ),
  },
];

export default function FeatureSection() {
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section className="bg-brand-bg-light py-12 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={elementRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-10">
          {features.map((feature, index) => (
            <div
              key={feature.id}
              className={`flex items-start gap-4 md:gap-5 scroll-animate scroll-animate-fade-up ${
                isVisible ? 'animate' : ''
              }`}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="text-gray-900 flex-shrink-0">
                {feature.icon}
              </div>

              {/* Text Content */}
              <div className="flex flex-col space-y-2">
                {/* Title */}
                <h3 className="text-base md:text-lg font-bold text-gray-900 leading-tight">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

