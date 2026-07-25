"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ReactNode, useEffect, useState } from "react";

interface ScrollStoryProps {
  children: ReactNode;
}

export function ScrollStory({ children }: ScrollStoryProps) {
  const { scrollYProgress } = useScroll();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // 3D Background Transformations based on scroll position
  const bgRotate = useTransform(scrollYProgress, [0, 1], [0, 25]);
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.15, 1.05]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.4, 0.6, 0.6, 0.3]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      {/* Dynamic Cursor Light Spotlight */}
      <div
        className="fixed w-[450px] h-[450px] rounded-full bg-[#3467C6]/10 blur-[130px] pointer-events-none z-30 transition-transform duration-300 ease-out hidden md:block"
        style={{
          transform: `translate3d(${mousePos.x - 225}px, ${mousePos.y - 225}px, 0)`,
        }}
      />

      {/* Kinetic 3D Rotating Background Grid */}
      <motion.div
        style={{
          rotateX: bgRotate,
          scale: bgScale,
          opacity: bgOpacity,
        }}
        className="fixed inset-0 pointer-events-none z-0 bg-[radial-[#3467C6]/15_1px,transparent_1px] [background-size:32px_32px] transition-opacity duration-1000"
      />

      {/* Main Connected Content Container */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
