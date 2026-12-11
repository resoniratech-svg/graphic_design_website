import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ChevronRight,
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Palette,
  Phone,
  Sparkles,
} from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import omsaiLogo from '../assets/images/omsai-logo.png';

const QUICK_LINKS = [
  { label: 'Home', sectionId: 'home' },
  { label: 'All Services', sectionId: 'services' },
  { label: 'Why Choose Us', sectionId: 'why-choose-us' },
  { label: 'How It Works', sectionId: 'how-it-works' },
  { label: 'About Us', sectionId: 'about' },
  { label: 'Contact', sectionId: 'contact' },
];

const FEATURED_SERVICES = [
  { label: 'Pamphlet Printing', slug: 'pamphlet-printing' },
  { label: 'Brochure Printing', slug: 'brochure-printing' },
  { label: 'ID Card Printing', slug: 'id-card-printing' },
  { label: 'Flex Printing', slug: 'flex-printing' },
  { label: 'Visiting Cards', slug: 'visiting-cards' },
  { label: 'Invitation Cards', slug: 'invitation-cards' },
  { label: 'Rapid Print & Lamination', slug: 'rapid-print-and-lamination' },
];

export const Footer: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionClick = (sectionId: string) => {
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="relative bg-gradient-to-br from-rose-200/80 via-amber-100/85 to-sky-200/80 bg-animated-pastel text-slate-700 overflow-hidden border-t border-white/70">
      {/* Flowing curved SVG wave accent replacing straight top line */}
      <div className="relative z-10 w-full overflow-hidden leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 56"
          preserveAspectRatio="none"
          className="block h-8 sm:h-12 w-full"
        >
          <defs>
            <linearGradient id="footerWaveStroke" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
              <stop offset="22%" stopColor="#38bdf8" stopOpacity="0.65" />
              <stop offset="48%" stopColor="#f43f5e" stopOpacity="0.7" />
              <stop offset="75%" stopColor="#f59e0b" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,0 L1440,0 L1440,18 C1180,52 920,4 720,24 C500,46 240,6 0,30 Z"
            fill="rgba(255,255,255,0.58)"
          />
          <path
            d="M0,30 C240,6 500,46 720,24 C920,4 1180,52 1440,18"
            fill="none"
            stroke="url(#footerWaveStroke)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Subtle graphic-design dot pattern & animated pastel color orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage: 'radial-gradient(rgba(15, 23, 42, 0.08) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-20 h-72 w-72 rounded-full bg-rose-300/45 blur-3xl animate-orb-float"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 h-64 w-[38rem] rounded-full bg-amber-200/45 blur-3xl animate-orb-drift"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-20 h-72 w-72 rounded-full bg-sky-300/45 blur-3xl animate-orb-float"
      />

      <div className="relative z-10 mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8 pt-5 sm:pt-7 pb-8">
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:gap-8 lg:grid-cols-12 items-start">
          {/* Brand Showcase Card */}
          <div className="col-span-2 lg:col-span-4 rounded-2xl bg-white/75 backdrop-blur-md border border-white/90 p-6 shadow-lg shadow-rose-950/5 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <div className="flex items-center justify-center rounded-xl bg-gradient-to-r from-red-600 to-red-700 px-3.5 py-2 shadow-md shadow-red-600/20 transition-transform duration-200 group-hover:scale-105">
                <img
                  src={omsaiLogo}
                  alt="Omsai Graphics — Design that Inspire"
                  className="h-11 sm:h-12 w-auto object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-lg sm:text-xl font-bold uppercase tracking-wide text-slate-900 whitespace-nowrap leading-tight">
                  OMSAI <span className="text-red-600">GRAPHICS</span>
                </span>
                <span className="text-[11px] font-medium tracking-wider uppercase text-amber-700">
                  Design that Inspires
                </span>
              </div>
            </Link>

            <p className="text-sm leading-relaxed text-slate-600">
              {siteConfig.description}
            </p>

            <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-50 via-amber-50 to-sky-50 border border-rose-200/70 px-3.5 py-1.5 text-xs font-medium text-slate-700">
              <Sparkles className="h-3.5 w-3.5 text-red-600 shrink-0" />
              <span>Konica Minolta Rapid Press Studio</span>
            </div>

            {/* Social Media Icons */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-rose-200/80 bg-rose-50/80 text-rose-600 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-rose-600 hover:text-white hover:border-rose-600"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-200/80 bg-sky-50/80 text-sky-600 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-sky-600 hover:text-white hover:border-sky-600"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Connect on LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-200/80 bg-indigo-50/80 text-indigo-600 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-indigo-600 hover:text-white hover:border-indigo-600"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.social.behance}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View design showcase on Behance"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-200/80 bg-amber-50/80 text-amber-700 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-amber-500 hover:text-white hover:border-amber-500"
              >
                <Palette className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-span-1 lg:col-span-2 lg:pt-2">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-900">
              Quick Links
            </h3>
            <div className="mt-1.5 mb-4 h-1 w-10 rounded-full bg-gradient-to-r from-red-500 to-amber-400" />
            <ul className="space-y-2.5 text-[13px] sm:text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.sectionId}>
                  <button
                    type="button"
                    onClick={() => handleSectionClick(link.sectionId)}
                    className="group inline-flex items-center gap-1.5 cursor-pointer font-medium text-slate-700 transition-all duration-200 hover:text-red-600 hover:translate-x-1 text-left"
                  >
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-red-500/70 transition-transform group-hover:translate-x-0.5 group-hover:text-red-600" />
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services List */}
          <div className="col-span-1 lg:col-span-3 lg:pt-2">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-900">
              Our Services
            </h3>
            <div className="mt-1.5 mb-4 h-1 w-10 rounded-full bg-gradient-to-r from-sky-500 to-indigo-500" />
            <ul className="space-y-2.5 text-[13px] sm:text-sm">
              {FEATURED_SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="group inline-flex items-center gap-1.5 font-medium text-slate-700 transition-all duration-200 hover:text-red-600 hover:translate-x-1"
                  >
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-sky-500/80 transition-transform group-hover:translate-x-0.5 group-hover:text-red-600" />
                    <span>{service.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information Card */}
          <div className="col-span-2 lg:col-span-3 rounded-2xl bg-white/75 backdrop-blur-md border border-white/90 p-6 shadow-lg shadow-sky-950/5">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-900">
              Contact
            </h3>
            <div className="mt-1.5 mb-4 h-1 w-10 rounded-full bg-gradient-to-r from-emerald-500 to-sky-500" />
            <ul className="space-y-3.5 text-sm text-slate-700">
              <li className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-100 text-red-600 mt-0.5">
                  <MapPin className="h-4 w-4" />
                </span>
                <span className="leading-snug">
                  {siteConfig.contact.addressLine1}
                  <br />
                  {siteConfig.contact.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-700">
                  <Phone className="h-4 w-4" />
                </span>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="font-medium hover:text-red-600 transition-colors"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600">
                  <MessageCircle className="h-4 w-4" />
                </span>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium hover:text-emerald-700 transition-colors"
                >
                  WhatsApp: {siteConfig.contact.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-rose-100 text-rose-600">
                  <Mail className="h-4 w-4" />
                </span>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-red-600 transition-colors break-all"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-100 text-sky-600">
                  <Clock className="h-4 w-4" />
                </span>
                <span>{siteConfig.contact.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Print-Studio Color Bar */}
        <div className="mt-10 rounded-2xl bg-white/70 backdrop-blur-sm border border-white/90 px-5 py-3.5 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-medium text-slate-600">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.businessName}. All rights reserved.
          </p>

          {/* CMYK Graphic Design Swatches */}
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-sky-500 shadow-2xs" />
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500 shadow-2xs" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400 shadow-2xs" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-800 shadow-2xs" />
          </div>

          <p className="text-slate-700">
            Rapid Print Service • <span className="text-red-600 font-semibold">Design that Inspires</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
