"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { MagneticButton } from "@/components/common/magnetic-button";

interface NavbarProps {
  onOpenModal: () => void;
}

const navItems = [
  { name: "PRODUCTS", href: "/products" },
  { name: "CASE STUDIES", href: "/case-studies" },
  { name: "SERVICES", href: "/services" },
  { name: "ABOUT", href: "/about" },
  { name: "PRICING", href: "/pricing" },
  { name: "STRATEGY CALL", href: "/strategy-session" },
];

export function Navbar({ onOpenModal }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${isScrolled
          ? "bg-[#0A0A0F]/90 backdrop-blur-md border-b border-white/10 text-[#F7F6F3] py-3.5"
          : "bg-white/80 backdrop-blur-md text-[#0A0A0A] border-b border-[#0A0A0A]/10 py-4"
        }`}
    >
      <div className="container mx-auto px-6 sm:px-12 flex items-center justify-between">

        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2 font-display text-xl font-extrabold uppercase tracking-tight group">
          <span className="w-3 h-3 bg-[#FF4A26] group-hover:scale-125 transition-transform duration-200" />
          <span className={isScrolled ? "text-white" : "text-[#0A0A0A]"}>SYD</span>
          <span className="text-[#FF4A26]">INNOVATIONS</span>
        </Link>

        {/* Desktop Nav Items */}
        <nav className="hidden lg:flex items-center gap-8 font-mono text-xs tracking-widest uppercase font-bold">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`transition-colors duration-200 flex items-center gap-1 group ${isScrolled ? "text-white/80 hover:text-white" : "text-[#0A0A0A]/80 hover:text-[#0A0A0A]"
                }`}
            >
              <span className="group-hover:text-[#FF4A26] transition-colors">{item.name}</span>
            </Link>
          ))}
        </nav>

        {/* Right CTA Button & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <Link href="/strategy-session">
            <MagneticButton variant="primary" size="sm" className="hidden sm:inline-flex">
              FREE MVP CALL
              <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
            </MagneticButton>
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className={`p-2 border lg:hidden ${isScrolled
                ? "border-white/20 text-white"
                : "border-[#0A0A0A]/20 text-[#0A0A0A]"
              }`}
          >
            {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Menu Drawer */}
      {isMobileOpen && (
        <div className="lg:hidden bg-[#0A0A0F] text-[#F7F6F3] border-b border-white/10 px-6 py-8 space-y-6 font-mono text-sm">
          <div className="flex flex-col space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsMobileOpen(false)}
                className="flex items-center gap-3 text-white/80 hover:text-[#FF4A26] transition-colors py-2 border-b border-white/10"
              >
                <span>{item.name}</span>
              </Link>
            ))}
          </div>

          <div className="pt-2">
            <Link href="/strategy-session" onClick={() => setIsMobileOpen(false)}>
              <MagneticButton variant="primary" size="md" className="w-full">
                FREE MVP STRATEGY CALL
                <ArrowUpRight className="w-4 h-4 ml-1" />
              </MagneticButton>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
