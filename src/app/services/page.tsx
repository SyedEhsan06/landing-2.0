"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { OurServices } from "@/components/our-services";
import { FinalCTA } from "@/components/final-cta";
import { Footer } from "@/components/footer";
import { ProjectModal } from "@/components/project-modal";

export default function ServicesPage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main className="relative min-h-screen w-full bg-[#F7F6F3] text-[#0A0A0A] overflow-x-hidden pt-20">
      <Navbar onOpenModal={() => setModalOpen(true)} />

      {/* Hero Banner for Services */}
      <section className="py-24 bg-[#F7F6F3] text-[#0A0A0A] border-b border-[#0A0A0A]/10">
        <div className="container mx-auto px-6 sm:px-12 text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-bold uppercase tracking-wider bg-[#FF4A26]/10 text-[#FF4A26] rounded-full mb-6">
            FULL-STACK ENGINEERING CAPABILITIES
          </div>
          <h1 className="font-display text-4xl sm:text-7xl font-extrabold uppercase tracking-tight text-[#0A0A0A] mb-6">
            WHAT WE <span className="text-[#FF4A26]">BUILD FOR FOUNDERS</span>.
          </h1>
          <p className="text-base sm:text-xl font-sans text-[#0A0A0A]/70 leading-relaxed max-w-2xl mx-auto">
            From 0-to-1 MVP builds and mobile apps to automated AI systems and high-throughput cloud platforms—everything built with zero tech jargon.
          </p>
        </div>
      </section>

      <OurServices />
      <FinalCTA onOpenModal={() => setModalOpen(true)} />
      <Footer />
      <ProjectModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </main>
  );
}
