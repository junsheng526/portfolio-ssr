"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

interface PreloaderProps {
  onComplete?: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const prefersReduced = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (prefersReduced) {
      setDone(true);
      onComplete?.();
      return;
    }

    const duration = 680; // Under 1s sleek loader
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Ease-out cubic for snappy architectural finish
      const eased = 1 - Math.pow(1 - t, 3);
      const nextValue = Math.round(eased * 100);
      setProgress(nextValue);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setDone(true);
          onComplete?.();
        }, 120);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReduced, onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          }}
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0A0A0C] px-6 py-8 sm:px-12"
        >
          <div className="flex items-center justify-between font-mono text-xs tracking-[0.18em] text-[#71717A] uppercase">
            <span>JUNSHENGDEV.COM</span>
            <span>KUALA LUMPUR, MY</span>
          </div>

          <div className="mx-auto w-full max-w-md">
            <div className="mb-3 flex items-baseline justify-between">
              <span className="font-mono text-xs tracking-[0.16em] text-[#A1A1AA] uppercase">
                Initializing Scene
              </span>
              <span className="font-mono text-3xl font-medium tracking-tight text-[#F4F4F5] tabular-nums sm:text-4xl">
                {String(progress).padStart(2, "0")}
              </span>
            </div>
            <div className="h-px w-full overflow-hidden bg-white/[0.08]">
              <div
                className="h-full bg-[#38BDF8] transition-[width] duration-75 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[11px] text-[#71717A]">
            <span>FRONTEND ARCHITECTURE</span>
            <span className="tabular-nums">v2.0</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
