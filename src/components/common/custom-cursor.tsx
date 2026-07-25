"use client";

import React, { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Silky Smooth Physics: Instant dot tracking & fluid trailing ring
  const dotX = useSpring(-100, { damping: 35, stiffness: 1000, mass: 0.1 });
  const dotY = useSpring(-100, { damping: 35, stiffness: 1000, mass: 0.1 });
  const ringX = useSpring(-100, { damping: 25, stiffness: 350, mass: 0.3 });
  const ringY = useSpring(-100, { damping: 25, stiffness: 350, mass: 0.3 });

  useEffect(() => {
    if (typeof window === "undefined" || window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const moveCursor = (e: MouseEvent) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      ringX.set(e.clientX);
      ringY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "BUTTON" ||
          target.tagName === "A" ||
          target.closest("button") ||
          target.closest("a") ||
          target.getAttribute("role") === "button" ||
          target.dataset.magnetic)
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);
    document.body.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
      document.body.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [dotX, dotY, ringX, ringY, isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Instant Precision Inner Dot */}
      <motion.div
        style={{
          left: dotX,
          top: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isHovered ? 1.4 : 1,
        }}
        transition={{ duration: 0.15, ease: "easeOut" }}
        className="fixed pointer-events-none z-[9999] w-2.5 h-2.5 rounded-full bg-[#FF4A26] shadow-sm"
      />

      {/* Fluid Outer Follower Ring */}
      <motion.div
        style={{
          left: ringX,
          top: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isHovered ? 1.6 : 1,
          borderColor: isHovered ? "rgba(255, 74, 38, 0.9)" : "rgba(255, 74, 38, 0.4)",
          backgroundColor: isHovered ? "rgba(255, 74, 38, 0.12)" : "rgba(255, 74, 38, 0)",
        }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="fixed pointer-events-none z-[9998] w-8 h-8 rounded-full border border-[#FF4A26]/40"
      />
    </>
  );
}
