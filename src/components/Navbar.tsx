import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import omsaiLogo from '../assets/images/omsai-logo.png';

interface NavLinkItem {
  label: string;
  sectionId: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', sectionId: 'home' },
  { label: 'Services', sectionId: 'services' },
  { label: 'About Us', sectionId: 'about' },
  { label: 'Contact', sectionId: 'contact' },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSectionNav = (sectionId: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 bg-gradient-to-r from-sky-100/90 via-rose-50/85 to-amber-100/90 bg-animated-pastel backdrop-blur-md ${
        isScrolled
          ? 'shadow-md shadow-slate-900/8'
          : 'border-b border-white/70'
      }`}
    >
      {/* Seamless White Top Cap Connecting the Curved Center Wave */}
      <div aria-hidden="true" className="hidden lg:block h-2 w-full bg-white" />

      <div className="mx-auto flex h-[66px] sm:h-[74px] max-w-[1480px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left Floating Brand Pill */}
        <Link
          to="/"
          onClick={() => handleSectionNav('home')}
          className="group inline-flex items-center gap-2 sm:gap-3 rounded-full bg-white/95 px-2.5 sm:px-4 py-1 sm:py-1.5 shadow-sm shadow-slate-900/6 ring-1 ring-white/90 transition-all duration-300 hover:shadow-md hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
          aria-label={`${siteConfig.businessName} Home`}
        >
          <div className="flex items-center justify-center rounded-full bg-gradient-to-r from-red-600 to-red-700 px-2.5 sm:px-3 py-1 shadow-xs ring-1 ring-red-700/20">
            <img
              src={omsaiLogo}
              alt="Omsai Graphics — Design that Inspire"
              className="h-7 sm:h-9 w-auto object-contain"
            />
          </div>
          <span className="font-display text-sm sm:text-base font-bold uppercase tracking-wide text-slate-900 whitespace-nowrap pr-1">
            OMSAI <span className="text-red-600">GRAPHICS</span>
          </span>
        </Link>

        {/* Center Curved Wave Navigation Dock (matches curved organic cutout style) */}
        <div className="hidden lg:flex items-start self-start drop-shadow-[0_6px_14px_rgba(15,23,42,0.06)]">
          <svg
            viewBox="0 0 56 58"
            className="h-[58px] w-14 shrink-0"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0 0 L56 0 L56 58 L50 58 C32 58 24 0 0 0 Z" fill="#ffffff" />
          </svg>

          <nav
            aria-label="Primary Navigation"
            className="flex h-[58px] items-center gap-1.5 bg-white px-3 pb-1"
          >
            {NAV_LINKS.map((item) => (
              <button
                key={item.sectionId}
                type="button"
                onClick={() => handleSectionNav(item.sectionId)}
                className="relative cursor-pointer rounded-full px-3.5 py-1.5 font-display text-base font-bold tracking-wide text-orange-600 transition-colors hover:bg-orange-50/90 hover:text-orange-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <svg
            viewBox="0 0 56 58"
            className="h-[58px] w-14 shrink-0"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0 0 L56 0 C32 0 24 58 6 58 L0 58 Z" fill="#ffffff" />
          </svg>
        </div>

        {/* Right Floating Phone Pill + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <a
            href={siteConfig.contact.phoneHref}
            aria-label={`Call ${siteConfig.businessName} at ${siteConfig.contact.phoneDisplay}`}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-white/95 px-4 sm:px-5 py-2 sm:py-2.5 text-sm font-bold text-slate-800 shadow-sm shadow-slate-900/6 ring-1 ring-white/90 transition-all duration-200 hover:bg-orange-50 hover:text-orange-700 hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 whitespace-nowrap"
          >
            <Phone className="h-4 w-4 shrink-0 text-orange-600" />
            <span>{siteConfig.contact.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/95 text-slate-700 shadow-sm ring-1 ring-white/90 transition-colors hover:bg-orange-50 hover:text-orange-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation-drawer"
        className={`lg:hidden grid transition-all duration-300 ease-out ${
          mobileOpen
            ? 'grid-rows-[1fr] opacity-100 border-t border-slate-100'
            : 'grid-rows-[0fr] opacity-0 pointer-events-none'
        }`}
      >
        <div className="overflow-hidden bg-white">
          <nav
            aria-label="Mobile Navigation"
            className="mx-auto max-w-[1480px] px-4 py-4 space-y-1.5"
          >
            {NAV_LINKS.map((item) => (
              <button
                key={item.sectionId}
                type="button"
                onClick={() => handleSectionNav(item.sectionId)}
                className="flex w-full cursor-pointer items-center justify-between rounded-xl px-4 py-3 text-left font-display text-base font-bold tracking-wide text-orange-600 transition-colors hover:bg-orange-50 hover:text-orange-700 active:bg-orange-100"
              >
                <span>{item.label}</span>
                <ArrowRight className="h-4 w-4 text-orange-400" />
              </button>
            ))}

            <div className="pt-3 mt-2 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href={siteConfig.contact.phoneHref}
                aria-label={`Call ${siteConfig.businessName} at ${siteConfig.contact.phoneDisplay}`}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-amber-500 px-4 py-3 text-sm font-medium text-white shadow-sm"
              >
                <Phone className="h-4 w-4 shrink-0" />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700 transition-colors hover:bg-emerald-100"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Now</span>
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};
