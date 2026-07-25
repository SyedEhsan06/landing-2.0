"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  highlight: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "SYD Innovations  built our custom operational software in 5 weeks flat. Unlike typical development agencies, they understood our business goals immediately because they operate their own software products.",
    author: "Operating Founder",
    role: "Managing Director",
    company: "Real Estate & Housing Development",
    highlight: "5 Weeks to Live Launch",
  },
  {
    quote:
      "The engineering quality and speed of execution were outstanding. They took our fragmented manual workflows and turned them into an intuitive, high-speed SaaS platform that our entire team loves.",
    author: "Startup Founder",
    role: "CEO & Co-Founder",
    company: "Travel & Hospitality Operations",
    highlight: "High User Adoption",
  },
  {
    quote:
      "Working with SYD Innovations felt like bringing on a dedicated co-founder who takes full responsibility for technical architecture, database scaling, and product design.",
    author: "Business Leader",
    role: "Head of Digital Products",
    company: "Commercial Logistics Platform",
    highlight: "True Technical Partner",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 sm:py-32 px-6 sm:px-12 bg-[#FAFAFA] text-[#111111] border-t border-zinc-200">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="label-mono text-[#3467C6]">
            FOUNDER & CLIENT TRUST
          </div>
          <h2 className="text-editorial-title text-[#111111]">
            Trusted by Business Leaders. <br />
            <span className="text-zinc-500 font-bold">
              Built on Proven Delivery.
            </span>
          </h2>
          <p className="text-zinc-600 text-sm sm:text-base font-normal leading-relaxed">
            Here is what founders and business leaders say about partnering with SYD Innovations.
          </p>
        </div>

        {/* Testimonials 3-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={t.author + idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-white border border-zinc-200 rounded-3xl p-8 space-y-6 flex flex-col justify-between shadow-xl shadow-black/5 relative"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 text-[#F06565]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#F06565]" />
                    ))}
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#3467C6]/10 text-[#3467C6] label-mono text-[10px]">
                    {t.highlight}
                  </span>
                </div>

                <Quote className="w-8 h-8 text-[#3467C6]/20" />

                <p className="text-sm sm:text-base text-zinc-700 font-normal leading-relaxed italic">
                  &quot;{t.quote}&quot;
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-100 flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-[#111111]">{t.author}</div>
                  <div className="label-mono text-zinc-500 text-[10px]">{t.role}</div>
                </div>
                <div className="label-mono text-[#3467C6] text-[10px] text-right">
                  {t.company}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
