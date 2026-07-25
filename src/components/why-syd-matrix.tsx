"use client";

import { motion } from "framer-motion";
import { Check, X, Building2, Sparkles } from "lucide-react";

interface ComparisonRow {
  dimension: string;
  traditional: string;
  syd: string;
}

const ROWS: ComparisonRow[] = [
  {
    dimension: "Long-Term Commitment",
    traditional: "Delivers code, sends final invoice, and disappears.",
    syd: "Stays by your side after launch as your long-term technology partner.",
  },
  {
    dimension: "Product Mindset",
    traditional: "Writes code to spec without testing if users actually want it.",
    syd: "Applies real product experience because we build and run our own software.",
  },
  {
    dimension: "Engineering Quality",
    traditional: "Outsourced developers using generic templates.",
    syd: "Experienced product builders creating clean, custom, maintainable software.",
  },
  {
    dimension: "Accountability",
    traditional: "Zero skin in the game; client absorbs all failure risk.",
    syd: "Deep accountability; our own products are living proof of our standards.",
  },
];

export function WhySydMatrix() {
  return (
    <section id="why-us" className="py-24 sm:py-32 px-6 sm:px-12 bg-[#09090B] text-[#FAFAFA] relative z-10 border-t border-zinc-900 overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto space-y-4"
        >
          <div className="label-mono text-[#3467C6]">
            THE SYD DIFFERENCE
          </div>
          <h2 className="text-editorial-title text-white">
            Product Builders. <br />
            <span className="text-zinc-400 font-bold">
              Not Outsourcing Vendors.
            </span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base font-normal leading-relaxed">
            Traditional agencies sell billable hours. We build custom software with a product-owner mindset because we run software products ourselves.
          </p>
        </motion.div>

        {/* Side-by-Side Comparison Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Traditional Agency Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="p-8 sm:p-10 rounded-3xl bg-zinc-900/40 border border-zinc-800 space-y-8"
          >
            <div className="flex items-center gap-3 pb-4 border-b border-zinc-800 text-zinc-400">
              <Building2 className="w-6 h-6 text-zinc-500" />
              <div>
                <div className="label-mono opacity-70 text-[10px]">TYPICAL AGENCY</div>
                <div className="text-xl font-bold text-white">Outsourcing Vendor</div>
              </div>
            </div>

            <div className="space-y-6">
              {ROWS.map((row) => (
                <div key={row.dimension} className="space-y-1">
                  <div className="label-mono text-zinc-500 text-[10px]">{row.dimension}</div>
                  <div className="flex items-start gap-2.5 text-sm text-zinc-400 font-normal">
                    <X className="w-4 h-4 text-[#F06565] shrink-0 mt-0.5" />
                    <span>{row.traditional}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* SYD Innovations Studio Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            whileHover={{ y: -5 }}
            className="p-8 sm:p-10 rounded-3xl bg-[#121218] border border-[#3467C6]/40 space-y-8 shadow-2xl shadow-[#3467C6]/10 relative transition-transform duration-300"
          >
            <div className="absolute top-0 right-0 px-4 py-1.5 bg-[#3467C6] text-white label-mono text-[10px] rounded-bl-2xl">
              PRODUCT PARTNER
            </div>

            <div className="flex items-center gap-3 pb-4 border-b border-[#3467C6]/30 text-[#3467C6]">
              <Sparkles className="w-6 h-6 text-[#F06565]" />
              <div>
                <div className="label-mono text-[#3467C6] text-[10px]">SYD INNOVATIONS</div>
                <div className="text-xl font-bold text-white">Dedicated Product Studio</div>
              </div>
            </div>

            <div className="space-y-6">
              {ROWS.map((row) => (
                <div key={row.dimension} className="space-y-1">
                  <div className="label-mono text-[#3467C6] text-[10px]">{row.dimension}</div>
                  <div className="flex items-start gap-2.5 text-sm text-white font-medium">
                    <Check className="w-4 h-4 text-[#F06565] shrink-0 mt-0.5" />
                    <span>{row.syd}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
