"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Sparkles,
  Terminal,
  TrendingUp,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { FloatingMockup } from "./floating-mockup";

interface HeroSectionProps {
  onOpenModal: () => void;
}

export function HeroSection({ onOpenModal }: HeroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      setMousePos({
        x: (e.clientX / innerWidth - 0.5) * 30,
        y: (e.clientY / innerHeight - 0.5) * 30,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center items-center pt-32 pb-20 px-4 sm:px-6 overflow-hidden"
    >
      {/* Editorial Pill Tag */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-xs font-mono text-zinc-300 mb-8 backdrop-blur-md shadow-inner"
      >
        <span className="w-2 h-2 rounded-full bg-[#3467C6] animate-ping" />
        <span className="text-[#3467C6] font-semibold">
          SYD INNOVATIONS 3.0
        </span>
        <span className="text-zinc-600">|</span>
        <span>PRODUCT ENGINEERING STUDIO</span>
      </motion.div>

      {/* Massive Editorial Hero Headline */}
      <motion.div
        style={{ y: heroY, opacity: heroOpacity }}
        className="text-center max-w-6xl z-10 flex flex-col items-center"
      >
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl sm:text-7xl md:text-8xl lg:text-[120px] font-black tracking-tighter leading-[0.92] text-white text-balance max-w-5xl"
        >
          Building Products That{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#3467C6] to-[#F06565] italic font-serif font-normal">
            Build Businesses.
          </span>
        </motion.h1>

        {/* Generous Editorial Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 text-lg sm:text-xl md:text-2xl text-zinc-400 max-w-3xl font-light leading-relaxed text-balance"
        >
          We partner with founders and ambitious businesses to design, build,
          launch, and scale modern SaaS platforms, AI applications, and digital
          ecosystems that drive measurable business impact.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4 z-20"
        >
          <button
            type="button"
            onClick={onOpenModal}
            className="group relative px-8 py-4 rounded-full bg-[#3467C6] text-white font-medium text-sm sm:text-base tracking-wide shadow-2xl shadow-[#3467C6]/30 hover:bg-[#3d73da] hover:shadow-[#3467C6]/50 transition-all duration-300 flex items-center gap-3 active:scale-95"
          >
            <Sparkles className="w-4 h-4 text-[#F06565] animate-spin-slow" />
            <span>Build Your Product</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <a
            href="#products"
            className="px-8 py-4 rounded-full bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 hover:text-white border border-white/10 font-medium text-sm sm:text-base backdrop-blur-md transition-all duration-300 flex items-center gap-2"
          >
            <span>Explore Our Products</span>
          </a>
        </motion.div>

        {/* Live Metrics Ribbon */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 pt-8 border-t border-white/10 text-left w-full max-w-4xl"
        >
          <div>
            <div className="text-3xl sm:text-4xl font-bold font-mono text-white flex items-center gap-1">
              <span>5</span>
              <span className="text-[#F06565] text-2xl">+</span>
            </div>
            <div className="text-xs text-zinc-500 font-mono mt-1">
              PROPRIETARY SAAS PRODUCTS
            </div>
          </div>

          <div>
            <div className="text-3xl sm:text-4xl font-bold font-mono text-white flex items-center gap-1">
              <span>99.9</span>
              <span className="text-[#3467C6] text-2xl">%</span>
            </div>
            <div className="text-xs text-zinc-500 font-mono mt-1">
              UPTIME ARCHITECTURE
            </div>
          </div>

          <div>
            <div className="text-3xl sm:text-4xl font-bold font-mono text-white flex items-center gap-1">
              <span>100</span>
              <span className="text-emerald-400 text-2xl">%</span>
            </div>
            <div className="text-xs text-zinc-500 font-mono mt-1">
              IN-HOUSE PRODUCT STUDIO
            </div>
          </div>

          <div>
            <div className="text-3xl sm:text-4xl font-bold font-mono text-white flex items-center gap-1">
              <span>$10M</span>
              <span className="text-zinc-400 text-2xl">+</span>
            </div>
            <div className="text-xs text-zinc-500 font-mono mt-1">
              CLIENT VALUE CREATED
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Floating 3D Workspace Elements (Mouse Parallax) */}
      <motion.div
        style={{
          x: mousePos.x * 0.8,
          y: mousePos.y * 0.8,
        }}
        className="w-full max-w-6xl mt-16 z-10 pointer-events-auto"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Mockup 1: TraviDesk Platform Preview */}
          <FloatingMockup
            title="TraviDesk — Travel Ops Engine"
            url="travidesk.sydinnovations.com"
            badge="LIVE SAAS"
            badgeColor="blue"
            delay={0.3}
            rotation={-2}
          >
            <div className="space-y-4">
              <div className="flex justify-between items-center text-xs text-zinc-400">
                <span className="flex items-center gap-2">
                  <Activity className="w-3.5 h-3.5 text-[#3467C6]" /> Flight
                  Booking Pipeline
                </span>
                <span className="text-emerald-400 font-mono">+34.2% MoM</span>
              </div>
              <div className="h-24 rounded-lg bg-gradient-to-br from-[#3467C6]/20 to-black p-3 border border-white/10 flex flex-col justify-between">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-zinc-300">Active Itineraries</span>
                  <span className="text-white font-bold">1,482</span>
                </div>
                <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                  <div className="bg-[#3467C6] h-full w-[78%]" />
                </div>
                <div className="flex justify-between text-[10px] text-zinc-400 font-mono">
                  <span>Synced GDS API</span>
                  <span className="text-emerald-400">Automated Dispatch</span>
                </div>
              </div>
            </div>
          </FloatingMockup>

          {/* Mockup 2: PlotCRM Pipeline Preview */}
          <FloatingMockup
            title="PlotCRM — Real Estate Core"
            url="plotcrm.sydinnovations.com"
            badge="ACTIVE DEALFLOW"
            badgeColor="coral"
            delay={0.5}
            rotation={0}
          >
            <div className="space-y-4">
              <div className="flex justify-between items-center text-xs text-zinc-400">
                <span className="flex items-center gap-2">
                  <TrendingUp className="w-3.5 h-3.5 text-[#F06565]" /> Plot
                  Developer Revenue
                </span>
                <span className="text-zinc-300 font-mono">$4.8M Managed</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/10">
                  <div className="text-[10px] text-zinc-500 font-mono">
                    LEADS CONVERTED
                  </div>
                  <div className="text-lg font-bold text-white font-mono mt-1">
                    84.2%
                  </div>
                </div>
                <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/10">
                  <div className="text-[10px] text-zinc-500 font-mono font-sans">
                    CONTRACTS SIGNED
                  </div>
                  <div className="text-lg font-bold text-[#F06565] font-mono mt-1">
                    340
                  </div>
                </div>
              </div>
            </div>
          </FloatingMockup>

          {/* Mockup 3: AI Code Engine Preview */}
          <FloatingMockup
            title="SydLeads — AI Engine"
            url="ai.sydinnovations.com"
            badge="AI LLM PIPELINE"
            badgeColor="emerald"
            delay={0.7}
            rotation={2}
          >
            <div className="space-y-2 font-mono text-xs text-zinc-300">
              <div className="flex items-center justify-between text-[11px] text-zinc-500 pb-2 border-b border-white/10">
                <span className="flex items-center gap-1.5">
                  <Terminal className="w-3 h-3 text-emerald-400" /> Vector
                  Inference
                </span>
                <span className="text-emerald-400">12ms</span>
              </div>
              <pre className="p-2.5 rounded-lg bg-black/60 border border-white/10 text-[11px] text-emerald-300/90 overflow-x-auto">
                {`const lead = await sydAI.evaluate({
  intent: "high_conversion",
  budget: "$50k+",
});`}
              </pre>
            </div>
          </FloatingMockup>
        </div>
      </motion.div>
    </section>
  );
}
