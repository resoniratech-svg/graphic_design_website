import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Layers,
  MessageCircle,
  Pause,
  Play,
} from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { buildWhatsAppUrl } from '../config/siteConfig';
import { PrintService, SERVICES } from '../data/services';

interface SpotlightSlide {
  src: string;
  alt: string;
  label: string;
  service: PrintService;
  serviceIndex: number;
}

function buildAllSlides(): SpotlightSlide[] {
  const seen = new Set<string>();
  const slides: SpotlightSlide[] = [];

  SERVICES.forEach((service, serviceIndex) => {
    const gallerySlides = service.gallery ?? [];
    const hasLeadInGallery = gallerySlides.some((item) => item.src === service.image);
    const combined = hasLeadInGallery
      ? gallerySlides
      : [{ src: service.image, alt: service.imageAlt, label: service.title }, ...gallerySlides];

    combined.forEach((slide) => {
      if (seen.has(slide.src)) return;
      seen.add(slide.src);
      slides.push({
        src: slide.src,
        alt: slide.alt,
        label: slide.label,
        service,
        serviceIndex,
      });
    });
  });

  return slides;
}

const ALL_SERVICE_SLIDES: SpotlightSlide[] = buildAllSlides();

const SERVICE_START_INDEX: number[] = SERVICES.map((_, sIdx) =>
  Math.max(
    0,
    ALL_SERVICE_SLIDES.findIndex((slide) => slide.serviceIndex === sIdx)
  )
);

const SLIDE_INTERVAL_MS = 1800;
const FLIP_DURATION_MS = 760;

