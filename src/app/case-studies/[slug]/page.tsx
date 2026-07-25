"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import { allProducts } from "@/lib/products-data";
import { Navbar } from "@/components/navbar";
import { FinalCTA } from "@/components/final-cta";
import { Footer } from "@/components/footer";
import { ProjectModal } from "@/components/project-modal";
import { MagneticButton } from "@/components/common/magnetic-button";
import { ArrowUpRight, CheckCircle2, TrendingUp, Clock, DollarSign, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function CaseStudyDetailPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const params = useParams();
  const slug = params?.slug as string;

  const product = allProducts.find((p) => p.slug === slug) || allProducts[0];

  return (
    <main className="relative min-h-screen w-full bg-[#F7F6F3] text-[#0A0A0A] overflow-x-hidden pt-20">
      <Navbar onOpenModal={() => setModalOpen(true)} />

      {/* Case Study Hero */}
      <section className="py-24 bg-[#0A0A0F] text-[#F7F6F3] border-b border-white/10 grain-overlay relative">
        <div className="container mx-auto px-6 sm:px-12 relative z-10 max-w-5xl">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 text-xs font-mono text-white/50 hover:text-[#FF4A26] uppercase mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Case Studies
          </Link>

          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FF4A26]/10 border border-[#FF4A26]/30 text-xs font-mono text-[#FF4A26] font-bold mb-4 block w-fit">
            CASE STUDY // {product.badge}
          </div>

          <h1 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-white mb-6">
            {product.name}: {product.tagline}
          </h1>

          <p className="text-base sm:text-xl font-sans text-white/70 leading-relaxed mb-8 max-w-3xl">
            {product.overview}
          </p>

          {/* Big Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 bg-[#12121A] border border-white/10">
            {product.metrics.map((m, i) => (
              <div key={i}>
                <span className="font-mono text-[10px] text-white/50 block uppercase mb-1">{m.label}</span>
                <span className="font-display text-2xl sm:text-3xl font-extrabold text-[#FF4A26]">{m.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem, Solution, Outcome Detail */}
      <section className="py-24 bg-white text-[#0A0A0F] border-b border-zinc-200">
        <div className="container mx-auto px-6 sm:px-12 max-w-4xl space-y-12">
          
          <div>
            <span className="font-mono text-xs text-[#FF4A26] font-bold uppercase tracking-widest block mb-2">
              01. THE PROBLEM //
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase mb-4">
              Operational Bottlenecks & High Friction
            </h2>
            <p className="text-base font-sans text-slate-600 leading-relaxed mb-4">
              {product.problemText}
            </p>
            <ul className="space-y-2.5 font-sans text-sm text-slate-700 bg-slate-50 p-6 rounded-xl border border-slate-200">
              {product.problem.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="font-mono text-xs text-[#4D5BFF] font-bold uppercase tracking-widest block mb-2">
              02. THE SOLUTION //
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase mb-4">
              Custom Production Architecture
            </h2>
            <p className="text-base font-sans text-slate-600 leading-relaxed mb-4">
              {product.solutionText}
            </p>
            <ul className="space-y-2.5 font-sans text-sm text-slate-700 bg-emerald-50/50 p-6 rounded-xl border border-emerald-200">
              {product.solution.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-8 text-center">
            <MagneticButton variant="primary" size="lg" onClick={() => setModalOpen(true)}>
              Get Similar Results For Your Business
              <ArrowUpRight className="w-5 h-5 ml-2" />
            </MagneticButton>
          </div>

        </div>
      </section>

      <FinalCTA onOpenModal={() => setModalOpen(true)} />
      <Footer />
      <ProjectModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </main>
  );
}
