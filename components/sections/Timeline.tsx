"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

interface TimelineProps {
  activeSkill: string | null;
  onSelectSkill: (skill: string | null) => void;
}

export function Timeline({ activeSkill, onSelectSkill }: TimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 72%", "end 65%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const matchCount = activeSkill
    ? PORTFOLIO_DATA.timeline.filter((entry) => entry.tags.includes(activeSkill)).length
    : PORTFOLIO_DATA.timeline.length;

  return (
    <section
      id="timeline"
      aria-labelledby="timeline-heading"
      className="relative z-10 px-6 py-28 sm:px-10 sm:py-36 lg:px-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
          whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: EASE_OUT }}
          className="mb-14 flex flex-col gap-4 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[#38BDF8] uppercase">
              Career Trajectory
            </p>
            <h2
              id="timeline-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-[#F4F4F5] sm:text-4xl"
            >
              Experience &amp; Education
            </h2>
          </div>

          {/* Active Skill Filter Indicator */}
          <div className="flex items-center gap-3">
            {activeSkill ? (
              <div className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-3.5 py-1.5 font-mono text-xs text-[#38BDF8]">
                <span>
                  Skill: <strong className="font-medium text-[#F4F4F5]">{activeSkill}</strong>{" "}
                  <span className="tabular-nums text-[#A1A1AA]">({matchCount})</span>
                </span>
                <button
                  type="button"
                  onClick={() => onSelectSkill(null)}
                  aria-label={`Clear ${activeSkill} filter`}
                  className="rounded-full p-0.5 text-[#38BDF8] transition-colors hover:bg-[#38BDF8]/20 hover:text-[#F4F4F5]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <p className="font-mono text-xs text-[#71717A] tabular-nums">
                2020 — Present
              </p>
            )}
          </div>
        </motion.div>

        {/* Scroll-Linked Vertical Spine + Milestone Cards */}
        <div ref={containerRef} className="relative pl-7 sm:pl-12">
          {/* Background Hairline Track */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[7px] w-px bg-white/[0.08] sm:left-[15px]"
          />

          {/* Glowing Scroll-Linked Progress Spine */}
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: prefersReduced ? 1 : smoothProgress,
              transformOrigin: "top",
            }}
            className="absolute top-2 bottom-2 left-[7px] w-px bg-gradient-to-b from-[#38BDF8] via-[#38BDF8] to-[#818CF8] shadow-[0_0_12px_rgba(56,189,248,0.6)] sm:left-[15px]"
          />

          <ol className="space-y-8 sm:space-y-10">
            {PORTFOLIO_DATA.timeline.map((item, idx) => {
              const isMatch = activeSkill ? item.tags.includes(activeSkill) : false;
              const isDimmed = Boolean(activeSkill && !isMatch);

              return (
                <motion.li
                  key={item.id}
                  initial={prefersReduced ? undefined : { opacity: 0, y: 24 }}
                  whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.06,
                    ease: EASE_OUT,
                  }}
                  className="relative"
                >
                  {/* Spine Node */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-8 -left-7 flex h-3.5 w-3.5 items-center justify-center rounded-full border transition-all duration-300 sm:-left-12 sm:h-4 sm:w-4 ${
                      isMatch || idx === 0
                        ? "border-[#38BDF8] bg-[#0A0A0C] shadow-[0_0_14px_rgba(56,189,248,0.7)]"
                        : "border-white/25 bg-[#0A0A0C]"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-colors ${
                        isMatch || idx === 0 ? "bg-[#38BDF8]" : "bg-white/40"
                      }`}
                    />
                  </span>

                  <SpotlightCard
                    highlighted={isMatch}
                    dimmed={isDimmed}
                    className="p-6 sm:p-8"
                  >
                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-8">
                      {/* Left Column: Period & Role Type */}
                      <div className="lg:col-span-3">
                        <time className="block font-mono text-xs font-medium tracking-wide text-[#A1A1AA] tabular-nums">
                          {item.period}
                        </time>
                        <span className="mt-2 inline-block font-mono text-[11px] tracking-[0.14em] text-[#71717A] uppercase">
                          {item.type === "work" ? "Engineering" : "Education"}
                        </span>
                      </div>

                      {/* Right Column: Role, Org, Description, Tags */}
                      <div className="lg:col-span-9">
                        <h3 className="font-display text-xl font-semibold tracking-tight text-[#F4F4F5] sm:text-2xl">
                          <a
                            href={item.organizationUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="group/link inline-flex flex-wrap items-baseline gap-x-2 text-[#F4F4F5] transition-colors hover:text-[#38BDF8]"
                          >
                            <span>{item.role}</span>
                            <span className="text-[#71717A]">·</span>
                            <span className="inline-flex items-center gap-1 text-[#38BDF8] sm:text-[#F4F4F5] sm:group-hover/link:text-[#38BDF8]">
                              {item.organization}
                              <ArrowUpRight
                                className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                                aria-hidden="true"
                              />
                            </span>
                          </a>
                        </h3>

                        <p className="mt-4 max-w-[68ch] text-sm leading-[1.75] text-[#A1A1AA] sm:text-[15px]">
                          {item.description}
                        </p>

                        {/* Interactive Skill Pills */}
                        <ul
                          aria-label={`Technologies used at ${item.organization}`}
                          className="mt-6 flex flex-wrap gap-2"
                        >
                          {item.tags.map((tag) => {
                            const isTagActive = activeSkill === tag;
                            return (
                              <li key={tag}>
                                <button
                                  type="button"
                                  data-cursor="pill"
                                  onClick={() =>
                                    onSelectSkill(isTagActive ? null : tag)
                                  }
                                  aria-pressed={isTagActive}
                                  className={`rounded-md border px-2.5 py-1 font-mono text-xs transition-all duration-200 ${
                                    isTagActive
                                      ? "border-[#38BDF8]/60 bg-[#38BDF8]/15 text-[#38BDF8]"
                                      : "border-white/[0.08] bg-white/[0.02] text-[#A1A1AA] hover:border-[#38BDF8]/35 hover:text-[#F4F4F5]"
                                  }`}
                                >
                                  {tag}
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.li>
              );
            })}
          </ol>
        </div>

        {/* Résumé Link */}
        <div className="mt-12 pl-7 sm:pl-12">
          <a
            href={PORTFOLIO_DATA.identity.resumeUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="group inline-flex items-center gap-2 font-display text-base font-medium text-[#F4F4F5] transition-colors hover:text-[#38BDF8]"
            aria-label="View Full Résumé (opens in a new tab)"
          >
            <span>View Full Résumé</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
