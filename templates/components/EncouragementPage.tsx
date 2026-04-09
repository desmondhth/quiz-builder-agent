"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { OnboardingPageProps } from "@/types/onboarding";
import { ContinueOverlay } from "@/app/quiz/components/ContinueButton";
import { cn } from "@/lib/utils";

function getHeading(lifeDescription: string): string {
  const val = (lifeDescription || "").toLowerCase();
  if (val.includes("train hard") || val.includes("battle-ready"))
    return "You\u2019re already dangerous.";
  if (val.includes("inconsistent") || val.includes("starting and stopping"))
    return "Inconsistency ends here.";
  if (val.includes("scratch") || val.includes("rock bottom"))
    return "Perfect starting point.";
  if (val.includes("let myself go") || val.includes("lost the physical edge") || val.includes("weak"))
    return "The comeback starts now.";
  return "Perfect.";
}

export const EncouragementPage: React.FC<OnboardingPageProps> = ({
  next,
  prev,
  answers,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => setIsVisible(true), []);

  const heading = getHeading(answers.genericLifeDescription || "");

  return (
    <div className="flex flex-col items-center justify-start min-h-screen w-full bg-[#0C0A09] overflow-hidden pt-4 pb-20 relative">
      <div
        className={cn(
          "transition-opacity duration-500 flex flex-col h-full w-full items-center",
          isVisible ? "opacity-100" : "opacity-0"
        )}
      >
        {/* Character image */}
        <div className="mt-12 mb-8 flex justify-center">
          <Image
            src="/images/toji/toji-select.png"
            alt="Toji"
            width={220}
            height={220}
            className="object-contain"
            style={{ width: 220, height: "auto" }}
            priority
          />
        </div>

        {/* Text block */}
        <div className="px-6 text-center flex flex-col gap-3">
          <h1
            className="text-[32px] font-bold"
            style={{ color: "#F5F0EB" }}
          >
            {heading}
          </h1>

          <div className="flex flex-col gap-0.5">
            <p className="text-[16px] leading-relaxed" style={{ color: "#A8A29E" }}>
              Toji started with nothing but his body
            </p>
            <p className="text-[16px] leading-relaxed" style={{ color: "#A8A29E" }}>
              and refused to lose.
            </p>
          </div>

          <p
            className="text-[18px] font-bold mt-2"
            style={{ color: "#F5F0EB" }}
          >
            That&apos;s all you need.
          </p>
        </div>

        <div className="flex-grow" />
      </div>

      <ContinueOverlay onClick={next} dark>
        CONTINUE
      </ContinueOverlay>
    </div>
  );
};

export default EncouragementPage;
