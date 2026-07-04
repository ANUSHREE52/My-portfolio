"use client";

import { useEffect, useState } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 py-5 border-b transition-all duration-300 ${
        scrolled
          ? "bg-bg/80 backdrop-blur-md border-white/10"
          : "border-transparent"
      }`}
    >
      <div className="max-w-[1180px] mx-auto px-8 flex items-center justify-between">
        <div className="font-mono text-sm font-semibold flex items-center gap-2.5 text-ink">
          <span className="w-[30px] h-[30px] rounded-lg border border-white/15 bg-panel flex items-center justify-center text-xs text-amber">
            AN
          </span>
          Anushree N
        </div>

        <nav className="hidden md:flex gap-9 font-mono text-[13px] text-inkMuted">
          <a href="#work" className="hover:text-ink transition-colors">
            Work
          </a>
          <a href="#about" className="hover:text-ink transition-colors">
            About
          </a>
          <a href="#experience" className="hover:text-ink transition-colors">
            Experience
          </a>
          <a href="#contact" className="hover:text-ink transition-colors">
            Contact
          </a>
        </nav>

        <div className="hidden md:flex items-center gap-2 font-mono text-xs text-inkMuted">
          <span className="w-1.5 h-1.5 rounded-full bg-teal shadow-[0_0_0_3px_rgba(73,184,172,0.15)]" />
          Mysore, IN — RankBook Learning
        </div>
      </div>
    </header>
  );
}
