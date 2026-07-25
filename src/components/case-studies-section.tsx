"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Globe, CheckCircle2, MapPin, Calendar, ShoppingBag, Zap, Users } from "lucide-react";
import { MagneticButton } from "@/components/common/magnetic-button";
import Link from "next/link";

interface CaseStudiesSectionProps {
  onOpenModal: () => void;
}

interface CaseStudy {
  id: string;
  slug: string;
  badge: string;
  client: string;
  title: string;
  before: string;
  after: string;
  liveLink?: string;
  mockupType: "plotmap" | "itinerary" | "store" | "leads";
}

const caseStudiesData: CaseStudy[] = [
  {
    id: "plotcrm",
    slug: "plotcrm",
    badge: "REAL ESTATE SYSTEM",
    client: "DREAM PARK DEVELOPERS",
    title: "PlotCRM — Real Estate Plot & Land Sales Engine",
    before: "Managing plots on spreadsheets led to double-bookings, slow sales, and lost revenue.",
    after: "An interactive plot map where buyers pick available plots and pay deposits live with zero booking errors.",
    mockupType: "plotmap",
  },
  {
    id: "travelcrm-pro",
    slug: "travelcrm-pro",
    badge: "TRAVEL OPERATIONS",
    client: "TRAVEL AGENCIES",
    title: "TravelCRM Pro — Instant Itinerary & Booking OS",
    before: "Creating a single customer itinerary manually took over 3 hours of copy-pasting.",
    after: "Generates custom 60-second PDF itineraries and tracks supplier payment deadlines live.",
    liveLink: "https://travelcrm.sydinnovations.com/",
    mockupType: "itinerary",
  },
  {
    id: "shoponline",
    slug: "shoponline",
    badge: "FASHION E-COMMERCE",
    client: "NAJAK CLOTHING",
    title: "ShopOnline — Fast Multi-Tenant Storefront Engine",
    before: "Slow mobile pages and spreadsheet inventory caused high cart abandonment.",
    after: "Sub-second mobile storefront with automatic inventory sync and single-page checkout.",
    liveLink: "https://www.najakclothing.com",
    mockupType: "store",
  },
  {
    id: "sydleads",
    slug: "sydleads",
    badge: "B2B LEAD ENGINE",
    client: "MARKETING AGENCIES",
    title: "SydLeads — Multi-Channel Lead & UTM Attribution",
    before: "Leads from Facebook and Google lived in separate tools with zero campaign tracking.",
    after: "Captures every lead in real time with automatic UTM attribution and 6,000+ app integrations.",
    liveLink: "https://leads.sydinnovations.com",
    mockupType: "leads",
  },
];

