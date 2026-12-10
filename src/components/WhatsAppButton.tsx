import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/siteConfig';

export const WhatsAppButton: React.FC = () => {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full bg-emerald-500 px-4 py-3 text-white shadow-lg shadow-emerald-600/30 transition-all duration-300 hover:bg-emerald-600 hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300 sm:bottom-6 sm:right-6"
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/40 opacity-60" />
        <MessageCircle className="relative h-6 w-6 fill-white/15" />
      </span>
      <span className="hidden sm:inline text-sm font-semibold tracking-tight pr-0.5">
        WhatsApp Quote
      </span>
    </a>
  );
};
