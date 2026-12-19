"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoverState, setHoverState] = useState<"default" | "interactive" | "pill">("default");
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || prefersReduced) return;

    setEnabled(true);

    const onMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactiveEl = target.closest(
        'a, button, [role="button"], [data-cursor="interactive"]'
      );
      const pillEl = target.closest('[data-cursor="pill"]');

      if (pillEl) {
        setHoverState("pill");
      } else if (interactiveEl) {
        setHoverState("interactive");
      } else {
        setHoverState("default");
      }
    };

    const onMouseLeave = () => setVisible(false);
    const onMouseEnter = () => setVisible(true);
    const onMouseDown = () => setPressed(true);
    const onMouseUp = () => setPressed(false);

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, [mouseX, mouseY, visible]);

  if (!enabled) return null;

  const ringSize =
    hoverState === "interactive" ? 44 : hoverState === "pill" ? 36 : 26;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] hidden overflow-hidden lg:block"
    >
      {/* Damped outer ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.85 : 1,
          borderColor:
            hoverState !== "default"
              ? "rgba(56, 189, 248, 0.7)"
              : "rgba(244, 244, 245, 0.25)",
          backgroundColor:
            hoverState === "interactive"
              ? "rgba(56, 189, 248, 0.08)"
              : "rgba(56, 189, 248, 0)",
        }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 rounded-full border"
      />
      {/* Crisp center dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: hoverState !== "default" ? 0.5 : pressed ? 1.4 : 1,
          backgroundColor:
            hoverState !== "default" ? "#38BDF8" : "#F4F4F5",
        }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full"
      />
    </div>
  );
}
