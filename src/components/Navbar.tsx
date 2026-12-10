import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Menu, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import omsaiLogo from '../assets/images/omsai-logo.png';

interface NavLinkItem {
  label: string;
  sectionId: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', sectionId: 'home' },
  { label: 'Services', sectionId: 'services' },
  { label: 'Portfolio', sectionId: 'portfolio' },
  { label: 'About Us', sectionId: 'about' },
  { label: 'Contact Us', sectionId: 'contact' },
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
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-white/94 backdrop-blur-md border-b border-slate-200/80 shadow-sm shadow-slate-900/5'
          : 'bg-white/98 backdrop-blur-sm border-b border-slate-100'
      }`}
    >
      {/* Signature Omsai Brand Registration Accent Bar */}
      <div aria-hidden="true" className="grid grid-cols-4 h-1 w-full">
        <div className="bg-red-600" />
        <div className="bg-amber-400" />
        <div className="bg-slate-900" />
        <div className="bg-red-700" />
      </div>

      <div className="mx-auto flex h-18 sm:h-20 max-w-[1480px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Official Omsai Graphics Logo */}
        <Link
          to="/"
          onClick={() => handleSectionNav('home')}
          className="group flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded-xl py-1"
          aria-label={`${siteConfig.businessName} Home`}
        >
          <div className="flex items-center justify-center rounded-xl bg-gradient-to-r from-red-600 to-red-700 px-3.5 py-1.5 shadow-md shadow-red-600/20 ring-1 ring-red-700/30 transition-transform duration-300 group-hover:scale-[1.03]">
            <img
              src={omsaiLogo}
              alt="Omsai Graphics — Design that Inspire"
              className="h-11 sm:h-13 w-auto object-contain"
            />
          </div>
        </Link>

        {/* Desktop Horizontal Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-2">
          {NAV_LINKS.map((item) => (
            <button
              key={item.sectionId}
              type="button"
              onClick={() => handleSectionNav(item.sectionId)}
              className="relative cursor-pointer rounded-lg px-3.5 py-2 font-display text-base font-bold tracking-wide text-orange-600 transition-colors hover:bg-orange-50/90 hover:text-orange-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => handleSectionNav('contact')}
            className="hidden sm:inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-amber-500 px-4 py-2.5 text-sm font-medium text-white shadow-md shadow-red-600/20 transition-all duration-200 hover:from-red-700 hover:to-amber-600 hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
          >
            <span>Get a Quote</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-red-50 hover:text-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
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
              <button
                type="button"
                onClick={() => handleSectionNav('contact')}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-amber-500 px-4 py-3 text-sm font-medium text-white shadow-sm"
              >
                <span>Get a Quote</span>
                <ArrowRight className="h-4 w-4" />
              </button>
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
