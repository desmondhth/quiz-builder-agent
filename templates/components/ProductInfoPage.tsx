"use client";

import React, { useEffect, useState } from "react";
import { OnboardingPageProps } from "@/types/onboarding";
import { cn } from "@/lib/utils";
import { fontInstrumentSans } from "@/fonts";
import { ArrowLeft } from "lucide-react";
import { ContinueOverlay } from "@/app/quiz/components/ContinueButton";

const features = [
  {
    icon: "\u2694\uFE0F",
    title: "Daily missions",
    desc: "Morning. Afternoon. Evening. 30 min/day.",
  },
  {
    icon: "\uD83D\uDCC8",
    title: "Progressive overload",
    desc: "Scales from Day 1 to Day 66. Never plateau.",
  },
  {
    icon: "\uD83D\uDD25",
    title: "Streak tracking",
    desc: "Miss a day, you feel it. Show up, you grow.",
  },
  {
    icon: "\u26A1",
    title: "XP & Attributes",
    desc: "Strength. Discipline. Endurance. Focus. Level up daily.",
  },
];

export const ProtocolInfoPage: React.FC<OnboardingPageProps> = ({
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
          "transition-opacity duration-500 flex flex-col h-full w-full gap-6",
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

        {/* Section label */}
        <div className="px-6">
          <div
            className={cn(
              fontInstrumentSans.className,
              "text-[14px] uppercase tracking-widest"
            )}
            style={{ color: "#A8A29E" }}
          >
            Your 66-day mission:
          </div>
        </div>

        {/* Feature list */}
        <div className="px-6 flex flex-col gap-4">
          {features.map((f, i) => (
            <div key={i} className="flex items-start gap-4">
              <span className="text-2xl flex-shrink-0 mt-0.5">{f.icon}</span>
              <div>
                <div
                  className="text-[16px] font-bold"
                  style={{ color: "#F5F0EB" }}
                >
                  {f.title}
                </div>
                <div
                  className={cn(
                    fontInstrumentSans.className,
                    "text-[13px] leading-relaxed mt-0.5"
                  )}
                  style={{ color: "#A8A29E" }}
                >
                  {f.desc}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex-grow" />
      </div>

      <ContinueOverlay onClick={next} dark>
        {"LET'S ASSESS YOU"}
      </ContinueOverlay>
    </div>
  );
};

export default ProtocolInfoPage;
