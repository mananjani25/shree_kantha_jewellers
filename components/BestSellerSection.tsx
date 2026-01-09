'use client';

import Image from 'next/image';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const products = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=400&fit=crop',
    category: 'RINGS',
    name: '14k Gold Bespoke Signet Ring',
    rating: 5,
    reviews: 5,
    price: 922.56,
    originalPrice: null,
    discount: null,
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop',
    category: 'ACCESSORIES, PEARLES',
    name: 'Faded Grandeur Stud Earrings',
    rating: 5,
    reviews: 5,
    price: 509.22,
    originalPrice: null,
    discount: null,
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=400&h=400&fit=crop',
    category: 'EARRINGS',
    name: 'Awesome Wooden Watch',
    rating: 5,
    reviews: 5,
    price: 93.30,
    originalPrice: 729.94,
    discount: 87,
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=400&h=400&fit=crop',
    category: 'EARRINGS',
    name: 'Gorgeous Aluminum Shirt',
    rating: 5,
    reviews: 5,
    price: 556.96,
    originalPrice: null,
    discount: null,
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop',
    category: 'PEARLES',
    name: 'Diamond Lou Helium Ring',
    rating: 5,
    reviews: 5,
    price: 223.99,
    originalPrice: null,
    discount: null,
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=400&h=400&fit=crop',
    category: 'RINGS',
    name: '14k Gold Rose Ring',
    rating: 5,
    reviews: 5,
    price: 671.92,
    originalPrice: null,
    discount: null,
  },
];

export default function BestSellerSection() {
  const { elementRef: headerRef, isVisible: headerVisible } = useScrollAnimation({ threshold: 0.2 });
  const { elementRef: productsRef, isVisible: productsVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section className="bg-brand-bg-light py-12 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div ref={headerRef} className={`text-center mb-10 md:mb-12 lg:mb-16 scroll-animate scroll-animate-fade-up ${headerVisible ? 'animate' : ''}`}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 font-primary">
            Shop by Category
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            Our jewelry is made by the finest artists and carefully selected to reflect your style and personality
          </p>
        </div>

        {/* Product Grid */}
        <div ref={productsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {products.map((product, index) => (
            <div
              key={product.id}
              className={`group bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 scroll-animate scroll-animate-fade-up ${
                productsVisible ? 'animate' : ''
              }`}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              {/* Product Image Container */}
              <div className="relative bg-gray-100 aspect-square overflow-hidden">
                {/* Discount Badge */}
                {/* {product.discount && (
                  <div className="absolute top-3 left-3 z-10 bg-orange-500 text-white px-2 py-1 rounded text-xs font-bold">
                    {product.discount}%
                  </div>
                )} */}

                {/* Product Image */}
                <Image
                  src={product.image}
                  alt={product.name}
                  width={400}
                  height={400}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Product Info */}
              <div className="p-4 md:p-5">
                {/* Category */}
                <p className="text-xs md:text-sm text-gray-500 uppercase tracking-wide mb-2">
                  {product.category}
                </p>

                {/* Product Name */}
                <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-3 line-clamp-2">
                  {product.name}
                </h3>


              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

