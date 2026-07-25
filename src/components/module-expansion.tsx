"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Check, Star } from "lucide-react";

interface SolutionPillar {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  outcomes: string[];
  focus: string;
  isPrimary?: boolean;
}

const PILLARS: SolutionPillar[] = [
  {
    id: "mvp-development",
    number: "01",
    title: "MVP Development",
    subtitle: "Validate Ideas. Launch Quickly. Reach Users Faster.",
    description:
      "Our flagship offering for founders and business leaders. We focus strictly on essential features to get clean, functional software into real users' hands fast.",
    outcomes: [
      "Validate product ideas with real customer feedback",
      "Fast timeline from initial concept to live launch",
      "Intuitive user interfaces built for high adoption",
      "Solid technical foundation ready for future scaling",
    ],
    focus: "FLAGSHIP OFFERING",
    isPrimary: true,
  },
  {
    id: "custom-software",
    number: "02",
    title: "Custom Software Development",
    subtitle: "Business Software, Internal Tools & Platforms",
    description:
      "We don't build generic marketing websites. We build custom operational software, internal team tools, management dashboards, and enterprise platforms tailored to your workflows.",
    outcomes: [
      "Custom internal operational platforms",
      "Executive management dashboards & data views",
      "Replaces manual paperwork and spreadsheets",
      "Connects existing business tools into one workflow",
    ],
    focus: "BUSINESS SOFTWARE",
  },
  {
    id: "saas-development",
    number: "03",
    title: "SaaS Product Development",
    subtitle: "Subscription Platforms & Scalable Systems",
    description:
      "SaaS product development is our core specialty. Because we build and operate our own software products, we understand multi-tenant accounts, subscription billing, analytics, and user retention.",
    outcomes: [
      "Multi-tenant customer account architecture",
      "Automated subscription & recurring billing flows",
      "Customer analytics & usage dashboards",
      "High reliability, security, and continuous uptime",
    ],
    focus: "OUR SPECIALTY",
  },
  {
    id: "ai-solutions",
    number: "04",
    title: "AI Solutions",
    subtitle: "AI-Powered Products & Workflow Automation",
    description:
      "Instead of generic AI hype, we engineer practical AI-powered software products, internal AI assistants, document intelligence systems, vision tools, and automated AI agents.",
    outcomes: [
      "Internal AI assistants for team productivity",
      "Automated document intelligence & data extraction",
      "Smart workflow automation & AI agent routing",
      "Custom language model & vision tool integrations",
    ],
    focus: "PRACTICAL AI",
  },
];

export function ModuleExpansion() {
  const [activePillar, setActivePillar] = useState<SolutionPillar>(PILLARS[0]);

  return (
    <section id="modules" className="py-32 px-6 sm:px-12 bg-[#FAFAFA] text-[#111111] border-t border-zinc-200">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-zinc-200">
          <div>
            <div className="label-mono text-[#3467C6] mb-3">
              FOUR CORE OFFERINGS
            </div>
            <h2 className="text-editorial-title text-[#111111]">
              How We Help You Build. <br />
              <span className="text-zinc-500 font-bold">
                Four Focused Offerings.
              </span>
            </h2>
          </div>
          <p className="text-zinc-600 text-base max-w-md font-normal leading-relaxed">
            Rather than listing dozens of services, we focus on four core pillars engineered around real business outcomes.
          </p>
        </div>

        {/* Interactive 4-Pillar Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column Selector */}
          <div className="lg:col-span-5 space-y-4">
            {PILLARS.map((pillar) => {
              const isActive = activePillar.id === pillar.id;
              return (
                <button
                  type="button"
                  key={pillar.id}
                  onClick={() => setActivePillar(pillar)}
                  className={`w-full text-left py-6 px-5 rounded-2xl transition-all duration-300 flex items-center justify-between border ${
                    isActive
                      ? "bg-white border-[#3467C6] text-[#111111] shadow-xl shadow-black/5 scale-[1.01]"
                      : "bg-[#FAFAFA] border-zinc-200/80 text-zinc-500 hover:text-[#111111] hover:bg-white/60"
                  }`}
                >
                  <div className="flex items-center gap-5">
                    <span className="label-mono text-[#F06565]">
                      {pillar.number}
                    </span>
                    <div>
                      <div className="text-xl font-bold tracking-tight flex items-center gap-2">
                        <span>{pillar.title}</span>
                        {pillar.isPrimary && (
                          <Star className="w-4 h-4 text-[#F06565] fill-[#F06565]" />
                        )}
                      </div>
                      <div className="label-mono text-zinc-500 mt-0.5 text-[10px]">
                        {pillar.focus}
                      </div>
                    </div>
                  </div>
                  <span className="label-mono text-[#3467C6]">
                    {pillar.isPrimary ? "★ TOP" : ""}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Detail Column */}
          <div className="lg:col-span-7 sticky top-32">
            <motion.div
              key={activePillar.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="p-8 sm:p-12 bg-white border border-zinc-200 shadow-xl shadow-black/5 space-y-8 rounded-3xl"
            >
              <div className="space-y-2 pb-6 border-b border-zinc-200">
                <div className="flex items-center justify-between">
                  <span className="label-mono text-[#3467C6]">
                    PILLAR {activePillar.number} // {activePillar.focus}
                  </span>
                  {activePillar.isPrimary && (
                    <span className="px-3 py-1 rounded-full bg-[#F06565]/10 text-[#F06565] label-mono text-[10px]">
                      RECOMMENDED FOR STARTUPS
                    </span>
                  )}
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#111111]">
                  {activePillar.subtitle}
                </h3>
              </div>

              <p className="text-zinc-600 text-base font-normal leading-relaxed">
                {activePillar.description}
              </p>

              <div className="space-y-4 pt-4">
                <div className="label-mono text-zinc-400">
                  WHAT WE DELIVER
                </div>
                <div className="space-y-3">
                  {activePillar.outcomes.map((outcome) => (
                    <div key={outcome} className="flex items-start gap-3 text-sm text-zinc-700 font-normal">
                      <div className="p-1 rounded-md bg-[#3467C6]/10 text-[#3467C6] shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span>{outcome}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
