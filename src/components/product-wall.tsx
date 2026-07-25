"use client";

import { motion } from "framer-motion";

interface BuiltProduct {
  id: string;
  num: string;
  name: string;
  category: string;
  tagline: string;
  summary: string;
  highlights: { label: string; val: string }[];
}

const BUILT_PRODUCTS: BuiltProduct[] = [
  {
    id: "travidesk",
    num: "01",
    name: "TraviDesk",
    category: "TRAVEL OPERATIONS SOFTWARE",
    tagline: "End-to-End Travel & Booking Management",
    summary:
      "A complete platform that automates flight searches, hotel reservations, and passenger PDF itinerary generation for travel agencies.",
    highlights: [
      { label: "PRIMARY FUNCTION", val: "Flight & Hotel Booking" },
      { label: "AUTOMATION", val: "Passenger Itineraries" },
      { label: "BILLING", val: "Multi-Currency Settlement" },
    ],
  },
  {
    id: "plotcrm",
    num: "02",
    name: "PlotCRM",
    category: "REAL ESTATE DEVELOPER CRM",
    tagline: "CRM for Land & Housing Developers",
    summary:
      "Replaces messy spreadsheets with interactive plot layout maps, installment schedule tracking, and automated buyer allotment documents.",
    highlights: [
      { label: "PRIMARY FUNCTION", val: "Land Plot Mapping" },
      { label: "PAYMENTS", val: "Installment Tracking" },
      { label: "DOCUMENTS", val: "Buyer Allotment Letters" },
    ],
  },
  {
    id: "propertycrm",
    num: "03",
    name: "PropertyCRM",
    category: "PROPERTY MANAGEMENT PLATFORM",
    tagline: "Commercial & Residential Property System",
    summary:
      "Unifies property listings, tenant lease agreements, rent payments, and maintenance requests in one centralized portal.",
    highlights: [
      { label: "PRIMARY FUNCTION", val: "Tenant Lease Tracking" },
      { label: "MAINTENANCE", val: "Work Order Requests" },
      { label: "PORTFOLIO", val: "Residential & Commercial" },
    ],
  },
  {
    id: "shoponline",
    num: "04",
    name: "ShopOnline",
    category: "E-COMMERCE CHECKOUT PLATFORM",
    tagline: "Fast Online Store & Checkout Engine",
    summary:
      "Designed for fast product pages, smooth customer checkout, and instant multi-warehouse inventory updates.",
    highlights: [
      { label: "PRIMARY FUNCTION", val: "Online Storefront" },
      { label: "CHECKOUT", val: "Fast Payment Flow" },
      { label: "INVENTORY", val: "Multi-Store Sync" },
    ],
  },
  {
    id: "sydleads",
    num: "05",
    name: "SydLeads",
    category: "LEAD MANAGEMENT SYSTEM",
    tagline: "Lead Qualification & Sales Outreach",
    summary:
      "Helps sales teams organize incoming customer leads, score buy intent, track follow-up tasks, and manage sales team assignments.",
    highlights: [
      { label: "PRIMARY FUNCTION", val: "Lead Organization" },
      { label: "WORKFLOW", val: "Automated Follow-ups" },
      { label: "ANALYTICS", val: "Sales Team Tracking" },
    ],
  },
];

export function ProductWall() {
  return (
    <section id="product-wall" className="py-32 bg-[#FAFAFA] text-[#111111] border-t border-zinc-200">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 mb-24">
        <div className="text-xs font-mono tracking-widest text-[#3467C6] uppercase mb-4">
          PROPRIETARY SOFTWARE PORTFOLIO
        </div>
        <h2 className="text-editorial-title text-[#111111]">
          Our Living Portfolio. <br />
          <span className="text-zinc-500 font-serif-italic font-normal">
            Products Built In-House.
          </span>
        </h2>
      </div>

      {/* Full-Width Magazine Spreads */}
      <div className="space-y-32">
        {BUILT_PRODUCTS.map((prod) => (
          <div key={prod.id} className="w-full px-6 sm:px-12">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="max-w-7xl mx-auto pb-16 border-b border-zinc-300 space-y-12"
            >
              {/* Product Title & Category Header */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <div className="flex items-center gap-4 text-xs font-mono text-zinc-500 mb-3">
                    <span className="text-[#F06565] font-bold">{prod.num} //</span>
                    <span>{prod.category}</span>
                  </div>
                  <h3 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-[#111111]">
                    {prod.name}
                  </h3>
                </div>

                <div className="text-sm font-mono text-[#3467C6]">
                  {prod.tagline}
                </div>
              </div>

              {/* Summary & Highlights Line Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-6">
                  <p className="text-lg sm:text-xl text-zinc-700 font-light leading-relaxed">
                    {prod.summary}
                  </p>
                </div>

                <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
                  {prod.highlights.map((item) => (
                    <div key={item.label} className="space-y-1">
                      <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">
                        {item.label}
                      </div>
                      <div className="text-base font-bold font-sans text-[#111111]">
                        {item.val}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
