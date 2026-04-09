"use client";

import React, { useEffect, useState } from "react";
import { OnboardingPageProps } from "@/types/onboarding";
import { cn } from "@/lib/utils";
import { fontInstrumentSans } from "@/fonts";
import { ArrowLeft } from "lucide-react";
import { ContinueOverlay } from "@/app/quiz/components/ContinueButton";

const StarIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="#FBBF24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

export const SocialProofPage: React.FC<OnboardingPageProps> = ({
  next,
  prev,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => setIsVisible(true), []);

  return (
    <div
      className="flex flex-col items-center justify-start min-h-screen w-full overflow-hidden pt-4 pb-20 relative"
      style={{ backgroundColor: "#0C0A09" }}
    >
      <div
        className={cn(
          "transition-opacity duration-500 flex flex-col h-full w-full",
          isVisible ? "opacity-100" : "opacity-0"
        )}
      >
        {/* Back arrow */}
        <div className="relative w-full flex items-center pt-3 pb-1">
          <button
            className="absolute left-4 top-3"
            onClick={prev}
            aria-label="Back"
            type="button"
            style={{ color: "#F5F0EB" }}
          >
            <ArrowLeft size={22} />
          </button>
        </div>

        {/* Centered content */}
        <div className="flex flex-col items-center justify-center flex-1 px-6 text-center">
          <div
            className="text-[48px] font-bold"
            style={{ color: "#F5F0EB", letterSpacing: "-2px" }}
          >
            247,312
          </div>
          <div
            className="text-[24px] font-bold"
            style={{ color: "#F5F0EB" }}
          >
            warriors
          </div>

          <div className="h-6" />

          <div
            className={cn(fontInstrumentSans.className, "text-[14px]")}
            style={{ color: "#A8A29E" }}
          >
            have joined the protocol
          </div>

          <div className="h-6" />

          {/* Star rating row */}
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <StarIcon key={i} />
            ))}
            <span
              className={cn(
                fontInstrumentSans.className,
                "text-[14px] font-semibold ml-1.5"
              )}
              style={{ color: "#F5F0EB" }}
            >
              4.8
            </span>
          </div>

          <div
            className={cn(
              fontInstrumentSans.className,
              "text-[12px] mt-1.5"
            )}
            style={{ color: "#A8A29E" }}
          >
            App Store &middot; 1M+ downloads
          </div>

          <div className="h-6" />
        </div>
      </div>

      <ContinueOverlay onClick={next} dark>
        CONTINUE
      </ContinueOverlay>
    </div>
  );
};

export default SocialProofPage;
