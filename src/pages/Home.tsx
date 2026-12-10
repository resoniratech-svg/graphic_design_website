import React from 'react';
import { Hero } from '../sections/Hero';
import { ServiceSpotlight } from '../sections/ServiceSpotlight';
import { Services } from '../sections/Services';
import { WhyChooseUs } from '../sections/WhyChooseUs';
import { Portfolio } from '../sections/Portfolio';
import { HowItWorks } from '../sections/HowItWorks';
import { CTA } from '../sections/CTA';
import { About } from '../sections/About';
import { Contact } from '../sections/Contact';

export const Home: React.FC = () => {
  return (
    <main>
      <Hero />
      <ServiceSpotlight />
      <Services />
      <WhyChooseUs />
      <Portfolio />
      <HowItWorks />
      <CTA />
      <About />
      <Contact />
    </main>
  );
};