export function CaseStudiesSection({ onOpenModal }: CaseStudiesSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % caseStudiesData.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + caseStudiesData.length) % caseStudiesData.length);
  };

  const activeStudy = caseStudiesData[currentIndex];

  return (
    <section id="case-studies" className="py-36 sm:py-44 bg-[#F7F6F3] text-[#0A0A0A] border-b border-[#0A0A0A]/10 relative overflow-hidden">
      <div className="container mx-auto px-6 sm:px-12 relative z-10">

        {/* Section Header with Swiper Navigation Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-[#0A0A0A]/10">
          <div>
            <div className="text-xs font-bold text-[#FF4A26] mb-3 uppercase tracking-wider">
              REAL CLIENT SYSTEMS
            </div>
            <h2 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-[#0A0A0A]">
              PROVEN <span className="text-[#FF4A26]">CASE STUDIES</span>.
            </h2>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-4 mt-6 md:mt-0">
            <span className="text-xs text-[#0A0A0A]/60 font-semibold">
              0{currentIndex + 1} / 0{caseStudiesData.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={prevSlide}
                className="w-12 h-12 border border-[#0A0A0A]/20 bg-white flex items-center justify-center text-[#0A0A0A] hover:bg-[#0A0A0F] hover:text-white transition-colors cursor-pointer shadow-sm rounded-xl"
                aria-label="Previous Case Study"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextSlide}
                className="w-12 h-12 border border-[#0A0A0A]/20 bg-white flex items-center justify-center text-[#0A0A0A] hover:bg-[#0A0A0F] hover:text-white transition-colors cursor-pointer shadow-sm rounded-xl"
                aria-label="Next Case Study"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Clean Light-Theme Swiper Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStudy.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white p-8 sm:p-14 border border-[#0A0A0A]/10 shadow-2xl rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
          >
            {/* Left Content Column (6 cols) */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
              <div>
                <div className="flex items-center gap-3 mb-6 text-xs">
                  <span className="px-3 py-1 bg-[#FF4A26]/10 text-[#FF4A26] font-bold border border-[#FF4A26]/30 uppercase tracking-wider rounded-md">
                    {activeStudy.badge}
                  </span>
                  <span className="text-[#0A0A0A]/50 font-bold">{activeStudy.client}</span>
                </div>

                <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-[#0A0A0F] mb-6 leading-tight uppercase">
                  {activeStudy.title}
                </h3>

                {/* Simple Easy English Before vs After */}
                <div className="space-y-4 font-sans text-sm sm:text-base leading-relaxed">
                  <div className="p-4 bg-red-50/60 border-l-4 border-red-500 rounded-r-lg space-y-1">
                    <span className="text-xs text-red-600 font-bold uppercase tracking-wider block">
                      BEFORE (THE PROBLEM)
                    </span>
                    <p className="text-slate-800 font-medium">{activeStudy.before}</p>
                  </div>

                  <div className="p-4 bg-emerald-50/60 border-l-4 border-emerald-500 rounded-r-lg space-y-1">
                    <span className="text-xs text-emerald-700 font-bold uppercase tracking-wider block">
                      AFTER (OUR SOLUTION)
                    </span>
                    <p className="text-slate-900 font-bold">{activeStudy.after}</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-slate-100">
                <MagneticButton variant="primary" size="md" onClick={onOpenModal}>
                  Request Product Demo
                  <ArrowUpRight className="w-4 h-4 ml-1" />
                </MagneticButton>

                <Link href={`/case-studies/${activeStudy.slug}`}>
                  <span className="px-5 py-3 border border-slate-300 text-slate-700 hover:border-[#0A0A0F] hover:text-[#0A0A0F] text-xs uppercase font-bold transition-all inline-flex items-center gap-2 rounded-xl">
                    View Full Case Study →
                  </span>
                </Link>
              </div>
            </div>

            {/* Right Interactive Mockup UI Canvas (6 cols) */}
            <div className="lg:col-span-6 bg-[#0A0A0F] text-[#F7F6F3] p-6 sm:p-8 rounded-3xl shadow-2xl border border-zinc-800 flex flex-col justify-between min-h-[420px]">

              {/* Browser Window Header */}
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10 text-xs">
                <div className="flex items-center gap-2 font-bold text-white">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF4A26]" />
                  <span className="uppercase tracking-wider">{activeStudy.badge} DEMO</span>
                </div>
                <span className="text-[#FF4A26] font-semibold text-[11px] bg-[#FF4A26]/10 px-2.5 py-1 rounded-md border border-[#FF4A26]/20">
                  PRODUCTION SYSTEM
                </span>
              </div>

              {/* Dynamic Product UI Mockup Widget */}
              <div className="flex-1 flex flex-col justify-center space-y-4">
                {activeStudy.mockupType === "plotmap" && (
                  <div className="space-y-4 text-xs font-sans">
                    <div className="flex items-center justify-between bg-white/5 p-3.5 rounded-xl border border-white/10">
                      <div className="flex items-center gap-2 text-white font-bold">
                        <MapPin className="w-4 h-4 text-[#FF4A26]" />
                        <span>DreamPark Sector 4 Interactive Map</span>
                      </div>
                      <span className="text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/20">
                        142 Plots Live
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2.5">
                      <div className="p-3 bg-emerald-500/15 border border-emerald-500/30 rounded-xl space-y-1">
                        <div className="flex justify-between items-center text-emerald-400 font-bold text-[11px]">
                          <span>PLOT A-101</span>
                          <span>AVAILABLE</span>
                        </div>
                        <div className="text-white font-extrabold text-sm">$45,000</div>
                      </div>

                      <div className="p-3 bg-red-500/15 border border-red-500/30 rounded-xl space-y-1">
                        <div className="flex justify-between items-center text-red-400 font-bold text-[11px]">
                          <span>PLOT A-102</span>
                          <span>BOOKED</span>
                        </div>
                        <div className="text-white/60 font-extrabold text-sm">$52,000</div>
                      </div>

                      <div className="p-3 bg-amber-500/15 border border-amber-500/30 rounded-xl space-y-1">
                        <div className="flex justify-between items-center text-amber-400 font-bold text-[11px]">
                          <span>PLOT A-103</span>
                          <span>ON HOLD</span>
                        </div>
                        <div className="text-white font-extrabold text-sm">$48,000</div>
                      </div>
                    </div>

                    <div className="p-3 bg-white/5 rounded-xl border border-white/10 flex items-center justify-between text-white/80">
                      <span className="font-medium">Selected: Plot A-101 • Token Deposit $1,000</span>
                      <span className="px-3 py-1 bg-[#FF4A26] text-white font-bold rounded-lg text-[11px] uppercase">
                        Pay Deposit
                      </span>
                    </div>
                  </div>
                )}

                {activeStudy.mockupType === "itinerary" && (
                  <div className="space-y-3 text-xs font-sans">
                    <div className="p-3.5 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between">
                      <div className="flex items-center gap-2 text-white font-bold">
                        <Calendar className="w-4 h-4 text-[#FF4A26]" />
                        <span>Paris & Swiss Alps 7-Day Luxury Tour</span>
                      </div>
                      <span className="text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/20">
                        PDF Ready (60s)
                      </span>
                    </div>

                    <div className="space-y-2">
                      <div className="p-3 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between text-white/90">
                        <div className="space-y-0.5">
                          <span className="text-[#FF4A26] font-bold block text-[11px]">DAY 1 • PARIS</span>
                          <span className="font-semibold">Private Chauffeur & Hotel L'Hôtel</span>
                        </div>
                        <span className="text-emerald-400 font-bold text-[11px] bg-emerald-500/10 px-2 py-0.5 rounded">CONFIRMED</span>
                      </div>

                      <div className="p-3 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between text-white/90">
                        <div className="space-y-0.5">
                          <span className="text-[#FF4A26] font-bold block text-[11px]">DAY 2 • LOUVRE TOUR</span>
                          <span className="font-semibold">Private Guided Museum & Seine Dinner</span>
                        </div>
                        <span className="text-emerald-400 font-bold text-[11px] bg-emerald-500/10 px-2 py-0.5 rounded">CONFIRMED</span>
                      </div>
                    </div>

                    <div className="p-3 bg-black/60 border border-white/10 rounded-xl flex items-center justify-between text-white/80">
                      <span className="font-bold text-white">Total Package: $8,450</span>
                      <span className="text-xs text-[#FF4A26] font-bold hover:underline cursor-pointer">
                        Export Branded PDF ↗
                      </span>
                    </div>
                  </div>
                )}

                {activeStudy.mockupType === "store" && (
                  <div className="space-y-3 text-xs font-sans">
                    <div className="p-3.5 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between">
                      <div className="flex items-center gap-2 text-white font-bold">
                        <ShoppingBag className="w-4 h-4 text-[#FF4A26]" />
                        <span>Najak Silk Mobile Storefront</span>
                      </div>
                      <span className="text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/20">
                        98/100 Speed
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="p-3 bg-white/5 border border-white/10 rounded-xl space-y-1">
                        <span className="text-white/60 block text-[10px] uppercase font-bold">ITEM 01</span>
                        <span className="text-white font-bold block">Royal Banarasi Saree</span>
                        <div className="flex justify-between items-center pt-1 text-emerald-400 font-extrabold">
                          <span>$249</span>
                          <span className="text-[10px] text-white/50">Stock: 14</span>
                        </div>
                      </div>

                      <div className="p-3 bg-white/5 border border-white/10 rounded-xl space-y-1">
                        <span className="text-white/60 block text-[10px] uppercase font-bold">ITEM 02</span>
                        <span className="text-white font-bold block">Evening Lehenga</span>
                        <div className="flex justify-between items-center pt-1 text-emerald-400 font-extrabold">
                          <span>$380</span>
                          <span className="text-[10px] text-white/50">Stock: 6</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 rounded-xl flex items-center justify-between">
                      <span className="font-bold flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        1-Click Razorpay UPI Checkout Active
                      </span>
                      <span className="text-[11px] text-white/70 font-semibold">0.3s LCP</span>
                    </div>
                  </div>
                )}

                {activeStudy.mockupType === "leads" && (
                  <div className="space-y-3 text-xs font-sans">
                    <div className="p-3.5 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between">
                      <div className="flex items-center gap-2 text-white font-bold">
                        <Zap className="w-4 h-4 text-[#FF4A26]" />
                        <span>Real-Time UTM Lead Attribution</span>
                      </div>
                      <span className="text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/20">
                        6,000+ Apps Sync
                      </span>
                    </div>

                    <div className="space-y-2">
                      <div className="p-3 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between text-white">
                        <div>
                          <span className="font-bold block">Marcus Vance (Founder, TechCorp)</span>
                          <span className="text-white/50 text-[11px]">UTM: google / cpc / saas-launch</span>
                        </div>
                        <span className="text-emerald-400 font-extrabold text-[11px] bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/30">
                          98 Score (Hot)
                        </span>
                      </div>

                      <div className="p-3 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between text-white">
                        <div>
                          <span className="font-bold block">Sarah Jenkins (VP Sales)</span>
                          <span className="text-white/50 text-[11px]">UTM: linkedin / organic</span>
                        </div>
                        <span className="text-amber-400 font-extrabold text-[11px] bg-amber-500/10 px-2.5 py-1 rounded border border-amber-500/30">
                          84 Score (Warm)
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Mockup Status */}
              <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/50">
                <span>SYSTEM STATUS: 100% OPERATIONAL</span>
                {activeStudy.liveLink ? (
                  <a
                    href={activeStudy.liveLink}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#FF4A26] font-bold hover:underline flex items-center gap-1"
                  >
                    <Globe className="w-3.5 h-3.5" /> Visit Live Site
                  </a>
                ) : (
                  <span className="text-[#FF4A26] font-bold">PRODUCTION READY</span>
                )}
              </div>

            </div>
          </motion.div>
        </AnimatePresence>

        {/* Swiper Bullet Indicators */}
        <div className="flex items-center justify-center gap-2 mt-12">
          {caseStudiesData.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${currentIndex === idx ? "w-10 bg-[#FF4A26]" : "w-2.5 bg-[#0A0A0A]/20"
                }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
