import React from "react";
import { navItems } from "@/data/navigation";
import { useScrollTo } from "@/hooks/useScrollTo";

export function Footer() {
  const scrollTo = useScrollTo();

  return (
    <footer className="bg-primary-900 border-t border-white/5">
      <div className="max-w-[1200px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <button
              onClick={() => scrollTo("#accueil")}
              className="font-heading text-2xl font-extrabold text-white tracking-tight mb-4 block cursor-pointer"
            >
              Lorem<span className="text-accent-500">Ipsum</span>
            </button>
            <p className="text-sm text-primary-400 leading-relaxed max-w-[300px]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-heading text-base font-bold text-white mb-5">
              Lorem
            </h4>
            <nav className="flex flex-col gap-3">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollTo(item.href)}
                  className="text-sm text-primary-400 hover:text-accent-400 transition-colors text-left cursor-pointer"
                >
                  {item.name}
                </button>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-base font-bold text-white mb-5">
              Ipsum
            </h4>
            <div className="flex flex-col gap-3 text-sm text-primary-400">
              <span>+00 0 00 00 00 00</span>
              <span>lorem@example.com</span>
              <span>00 Lorem Ipsum</span>
              <span>00000 Dolor Sit</span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[13px] text-primary-500">
            © {new Date().getFullYear()} Lorem Ipsum. Lorem ipsum dolor.
          </p>
          <div className="flex items-center gap-6">
            <button className="text-[13px] text-primary-500 hover:text-primary-300 transition-colors cursor-pointer">
              Lorem ipsum
            </button>
            <button className="text-[13px] text-primary-500 hover:text-primary-300 transition-colors cursor-pointer">
              Dolor sit amet
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
