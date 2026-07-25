"use client";

import React from "react";
import { motion } from "framer-motion";
import { Quote, ArrowUpRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

interface ProcessStep {
  number: string;
  watermark: string;
  title: string;
  description: string;
  deliverables: string[];
}

const processSteps: ProcessStep[] = [
  {
    number: "01",
    watermark: "1",
    title: "Discovery & Blueprint",
    description:
      "We map your business goals into a clear product roadmap and feature list.",
    deliverables: ["Revenue Model Mapping", "Feature Roadmap", "Fixed Timeline"],
  },
  {
    number: "02",
    watermark: "2",
    title: "UI & Interactive Prototype",
    description:
      "You get a clickable, high-fidelity design to test before we write a single line of code.",
    deliverables: ["Clickable Design Prototype", "Founder User Flows", "Mobile Design"],
  },
  {
    number: "03",
    watermark: "3",
    title: "Development Sprints",
    description:
      "Fast, bi-weekly updates with live demo links to test features as they are built.",
    deliverables: ["Live Staging Demos", "Bi-Weekly Updates", "Clean Production Code"],
  },
  {
    number: "04",
    watermark: "4",
    title: "Launch & Scale",
    description:
      "Bank-grade security checks, cloud server setup, and 100% IP handover.",
    deliverables: ["Security & Uptime Audit", "100% IP Ownership", "Dedicated Support"],
  },
];

interface ProcessTimelineProps {
  onOpenModal?: () => void;
}

export function ProcessTimeline({ onOpenModal }: ProcessTimelineProps = {}) {
  return (
    <section id="process" className="py-36 sm:py-44 bg-[#F7F6F3] text-[#0A0A0A] border-b border-[#0A0A0A]/10 relative overflow-hidden">
      <div className="container mx-auto px-6 sm:px-12 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 pb-6 border-b border-[#0A0A0A]/10">
          <div>
            <div className="text-xs font-bold text-[#FF4A26] mb-3 uppercase tracking-wider">
              TRANSPARENT WORKFLOW
            </div>
            <h2 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-[#0A0A0A]">
              WE HAVE THE BEST TEAM <br className="hidden sm:inline" />
              <span className="text-[#FF4A26]">& BEST PROCESS</span>.
            </h2>
          </div>
          <div className="mt-6 md:mt-0 max-w-sm">
            <p className="text-sm font-sans text-[#0A0A0A]/70 leading-relaxed mb-4">
              A simple, predictable roadmap from your initial napkin sketch to a working, revenue-generating product.
            </p>
            <Link href="/strategy-session">
              <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FF4A26] text-white text-xs font-bold uppercase hover:bg-[#e03e1d] transition-colors shadow-md rounded-xl">
                Get Started Now <ArrowUpRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>

        {/* Desktop Organic Curved Wave Track */}
        <div className="hidden lg:block relative min-h-[480px] mb-24">

          {/* Smooth Curved SVG Wave Line */}
          <svg
            className="absolute top-0 left-0 w-full h-full pointer-events-none z-0"
            viewBox="0 0 1200 400"
            fill="none"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="waveLineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF4A26" />
                <stop offset="50%" stopColor="#FF4A26" />
                <stop offset="100%" stopColor="#4D5BFF" />
              </linearGradient>
            </defs>

            {/* Background Soft Line */}
            <path
              d="M 120 220 C 250 320, 380 120, 510 180 C 640 240, 770 320, 900 220 C 980 160, 1050 140, 1120 180"
              stroke="#0A0A0F"
              strokeOpacity="0.1"
              strokeWidth="6"
              strokeLinecap="round"
            />

            {/* Coral Accent Line */}
            <path
              d="M 120 220 C 250 320, 380 120, 510 180 C 640 240, 770 320, 900 220 C 980 160, 1050 140, 1120 180"
              stroke="url(#waveLineGradient)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </svg>

          {/* 4 Flowing Timeline Points */}
          <div className="grid grid-cols-4 gap-8 relative z-10 h-full">
            {processSteps.map((step, idx) => {
              const isEven = idx % 2 === 1;

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: isEven ? -20 : 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.15 }}
                  className={`relative flex flex-col ${isEven ? "justify-start pt-2" : "justify-end pt-28"}`}
                >
                  {/* Circle Node Dot ON Wave Line */}
                  <div className="relative mb-4 z-10 flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#FF4A26] border-4 border-white shadow-md" />
                    <span className="text-xs text-[#FF4A26] font-bold uppercase tracking-widest">
                      STEP {step.number}
                    </span>
                  </div>

                  {/* Clean Text Box */}
                  <div className="bg-white p-7 rounded-2xl border border-[#0A0A0A]/10 shadow-lg hover:shadow-xl transition-shadow relative z-10 group">
                    <h3 className="font-display text-xl font-bold uppercase text-[#0A0A0F] mb-2 group-hover:text-[#FF4A26] transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-xs font-sans text-[#0A0A0A]/70 leading-relaxed mb-4">
                      {step.description}
                    </p>
                    <div className="space-y-1.5 pt-3 border-t border-[#0A0A0A]/10 text-xs text-[#0A0A0A]/80 font-medium">
                      {step.deliverables.map((item, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#FF4A26]" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

        {/* Mobile Vertical Timeline */}
        <div className="lg:hidden space-y-6 mb-16">
          {processSteps.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white p-6 rounded-2xl border border-[#0A0A0A]/10 shadow-md"
            >
              <span className="text-xs text-[#FF4A26] font-bold block mb-2 uppercase tracking-wider">
                STEP {step.number}
              </span>
              <h3 className="font-display text-xl font-bold uppercase text-[#0A0A0F] mb-2">
                {step.title}
              </h3>
              <p className="text-xs font-sans text-[#0A0A0A]/70 leading-relaxed mb-4">
                {step.description}
              </p>
              <div className="space-y-1.5 pt-3 border-t border-zinc-100 text-xs text-zinc-600 font-medium">
                {step.deliverables.map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#FF4A26]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Client Quote Banner */}
        <div className="bg-[#0A0A0F] text-[#F7F6F3] p-8 sm:p-12 rounded-3xl border-l-4 border-[#FF4A26] shadow-xl max-w-4xl mx-auto">
          <div className="flex items-start gap-4">
            <Quote className="w-8 h-8 text-[#FF4A26] shrink-0 mt-1" />
            <div className="space-y-6">
              <blockquote className="text-lg sm:text-2xl font-sans italic text-white leading-relaxed">
                “SYD Innovations delivered our entire platform in under 10 weeks. Their business clarity and zero-fluff execution were game changers for our fundraise.”
              </blockquote>
              <div className="flex items-center justify-between text-xs pt-4 border-t border-white/10">
                <div>
                  <span className="font-bold text-white text-sm block">RAHUL SHARMA</span>
                  <span className="text-white/60">FOUNDER & CEO, SAAS ENGINE INC.</span>
                </div>
                <span className="px-3 py-1 bg-[#FF4A26]/10 text-[#FF4A26] font-bold border border-[#FF4A26]/30 rounded-md">
                  VERIFIED CLIENT OUTCOME
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
