"use client";

import React, { useEffect, useState } from "react";
import { OnboardingPageProps } from "@/types/onboarding";
import { cn } from "@/lib/utils";
import { fontInstrumentSans } from "@/fonts";
import { ArrowLeft } from "lucide-react";
import { ContinueOverlay } from "@/app/quiz/components/ContinueButton";
import Image from "next/image";

export const TStoryPage: React.FC<OnboardingPageProps> = ({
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
          "transition-opacity duration-500 flex flex-col h-full w-full gap-5",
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

        {/* Toji character image */}
        <div className="px-6 flex justify-center">
          <Image
            src="/images/toji/toji-select.png"
            alt="Toji Fushiguro"
            width={200}
            height={280}
            className="h-[200px] w-auto object-contain"
            priority
          />
        </div>

        {/* Narrative text */}
        <div className="px-6 text-left">
          <p
            className="text-[16px] leading-relaxed"
            style={{ color: "#F5F0EB" }}
          >
            Toji Fushiguro was born with zero cursed energy.
          </p>

          <p
            className="text-[16px] leading-relaxed mt-4"
            style={{ color: "#F5F0EB" }}
          >
            In a world of sorcerers, that&apos;s a death sentence.
          </p>

          <p
            className="text-[16px] leading-relaxed mt-4"
            style={{ color: "#F5F0EB" }}
          >
            He didn&apos;t accept it. He trained his body until he could{" "}
            <span style={{ color: "#4ADE80", fontWeight: 700 }}>
              defeat the strongest sorcerer alive
            </span>{" "}
            with his bare hands.
          </p>
        </div>

        <div className="flex-grow" />
      </div>

      <ContinueOverlay onClick={next} dark>
        {"THAT'S THE PROTOCOL"}
      </ContinueOverlay>
    </div>
  );
};

export default TStoryPage;
