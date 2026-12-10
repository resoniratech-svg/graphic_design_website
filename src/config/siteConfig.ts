export interface SiteConfig {
  businessName: string;
  shortName: string;
  tagline: string;
  description: string;
  establishedYear: string;
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    /** Digits only with country code (no '+' or spaces), e.g., '919949936381' */
    whatsappNumber: string;
    whatsappDisplay: string;
    email: string;
    addressLine1: string;
    addressLine2: string;
    hours: string;
    mapEmbedUrl: string;
    mapDirectionsUrl: string;
  };
  whatsappDefaults: {
    generalMessage: string;
  };
  social: {
    instagram: string;
    facebook: string;
    linkedin: string;
    behance: string;
  };
}

export const siteConfig: SiteConfig = {
  businessName: 'Omsai Graphics',
  shortName: 'Omsai Graphics',
  tagline: 'Rapid Print Service • Design that Inspires',
  description:
    'Omsai Graphics in Karimnagar delivers high-speed Konica Minolta digital printing, lamination, programming paper cutting, half & small die cutting, wiro spiral binding, and custom graphic design.',
  establishedYear: '2016',
  contact: {
    phoneDisplay: '+91 99499 36381',
    phoneHref: 'tel:+919949936381',
    whatsappNumber: '919949936381',
    whatsappDisplay: '+91 99499 36381',
    email: 'omsaigraphics18@gmail.com',
    addressLine1: '# 4-6-56/2, Dwarakanagar, Near III Town Police Station',
    addressLine2: 'Shastri Road, Karimnagar, Telangana',
    hours: 'Mon – Sat: 9:30 AM – 8:30 PM',
    mapEmbedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=79.1150%2C18.4280%2C79.1420%2C18.4490&layer=mapnik',
    mapDirectionsUrl:
      'https://maps.google.com/?q=Dwarakanagar+Shastri+Road+Karimnagar',
  },
  whatsappDefaults: {
    generalMessage:
      'Hello Omsai Graphics, I am interested in your printing services. I would like to know more about your pricing and rapid print services.',
  },
  social: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    linkedin: 'https://linkedin.com',
    behance: 'https://behance.net',
  },
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage?.trim() || siteConfig.whatsappDefaults.generalMessage;
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildServiceWhatsAppUrl(serviceName: string, extraNote?: string): string {
  const note = extraNote ? ` ${extraNote}` : '';
  const message = `Hello ${siteConfig.shortName}, I am interested in your *${serviceName}* service. Please share pricing, paper/material options, and turnaround details.${note}`;
  return buildWhatsAppUrl(message);
}

export interface QuoteEnquiryPayload {
  name: string;
  phone: string;
  email: string;
  service: string;
  quantity: string;
  message: string;
}

export function buildQuoteWhatsAppUrl(payload: QuoteEnquiryPayload): string {
  const lines = [
    `*New Printing & Design Quote Request — ${siteConfig.businessName}*`,
    `• *Name:* ${payload.name}`,
    `• *Phone:* ${payload.phone}`,
    payload.email ? `• *Email:* ${payload.email}` : null,
    `• *Service:* ${payload.service}`,
    payload.quantity ? `• *Estimated Quantity:* ${payload.quantity}` : null,
    payload.message ? `• *Requirements:* ${payload.message}` : null,
  ].filter(Boolean);

  return buildWhatsAppUrl(lines.join('\n'));
}
