"use client";

import React, { useState } from "react";
import { ArrowUpRight, Loader2, Mail, MapPin, CheckCircle2 } from "lucide-react";
import { MagneticButton } from "@/components/common/magnetic-button";

interface FinalCTAProps {
  onOpenModal: () => void;
}

export function FinalCTA({ onOpenModal }: FinalCTAProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    projectType: "mvp",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert("Enquiry received! Our senior engineer will contact you within 12 hours.");
        setFormData({ name: "", email: "", company: "", projectType: "mvp", message: "" });
      } else {
        alert("Form submission completed.");
      }
    } catch {
      alert("An error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-36 sm:py-44 bg-[#0A0A0F] text-[#F7F6F3] border-b border-white/10 relative">
      {/* Infinite Horizontal Trusted By Marquee */}
      <div className="mb-24 py-5 border-y border-white/10 overflow-hidden select-none bg-black/40">
        <div className="flex whitespace-nowrap animate-marquee text-xs tracking-widest uppercase text-white/70">
          <span className="mx-8 text-white/50">TRUSTED BY FOUNDERS IN:</span>
          <span className="mx-8 text-[#FF4A26] font-bold">SAN FRANCISCO</span>
          <span className="mx-8 text-[#4D5BFF] font-bold">LONDON</span>
          <span className="mx-8 text-[#FF4A26] font-bold">SINGAPORE</span>
          <span className="mx-8 text-[#4D5BFF] font-bold">NEW YORK</span>
          <span className="mx-8 text-[#FF4A26] font-bold">PUNE & MUMBAI</span>
          <span className="mx-8 text-white/50">TRUSTED BY FOUNDERS IN:</span>
          <span className="mx-8 text-[#FF4A26] font-bold">SAN FRANCISCO</span>
        </div>
      </div>

      <div className="container mx-auto px-6 sm:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 pb-6 border-b border-white/10">
          <div>
            <div className="text-xs text-[#FF4A26] mb-3 font-bold uppercase tracking-wider">
              INITIATE PROJECT
            </div>
            <h2 className="font-display text-4xl sm:text-7xl font-extrabold uppercase tracking-tight text-white">
              LET&apos;S BUILD YOUR <span className="text-[#FF4A26]">PRODUCT ENGINE</span>.
            </h2>
          </div>
          <div className="text-xs font-semibold uppercase tracking-widest text-[#FF4A26] mt-4 md:mt-0">
            ACCEPTING NEW SPRINTS
          </div>
        </div>

        {/* Asymmetric 2-Column Form Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column (5 cols): Direct Info */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h3 className="font-display text-2xl font-bold uppercase text-white mb-4">
                DIRECT STRATEGY INQUIRY
              </h3>
              <p className="text-base font-sans text-white/70 leading-relaxed mb-6">
                Have a product idea or want to launch your MVP? Submit your details and our team will respond within 12 hours with a preliminary scope and sprint estimate.
              </p>
            </div>

            <div className="space-y-4 text-xs text-white/80 border-t border-white/10 pt-6 font-sans">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#FF4A26]" />
                <span>founder@sydinnovations.com</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#4D5BFF]" />
                <span>Pune, Maharashtra, India (Global Remote)</span>
              </div>
            </div>

            <div className="bg-[#12121A] p-6 rounded-2xl border border-white/10 space-y-3 text-xs font-sans">
              <div className="flex items-center gap-2 text-emerald-400 font-bold">
                <CheckCircle2 className="w-4 h-4" />
                <span>OUR GUARANTEE</span>
              </div>
              <p className="text-white/70 leading-relaxed">
                Strict NDA protection, zero sales fluff, direct technical access to senior engineers.
              </p>
            </div>
          </div>

          {/* Right Column (7 cols): Editorial Form */}
          <div className="lg:col-span-7 bg-[#12121A] p-8 sm:p-12 rounded-3xl border border-white/10 border-l-4 border-l-[#FF4A26] shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs text-white/70 uppercase tracking-wider block font-semibold">
                    YOUR NAME *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Alex Morgan"
                    required
                    className="w-full bg-[#0A0A0F] border border-white/15 px-4 py-3.5 rounded-xl text-sm text-white placeholder-white/30 focus:border-[#FF4A26] focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs text-white/70 uppercase tracking-wider block font-semibold">
                    EMAIL ADDRESS *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="alex@company.com"
                    required
                    className="w-full bg-[#0A0A0F] border border-white/15 px-4 py-3.5 rounded-xl text-sm text-white placeholder-white/30 focus:border-[#FF4A26] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs text-white/70 uppercase tracking-wider block font-semibold">
                    COMPANY / ORGANISATION
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Acme Corp"
                    className="w-full bg-[#0A0A0F] border border-white/15 px-4 py-3.5 rounded-xl text-sm text-white placeholder-white/30 focus:border-[#FF4A26] focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs text-white/70 uppercase tracking-wider block font-semibold">
                    PROJECT CATEGORY
                  </label>
                  <select
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full bg-[#0A0A0F] border border-white/15 px-4 py-3.5 rounded-xl text-sm text-white focus:border-[#FF4A26] focus:outline-none"
                  >
                    <option value="mvp">FULL MVP BUILD</option>
                    <option value="saas">SaaS PLATFORM LAUNCH</option>
                    <option value="mobile">MOBILE APP (iOS & ANDROID)</option>
                    <option value="ai">AI AUTOMATION WORKFLOW</option>
                    <option value="cto">FRACTIONAL CTO / SPRINT TIER</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs text-white/70 uppercase tracking-wider block font-semibold">
                  PROJECT VISION & REQUIREMENTS *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Describe your startup idea, target launch date, key features..."
                  required
                  className="w-full bg-[#0A0A0F] border border-white/15 px-4 py-3.5 rounded-xl text-sm text-white placeholder-white/30 focus:border-[#FF4A26] focus:outline-none resize-none"
                />
              </div>

              <MagneticButton
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    SUBMITTING SPEC...
                  </>
                ) : (
                  <>
                    SEND STRATEGY INQUIRY
                    <ArrowUpRight className="w-5 h-5 ml-1" />
                  </>
                )}
              </MagneticButton>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
