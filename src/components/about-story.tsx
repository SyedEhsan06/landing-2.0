"use client";

import { motion } from "framer-motion";
import {
  Award,
  HeartHandshake,
  Quote,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export function AboutStory() {
  return (
    <section id="about" className="py-24 sm:py-32 px-4 sm:px-6 relative z-10">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Editorial Pill */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-[#F06565] mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#3467C6]" />
            <span>OUR MANIFESTO</span>
          </div>
          <h2 className="text-4xl sm:text-7xl font-extrabold tracking-tighter text-white">
            We Build Software <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3467C6] via-white to-[#F06565] italic font-serif font-normal">
              Because We Are Builders First.
            </span>
          </h2>
        </div>

        {/* Story Narrative Box */}
        <div className="glass-panel p-8 sm:p-14 rounded-3xl border border-white/15 shadow-2xl relative space-y-8">
          <Quote className="w-12 h-12 text-[#3467C6]/30 absolute top-8 right-8" />

          <p className="text-lg sm:text-2xl text-zinc-300 font-light leading-relaxed">
            "Most software agencies fail because they don't have skin in the
            game. They write code to spec, collect an invoice, and walk away.
            They don't know what it feels like to acquire real users, maintain
            99.9% uptime, or scale a SaaS product under real market pressure."
          </p>

          <p className="text-base sm:text-xl text-zinc-400 font-light leading-relaxed">
            At{" "}
            <strong className="text-white font-semibold">
              SYD Innovations
            </strong>
            , we built our company differently. We engineer our own proprietary
            SaaS platforms—including{" "}
            <span className="text-[#3467C6] font-medium">TraviDesk</span>,{" "}
            <span className="text-[#F06565] font-medium">PlotCRM</span>, and{" "}
            <span className="text-[#3467C6] font-medium">SydLeads</span>.
            Because we build products ourselves, we understand market speed,
            user experience, and architecture at a visceral level.
          </p>

          {/* Core Values Ribbon */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-white/10">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-white font-bold text-base">
                <ShieldCheck className="w-5 h-5 text-[#3467C6]" />
                <span>Zero Compromise</span>
              </div>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                We maintain editorial design standards, sub-second edge
                performance, and clean TypeScript codebases.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-white font-bold text-base">
                <HeartHandshake className="w-5 h-5 text-[#F06565]" />
                <span>True Partnership</span>
              </div>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                We align with your long-term business goals, acting as your
                extended executive engineering team.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-white font-bold text-base">
                <Award className="w-5 h-5 text-[#3467C6]" />
                <span>Awwwards Standard</span>
              </div>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                Every screen, layout, and micro-animation is crafted to leave an
                unforgettable impression on visitors.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
