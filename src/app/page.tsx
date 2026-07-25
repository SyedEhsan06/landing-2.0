"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { HeroKeynote } from "@/components/hero-keynote";
import { DearFounderLetter } from "@/components/dear-founder-letter";
import { TrustMetrics } from "@/components/trust-metrics";
import { WhoWeAre } from "@/components/who-we-are";
import { OurServices } from "@/components/our-services";
import { ProductShowcase } from "@/components/product-showcase";
import { CaseStudiesSection } from "@/components/case-studies-section";
import { ProcessTimeline } from "@/components/process-timeline";
import { PricingSection } from "@/components/pricing-section";
import { IroncladGuarantee } from "@/components/ironclad-guarantee";
import { FAQSection } from "@/components/faq-section";
import { FinalCTA } from "@/components/final-cta";
import { Footer } from "@/components/footer";
import { ProjectModal } from "@/components/project-modal";

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main className="relative min-h-screen w-full bg-[#F7F6F3] text-[#0A0A0A] overflow-x-hidden">
      {/* 01. Floating Header */}
      <Navbar onOpenModal={() => setModalOpen(true)} />

      {/* 02. Hero Section — Light (#F7F6F3) */}
      <HeroKeynote onOpenModal={() => setModalOpen(true)} />

      {/* 03. Dear Founder Letter — Conversational Section */}
      <DearFounderLetter onOpenModal={() => setModalOpen(true)} />

      {/* 04. Stats Bar — Dark (#0A0A0F) */}
      <TrustMetrics />

      {/* 05. Who We Are / Philosophy — Light (#F7F6F3) */}
      <WhoWeAre />

      {/* 06. Services Capabilities Accordion — Dark (#0A0A0F) */}
      <OurServices />

      {/* 07. Products Ecosystem Showcase (TraviDesk, PlotCRM, PropertyCRM, ShopOnline, SydLeads) */}
      <ProductShowcase onOpenModal={() => setModalOpen(true)} />

      {/* 08. Verified Case Studies (Problem ➔ Solution ➔ Outcome) */}
      <CaseStudiesSection onOpenModal={() => setModalOpen(true)} />

      {/* 09. Process Timeline — Dark (#0A0A0F) */}
      <ProcessTimeline />

      {/* 10. Pricing Tiers — Dark (#0A0A0F) */}
      <PricingSection onOpenModal={() => setModalOpen(true)} />

      {/* 11. Ironclad Guarantee — Dark (#0A0A0F) */}
      <IroncladGuarantee onOpenModal={() => setModalOpen(true)} />

      {/* 12. Founder FAQ — Light (#F7F6F3) */}
      <FAQSection />

      {/* 13. CTA & Contact Form — Dark (#0A0A0F) */}
      <FinalCTA onOpenModal={() => setModalOpen(true)} />

      {/* 14. Editorial Footer — Dark (#0A0A0F) */}
      <Footer />

      {/* Interactive Free MVP Strategy Call Modal */}
      <ProjectModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </main>
  );
}
