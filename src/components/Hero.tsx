import React from "react";
import { motion } from "framer-motion";
import { FloatingPaths } from "@/components/ui/FloatingPaths";
import { useScrollTo } from "@/hooks/useScrollTo";
import { StatsMarquee } from "@/components/ui/StatsMarquee";

export function Hero() {
  const scrollTo = useScrollTo();

  const titleWords = ["Lorem", "ipsum", "dolor", "sit"];

  return (
    <section
      id="accueil"
      className="relative min-h-screen flex flex-col bg-primary-900 overflow-hidden pt-[72px]"
    >
      {/* Animated background paths */}
      <div className="absolute inset-0">
        <FloatingPaths position={1} />
        <FloatingPaths position={-1} />
      </div>

      {/* Radial gradients */}
      <div className="absolute -top-[40%] -right-[10%] w-[700px] h-[700px] bg-[radial-gradient(circle,rgba(59,130,246,0.12)_0%,transparent_70%)] rounded-full" />
      <div className="absolute -bottom-[30%] -left-[15%] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(59,130,246,0.08)_0%,transparent_70%)] rounded-full" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Main content */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="max-w-[1200px] mx-auto px-6 py-20">
          <div className="max-w-[720px]">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-accent-500/10 border border-accent-500/25 text-accent-400 text-[13px] font-semibold px-5 py-2 rounded-full mb-7 uppercase tracking-wider"
            >
              ⚡ Lorem ipsum dolor sit
            </motion.div>

            {/* Animated title */}
            <h1 className="font-heading text-5xl sm:text-6xl md:text-[62px] font-black text-white leading-[1.08] mb-6 tracking-tight">
              {titleWords.map((word, wordIndex) => (
                <span key={wordIndex} className="inline-block mr-4 last:mr-0">
                  {word.split("").map((letter, letterIndex) => (
                    <motion.span
                      key={`${wordIndex}-${letterIndex}`}
                      initial={{ y: 100, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{
                        delay: 0.4 + wordIndex * 0.1 + letterIndex * 0.03,
                        type: "spring",
                        stiffness: 150,
                        damping: 25,
                      }}
                      className={`inline-block ${
                        word === "sit" ? "text-accent-500" : "text-white"
                      }`}
                    >
                      {letter}
                    </motion.span>
                  ))}
                </span>
              ))}
            </h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="text-lg sm:text-[19px] text-primary-300 leading-relaxed mb-10 max-w-[560px]"
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
              ad minim veniam, quis nostrud exercitation ullamco laboris.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="flex flex-wrap gap-4 items-center"
            >
              <button
                onClick={() => scrollTo("#contact")}
                className="inline-flex items-center gap-2.5 bg-accent-500 text-white text-base font-bold px-9 py-4 rounded-full border-2 border-accent-500 hover:bg-accent-600 hover:border-accent-600 hover:shadow-glow hover:-translate-y-0.5 transition-all duration-250 cursor-pointer"
              >
                Lorem ipsum
                <span className="text-lg">→</span>
              </button>
              <button
                onClick={() => scrollTo("#services")}
                className="inline-flex items-center gap-2.5 bg-transparent text-white text-base font-semibold px-9 py-4 rounded-full border-2 border-white/20 hover:border-white/50 hover:bg-white/5 transition-all duration-250 cursor-pointer"
              >
                Dolor sit
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Stats Marquee at bottom */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.5 }}
        className="relative z-10"
      >
        <StatsMarquee />
      </motion.div>
    </section>
  );
}