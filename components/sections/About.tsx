"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function About() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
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
              Profile
            </p>
            <h2
              id="about-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-[#F4F4F5] sm:text-4xl"
            >
              About
            </h2>
          </div>
          <p className="font-mono text-xs text-[#71717A]">
            Fintech · Banking · Enterprise Systems
          </p>
        </motion.div>

        {/* Two-Column Editorial Layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Bio Copy */}
          <div className="space-y-6 lg:col-span-7">
            {PORTFOLIO_DATA.bio.map((paragraph, index) => (
              <motion.p
                key={paragraph.id}
                initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
                whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.07,
                  ease: EASE_OUT,
                }}
                className={`max-w-[65ch] text-base leading-[1.75] sm:text-[17px] ${
                  index === 0 ? "text-[#F4F4F5]" : "text-[#A1A1AA]"
                }`}
              >
                {paragraph.segments.map((segment, segIdx) =>
                  "href" in segment && segment.href ? (
                    <a
                      key={segIdx}
                      href={segment.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group inline-flex items-baseline gap-0.5 font-medium text-[#F4F4F5] underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#38BDF8] hover:decoration-[#38BDF8]"
                    >
                      <span>{segment.text}</span>
                      <ArrowUpRight
                        className="inline h-3.5 w-3.5 translate-y-0.5 text-[#71717A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#38BDF8]"
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    <span key={segIdx}>{segment.text}</span>
                  )
                )}
              </motion.p>
            ))}
          </div>

          {/* Architectural Spec Card */}
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 24 }}
            whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.12, ease: EASE_OUT }}
            className="lg:col-span-5"
          >
            <div className="lg:sticky lg:top-28">
              <SpotlightCard className="p-6 sm:p-7">
                {/* Portrait & Header */}
                <div className="flex items-center gap-4 border-b border-white/[0.08] pb-5">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-white/[0.12] bg-[#111115]">
                    <Image
                      src={PORTFOLIO_DATA.identity.portraitUrl}
                      alt="Jun Sheng portrait"
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-display text-base font-semibold tracking-tight text-[#F4F4F5]">
                      {PORTFOLIO_DATA.identity.name}
                    </p>
                    <p className="font-mono text-xs text-[#A1A1AA]">
                      {PORTFOLIO_DATA.identity.subtitle}
                    </p>
                  </div>
                </div>

                {/* Architectural Spec Rows */}
                <dl className="mt-5 divide-y divide-white/[0.06]">
                  {PORTFOLIO_DATA.specCard.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex flex-col gap-1 py-3.5 first:pt-0 last:pb-0"
                    >
                      <dt className="font-mono text-[11px] tracking-[0.14em] text-[#71717A] uppercase">
                        {spec.label}
                      </dt>
                      <dd className="text-sm font-medium text-[#F4F4F5]">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </SpotlightCard>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
