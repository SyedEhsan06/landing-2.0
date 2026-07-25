"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ProjectModal } from "@/components/project-modal";

export default function TermsPage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main className="relative min-h-screen w-full bg-[#F7F6F3] text-[#0A0A0A] overflow-x-hidden pt-24">
      <Navbar onOpenModal={() => setModalOpen(true)} />

      {/* Header */}
      <section className="py-20 bg-[#0A0A0F] text-white border-b border-white/10">
        <div className="max-w-4xl mx-auto px-6 sm:px-12 text-center">
          <span className="text-xs text-[#FF4A26] font-bold uppercase tracking-widest block mb-4">
            LEGAL AGREEMENT
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-white mb-4">
            TERMS & <span className="text-[#FF4A26]">CONDITIONS</span>.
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
              1. Engineering Services & Sprint Scope
            </h2>
            <p className="text-base text-[#0A0A0A]/80 leading-relaxed">
              SYD Innovations (&quot;Studio&quot;, &quot;We&quot;, &quot;Us&quot;) provides custom software engineering, SaaS product development, AI integration, and technical advisory services to corporate clients and founders. All services are performed under explicitly agreed sprint scopes and statement of work (SOW) agreements.
            </p>
          </div>

          <div className="bg-white p-8 sm:p-12 rounded-3xl border border-[#0A0A0A]/10 shadow-sm space-y-4">
            <h2 className="font-display text-2xl font-bold uppercase text-[#0A0A0A]">
              2. Intellectual Property & Source Code Ownership
            </h2>
            <p className="text-base text-[#0A0A0A]/80 leading-relaxed">
              Upon final milestone payment completion, 100% of custom source code, design assets, database schemas, and intellectual property produced specifically for the Client under contract are transferred exclusively to the Client. SYD Innovations retains zero vendor lock-in or proprietary code holds over bespoke client builds.
            </p>
          </div>

          <div className="bg-white p-8 sm:p-12 rounded-3xl border border-[#0A0A0A]/10 shadow-sm space-y-4">
            <h2 className="font-display text-2xl font-bold uppercase text-[#0A0A0A]">
              3. Confidentiality & Non-Disclosure (NDA)
            </h2>
            <p className="text-base text-[#0A0A0A]/80 leading-relaxed">
              We treat all client napkin sketches, business models, user metrics, and proprietary software architecture as strictly confidential. Mutual Non-Disclosure Agreements (NDAs) are standard procedure prior to commencing technical strategy calls or code audits.
            </p>
          </div>

          <div className="bg-white p-8 sm:p-12 rounded-3xl border border-[#0A0A0A]/10 shadow-sm space-y-4">
            <h2 className="font-display text-2xl font-bold uppercase text-[#0A0A0A]">
              4. Payment Terms & Milestones
            </h2>
            <p className="text-base text-[#0A0A0A]/80 leading-relaxed">
              Sprint deliverables are billed on transparent, fixed milestone schedules. Invoices are issued prior to milestone initiation or code deployment as agreed upon in the project scope. We accept wire transfers, credit cards, and verified corporate payment gateways.
            </p>
          </div>

          <div className="bg-white p-8 sm:p-12 rounded-3xl border border-[#0A0A0A]/10 shadow-sm space-y-4">
            <h2 className="font-display text-2xl font-bold uppercase text-[#0A0A0A]">
              5. Contact & Inquiries
            </h2>
            <p className="text-base text-[#0A0A0A]/80 leading-relaxed">
              For questions regarding these Terms & Conditions or legal agreements, please reach out to our legal department at <span className="font-bold text-[#FF4A26]">founder@sydinnovations.com</span>.
            </p>
          </div>

        </div>
      </section>

      <Footer />
      <ProjectModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </main>
  );
}
