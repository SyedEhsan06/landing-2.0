"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

interface FAQItem {
  id: string;
  num: string;
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    id: "faq-1",
    num: "01",
    question: "Do I own 100% of the intellectual property and code?",
    answer:
      "Yes, 100%. Once project milestones are complete, all code repositories, designs, database accounts, and server access belong entirely to your company. There is zero vendor lock-in.",
  },
  {
    id: "faq-2",
    num: "02",
    question: "What if I don't know anything about technology or coding?",
    answer:
      "That's exactly why founders hire us! You bring the business vision, and we handle 100% of the technical execution — from app design and cloud setup to App Store and Google Play approvals.",
  },
  {
    id: "faq-3",
    num: "03",
    question: "Are there any hidden fees or unexpected costs?",
    answer:
      "No. We work strictly in fixed-price sprint packages starting at $2,500. You get a clear scope, guaranteed deliverables, and a transparent pricing breakdown before any work begins.",
  },
  {
    id: "faq-4",
    num: "04",
    question: "How fast can you build and launch our MVP?",
    answer:
      "Most MVPs are built and launched in 4 to 8 weeks. We use battle-tested software foundations so we don't waste time on basic setup, allowing us to focus on building features that generate revenue.",
  },
  {
    id: "faq-5",
    num: "05",
    question: "Do you provide maintenance and support after launch?",
    answer:
      "Yes. Every build includes 1 to 3 months of dedicated post-launch support and bug fixes. We also offer an optional $299/month care plan to handle server monitoring, security updates, and new features.",
  },
];

export function FAQSection() {
  const [expandedId, setExpandedId] = useState<string>("faq-1");

  const toggleAccordion = (id: string) => {
    setExpandedId(expandedId === id ? "" : id);
  };

  return (
    <section id="faq" className="py-36 sm:py-44 bg-[#F7F6F3] text-[#0A0A0A] border-b border-[#0A0A0A]/10 relative overflow-hidden">
      <div className="container mx-auto px-6 sm:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 pb-6 border-b border-[#0A0A0A]/10">
          <div>
            <div className="text-xs font-bold text-[#FF4A26] mb-3 uppercase tracking-wider">
              FOUNDER FAQ
            </div>
            <h2 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-[#0A0A0A]">
              FREQUENTLY ASKED <span className="text-[#FF4A26]">QUESTIONS</span>.
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-xs text-[#0A0A0A]/60 max-w-xs leading-relaxed uppercase font-semibold tracking-wider">
            CLEAR ANSWERS TO YOUR CRITICAL QUESTIONS
          </p>
        </div>

        {/* Accordion List */}
        <div className="divide-y divide-[#0A0A0A]/10 border-t border-b border-[#0A0A0A]/10">
          {faqData.map((item) => {
            const isOpen = expandedId === item.id;

            return (
              <div key={item.id} className="transition-colors duration-200">
                <button
                  onClick={() => toggleAccordion(item.id)}
                  className="w-full py-8 text-left flex items-center justify-between gap-6 cursor-pointer focus:outline-none group"
                >
                  <div className="flex items-center gap-6 md:gap-10 flex-1">
                    <span className="text-base sm:text-lg font-bold text-[#FF4A26]">
                      {item.num}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-[#0A0A0A] group-hover:text-[#FF4A26] transition-colors">
                      {item.question}
                    </h3>
                  </div>

                  <div className="w-9 h-9 border border-[#0A0A0A]/20 rounded-full flex items-center justify-center text-[#0A0A0A] group-hover:border-[#FF4A26] group-hover:text-[#FF4A26] transition-colors shrink-0">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 pt-1 pl-12 md:pl-16 max-w-4xl text-base font-sans text-[#0A0A0A]/70 leading-relaxed">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
