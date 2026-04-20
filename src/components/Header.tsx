import React, { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navItems } from "@/data/navigation";
import { useScrollTo } from "@/hooks/useScrollTo";
import { cn } from "@/lib/utils";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const scrollTo = useScrollTo();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleNavClick = (href: string) => {
    scrollTo(href);
    setIsOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-primary-900/95 backdrop-blur-xl border-b border-white/5 shadow-lg"
          : "bg-transparent"
      )}
    >
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between h-[72px]">
        {/* Brand */}
        <button
          onClick={() => handleNavClick("#accueil")}
          className="font-heading text-[22px] font-extrabold text-white tracking-tight cursor-pointer"
        >
          Lorem<span className="text-accent-500">Ipsum</span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => handleNavClick(item.href)}
              className="relative text-sm font-medium text-primary-300 hover:text-accent-400 transition-colors cursor-pointer group"
            >
              {item.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-accent-500 transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
          <button
            onClick={() => handleNavClick("#contact")}
            className="bg-accent-500 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-accent-600 hover:shadow-glow transition-all duration-200 cursor-pointer"
          >
            Lorem ipsum
          </button>
        </nav>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white p-2 cursor-pointer"
          aria-label="Menu de navigation"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="md:hidden overflow-hidden bg-primary-900/98 backdrop-blur-xl border-t border-white/5"
      >
        <nav className="px-6 py-6 flex flex-col gap-2">
          {navItems.map((item, index) => (
            <motion.button
              key={item.name}
              initial={{ x: -20, opacity: 0 }}
              animate={isOpen ? { x: 0, opacity: 1 } : { x: -20, opacity: 0 }}
              transition={{ delay: index * 0.05, duration: 0.3 }}
              onClick={() => handleNavClick(item.href)}
              className="text-left text-base font-medium text-primary-200 hover:text-accent-400 py-3 px-4 rounded-lg hover:bg-white/5 transition-all cursor-pointer"
            >
              {item.name}
            </motion.button>
          ))}
          <button
            onClick={() => handleNavClick("#contact")}
            className="mt-4 bg-accent-500 text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-accent-600 transition-all cursor-pointer w-full"
          >
            Lorem ipsum
          </button>
        </nav>
      </motion.div>
    </motion.header>
  );
}