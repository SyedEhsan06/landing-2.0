"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

interface ProductNode {
  id: string;
  name: string;
  category: string;
  role: string;
  benefits: string[];
}

const NODES: ProductNode[] = [
  {
    id: "travidesk",
    name: "TraviDesk",
    category: "TRAVEL OPERATIONS",
    role: "Automates flight bookings, hotel reservations, and customer travel itineraries.",
    benefits: ["Booking Automation", "Supplier Management", "Invoice Generation"],
  },
  {
    id: "plotcrm",
    name: "PlotCRM",
    category: "LAND DEVELOPMENT",
    role: "Manages land plot inventory, layout maps, installment plans, and buyer contracts.",
    benefits: ["Interactive Layout Maps", "Payment Schedule Tracking", "Buyer Documents"],
  },
  {
    id: "propertycrm",
    name: "PropertyCRM",
    category: "REAL ESTATE",
    role: "Handles commercial & residential property listings, tenant leases, and maintenance.",
    benefits: ["Tenant Lease Tracking", "Maintenance Requests", "Listing Synchronization"],
  },
  {
    id: "shoponline",
    name: "ShopOnline",
    category: "E-COMMERCE ENGINE",
    role: "Delivers fast online shopping experiences, quick checkout, and stock management.",
    benefits: ["Fast Checkout Page", "Stock & Inventory Sync", "Order Notifications"],
  },
  {
    id: "sydleads",
    name: "SydLeads",
    category: "SALES & LEADS",
    role: "Organizes incoming customer leads, tracks follow-up tasks, and improves sales outreach.",
    benefits: ["Lead Qualification", "Follow-up Reminders", "Sales Team Assignment"],
  },
];

export function ProductEcosystem() {
  const [activeNode, setActiveNode] = useState<ProductNode>(NODES[0]);

  return (
    <section id="ecosystem" className="py-32 px-6 sm:px-12 bg-[#09090B] text-[#FAFAFA] border-t border-zinc-900">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="text-xs font-mono tracking-widest text-[#3467C6] uppercase">
            OUR PROPRIETARY PRODUCTS
          </div>
          <h2 className="text-editorial-title text-white">
            Five Software Systems. <br />
            <span className="text-zinc-400 font-serif-italic font-normal">
              Real Proof of Expertise.
            </span>
          </h2>
          <p className="text-zinc-400 text-base font-light leading-relaxed">
            We build and run software products for real industries. This experience ensures that when we build custom software for you, it is practical, secure, and reliable.
          </p>
        </div>

        {/* Clean Magazine Node Diagram */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Diagram Nodes */}
          <div className="lg:col-span-7 p-8 sm:p-12 bg-[#121218] border border-zinc-800 space-y-8">
            <div className="grid grid-cols-2 gap-4">
              {NODES.map((node) => {
                const isSelected = activeNode.id === node.id;
                return (
                  <button
                    type="button"
                    key={node.id}
                    onClick={() => setActiveNode(node)}
                    className={`p-6 text-left border transition-all duration-300 ${
                      isSelected
                        ? "border-[#3467C6] bg-white/[0.06] text-white"
                        : "border-zinc-800 text-zinc-400 hover:text-white"
                    }`}
                  >
                    <div className="text-xs font-mono text-[#F06565] mb-1">
                      {node.category}
                    </div>
                    <div className="text-xl font-bold font-sans">
                      {node.name}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Inspector Column */}
          <div className="lg:col-span-5">
            <motion.div
              key={activeNode.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="p-8 bg-[#121218] border border-zinc-800 space-y-6"
            >
              <div className="pb-4 border-b border-zinc-800">
                <div className="text-xs font-mono text-[#3467C6] font-bold">
                  PRODUCT PROFILE
                </div>
                <h3 className="text-3xl font-extrabold text-white mt-1">
                  {activeNode.name}
                </h3>
              </div>

              <p className="text-zinc-300 text-base font-light leading-relaxed">
                {activeNode.role}
              </p>

              <div className="space-y-3 pt-2">
                <div className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
                  CORE OPERATIONAL FEATURES
                </div>
                <div className="space-y-2">
                  {activeNode.benefits.map((benefit) => (
                    <div
                      key={benefit}
                      className="py-2.5 px-4 border-b border-zinc-800 flex items-center justify-between text-xs font-mono"
                    >
                      <span className="text-white font-bold flex items-center gap-2 font-sans">
                        <ArrowRight className="w-3.5 h-3.5 text-[#3467C6]" />
                        {benefit}
                      </span>
                      <span className="text-[#3467C6] font-mono font-bold">VERIFIED</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
