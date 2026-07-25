"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Code, Smartphone, Cloud, LineChart, HeartHandshake, ArrowRight } from "lucide-react";

interface Deliverable {
  number: string;
  icon: any;
  title: string;
  tagline: string;
  description: string;
  badge: string;
}

const DELIVERABLES: Deliverable[] = [
  {
    number: "01",
    icon: ShieldCheck,
    title: "100% Code & IP Ownership",
    tagline: "You Own Everything We Build",
    description:
      "You retain full intellectual property rights, source code repositories, design files, and database schemas. No hidden licensing fees, zero vendor lock-in.",
    badge: "FULL OWNERSHIP",
  },
  {
    number: "02",
    icon: Smartphone,
    title: "Interactive Prototypes",
    tagline: "Test User Flow Before Engineering",
    description:
      "Before writing production code, we design interactive clickable prototypes so you can test the user experience, layout, and screen flow firsthand.",
    badge: "PROTOTYPE FIRST",
  },
  {
    number: "03",
    icon: Cloud,
    title: "Production Cloud Deployment",
    tagline: "Live, Secure & Fully Configured",
    description:
      "We configure your software on high-speed cloud infrastructure with automated backups, SSL security, custom domain setup, and continuous uptime monitoring.",
    badge: "CLOUD DEPLOYED",
  },
  {
    number: "04",
    icon: Code,
    title: "Clean & Maintainable Codebase",
    tagline: "Built for Future Upgrades",
    description:
      "Every project is engineered with modern, clean architecture. It remains easy for future developers to add new features as your user base scales.",
    badge: "CLEAN ARCHITECTURE",
  },
  {
    number: "05",
    icon: LineChart,
    title: "Executive Dashboards & Analytics",
    tagline: "Full Visibility Over Your Business",
    description:
      "Included admin control panels give you real-time visibility into customer signups, user activity, transactions, and core operational metrics.",
    badge: "ADMIN PANELS",
  },
  {
    number: "06",
    icon: HeartHandshake,
    title: "Dedicated Long-Term Support",
    tagline: "Your Ongoing Technology Team",
    description:
      "Launch is just the beginning. We stay by your side after launch for ongoing updates, maintenance, security patches, and new feature releases.",
    badge: "LONG-TERM PARTNER",
  },
];

export function WhatYouGet({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <section id="deliverables" className="py-24 sm:py-32 px-6 sm:px-12 bg-[#FAFAFA] text-[#111111] border-t border-zinc-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-zinc-200">
          <div>
            <div className="label-mono text-[#3467C6] mb-3">
              WHAT YOU GET WITH SYD
            </div>
            <h2 className="text-editorial-title text-[#111111]">
              Everything You Need <br />
              <span className="text-zinc-500 font-bold">
                To Launch & Scale Software.
              </span>
            </h2>
          </div>
          <p className="text-zinc-600 text-base max-w-md font-normal leading-relaxed">
            When you partner with SYD Innovations, you don&apos;t just get source code. You get a complete, production-ready software package engineered for growth.
          </p>
        </div>

        {/* 6 Deliverables Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DELIVERABLES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white border border-zinc-200 rounded-3xl p-8 space-y-6 flex flex-col justify-between shadow-xl shadow-black/5 hover:border-[#3467C6] transition-all duration-300 group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="p-3 rounded-2xl bg-[#3467C6]/10 border border-[#3467C6]/30 text-[#3467C6] group-hover:bg-[#3467C6] group-hover:text-white transition-all">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="label-mono text-[#F06565] text-[10px]">
                      {item.number} // {item.badge}
                    </span>
                  </div>

                  <div>
                    <div className="label-mono text-[#3467C6] text-[10px] mb-1">{item.tagline}</div>
                    <h3 className="text-xl font-extrabold text-[#111111]">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-xs text-zinc-600 font-normal leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-100 flex items-center justify-between text-xs label-mono text-zinc-400 group-hover:text-[#3467C6] transition-colors">
                  <span>INCLUDED IN EVERY PROJECT</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
