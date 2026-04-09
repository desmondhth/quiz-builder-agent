"use client";

import React, { useEffect, useState, useRef } from "react";
import { OnboardingPageProps } from "@/types/onboarding";
import { cn } from "@/lib/utils";

const DURATION_MS = 4000;

export const FinalLoadingPage: React.FC<OnboardingPageProps> = ({
  next,
  prefetch,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const hasAdvanced = useRef(false);

  useEffect(() => setIsVisible(true), []);

  // Animate progress from 0 to 100 over DURATION_MS, then auto-advance
  useEffect(() => {
    if (prefetch) return;

    const start = performance.now();
    let raf: number;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, (elapsed / DURATION_MS) * 100);
      setProgress(pct);

      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else if (!hasAdvanced.current) {
        hasAdvanced.current = true;
        next();
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [next, prefetch]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full bg-[#0C0A09] overflow-hidden relative">
      <div
        className={cn(
          "transition-opacity duration-500 flex flex-col items-center gap-8 px-6",
          isVisible ? "opacity-100" : "opacity-0"
        )}
      >
        {/* Animated spinning circle */}
        <svg
          width="56"
          height="56"
          viewBox="0 0 56 56"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="animate-spin"
          style={{ animationDuration: "1.5s" }}
        >
          <circle
            cx="28"
            cy="28"
            r="24"
            stroke="#44403C"
            strokeWidth="4"
            fill="none"
          />
          <path
            d="M28 4 A24 24 0 0 1 52 28"
            stroke="#4ADE80"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
        </svg>

        {/* Label */}
        <p className="text-[16px]" style={{ color: "#A8A29E" }}>
          Finalizing your Toji Protocol...
        </p>

        {/* Progress bar */}
        <div className="w-full max-w-[280px]">
          <div
            className="w-full h-2 rounded-full overflow-hidden"
            style={{ backgroundColor: "#44403C" }}
          >
            <div
              className="h-full rounded-full"
              style={{
                width: `${progress}%`,
                backgroundColor: "#4ADE80",
                transition: "width 50ms linear",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinalLoadingPage;
