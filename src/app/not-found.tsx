"use client";

import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { ProjectModal } from "@/components/project-modal";

export default function NotFound() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main className="relative min-h-screen w-full bg-[#F7F6F3] text-[#0A0A0A] overflow-x-hidden pt-24">
      <Navbar onOpenModal={() => setModalOpen(true)} />

      <section className="py-36 sm:py-44 bg-[#F7F6F3] text-center border-b border-[#0A0A0A]/10">
        <div className="max-w-3xl mx-auto px-6">
          <span className="text-xs text-[#FF4A26] font-bold uppercase tracking-widest block mb-4">
            ERROR 404
          </span>
          <h1 className="font-display text-7xl sm:text-9xl font-black text-[#0A0A0A] uppercase tracking-tight mb-4">
            40<span className="text-[#FF4A26]">4</span>
          </h1>
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold uppercase text-[#0A0A0A] mb-6">
            PAGE NOT FOUND.
          </h2>
          <p className="text-base sm:text-lg font-sans text-[#0A0A0A]/70 max-w-xl mx-auto leading-relaxed mb-12">
            The page or route you are looking for has been moved, renamed, or does not exist in our production registry.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#0A0A0F] text-white font-bold text-xs uppercase tracking-wider hover:bg-slate-800 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
            >
              <ArrowLeft className="w-4 h-4" />
              Return To Homepage
            </Link>
            <button
              onClick={() => setModalOpen(true)}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#FF4A26] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#e03e1d] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
            >
              Book Strategy Call
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <Footer />
      <ProjectModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </main>
  );
}
