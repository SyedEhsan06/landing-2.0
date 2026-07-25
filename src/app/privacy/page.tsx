"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ProjectModal } from "@/components/project-modal";

export default function PrivacyPage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main className="relative min-h-screen w-full bg-[#F7F6F3] text-[#0A0A0A] overflow-x-hidden pt-24">
      <Navbar onOpenModal={() => setModalOpen(true)} />

      {/* Header */}
      <section className="py-20 bg-[#0A0A0F] text-white border-b border-white/10">
        <div className="max-w-4xl mx-auto px-6 sm:px-12 text-center">
          <span className="text-xs text-[#FF4A26] font-bold uppercase tracking-widest block mb-4">
            DATA PROTECTION
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-white mb-4">
            PRIVACY <span className="text-[#FF4A26]">POLICY</span>.
          </h1>
          <p className="text-sm sm:text-base font-sans text-white/70 max-w-xl mx-auto">
            Effective Date: January 1, 2026 • SYD Innovations Studio
          </p>
        </div>
      </section>

      {/* Body Content */}
      <section className="py-28 bg-[#F7F6F3]">
        <div className="max-w-4xl mx-auto px-6 sm:px-12 space-y-12 text-[#0A0A0A] font-sans">
          
          <div className="bg-white p-8 sm:p-12 rounded-3xl border border-[#0A0A0A]/10 shadow-sm space-y-4">
            <h2 className="font-display text-2xl font-bold uppercase text-[#0A0A0A]">
              1. Information We Collect
            </h2>
            <p className="text-base text-[#0A0A0A]/80 leading-relaxed">
              When you submit an inquiry form or request a strategy call on SYD Innovations (&quot;sydinnovations.com&quot;), we collect personal information such as your name, corporate email address, company name, and project vision brief. We use this information solely to communicate with you and prepare preliminary project roadmaps.
            </p>
          </div>

          <div className="bg-white p-8 sm:p-12 rounded-3xl border border-[#0A0A0A]/10 shadow-sm space-y-4">
            <h2 className="font-display text-2xl font-bold uppercase text-[#0A0A0A]">
              2. How We Use Your Information
            </h2>
            <p className="text-base text-[#0A0A0A]/80 leading-relaxed">
              We use collected information exclusively for providing software engineering services, scoping technical proposals, responding to inquiry messages, and improving our web experience. We NEVER sell, lease, or distribute your personal data or project briefs to third-party advertisers.
            </p>
          </div>

          <div className="bg-white p-8 sm:p-12 rounded-3xl border border-[#0A0A0A]/10 shadow-sm space-y-4">
            <h2 className="font-display text-2xl font-bold uppercase text-[#0A0A0A]">
              3. Data Security & Storage
            </h2>
            <p className="text-base text-[#0A0A0A]/80 leading-relaxed">
              All communications and project specifications submitted through our platform are protected with industry-standard TLS encryption, strict access controls, and secure cloud infrastructure hosted in enterprise-grade datacenters.
            </p>
          </div>

          <div className="bg-white p-8 sm:p-12 rounded-3xl border border-[#0A0A0A]/10 shadow-sm space-y-4">
            <h2 className="font-display text-2xl font-bold uppercase text-[#0A0A0A]">
              4. Cookies & Analytics
            </h2>
            <p className="text-base text-[#0A0A0A]/80 leading-relaxed">
              Our website uses essential performance cookies and privacy-respecting analytics to measure site traffic and optimize user experience. You can disable cookies at any time through your browser settings.
            </p>
          </div>

          <div className="bg-white p-8 sm:p-12 rounded-3xl border border-[#0A0A0A]/10 shadow-sm space-y-4">
            <h2 className="font-display text-2xl font-bold uppercase text-[#0A0A0A]">
              5. Contact Us
            </h2>
            <p className="text-base text-[#0A0A0A]/80 leading-relaxed">
              If you have any questions regarding this Privacy Policy or wish to request data removal, please contact us directly at <span className="font-bold text-[#FF4A26]">founder@sydinnovations.com</span>.
            </p>
          </div>

        </div>
      </section>

      <Footer />
      <ProjectModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </main>
  );
}
