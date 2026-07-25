"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, ArrowRight, Code, Server, Smartphone, Cpu } from "lucide-react";

interface ServiceItem {
  id: string;
  num: string;
  title: string;
  category: string;
  description: string;
  deliverables: string[];
  techStack: string[];
  metric: string;
  icon: React.ReactNode;
}

const servicesData: ServiceItem[] = [
  {
    id: "mvp-engine",
    num: "01",
    title: "Full-Stack MVP Engineering",
    category: "PRODUCT DEVELOPMENT",
    description:
      "Rapid end-to-end development of production-grade Web MVPs built to acquire users, validate market demand, and secure investor funding.",
    deliverables: ["Product Architecture & Wireframes", "Interactive Next.js Web App", "Database & Payment Integration", "Hosting & Domain Setup"],
    techStack: ["Next.js", "React 19", "Node.js", "TailwindCSS", "PostgreSQL"],
    metric: "Launch in 4–8 Weeks",
    icon: <Code className="w-5 h-5 text-[#3467C6]" />,
  },
  {
    id: "saas-platforms",
    num: "02",
    title: "Scalable SaaS & Cloud Systems",
    category: "BACKEND ARCHITECTURE",
    description:
      "High-throughput backend infrastructure, automated billing engines, and microservices engineered to handle growing subscriber volume effortlessly.",
    deliverables: ["Multi-Tenant DB Security", "Stripe Subscription Engines", "Fast API & Caching Layer", "Automated Backup System"],
    techStack: ["Node.js", "Express", "Docker", "AWS", "Redis"],
    metric: "99.99% Uptime SLA",
    icon: <Server className="w-5 h-5 text-[#10B981]" />,
  },
  {
    id: "mobile-apps",
    num: "03",
    title: "Cross-Platform Mobile Apps",
    category: "MOBILE SYSTEMS",
    description:
      "High-performance iOS and Android applications featuring offline-first storage, push notifications, and smooth native user responsiveness.",
    deliverables: ["iOS & Android Store Deployment", "App Store Approval Support", "Push Notification Pipeline", "User Authentication"],
    techStack: ["React Native", "Flutter", "Firebase", "Expo"],
    metric: "Native 60FPS Speed",
    icon: <Smartphone className="w-5 h-5 text-[#3467C6]" />,
  },
  {
    id: "ai-logic",
    num: "04",
    title: "AI Agent & Multimodal Workflows",
    category: "INTELLIGENT SYSTEMS",
    description:
      "Embed intelligent AI workflows, automated document search, and Gemini API agents directly into your software to automate routine operations.",
    deliverables: ["Custom Gemini/AI Agents", "Automated Customer Support", "Smart Workflow Automation", "Structured Output Engine"],
    techStack: ["Gemini API", "Pinecone", "Python", "Node.js"],
    metric: "10x Automation Speed",
    icon: <Cpu className="w-5 h-5 text-[#10B981]" />,
  },
];

export function OurServices() {
  const [expandedId, setExpandedId] = useState<string>("mvp-engine");

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? "" : id);
  };

  return (
    <section id="services" className="py-36 sm:py-44 bg-[#F7F6F3] text-[#0A0A0A] border-b border-[#0A0A0A]/10 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 pb-6 border-b border-[#0A0A0A]/10">
          <div>
            <div className="text-xs text-[#FF4A26] mb-3 font-bold uppercase tracking-wider">
              OUR CAPABILITIES
            </div>
            <h2 className="font-display text-4xl sm:text-6xl font-extrabold text-[#0A0A0A] uppercase tracking-tight">
              Engineering Capabilities.
            </h2>
          </div>
          <p className="mt-4 md:mt-0 font-sans text-sm text-[#0A0A0A]/70 max-w-xs leading-relaxed">
            Everything non-technical founders need to turn vision into market reality.
          </p>
        </div>

        {/* Stacked White Theme Cards */}
        <div className="space-y-6">
          {servicesData.map((service) => {
            const isExpanded = expandedId === service.id;

            return (
              <div
                key={service.id}
                className="bg-white rounded-3xl border border-[#0A0A0A]/10 p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow"
              >
                <button
                  onClick={() => toggleExpand(service.id)}
                  className="w-full text-left flex items-center justify-between gap-6 cursor-pointer focus:outline-none group"
                >
                  <div className="flex items-center gap-6 md:gap-10 flex-1">
                    <span className="text-lg font-bold text-[#FF4A26]">
                      {service.num}
                    </span>

                    <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6 flex-1">
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0A0A0A] group-hover:text-[#FF4A26] transition-colors uppercase">
                        {service.title}
                      </h3>
                      <span className="text-xs text-[#0A0A0A]/50 uppercase tracking-wider font-semibold hidden lg:inline-block">
                        {service.category}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 rounded-full hidden sm:inline-block font-semibold">
                      {service.metric}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-[#0A0A0F] text-white flex items-center justify-center group-hover:bg-[#FF4A26] transition-colors shrink-0">
                      {isExpanded ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </div>
                  </div>
                </button>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-8 mt-6 border-t border-[#0A0A0A]/10 grid grid-cols-1 md:grid-cols-12 gap-8 text-left">

                        <div className="md:col-span-7 space-y-6">
                          <p className="text-base text-[#0A0A0A]/80 font-sans leading-relaxed">
                            {service.description}
                          </p>

                          <div>
                            <h4 className="text-xs text-[#FF4A26] uppercase tracking-wider font-bold mb-3">
                              KEY DELIVERABLES:
                            </h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-sans text-xs text-[#0A0A0A]/80">
                              {service.deliverables.map((item, i) => (
                                <div key={i} className="flex items-center gap-2.5">
                                  <span className="w-2 h-2 rounded-full bg-[#FF4A26] shrink-0" />
                                  <span className="font-medium">{item}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="md:col-span-5 bg-[#F7F6F3] p-8 rounded-2xl border border-[#0A0A0A]/10 flex flex-col justify-between space-y-6">
                          <div>
                            <h4 className="text-xs text-[#0A0A0A]/70 uppercase tracking-wider font-bold mb-4">
                              TECHNOLOGY FOUNDATION
                            </h4>
                            <div className="flex flex-wrap gap-2 mb-6">
                              {service.techStack.map((tech) => (
                                <span
                                  key={tech}
                                  className="text-xs px-3.5 py-1.5 rounded-lg bg-white text-[#0A0A0A] border border-[#0A0A0A]/15 font-medium shadow-sm"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>

                          <a
                            href="#contact"
                            className="w-full py-3.5 px-5 rounded-xl bg-[#FF4A26] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#e03e1d] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
                          >
                            Initiate Capability Sprint
                            <ArrowRight className="w-4 h-4" />
                          </a>
                        </div>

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
