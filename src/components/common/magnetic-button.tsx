"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}

export function MagneticButton({
  children,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  disabled = false,
  type = "button",
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.2, y: middleY * 0.2 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const baseStyles =
    "relative inline-flex items-center justify-center font-mono font-medium tracking-tight uppercase transition-colors duration-200 group cursor-pointer focus:outline-none";

  const variants = {
    primary:
      "bg-[#FF4A26] text-white hover:bg-[#E03A18] border border-[#FF4A26]",
    secondary:
      "bg-[#0A0A0F] text-[#F7F6F3] hover:bg-[#1A1A24] border border-[#0A0A0F]",
    outline:
      "bg-transparent text-current border border-current hover:bg-current/10",
    dark:
      "bg-[#F7F6F3] text-[#0A0A0F] hover:bg-white border border-[#F7F6F3]",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs rounded-xs",
    md: "px-6 py-3.5 text-sm rounded-xs",
    lg: "px-8 py-4 text-base rounded-xs",
  };

  const { x, y } = position;

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      animate={{ x, y }}
      transition={{ type: "spring", stiffness: 200, damping: 15, mass: 0.1 }}
      data-magnetic="true"
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
    </motion.button>
  );
}
