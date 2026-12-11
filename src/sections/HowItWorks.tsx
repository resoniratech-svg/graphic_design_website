import React from 'react';
import { CheckCircle2, FileText, Layers, Truck } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';

const STEPS = [
  {
    number: '01',
    icon: Layers,
    title: 'Choose Your Service',
    description:
      'Browse our printing and graphic design catalog and pick the product, size, and finish that matches your goal.',
  },
  {
    number: '02',
    icon: FileText,
    title: 'Share Your Requirements',
    description:
      'Send your content, logo, dimensions, and quantity via our quick WhatsApp enquiry form or upload-ready brief.',
  },
  {
    number: '03',
    icon: CheckCircle2,
    title: 'Approve Your Design',
    description:
      'Review a crisp digital proof prepared by our designers. Request refinements until every color and margin is exact.',
  },
  {
    number: '04',
    icon: Truck,
    title: 'Get Your Printing Delivered',
    description:
      'We print, trim, laminate, and package your order with care—ready for studio pickup or swift doorstep delivery.',
  },
];

export const HowItWorks: React.FC = () => {
  return (
    <section
      id="how-it-works"
      className="py-16 sm:py-22 bg-gradient-to-r from-rose-100/70 via-amber-100/75 to-emerald-100/65 bg-animated-pastel border-y border-amber-200/60"
    >
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Simple Workflow"
          title="How It Works"
          subtitle="Four straightforward steps from your initial concept to finished prints in your hands."
        />

        <div className="relative">
          {/* Desktop horizontal connector line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-red-200 via-amber-300 to-red-200"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="relative flex flex-col items-start lg:items-center lg:text-center rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-red-200"
                >
                  {/* Step Icon Circle */}
                  <div className="relative z-10 mb-5 flex items-center gap-3 lg:flex-col">
                    <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-red-600 to-amber-500 text-white shadow-md shadow-red-600/20">
                      <Icon className="h-6 w-6" />
                      <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-[11px] font-medium text-white ring-2 ring-white">
                        {index + 1}
                      </span>
                    </div>
                  </div>

                  <span className="text-xs font-medium tracking-widest uppercase text-red-600 mb-1">
                    Step {step.number}
                  </span>
                  <h3 className="font-display text-lg font-medium text-slate-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
