import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, X } from 'lucide-react';
import { buildServiceWhatsAppUrl } from '../config/siteConfig';

export interface LightboxProject {
  id: string;
  title: string;
  category: string;
  serviceName: string;
  image: string;
  alt: string;
  finish: string;
  description: string;
}

interface LightboxModalProps {
  item: LightboxProject | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasMultiple: boolean;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  item,
  onClose,
  onPrev,
  onNext,
  hasMultiple,
}) => {
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && hasMultiple) onPrev();
      if (e.key === 'ArrowRight' && hasMultiple) onNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose, onPrev, onNext, hasMultiple]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Portfolio preview: ${item.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-sm p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl border border-slate-200 animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="absolute right-3 top-3 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-slate-900/75 text-white backdrop-blur transition-colors hover:bg-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Image Stage */}
        <div className="relative bg-slate-100 aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden flex items-center justify-center">
          <img
            src={item.image}
            alt={item.alt}
            className="h-full w-full object-contain p-2 sm:p-4"
          />

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous work sample"
                className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/90 text-slate-900 shadow-lg backdrop-blur transition-transform hover:scale-105 hover:bg-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label="Next work sample"
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/90 text-slate-900 shadow-lg backdrop-blur transition-transform hover:scale-105 hover:bg-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {/* Details Footer */}
        <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex rounded-full bg-red-50 px-3 py-0.5 text-xs font-semibold text-red-700 border border-red-200/80">
                {item.category}
              </span>
              <span className="inline-flex rounded-full bg-amber-50 px-3 py-0.5 text-xs font-medium text-amber-800 border border-amber-200/80">
                {item.finish}
              </span>
            </div>
            <h3 className="font-display text-lg sm:text-xl font-medium text-slate-900">
              {item.title}
            </h3>
            <p className="text-sm text-slate-600 max-w-xl">{item.description}</p>
          </div>

          <a
            href={buildServiceWhatsAppUrl(
              item.serviceName,
              `I saw "${item.title}" in your portfolio and want something similar.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-emerald-600/20 transition-all hover:bg-emerald-600"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Request Similar Print</span>
          </a>
        </div>
      </div>
    </div>
  );
};
