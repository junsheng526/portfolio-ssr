"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SocialIcon } from "@/components/ui/SocialIcons";
import { useSmoothScroll } from "@/components/ui/SmoothScrollProvider";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { scrollTo } = useSmoothScroll();
  const prefersReduced = useReducedMotion();

  const reveal = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 24, clipPath: "inset(0 0 100% 0)" },
          animate: { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" },
          transition: { duration: 0.72, delay, ease: EASE_OUT },
        };

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative z-10 flex min-h-[100svh] w-full items-center px-6 pt-28 pb-16 sm:px-10 lg:px-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <motion.div
            {...reveal(0.55)}
            className="mb-6 inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.18em] text-[#38BDF8] uppercase"
          >
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]"
              aria-hidden="true"
            />
            <span>{PORTFOLIO_DATA.identity.eyebrow}</span>
          </motion.div>

          {/* Display Headline + Subtitle */}
          <motion.h1
            {...reveal(0.65)}
            className="font-display text-5xl font-semibold tracking-[-0.035em] text-[#F4F4F5] leading-[0.98] sm:text-7xl lg:text-[5.25rem]"
          >
            {PORTFOLIO_DATA.identity.name}
          </motion.h1>

          <motion.p
            {...reveal(0.74)}
            className="mt-3 font-display text-2xl font-normal tracking-[-0.02em] text-[#A1A1AA] sm:text-3xl lg:text-[2.15rem]"
          >
            {PORTFOLIO_DATA.identity.subtitle}
          </motion.p>

          {/* Positioning Statement */}
          <motion.p
            {...reveal(0.84)}
            className="mt-7 max-w-xl text-base leading-[1.7] text-[#A1A1AA] sm:text-lg"
          >
            {PORTFOLIO_DATA.identity.positioning}
          </motion.p>

          {/* Primary Magnetic CTAs */}
          <motion.div
            {...(prefersReduced
              ? {}
              : {
                  initial: { opacity: 0, y: 18 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.65, delay: 0.94, ease: EASE_OUT },
                })}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              href="#timeline"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#timeline");
              }}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#F4F4F5] px-6 py-3.5 text-sm font-medium text-[#0A0A0C] transition-colors hover:bg-[#38BDF8] hover:text-[#0A0A0C]"
            >
              <span>Explore Timeline</span>
              <ArrowDown
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </MagneticButton>

            <MagneticButton
              href={PORTFOLIO_DATA.identity.resumeUrl}
              target="_blank"
              rel="noreferrer noopener"
              ariaLabel="View Full Résumé (opens in a new tab)"
              className="group inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-[#F4F4F5] backdrop-blur-md transition-all hover:border-[#38BDF8]/50 hover:bg-white/[0.06] hover:text-[#38BDF8]"
            >
              <span>View Full Résumé</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </MagneticButton>
          </motion.div>

          {/* Social Links */}
          <motion.div
            {...(prefersReduced
              ? {}
              : {
                  initial: { opacity: 0 },
                  animate: { opacity: 1 },
                  transition: { duration: 0.6, delay: 1.08, ease: EASE_OUT },
                })}
            className="mt-12 flex items-center gap-3"
          >
            {PORTFOLIO_DATA.socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={social.label}
                title={social.name}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.02] text-[#A1A1AA] transition-all duration-200 hover:border-[#38BDF8]/40 hover:bg-[#38BDF8]/[0.08] hover:text-[#F4F4F5]"
              >
                <SocialIcon name={social.name} className="h-[17px] w-[17px]" />
              </a>
            ))}
            <span className="ml-2 h-px w-8 bg-white/[0.12]" aria-hidden="true" />
            <span className="font-mono text-xs text-[#71717A]">
              {PORTFOLIO_DATA.identity.location}
            </span>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          {...(prefersReduced
            ? {}
            : {
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                transition: { duration: 0.7, delay: 1.2 },
              })}
          className="mt-16 hidden items-center justify-end sm:flex lg:mt-0 lg:absolute lg:right-16 lg:bottom-10"
        >
          <button
            type="button"
            onClick={() => scrollTo("#about")}
            className="group flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] text-[#71717A] uppercase transition-colors hover:text-[#F4F4F5]"
            aria-label="Scroll to About section"
          >
            <span>Scroll</span>
            <span className="relative h-8 w-px overflow-hidden bg-white/[0.12]">
              <motion.span
                animate={prefersReduced ? undefined : { y: ["-100%", "200%"] }}
                transition={{
                  repeat: Infinity,
                  duration: 1.8,
                  ease: "easeInOut",
                }}
                className="absolute inset-x-0 top-0 h-1/2 bg-[#38BDF8]"
              />
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
