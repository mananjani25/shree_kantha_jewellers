'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { useToast } from '@/contexts/ToastContext';

const galleryImages = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=300&h=300&fit=crop',
    alt: 'Woman wearing earrings',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=300&h=300&fit=crop',
    alt: 'Gold hair clip',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=300&h=300&fit=crop',
    alt: 'Woman with necklace',
  },
];

const workingHours = [
  'Monday To Friday - 08:00am To 08.00pm',
  'Saturday - 08:00am To 02.00pm',
  'Sunday - Holiday',
];

export default function ContactFormSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    message: '',
  });

  const dateInputRef = useRef<HTMLInputElement>(null);
  const { showToast } = useToast();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleDateInputClick = () => {
    if (dateInputRef.current) {
      dateInputRef.current.focus();
      if ('showPicker' in HTMLInputElement.prototype) {
        dateInputRef.current.showPicker();
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          formType: 'contact',
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send email');
      }

      // Show success toast
      showToast('Email sent successfully! Thank you for contacting us.', 'success');
      
      // Reset form
      setFormData({ name: '', email: '', phone: '', date: '', message: '' });
    } catch (error) {
      console.error('Error submitting form:', error);
      // Show error toast
      showToast('Failed to send email. Please try again later.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-12 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
          {/* Left Column - Information */}
          <div className="bg-brand-bg-light p-8 md:p-10 lg:p-12">
            {/* Header */}
            <p className="text-xs md:text-sm uppercase tracking-wider text-gray-600 mb-2 font-serif">
              THOUGHTS
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 font-primary">
              We Value Feedback
            </h2>

            {/* Introductory Text */}
            <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-8">
              Donec elementum, sapien quis viverra laoreet, mauris lorem gravida ipsum, eu vehicula magna ligula sit amet lectus. Pellentesque faucibus dignissim urna eu dignissim. Nunc quis lorem posuere urna faucibus fringilla.
            </p>

            {/* Working Hours */}
            <div className="mb-8">
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4">
                Working Hours
              </h3>
              <ul className="space-y-3">
                {workingHours.map((hour, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <svg
                      className="w-5 h-5 text-gray-900 mt-0.5 shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-sm md:text-base text-gray-700">{hour}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Image Gallery */}
            <div className="grid grid-cols-3 gap-4">
              {galleryImages.map((image) => (
                <div
                  key={image.id}
                  className="relative aspect-square rounded-lg overflow-hidden"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="bg-brand-primary p-8 md:p-10 lg:p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-white mb-2">
                  Name <span className="text-red-300">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white text-gray-900 rounded-md border-none focus:outline-none focus:ring-2 focus:ring-brand-secondary"
                  placeholder="Name*"
                />
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-white mb-2">
                  Email <span className="text-red-300">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white text-gray-900 rounded-md border-none focus:outline-none focus:ring-2 focus:ring-brand-secondary"
                  placeholder="Email*"
                />
              </div>

              {/* Phone Number Field */}
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-white mb-2">
                  Phone Number <span className="text-red-300">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white text-gray-900 rounded-md border-none focus:outline-none focus:ring-2 focus:ring-brand-secondary"
                  placeholder="Phone Number*"
                />
              </div>

              {/* Date Field */}
              <div>
                <label htmlFor="date" className="block text-sm font-medium text-white mb-2">
                  Enter Date <span className="text-red-300">*</span>
                </label>
                <div className="relative">
                  <input
                    ref={dateInputRef}
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    onClick={handleDateInputClick}
                    required
                    className="w-full px-4 py-3 bg-white text-gray-900 rounded-md border-none focus:outline-none focus:ring-2 focus:ring-brand-secondary cursor-pointer"
                    placeholder="Enter Date*"
                  />
                </div>
              </div>

              {/* Message Field */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-white mb-2">
                  Message <span className="text-red-300">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-white text-gray-900 rounded-md border-none focus:outline-none focus:ring-2 focus:ring-brand-secondary resize-none"
                  placeholder="Message*"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-brand btn-brand-md w-full flex items-center justify-center gap-3 group disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                {!isSubmitting && (
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center group-hover:translate-x-1 transition-transform duration-300">
                    <svg
                      className="w-4 h-4 text-brand-primary transition-colors duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

