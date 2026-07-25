"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Layers, Cpu, TrendingUp } from "lucide-react";

interface CaseStudy {
  id: string;
  title: string;
  category: string;
  client: string;
  tagline: string;
  challenge: string;
  solution: string;
  metrics: { label: string; val: string }[];
  deliverables: string[];
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: "travel-os-case",
    title: "Travel Operations Engine",
    category: "Custom SaaS Platform",
    client: "Global Travel Agency Partner",
    tagline: "Unifying Fragmented Booking Workflows Into One Scalable Operating System.",
    challenge:
      "Agency operations were fragmented across spreadsheets, manual emails, and paper invoices—causing lost leads and slow customer response times.",
    solution:
      "Engineered a unified management platform combining lead tracking, automated PDF itinerary generation, supplier sync, and payment processing.",
    metrics: [
      { label: "Quotation Speed", val: "70% Faster" },
      { label: "Booking Volume", val: "3x Capacity" },
      { label: "System Uptime", val: "99.9% Reliable" },
    ],
    deliverables: ["Automated Itineraries", "Supplier Sync", "Payment Processing", "Lead Pipeline"],
  },
  {
    id: "proptech-case",
    title: "Housing Development Portal",
    category: "PropTech Operations",
    client: "Commercial Real Estate Developer",
    tagline: "Replacing Manual Land Paperwork With Interactive 2D Plot Maps & Installment Tracking.",
    challenge:
      "Developers struggled with double-booked land plots, manual paper allotment letters, and missed buyer installment payments across large schemes.",
    solution:
      "Designed and deployed a specialized real estate CRM with interactive 2D layout maps, automated payment schedule triggers, and instant contract generation.",
    metrics: [
      { label: "Payment Collection", val: "85% Increase" },
      { label: "Double-Bookings", val: "0% Incidents" },
      { label: "Contract Speed", val: "Instant PDF" },
    ],
    deliverables: ["2D Layout Maps", "Installment Schedules", "Digital Allotments", "Payment Alerts"],
  },
  {
    id: "lead-ai-case",
    title: "Sales Lead Intent Engine",
    category: "AI & Workflow Automation",
    client: "High-Volume B2B Sales Team",
    tagline: "Automating Lead Scoring & Team Routing To Double Conversion Rates.",
    challenge:
      "Sales teams were drowning in unqualified leads, wasting hundreds of hours following up on low-intent buyers while high-value prospects went cold.",
    solution:
      "Built an AI-assisted lead qualification engine that scores buyer intent in real-time, routes high-priority prospects to top reps, and triggers automated nurture sequences.",
    metrics: [
      { label: "Sales Conversion", val: "2.4x Higher" },
      { label: "Time Saved", val: "15 hrs/wk" },
      { label: "Lead Response", val: "< 2 Minutes" },
    ],
    deliverables: ["Intent Scoring", "Smart Rep Routing", "Automated Sequences", "Activity Logging"],
  },
];

export function CaseStudies({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <section id="work" className="py-24 sm:py-32 px-6 sm:px-12 bg-[#FAFAFA] text-[#111111] border-t border-zinc-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-zinc-200">
          <div>
            <div className="label-mono text-[#3467C6] mb-3">
              FEATURED CASE STUDIES
            </div>
            <h2 className="text-editorial-title text-[#111111]">
              Real Proof. <br />
              <span className="text-zinc-500 font-bold">
                Real Business Impact.
              </span>
            </h2>
          </div>
          <p className="text-zinc-600 text-base max-w-md font-normal leading-relaxed">
            Explore how we engineer custom software to solve operational bottlenecks, increase efficiency, and drive measurable growth.
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="space-y-16">
          {CASE_STUDIES.map((study, idx) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className="bg-white border border-zinc-200 rounded-3xl p-8 sm:p-12 shadow-xl shadow-black/5 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative overflow-hidden"
            >
              {/* Left Column: Challenge / Solution / Impact */}
              <div className="lg:col-span-7 space-y-8">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full label-mono bg-[#3467C6]/10 text-[#3467C6] text-[10px]">
                      {study.category}
                    </span>
                    <span className="label-mono text-zinc-400 text-[10px]">
                      // {study.client}
                    </span>
                  </div>

                  <h3 className="text-3xl sm:text-4xl font-extrabold text-[#111111]">
                    {study.title}
                  </h3>

                  <p className="text-lg text-[#3467C6] font-bold leading-snug">
                    {study.tagline}
                  </p>
                </div>

                {/* Challenge & Solution Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-zinc-100">
                  <div className="space-y-2">
                    <div className="label-mono text-zinc-400 text-[10px] flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-[#F06565]" />
                      <span>THE CHALLENGE</span>
                    </div>
                    <p className="text-xs text-zinc-600 font-normal leading-relaxed">
                      {study.challenge}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="label-mono text-[#3467C6] text-[10px] flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5 text-[#3467C6]" />
                      <span>OUR SOLUTION</span>
                    </div>
                    <p className="text-xs text-zinc-600 font-normal leading-relaxed">
                      {study.solution}
                    </p>
                  </div>
                </div>

                {/* Deliverables Pills */}
                <div className="pt-2 flex flex-wrap items-center gap-2">
                  <span className="label-mono text-zinc-400 text-[10px] mr-2">DELIVERABLES:</span>
                  {study.deliverables.map((cap) => (
                    <span key={cap} className="px-2.5 py-1 rounded-md bg-[#FAFAFA] border border-zinc-200 label-mono text-[#111111] text-[10px]">
                      {cap}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Column: Impact Metrics */}
              <div className="lg:col-span-5 bg-[#09090B] text-white p-6 sm:p-8 rounded-2xl space-y-6 flex flex-col justify-between h-full border border-zinc-800">
                <div>
                  <div className="label-mono text-[#3467C6] text-[10px] flex items-center gap-1.5 mb-4">
                    <TrendingUp className="w-4 h-4 text-[#F06565]" />
                    <span>MEASURABLE BUSINESS IMPACT</span>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    {study.metrics.map((m) => (
                      <div key={m.label} className="p-4 rounded-xl bg-white/[0.03] border border-zinc-800 flex justify-between items-center">
                        <span className="label-mono text-zinc-400 text-[11px]">{m.label}</span>
                        <span className="text-lg font-extrabold text-white">{m.val}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onOpenModal}
                  className="w-full py-3.5 rounded-xl bg-white text-[#111111] label-mono text-[11px] hover:bg-[#3467C6] hover:text-white transition-all flex items-center justify-center gap-2 active:scale-95 shadow-md mt-4 font-bold"
                >
                  <span>Build Similar Solution</span>
                  <ArrowUpRight className="w-4 h-4 text-[#F06565]" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
