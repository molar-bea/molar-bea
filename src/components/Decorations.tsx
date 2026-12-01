"use client";

import { motion } from "framer-motion";

interface ZigzagDividerProps {
  strokeColor?: string;
  bgColor?: string;
}

export function ZigzagDivider({
  strokeColor = "#C9BEA8",
  bgColor = "transparent",
}: ZigzagDividerProps) {
  const patternId = `zigzag-${strokeColor.replace("#", "")}`;
  return (
    <div
      className="w-full overflow-hidden leading-none select-none"
      style={{ backgroundColor: bgColor }}
      aria-hidden="true"
    >
      <svg className="w-full h-3.5" preserveAspectRatio="none">
        <defs>
          <pattern
            id={patternId}
            width="28"
            height="14"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 0 10 L 14 2 L 28 10"
              fill="none"
              stroke={strokeColor}
              strokeWidth="1.35"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </pattern>
        </defs>
        <rect width="100%" height="14" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}

interface SparkleProps {
  color?: string;
  size?: number;
  className?: string;
  delay?: number;
}

export function Sparkle({
  color = "#A54634",
  size = 24,
  className = "",
  delay = 0,
}: SparkleProps) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      animate={{ scale: [1, 1.16, 1], rotate: [0, 7, 0] }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
      aria-hidden="true"
    >
      <path
        d="M12 0C12.8 7.2 16.8 11.2 24 12C16.8 12.8 12.8 16.8 12 24C11.2 16.8 7.2 12.8 0 12C7.2 11.2 11.2 7.2 12 0Z"
        fill={color}
      />
    </motion.svg>
  );
}

interface WashiTapeProps {
  color?: string;
  className?: string;
}

export function WashiTape({
  color = "rgba(252, 248, 238, 0.78)",
  className = "",
}: WashiTapeProps) {
  return (
    <div
      className={`h-6 w-20 shadow-[0_1px_2px_rgba(0,0,0,0.06)] backdrop-blur-[1px] pointer-events-none ${className}`}
      style={{
        backgroundColor: color,
        clipPath: "polygon(2% 0%, 98% 4%, 100% 96%, 0% 100%)",
      }}
      aria-hidden="true"
    />
  );
}

export function PushPin() {
  return (
    <span
      className="inline-block w-2.5 h-2.5 rounded-full bg-[#C24D3A] shadow-[0_2px_3px_rgba(45,35,30,0.35),inset_1px_1px_1px_rgba(255,255,255,0.45)]"
      aria-hidden="true"
    />
  );
}