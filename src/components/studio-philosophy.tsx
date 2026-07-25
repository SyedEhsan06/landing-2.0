"use client";

import { motion } from "framer-motion";
import { Sparkles, ShieldCheck, HeartHandshake, Award } from "lucide-react";

export function StudioPhilosophy() {
  return (
    <section id="philosophy" className="py-24 sm:py-32 px-6 sm:px-12 bg-[#09090B] text-[#FAFAFA] relative z-10 border-t border-zinc-900 overflow-hidden">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-zinc-800 label-mono text-[#3467C6]">
            <Sparkles className="w-3.5 h-3.5 text-[#F06565]" />
            <span>STUDIO MANIFESTO</span>
          </div>
          <h2 className="text-editorial-title text-white">
            Our 3 Core Principles. <br />
            <span className="text-zinc-400 font-bold">
              Engineering Built Around Outcomes.
            </span>
          </h2>
        </motion.div>

        {/* 3 Principles Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 rounded-3xl bg-[#121218] border border-zinc-800 space-y-4 shadow-xl"
          >
            <ShieldCheck className="w-8 h-8 text-[#3467C6]" />
            <div className="label-mono text-[#3467C6] text-[10px]">PRINCIPLE 01</div>
            <h3 className="text-xl font-bold text-white">Build for Real Users</h3>
            <p className="text-xs text-zinc-400 font-normal leading-relaxed">
              We focus on intuitive features that drive actual user adoption rather than complex bloated code specs.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="p-8 rounded-3xl bg-[#121218] border border-zinc-800 space-y-4 shadow-xl"
          >
            <HeartHandshake className="w-8 h-8 text-[#F06565]" />
            <div className="label-mono text-[#F06565] text-[10px]">PRINCIPLE 02</div>
            <h3 className="text-xl font-bold text-white">Own the Outcome</h3>
            <p className="text-xs text-zinc-400 font-normal leading-relaxed">
              Because we build and operate our own software products, we take full accountability for reliability and security.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="p-8 rounded-3xl bg-[#121218] border border-zinc-800 space-y-4 shadow-xl"
          >
            <Award className="w-8 h-8 text-[#3467C6]" />
            <div className="label-mono text-[#3467C6] text-[10px]">PRINCIPLE 03</div>
            <h3 className="text-xl font-bold text-white">Scale with Confidence</h3>
            <p className="text-xs text-zinc-400 font-normal leading-relaxed">
              Clean architecture and modern technology stacks ensure your software handles continuous business growth effortlessly.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
