"use client";

import { motion } from "framer-motion";

interface Stage {
  num: string;
  title: string;
  summary: string;
}

const STAGES: Stage[] = [
  {
    num: "01",
    title: "Discover & Plan",
    summary: "We discuss your business goals, target users, and key software requirements to build a clear roadmap before writing code.",
  },
  {
    num: "02",
    title: "Design & Prototype",
    summary: "We design simple, intuitive interfaces and build interactive previews so you can test the software flow firsthand.",
  },
  {
    num: "03",
    title: "Build & Test",
    summary: "We write clean, secure software code and thoroughly test every feature, form, and screen to ensure smooth performance.",
  },
  {
    num: "04",
    title: "Launch & Deploy",
    summary: "We publish your software safely to the cloud, configure secure access, and assist with team onboarding.",
  },
  {
    num: "05",
    title: "Support & Partner",
    summary: "We remain your long-term technology partner, providing regular updates, maintenance, and new features as your business scales.",
  },
];

export function FounderJourney() {
  return (
    <section id="journey" className="py-32 px-6 sm:px-12 bg-[#09090B] text-[#FAFAFA] border-t border-zinc-900">
      <div className="max-w-6xl mx-auto space-y-20">
        {/* Editorial Section Headline */}
        <div className="max-w-3xl space-y-4">
          <div className="label-mono text-[#3467C6]">
            OUR STEP-BY-STEP PROCESS
          </div>
          <h2 className="text-editorial-title text-white">
            How We Work Together. <br />
            <span className="text-zinc-400 font-bold">
              Clear. Simple. Transparent.
            </span>
          </h2>
          <p className="text-zinc-400 text-base font-normal leading-relaxed">
            Building custom software shouldn&apos;t feel overwhelming. We guide you through five straightforward stages from concept to launch and beyond.
          </p>
        </div>

        {/* Clean Editorial Timeline Spreads */}
        <div className="space-y-16">
          {STAGES.map((stage) => (
            <motion.div
              key={stage.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="pb-12 border-b border-zinc-900 grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline"
            >
              <div className="md:col-span-2 label-mono text-base font-bold text-[#F06565]">
                {stage.num} //
              </div>

              <div className="md:col-span-4 text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {stage.title}
              </div>

              <p className="md:col-span-6 text-zinc-400 text-base font-normal leading-relaxed">
                {stage.summary}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
