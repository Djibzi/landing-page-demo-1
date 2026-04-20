import React from "react";
import { motion } from "framer-motion";
import { Award, Car, ThumbsUp, Zap, Wrench, Shield, Clock, Star } from "lucide-react";

interface MarqueeItem {
  id: number;
  value: string;
  label: string;
  icon: React.ReactNode;
}

const marqueeItems: MarqueeItem[] = [
  { id: 1, value: "100+", label: "Lorem ipsum", icon: <Award size={20} /> },
  { id: 2, value: "100+", label: "Dolor sit", icon: <Car size={20} /> },
  { id: 3, value: "100%", label: "Amet consectetur", icon: <ThumbsUp size={20} /> },
  { id: 4, value: "100h", label: "Adipiscing elit", icon: <Zap size={20} /> },
  { id: 5, value: "100", label: "Sed do eiusmod", icon: <Wrench size={20} /> },
  { id: 6, value: "100%", label: "Tempor incididunt", icon: <Shield size={20} /> },
  { id: 7, value: "100j", label: "Labore dolore", icon: <Clock size={20} /> },
  { id: 8, value: "100", label: "Magna aliqua", icon: <Star size={20} /> },
];

function MarqueeRow({ direction = "left" }: { direction?: "left" | "right" }) {
  const items = [...marqueeItems, ...marqueeItems, ...marqueeItems];

  return (
    <div className="relative overflow-hidden">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-primary-900 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-primary-900 to-transparent z-10 pointer-events-none" />

      <motion.div
        className="flex gap-4"
        animate={{
          x: direction === "left" ? ["0%", "-33.333%"] : ["-33.333%", "0%"],
        }}
        transition={{
          x: {
            duration: 35,
            repeat: Infinity,
            ease: "linear",
          },
        }}
      >
        {items.map((item, index) => (
          <div
            key={`${item.id}-${index}`}
            className="flex-shrink-0 flex items-center gap-4 bg-white/[0.04] border border-white/[0.08] rounded-full px-6 py-3 backdrop-blur-sm hover:bg-white/[0.08] hover:border-white/[0.15] transition-all duration-300 group cursor-default"
          >
            <div className="flex items-center justify-center w-9 h-9 rounded-full bg-accent-500/15 text-accent-400 group-hover:bg-accent-500/25 group-hover:text-accent-300 transition-all duration-300">
              {item.icon}
            </div>
            <div className="flex items-center gap-2.5">
              <span className="font-heading text-xl font-extrabold text-accent-500 leading-none whitespace-nowrap">
                {item.value}
              </span>
              <span className="text-sm text-primary-400 font-medium whitespace-nowrap group-hover:text-primary-300 transition-colors">
                {item.label}
              </span>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function StatsMarquee() {
  return (
    <div className="w-full border-t border-white/[0.06] py-6 space-y-4">
      <MarqueeRow direction="left" />
      <MarqueeRow direction="right" />
    </div>
  );
}