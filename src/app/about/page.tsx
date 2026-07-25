"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { FinalCTA } from "@/components/final-cta";
import { Footer } from "@/components/footer";
import { ProjectModal } from "@/components/project-modal";
import { CheckCircle2, ShieldCheck, Zap, Award, Target, Rocket } from "lucide-react";
import { MagneticButton } from "@/components/common/magnetic-button";

export default function AboutPage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main className="relative min-h-screen w-full bg-[#F7F6F3] text-[#0A0A0A] overflow-x-hidden pt-20">
      <Navbar onOpenModal={() => setModalOpen(true)} />

      {/* Hero Banner */}
      <section className="py-24 bg-[#0A0A0F] text-[#F7F6F3] border-b border-white/10 relative">
        <div className="container mx-auto px-6 sm:px-12 text-center max-w-4xl relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-bold uppercase tracking-wider bg-[#FF4A26]/10 text-[#FF4A26] rounded-full mb-6">
            ABOUT SYD INNOVATIONS
          </div>
          <h1 className="font-display text-4xl sm:text-7xl font-extrabold uppercase tracking-tight text-white mb-6">
            WE ARE A <span className="text-[#FF4A26]">PRODUCT-FIRST</span> ENGINEERING STUDIO.
          </h1>
          <p className="text-base sm:text-xl font-sans text-white/70 leading-relaxed max-w-3xl mx-auto">
            SYD Innovations is a product technology company focused on building high-stakes SaaS products, AI-powered solutions, and custom software for startups and growing businesses.
          </p>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-24 bg-white text-[#0A0A0F] border-b border-zinc-200">
        <div className="container mx-auto px-6 sm:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-stretch">
            
            {/* Mission Box */}
            <div className="p-8 sm:p-12 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#FF4A26]/10 border border-[#FF4A26]/20 flex items-center justify-center text-[#FF4A26] mb-6">
                  <Target className="w-6 h-6" />
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-slate-900 mb-4">
                  Our Mission
                </h2>
                <p className="text-base font-sans text-slate-600 leading-relaxed">
                  To build innovative SaaS products and intelligent digital solutions that simplify business operations, empower entrepreneurs, and accelerate business growth through reliable software engineering.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-slate-200 text-xs text-slate-500 font-bold uppercase tracking-wider">
                MISSION STATEMENT
              </div>
            </div>

            {/* Vision Box */}
            <div className="p-8 sm:p-12 rounded-2xl bg-[#0A0A0F] text-white flex flex-col justify-between shadow-xl">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#4D5BFF]/20 border border-[#4D5BFF]/30 flex items-center justify-center text-[#4D5BFF] mb-6">
                  <Rocket className="w-6 h-6" />
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-white mb-4">
                  Our Vision
                </h2>
                <p className="text-base font-sans text-white/70 leading-relaxed">
                  To become a globally trusted product technology company, creating industry-leading SaaS products that transform businesses and shape the future of digital innovation.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-white/10 text-xs text-white/50 font-bold uppercase tracking-wider">
                VISION STATEMENT
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Operating Principles */}
      <section className="py-24 bg-[#F7F6F3] border-b border-[#0A0A0A]/10">
        <div className="container mx-auto px-6 sm:px-12 max-w-5xl">
          <div className="text-center mb-16">
            <span className="text-xs text-[#FF4A26] font-bold uppercase tracking-widest block mb-2">
              WHY FOUNDERS TRUST US
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase text-[#0A0A0F]">
              Why Choose SYD Innovations
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="bg-white p-8 border border-zinc-200 rounded-xl shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <CheckCircle2 className="w-5 h-5 text-[#FF4A26]" />
                <h3 className="font-display text-xl font-bold uppercase">Product-First Mindset</h3>
              </div>
              <p className="text-sm text-zinc-600 leading-relaxed font-sans">
                We don&apos;t build disposable client work. We design software with scalability, user retention, and measurable business outcomes in mind.
              </p>
            </div>

            <div className="bg-white p-8 border border-zinc-200 rounded-xl shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <ShieldCheck className="w-5 h-5 text-[#FF4A26]" />
                <h3 className="font-display text-xl font-bold uppercase">Startup-Focused Speed</h3>
              </div>
              <p className="text-sm text-zinc-600 leading-relaxed font-sans">
                Whether you&apos;re validating an initial idea or launching your next SaaS platform, we help you move from concept to market in weeks, not months.
              </p>
            </div>

            <div className="bg-white p-8 border border-zinc-200 rounded-xl shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <Zap className="w-5 h-5 text-[#FF4A26]" />
                <h3 className="font-display text-xl font-bold uppercase">Modern Tech Stack</h3>
              </div>
              <p className="text-sm text-zinc-600 leading-relaxed font-sans">
                We leverage Next.js 16, cloud infrastructure, vector databases, and AI capabilities to build future-ready, high-speed applications.
              </p>
            </div>

            <div className="bg-white p-8 border border-zinc-200 rounded-xl shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <Award className="w-5 h-5 text-[#FF4A26]" />
                <h3 className="font-display text-xl font-bold uppercase">Long-Term Partnership</h3>
              </div>
              <p className="text-sm text-zinc-600 leading-relaxed font-sans">
                We don&apos;t just deliver code and leave—we become your dedicated technology partner for continuous innovation, scaling, and growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FinalCTA onOpenModal={() => setModalOpen(true)} />
      <Footer />
      <ProjectModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </main>
  );
}
