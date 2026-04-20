import React from "react";
import { motion } from "framer-motion";
import {
  Wrench,
  Paintbrush,
  Sparkles,
  PanelTop,
  Gem,
  ShieldCheck,
  Settings,
  Shield,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { services } from "@/data/services";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { GlassCard } from "@/components/ui/GlassCard";

const iconMap: Record<string, LucideIcon> = {
  Wrench,
  Paintbrush,
  Sparkles,
  PanelTop,
  Gem,
  ShieldCheck,
  Settings,
  Shield,
};

export function Services() {
  return (
    <section id="services" className="py-24 sm:py-28 bg-primary-50">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <SectionBadge text="Ipsum" />
          <h2 className="font-heading text-3xl sm:text-4xl md:text-[44px] font-extrabold text-primary-900 leading-tight mb-4 tracking-tight">
            Lorem ipsum dolor sit
            <br />
            <span className="text-accent-500">amet consectetur</span>
          </h2>
          <p className="text-base sm:text-[17px] text-primary-400 max-w-[550px] mx-auto leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const IconComponent = iconMap[service.icon];

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <GlassCard>
                  <div className="bg-white rounded-[16px] p-8 sm:p-9 border border-primary-100 hover:shadow-xl hover:-translate-y-1.5 hover:border-transparent transition-all duration-300 group relative overflow-hidden h-full">
                    {/* Top accent bar */}
                    <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-accent-500 to-accent-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Icon */}
                    <div className="w-[60px] h-[60px] rounded-[10px] bg-gradient-to-br from-accent-500/10 to-accent-500/5 flex items-center justify-center mb-5 group-hover:from-accent-500 group-hover:to-accent-600 group-hover:scale-105 transition-all duration-300">
                      {IconComponent && (
                        <IconComponent
                          size={26}
                          strokeWidth={1.8}
                          className="text-accent-500 group-hover:text-white transition-colors duration-300"
                        />
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="font-heading text-lg font-bold text-primary-900 mb-2.5">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-primary-400 leading-relaxed mb-4">
                      {service.description}
                    </p>

                    {/* Link */}
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-accent-500 group-hover:gap-2.5 transition-all duration-200 cursor-pointer">
                      Lorem ipsum <span>→</span>
                    </span>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}