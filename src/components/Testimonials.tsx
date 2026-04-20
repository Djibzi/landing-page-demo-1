import React from "react";
import { motion } from "framer-motion";
import { testimonials } from "@/data/testimonials";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { GlassCard } from "@/components/ui/GlassCard";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="text-accent-400 text-lg tracking-wider mb-3">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={i < rating ? "opacity-100" : "opacity-30"}>
          ★
        </span>
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section
      id="temoignages"
      className="py-24 sm:py-28 bg-primary-900 relative overflow-hidden"
    >
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(59,130,246,0.06)_0%,transparent_60%)] rounded-full" />

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <SectionBadge text="Sit" light />
          <h2 className="font-heading text-3xl sm:text-4xl md:text-[44px] font-extrabold text-white leading-tight mb-4 tracking-tight">
            Lorem ipsum dolor{" "}
            <span className="text-accent-500">sit amet</span>
          </h2>
          <p className="text-base sm:text-[17px] text-primary-400 max-w-[550px] mx-auto leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <GlassCard className="h-full">
                <div className="bg-white/[0.04] border border-white/[0.08] rounded-[16px] p-9 hover:bg-white/[0.07] hover:border-white/[0.15] transition-all duration-300 h-full backdrop-blur-sm">
                  <StarRating rating={testimonial.rating} />

                  <p className="text-[15px] text-primary-300 leading-[1.7] italic mb-5">
                    &ldquo;{testimonial.text}&rdquo;
                  </p>

                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center text-white font-bold text-base flex-shrink-0">
                      {testimonial.initials}
                    </div>
                    <div>
                      <div className="font-semibold text-[15px] text-white">
                        {testimonial.name}
                      </div>
                      <div className="text-[13px] text-primary-400">
                        {testimonial.role}
                      </div>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}