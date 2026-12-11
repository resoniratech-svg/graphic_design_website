import React from 'react';
import {
  Award,
  BadgeDollarSign,
  Clock,
  HeartHandshake,
  Paintbrush,
  SlidersHorizontal,
} from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';

const HIGHLIGHTS = [
  {
    icon: Award,
    title: 'Latest Technology & High Quality',
    description:
      'Konica Minolta production digital presses and calibrated printing deliver sharp typography, rich color accuracy, and crisp finishing.',
    accent: 'from-red-600 to-amber-500',
    tint: 'bg-red-50 text-red-700 border-red-100',
  },
  {
    icon: BadgeDollarSign,
    title: 'Low & Affordable Pricing',
    description:
      'Transparent, budget-friendly rates for both rapid short-run prints and bulk commercial orders without hidden charges.',
    accent: 'from-amber-500 to-red-600',
    tint: 'bg-amber-50 text-amber-700 border-amber-200/80',
  },
  {
    icon: Paintbrush,
    title: 'Creative Graphic Designing',
    description:
      'Design that inspires—our designers craft print-ready layouts, brand identities, and eye-catching marketing visuals.',
    accent: 'from-red-600 to-slate-900',
    tint: 'bg-red-50 text-red-700 border-red-100',
  },
  {
    icon: Clock,
    title: 'High Speed & Fast Delivery',
    description:
      'Send your file by Email or WhatsApp and take your print fast—rapid turnaround with reliable speed delivery.',
    accent: 'from-amber-500 to-amber-600',
    tint: 'bg-amber-50 text-amber-700 border-amber-200/80',
  },
  {
    icon: SlidersHorizontal,
    title: 'In-House Finishing & Die Cutting',
    description:
      'Complete in-house lamination, programming cutting machine trims, half & small die cutting, and wiro spiral binding.',
    accent: 'from-red-600 to-rose-700',
    tint: 'bg-red-50 text-red-700 border-red-100',
  },
  {
    icon: HeartHandshake,
    title: 'Customer Satisfaction',
    description:
      'Dedicated human proof checks before every print run and friendly support from initial concept to finished delivery.',
    accent: 'from-amber-500 to-red-600',
    tint: 'bg-amber-50 text-amber-700 border-amber-200/80',
  },
];

export const WhyChooseUs: React.FC = () => {
  return (
    <section
      id="why-choose-us"
      className="py-16 sm:py-22 bg-gradient-to-br from-amber-100/75 via-orange-50/70 to-rose-100/70 bg-animated-pastel border-t border-amber-200/60"
    >
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Craftsmanship That Elevates Every Print"
          subtitle="From boutique custom invitations to high-volume corporate campaigns, every project receives studio-grade design care and strict quality control."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group relative rounded-2xl border border-slate-200/85 bg-slate-50/60 p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:border-red-200 hover:shadow-xl hover:shadow-red-900/5"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border ${item.tint} transition-transform duration-300 group-hover:scale-105`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="font-display text-xs font-medium tracking-widest text-slate-300 group-hover:text-red-500 transition-colors">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="font-display text-lg font-medium text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
                <div
                  aria-hidden="true"
                  className={`mt-5 h-0.5 w-10 rounded-full bg-gradient-to-r ${item.accent} opacity-50 transition-all duration-300 group-hover:w-16 group-hover:opacity-100`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
