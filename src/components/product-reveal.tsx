"use client";

import { motion } from "framer-motion";

export function ProductReveal() {
  return (
    <section
      id="product-reveal"
      className="relative py-32 px-6 sm:px-12 bg-[#09090B] text-[#FAFAFA] flex flex-col justify-center items-center overflow-hidden border-t border-zinc-900"
    >
      {/* Keynote Title */}
      <div className="max-w-5xl text-center mb-16 space-y-6 z-10">
        <div className="text-xs font-mono tracking-widest text-[#3467C6] uppercase">
          FEATURED IN-HOUSE PRODUCT
        </div>
        <h2 className="text-editorial-title text-white">
          TraviDesk. <br />
          <span className="text-zinc-400 font-serif-italic font-normal">
            Travel Operations Made Simple.
          </span>
        </h2>
        <p className="text-zinc-400 text-lg sm:text-xl max-w-2xl mx-auto font-light leading-relaxed">
          A custom software system built for travel agencies and operators to streamline flight bookings, passenger itineraries, and supplier management without manual confusion.
        </p>
      </div>

      {/* Art-Directed Visual Frame */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-7xl rounded-3xl overflow-hidden bg-[#121218] border border-zinc-800 p-8 sm:p-16 space-y-12 shadow-2xl"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b border-zinc-800">
          <div>
            <div className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
              AUTOMATED BOOKINGS
            </div>
            <div className="text-xl font-bold text-white font-sans mt-2">
              Instant Confirmations
            </div>
            <div className="text-xs text-zinc-400 mt-1 font-light">
              Replaces manual data entry with direct booking automation.
            </div>
          </div>

          <div>
            <div className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
              SUPPLIER INTEGRATION
            </div>
            <div className="text-xl font-bold text-[#3467C6] font-sans mt-2">
              All Suppliers in One Dashboard
            </div>
            <div className="text-xs text-zinc-400 mt-1 font-light">
              Search flights, hotels, and seats across multiple providers in real-time.
            </div>
          </div>

          <div>
            <div className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
              BILLING & SETTLEMENT
            </div>
            <div className="text-xl font-bold text-[#F06565] font-sans mt-2">
              Automated Invoicing
            </div>
            <div className="text-xs text-zinc-400 mt-1 font-light">
              Track agent balances, customer payments, and supplier payouts accurately.
            </div>
          </div>
        </div>

        {/* Operational Flow Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-xs font-mono">
          <div className="space-y-2">
            <div className="text-[#3467C6] font-bold">01. INQUIRY</div>
            <div className="text-white text-sm font-sans font-medium">Customer Flight Request</div>
            <div className="text-zinc-500 font-mono">Direct & Partner Requests</div>
          </div>

          <div className="space-y-2">
            <div className="text-[#3467C6] font-bold">02. SEARCH</div>
            <div className="text-white text-sm font-sans font-medium">Real-Time Seat & Fare Match</div>
            <div className="text-zinc-500 font-mono">Multi-Supplier Lookup</div>
          </div>

          <div className="space-y-2">
            <div className="text-[#3467C6] font-bold">03. PAYMENT</div>
            <div className="text-white text-sm font-sans font-medium">Secure Payment Processing</div>
            <div className="text-zinc-500 font-mono">Credit & Wallet Settlement</div>
          </div>

          <div className="space-y-2">
            <div className="text-[#F06565] font-bold">04. DELIVERY</div>
            <div className="text-white text-sm font-sans font-medium">Automated Passenger Ticket</div>
            <div className="text-zinc-500 font-mono">Email & Instant Download</div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
