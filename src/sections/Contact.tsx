import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { SERVICES } from '../data/services';
import {
  buildQuoteWhatsAppUrl,
  buildWhatsAppUrl,
  siteConfig,
} from '../config/siteConfig';

interface FormState {
  name: string;
  phone: string;
  email: string;
  service: string;
  quantity: string;
  message: string;
}

export const Contact: React.FC = () => {
  const location = useLocation();
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    service: SERVICES[0].title,
    quantity: '',
    message: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Pre-fill selected service if navigated from a ServiceDetails page
  useEffect(() => {
    const stateService = (location.state as { selectedService?: string } | null)?.selectedService;
    const params = new URLSearchParams(location.search);
    const queryService = params.get('service');
    const chosen = stateService || queryService;

    if (chosen) {
      setForm((prev) => ({ ...prev, service: chosen }));
    }
  }, [location.state, location.search]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name.trim() || !form.phone.trim()) {
      setError('Please enter your name and phone number so we can send your quote.');
      return;
    }

    const whatsappUrl = buildQuoteWhatsAppUrl({
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      service: form.service,
      quantity: form.quantity.trim(),
      message: form.message.trim(),
    });

    setGeneratedUrl(whatsappUrl);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyBrief = async () => {
    const text = [
      `New Printing & Design Quote Request`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.email ? `Email: ${form.email}` : null,
      `Service: ${form.service}`,
      form.quantity ? `Quantity: ${form.quantity}` : null,
      form.message ? `Requirements: ${form.message}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-22 bg-gradient-to-br from-rose-100/70 via-amber-50/80 to-sky-100/65 bg-animated-pastel border-t border-rose-200/60"
    >
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Request a Quote or Visit Our Studio"
          subtitle="Share your printing specifications below to start an instant prefilled WhatsApp quote conversation with our print desk."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Contact Details + Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-slate-200/85 bg-white/95 shadow-sm p-6 space-y-5">
              <h3 className="font-display text-lg font-medium text-slate-900">
                Studio Contact Details
              </h3>

              <div className="space-y-4 text-sm">
                <a
                  href={siteConfig.contact.phoneHref}
                  className="flex items-start gap-3.5 rounded-xl bg-white p-3.5 border border-slate-200/80 transition-colors hover:border-red-300"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-700">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Phone Number
                    </p>
                    <p className="font-semibold text-slate-900 mt-0.5">
                      {siteConfig.contact.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 rounded-xl bg-white p-3.5 border border-slate-200/80 transition-colors hover:border-emerald-300"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      WhatsApp Desk
                    </p>
                    <p className="font-semibold text-slate-900 mt-0.5">
                      {siteConfig.contact.whatsappDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-start gap-3.5 rounded-xl bg-white p-3.5 border border-slate-200/80 transition-colors hover:border-amber-300"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Email Address
                    </p>
                    <p className="font-semibold text-slate-900 mt-0.5 break-all">
                      {siteConfig.contact.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 rounded-xl bg-white p-3.5 border border-slate-200/80">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-700">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Business Address
                    </p>
                    <p className="font-medium text-slate-800 mt-0.5 leading-relaxed">
                      {siteConfig.contact.addressLine1}
                      <br />
                      {siteConfig.contact.addressLine2}
                    </p>
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-500">
                      <Clock className="h-3.5 w-3.5 text-amber-600" />
                      {siteConfig.contact.hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Embed Placeholder */}
            <div className="overflow-hidden rounded-2xl border border-slate-200/85 bg-slate-100 shadow-xs">
              <div className="relative aspect-[16/10] w-full">
                <iframe
                  title="Omsai Graphics Studio Location Map — Karimnagar"
                  src={siteConfig.contact.mapEmbedUrl}
                  loading="lazy"
                  className="h-full w-full border-0"
                />
              </div>
              <div className="flex items-center justify-between bg-white px-4 py-3 border-t border-slate-200/80 text-xs">
                <span className="font-medium text-slate-600">
                  {siteConfig.contact.addressLine2}
                </span>
                <a
                  href={siteConfig.contact.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-red-700 hover:text-red-900"
                >
                  <span>Directions</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: WhatsApp Quote Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200/85 bg-white p-6 sm:p-8 shadow-xl shadow-slate-900/5">
              <div className="mb-6">
                <h3 className="font-display text-xl sm:text-2xl font-medium text-slate-900">
                  Quick Quotation Form
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Fill in your project details below. Clicking submit opens WhatsApp directly with
                  your formatted enquiry—no account or form storage needed.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Customer Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="quote-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="e.g., Priya Nair"
                      className="w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-red-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-600/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Phone Number <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="quote-phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="e.g., +91 98765 43210"
                      className="w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-red-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-600/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="quote-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="quote-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-red-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-600/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-quantity"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Quantity
                    </label>
                    <input
                      id="quote-quantity"
                      name="quantity"
                      type="text"
                      value={form.quantity}
                      onChange={handleChange}
                      placeholder="e.g., 500 copies / 20 sq. ft."
                      className="w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-red-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-600/20"
                    />
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {['100 pcs', '250 pcs', '500 pcs', '1,000 pcs'].map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setForm((prev) => ({ ...prev, quantity: preset }))}
                          className={`cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                            form.quantity === preset
                              ? 'bg-red-600 text-white'
                              : 'bg-slate-100 text-slate-600 hover:bg-red-50 hover:text-red-700'
                          }`}
                        >
                          {preset}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-service"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                  >
                    Select Service <span className="text-rose-500">*</span>
                  </label>
                  <select
                    id="quote-service"
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 transition-colors focus:border-red-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-600/20"
                  >
                    {SERVICES.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                    <option value="Custom Printing & Designing Solution">
                      Custom Printing &amp; Designing Solution
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="quote-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                  >
                    Message / Requirements
                  </label>
                  <textarea
                    id="quote-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us your preferred paper GSM, size, single/double-sided print, lamination, or whether you need graphic design assistance..."
                    className="w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-red-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-600/20 resize-y"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700"
                  >
                    {error}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="cursor-pointer inline-flex flex-1 items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-red-600 to-amber-500 px-6 py-3.5 text-sm sm:text-base font-medium text-white shadow-lg shadow-red-600/20 transition-all duration-200 hover:from-red-700 hover:to-amber-600 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Quote Request via WhatsApp</span>
                  </button>
                </div>
              </form>

              {/* Post-submit helper if browser blocked popup or user wants to copy */}
              {generatedUrl && (
                <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-emerald-950 animate-fade-in-up">
                  <p className="font-semibold text-emerald-900">
                    Your prefilled WhatsApp quote message is ready!
                  </p>
                  <p className="mt-1 text-xs text-emerald-800">
                    If WhatsApp did not open automatically in a new tab, use the direct button or
                    copy the message text below.
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2.5">
                    <a
                      href={generatedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Open WhatsApp Now
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-white px-3.5 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy Enquiry Text
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
