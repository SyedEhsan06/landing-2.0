"use client";

import React, { useEffect, useState, useRef } from "react";
import { useInView } from "framer-motion";

interface StatItemProps {
  number: string;
  numericVal: number;
  suffix?: string;
  label: string;
  sublabel: string;
  index: string;
}

function StatCounter({ numericVal, suffix = "", label, sublabel, index }: StatItemProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1600;
    const increment = numericVal / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= numericVal) {
        setCount(numericVal);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, numericVal]);

  return (
    <div ref={ref} className="flex flex-col text-left py-10 px-6 lg:px-8 border-l border-zinc-800 first:border-l-0">
      <div className="text-xs text-[#FF4A26] mb-3 font-bold uppercase tracking-wider">
        {label}
      </div>
      <div className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight select-none">
        {count}
        {suffix}
      </div>
      <p className="mt-3 text-xs sm:text-sm font-sans text-zinc-400 leading-relaxed max-w-xs">
        {sublabel}
      </p>
    </div>
  );
}

export function TrustMetrics() {
  const stats = [
    {
      index: "01",
      number: "50+",
      numericVal: 50,
      suffix: "+",
      label: "PRODUCTS LAUNCHED",
      sublabel: "Custom MVPs, SaaS platforms & enterprise apps shipped globally.",
    },
    {
      index: "02",
      number: "98%",
      numericVal: 98,
      suffix: "%",
      label: "CLIENT RETENTION",
      sublabel: "Long-term engineering partnerships driven by measurable ROI.",
    },
    {
      index: "03",
      number: "12",
      numericVal: 12,
      suffix: " wks",
      label: "AVG LAUNCH TIMELINE",
      sublabel: "From initial spec & wireframes to live production deployment.",
    },
    {
      index: "04",
      number: "4.8×",
      numericVal: 4.8,
      suffix: "×",
      label: "PERFORMANCE GAIN",
      sublabel: "Average page load & API throughput optimization achieved.",
    },
  ];

  return (
    <section className="bg-[#0A0A0F] text-white py-20 sm:py-24 border-b border-zinc-800 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-zinc-800">
          {stats.map((stat) => (
            <StatCounter key={stat.index} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
