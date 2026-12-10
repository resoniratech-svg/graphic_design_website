import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import heroOmsaiCollage from '../assets/images/hero-omsai-collage.jpg';
import heroPrintStudio from '../assets/images/hero-print-studio.jpg';
import { buildWhatsAppUrl } from '../config/siteConfig';

const HERO_HEADLINE_PLAIN = ['Bring', 'Your', 'Ideas', 'to', 'Life', 'with'];
const HERO_HEADLINE_ACCENT = ['Professional', 'Printing', '&', 'Design.'];
const HERO_SUBTITLE_WORDS =
  'Creative designs, premium printing quality and customized solutions for your business, events and personal needs.'.split(
    ' '
  );

const TOTAL_HERO_WORDS =
  HERO_HEADLINE_PLAIN.length + HERO_HEADLINE_ACCENT.length + HERO_SUBTITLE_WORDS.length;

const HERO_SLIDES = [
  {
    src: heroOmsaiCollage,
    alt: 'Omsai Graphics printed showcase featuring Palle Ruchulu wiro menu, villa brochure, wedding invitation suite, Resonira visiting cards, and PVC ID card',
    caption: 'Omsai Real Print Showcase',
    tag: 'Karimnagar Print Studio',
  },
  {
    src: heroPrintStudio,
    alt: 'Studio arrangement of printed corporate brochures, matte business cards, promotional flyers, Pantone swatches, and custom PVC ID cards',
    caption: 'Design & Offset Collateral',
    tag: '300+ GSM Finishes',
  },
];