export const ServiceSpotlight: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev'>('next');
  const [flipId, setFlipId] = useState(0);
  const [isPausedByUser, setIsPausedByUser] = useState(false);
  const flipTimerRef = useRef<number | null>(null);
  const stripRef = useRef<HTMLDivElement | null>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const total = ALL_SERVICE_SLIDES.length;
  const isPlaying = !isPausedByUser;
  const currentSlide = ALL_SERVICE_SLIDES[activeIndex];
  const currentService = currentSlide.service;

  // Preload all slides eagerly so fast 3D page turns render instantaneously
  useEffect(() => {
    const preloaded: HTMLImageElement[] = ALL_SERVICE_SLIDES.map((slide) => {
      const img = new Image();
      img.src = slide.src;
      return img;
    });
    return () => {
      preloaded.length = 0;
    };
  }, []);

  // Keep active thumbnail horizontally centered inside the strip without scrolling the page
  useEffect(() => {
    const strip = stripRef.current;
    const activeThumb = thumbRefs.current[activeIndex];
    if (!strip || !activeThumb) return;
    const targetLeft =
      activeThumb.offsetLeft - strip.clientWidth / 2 + activeThumb.clientWidth / 2;
    strip.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
  }, [activeIndex]);

  const turnToIndex = useCallback(
    (targetIdx: number, direction: 'next' | 'prev') => {
      if (targetIdx === activeIndex) return;
      if (flipTimerRef.current !== null) {
        window.clearTimeout(flipTimerRef.current);
      }
      setPrevIndex(activeIndex);
      setActiveIndex(targetIdx);
      setFlipDirection(direction);
      setFlipId((id) => id + 1);
      flipTimerRef.current = window.setTimeout(() => {
        setPrevIndex(null);
        flipTimerRef.current = null;
      }, FLIP_DURATION_MS);
    },
    [activeIndex]
  );

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      turnToIndex((activeIndex + 1) % total, 'next');
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPlaying, activeIndex, total, turnToIndex]);

  useEffect(() => {
    return () => {
      if (flipTimerRef.current !== null) {
        window.clearTimeout(flipTimerRef.current);
      }
    };
  }, []);

  const goPrev = () => {
    turnToIndex((activeIndex - 1 + total) % total, 'prev');
  };

  const goNext = () => {
    turnToIndex((activeIndex + 1) % total, 'next');
  };

  const baseSlide =
    prevIndex !== null && flipDirection === 'prev'
      ? ALL_SERVICE_SLIDES[prevIndex]
      : currentSlide;

  const turningSlide =
    prevIndex !== null
      ? ALL_SERVICE_SLIDES[flipDirection === 'next' ? prevIndex : activeIndex]
      : null;

  const formattedIndex = String(activeIndex + 1).padStart(2, '0');
  const formattedTotal = String(total).padStart(2, '0');

  return (
    <section
      id="service-spotlight"
      className="relative overflow-hidden pt-10 pb-14 sm:pt-12 sm:pb-18 bg-gradient-to-br from-amber-100/75 via-rose-50/90 to-sky-100/70 bg-animated-pastel border-b border-amber-200/70"
    >
      <div
        aria-hidden="true"
        className="animate-orb-float pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-amber-300/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-orb-drift pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-rose-300/35 blur-3xl"
      />
      <div className="relative mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={`All ${total} Print Samples`}
          title="Every Printing Sample, One by One"
          subtitle={`Watch all ${total} printing and design images turn smoothly like pages in a 3D catalog, one single image at a time.`}
        />

        {/* Pure Image 3D Book Stage + Service Details */}
        <div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Pure Borderless Image with 3D Book Page-Turn Animation */}
            <div className="lg:col-span-7 relative h-[300px] sm:h-[400px] lg:h-[430px] overflow-hidden book-perspective">
              {/* Base Image Layer Underneath */}
              <div className="absolute inset-0 z-0 flex items-center justify-center bg-transparent">
                <img
                  src={baseSlide.src}
                  alt={baseSlide.alt}
                  className="max-h-full max-w-full w-auto h-auto rounded-2xl object-contain"
                />
                {prevIndex !== null && flipDirection === 'next' && (
                  <div
                    key={`shadow-${flipId}`}
                    aria-hidden="true"
                    className="animate-spotlight-book-shadow pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950/20 via-slate-900/8 to-transparent"
                  />
                )}
              </div>

              {/* Active 3D Turning Page Leaf */}
              {turningSlide && (
                <div
                  key={`flip-${flipId}`}
                  aria-hidden="true"
                  className={`book-page-sheet pointer-events-none absolute inset-0 z-10 ${
                    flipDirection === 'next'
                      ? 'animate-spotlight-book-next'
                      : 'animate-spotlight-book-prev'
                  }`}
                >
                  {/* Front Face of Turning Page */}
                  <div className="book-page-face absolute inset-0 flex items-center justify-center overflow-hidden bg-[#FFF5EC]">
                    <img
                      src={turningSlide.src}
                      alt=""
                      className="max-h-full max-w-full w-auto h-auto rounded-2xl object-contain"
                    />
                    <div className="animate-spotlight-book-sheen pointer-events-none absolute inset-0 bg-gradient-to-l from-slate-950/18 via-white/10 to-transparent" />
                  </div>

                  {/* Reverse Paper Back of Turning Page */}
                  <div className="book-page-back absolute inset-0 overflow-hidden bg-gradient-to-r from-amber-100/80 via-[#FFF8F2] to-rose-50" />
                </div>
              )}
            </div>

            {/* Right Column: Active Sample & Service Details */}
            <div className="lg:col-span-5 px-2 sm:px-3 py-2 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full bg-red-50 px-3 py-1 text-xs font-medium text-red-700 border border-red-200/80">
                    Image {formattedIndex} of {formattedTotal}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800 border border-amber-200/80">
                    <Clock className="h-3.5 w-3.5 text-amber-600" />
                    {currentService.turnaround}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-slate-900">
                  {currentService.title}
                </h3>

                <p className="inline-flex items-center gap-1.5 text-sm font-medium text-red-600">
                  <Layers className="h-4 w-4 shrink-0" />
                  <span>{currentSlide.label}</span>
                </p>

                <p className="text-sm sm:text-base font-light text-slate-600 leading-relaxed">
                  {currentService.shortDescription}
                </p>

                <ul className="pt-1 flex flex-wrap gap-2">
                  {currentService.subServices.slice(0, 3).map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-slate-200/85 bg-white px-2.5 py-1 text-xs font-normal text-slate-700"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <Link
                  to={`/services/${currentService.slug}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-amber-500 px-5 py-3 font-display text-sm font-medium text-white shadow-md shadow-red-600/20 transition-all duration-200 hover:from-red-700 hover:to-amber-600 hover:-translate-y-0.5"
                >
                  <span>View Service Details</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <a
                  href={buildWhatsAppUrl(`${currentService.title} (${currentSlide.label})`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3 font-display text-sm font-medium text-emerald-700 transition-colors hover:bg-emerald-500 hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Quote</span>
                </a>
              </div>

              {/* Slideshow Controls cleanly grouped with text column */}
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous print sample"
                  className="cursor-pointer inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next print sample"
                  className="cursor-pointer inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setIsPausedByUser((prev) => !prev)}
                  aria-label={isPausedByUser ? 'Resume slideshow' : 'Pause slideshow'}
                  className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                >
                  {isPausedByUser ? (
                    <>
                      <Play className="h-3.5 w-3.5" />
                      <span>Play</span>
                    </>
                  ) : (
                    <>
                      <Pause className="h-3.5 w-3.5" />
                      <span>Pause</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* All Images Filmstrip (auto-scrolls smoothly as all images cycle) */}
          <div className="mt-8">
            <div
              ref={stripRef}
              className="flex items-center gap-2 overflow-x-auto py-2 px-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            >
              {ALL_SERVICE_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={`${slide.service.id}-${idx}`}
                    ref={(el) => {
                      thumbRefs.current[idx] = el;
                    }}
                    type="button"
                    onClick={() => turnToIndex(idx, idx > activeIndex ? 'next' : 'prev')}
                    aria-label={`${slide.service.title} - ${slide.label}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`cursor-pointer relative h-14 w-16 shrink-0 overflow-hidden rounded-xl transition-all duration-200 ${
                      isActive
                        ? 'ring-2 ring-red-600 scale-108 opacity-100 shadow-md'
                        : 'opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={slide.src}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* 15 Services Quick-Jump Category Strip */}
          <div className="mt-4">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {SERVICES.map((service, idx) => {
                const isActive = idx === currentSlide.serviceIndex;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => {
                      const target = SERVICE_START_INDEX[idx];
                      turnToIndex(target, target >= activeIndex ? 'next' : 'prev');
                    }}
                    aria-current={isActive ? 'true' : undefined}
                    className={`cursor-pointer inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-red-600 to-amber-500 text-white shadow-sm'
                        : 'bg-white/90 border border-amber-200/60 text-slate-600 hover:bg-red-50 hover:text-red-700'
                    }`}
                  >
                    <span className={isActive ? 'text-amber-100' : 'text-slate-400'}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{service.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
