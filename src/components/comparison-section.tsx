"use client";

import { Building2, Check, Rocket, Sparkles, X } from "lucide-react";

interface ComparisonRow {
  dimension: string;
  traditional: string;
  sydInnovations: string;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    dimension: "Core Objective",
    traditional: "Billing hours & delivering isolated feature tickets.",
    sydInnovations: "Building scalable, high-conversion digital products.",
  },
  {
    dimension: "Product Mindset",
    traditional: "Writes code blindly without questioning user strategy.",
    sydInnovations:
      "Understands product-market fit because we build our own SaaS.",
  },
  {
    dimension: "Relationship Model",
    traditional: "Disappears after handoff & final invoice payment.",
    sydInnovations: "Acts as a long-term technology & engineering partner.",
  },
  {
    dimension: "Engineering Quality",
    traditional: "Outsourced junior devs with template codebases.",
    sydInnovations:
      "World-class senior architects, modern stack (Next.js 15, AI).",
  },
  {
    dimension: "Skin in the Game",
    traditional: "Zero risk; client absorbs all product failure risk.",
    sydInnovations:
      "Deep accountability; our SaaS products are our proof of quality.",
  },
];

export function ComparisonSection() {
  return (
    <section
      id="why-us"
      className="py-24 sm:py-32 px-4 sm:px-6 relative z-10 bg-[#09090B]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-[#3467C6]">
            <Sparkles className="w-3.5 h-3.5 text-[#F06565]" />
            <span>THE SYD DIFFERENCE</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tighter text-white">
            Why Founders & Enterprises <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#3467C6] to-[#F06565]">
              Choose SYD Innovations.
            </span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base font-light leading-relaxed">
            We are NOT an outsourcing software shop. We are product builders who
            craft world-class software.
          </p>
        </div>

        {/* Comparison Matrix Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Traditional Agency Card */}
          <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-rose-500/20 bg-rose-950/10 space-y-6 relative overflow-hidden">
            <div className="flex items-center gap-3 pb-4 border-b border-rose-500/20 text-rose-400">
              <Building2 className="w-6 h-6" />
              <div>
                <div className="text-xs font-mono tracking-wider opacity-70">
                  TRADITIONAL AGENCY
                </div>
                <div className="text-xl font-bold text-white">
                  Outsourcing Shop
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {COMPARISON_ROWS.map((row) => (
                <div key={row.dimension} className="space-y-1">
                  <div className="text-xs font-mono text-zinc-500">
                    {row.dimension}
                  </div>
                  <div className="flex items-start gap-2.5 text-sm text-zinc-400">
                    <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                    <span>{row.traditional}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SYD Innovations Studio Card */}
          <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-[#3467C6]/40 bg-[#3467C6]/10 space-y-6 relative overflow-hidden shadow-2xl shadow-[#3467C6]/10">
            <div className="absolute top-0 right-0 px-4 py-1.5 bg-[#3467C6] text-white text-[11px] font-mono font-bold rounded-bl-2xl">
              RECOMMENDED PARTNER
            </div>

            <div className="flex items-center gap-3 pb-4 border-b border-[#3467C6]/30 text-[#3467C6]">
              <Rocket className="w-6 h-6 text-[#F06565]" />
              <div>
                <div className="text-xs font-mono tracking-wider text-[#3467C6]">
                  SYD INNOVATIONS 3.0
                </div>
                <div className="text-xl font-bold text-white">
                  Product Engineering Studio
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {COMPARISON_ROWS.map((row) => (
                <div key={row.dimension} className="space-y-1">
                  <div className="text-xs font-mono text-[#3467C6] font-semibold">
                    {row.dimension}
                  </div>
                  <div className="flex items-start gap-2.5 text-sm text-white font-medium">
                    <Check className="w-4 h-4 text-[#F06565] shrink-0 mt-0.5" />
                    <span>{row.sydInnovations}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
