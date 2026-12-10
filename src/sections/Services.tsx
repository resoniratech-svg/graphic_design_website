import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceCard } from '../components/ServiceCard';
import { SERVICES } from '../data/services';

type ServiceGroup =
  | 'All Services'
  | 'Marketing & Signage'
  | 'Identity & Office'
  | 'Events & Hospitality'
  | 'Rapid Print & Finishing';

const SERVICE_GROUPS: { label: ServiceGroup; slugs?: string[] }[] = [
  { label: 'All Services' },
  {
    label: 'Marketing & Signage',
    slugs: [
      'pamphlet-printing',
      'brochure-printing',
      'flex-printing',
      'poster-printing',
      'sticker-printing',
    ],
  },
  {
    label: 'Identity & Office',
    slugs: [
      'id-card-printing',
      'visiting-cards',
      'letterhead-printing',
      'certificate-printing',
      'logo-and-graphic-designing',
    ],
  },
  {
    label: 'Events & Hospitality',
    slugs: ['invitation-cards', 'menu-card-printing'],
  },
  {
    label: 'Rapid Print & Finishing',
    slugs: [
      'rapid-print-and-lamination',
      'program-and-die-cutting',
      'wiro-spiral-binding',
    ],
  },
];

export const Services: React.FC = () => {
  const [activeGroup, setActiveGroup] = useState<ServiceGroup>('All Services');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = useMemo(() => {
    const groupDef = SERVICE_GROUPS.find((g) => g.label === activeGroup);
    const byGroup = groupDef?.slugs
      ? SERVICES.filter((s) => groupDef.slugs!.includes(s.slug))
      : SERVICES;

    const q = searchQuery.trim().toLowerCase();
    if (!q) return byGroup;

    return byGroup.filter(
      (service) =>
        service.title.toLowerCase().includes(q) ||
        service.shortDescription.toLowerCase().includes(q) ||
        service.subServices.some((sub) => sub.toLowerCase().includes(q)) ||
        service.idealFor.some((useCase) => useCase.toLowerCase().includes(q))
    );
  }, [activeGroup, searchQuery]);

  return (
    <section
      id="services"
      className="py-16 sm:py-22 bg-slate-50/90 border-t border-slate-200/70"
    >
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Complete Print Catalog"
          title="Our Printing & Designing Services"
          subtitle="From everyday business essentials and rapid Konica Minolta prints to lamination, die cutting, wiro spiral binding, and large-format branding—explore our 15 specialized solutions."
        />

        {/* User-Friendly Category Tabs + Instant Search */}
        <div className="mb-10 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-3 sm:p-4 shadow-xs">
          <div
            role="group"
            aria-label="Filter printing services by category"
            className="flex flex-wrap items-center gap-1.5 sm:gap-2"
          >
            {SERVICE_GROUPS.map((group) => {
              const isActive = activeGroup === group.label;
              return (
                <button
                  key={group.label}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveGroup(group.label)}
                  className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${
                    isActive
                      ? 'bg-gradient-to-r from-red-600 to-amber-500 text-white shadow-sm shadow-red-600/20'
                      : 'bg-slate-50 text-slate-700 hover:bg-red-50 hover:text-red-700'
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search e.g. visiting card, flex, wiro..."
              aria-label="Search printing services"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/80 pl-10 pr-9 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-red-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-600/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear service search"
                className="cursor-pointer absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-xs">
            <p className="font-display text-lg font-medium text-slate-900">
              No matching services found
            </p>
            <p className="mt-1.5 text-sm text-slate-600">
              Try clearing your filter or search for another print keyword like &ldquo;flex&rdquo;,
              &ldquo;menu&rdquo;, or &ldquo;ID card&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveGroup('All Services');
                setSearchQuery('');
              }}
              className="mt-4 cursor-pointer rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
            >
              Show All 15 Services
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
