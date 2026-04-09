"use client";

import React, { useEffect, useState } from "react";
import { OnboardingPageProps } from "@/types/onboarding";
import { ContinueOverlay } from "@/app/quiz/components/ContinueButton";
import { cn } from "@/lib/utils";

export const SciencePage: React.FC<OnboardingPageProps> = ({ next, prev }) => {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => setIsVisible(true), []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full bg-[#0C0A09] overflow-hidden pt-4 pb-20 relative">
      <div
        className={cn(
          "transition-opacity duration-500 flex flex-col items-center justify-center flex-1 w-full px-6 text-center gap-6",
          isVisible ? "opacity-100" : "opacity-0"
        )}
      >
        {/* Big number */}
        <div className="flex flex-col items-center">
          <span
            className="font-bold leading-none"
            style={{
              fontSize: 80,
              color: "#F5F0EB",
              letterSpacing: "-4px",
            }}
          >
            66
          </span>
          <span
            className="leading-tight"
            style={{
              fontSize: 24,
              fontWeight: 500,
              color: "#F5F0EB",
            }}
          >
            days
          </span>
        </div>

        {/* Body copy */}
        <div className="flex flex-col gap-4 mt-2">
          <div>
            <p className="text-[16px] leading-relaxed" style={{ color: "#A8A29E" }}>
              That&apos;s how long it takes for a new behavior
            </p>
            <p className="text-[16px] leading-relaxed" style={{ color: "#A8A29E" }}>
              to become automatic, according to
            </p>
            <p className="text-[16px] leading-relaxed" style={{ color: "#A8A29E" }}>
              researchers at University College London.
            </p>
          </div>

          <p className="text-[16px] leading-relaxed">
            <span className="font-bold" style={{ color: "#F5F0EB" }}>
              Not 21. Not 30.{" "}
            </span>
            <span className="font-bold" style={{ color: "#4ADE80" }}>
              66.
            </span>
          </p>
        </div>
      </div>

      <ContinueOverlay onClick={next} dark>
        CONTINUE
      </ContinueOverlay>
    </div>
  );
};

export default SciencePage;
