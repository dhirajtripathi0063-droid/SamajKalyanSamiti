'use client';

import React, { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroSlider from '@/components/home/HeroSlider';
import LiveTicker from '@/components/home/LiveTicker';
import ImpactStats from '@/components/home/ImpactStats';
import RazorpaySection from '@/components/home/RazorpaySection';
import CausesCarousel from '@/components/home/CausesCarousel';
import ImpactCalculator from '@/components/home/ImpactCalculator';
import StoryCarousel from '@/components/home/StoryCarousel';
import TimelineCarousel from '@/components/home/TimelineCarousel';
import TransparencySection from '@/components/home/TransparencySection';
import GallerySection from '@/components/home/GallerySection';
import ContactSection from '@/components/home/ContactSection';
import DonationModal from '@/components/donation/DonationModal';
import FloatingDonationWidget from '@/components/home/FloatingDonationWidget';

export default function HomePage() {
  const [donateModalOpen, setDonateModalOpen] = useState(false);
  const [selectedCauseId, setSelectedCauseId] = useState<string | undefined>(undefined);
  const [prefilledAmount, setPrefilledAmount] = useState<number | undefined>(undefined);

  const handleOpenDonateModal = (causeId?: string, amount?: number) => {
    setSelectedCauseId(causeId);
    setPrefilledAmount(amount);
    setDonateModalOpen(true);
  };

  return (
    <div className="flex flex-col min-h-screen relative">
      {/* Navigation */}
      <Navbar onOpenDonate={() => handleOpenDonateModal()} />

      {/* Main Content */}
      <main className="flex-1">
        {/* Animated Hero Carousel with fast donation widget */}
        <HeroSlider onOpenDonateModal={handleOpenDonateModal} />

        {/* Continuous Seva & 80G Marquee Ticker */}
        <LiveTicker />

        {/* Live Ground Impact Ticker */}
        <ImpactStats />

        {/* Prominent Razorpay Secured Payment Gateway Section */}
        <RazorpaySection onOpenDonateModal={handleOpenDonateModal} />

        {/* Interactive Causes Carousel with category filters & quick amounts */}
        <CausesCarousel onOpenDonateModal={handleOpenDonateModal} />

        {/* Interactive Seva & 80G Tax Exemption Calculator */}
        <ImpactCalculator onOpenDonateModal={handleOpenDonateModal} />

        {/* Real Stories of Hope Carousel (CRY-inspired) */}
        <StoryCarousel onOpenDonateModal={() => handleOpenDonateModal()} />

        {/* Milestone Journey Timeline Carousel (1998 – Present) */}
        <TimelineCarousel />

        {/* 80G Tax Exemption, Transparency & Governance */}
        <TransparencySection />

        {/* Ground Zero Photo Gallery with Interactive Lightbox Modal */}
        <GallerySection onOpenDonateModal={handleOpenDonateModal} />

        {/* Contact Secretariat & Volunteer Application */}
        <ContactSection />
      </main>

      {/* Footer with statutory notices and bank details */}
      <Footer />

      {/* Floating Action Button with Live Recent Donors Ticker */}
      <FloatingDonationWidget onOpenDonateModal={() => handleOpenDonateModal()} />

      {/* Multi-step 80G Donation Modal */}
      <DonationModal
        isOpen={donateModalOpen}
        onClose={() => setDonateModalOpen(false)}
        defaultCauseId={selectedCauseId}
        defaultAmount={prefilledAmount}
      />
    </div>
  );
}
