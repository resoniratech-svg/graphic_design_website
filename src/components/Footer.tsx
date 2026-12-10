import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Palette,
  Phone,
} from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import omsaiLogo from '../assets/images/omsai-logo.png';

const QUICK_LINKS = [
  { label: 'Home', sectionId: 'home' },
  { label: 'All Services', sectionId: 'services' },
  { label: 'Why Choose Us', sectionId: 'why-choose-us' },
  { label: 'Portfolio', sectionId: 'portfolio' },
  { label: 'How It Works', sectionId: 'how-it-works' },
  { label: 'About Us', sectionId: 'about' },
  { label: 'Contact Us', sectionId: 'contact' },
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
    <footer className="relative bg-slate-950 text-slate-300 border-t border-slate-800/80 overflow-hidden">
      {/* Subtle warm red/gold ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-48 w-[42rem] rounded-full bg-gradient-to-r from-red-600/20 via-amber-400/15 to-red-600/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center">
              <div className="flex items-center justify-center rounded-xl bg-gradient-to-r from-red-600 to-red-700 px-4 py-2 shadow-lg shadow-red-700/30">
                <img
                  src={omsaiLogo}
                  alt="Omsai Graphics — Design that Inspire"
                  className="h-13 sm:h-14 w-auto object-contain"
                />
              </div>
            </Link>

            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              {siteConfig.description}
            </p>

            {/* Social Media Icons */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/90 text-slate-400 transition-colors hover:border-red-500/60 hover:bg-red-600/20 hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/90 text-slate-400 transition-colors hover:border-amber-400/60 hover:bg-amber-500/20 hover:text-white"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Connect on LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/90 text-slate-400 transition-colors hover:border-amber-400/60 hover:bg-amber-500/20 hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.social.behance}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View design showcase on Behance"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/90 text-slate-400 transition-colors hover:border-red-500/60 hover:bg-red-600/20 hover:text-white"
              >
                <Palette className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.sectionId}>
                  <button
                    type="button"
                    onClick={() => handleSectionClick(link.sectionId)}
                    className="cursor-pointer text-slate-400 transition-colors hover:text-amber-300"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services List */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FEATURED_SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-slate-400 transition-colors hover:text-amber-300"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
                <span>
                  {siteConfig.contact.addressLine1}
                  <br />
                  {siteConfig.contact.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-amber-400 shrink-0" />
                <a
                  href={siteConfig.contact.phoneHref}
                  className="hover:text-white transition-colors"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="h-4 w-4 text-emerald-400 shrink-0" />
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp: {siteConfig.contact.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-red-400 shrink-0" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-amber-400 shrink-0" />
                <span>{siteConfig.contact.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-slate-800/90 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.businessName}. All rights reserved.
          </p>
          <p className="text-slate-400">
            Rapid Print Service • Design that Inspires
          </p>
        </div>
      </div>
    </footer>
  );
};
