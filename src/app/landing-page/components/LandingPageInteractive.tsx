'use client';

import { useState } from 'react';
import TopBar from '@/components/common/TopBar';
import StickyHeaderNavigation from '@/components/common/StickyHeaderNavigation';
import FloatingConsultationCTA from '@/components/common/FloatingConsultationCTA';
import ScrollProgressIndicator from '@/components/common/ScrollProgressIndicator';
import HeroSection from './HeroSection';
import AboutSection from './AboutSection';
import ServicesSection from './ServicesSection';
import NewsSection from './NewsSection';
import VisionSection from './VisionSection';
import CasesSection from './CasesSection';
import ContactSection from './ContactSection';
import LocationSection from './LocationSection';
import SocialMediaSection from './SocialMediaSection';
import FooterSection from './FooterSection';

const LandingPageInteractive = () => {
  const [scrollToContact, setScrollToContact] = useState(false);

  const handleConsultationClick = () => {
    setScrollToContact(true);
    setTimeout(() => setScrollToContact(false), 1000);
  };

  return (
    <>
      {/* Sticky Header Wrapper */}
      <div className="sticky top-0 z-50 bg-white">
        <TopBar />
        <StickyHeaderNavigation />
      </div>
      
      <ScrollProgressIndicator />
      <FloatingConsultationCTA />
      
      <main className="min-h-screen">
        <HeroSection />
        <AboutSection />
        <VisionSection />
        <ServicesSection />
        <NewsSection />
        <CasesSection />
        <ContactSection scrollToContact={scrollToContact} />
        <LocationSection />
        <SocialMediaSection />
      </main>
      
      <FooterSection />
    </>
  );
};

export default LandingPageInteractive;