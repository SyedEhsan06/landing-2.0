"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { ProductShowcase } from "@/components/product-showcase";
import { FinalCTA } from "@/components/final-cta";
import { Footer } from "@/components/footer";
import { ProjectModal } from "@/components/project-modal";

export default function ProductsPage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main className="relative min-h-screen w-full bg-[#F7F6F3] text-[#0A0A0A] overflow-x-hidden pt-20">
      <Navbar onOpenModal={() => setModalOpen(true)} />

      {/* Hero Banner for Products Page */}
      <section className="py-20 bg-[#0A0A0F] text-[#F7F6F3] border-b border-white/10 grain-overlay">
        <div className="container mx-auto px-6 sm:px-12 text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-bold uppercase tracking-wider bg-[#FF4A26]/10 text-[#FF4A26] rounded-full mb-6">
            OUR PROPRIETARY SAAS ECOSYSTEM
          </div>
          <h1 className="font-display text-4xl sm:text-7xl font-extrabold uppercase tracking-tight text-white mb-6">
            WE BUILD & RUN <span className="text-[#FF4A26]">OUR OWN PRODUCTS</span>.
          </h1>
          <p className="text-base sm:text-xl font-sans text-white/70 leading-relaxed max-w-2xl mx-auto">
            We don&apos;t just build apps for clients—we run our own profitable software platforms. Explore TraviDesk Pro, PlotCRM, PropertyCRM, ShopOnline, and SydLeads.
          </p>
        </div>
      </section>

      {/* Products Showcase */}
      <ProductShowcase onOpenModal={() => setModalOpen(true)} />

      <FinalCTA onOpenModal={() => setModalOpen(true)} />
      <Footer />
      <ProjectModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </main>
  );
}
