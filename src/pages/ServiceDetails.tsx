import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  FileCheck2,
  Layers,
  MessageCircle,
  PackageCheck,
} from 'lucide-react';
import { SERVICES, getServiceBySlug } from '../data/services';
import { buildServiceWhatsAppUrl } from '../config/siteConfig';
import { ServiceCard } from '../components/ServiceCard';
import { ServiceImageSlider } from '../components/ServiceImageSlider';

export const ServiceDetails: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const service = slug ? getServiceBySlug(slug) : undefined;

  if (!service) {
    return (
      <main className="py-24 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto text-center">
        <h1 className="font-display text-3xl font-medium text-slate-900">
          Service Not Found
        </h1>
        <p className="mt-3 text-slate-600">
          We couldn&apos;t find the printing service you were looking for. Explore our complete
          print catalog below.
        </p>
        <Link
          to="/#services"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-red-600 px-6 py-3 text-sm font-semibold text-white hover:bg-red-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Services
        </Link>
      </main>
    );
  }

  const relatedServices = SERVICES.filter((item) => item.id !== service.id).slice(0, 3);

  const handleRequestQuote = () => {
    navigate('/#contact', { state: { selectedService: service.title } });
  };

  return (
    <main className="bg-slate-50 pb-20">
      {/* Top Breadcrumb Bar */}
      <div className="bg-white border-b border-slate-200/80">
        <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm text-slate-500">
            <Link to="/" className="hover:text-red-700 transition-colors font-medium">
              Home
            </Link>
            <span>/</span>
            <Link to="/#services" className="hover:text-red-700 transition-colors font-medium">
              Services
            </Link>
            <span>/</span>
            <span className="font-semibold text-slate-900">{service.title}</span>
          </nav>

          <Link
            to="/#services"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-red-700 hover:text-red-900"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>All Services</span>
          </Link>
        </div>
      </div>

      {/* Hero Details Split */}
      <section className="bg-white border-b border-slate-200/80 py-10 sm:py-16">
        <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Image Showcase */}
            <div className="lg:col-span-6">
              <ServiceImageSlider
                key={service.id}
                title={service.title}
                slides={
                  service.gallery && service.gallery.length > 0
                    ? service.gallery
                    : [{ src: service.image, alt: service.imageAlt }]
                }
              />
            </div>

            {/* Service Overview & CTAs */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3.5 py-1 text-xs font-semibold text-red-700 border border-red-200">
                  <Clock className="h-3.5 w-3.5" />
                  Turnaround: {service.turnaround}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3.5 py-1 text-xs font-semibold text-amber-800 border border-amber-200">
                  <PackageCheck className="h-3.5 w-3.5" />
                  Min. Order: {service.minOrder}
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-slate-900">
                {service.title}
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-slate-600">
                {service.fullDescription}
              </p>

              {/* Included Options */}
              <div>
                <h2 className="text-xs font-medium uppercase tracking-wider text-slate-500 mb-3">
                  Available Formats &amp; Variants
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {service.subServices.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2.5 text-sm font-medium text-slate-800"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-red-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <a
                  href={buildServiceWhatsAppUrl(service.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-emerald-600/20 transition-all hover:bg-emerald-600 hover:-translate-y-0.5"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>Enquire for {service.title}</span>
                </a>

                <button
                  type="button"
                  onClick={handleRequestQuote}
                  className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-amber-500 px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-md transition-all hover:from-red-700 hover:to-amber-600 hover:-translate-y-0.5"
                >
                  <span>Fill Quote Form</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications & Ideal Use Cases */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 rounded-2xl border border-slate-200/85 bg-white p-6 sm:p-8 shadow-xs">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-red-700">
                <Layers className="h-5 w-5" />
              </div>
              <h2 className="font-display text-xl font-medium text-slate-900">
                Print Specifications &amp; Finishes
              </h2>
            </div>

            <dl className="divide-y divide-slate-100">
              {service.specifications.map((spec) => (
                <div
                  key={spec.label}
                  className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4"
                >
                  <dt className="text-sm font-semibold text-slate-900">{spec.label}</dt>
                  <dd className="text-sm text-slate-600 sm:col-span-2">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-4 rounded-2xl border border-slate-200/85 bg-white p-6 sm:p-8 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                  <FileCheck2 className="h-5 w-5" />
                </div>
                <h2 className="font-display text-xl font-medium text-slate-900">
                  Ideal For
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {service.idealFor.map((useCase) => (
                  <span
                    key={useCase}
                    className="rounded-full border border-red-100 bg-red-50/70 px-3.5 py-1.5 text-xs font-semibold text-red-800"
                  >
                    {useCase}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 rounded-xl bg-slate-50 border border-slate-200/80 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Need Custom Design Help?
              </p>
              <p className="mt-1 text-sm text-slate-700">
                Don&apos;t have print-ready artwork yet? Our graphic designers can create a custom
                layout for your {service.title.toLowerCase()} order.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="pt-4">
        <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-2xl font-medium text-slate-900">
              Explore More Print Services
            </h2>
            <Link
              to="/#services"
              className="text-sm font-semibold text-red-700 hover:text-red-900 inline-flex items-center gap-1"
            >
              <span>View All 15</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedServices.map((rel) => (
              <ServiceCard key={rel.id} service={rel} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
