"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ProjectModal } from "@/components/project-modal";
import { Check, ShieldCheck, Send, Calendar } from "lucide-react";
import confetti from "canvas-confetti";

export default function StrategySessionPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    workEmail: "",
    company: "",
    projectBrief: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#FF4A26", "#10B981", "#0A0A0F"],
    });
  };

  return (
    <main className="relative min-h-screen w-full bg-[#F7F6F3] text-[#0A0A0A] overflow-x-hidden pt-24">
      <Navbar onOpenModal={() => setModalOpen(true)} />

      {/* Hero Header */}
      <section className="pt-16 pb-12 bg-[#F7F6F3] text-[#0A0A0A]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#FF4A26]/10 text-[#FF4A26] text-xs font-bold uppercase tracking-wider mb-6">
            FREE MVP STRATEGY SESSION
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-[#0A0A0A] mb-6 leading-tight">
            BOOK YOUR FREE <span className="text-[#FF4A26]">MVP STRATEGY CALL</span>.
          </h1>
          <p className="text-base sm:text-xl font-sans text-[#0A0A0A]/70 leading-relaxed max-w-2xl mx-auto">
            Speak directly with senior software engineers. No sales pitches, no technical jargon, zero obligation to hire us.
          </p>
        </div>
      </section>

      {/* Main Grid Content */}
      <section className="pb-36 sm:pb-44 bg-[#F7F6F3]">
        <div className="max-w-6xl mx-auto px-6 sm:px-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* Left Column (5 cols): What You Get */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#0A0A0A]/10 shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mb-2">
                  <Check className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl font-bold uppercase text-[#0A0A0A]">
                  Clear Product Roadmap
                </h3>
                <p className="text-sm font-sans text-[#0A0A0A]/70 leading-relaxed">
                  We turn your raw idea or napkin sketch into a clear technical scope, architecture, and feature priority list.
                </p>
              </div>

              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#0A0A0A]/10 shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mb-2">
                  <Check className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl font-bold uppercase text-[#0A0A0A]">
                  Realistic Timeline & Budget
                </h3>
                <p className="text-sm font-sans text-[#0A0A0A]/70 leading-relaxed">
                  Get a fixed milestone timeline and sprint budget estimate directly from engineering leads within 12 hours.
                </p>
              </div>

              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#0A0A0A]/10 shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mb-2">
                  <Check className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl font-bold uppercase text-[#0A0A0A]">
                  Zero Obligation to Hire Us
                </h3>
                <p className="text-sm font-sans text-[#0A0A0A]/70 leading-relaxed">
                  Keep our technical roadmap and specifications even if you decide to build in-house or with another agency.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0A0A0F] text-white flex items-center gap-3 text-xs font-semibold uppercase tracking-wider">
                <ShieldCheck className="w-5 h-5 text-[#FF4A26] shrink-0" />
                <span>STRICT NDA CONFIDENTIALITY GUARANTEED</span>
              </div>
            </div>

            {/* Right Column (7 cols): Clean Signature Form Card */}
            <div className="lg:col-span-7 bg-[#12121A] text-white p-8 sm:p-12 border border-white/10 border-l-4 border-l-[#FF4A26] rounded-3xl shadow-2xl">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white mb-2">
                      Lock In Your Strategy Call
                    </h2>
                    <p className="text-sm font-sans text-white/70">
                      Fill out your details below and a lead engineer will reach out within 12 hours.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs text-white/70 font-semibold uppercase tracking-wider block">
                        YOUR NAME *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Alex Morgan"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full px-4 py-3.5 bg-[#0A0A0F] border border-white/15 rounded-xl text-sm text-white placeholder-white/30 focus:border-[#FF4A26] focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs text-white/70 font-semibold uppercase tracking-wider block">
                        WORK EMAIL *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="alex@company.com"
                        value={formData.workEmail}
                        onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
                        className="w-full px-4 py-3.5 bg-[#0A0A0F] border border-white/15 rounded-xl text-sm text-white placeholder-white/30 focus:border-[#FF4A26] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs text-white/70 font-semibold uppercase tracking-wider block">
                      COMPANY / STARTUP
                    </label>
                    <input
                      type="text"
                      placeholder="Acme Corp"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-3.5 bg-[#0A0A0F] border border-white/15 rounded-xl text-sm text-white placeholder-white/30 focus:border-[#FF4A26] focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs text-white/70 font-semibold uppercase tracking-wider block">
                      PROJECT VISION & GOALS *
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Tell us what app you want to build, target launch date, and your key features..."
                      value={formData.projectBrief}
                      onChange={(e) => setFormData({ ...formData, projectBrief: e.target.value })}
                      className="w-full px-4 py-3.5 bg-[#0A0A0F] border border-white/15 rounded-xl text-sm text-white placeholder-white/30 focus:border-[#FF4A26] focus:outline-none resize-none transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-[#FF4A26] hover:bg-[#e03e1d] text-white text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                  >
                    <span>Confirm Strategy Call</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <div className="py-16 text-center space-y-6">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto">
                    <Check className="w-8 h-8" />
                  </div>
                  <h3 className="font-display text-3xl font-extrabold uppercase text-white">
                    Strategy Call Confirmed!
                  </h3>
                  <p className="text-base text-white/70 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-white">{formData.fullName || "Partner"}</strong>. Our lead engineer will contact you within 12 hours with your calendar link and preliminary scope.
                  </p>
                </div>
              )}
            </div>

          </div>

        </div>
      </section>

      <Footer />
      <ProjectModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </main>
  );
}
