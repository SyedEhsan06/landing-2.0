"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Send, X, Calendar, Check, ShieldCheck } from "lucide-react";
import confetti from "canvas-confetti";

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectModal({ isOpen, onClose }: ProjectModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    workEmail: "",
    company: "",
    projectType: "MVP Build",
    budget: "$2,500 – $5,000",
    projectBrief: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#FF4A26", "#10B981", "#0A0A0F"],
    });
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/70 backdrop-blur-md"
        />

        {/* Modal Window — Minimal & High-Converting Closer */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl rounded-3xl border border-white/10 shadow-2xl z-10 bg-[#0A0A0F] text-[#F7F6F3] max-h-[92vh] overflow-hidden flex flex-col md:flex-row"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Column (5 cols): The Closer Pitch */}
          <div className="md:w-5/12 bg-[#0A0A0F] text-[#F7F6F3] p-6 sm:p-8 flex flex-col justify-between space-y-6 border-b md:border-b-0 md:border-r border-white/10">
            <div>
              <div className="text-xs text-[#FF4A26] font-bold uppercase tracking-wider block mb-4">
                FREE STRATEGY SESSION
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white mb-4">
                Book Your Free MVP Strategy Call.
              </h3>

              <p className="text-sm font-sans text-white/70 leading-relaxed mb-6">
                Speak directly with our senior software engineers. No sales reps, no fluff, zero obligation.
              </p>

              {/* 3 Promises Bullet List */}
              <div className="space-y-3 font-sans text-xs text-white/90 border-t border-white/10 pt-6">
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>A clear roadmap for your app idea.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>A realistic timeline and budget estimate within 12 hours.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Zero obligation to hire us.</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center gap-2 text-xs text-white/60 font-semibold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-[#FF4A26]" />
              <span>STRICT NDA CONFIDENTIALITY GUARANTEED</span>
            </div>
          </div>

          {/* Right Column (7 cols): The Booking Form */}
          <div className="md:w-7/12 p-6 sm:p-8 bg-[#12121A] text-white border-l-4 border-l-[#FF4A26] overflow-y-auto">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h4 className="font-display text-xl font-bold uppercase text-white mb-1">
                    Lock In Your Call Slot
                  </h4>
                  <p className="font-sans text-xs text-white/70">
                    Fill out the form below to connect with a senior engineer.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs text-white/70 font-semibold uppercase tracking-wider block">YOUR NAME *</label>
                    <input
                      type="text"
                      required
                      placeholder="Alex Morgan"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#0A0A0F] border border-white/15 text-sm text-white placeholder-white/30 focus:border-[#FF4A26] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs text-white/70 font-semibold uppercase tracking-wider block">WORK EMAIL *</label>
                    <input
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={formData.workEmail}
                      onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#0A0A0F] border border-white/15 text-sm text-white placeholder-white/30 focus:border-[#FF4A26] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-white/70 font-semibold uppercase tracking-wider block">COMPANY / STARTUP</label>
                  <input
                    type="text"
                    placeholder="Acme Corp"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#0A0A0F] border border-white/15 text-sm text-white placeholder-white/30 focus:border-[#FF4A26] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-white/70 font-semibold uppercase tracking-wider block">PROJECT VISION & ROADMAP *</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Briefly describe what you're building and your target launch date..."
                    value={formData.projectBrief}
                    onChange={(e) => setFormData({ ...formData, projectBrief: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#0A0A0F] border border-white/15 text-sm text-white placeholder-white/30 focus:border-[#FF4A26] focus:outline-none resize-none"
                  />
                </div>

                {/* Submit Action Button */}
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-[#FF4A26] hover:bg-[#e03e1d] text-white text-xs uppercase font-bold tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg cursor-pointer mt-2"
                >
                  <span>Confirm Free Strategy Call</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <div className="py-12 text-center space-y-6">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-2xl font-bold text-white uppercase font-display">
                    Strategy Call Requested!
                  </h4>
                  <p className="text-sm text-white/70 max-w-md mx-auto leading-relaxed font-sans">
                    Thank you, <strong className="text-white">{formData.fullName || "Partner"}</strong>. Our lead engineer will contact you within 12 hours with your calendar link and preliminary scope.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-3 rounded-xl bg-white text-[#0A0A0F] text-xs font-bold uppercase tracking-wider hover:bg-slate-200 transition-colors cursor-pointer"
                >
                  Close Window
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
