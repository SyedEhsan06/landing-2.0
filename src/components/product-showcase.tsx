"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Globe, MapPin, Calendar, ShoppingBag, Zap, ShieldCheck } from "lucide-react";
import { MagneticButton } from "@/components/common/magnetic-button";
import Link from "next/link";

interface ProductShowcaseProps {
  onOpenModal: () => void;
}

interface ProductItem {
  id: string;
  slug: string;
  num: string;
  name: string;
  badge: string;
  client: string;
  tagline: string;
  before: string;
  after: string;
  highlights: string[];
  liveLink?: string;
  mockupType: "plotmap" | "itinerary" | "store" | "leads" | "property";
}

const productsList: ProductItem[] = [
  {
    id: "plotcrm",
    slug: "plotcrm",
    num: "01",
    name: "PlotCRM / DealPlotAi",
    badge: "REAL ESTATE & PLOT SALES OS",
    client: "DREAM PARK DEVELOPERS",
    tagline: "Interactive Plot Inventory Mapping & Sales Engine",
    before: "Managing plot inventories on spreadsheets caused double bookings and delayed sales.",
    after: "An interactive plot map where buyers pick available plots and pay deposits live with zero booking errors.",
    highlights: ["Interactive SVG Layout Mapping", "Automated Buyer Quotation & EMI Calculator", "Multi-Tier Promoter Commission Engine", "Digital KYC & Document Workflows"],
    liveLink: "https://plotcrm.sydinnovations.com",
    mockupType: "plotmap",
  },
  {
    id: "travidesk",
    slug: "travelcrm-pro",
    num: "02",
    name: "TraviDesk Pro / TravelCRM",
    badge: "TRAVEL OPERATIONS OS",
    client: "TRAVEL AGENCIES & DMCS",
    tagline: "All-in-one travel agency booking & itinerary engine.",
    before: "Creating a single customer itinerary manually took over 3 hours of copy-pasting.",
    after: "Generates custom 60-second PDF itineraries and tracks supplier payment deadlines live.",
    highlights: ["60-Second Branded PDF Itinerary Builder", "Supplier Payment Calendar & Auto Alerts", "Multi-Currency Invoice Generator", "Centralized Customer & Passport Storage"],
    liveLink: "https://travelcrm.sydinnovations.com/",
    mockupType: "itinerary",
  },
  {
    id: "shoponline",
    slug: "shoponline",
    num: "03",
    name: "ShopOnline Platform",
    badge: "FASHION E-COMMERCE",
    client: "NAJAK CLOTHING",
    tagline: "Multi-Tenant E-Commerce Platform for Fashion Brands",
    before: "Slow mobile loading pages and manual stock tracking caused high cart abandonment.",
    after: "Sub-second mobile storefront with automatic inventory sync and single-page checkout.",
    highlights: ["Sub-Second Mobile Storefront Loads", "Size & Color Variant Inventory Control", "Single-Page Razorpay Checkout", "Built-In Marketing & Promotions Engine"],
    liveLink: "https://www.najakclothing.com",
    mockupType: "store",
  },
  {
    id: "sydleads",
    slug: "sydleads",
    num: "04",
    name: "SydLeads Intelligence",
    badge: "B2B LEAD ENGINE",
    client: "DIGITAL MARKETING AGENCIES",
    tagline: "Multi-Channel Lead Capture & UTM Attribution Engine",
    before: "Leads from Facebook and Google lived in separate tools with zero campaign tracking.",
    after: "Captures every lead in real time with automatic UTM attribution and 6,000+ app integrations.",
    highlights: ["Real-Time Capture from 6,000+ Apps via Zapier", "Automatic 8-Field UTM Attribution Tagging", "Five-Stage Agency Lead Pipeline", "Isolated Per-Client Workspaces"],
    liveLink: "https://leads.sydinnovations.com",
    mockupType: "leads",
  },
  {
    id: "propertycrm",
    slug: "propertycrm",
    num: "05",
    name: "PropertyCRM Platform",
    badge: "REAL ESTATE OS",
    client: "REAL ESTATE DEVELOPERS",
    tagline: "AI-Powered Real Estate Sales & Milestone OS",
    before: "High lead leakage due to manual follow-ups and zero visibility into construction milestones.",
    after: "AI-driven lead scoring and construction-linked payment milestone automation.",
    highlights: ["AI-Driven Lead Scoring & Auto Follow-ups", "Construction-Linked Milestone Invoicing", "Automated PDF Receipt Generation", "Real-Time Sales Velocity Analytics"],
    liveLink: "https://propertycrm.sydinnovations.com/",
    mockupType: "property",
  },
];

