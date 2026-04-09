"use client";

import React from "react";
import { ArrowLeft } from "lucide-react";
import { t } from "../theme";

interface TProgressBarProps {
  prev: () => void;
  /** Which section is active: 0 = Profile, 1 = Habits, 2 = Your Plan */
  section: 0 | 1 | 2;
  /** 0-1 progress within the current section */
  progress?: number;
  /** Section label to display */
  label?: string;
  /** Hide back button on first page */
  allowBack?: boolean;
}

const SECTIONS = ["PROFILE", "HABITS", "YOUR PLAN"];

/**
 * BetterMe-inspired minimal dot progress bar.
 * 3 dots connected by lines, with section labels.
 */
const TProgressBar: React.FC<TProgressBarProps> = ({
  prev,
  section,
  progress = 0,
  label,
  allowBack = true,
}) => {
  return (
    <div className="relative w-full flex flex-col items-center pt-3 pb-1">
      {/* Back arrow */}
      {allowBack && (
        <button
          className="absolute left-4 top-3"
          onClick={prev}
          aria-label="Back"
          type="button"
          style={{ color: t.text }}
        >
          <ArrowLeft size={22} />
        </button>
      )}

      {/* Dot progress indicator */}
      <div className="flex items-center gap-0 mt-1">
        {[0, 1, 2].map((i) => {
          const isCompleted = i < section;
          const isCurrent = i === section;
          const dotFilled = isCompleted || isCurrent;

          return (
            <React.Fragment key={i}>
              {/* Dot */}
              <div
                className="relative flex items-center justify-center"
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  backgroundColor: dotFilled ? t.accent : "transparent",
                  border: `2px solid ${dotFilled ? t.accent : t.border}`,
                  transition: "all 300ms ease",
                }}
              />
              {/* Connecting line (not after last dot) */}
              {i < 2 && (
                <div className="relative" style={{ width: 80, height: 2 }}>
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      backgroundColor: t.border,
                      borderRadius: 1,
                    }}
                  />
                  {/* Fill for completed sections */}
                  {(isCompleted || (isCurrent && progress > 0)) && (
                    <div
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: isCompleted ? "100%" : `${Math.min(100, progress * 100)}%`,
                        height: "100%",
                        backgroundColor: t.accent,
                        borderRadius: 1,
                        transition: "width 300ms ease",
                      }}
                    />
                  )}
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Section label */}
      {(label || SECTIONS[section]) && (
        <div
          className="mt-2 text-[11px] font-semibold tracking-widest"
          style={{ color: t.textSecondary }}
        >
          {label || SECTIONS[section]}
        </div>
      )}
    </div>
  );
};

export default TProgressBar;
