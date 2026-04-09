"use client";

import React, { useEffect, useState, useCallback } from "react";
import { OnboardingPageProps, OnboardingState } from "@/types/onboarding";
import { cn } from "@/lib/utils";
import { fontInstrumentSans } from "@/fonts";
import Image from "next/image";

export const SplashPage: React.FC<OnboardingPageProps> = ({
  next,
  saveAnswer,
  answers,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [selected, setSelected] = useState<string>(
    answers.genericGender ?? ""
  );

  useEffect(() => setIsVisible(true), []);

  const handleSelect = useCallback(
    (gender: string) => {
      setSelected(gender);
      saveAnswer(
        "genericGender" as keyof OnboardingState,
        gender as OnboardingState["genericGender"]
      );
    },
    [saveAnswer]
  );

  const handleContinue = useCallback(() => {
    if (!selected) return;
    next();
  }, [selected, next]);

  return (
    <div className="relative flex flex-col min-h-screen w-full overflow-hidden bg-[#0C0A09]">
      {/* Full-bleed background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/toji/toji-select.png"
          alt="Toji Fushiguro"
          fill
          className="object-cover"
          priority
        />
        {/* Gradient overlay: transparent top → black bottom */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, transparent 30%, rgba(12,10,9,0.6) 55%, #0C0A09 80%)",
          }}
        />
      </div>

      {/* Content over gradient */}
      <div
        className={cn(
          "relative z-10 flex flex-col flex-1 items-center justify-end pb-10 px-6 transition-opacity duration-700",
          isVisible ? "opacity-100" : "opacity-0"
        )}
      >
        {/* Title block */}
        <div className="text-center mb-8">
          <div
            className={cn(
              fontInstrumentSans.className,
              "text-[12px] tracking-[4px] mb-3"
            )}
            style={{ color: "#A8A29E" }}
          >
            ─── 66 DAYS ───
          </div>
          <h1
            className="text-[40px] leading-[1.05] font-bold"
            style={{ color: "#F5F0EB" }}
          >
            BECOME TOJI
          </h1>
          <h1
            className="text-[40px] leading-[1.05] font-bold"
            style={{ color: "#F5F0EB" }}
          >
            CHALLENGE
          </h1>
        </div>

        {/* Gender toggle — inline radio buttons */}
        <div className="flex items-center gap-4 mb-6">
          {(["Male", "Female"] as const).map((gender) => {
            const isActive = selected === gender;
            return (
              <button
                key={gender}
                type="button"
                onClick={() => handleSelect(gender)}
                className={cn(
                  fontInstrumentSans.className,
                  "flex items-center gap-2 text-[15px] font-medium transition-colors"
                )}
                style={{ color: isActive ? "#F5F0EB" : "#A8A29E" }}
              >
                <span
                  className="inline-block rounded-full"
                  style={{
                    width: 14,
                    height: 14,
                    border: `2px solid ${isActive ? "#F5F0EB" : "#A8A29E"}`,
                    backgroundColor: isActive ? "#F5F0EB" : "transparent",
                  }}
                />
                {gender}
              </button>
            );
          })}
        </div>

        {/* CTA button */}
        <button
          type="button"
          onClick={handleContinue}
          disabled={!selected}
          className={cn(
            fontInstrumentSans.className,
            "w-full h-14 rounded-full font-bold text-base uppercase tracking-wide transition-colors"
          )}
          style={{
            backgroundColor: selected ? "#F5F0EB" : "#44403C",
            color: selected ? "#0C0A09" : "#78716C",
            borderRadius: "9999px",
          }}
        >
          TAP TO JOIN
        </button>

        {/* Terms text */}
        <p
          className={cn(
            fontInstrumentSans.className,
            "text-[10px] text-center mt-3 leading-snug"
          )}
          style={{ color: "#A8A29E" }}
        >
          By continuing you agree to our{" "}
          <a
            href="https://design-and-build.notion.site/Rise-Terms-of-Use-Privacy-Policy-6bb731cfc0f8473e966b7209f9f44b6c"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Terms&nbsp;of&nbsp;Service
          </a>{" "}
          &{" "}
          <a
            href="https://design-and-build.notion.site/Rise-Terms-of-Use-Privacy-Policy-6bb731cfc0f8473e966b7209f9f44b6c"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Privacy&nbsp;Policy
          </a>
        </p>
      </div>
    </div>
  );
};

export default SplashPage;
