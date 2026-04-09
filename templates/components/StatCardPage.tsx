"use client";

import React, { useEffect, useState, useMemo } from "react";
import { OnboardingPageProps, OnboardingState } from "@/types/onboarding";
import TProgressBar from "../components/TProgressBar";
import { ContinueOverlay } from "@/app/quiz/components/ContinueButton";
import { cn } from "@/lib/utils";

// ---------------------------------------------------------------------------
// Stat computation helpers
// ---------------------------------------------------------------------------

function computeSTR(answers: OnboardingState): number {
  const goal = (answers.genericLongTermGoal || "").toLowerCase();
  if (goal.includes("physique") || goal.includes("strong"))
    return 55;
  if (goal.includes("disciplined"))
    return 40;
  if (goal.includes("peak human"))
    return 50;
  if (goal.includes("mental") || goal.includes("mind"))
    return 30;
  if (goal.includes("family") || goal.includes("rely on"))
    return 40;
  return 35;
}

function computeEND(answers: OnboardingState): number {
  const baseline = (answers.genericPhysicalBaseline || "").toLowerCase();
  let val = 20;
  if (baseline.includes("work out 3+")) val += 12;
  if (baseline.includes("cardio")) val += 12;
  if (baseline.includes("water")) val += 12;
  if (baseline.includes("sleep 7+")) val += 12;
  return Math.min(val, 80);
}

function computePWR(answers: OnboardingState): number {
  const training = (answers.genericTrainingExperience || "").toLowerCase();
  if (training.includes("gym")) return 60;
  if (training.includes("combat") || training.includes("martial"))
    return 60;
  if (training.includes("calisthenics")) return 50;
  if (training.includes("bodyweight") || training.includes("home"))
    return 40;
  return 20;
}

function computeMIND(answers: OnboardingState): number {
  const barrier = (answers.genericGreatestBarrier || "").toLowerCase();
  const drive = (answers.genericLifeResetReason || "").toLowerCase();

  let val = barrier.includes("mental weakness") || barrier.includes("give up")
    ? 15
    : 35;

  if (drive.includes("prove everyone wrong") || drive.includes("escape mediocrity"))
    val += 15;

  return Math.min(val, 80);
}

function computeDISC(answers: OnboardingState): number {
  const desc = (answers.genericLifeDescription || "").toLowerCase();
  if (desc.includes("battle-ready") || desc.includes("train hard"))
    return 55;
  if (desc.includes("inconsistent") || desc.includes("starting and stopping") || desc.includes("capable"))
    return 35;
  if (desc.includes("rock bottom") || desc.includes("scratch"))
    return 20;
  if (desc.includes("weak") || desc.includes("lost"))
    return 15;
  return 30;
}

function getOverallLabel(avg: number): { label: string; color: string } {
  if (avg < 40) return { label: "UNTRAINED", color: "#EF4444" };
  if (avg <= 60) return { label: "NOVICE", color: "#EAB308" };
  return { label: "TRAINED", color: "#4ADE80" };
}

// ---------------------------------------------------------------------------
// Animated stat bar
// ---------------------------------------------------------------------------

const StatBar: React.FC<{
  abbr: string;
  label: string;
  value: number;
  animated: number;
}> = ({ abbr, label, value, animated }) => (
  <div className="flex items-center gap-3 w-full">
    <div
      className="text-[14px] font-bold w-12 flex-shrink-0"
      style={{ color: "#F5F0EB" }}
      title={label}
    >
      {abbr}
    </div>
    <div className="flex-1 relative h-3 rounded-full overflow-hidden" style={{ backgroundColor: "#44403C" }}>
      <div
        className="absolute left-0 top-0 h-full rounded-full"
        style={{
          width: `${animated}%`,
          backgroundColor: "#4ADE80",
          transition: "width 1.5s ease-out",
        }}
      />
    </div>
    <div
      className="text-[14px] font-semibold w-10 text-right tabular-nums"
      style={{ color: "#F5F0EB" }}
    >
      {value}%
    </div>
  </div>
);

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export const CombatProfilePage: React.FC<OnboardingPageProps> = ({
  next,
  prev,
  answers,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [animatedPct, setAnimatedPct] = useState(0);

  useEffect(() => setIsVisible(true), []);

  const stats = useMemo(
    () => ({
      STR: computeSTR(answers),
      END: computeEND(answers),
      PWR: computePWR(answers),
      MIND: computeMIND(answers),
      DISC: computeDISC(answers),
    }),
    [answers]
  );

  const average = Math.round(
    (stats.STR + stats.END + stats.PWR + stats.MIND + stats.DISC) / 5
  );

  const overall = getOverallLabel(average);

  // Trigger bar animation after mount
  useEffect(() => {
    const timer = setTimeout(() => setAnimatedPct(1), 100);
    return () => clearTimeout(timer);
  }, []);

  const statEntries: { abbr: string; full: string; value: number }[] = [
    { abbr: "STR", full: "Strength", value: stats.STR },
    { abbr: "END", full: "Endurance", value: stats.END },
    { abbr: "PWR", full: "Power", value: stats.PWR },
    { abbr: "MIND", full: "Mental", value: stats.MIND },
    { abbr: "DISC", full: "Discipline", value: stats.DISC },
  ];

  return (
    <div className="flex flex-col items-center justify-start min-h-screen w-full bg-[#0C0A09] text-center overflow-hidden pt-4 pb-20 relative">
      <div
        className={cn(
          "transition-opacity duration-500 flex flex-col h-full w-full gap-6",
          isVisible ? "opacity-100" : "opacity-0"
        )}
      >
        <div>
          <TProgressBar prev={prev} section={2} progress={0} label="REVEAL" />
        </div>

        {/* Section title */}
        <div className="px-6">
          <p
            className="text-[11px] uppercase font-semibold"
            style={{
              color: "#4ADE80",
              letterSpacing: "3px",
            }}
          >
            YOUR COMBAT PROFILE
          </p>
        </div>

        {/* Stat card */}
        <div className="px-6 w-full">
          <div
            className="rounded-2xl border p-6 flex flex-col gap-4"
            style={{
              backgroundColor: "#1C1917",
              borderColor: "#44403C",
            }}
          >
            {statEntries.map((s) => (
              <StatBar
                key={s.abbr}
                abbr={s.abbr}
                label={s.full}
                value={s.value}
                animated={animatedPct === 1 ? s.value : 0}
              />
            ))}

            {/* Divider */}
            <div className="w-full h-px" style={{ backgroundColor: "#44403C" }} />

            {/* Overall */}
            <div className="flex items-center justify-between">
              <span
                className="text-[14px] font-bold"
                style={{ color: "#F5F0EB" }}
              >
                OVERALL:
              </span>
              <span
                className="text-[13px] font-bold px-3 py-1 rounded-full"
                style={{
                  color: "#0C0A09",
                  backgroundColor: overall.color,
                }}
              >
                {overall.label}
              </span>
            </div>
          </div>
        </div>

        {/* After 66 days projection */}
        <div className="px-6 flex flex-col items-center gap-2">
          <p className="text-[14px]" style={{ color: "#A8A29E" }}>
            After 66 days:
          </p>
          <span
            className="text-[13px] font-bold px-3 py-1 rounded-full"
            style={{
              color: "#0C0A09",
              backgroundColor: "#4ADE80",
            }}
          >
            DANGEROUS
          </span>
        </div>

        <div className="flex-grow" />
      </div>

      <ContinueOverlay onClick={next} dark>
        BUILD MY PROTOCOL
      </ContinueOverlay>
    </div>
  );
};

export default CombatProfilePage;
