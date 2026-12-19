"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SocialIcon } from "@/components/ui/SocialIcons";

function KualaLumpurClock() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: PORTFOLIO_DATA.identity.timezone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });

    const update = () => setTime(formatter.format(new Date()));
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2.5 font-mono text-xs text-[#A1A1AA]">
      <span
        className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]"
        aria-hidden="true"
      />
      <span>Kuala Lumpur, MYT</span>
      <span className="text-[#F4F4F5] tabular-nums">
        {time || "--:--:--"}
      </span>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#0A0A0C]/90 px-6 pt-20 pb-12 backdrop-blur-md sm:px-10 lg:px-16">
      <div className="mx-auto w-full max-w-6xl">
        {/* Top Row: Display Signature & Primary Action */}
        <div className="flex flex-col items-start justify-between gap-8 pb-16 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[#71717A] uppercase">
              junshengdev.com
            </p>
            <p className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] text-[#F4F4F5] sm:text-5xl">
              {PORTFOLIO_DATA.identity.name}
            </p>
          </div>

          <MagneticButton
            href={PORTFOLIO_DATA.identity.resumeUrl}
            target="_blank"
            rel="noreferrer noopener"
            ariaLabel="View Full Résumé (opens in a new tab)"
            className="group inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-[#F4F4F5] transition-all hover:border-[#38BDF8]/50 hover:bg-[#38BDF8]/10 hover:text-[#38BDF8]"
          >
            <span>View Full Résumé</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </MagneticButton>
        </div>

        {/* Bottom Metadata Bar */}
        <div className="flex flex-col gap-6 border-t border-white/[0.08] pt-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-5">
            <div className="flex items-center gap-2.5">
              {PORTFOLIO_DATA.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={social.label}
                  title={social.name}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.02] text-[#A1A1AA] transition-all hover:border-[#38BDF8]/40 hover:text-[#F4F4F5]"
                >
                  <SocialIcon name={social.name} className="h-4 w-4" />
                </a>
              ))}
            </div>
            <span
              className="hidden h-4 w-px bg-white/[0.1] sm:inline-block"
              aria-hidden="true"
            />
            <KualaLumpurClock />
          </div>

          <p className="text-xs leading-relaxed text-[#71717A]">
            {PORTFOLIO_DATA.footer.attribution}
          </p>
        </div>
      </div>
    </footer>
  );
}
