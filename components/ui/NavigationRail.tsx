"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useSmoothScroll } from "./SmoothScrollProvider";

export function NavigationRail() {
  const { scrollTo } = useSmoothScroll();
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sectionIds = ["hero", "about", "timeline", "skills"];

    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const viewportMid = window.innerHeight * 0.38;
      let current = "hero";

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportMid) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:px-6 sm:pt-5"
      aria-label="Primary navigation"
    >
      <nav
        className={`flex w-full max-w-5xl items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-300 sm:px-6 ${
          scrolled
            ? "border-white/[0.1] bg-[#0A0A0C]/80 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl"
            : "border-white/[0.06] bg-[#0A0A0C]/40 backdrop-blur-md"
        }`}
      >
        {/* Architectural Monogram */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollTo(0);
          }}
          className="group flex items-center gap-2.5 text-sm font-medium tracking-tight text-[#F4F4F5] transition-colors hover:text-[#38BDF8]"
          aria-label="Jun Sheng — Back to top"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] font-display text-xs font-semibold tracking-tight text-[#F4F4F5] transition-colors group-hover:border-[#38BDF8]/50 group-hover:text-[#38BDF8]">
            JS
          </span>
          <span className="hidden font-display text-sm tracking-tight sm:inline">
            Jun Sheng
          </span>
        </a>

        {/* Navigation Links with Active Indicator */}
        <ul className="flex items-center gap-1 sm:gap-1.5">
          {PORTFOLIO_DATA.navItems.map((item) => {
            const isActive = activeSection === item.id;

            if (item.external) {
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="ml-1 inline-flex items-center gap-1 rounded-full border border-white/[0.12] bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs text-[#F4F4F5] transition-all hover:border-[#38BDF8]/50 hover:bg-[#38BDF8]/10 hover:text-[#38BDF8] sm:ml-2"
                    aria-label="View Full Résumé (opens in a new tab)"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              );
            }

            return (
              <li key={item.id} className="relative">
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(item.href);
                  }}
                  className={`relative block rounded-full px-3 py-1.5 text-xs font-medium transition-colors sm:px-3.5 sm:text-sm ${
                    isActive
                      ? "text-[#F4F4F5]"
                      : "text-[#A1A1AA] hover:text-[#F4F4F5]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/[0.09]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
