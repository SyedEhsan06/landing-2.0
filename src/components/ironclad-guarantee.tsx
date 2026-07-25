"use client";

import React from "react";
import { motion } from "framer-motion";
import { Clock, CheckCircle2, Lock, Award, ArrowUpRight } from "lucide-react";
import { MagneticButton } from "@/components/common/magnetic-button";

interface IroncladGuaranteeProps {
  onOpenModal: () => void;
}

export function IroncladGuarantee({ onOpenModal }: IroncladGuaranteeProps) {
  const promises = [
    {
      title: "On-Time Delivery Guarantee",
      description: "Your MVP launches on the agreed milestone date, or we work for free until it is live.",
      icon: <Clock className="w-6 h-6 text-[#FF4A26]" />,
    },
    {
      title: "Bug-Free Production Guarantee",
      description: "Includes 90 days of full post-launch warranty & bug fixes with zero extra charges.",
      icon: <CheckCircle2 className="w-6 h-6 text-emerald-400" />,
    },
    {
      title: "100% IP & Code Ownership",
      description: "You own every line of code, database model, and technical asset from Day 1.",
      icon: <Lock className="w-6 h-6 text-[#4D5BFF]" />,
    },
  ];

  return (
    <section className="py-36 sm:py-44 bg-[#0A0A0F] text-[#F7F6F3] border-b border-white/10 relative">
      <div className="container mx-auto px-6 sm:px-12 relative z-10">
        
        {/* Bordered Guarantee Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-5xl mx-auto bg-[#12121A] p-8 sm:p-14 rounded-3xl border-2 border-[#FF4A26] relative shadow-2xl"
        >
          {/* Badge */}
          <div className="flex items-center gap-3 mb-8 text-xs text-[#FF4A26] uppercase tracking-widest font-bold">
            <Award className="w-5 h-5 text-[#FF4A26]" />
            <span>OUR THREE-PART IRONCLAD GUARANTEE</span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-white mb-6">
            ZERO RISK. <span className="text-[#FF4A26]">100% LAUNCH CONFIDENCE.</span>
          </h2>

          <p className="text-base sm:text-lg font-sans text-white/70 leading-relaxed max-w-3xl mb-12">
            We eliminate anxiety from software development by backing every single sprint with non-negotiable business promises.
          </p>

          {/* 3 Promise Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {promises.map((p, idx) => (
              <div key={idx} className="bg-[#0A0A0F] p-8 rounded-2xl border border-white/10 space-y-4">
                <div className="mb-4">{p.icon}</div>
                <h3 className="font-display text-xl font-extrabold uppercase text-white">
                  {p.title}
                </h3>
                <p className="text-sm font-sans text-white/70 leading-relaxed">
                  {p.description}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <span className="text-xs text-white/60 font-semibold uppercase tracking-wider">
              NO VENDOR LOCK-IN • STRICT NDA PROTECTION
            </span>
            <MagneticButton variant="primary" size="lg" onClick={onOpenModal}>
              Claim Risk-Free Sprint
              <ArrowUpRight className="w-5 h-5 ml-1" />
            </MagneticButton>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
