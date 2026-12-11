import React from 'react';
import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/siteConfig';

export const CTA: React.FC = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="py-14 sm:py-20 bg-gradient-to-br from-amber-100/65 via-rose-100/60 to-sky-100/60 bg-animated-pastel">
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-red-950 to-slate-900 px-6 py-12 sm:px-12 sm:py-16 shadow-2xl shadow-red-950/20">
          {/* Subtle decorative radial lights */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-amber-400/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-red-500/25 blur-3xl"
          />

          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-amber-200 border border-white/15 mb-5">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              Fast Quotes &amp; Custom Print Runs
            </span>

            <h2 className="font-display text-2xl sm:text-4xl font-medium tracking-tight text-white leading-tight">
              Ready to Make Your Ideas Stand Out?
            </h2>

            <p className="mt-4 text-base sm:text-lg text-slate-200/90 leading-relaxed max-w-2xl mx-auto">
              Let&apos;s create something amazing together. Contact us today for customized printing
              and graphic design solutions.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={scrollToContact}
                className="w-full sm:w-auto cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm sm:text-base font-medium text-slate-900 shadow-lg transition-all duration-200 hover:bg-amber-50 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Contact</span>
                <ArrowRight className="h-4 w-4 text-red-600" />
              </button>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-7 py-3.5 text-sm sm:text-base font-medium text-white shadow-lg shadow-emerald-600/25 transition-all duration-200 hover:bg-emerald-600 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
              >
                <MessageCircle className="h-5 w-5" />
                <span>WhatsApp Now</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
