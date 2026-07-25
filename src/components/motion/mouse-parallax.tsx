"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ReactNode, MouseEvent, useRef } from "react";

interface MouseParallaxProps {
  children: ReactNode;
  className?: string;
  intensity?: number;
}

export function MouseParallax({
  children,
  className = "",
  intensity = 15,
}: MouseParallaxProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(
    useTransform(mouseY, [0, 1], [intensity, -intensity]),
    { damping: 20, stiffness: 200 }
  );

  const rotateY = useSpring(
    useTransform(mouseX, [0, 1], [-intensity, intensity]),
    { damping: 20, stiffness: 200 }
  );

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const xPercentage = (e.clientX - rect.left) / rect.width;
    const yPercentage = (e.clientY - rect.top) / rect.height;

    mouseX.set(xPercentage);
    mouseY.set(yPercentage);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="perspective-[1000px]"
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
}