export const Hero: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [prevSlide, setPrevSlide] = useState<number | null>(null);
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev'>('next');
  const [flipId, setFlipId] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [revealedWords, setRevealedWords] = useState(1);
  const flipTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRevealedWords(TOTAL_HERO_WORDS);
      return;
    }

    let delay = 145;
    let nextValue = revealedWords + 1;

    if (revealedWords >= TOTAL_HERO_WORDS) {
      delay = 1800;
      nextValue = 0;
    } else if (revealedWords === 0) {
      delay = 360;
      nextValue = 1;
    }

    const timer = window.setTimeout(() => {
      setRevealedWords(nextValue);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [revealedWords]);

  const totalSlides = HERO_SLIDES.length;

  const turnToSlide = useCallback(
    (targetIdx: number, direction: 'next' | 'prev') => {
      if (targetIdx === activeSlide) return;
      if (flipTimerRef.current !== null) {
        window.clearTimeout(flipTimerRef.current);
      }
      setPrevSlide(activeSlide);
      setActiveSlide(targetIdx);
      setFlipDirection(direction);
      setFlipId((id) => id + 1);
      flipTimerRef.current = window.setTimeout(() => {
        setPrevSlide(null);
        flipTimerRef.current = null;
      }, 1620);
    },
    [activeSlide]
  );

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      turnToSlide((activeSlide + 1) % totalSlides, 'next');
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isPaused, activeSlide, totalSlides, turnToSlide]);

  useEffect(() => {
    return () => {
      if (flipTimerRef.current !== null) {
        window.clearTimeout(flipTimerRef.current);
      }
    };
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const goPrev = () => {
    turnToSlide((activeSlide - 1 + totalSlides) % totalSlides, 'prev');
  };

  const goNext = () => {
    turnToSlide((activeSlide + 1) % totalSlides, 'next');
  };

  const currentSlide = HERO_SLIDES[activeSlide];
  const baseSlide =
    prevSlide !== null && flipDirection === 'prev'
      ? HERO_SLIDES[prevSlide]
      : currentSlide;
  const turningSlide =
    prevSlide !== null
      ? HERO_SLIDES[flipDirection === 'next' ? prevSlide : activeSlide]
      : null;

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 border-b border-slate-100"
    >
      {/* Subtle Studio Drafting Grid + Warm Omsai Brand Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.36]"
        style={{
          backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[-6rem] h-[30rem] w-[30rem] rounded-full bg-red-200/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-6rem] -left-24 h-[24rem] w-[24rem] rounded-full bg-amber-200/45 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Copy & User-Friendly Actions */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-red-200/90 bg-red-50/95 px-4 py-1.5 text-xs sm:text-sm font-medium tracking-wide text-red-700 shadow-2xs">
              <Sparkles className="h-3.5 w-3.5 text-red-600" />
              <span className="font-display">Omsai Graphics &bull; Design that Inspires</span>
            </div>

            <h1
              aria-label="Bring Your Ideas to Life with Professional Printing & Design."
              className="font-display text-3xl sm:text-4xl lg:text-[3.1rem] xl:text-[3.4rem] font-medium tracking-tight text-slate-900 leading-[1.15]"
            >
              {HERO_HEADLINE_PLAIN.map((word, idx) => (
                <React.Fragment key={`hp-${idx}`}>
                  <span
                    className={`inline-block transition-all duration-300 ease-out ${
                      idx < revealedWords
                        ? 'opacity-100 translate-y-0 blur-none'
                        : 'opacity-0 translate-y-2 blur-[2px]'
                    }`}
                  >
                    {word}
                  </span>{' '}
                </React.Fragment>
              ))}
              {HERO_HEADLINE_ACCENT.map((word, idx) => {
                const wordOrder = HERO_HEADLINE_PLAIN.length + idx;
                return (
                  <React.Fragment key={`ha-${idx}`}>
                    <span
                      className={`inline-block bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 bg-clip-text text-transparent transition-all duration-300 ease-out ${
                        wordOrder < revealedWords
                          ? 'opacity-100 translate-y-0 blur-none'
                          : 'opacity-0 translate-y-2 blur-[2px]'
                      }`}
                    >
                      {word}
                    </span>
                    {idx < HERO_HEADLINE_ACCENT.length - 1 ? ' ' : ''}
                  </React.Fragment>
                );
              })}
            </h1>

            <div
              aria-hidden="true"
              className="mx-auto lg:mx-0 h-1.5 w-24 rounded-full bg-gradient-to-r from-red-600 to-amber-400"
            />

            <p
              aria-label="Creative designs, premium printing quality and customized solutions for your business, events and personal needs."
              className="mx-auto lg:mx-0 max-w-xl text-base sm:text-[1.125rem] font-light leading-relaxed text-slate-600"
            >
              {HERO_SUBTITLE_WORDS.map((word, idx) => {
                const wordOrder =
                  HERO_HEADLINE_PLAIN.length + HERO_HEADLINE_ACCENT.length + idx;
                return (
                  <React.Fragment key={`hs-${idx}`}>
                    <span
                      className={`inline-block transition-all duration-300 ease-out ${
                        wordOrder < revealedWords
                          ? 'opacity-100 translate-y-0 blur-none'
                          : 'opacity-0 translate-y-1.5 blur-[2px]'
                      }`}
                    >
                      {word}
                    </span>
                    {idx < HERO_SUBTITLE_WORDS.length - 1 ? ' ' : ''}
                  </React.Fragment>
                );
              })}
            </p>

            {/* Primary CTA + Instant WhatsApp */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-1">
              <button
                type="button"
                onClick={() => scrollTo('services')}
                className="animate-cta-pop hover:[animation-play-state:paused] cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-amber-500 px-6 py-3.5 font-display text-sm sm:text-[15px] font-medium tracking-wide text-white shadow-lg shadow-red-600/25 transition-colors duration-200 hover:from-red-700 hover:to-amber-600 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="animate-cta-pop-delayed hover:[animation-play-state:paused] inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/90 px-5 py-3.5 font-display text-sm sm:text-[15px] font-medium tracking-wide text-emerald-700 shadow-sm transition-colors hover:bg-emerald-500 hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Column: Borderless Editorial Print Showcase */}
          <div className="lg:col-span-6">
            <div
              className="relative mx-auto max-w-xl lg:max-w-none"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocus={() => setIsPaused(true)}
              onBlur={() => setIsPaused(false)}
            >
              {/* Soft Ambient Studio Glow Behind Image */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-red-500/15 via-amber-400/20 to-rose-300/15 blur-2xl"
              />

              {/* Clean Borderless Edge-to-Edge Book Page-Turn Slideshow */}
              <div className="relative overflow-hidden rounded-3xl aspect-[4/3] bg-slate-100 shadow-2xl shadow-slate-900/18">
                {/* Isolated 3D Book Perspective Stage */}
                <div className="book-perspective relative h-full w-full">
                  {/* Base Page Underneath */}
                  <div className="absolute inset-0">
                    <img
                      src={baseSlide.src}
                      alt={baseSlide.alt}
                      className="h-full w-full object-cover"
                    />
                    {/* Subtle Left Book Spine Crease */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-slate-950/20 via-slate-950/5 to-transparent"
                    />
                    {/* Dynamic Page-Cast Shadow While Turning */}
                    {prevSlide !== null && flipDirection === 'next' && (
                      <div
                        key={`shadow-${flipId}`}
                        aria-hidden="true"
                        className="animate-book-shadow pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950/55 via-slate-900/20 to-transparent"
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
                          ? 'animate-book-flip-next'
                          : 'animate-book-flip-prev'
                      }`}
                    >
                      {/* Front Face of Turning Page */}
                      <div className="book-page-face absolute inset-0 overflow-hidden bg-slate-100 shadow-2xl">
                        <img
                          src={turningSlide.src}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                        <div className="animate-book-sheen absolute inset-0 bg-gradient-to-l from-slate-950/35 via-white/15 to-transparent" />
                        <div className="absolute inset-y-0 right-0 w-px bg-white/60" />
                      </div>

                      {/* Reverse Paper Back of Turning Page */}
                      <div className="book-page-back absolute inset-0 overflow-hidden bg-gradient-to-r from-slate-200 via-slate-50 to-white">
                        <div className="absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-slate-300/60 to-transparent" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Subtle Bottom Vignette & Floating Caption */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-slate-950/60 via-slate-950/15 to-transparent" />
                <div className="pointer-events-none absolute left-4 bottom-4 z-20 flex items-center gap-2">
                  <span className="rounded-full bg-white/95 backdrop-blur-sm px-3.5 py-1.5 text-xs font-medium text-slate-900 shadow-sm">
                    {currentSlide.caption}
                  </span>
                  <span className="hidden sm:inline-flex rounded-full bg-red-600/95 backdrop-blur-sm px-3 py-1.5 text-xs font-medium text-white shadow-sm">
                    {currentSlide.tag}
                  </span>
                </div>

                {/* Left & Right Arrows */}
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous showcase slide"
                  className="cursor-pointer absolute left-3.5 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/92 text-slate-900 shadow-lg backdrop-blur-sm transition-all hover:bg-red-600 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next showcase slide"
                  className="cursor-pointer absolute right-3.5 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/92 text-slate-900 shadow-lg backdrop-blur-sm transition-all hover:bg-red-600 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>

                {/* Slide Dots */}
                <div className="absolute right-4 bottom-4 z-20 flex items-center gap-1.5 rounded-full bg-slate-900/60 backdrop-blur-sm px-3 py-1.5">
                  {HERO_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.caption}
                      type="button"
                      onClick={() => turnToSlide(idx, idx > activeSlide ? 'next' : 'prev')}
                      aria-label={`Show ${slide.caption}`}
                      aria-current={idx === activeSlide ? 'true' : undefined}
                      className={`cursor-pointer h-2 rounded-full transition-all duration-300 ${
                        idx === activeSlide
                          ? 'w-5 bg-amber-300'
                          : 'w-2 bg-white/55 hover:bg-white/90'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Detached Compact Metrics Row Below Image */}
              <div className="mt-4 grid grid-cols-3 gap-3 rounded-2xl bg-white/90 backdrop-blur-sm px-4 py-3.5 shadow-lg shadow-slate-900/5">
                <div className="flex items-center gap-2.5">
                  <div className="hidden sm:flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-700">
                    <Layers className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-display text-sm sm:text-base font-medium text-slate-900">15+</p>
                    <p className="text-[11px] sm:text-xs text-slate-500">Print Categories</p>
                  </div>
                </div>

                <div className="border-x border-slate-200/80 px-2 sm:px-3">
                  <p className="font-display text-sm sm:text-base font-medium text-slate-900">300+ GSM</p>
                  <p className="text-[11px] sm:text-xs text-slate-500">Premium Stocks</p>
                </div>

                <div className="pl-1 sm:pl-2">
                  <p className="font-display text-sm sm:text-base font-medium text-red-600">Same Day</p>
                  <p className="text-[11px] sm:text-xs text-slate-500">Rapid Print</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
