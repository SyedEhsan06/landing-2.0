"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { MagneticButton } from "@/components/common/magnetic-button";

export function WhoWeAre() {
  return (
    <section id="about" className="py-36 sm:py-44 bg-[#F7F6F3] text-[#0A0A0A] border-b border-[#0A0A0A]/10 relative overflow-hidden">
      <div className="container mx-auto px-6 sm:px-12 relative z-10">
        
        {/* Section Header Bar */}
        <div className="flex items-center justify-between mb-16 pb-4 border-b border-[#0A0A0A]/10 text-xs">
          <span className="uppercase tracking-widest text-[#0A0A0A]/70 font-semibold">OUR PHILOSOPHY</span>
          <span className="text-[#0A0A0A]/50 uppercase tracking-wider hidden sm:inline-block">RIGOR OVER HYPE</span>
        </div>

        {/* Oversized Editorial Pull Quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-24 max-w-6xl"
        >
          <p className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight text-[#0A0A0A] leading-[1.05]">
            “WE DO NOT BUILD DISPOSABLE TEMPLATES. WE PARTNER WITH FOUNDERS TO LAUNCH <span className="text-[#FF4A26] underline decoration-4 underline-offset-8">REAL STARTUPS</span> THAT MAKE MONEY.”
          </p>
        </motion.div>

        {/* Asymmetric 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 pt-12 border-t border-[#0A0A0A]/10">
          
          {/* Column 1 (4 cols): Mission */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-xs text-[#FF4A26] uppercase font-bold tracking-widest">
              OUR MISSION
            </h3>
            <p className="font-display text-2xl font-bold text-[#0A0A0A] uppercase leading-tight">
              Turning your vision into working production software fast.
            </p>
            <p className="text-base font-sans text-[#0A0A0A]/70 leading-relaxed">
              We partner directly with non-technical founders to handle full-stack design, engineering, and deployment so you can focus on user acquisition and revenue growth.
            </p>
          </div>

          {/* Column 2 (4 cols): Principles */}
          <div className="md:col-span-4 space-y-6 border-t md:border-t-0 md:border-l border-[#0A0A0A]/10 pt-8 md:pt-0 md:pl-10">
            <h3 className="text-xs text-[#FF4A26] uppercase font-bold tracking-widest">
              CORE PRINCIPLES
            </h3>
            <ul className="space-y-4 text-sm text-[#0A0A0A]/80 font-sans">
              <li className="flex items-start gap-3">
                <span className="text-[#FF4A26] font-bold">•</span>
                <span><strong>Fast Performance First</strong> — Your app loads instantly on every device.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#FF4A26] font-bold">•</span>
                <span><strong>Zero Technical Jargon</strong> — Clear business communication every week.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#FF4A26] font-bold">•</span>
                <span><strong>Bi-Weekly Sprints</strong> — Test real features on staging every two weeks.</span>
              </li>
            </ul>
          </div>

          {/* Column 3 (4 cols): Action CTA Block */}
          <div className="md:col-span-4 bg-[#0A0A0F] text-[#F7F6F3] p-8 sm:p-10 flex flex-col justify-between border-l-4 border-[#FF4A26] rounded-r-2xl">
            <div>
              <span className="text-xs text-[#FF4A26] font-bold uppercase tracking-widest block mb-3">
                WORK WITH US
              </span>
              <h4 className="font-display text-2xl font-bold uppercase tracking-tight text-white mb-4">
                Ready to turn your idea into a working MVP?
              </h4>
              <p className="text-sm text-white/70 font-sans leading-relaxed mb-8">
                Schedule a free strategy call and get a full timeline and scope estimate within 12 hours.
              </p>
            </div>
            <a href="#contact">
              <MagneticButton variant="primary" size="md" className="w-full">
                Book a Strategy Call
                <ArrowUpRight className="w-4 h-4 ml-1" />
              </MagneticButton>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
