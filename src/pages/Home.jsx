import React from 'react';

import HeroSlider from '../components/HeroSlider';
import Marquee from '../components/Marquee';
import ProductsSection from '../components/ProductsSection';
import AboutSection from '../components/AboutSection';
import WhyChooseUs from '../components/WhyChooseUs';
import IndustriesSection from '../components/IndustriesSection';
import ExportSection from '../components/ExportSection';
import CTASection from '../components/CTASection';

export default function Home({ onOpenQuote, onSelectProduct }) {
  const handleSelectIndustry = (industry) => {
    onOpenQuote?.({
      source: `Industry Inquiry — ${industry.name}`,
      industryName: industry.name,
    });
  };

  return (
    <>
      <HeroSlider onOpenQuote={onOpenQuote} />
      <Marquee />
      <ProductsSection onSelectProduct={onSelectProduct} />
      <AboutSection onOpenQuote={onOpenQuote} />
      <WhyChooseUs />
      <IndustriesSection onSelectIndustry={handleSelectIndustry} />
      <ExportSection onOpenQuote={onOpenQuote} />
      <CTASection onOpenQuote={onOpenQuote} />
    </>
  );
}