"use client";

import { motion } from "framer-motion";
import { Activity, CheckCircle2, Globe, Lock, Terminal } from "lucide-react";
import type { ReactNode } from "react";

interface FloatingMockupProps {
  title: string;
  badge?: string;
  badgeColor?: "blue" | "coral" | "emerald";
  url?: string;
  children: ReactNode;
  className?: string;
  delay?: number;
  rotation?: number;
}

export function FloatingMockup({
  title,
  badge = "PROD ACTIVE",
  badgeColor = "blue",
  url = "app.sydinnovations.com",
  children,
  className = "",
  delay = 0,
  rotation = 2,
}: FloatingMockupProps) {
  const getBadgeBg = () => {
    switch (badgeColor) {
      case "coral":
        return "bg-[#F06565]/10 text-[#F06565] border-[#F06565]/30";
      case "emerald":
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/30";
      default:
        return "bg-[#3467C6]/10 text-[#3467C6] border-[#3467C6]/30";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 10, rotateY: rotation }}
      animate={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0 }}
      transition={{ duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`glass-panel glass-panel-hover rounded-2xl overflow-hidden shadow-2xl shadow-black/80 border border-white/10 ${className}`}
    >
      {/* Top Browser Control Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-white/[0.03] border-b border-white/10 text-xs text-zinc-400">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-rose-500/80 border border-rose-600/40" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80 border border-amber-600/40" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80 border border-emerald-600/40" />
          </div>
          <span className="ml-2 font-mono text-[11px] text-zinc-400 font-medium hidden sm:inline">
            {title}
          </span>
        </div>

        {/* URL Bar */}
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-black/40 border border-white/10 text-[11px] font-mono text-zinc-300 max-w-[240px] truncate">
          <Lock className="w-3 h-3 text-emerald-400 shrink-0" />
          <span className="truncate">https://{url}</span>
        </div>

        {/* Status Badge */}
        <div
          className={`flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono border ${getBadgeBg()}`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
          <span>{badge}</span>
        </div>
      </div>

      {/* Main Inner Content Body */}
      <div className="p-4 sm:p-6 bg-gradient-to-b from-[#0e0e12]/80 to-[#09090b]/90 relative">
        {children}
      </div>
    </motion.div>
  );
}
