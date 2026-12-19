"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Layers, Smartphone, Wrench, Server } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { useSmoothScroll } from "@/components/ui/SmoothScrollProvider";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const MODULE_ICONS: Record<string, typeof Layers> = {
  "frontend-mfe": Layers,
  "mobile-cross-platform": Smartphone,
  "testing-tooling": Wrench,
  "backend-apis": Server,
};

interface SkillsBentoProps {
  activeSkill: string | null;
  selectedSkill: string | null;
  onHoverSkill: (skill: string | null) => void;
  onSelectSkill: (skill: string | null) => void;
}

export function SkillsBento({
  activeSkill,
  selectedSkill,
  onHoverSkill,
  onSelectSkill,
}: SkillsBentoProps) {
  const prefersReduced = useReducedMotion();
  const { scrollTo } = useSmoothScroll();

  const getRoleCount = (skill: string) =>
    PORTFOLIO_DATA.timeline.filter((entry) => entry.tags.includes(skill)).length;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative z-10 px-6 py-28 sm:px-10 sm:py-36 lg:px-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
          whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: EASE_OUT }}
          className="mb-14 flex flex-col gap-3 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[#38BDF8] uppercase">
              Architecture Snapshot
            </p>
            <h2
              id="skills-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-[#F4F4F5] sm:text-4xl"
            >
              Technical Stack
            </h2>
          </div>
          <p className="font-mono text-xs text-[#71717A]">
            Hover or click any skill to highlight matching timeline roles
          </p>
        </motion.div>

        {/* Asymmetric 4-Card Bento Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {PORTFOLIO_DATA.skillModules.map((mod, idx) => {
            const Icon = MODULE_ICONS[mod.id] ?? Layers;
            const colSpan =
              mod.span === "wide" ? "md:col-span-7" : "md:col-span-5";
            const hasActiveSkill = Boolean(
              activeSkill && mod.skills.includes(activeSkill)
            );

            return (
              <motion.div
                key={mod.id}
                initial={prefersReduced ? undefined : { opacity: 0, y: 22 }}
                whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.07,
                  ease: EASE_OUT,
                }}
                className={colSpan}
              >
                <SpotlightCard
                  highlighted={hasActiveSkill}
                  className="flex h-full flex-col justify-between p-6 sm:p-7"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-lg font-semibold tracking-tight text-[#F4F4F5] sm:text-xl">
                          {mod.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                          {mod.subtitle}
                        </p>
                      </div>
                      <span
                        aria-hidden="true"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-[#38BDF8]"
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {mod.skills.map((skill) => {
                        const isActive = activeSkill === skill;
                        const isLocked = selectedSkill === skill;
                        const count = getRoleCount(skill);

                        return (
                          <button
                            key={skill}
                            type="button"
                            data-cursor="pill"
                            onMouseEnter={() => onHoverSkill(skill)}
                            onMouseLeave={() => onHoverSkill(null)}
                            onClick={() => {
                              const next = isLocked ? null : skill;
                              onHoverSkill(null);
                              onSelectSkill(next);
                              if (next) {
                                scrollTo("#timeline");
                              }
                            }}
                            aria-pressed={isLocked}
                            className={`group/skill inline-flex items-center gap-2 rounded-md border px-3 py-1.5 font-mono text-xs transition-all duration-200 ${
                              isActive
                                ? "border-[#38BDF8]/60 bg-[#38BDF8]/15 text-[#38BDF8]"
                                : "border-white/[0.08] bg-white/[0.02] text-[#F4F4F5] hover:border-[#38BDF8]/40 hover:bg-[#38BDF8]/[0.08] hover:text-[#38BDF8]"
                            }`}
                          >
                            <span>{skill}</span>
                            {count > 0 && (
                              <span
                                className={`text-[10px] tabular-nums transition-colors ${
                                  isActive
                                    ? "text-[#38BDF8]"
                                    : "text-[#71717A] group-hover/skill:text-[#38BDF8]/80"
                                }`}
                              >
                                {count}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
