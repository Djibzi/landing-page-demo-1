import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

function BigAnimatedNumber({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const duration = 2000;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min((t - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(eased * value));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

const features = [
  { icon: "✅", text: "Lorem ipsum dolor" },
  { icon: "✅", text: "Sit amet consectetur" },
  { icon: "✅", text: "Adipiscing elit sed" },
  { icon: "✅", text: "Eiusmod tempor incididunt" },
  { icon: "✅", text: "Labore et dolore magna" },
  { icon: "✅", text: "Aliqua ut enim ad" },
];

const aboutStats = [
  { id: 1, value: "100+", label: "Lorem ipsum" },
  { id: 2, value: "100%", label: "Dolor sit" },
  { id: 3, value: "100+", label: "Amet" },
];

export function About() {
  return (
    <section id="apropos" className="py-24 sm:py-28 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left — Visual block */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="bg-primary-900 rounded-[24px] p-10 sm:p-12 relative min-h-[440px] flex flex-col justify-end overflow-hidden"
          >
            {/* Decorative radial */}
            <div className="absolute -top-[20%] -right-[20%] w-[350px] h-[350px] bg-[radial-gradient(circle,rgba(59,130,246,0.15)_0%,transparent_70%)] rounded-full" />

            {/* Grid pattern */}
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />

            <div className="relative z-10">
              <div className="font-heading text-[100px] font-black text-accent-500 leading-none tracking-tighter">
                <BigAnimatedNumber value={100} suffix="+" />
              </div>
              <div className="font-heading text-2xl font-semibold text-white mt-2">
                Lorem ipsum
              </div>
              <p className="text-[15px] text-primary-400 mt-3 leading-relaxed max-w-[380px]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>
          </motion.div>

          {/* Right — Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <SectionBadge text="Dolor" />

            <h2 className="font-heading text-3xl sm:text-[40px] font-extrabold text-primary-900 leading-tight mb-5 tracking-tight">
              Lorem ipsum dolor
              <br />
              sit amet <span className="text-accent-500">consectetur</span>
            </h2>

            <p className="text-base text-primary-500 leading-[1.75] mb-8">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
              ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
              aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
              pariatur.
            </p>

            {/* Features grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-9">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 text-sm font-medium text-primary-700"
                >
                  <span className="w-8 h-8 rounded-[6px] bg-accent-500/10 flex items-center justify-center text-base flex-shrink-0">
                    {feature.icon}
                  </span>
                  {feature.text}
                </div>
              ))}
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-5 pt-8 border-t border-primary-100">
              {aboutStats.map((stat, index) => (
                <div key={stat.id} className="text-center">
                  <AnimatedCounter
                    value={stat.value}
                    label={stat.label}
                    delay={0.3 + index * 0.15}
                  />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
