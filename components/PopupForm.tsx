'use client';

import { useState, useEffect, useRef } from 'react';
import { useToast } from '@/contexts/ToastContext';

export default function PopupForm() {
  const [isVisible, setIsVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    message: '',
  });

  const dateInputRef = useRef<HTMLInputElement>(null);

  // Helper function to check if popup should be shown (24 hours expiration)
  const shouldShowPopup = (): boolean => {
    const popupShownTimestamp = localStorage.getItem('popupShown');
    
    if (!popupShownTimestamp) {
      return true; // Never shown before
    }

    const timestamp = parseInt(popupShownTimestamp, 10);
    const now = Date.now();
    const oneDayInMs = 24 * 60 * 60 * 1000; // 24 hours in milliseconds
    
    // Check if 24 hours have passed
    if (now - timestamp >= oneDayInMs) {
      // Expired, remove old entry
      localStorage.removeItem('popupShown');
      return true;
    }
    
    return false; // Still within 24 hours
  };

  // Helper function to save popup timestamp
  const savePopupTimestamp = (): void => {
    localStorage.setItem('popupShown', Date.now().toString());
  };

  useEffect(() => {
    // Check if popup should be shown (respects 24-hour expiration)
    if (shouldShowPopup()) {
      // Show popup after 5-6 seconds (randomized between 5000-6000ms)
      const delay = Math.random() * 1000 + 5000; // 5000-6000ms
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, delay);

      return () => clearTimeout(timer);
    }
  }, []);

  // Lock body scroll when popup is visible
  useEffect(() => {
    if (isVisible) {
      // Save current scroll position
      const scrollY = window.scrollY;
      // Lock body scroll
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
      document.body.style.overflow = 'hidden';
    } else {
      // Restore scroll position
      const scrollY = document.body.style.top;
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      document.body.style.overflow = '';
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY || '0') * -1);
      }
    }

    // Cleanup on unmount
    return () => {
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      document.body.style.overflow = '';
    };
  }, [isVisible]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleDateInputClick = () => {
    if (dateInputRef.current) {
      dateInputRef.current.focus();
      // Try to show the picker programmatically (modern browsers)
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
          formType: 'popup',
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
      
      // Close popup after a short delay
      setTimeout(() => {
        savePopupTimestamp();
        setIsVisible(false);
      }, 1500);
    } catch (error) {
      console.error('Error submitting form:', error);
      // Show error toast
      showToast('Failed to send email. Please try again later.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    // Mark popup as shown with current timestamp and close it
    savePopupTimestamp();
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="popup-backdrop"
        onClick={handleClose}
        aria-hidden="true"
      />
      
      {/* Popup Modal */}
      <div className="popup-container">
        <div className="popup-content">
          {/* Close Button */}
          <button
            onClick={handleClose}
            className="popup-close-btn"
            aria-label="Close popup"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {/* Two Column Layout */}
          <div className="popup-grid">
            {/* Left Column - Logo and Branding */}
            <div className="popup-left">
              {/* Logo */}
              <div className="popup-logo-container">
                <img
                  src="/logo.svg"
                  alt="Shree Kantha Jewellers"
                  className="popup-logo"
                />
              </div>

              {/* Brand Name */}
              <h2 className="popup-slogan font-primary">
                Shree Kantha Jewellery
              </h2>

              {/* Description */}
              <p className="popup-description">
                Discover elegant jewellery that sparkles with timeless brilliance.
              </p>
            </div>

            {/* Right Column - Contact Form */}
            <div className="popup-right">
              <form onSubmit={handleSubmit} className="popup-form">
                {/* Form Header */}
                <h3 className="popup-form-title font-primary">
                  Get In Touch
                </h3>

                <div className="space-y-4 popup-form-fields">
                  {/* Name Field */}
                  <div>
                    <label htmlFor="popup-name" className="block text-sm font-medium text-white mb-2">
                      Name <span className="text-red-300">*</span>
                    </label>
                    <input
                      type="text"
                      id="popup-name"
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
                    <label htmlFor="popup-email" className="block text-sm font-medium text-white mb-2">
                      Email <span className="text-red-300">*</span>
                    </label>
                    <input
                      type="email"
                      id="popup-email"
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
                    <label htmlFor="popup-phone" className="block text-sm font-medium text-white mb-2">
                      Phone Number <span className="text-red-300">*</span>
                    </label>
                    <input
                      type="tel"
                      id="popup-phone"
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
                    <label htmlFor="popup-date" className="block text-sm font-medium text-white mb-2">
                      Enter Date <span className="text-red-300">*</span>
                    </label>
                    <div className="relative">
                      <input
                        ref={dateInputRef}
                        type="date"
                        id="popup-date"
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
                    <label htmlFor="popup-message" className="block text-sm font-medium text-white mb-2">
                      Message <span className="text-red-300">*</span>
                    </label>
                    <textarea
                      id="popup-message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      className="w-full px-4 py-3 bg-white text-gray-900 rounded-md border-none focus:outline-none focus:ring-2 focus:ring-brand-secondary resize-none"
                      placeholder="Message*"
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-brand btn-brand-lg w-full mt-4 flex items-center justify-center gap-3 group disabled:opacity-50 disabled:cursor-not-allowed"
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
      </div>
    </>
  );
}
