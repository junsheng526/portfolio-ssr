"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { SmoothScrollProvider } from "@/components/ui/SmoothScrollProvider";
import { Preloader } from "@/components/ui/Preloader";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { NavigationRail } from "@/components/ui/NavigationRail";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Timeline } from "@/components/sections/Timeline";
import { SkillsBento } from "@/components/sections/SkillsBento";
import { Footer } from "@/components/sections/Footer";

const HeroScene = dynamic(
  () => import("@/components/canvas/HeroScene").then((mod) => mod.HeroScene),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[#0A0A0C]"
      />
    ),
  }
);

export function PortfolioExperience() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const activeSkill = hoveredSkill ?? selectedSkill;

  return (
    <SmoothScrollProvider>
      <Preloader />
      <CustomCursor />
      <HeroScene />
      <NavigationRail />

      <main className="relative z-10">
        <Hero />
        <About />
        <Timeline
          activeSkill={activeSkill}
          onSelectSkill={setSelectedSkill}
        />
        <SkillsBento
          activeSkill={activeSkill}
          selectedSkill={selectedSkill}
          onHoverSkill={setHoveredSkill}
          onSelectSkill={setSelectedSkill}
        />
      </main>

      <Footer />
    </SmoothScrollProvider>
  );
}
