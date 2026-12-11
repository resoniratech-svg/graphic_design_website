import React from 'react';
import { Hero } from '../sections/Hero';
import { ServiceSpotlight } from '../sections/ServiceSpotlight';
import { Services } from '../sections/Services';
import { WhyChooseUs } from '../sections/WhyChooseUs';
import { HowItWorks } from '../sections/HowItWorks';
import { CTA } from '../sections/CTA';
import { About } from '../sections/About';
import { Contact } from '../sections/Contact';

export const Home: React.FC = () => {
  return (
    <main>
      <Hero />
      <Services />
      <ServiceSpotlight />
      <WhyChooseUs />
      <HowItWorks />
      <CTA />
      <About />
      <Contact />
    </main>
  );
};
