import React from 'react';
import { buildWhatsAppUrl } from '../config/siteConfig';

export const WhatsAppButton: React.FC = () => {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat on WhatsApp"
      className="group fixed bottom-4 right-4 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-600/35 transition-all duration-300 hover:bg-emerald-600 hover:-translate-y-0.5 hover:scale-105 hover:shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300 sm:bottom-5 sm:right-5 sm:h-14 sm:w-14"
    >
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/45 opacity-60" />
      <svg
        viewBox="0 0 32 32"
        className="relative h-7 w-7 fill-current"
        aria-hidden="true"
      >
        <path d="M16.002 3C8.82 3 3 8.82 3 16c0 2.29.6 4.525 1.74 6.494L3.08 28.92l6.58-1.635A12.94 12.94 0 0 0 16.002 29C23.18 29 29 23.18 29 16S23.18 3 16.002 3zm0 23.62c-2.01 0-3.98-.54-5.7-1.56l-.41-.24-3.9.97.99-3.8-.26-.43A10.58 10.58 0 0 1 5.38 16c0-5.86 4.76-10.62 10.62-10.62 5.86 0 10.62 4.76 10.62 10.62 0 5.86-4.76 10.62-10.62 10.62zm5.82-7.95c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1 1.24-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.58-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.36-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.15 3.09 1.31 3.3c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.67.77.24 1.46.21 2.01.13.61-.09 1.88-.77 2.15-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37z" />
      </svg>
    </a>
  );
};
