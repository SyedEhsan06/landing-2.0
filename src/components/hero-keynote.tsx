"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, TrendingUp, Cpu, ShieldCheck } from "lucide-react";
import { MagneticButton } from "@/components/common/magnetic-button";

interface HeroKeynoteProps {
  onOpenModal: () => void;
}

export function HeroKeynote({ onOpenModal }: HeroKeynoteProps) {
  const [activeTab, setActiveTab] = useState<"architecture" | "engine" | "scale">("architecture");

  return (
    <section className="relative min-h-[90vh] pt-36 pb-28 bg-[#F7F6F3] text-[#0A0A0A] overflow-hidden flex flex-col justify-between border-b border-[#0A0A0A]/10">

      <div className="container mx-auto px-6 sm:px-12 relative z-10">
        {/* Simple Header Bar */}
        <div className="flex items-center justify-between mb-12 pb-4 border-b border-[#0A0A0A]/10">
          <span className="text-xs uppercase tracking-widest text-[#0A0A0A]/60 font-semibold">
            SOFTWARE DEVELOPMENT STUDIO
          </span>
          <span className="text-xs uppercase tracking-widest text-[#FF4A26] font-semibold">
            READY TO LAUNCH
          </span>
        </div>

        {/* Asymmetric Grid: Headline Left (7 cols), Visual Showcase Right (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* Left Column: Kinetic Easy English Display Headline */}
          <div className="lg:col-span-7 flex flex-col text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1 className="font-display text-display-hero uppercase tracking-tight text-[#0A0A0A]">
                <span className="block font-light text-[#0A0A0A]/80">BUILD YOUR</span>
                <span className="block font-extrabold text-[#0A0A0A]">MVP FAST.</span>
                <span className="block font-extrabold text-[#FF4A26]">GET USERS.</span>
              </h1>
            </motion.div>

            {/* Easy English Subtitle & Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 max-w-xl"
            >
              <p className="text-lg sm:text-xl font-normal text-[#0A0A0A]/70 leading-relaxed font-sans">
                We turn your napkin sketch into a simple, working web or mobile app that gets real paying customers. No tech words, no long delays.
              </p>

              <div className="mt-12 flex flex-wrap items-center gap-6">
                <MagneticButton variant="primary" size="lg" onClick={onOpenModal}>
                  Book a Free Call
                  <ArrowUpRight className="w-5 h-5 ml-1" />
                </MagneticButton>

                <a href="#pricing">
                  <MagneticButton variant="outline" size="lg">
                    See Our Pricing
                  </MagneticButton>
                </a>
              </div>

              {/* Easy English Highlights */}
              <div className="mt-16 pt-8 border-t border-[#0A0A0A]/10 grid grid-cols-3 gap-6 text-xs text-[#0A0A0A]/70">
                <div>
                  <span className="block text-[#FF4A26] font-bold uppercase tracking-wider mb-1">SPEED</span>
                  4–8 Weeks Launch
                </div>
                <div>
                  <span className="block text-[#FF4A26] font-bold uppercase tracking-wider mb-1">OWNERSHIP</span>
                  100% You Own Code
                </div>
                <div>
                  <span className="block text-[#FF4A26] font-bold uppercase tracking-wider mb-1">GUARANTEE</span>
                  On-Time & Bug Free
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Visual Showcase in Easy English */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#0A0A0F] text-[#F7F6F3] p-8 sm:p-10 rounded-2xl border-l-4 border-[#FF4A26] shadow-2xl space-y-8"
            >
              {/* Dashboard Header */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10 text-xs">
                <span className="uppercase text-white font-bold tracking-wider">LIVE APP DEMO</span>
                <span className="text-[#FF4A26] font-bold tracking-wider">ONLINE</span>
              </div>

              {/* Easy English Tabs */}
              <div className="flex items-center gap-3 text-xs">
                <button
                  onClick={() => setActiveTab("architecture")}
                  className={`px-4 py-2 rounded-lg transition-all cursor-pointer font-semibold ${activeTab === "architecture"
                      ? "bg-[#FF4A26] text-white"
                      : "bg-white/5 text-white/70 hover:bg-white/10"
                    }`}
                >
                  App Revenue
                </button>
                <button
                  onClick={() => setActiveTab("engine")}
                  className={`px-4 py-2 rounded-lg transition-all cursor-pointer font-semibold ${activeTab === "engine"
                      ? "bg-[#FF4A26] text-white"
                      : "bg-white/5 text-white/70 hover:bg-white/10"
                    }`}
                >
                  AI Help
                </button>
                <button
                  onClick={() => setActiveTab("scale")}
                  className={`px-4 py-2 rounded-lg transition-all cursor-pointer font-semibold ${activeTab === "scale"
                      ? "bg-[#FF4A26] text-white"
                      : "bg-white/5 text-white/70 hover:bg-white/10"
                    }`}
                >
                  Safety & Speed
                </button>
              </div>

              {/* Easy English Card Panels */}
              <div className="bg-[#12121A] p-6 rounded-xl border border-white/10 space-y-4">
                {activeTab === "architecture" && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-white/60 uppercase tracking-wider">MONEY MADE THIS MONTH</span>
                      <TrendingUp className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div className="font-display text-4xl font-extrabold text-emerald-400">
                      $28,450 / mo
                    </div>
                    <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                      <div className="bg-emerald-400 h-full w-[85%]" />
                    </div>
                    <div className="flex justify-between text-xs text-white/70">
                      <span>Checkout Speed: Instant</span>
                      <span>Happy Users: 99.4%</span>
                    </div>
                  </div>
                )}

                {activeTab === "engine" && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-white/60 uppercase tracking-wider">QUESTIONS ANSWERED BY AI</span>
                      <Cpu className="w-4 h-4 text-[#4D5BFF]" />
                    </div>
                    <div className="font-display text-4xl font-extrabold text-[#4D5BFF]">
                      82% Automatic
                    </div>
                    <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                      <div className="bg-[#4D5BFF] h-full w-[82%]" />
                    </div>
                    <div className="flex justify-between text-xs text-white/70">
                      <span>Response Time: 1 Second</span>
                      <span>24/7 Smart Bot</span>
                    </div>
                  </div>
                )}

                {activeTab === "scale" && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-white/60 uppercase tracking-wider">APP ONLINE GUARANTEE</span>
                      <ShieldCheck className="w-4 h-4 text-[#FF4A26]" />
                    </div>
                    <div className="font-display text-4xl font-extrabold text-white">
                      99.99% Online
                    </div>
                    <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                      <div className="bg-[#FF4A26] h-full w-[99.9%]" />
                    </div>
                    <div className="flex justify-between text-xs text-white/70">
                      <span>Fast Loading: 0.1 sec</span>
                      <span>Bank-Level Security</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Status Footer */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/60">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#FF4A26]" />
                  100% YOU OWN THE CODE
                </span>
                <span>PRODUCTION READY</span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Ticker */}
      <div className="mt-20 pt-4 border-t border-[#0A0A0A]/10 bg-[#0A0A0F] text-[#F7F6F3] py-4 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee text-xs tracking-widest uppercase">
          <span className="mx-8 flex items-center gap-3">
            WE TURN NAPKIN SKETCHES INTO WORKING APPS
          </span>
          <span className="mx-8 flex items-center gap-3">
            ZERO TECH WORDS • 100% CODE OWNERSHIP
          </span>
          <span className="mx-8 flex items-center gap-3">
            LAUNCHED ON TIME GUARANTEE
          </span>
          <span className="mx-8 flex items-center gap-3">
            BUILT TO MAKE YOU REVENUE FAST
          </span>
        </div>
      </div>
    </section>
  );
}
