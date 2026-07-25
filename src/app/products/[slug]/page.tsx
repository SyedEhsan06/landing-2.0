"use client";

import React, { useState } from "react";
import { useParams, notFound } from "next/navigation";
import { allProducts } from "@/lib/products-data";
import { Navbar } from "@/components/navbar";
import { FinalCTA } from "@/components/final-cta";
import { Footer } from "@/components/footer";
import { ProjectModal } from "@/components/project-modal";
import { MagneticButton } from "@/components/common/magnetic-button";
import { ArrowUpRight, CheckCircle2, Globe, ShieldCheck, Zap, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function ProductDetailPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const params = useParams();
  const slug = params?.slug as string;

  const product = allProducts.find((p) => p.slug === slug);

  if (!product) {
    return (
      <main className="min-h-screen bg-[#F7F6F3] flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-4xl font-display font-extrabold mb-4 text-[#0A0A0F]">Product Not Found</h1>
        <p className="text-zinc-600 mb-6 font-sans">The requested product page does not exist.</p>
        <Link href="/products" className="px-6 py-3 bg-[#FF4A26] text-white font-mono text-xs uppercase font-bold">
          ← Back to All Products
        </Link>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen w-full bg-[#F7F6F3] text-[#0A0A0A] overflow-x-hidden pt-20">
      <Navbar onOpenModal={() => setModalOpen(true)} />

      {/* Hero Banner */}
      <section className="py-24 bg-[#0A0A0F] text-[#F7F6F3] border-b border-white/10 grain-overlay relative">
        <div className="container mx-auto px-6 sm:px-12 relative z-10">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-xs font-mono text-white/50 hover:text-[#FF4A26] uppercase mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Products
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FF4A26]/10 border border-[#FF4A26]/30 text-xs font-mono text-[#FF4A26] font-bold">
                {product.badge}
              </div>

              <h1 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-white">
                {product.name}
              </h1>

              <p className="font-mono text-base text-[#FF4A26] font-semibold">
                {product.tagline}
              </p>

              <p className="text-base sm:text-lg font-sans text-white/70 leading-relaxed">
                {product.overview}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-4">
                <MagneticButton variant="primary" size="md" onClick={() => setModalOpen(true)}>
                  Request Product Demo
                  <ArrowUpRight className="w-4 h-4 ml-1" />
                </MagneticButton>

                {product.liveLink && (
                  <a
                    href={product.liveLink}
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-3 border border-white/20 text-white font-mono text-xs uppercase font-bold hover:border-[#FF4A26] hover:text-[#FF4A26] transition-colors inline-flex items-center gap-2"
                  >
                    <Globe className="w-4 h-4" /> Live Web Link
                  </a>
                )}
              </div>
            </div>

            {/* Metrics Showcase Card */}
            <div className="lg:col-span-5 bg-[#12121A] p-8 border-l-4 border-[#FF4A26] shadow-2xl space-y-6">
              <span className="font-mono text-xs text-white/50 uppercase tracking-widest block">
                VERIFIED PERFORMANCE METRICS //
              </span>

              <div className="grid grid-cols-2 gap-4">
                {product.metrics.map((m, i) => (
                  <div key={i} className="bg-black/50 p-4 border border-white/10">
                    <span className="font-mono text-[10px] text-white/40 block uppercase mb-1">{m.label}</span>
                    <span className="font-display text-2xl font-extrabold text-[#FF4A26]">{m.value}</span>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-black/40 border border-white/10 font-mono text-xs text-emerald-400 flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4" /> STATUS: PRODUCTION ONLINE
                </span>
                <span className="text-white/40">SLA: 99.99%</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem vs Solution Deep Dive */}
      <section className="py-24 bg-white text-[#0A0A0F] border-b border-zinc-200">
        <div className="container mx-auto px-6 sm:px-12 max-w-5xl space-y-16">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* The Challenge */}
            <div className="p-8 rounded-2xl bg-red-50/50 border border-red-100 space-y-4">
              <h2 className="font-display text-2xl font-extrabold uppercase text-red-900">
                The Industry Challenge
              </h2>
              <p className="text-sm font-sans text-red-800/80 leading-relaxed font-semibold">
                {product.problemText}
              </p>
              <ul className="space-y-2.5 font-sans text-xs text-slate-700 pt-2">
                {product.problem.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Our Solution */}
            <div className="p-8 rounded-2xl bg-emerald-50/50 border border-emerald-100 space-y-4">
              <h2 className="font-display text-2xl font-extrabold uppercase text-emerald-900">
                The SYD Platform Solution
              </h2>
              <p className="text-sm font-sans text-emerald-800/80 leading-relaxed font-semibold">
                {product.solutionText}
              </p>
              <ul className="space-y-2.5 font-sans text-xs text-slate-700 pt-2">
                {product.solution.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Key Features Grid */}
          <div>
            <div className="mb-10 text-center">
              <span className="font-mono text-xs text-[#FF4A26] font-bold uppercase tracking-widest block mb-2">
                PRODUCT CAPABILITIES //
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#0A0A0F]">
                Key Platform Features
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {product.features.map((f, i) => (
                <div key={i} className="p-6 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                  <h3 className="font-display text-lg font-bold text-slate-900 uppercase">{f.title}</h3>
                  <p className="text-xs font-sans text-slate-600 leading-relaxed">{f.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Architecture Stack */}
          <div className="p-8 bg-[#0A0A0F] text-white rounded-2xl space-y-4">
            <h3 className="font-mono text-xs text-[#FF4A26] uppercase font-bold tracking-widest">
              ENGINEERING ARCHITECTURE //
            </h3>
            <div className="flex flex-wrap gap-3">
              {product.techStack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs px-3.5 py-1.5 bg-white/10 border border-white/15 text-white/90 font-bold"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

        </div>
      </section>

      <FinalCTA onOpenModal={() => setModalOpen(true)} />
      <Footer />
      <ProjectModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </main>
  );
}
