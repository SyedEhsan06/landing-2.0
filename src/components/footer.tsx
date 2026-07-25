"use client";

import React from "react";
import { ArrowUp, Globe, Share2 } from "lucide-react";
import Link from "next/link";

const links = {
  navigation: [
    { name: "Products", href: "/products" },
    { name: "Case Studies", href: "/case-studies" },
    { name: "Services", href: "/services" },
    { name: "Pricing", href: "/pricing" },
    { name: "Book Strategy Call", href: "/strategy-session" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Our Process", href: "/process" },
    { name: "Founder FAQ", href: "/faq" },
  ],
  legal: [
    { name: "Terms & Conditions", href: "/terms" },
    { name: "Privacy Policy", href: "/privacy" },
  ],
};

export function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0A0A0F] text-[#F7F6F3] border-t border-white/10 relative">
      <div className="container mx-auto px-6 sm:px-12 pt-24 pb-16 relative z-10">

        {/* Top Footer Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between pb-16 border-b border-white/10 gap-8">
          <div>
            <span className="text-xs text-[#FF4A26] font-bold block mb-3 uppercase tracking-wider">
              SYD INNOVATIONS STUDIO
            </span>
            <h2 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-white">
              ENGINEERING RIGOR. <br />
              <span className="text-[#FF4A26]">ZERO DEBT.</span>
            </h2>
          </div>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-3 text-xs text-white/80 hover:text-[#FF4A26] border border-white/15 px-6 py-3.5 transition-colors uppercase self-start lg:self-auto cursor-pointer rounded-xl font-bold"
          >
            BACK TO TOP
            <ArrowUp className="w-4 h-4 text-[#FF4A26]" />
          </button>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 py-16 border-b border-white/10">

          {/* Col 1 (4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <Link href="/" className="flex items-center gap-2 font-display text-xl font-bold uppercase tracking-wider text-white">
              <span className="w-3 h-3 bg-[#FF4A26]" />
              SYD INNOVATIONS
            </Link>
            <p className="text-sm font-sans text-white/60 leading-relaxed max-w-sm">
              An elite software engineering studio crafting high-stakes web platforms, scalable SaaS products, and custom AI engines.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a
                href="https://www.linkedin.com/company/syd-innovations/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 border border-white/15 rounded-xl flex items-center justify-center text-white/70 hover:text-[#FF4A26] hover:border-[#FF4A26] transition-colors"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/sydinnovations/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 border border-white/15 rounded-xl flex items-center justify-center text-white/70 hover:text-[#FF4A26] hover:border-[#FF4A26] transition-colors"
              >
                <Share2 className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2 (3 cols): Navigation */}
          <div className="md:col-span-3 space-y-4 text-xs font-sans">
            <span className="text-[#FF4A26] font-bold uppercase tracking-widest block mb-4">
              NAVIGATION
            </span>
            <ul className="space-y-3">
              {links.navigation.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 (3 cols): Company */}
          <div className="md:col-span-3 space-y-4 text-xs font-sans">
            <span className="text-[#4D5BFF] font-bold uppercase tracking-widest block mb-4">
              COMPANY
            </span>
            <ul className="space-y-3">
              {links.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 (2 cols): Legal */}
          <div className="md:col-span-2 space-y-4 text-xs font-sans">
            <span className="text-white/40 font-bold uppercase tracking-widest block mb-4">
              LEGAL
            </span>
            <ul className="space-y-3">
              {links.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/50 gap-4 font-sans">
          <div>
            © {currentYear} SYD INNOVATIONS. ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-6">
            <span className="text-white/70 font-semibold">
              SYSTEMS OPERATIONAL
            </span>
            <span>BUILT WITH NEXT.JS 16</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
