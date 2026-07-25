"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, HeartHandshake } from "lucide-react";
import { MagneticButton } from "@/components/common/magnetic-button";

interface DearFounderLetterProps {
  onOpenModal: () => void;
}

export function DearFounderLetter({ onOpenModal }: DearFounderLetterProps) {
  return (
    <section className="py-36 bg-[#F7F6F3] text-[#0A0A0A] border-b border-[#0A0A0A]/10 relative">
      <div className="max-w-4xl mx-auto px-6 sm:px-12 relative z-10 font-sans">
        
        {/* Letter Header */}
        <div className="flex items-center gap-3 mb-10 text-xs text-[#FF4A26] uppercase tracking-widest font-bold border-b border-[#0A0A0A]/10 pb-4">
          <HeartHandshake className="w-4 h-4 text-[#FF4A26]" />
          <span>A PERSONAL LETTER TO NON-TECHNICAL FOUNDERS</span>
        </div>

        {/* Letter Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#0A0A0A] leading-tight mb-10"
        >
          Building a software company shouldn&apos;t feel like a <span className="text-[#FF4A26] underline decoration-4 underline-offset-8">hostage negotiation</span>.
        </motion.h2>

        {/* Conversational Body */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-8 text-base sm:text-lg text-[#0A0A0A]/80 leading-relaxed font-sans"
        >
          <p>
            If you&apos;re reading this, you probably have a brilliant product idea. You see the market opportunity clearly. You know who your first paying customers will be.
          </p>

          <p className="font-bold text-[#0A0A0A] text-xl">
            There&apos;s just one massive bottleneck: You don&apos;t write code.
          </p>

          <p>
            So you start looking for options. You talk to traditional agencies that quote you $80,000 and 6 months for a simple prototype. Or you try hiring overseas freelancers who vanish after taking your deposit.
          </p>

          <p>
            Or worse — you spend months stressing in the &quot;startup graveyard&quot; watching competitors launch while your product remains trapped on a napkin.
          </p>

          {/* Callout Box */}
          <div className="my-12 p-8 sm:p-10 bg-[#0A0A0F] text-[#F7F6F3] border-l-4 border-[#FF4A26] space-y-4 rounded-r-2xl">
            <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-white">
              WE BUILT SYD INNOVATIONS TO ELIMINATE THIS NIGHTMARE.
            </h3>
            <p className="text-base text-white/80 leading-relaxed">
              We don&apos;t drown you in technical jargon. We don&apos;t inflate billable hours. We care about one thing only: **Turning your vision into a launch-ready, revenue-generating startup fast.**
            </p>
          </div>

          <p>
            When you partner with us, you get a dedicated execution squad that treats your product like their own. You get a functional app in 4 to 8 weeks, 100% intellectual property ownership, and direct access to founder-level strategy.
          </p>

          <div className="pt-8">
            <p className="font-display text-2xl font-bold uppercase text-[#0A0A0A] tracking-tight mb-2">
              To your product&apos;s success,
            </p>
            <span className="text-xs text-[#FF4A26] font-bold uppercase tracking-widest">
              SYD INNOVATIONS ENGINEERING TEAM
            </span>
          </div>
        </motion.div>

        {/* CTA Button */}
        <div className="mt-16 pt-10 border-t border-[#0A0A0A]/10">
          <MagneticButton variant="primary" size="lg" onClick={onOpenModal}>
            Book a Strategy Call
            <ArrowUpRight className="w-5 h-5 ml-1" />
          </MagneticButton>
        </div>

      </div>
    </section>
  );
}
