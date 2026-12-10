import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Images, MessageCircle } from 'lucide-react';
import type { PrintService } from '../data/services';
import { buildServiceWhatsAppUrl } from '../config/siteConfig';

interface ServiceCardProps {
  service: PrintService;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  const slides = useMemo(() => {
    if (service.gallery && service.gallery.length > 0) {
      return service.gallery;
    }
    return [{ src: service.image, alt: service.imageAlt, label: service.title }];
  }, [service.gallery, service.image, service.imageAlt, service.title]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = slides.length;
  const hasMultiple = total > 1;

  useEffect(() => {
    if (!hasMultiple || isPaused) return;

    // Slight deterministic stagger per service so cards glide smoothly without switching in lockstep
    const staggerMs = (service.id.length * 230) % 1400;
    let intervalId: number | undefined;

    const timeoutId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % total);
      }, 3600);
    }, staggerMs);

    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, [hasMultiple, isPaused, service.id.length, total]);

  const handlePrev = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleDotClick = (e: React.MouseEvent, idx: number) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveIndex(idx);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/85 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-xl hover:shadow-red-900/8">
      {/* Image Header with Auto-Slider & Left/Right Arrows */}
      <div
        className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
      >
        <Link
          to={`/services/${service.slug}`}
          className="block h-full w-full focus:outline-none"
          aria-label={`View details for ${service.title}`}
        >
          <div
            className="flex h-full w-full transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {slides.map((slide, idx) => (
              <div key={`${slide.src}-${idx}`} className="h-full w-full shrink-0">
                <img
                  src={slide.src}
                  alt={slide.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-75 transition-opacity group-hover:opacity-60" />
        </Link>

        {/* Left & Right Slide Arrows */}
        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label={`Previous ${service.title} image`}
              className="cursor-pointer absolute left-2.5 top-1/2 -translate-y-1/2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-md backdrop-blur-sm transition-all hover:bg-red-600 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label={`Next ${service.title} image`}
              className="cursor-pointer absolute right-2.5 top-1/2 -translate-y-1/2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-md backdrop-blur-sm transition-all hover:bg-red-600 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}

        {/* Slide Dots + Counter Pill (Bottom Right) */}
        {hasMultiple && (
          <div className="absolute right-3 bottom-3 z-10 flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1 rounded-full bg-slate-900/65 backdrop-blur-sm px-2 py-1.5">
              {slides.map((slide, idx) => (
                <button
                  key={`card-dot-${slide.src}-${idx}`}
                  type="button"
                  onClick={(e) => handleDotClick(e, idx)}
                  aria-label={`Show slide ${idx + 1} for ${service.title}`}
                  className={`cursor-pointer h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex ? 'w-3.5 bg-amber-300' : 'w-1.5 bg-white/50 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
            <span className="pointer-events-none inline-flex items-center gap-1 rounded-full bg-slate-900/80 backdrop-blur-sm px-2.5 py-1 text-[11px] font-medium text-white shadow-xs">
              <Images className="h-3 w-3 text-amber-300" />
              {activeIndex + 1} / {total}
            </span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-lg sm:text-xl font-medium text-slate-900 transition-colors group-hover:text-red-700">
          <Link to={`/services/${service.slug}`}>{service.title}</Link>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-slate-600 line-clamp-3">
          {service.shortDescription}
        </p>

        {/* Sub-services Highlights */}
        <ul className="mt-4 mb-5 flex flex-wrap gap-1.5" aria-label={`${service.title} options`}>
          {service.subServices.slice(0, 3).map((sub) => (
            <li
              key={sub}
              className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700"
            >
              {sub}
            </li>
          ))}
        </ul>

        {/* Footer Actions */}
        <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
          <Link
            to={`/services/${service.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-700 transition-colors hover:text-red-900 focus:outline-none focus-visible:underline"
          >
            <span>View Details</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>

          <a
            href={buildServiceWhatsAppUrl(service.title)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Enquire about ${service.title} on WhatsApp`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50/80 px-3 py-1.5 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-500 hover:text-white hover:border-emerald-500"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>Enquire</span>
          </a>
        </div>
      </div>
    </article>
  );
};
