import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceCard } from '../components/ServiceCard';
import { SERVICES } from '../data/services';

export const Services: React.FC = () => {
  const [selectedSlug, setSelectedSlug] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = useMemo(() => {
    const byService =
      selectedSlug === 'all'
        ? SERVICES
        : SERVICES.filter((service) => service.slug === selectedSlug);

    const q = searchQuery.trim().toLowerCase();
    if (!q) return byService;

    return byService.filter(
      (service) =>
        service.title.toLowerCase().includes(q) ||
        service.shortDescription.toLowerCase().includes(q) ||
        service.subServices.some((sub) => sub.toLowerCase().includes(q)) ||
        service.idealFor.some((useCase) => useCase.toLowerCase().includes(q))
    );
  }, [selectedSlug, searchQuery]);

  const handleSelectService = (slug: string) => {
    setSelectedSlug(slug);
  };

  return (
    <section
      id="services"
      className="py-16 sm:py-22 bg-gradient-to-br from-rose-100/80 via-amber-100/65 to-sky-100/75 bg-animated-pastel border-t border-rose-200/60"
    >
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Complete Print Catalog"
          title="Our Printing & Designing Services"
          subtitle="From everyday business essentials and rapid Konica Minolta prints to lamination, die cutting, wiro spiral binding, and large-format branding—explore our 15 specialized solutions."
        />

        {/* All Service Name Filter Pills (Matching Clean Rounded-Full Pill Bar) */}
        <div
          role="group"
          aria-label="Filter printing services by service name"
          className="mb-6 flex flex-wrap items-center justify-center gap-2"
        >
          <button
            type="button"
            aria-pressed={selectedSlug === 'all'}
            onClick={() => handleSelectService('all')}
            className={`cursor-pointer rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${
              selectedSlug === 'all'
                ? 'bg-gradient-to-r from-red-600 to-amber-500 text-white shadow-md shadow-red-600/20'
                : 'bg-white text-slate-700 border border-slate-200 hover:border-red-300 hover:text-red-700'
            }`}
          >
            All
          </button>

          {SERVICES.map((service) => {
            const isActive = selectedSlug === service.slug;
            return (
              <button
                key={service.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleSelectService(service.slug)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${
                  isActive
                    ? 'bg-gradient-to-r from-red-600 to-amber-500 text-white shadow-md shadow-red-600/20'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-red-300 hover:text-red-700'
                }`}
              >
                {service.title}
              </button>
            );
          })}
        </div>

        {/* Centered Keyword Search Bar */}
        <div className="mb-10 mx-auto max-w-md relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (selectedSlug !== 'all' && e.target.value.trim()) {
                setSelectedSlug('all');
              }
            }}
            placeholder="Search e.g. visiting card, flex, wiro..."
            aria-label="Search printing services"
            className="w-full rounded-full border border-slate-200 bg-white/95 pl-11 pr-10 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-xs transition-colors focus:border-red-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-600/20"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear service search"
              className="cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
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
                setSelectedSlug('all');
                setSearchQuery('');
              }}
              className="mt-4 cursor-pointer rounded-xl bg-red-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-red-700"
            >
              Show All {SERVICES.length} Services
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
