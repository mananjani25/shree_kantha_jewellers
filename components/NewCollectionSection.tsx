'use client';

import Image from 'next/image';

export default function NewCollectionSection() {
  return (
    <section className="bg-brand-primary py-12 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Column - Content */}
          <div className="order-2 lg:order-1 flex flex-col justify-center space-y-6 md:space-y-8">
            {/* Collection Name */}
            <p className="text-xs md:text-sm uppercase tracking-wider text-brand-secondary font-medium">
              SHREE KANTHA COLLECTION
            </p>

            {/* Main Headline */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight font-primary">
              Discover Your Signature Sparkle with New Collection
            </h2>

            {/* Description */}
            <p className="text-base md:text-lg text-white leading-relaxed">
              Exceptional Handcrafted Design to Enhance The Magnificent Glow.
            </p>

            {/* CTA Button */}
            {/* <div className="pt-2">
              <button className="btn-brand px-8 py-4 md:px-10 md:py-5 text-sm md:text-base">
                Shop Now
              </button>
            </div> */}
          </div>

          {/* Right Column - Image */}
          <div className="order-1 lg:order-2">
            <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] xl:h-[700px] rounded-lg overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&h=1000&fit=crop"
                alt="Shree Kantha Jewellers Collection - Woman wearing diamond necklace and earrings"
                fill
                className="object-cover object-center"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

