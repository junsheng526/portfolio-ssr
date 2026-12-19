"use client";

import { useRef, useState, type ReactNode } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  highlighted?: boolean;
  dimmed?: boolean;
}

export function SpotlightCard({
  children,
  className = "",
  highlighted = false,
  dimmed = false,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`group relative overflow-hidden rounded-xl border transition-all duration-300 ${
        highlighted
          ? "border-[#38BDF8]/45 bg-white/[0.05]"
          : "border-white/[0.08] bg-white/[0.03] hover:border-white/[0.14]"
      } ${dimmed ? "opacity-45" : "opacity-100"} ${className}`}
    >
      {/* Mouse-following spotlight border & sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-xl transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(420px circle at ${position.x}px ${position.y}px, rgba(56, 189, 248, 0.14), transparent 55%)`,
        }}
      />
      {/* Highlighted pulse edge when linked from Skills Bento */}
      {highlighted && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/70 to-transparent"
        />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