export function ProductShowcase({ onOpenModal }: ProductShowcaseProps) {
  return (
    <section id="products" className="py-36 sm:py-44 bg-[#F7F6F3] text-[#0A0A0A] border-b border-[#0A0A0A]/10 relative overflow-hidden">
      <div className="container mx-auto px-6 sm:px-12 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 pb-6 border-b border-[#0A0A0A]/10">
          <div>
            <div className="text-xs text-[#FF4A26] mb-3 font-bold uppercase tracking-wider">
              PROPRIETARY SAAS ECOSYSTEM
            </div>
            <h2 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-[#0A0A0A]">
              OUR PRODUCTS & <span className="text-[#FF4A26]">SAAS PLATFORMS</span>.
            </h2>
          </div>
          <div className="text-xs font-semibold uppercase tracking-widest text-[#FF4A26] mt-4 md:mt-0">
            5 SAAS PLATFORMS LIVE
          </div>
        </div>

        {/* Vertical Direct List (NO TABS!) */}
        <div className="space-y-20">
          {productsList.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white p-8 sm:p-14 border border-[#0A0A0A]/10 rounded-3xl shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
            >
              {/* Left Column (6 cols): Information & Deliverables */}
              <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
                <div>
                  <div className="flex items-center gap-3 mb-6 text-xs">
                    <span className="font-bold text-[#FF4A26] text-lg">{product.num}</span>
                    <span className="px-3 py-1 bg-[#FF4A26]/10 text-[#FF4A26] font-bold border border-[#FF4A26]/30 uppercase tracking-wider rounded-md">
                      {product.badge}
                    </span>
                    <span className="text-[#0A0A0A]/50 font-bold hidden sm:inline">{product.client}</span>
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0A0A0F] uppercase mb-3">
                    {product.name}
                  </h3>

                  <p className="text-sm text-[#FF4A26] font-semibold mb-8">
                    {product.tagline}
                  </p>

                  {/* Easy English Before vs After */}
                  <div className="space-y-4 font-sans text-xs sm:text-sm leading-relaxed mb-8">
                    <div className="p-4 bg-red-50/60 border-l-4 border-red-500 rounded-r-lg">
                      <strong className="text-red-700 text-[11px] block uppercase tracking-wider mb-1">BEFORE:</strong>
                      <span className="text-slate-800 font-medium">{product.before}</span>
                    </div>

                    <div className="p-4 bg-emerald-50/60 border-l-4 border-emerald-500 rounded-r-lg">
                      <strong className="text-emerald-800 text-[11px] block uppercase tracking-wider mb-1">AFTER:</strong>
                      <span className="text-slate-900 font-bold">{product.after}</span>
                    </div>
                  </div>

                  {/* Highlights List */}
                  <div className="space-y-3 mb-8 font-sans text-xs text-slate-700 font-medium">
                    {product.highlights.map((item, i) => (
                      <div key={i} className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#FF4A26] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-slate-100">
                  <MagneticButton variant="primary" size="md" onClick={onOpenModal}>
                    Request Live Demo
                    <ArrowUpRight className="w-4 h-4 ml-1" />
                  </MagneticButton>

                  <Link href={`/products/${product.slug}`}>
                    <span className="px-5 py-3 border border-slate-300 text-slate-700 hover:border-[#0A0A0F] hover:text-[#0A0A0F] text-xs uppercase font-bold transition-all inline-flex items-center gap-2 rounded-xl">
                      View Details →
                    </span>
                  </Link>

                  {product.liveLink && (
                    <a
                      href={product.liveLink}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-[#FF4A26] hover:underline flex items-center gap-1 font-bold ml-auto"
                    >
                      <Globe className="w-3.5 h-3.5" /> Live Site
                    </a>
                  )}
                </div>
              </div>

              {/* Right Column (6 cols): Visual Product UI Mockup */}
              <div className="lg:col-span-6 bg-[#0A0A0F] text-[#F7F6F3] p-6 sm:p-8 rounded-3xl shadow-2xl border border-zinc-800 flex flex-col justify-between min-h-[420px]">

                {/* Mockup Header */}
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10 text-xs">
                  <div className="flex items-center gap-2 font-bold text-white">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF4A26]" />
                    <span className="uppercase tracking-wider">{product.name} SYSTEM DEMO</span>
                  </div>
                  <span className="text-[#FF4A26] font-semibold text-[11px] bg-[#FF4A26]/10 px-2.5 py-1 rounded-md border border-[#FF4A26]/20">
                    LIVE PREVIEW
                  </span>
                </div>

                {/* Mockup UI Screen Canvas */}
                <div className="flex-1 flex flex-col justify-center space-y-4">
                  {product.mockupType === "plotmap" && (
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

                  {product.mockupType === "itinerary" && (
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

                  {product.mockupType === "store" && (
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

                  {product.mockupType === "leads" && (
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

                  {product.mockupType === "property" && (
                    <div className="space-y-3 text-xs font-sans">
                      <div className="p-3.5 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between">
                        <div className="flex items-center gap-2 text-white font-bold">
                          <ShieldCheck className="w-4 h-4 text-[#FF4A26]" />
                          <span>Construction Milestone Invoicing</span>
                        </div>
                        <span className="text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/20">
                          Auto Invoices
                        </span>
                      </div>

                      <div className="space-y-2">
                        <div className="p-3 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between text-white">
                          <div>
                            <span className="font-bold block">Foundation Slab Completed</span>
                            <span className="text-white/50 text-[11px]">Milestone 1 • $25,000</span>
                          </div>
                          <span className="text-emerald-400 font-bold text-[11px] bg-emerald-500/10 px-2 py-0.5 rounded">PAID</span>
                        </div>

                        <div className="p-3 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between text-white">
                          <div>
                            <span className="font-bold block">5th Floor Slab Invoiced</span>
                            <span className="text-white/50 text-[11px]">Milestone 2 • $35,000</span>
                          </div>
                          <span className="text-[#FF4A26] font-bold text-[11px] bg-[#FF4A26]/10 px-2 py-0.5 rounded">AUTO SENT</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer Bar */}
                <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/50">
                  <span>SYSTEM STATUS: 100% OPERATIONAL</span>
                  <span className="text-[#FF4A26] font-bold">PRODUCTION READY</span>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
