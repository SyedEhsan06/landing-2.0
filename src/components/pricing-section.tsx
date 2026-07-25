"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, ArrowUpRight, Server, ShieldCheck, Wrench } from "lucide-react";
import { MagneticButton } from "@/components/common/magnetic-button";

interface PricingSectionProps {
  onOpenModal: () => void;
}

interface Plan {
  name: string;
  badge?: string;
  popular?: boolean;
  price: string;
  period: string;
  timeline: string;
  description: string;
  features: string[];
  cta: string;
}

const plans: Plan[] = [
  {
    name: "THE PROTOTYPE",
    price: "$2,500",
    period: "ONWARDS (ONE-TIME BUILD)",
    timeline: "2-4 WEEKS",
    description: "Ideal for early-stage founders seeking a working prototype or core MVP to validate their idea and get first users fast.",
    features: [
      "Lightning-Fast, Scalable Web App",
      "Tailored Founder-Friendly UI/UX",
      "Bank-Grade Secure Data Storage",
      "Ready-to-Go User Logins & Payment Processing",
      "Mobile & Tablet Responsive Design",
      "Free Server Setup & Custom Domain Setup",
      "1 Month Dedicated Post-Launch Support",
    ],
    cta: "Start Your MVP Build",
  },
  {
    name: "THE MVP LAUNCH",
    popular: true,
    badge: "MOST POPULAR",
    price: "$5,999",
    period: "ONWARDS (FULL PRODUCT BUILD)",
    timeline: "6-8 WEEKS",
    description: "Complete end-to-end product development built to generate revenue, scale users, and impress investors.",
    features: [
      "High-Performance Platform Built to Scale",
      "Custom AI Automation to Replace Manual Work",
      "Enterprise-Grade Multi-User Security",
      "iOS & Android Mobile App Deployment",
      "Free Server Setup & Custom Domain Config",
      "Automated System Monitoring & Guaranteed Uptime",
      "3 Months Dedicated Engineering Support",
    ],
    cta: "Build Product Engine",
  },
  {
    name: "SCALE & MONTHLY CARE",
    price: "$299",
    period: "/ MONTH (OR CUSTOM TEAM)",
    timeline: "ONGOING SERVICE",
    description: "Dedicated monthly server care, maintenance SLA, and fractional engineering for scaling startups.",
    features: [
      "24/7 Server Monitoring & Cloud Management",
      "Monthly Bug Fixes & Feature Enhancements",
      "Automated Database Backups & Security Patches",
      "Custom Domain & SSL Management",
      "Priority SLA Response & Support Channel",
      "100% Intellectual Property Ownership",
    ],
    cta: "Get Monthly Support",
  },
];

export function PricingSection({ onOpenModal }: PricingSectionProps) {
  return (
    <section id="pricing" className="py-36 sm:py-44 bg-[#0A0A0F] text-[#F7F6F3] border-b border-white/10 relative">
      <div className="container mx-auto px-6 sm:px-12 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 pb-6 border-b border-white/10">
          <div>
            <div className="text-xs text-[#FF4A26] mb-3 font-bold uppercase tracking-wider">
              TRANSPARENT PRICING
            </div>
            <h2 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-white">
              PRICING STARTS AT <span className="text-[#FF4A26]">$2,500</span>.
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-xs text-white/60 max-w-xs leading-relaxed uppercase font-semibold tracking-wider">
            CLEAR SCOPE • FIXED TIMELINES • ZERO HIDDEN FEES
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10 items-stretch mb-20">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className={`bg-[#12121A] p-8 sm:p-12 rounded-3xl border flex flex-col justify-between relative ${plan.popular
                ? "border-[#FF4A26] shadow-2xl"
                : "border-white/10 hover:border-white/30"
                }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 right-8">
                  <div className="px-4 py-1.5 text-[11px] uppercase tracking-widest bg-[#FF4A26] text-white font-bold rounded-full shadow-lg">
                    MOST POPULAR
                  </div>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-6 text-xs text-white/60">
                  <span className="uppercase font-bold text-[#FF4A26]">TIER 0{idx + 1}</span>
                  <span className="font-semibold">{plan.timeline}</span>
                </div>

                <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-white mb-3">
                  {plan.name}
                </h3>

                <div className="mb-6 pb-6 border-b border-white/10">
                  <span className="font-display text-4xl sm:text-5xl font-black text-white">
                    {plan.price}
                  </span>
                  <span className="text-xs text-[#FF4A26] font-bold block mt-2 tracking-wider uppercase">
                    {plan.period}
                  </span>
                </div>

                <p className="text-sm font-sans text-white/70 leading-relaxed mb-8">
                  {plan.description}
                </p>

                {/* Features List */}
                <div className="space-y-3.5 mb-10 text-xs text-white/80 font-sans">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-[#FF4A26] shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-6 border-t border-white/10">
                <MagneticButton
                  variant={plan.popular ? "primary" : "secondary"}
                  size="md"
                  className="w-full"
                  onClick={onOpenModal}
                >
                  {plan.cta}
                  <ArrowUpRight className="w-4 h-4 ml-1" />
                </MagneticButton>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Server, Domain & Monthly Support Perks Banner */}
        <div className="p-8 sm:p-10 bg-[#12121A] rounded-3xl border border-white/10 grid grid-cols-1 md:grid-cols-3 gap-8 text-xs">
          <div className="flex items-start gap-4">
            <Server className="w-6 h-6 text-[#FF4A26] shrink-0 mt-0.5" />
            <div>
              <span className="text-white font-bold block uppercase mb-1.5 tracking-wider">FREE SERVER & DOMAIN SETUP</span>
              <span className="text-white/60 leading-relaxed block">We configure your cloud servers, SSL security, and custom domain at no extra charge.</span>
            </div>
          </div>

          <div className="flex items-start gap-4 border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-8">
            <Wrench className="w-6 h-6 text-[#4D5BFF] shrink-0 mt-0.5" />
            <div>
              <span className="text-white font-bold block uppercase mb-1.5 tracking-wider">OPTIONAL MONTHLY CARE ($299/MO)</span>
              <span className="text-white/60 leading-relaxed block">Ongoing maintenance, server monitoring, security updates, and bug fixes.</span>
            </div>
          </div>

          <div className="flex items-start gap-4 border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-8">
            <ShieldCheck className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-white font-bold block uppercase mb-1.5 tracking-wider">100% IP & CODE HANDOVER</span>
              <span className="text-white/60 leading-relaxed block">Complete ownership of source code, database access, and infrastructure.</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
