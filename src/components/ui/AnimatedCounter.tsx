import React, { useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

interface AnimatedCounterProps {
  value: string;
  label: string;
  delay?: number;
}

function parseValue(value: string): { numericPart: number; prefix: string; suffix: string } {
  const match = value.match(/^([^\d]*)(\d+)(.*)$/);
  if (!match) {
    return { numericPart: 0, prefix: "", suffix: value };
  }
  return {
    prefix: match[1],
    numericPart: parseInt(match[2], 10),
    suffix: match[3],
  };
}

export function AnimatedCounter({ value, label, delay = 0 }: AnimatedCounterProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [displayNumber, setDisplayNumber] = useState(0);

  const { numericPart, prefix, suffix } = parseValue(value);

  useEffect(() => {
    if (!isInView) return;

    const startTime = performance.now();
    const duration = 2000;
    const delayMs = delay * 1000;

    let animationFrame: number;

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime - delayMs;

      if (elapsed < 0) {
        animationFrame = requestAnimationFrame(animate);
        return;
      }

      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * numericPart);

      setDisplayNumber(current);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [isInView, numericPart, delay]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay }}
    >
      <div className="font-heading text-4xl font-extrabold text-accent-500 leading-none">
        <motion.span
          key={displayNumber}
          initial={{ scale: 1 }}
          animate={
            isInView && displayNumber === numericPart
              ? {
                  scale: [1, 1.15, 1],
                }
              : {}
          }
          transition={{ duration: 0.3 }}
          className="inline-block"
        >
          {prefix}
          {displayNumber}
          {suffix}
        </motion.span>
      </div>
      <div className="text-sm text-primary-400 mt-1.5">{label}</div>
    </motion.div>
  );
}