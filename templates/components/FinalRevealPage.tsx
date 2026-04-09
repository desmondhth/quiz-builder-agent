"use client";

import React, { useEffect, useState, useMemo } from "react";
import { OnboardingPageProps, OnboardingState } from "@/types/onboarding";
import TProgressBar from "../components/TProgressBar";
import { ContinueOverlay } from "@/app/quiz/components/ContinueButton";
import { cn } from "@/lib/utils";

// ---------------------------------------------------------------------------
// Stat computation helpers (same logic as CombatProfilePage)
// ---------------------------------------------------------------------------

function computeSTR(answers: OnboardingState): number {
  const goal = (answers.genericLongTermGoal || "").toLowerCase();
  if (goal.includes("physique") || goal.includes("strong")) return 55;
  if (goal.includes("disciplined")) return 40;
  if (goal.includes("peak human")) return 50;
  if (goal.includes("mental") || goal.includes("mind")) return 30;
  if (goal.includes("family") || goal.includes("rely on")) return 40;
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
  if (training.includes("combat") || training.includes("martial")) return 60;
  if (training.includes("calisthenics")) return 50;
  if (training.includes("bodyweight") || training.includes("home")) return 40;
  return 20;
}

function computeMIND(answers: OnboardingState): number {
  const barrier = (answers.genericGreatestBarrier || "").toLowerCase();
  const drive = (answers.genericLifeResetReason || "").toLowerCase();
  let val =
    barrier.includes("mental weakness") || barrier.includes("give up")
      ? 15
      : 35;
  if (drive.includes("prove everyone wrong") || drive.includes("escape mediocrity"))
    val += 15;
  return Math.min(val, 80);
}

function computeDISC(answers: OnboardingState): number {
  const desc = (answers.genericLifeDescription || "").toLowerCase();
  if (desc.includes("battle-ready") || desc.includes("train hard")) return 55;
  if (
    desc.includes("inconsistent") ||
    desc.includes("starting and stopping") ||
    desc.includes("capable")
  )
    return 35;
  if (desc.includes("rock bottom") || desc.includes("scratch")) return 20;
  if (desc.includes("weak") || desc.includes("lost")) return 15;
  return 30;
}

function projected(current: number): number {
  // Add 40-50% (varies by current), capped at 95
  const boost = 40 + Math.round(Math.random() * 10);
  return Math.min(95, current + boost);
}

function getOverallLabel(avg: number): { label: string; color: string } {
  if (avg < 40) return { label: "UNTRAINED", color: "#EF4444" };
  if (avg <= 60) return { label: "NOVICE", color: "#EAB308" };
  return { label: "TRAINED", color: "#4ADE80" };
}

// ---------------------------------------------------------------------------
// Dual bar stat row
// ---------------------------------------------------------------------------

