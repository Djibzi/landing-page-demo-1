import React from "react";

interface SectionBadgeProps {
  text: string;
  light?: boolean;
}

export function SectionBadge({ text, light = false }: SectionBadgeProps) {
  return (
    <div
      className={`inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[2px] mb-4 ${
        light ? "text-accent-400" : "text-accent-500"
      }`}
    >
      <span
        className={`w-6 h-[2px] rounded-full ${
          light ? "bg-accent-400" : "bg-accent-500"
        }`}
      />
      {text}
      <span
        className={`w-6 h-[2px] rounded-full ${
          light ? "bg-accent-400" : "bg-accent-500"
        }`}
      />
    </div>
  );
}