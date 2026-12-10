import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Images } from 'lucide-react';

export interface SliderImage {
  src: string;
  alt: string;
  label?: string;
}

interface ServiceImageSliderProps {
  slides: SliderImage[];
  title: string;
}

export const ServiceImageSlider: React.FC<ServiceImageSliderProps> = ({ slides, title }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const total = slides.length;
  const hasMultiple = total > 1;

  useEffect(() => {
    setActiveIndex(0);
  }, [title, total]);

  useEffect(() => {
    if (!hasMultiple || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [hasMultiple, isPaused, total]);

  const goTo = (index: number) => {
    setActiveIndex((index + total) % total);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || !hasMultiple) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) goTo(activeIndex + 1);
      else goTo(activeIndex - 1);
    }
    touchStartX.current = null;
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!hasMultiple) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(activeIndex - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(activeIndex + 1);
    }
  };

  const currentSlide = slides[activeIndex] ?? slides[0];

  return (
    <div
      className="rounded-3xl border border-slate-200/90 bg-white p-2.5 sm:p-3 shadow-xl shadow-slate-900/8"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onKeyDown={handleKeyDown}
      tabIndex={hasMultiple ? 0 : undefined}
      aria-roledescription={hasMultiple ? 'carousel' : undefined}
      aria-label={hasMultiple ? `${title} sample gallery` : undefined}
    >
      {/* Main Slide Viewport */}
      <div
        className="relative overflow-hidden rounded-2xl aspect-[4/3] bg-gradient-to-br from-slate-50 via-white to-amber-50/40 select-none"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex h-full w-full transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {slides.map((slide, idx) => (
            <div
              key={`${slide.src}-${idx}`}
              className="h-full w-full shrink-0 flex items-center justify-center"
            >
              <img
                src={slide.src}
                alt={slide.alt}
                className={`h-full w-full ${
                  hasMultiple ? 'object-contain p-2 sm:p-3' : 'object-cover'
                }`}
              />
            </div>
          ))}
        </div>

        {/* Slide Label & Counter Badges */}
        {hasMultiple && (
          <>
            {currentSlide?.label && (
              <div className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-slate-900/80 backdrop-blur-sm px-3 py-1 text-[11px] sm:text-xs font-semibold text-white shadow-sm">
                <Images className="h-3.5 w-3.5 text-amber-300" />
                <span>{currentSlide.label}</span>
              </div>
            )}

            <div className="pointer-events-none absolute right-3 top-3 rounded-full bg-white/92 backdrop-blur-sm px-2.5 py-1 text-[11px] font-medium text-slate-800 border border-slate-200/80 shadow-xs">
              {activeIndex + 1} / {total}
            </div>

            {/* Prev / Next Controls */}
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              aria-label="Previous slide"
              className="cursor-pointer absolute left-2.5 top-1/2 -translate-y-1/2 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/92 text-slate-800 shadow-md border border-slate-200/80 backdrop-blur transition-all hover:bg-red-600 hover:text-white hover:border-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              aria-label="Next slide"
              className="cursor-pointer absolute right-2.5 top-1/2 -translate-y-1/2 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/92 text-slate-800 shadow-md border border-slate-200/80 backdrop-blur transition-all hover:bg-red-600 hover:text-white hover:border-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {/* Bottom Dot Indicators */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-full bg-slate-900/55 backdrop-blur-sm px-2.5 py-1.5">
              {slides.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={`dot-${slide.src}-${idx}`}
                    type="button"
                    onClick={() => goTo(idx)}
                    aria-label={`Go to slide ${idx + 1}${slide.label ? `: ${slide.label}` : ''}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`cursor-pointer h-2 rounded-full transition-all duration-300 ${
                      isActive
                        ? 'w-6 bg-white'
                        : 'w-2 bg-white/50 hover:bg-white/80'
                    }`}
                  />
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Thumbnail Strip */}
      {hasMultiple && (
        <div
          className="mt-2.5 flex items-center gap-2 overflow-x-auto pb-1 px-0.5"
          aria-label="Slide thumbnails"
        >
          {slides.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={`thumb-${slide.src}-${idx}`}
                type="button"
                onClick={() => goTo(idx)}
                aria-label={`Select ${slide.label || `slide ${idx + 1}`}`}
                className={`cursor-pointer relative h-14 w-16 sm:h-16 sm:w-20 shrink-0 overflow-hidden rounded-xl border-2 bg-slate-50 transition-all ${
                  isActive
                    ? 'border-red-600 ring-2 ring-red-600/20 scale-[1.02]'
                    : 'border-slate-200 opacity-70 hover:opacity-100 hover:border-red-300'
                }`}
              >
                <img
                  src={slide.src}
                  alt=""
                  className="h-full w-full object-contain p-1"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
