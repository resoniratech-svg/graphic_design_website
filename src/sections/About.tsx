import React from 'react';
import { CheckCircle2, Palette, Printer, ShieldCheck, Sparkles } from 'lucide-react';
import aboutStudioImg from '../assets/images/about-studio.svg';
import { siteConfig } from '../config/siteConfig';

/**
 * Editable About Us content configuration.
 * Update headlines, paragraphs, pillars, or metrics here anytime.
 */
const ABOUT_CONTENT = {
  eyebrow: 'About Omsai Graphics',
  title: 'Rapid Print Service & Design That Inspires in Karimnagar',
  lead: `${siteConfig.businessName}, located at Dwarakanagar on Shastri Road in Karimnagar, is your one-stop destination for rapid digital printing, creative graphic design, and complete post-press finishing.`,
  body: 'Equipped with the latest Konica Minolta production technology, automated programming cutting machines, lamination systems, half & small die cutting, and wiro spiral binding, we combine high speed and low pricing with uncompromised print quality. Simply send your files via Email or WhatsApp and pick up your prints without delay.',
  pillars: [
    {
      icon: Palette,
      title: 'Creative Design Solutions',
      text: 'Custom logos, pamphlets, visiting cards, wedding invitations, and print-ready artwork crafted in-house.',
    },
    {
      icon: Printer,
      title: 'High-Speed Konica Minolta Press',
      text: 'Latest digital production printing for crisp color accuracy, rapid turnaround, and speed delivery.',
    },
    {
      icon: Sparkles,
      title: 'Complete Finishing Under One Roof',
      text: 'Thermal lamination, programming cutting, half & small die cutting, and wiro spiral binding.',
    },
    {
      icon: ShieldCheck,
      title: 'Send Mail or WhatsApp — Take Print',
      text: 'Share files directly at omsaigraphics18@gmail.com or +91 99499 36381 for fast, hassle-free printing.',
    },
  ],
  stats: [
    { value: 'High Speed', label: 'Rapid Print Desk' },
    { value: '15,000+', label: 'Orders Delivered' },
    { value: 'Low Price', label: 'Direct Press Rates' },
  ],
};

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="py-16 sm:py-22 bg-gradient-to-br from-orange-100/70 via-amber-100/60 to-sky-100/70 bg-animated-pastel border-t border-amber-200/60"
    >
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Visual Column */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative rounded-3xl border border-slate-200/80 bg-white p-2.5 sm:p-3 shadow-xl shadow-slate-900/8">
              <div className="overflow-hidden rounded-2xl bg-slate-100 aspect-[3/2]">
                <img
                  src={aboutStudioImg}
                  alt="Omsai Graphics commercial printing calibration sheet, Konica Minolta press workflow, and finishing services"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Studio Metrics Strip */}
              <div className="mt-3 grid grid-cols-3 gap-2 rounded-2xl bg-gradient-to-r from-red-600 via-red-700 to-amber-500 p-4 text-white">
                {ABOUT_CONTENT.stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="font-display text-lg sm:text-2xl font-medium">{stat.value}</p>
                    <p className="text-[11px] sm:text-xs text-amber-100 font-normal">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Narrative Column */}
          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-red-50 px-3.5 py-1 text-xs font-medium tracking-wider uppercase text-red-700 border border-red-200/80 mb-3">
                <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
                {ABOUT_CONTENT.eyebrow}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-medium tracking-tight text-slate-900 leading-tight">
                {ABOUT_CONTENT.title}
              </h2>
            </div>

            <p className="text-base font-medium text-slate-800 leading-relaxed">
              {ABOUT_CONTENT.lead}
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {ABOUT_CONTENT.body}
            </p>

            {/* Four Core Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {ABOUT_CONTENT.pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs transition-colors hover:border-red-200"
                  >
                    <div className="flex items-center gap-2.5 mb-2">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-700">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="font-display text-sm font-medium text-slate-900">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-xs leading-relaxed text-slate-600">{pillar.text}</p>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-slate-700 pt-1">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>Walk-in design consultations, sample paper checks, and bulk corporate billing available.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