const DualStatBar: React.FC<{
  abbr: string;
  current: number;
  target: number;
  animated: boolean;
}> = ({ abbr, current, target, animated }) => (
  <div className="flex items-center gap-3 w-full">
    <div
      className="text-[14px] font-bold w-12 flex-shrink-0"
      style={{ color: "#F5F0EB" }}
    >
      {abbr}
    </div>
    <div className="flex-1 relative h-3 rounded-full overflow-hidden" style={{ backgroundColor: "#44403C" }}>
      {/* Projected (behind, bright green) */}
      <div
        className="absolute left-0 top-0 h-full rounded-full"
        style={{
          width: animated ? `${target}%` : "0%",
          backgroundColor: "#86EFAC",
          transition: "width 1.5s ease-out",
        }}
      />
      {/* Current (on top, standard green) */}
      <div
        className="absolute left-0 top-0 h-full rounded-full"
        style={{
          width: animated ? `${current}%` : "0%",
          backgroundColor: "#4ADE80",
          transition: "width 1.5s ease-out",
        }}
      />
    </div>
    <div className="flex items-center gap-1 w-20 justify-end flex-shrink-0">
      <span
        className="text-[12px] tabular-nums"
        style={{ color: "#A8A29E" }}
      >
        {current}%
      </span>
      <span className="text-[12px]" style={{ color: "#A8A29E" }}>
        &rarr;
      </span>
      <span
        className="text-[12px] font-bold tabular-nums"
        style={{ color: "#4ADE80" }}
      >
        {target}%
      </span>
    </div>
  </div>
);

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export const FinalRevealPage: React.FC<OnboardingPageProps> = ({
  next,
  prev,
  answers,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [animated, setAnimated] = useState(false);

  useEffect(() => setIsVisible(true), []);
  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const current = useMemo(
    () => ({
      STR: computeSTR(answers),
      END: computeEND(answers),
      PWR: computePWR(answers),
      MIND: computeMIND(answers),
      DISC: computeDISC(answers),
    }),
    [answers]
  );

  // Projected values (stable per mount via useMemo with seed from current)
  const target = useMemo(
    () => ({
      STR: projected(current.STR),
      END: projected(current.END),
      PWR: projected(current.PWR),
      MIND: projected(current.MIND),
      DISC: projected(current.DISC),
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [current.STR, current.END, current.PWR, current.MIND, current.DISC]
  );

  const currentAvg = Math.round(
    (current.STR + current.END + current.PWR + current.MIND + current.DISC) / 5
  );
  const currentOverall = getOverallLabel(currentAvg);

  const name = (answers.name || "").trim() || "Your";

  const statEntries: { abbr: string; current: number; target: number }[] = [
    { abbr: "STR", current: current.STR, target: target.STR },
    { abbr: "END", current: current.END, target: target.END },
    { abbr: "PWR", current: current.PWR, target: target.PWR },
    { abbr: "MIND", current: current.MIND, target: target.MIND },
    { abbr: "DISC", current: current.DISC, target: target.DISC },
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
          <TProgressBar
            prev={prev}
            section={2}
            progress={1}
            label="YOUR PLAN"
            allowBack={false}
          />
        </div>

        {/* Heading */}
        <div className="px-6 text-left">
          <h1 className="text-[28px] font-bold leading-tight" style={{ color: "#F5F0EB" }}>
            {name}, your Toji
          </h1>
          <h1 className="text-[28px] font-bold leading-tight" style={{ color: "#F5F0EB" }}>
            Protocol is forged.
          </h1>
        </div>

        {/* Transformation stat card */}
        <div className="px-6 w-full">
          <div
            className="rounded-2xl border p-6 flex flex-col gap-4"
            style={{
              backgroundColor: "#1C1917",
              borderColor: "#44403C",
            }}
          >
            {statEntries.map((s) => (
              <DualStatBar
                key={s.abbr}
                abbr={s.abbr}
                current={s.current}
                target={s.target}
                animated={animated}
              />
            ))}

            {/* Divider */}
            <div
              className="w-full h-px"
              style={{ backgroundColor: "#44403C" }}
            />

            {/* Overall transformation */}
            <div className="flex items-center justify-between">
              <span
                className="text-[14px] font-bold"
                style={{ color: "#F5F0EB" }}
              >
                OVERALL:
              </span>
              <div className="flex items-center gap-2">
                <span
                  className="text-[12px] font-bold px-2 py-0.5 rounded-full"
                  style={{
                    color: "#0C0A09",
                    backgroundColor: currentOverall.color,
                  }}
                >
                  {currentOverall.label}
                </span>
                <span style={{ color: "#A8A29E" }}>&rarr;</span>
                <span
                  className="text-[12px] font-bold px-2 py-0.5 rounded-full"
                  style={{
                    color: "#0C0A09",
                    backgroundColor: "#4ADE80",
                  }}
                >
                  LETHAL
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Potential text */}
        <div className="px-6 text-center">
          <p className="text-[14px] leading-relaxed" style={{ color: "#A8A29E" }}>
            Based on your profile, you have{" "}
            <span className="font-bold" style={{ color: "#4ADE80" }}>
              61% more potential
            </span>{" "}
            for transformation.
          </p>
        </div>

        <div className="flex-grow" />
      </div>

      <ContinueOverlay onClick={next} dark>
        UNLOCK MY PROTOCOL
      </ContinueOverlay>
    </div>
  );
};

export default FinalRevealPage;
