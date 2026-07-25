"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Zap, ShieldCheck, Activity, Code2, Heart, CheckCircle2 } from "lucide-react";

interface QualityStandard {
  id: string;
  name: string;
  subtitle: string;
  icon: any;
  principles: string[];
  goal: string;
}

const QUALITY_STANDARDS: QualityStandard[] = [
  {
    id: "performance",
    name: "01. Fast Performance",
    subtitle: "Quick Loading & Instant Response",
    icon: Zap,
    principles: ["Instant page loads", "Smooth transitions", "No lag on mobile devices"],
    goal: "User Delight",
  },
  {
    id: "security",
    name: "02. Data Security",
    subtitle: "Built-In Protection for Your Business",
    icon: ShieldCheck,
    principles: ["Encrypted customer data", "Secure user logins", "Protected payment flows"],
    goal: "Data Privacy",
  },
  {
    id: "reliability",
    name: "03. 24/7 Reliability",
    subtitle: "Dependable Online Operations",
    icon: Activity,
    principles: ["Continuous uptime", "Automated daily backups", "Zero crash tolerance"],
    goal: "Peace of Mind",
  },
  {
    id: "clean-code",
    name: "04. Clean Architecture",
    subtitle: "Easy Maintenance & Future Upgrades",
    icon: Code2,
    principles: ["Well-structured code", "Easy for new features", "No technical debt"],
    goal: "Long-Term Value",
  },
  {
    id: "design",
    name: "05. Intuitive Design",
    subtitle: "Simple for Anyone to Use",
    icon: Heart,
    principles: ["Clear screen navigation", "Accessible text & buttons", "No user training required"],
    goal: "High Adoption",
  },
];

export function TechPipeline() {
  const [selectedStandard, setSelectedStandard] = useState<QualityStandard>(QUALITY_STANDARDS[0]);

  return (
    <section id="architecture" className="py-24 sm:py-32 px-6 sm:px-12 bg-[#FAFAFA] text-[#111111] relative z-10 border-t border-zinc-200">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="label-mono text-[#3467C6]">
            OUR ENGINEERING COMMITMENT
          </div>
          <h2 className="text-editorial-title text-[#111111]">
            Our 5 Engineering Standards. <br />
            <span className="text-zinc-500 font-bold">
              Quality You Can Measure.
            </span>
          </h2>
          <p className="text-zinc-600 text-sm sm:text-base font-normal leading-relaxed">
            You don&apos;t need to understand technical jargon to evaluate great software. Every product we build meets five strict quality standards.
          </p>
        </div>

        {/* Horizontal Standard Selector */}
        <div className="relative p-6 sm:p-10 rounded-3xl bg-white border border-zinc-200 overflow-hidden shadow-xl shadow-black/5">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative z-10">
            {QUALITY_STANDARDS.map((standard) => {
              const Icon = standard.icon;
              const isSelected = selectedStandard.id === standard.id;
              return (
                <button
                  type="button"
                  key={standard.id}
                  onClick={() => setSelectedStandard(standard)}
                  className={`p-6 rounded-2xl text-left transition-all duration-300 border flex flex-col justify-between h-48 ${
                    isSelected
                      ? "bg-[#3467C6]/10 border-[#3467C6] text-[#111111] shadow-md scale-105"
                      : "bg-[#FAFAFA] border-zinc-200 text-zinc-500 hover:text-[#111111]"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <Icon className={`w-6 h-6 ${isSelected ? "text-[#F06565]" : "text-zinc-400"}`} />
                    <span className="label-mono text-[#3467C6] text-[10px]">
                      {standard.goal}
                    </span>
                  </div>

                  <div>
                    <div className="label-mono text-zinc-500 text-[10px] mb-1">{standard.name}</div>
                    <div className="text-sm font-bold text-[#111111] leading-tight">
                      {standard.subtitle}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Standard Detail Box */}
        <motion.div
          key={selectedStandard.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="p-8 rounded-3xl bg-white border border-zinc-200 shadow-xl shadow-black/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
        >
          <div>
            <div className="label-mono text-[#F06565]">QUALITY GUARANTEE</div>
            <h3 className="text-2xl font-bold text-[#111111] mt-1">{selectedStandard.subtitle}</h3>
            <div className="label-mono text-[#3467C6] mt-1 text-[11px]">
              TARGET: {selectedStandard.goal}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {selectedStandard.principles.map((item) => (
              <span
                key={item}
                className="px-3 py-1.5 rounded-lg bg-[#FAFAFA] border border-zinc-200 label-mono text-[#111111] text-[11px] flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#3467C6]" />
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
