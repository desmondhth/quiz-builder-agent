"use client";

import React, { useEffect, useState, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { OnboardingState } from "@/types/onboarding";
import { useTrackQuizPage } from "@/hooks/useTrackQuizPage";

// Act 1: The Hook
import { SplashPage } from "./sub-pages/SplashPage";
import { SocialProofPage } from "./sub-pages/SocialProofPage";
import { TStoryPage } from "./sub-pages/TStoryPage";
import { ProtocolInfoPage } from "./sub-pages/ProtocolInfoPage";

// Act 2: The Assessment
import { LifeDescriptionPage } from "./sub-pages/LifeDescriptionPage";
import { LifeDescriptionAffirmationPage } from "./sub-pages/LifeDescriptionAffirmationPage";
import { EncouragementPage } from "./sub-pages/EncouragementPage";
import { LifeResetReasonPage } from "./sub-pages/LifeResetReasonPage";
import { GreatestBarrierPage } from "./sub-pages/GreatestBarrierPage";
import { AreasToImprovePage } from "./sub-pages/AreasToImprovePage";
import { PhysicalBaselinePage } from "./sub-pages/PhysicalBaselinePage";
import { TrainingExperiencePage } from "./sub-pages/TrainingExperiencePage";

// Act 3: The Reveal
import { CombatProfilePage } from "./sub-pages/CombatProfilePage";
import ProgramBuildPage from "./sub-pages/ProgramBuildPage";
import { SciencePage } from "./sub-pages/SciencePage";
import TimeEachDayToImprovePage from "./sub-pages/TimeEachDayToImprovePage";

// Act 4: The Capture
import { FinalLoadingPage } from "./sub-pages/FinalLoadingPage";
import { EmailPage } from "./sub-pages/EmailPage";
import { NamePage } from "./sub-pages/NamePage";
import { FinalRevealPage } from "./sub-pages/FinalRevealPage";

import {
  trackQuizStart,
  trackProfileQuestionsDone,
  trackProfileAnalysisDone,
  trackEmailScreenSaw,
  resetFunnelEvents,
} from "@/lib/funnel-events";
import { trackFunnel } from "@/lib/funnel-track";

const TOTAL_PAGES = 20;

async function addToEmailCampaign(email: string, firstName: string) {
  try {
    await fetch("/api/email-campaign", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, firstName, variant: "v5-toji" }),
    });
  } catch (err) {
    console.error("Failed to add to email campaign", err);
  }
}

export default function OnboardingToji() {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [answers, setAnswers] = useState<OnboardingState>({});
  const [isNavigatingToCheckout, setIsNavigatingToCheckout] = useState(false);
  const emailCampaignAdded = useRef(false);

  useEffect(() => { router.prefetch("/checkout"); }, [router]);

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const noopSaveAnswer = <K extends keyof OnboardingState>(_key: K, _value: OnboardingState[K]) => { };

  // Restore progress
  useEffect(() => {
    if (typeof window === "undefined") return;
    const storedPage = window.localStorage.getItem("onboardingCurrentPage");
    const storedAnswers = window.localStorage.getItem("onboardingAnswers");
    if (storedPage) {
      const pageNum = Number(storedPage);
      if (!Number.isNaN(pageNum) && pageNum >= 1 && pageNum <= TOTAL_PAGES) {
        setCurrentPage(pageNum);
      }
    }
    if (storedAnswers) {
      try { setAnswers(JSON.parse(storedAnswers)); } catch { /* ignore */ }
    }
  }, []);

  // Set variant
  useEffect(() => {
    setAnswers((prev) => prev.variant === "toji" ? prev : { ...prev, variant: "toji" });
  }, []);

  // Persist
  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem("onboardingCurrentPage", currentPage.toString());
  }, [currentPage]);
  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem("onboardingAnswers", JSON.stringify(answers));
  }, [answers]);

  // Email campaign
  useEffect(() => {
    if (!emailCampaignAdded.current && currentPage >= 18 && typeof answers.email === "string" && answers.email.length > 3) {
      emailCampaignAdded.current = true;
      addToEmailCampaign(answers.email, answers.name ?? "");
      trackFunnel("email_collected", { email: answers.email, first_name: answers.name ?? "" });
    }
  }, [currentPage, answers.email, answers.name]);

  useTrackQuizPage({ currentPage, variant: "toji", totalPages: TOTAL_PAGES });

  // Funnel events
  useEffect(() => { if (currentPage === 1) resetFunnelEvents(); }, []);
  useEffect(() => {
    switch (currentPage) {
      case 1:
        trackQuizStart();
        trackFunnel("quiz_start", { variant: "toji" });
        break;
      case 5: // Assessment starts
        trackProfileQuestionsDone();
        trackFunnel("profile_done");
        break;
      case 13: // Reveal starts
        trackProfileAnalysisDone();
        trackFunnel("analysis_done");
        break;
      case 18: // Email
        trackEmailScreenSaw();
        break;
    }
  }, [currentPage]);

  const next = () => {
    setCurrentPage((p) => {
      if (p >= TOTAL_PAGES) {
        setIsNavigatingToCheckout(true);
        router.push("/checkout");
        return p;
      }
      return Math.min(TOTAL_PAGES, p + 1);
    });
  };
  const prev = () => setCurrentPage((p) => Math.max(1, p - 1));

  const saveAnswer = useCallback(<K extends keyof OnboardingState>(key: K, value: OnboardingState[K]) => {
    setAnswers((a) => ({ ...a, [key]: value }));
  }, []);

  const getPageComponent = (page: number) => {
    switch (page) {
      // Act 1: The Hook
      case 1: return SplashPage;
      case 2: return SocialProofPage;
      case 3: return TStoryPage;
      case 4: return ProtocolInfoPage;
      // Act 2: The Assessment
      case 5: return LifeDescriptionPage;       // "What's your primary goal?" / combat readiness
      case 6: return LifeResetReasonPage;        // "What is your reason to enter?"
      case 7: return EncouragementPage;           // "Perfect. Toji started with nothing..."
      case 8: return GreatestBarrierPage;         // "What's held you back?"
      case 9: return AreasToImprovePage;          // Training targets (multi-select chips)
      case 10: return PhysicalBaselinePage;       // Quick habit check (multi-select)
      case 11: return TrainingExperiencePage;     // Training experience (single-select)
      // Act 3: The Reveal
      case 12: return CombatProfilePage;          // RPG stat card
      case 13: return ProgramBuildPage;           // Animated protocol build
      case 14: return SciencePage;                // "66 days" big number
      case 15: return TimeEachDayToImprovePage;   // Daily time commitment
      // Act 4: The Capture
      case 16: return FinalLoadingPage;           // Loading animation
      case 17: return EmailPage;                  // Email capture
      case 18: return NamePage;                   // Name capture
      case 19: return FinalRevealPage;            // Stat card transformation → checkout
      // Safety: page 20 also goes to FinalRevealPage (in case of off-by-one)
      case 20: return FinalRevealPage;
      default: return SplashPage;
    }
  };

  const CurrentComponent = getPageComponent(currentPage);
  const nextPage = Math.min(TOTAL_PAGES, currentPage + 1);
  const NextComponent = nextPage !== currentPage ? getPageComponent(nextPage) : null;

  if (isNavigatingToCheckout) {
    return (
      <main className="min-h-screen flex flex-col bg-[#0C0A09] items-center justify-center w-full">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-[#44403C] border-t-[#4ADE80] rounded-full animate-spin" />
          <p className="text-sm text-[#A8A29E]">Forging your protocol...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex flex-col bg-[#0C0A09] items-center w-full">
      <div className="w-full max-w-[430px]">
        <CurrentComponent
          next={next}
          prev={prev}
          saveAnswer={saveAnswer}
          answers={answers}
          currentPage={currentPage}
        />
        {NextComponent ? (
          <div
            aria-hidden
            style={{ position: "absolute", top: 0, left: 0, width: 1, height: 1, opacity: 0, overflow: "hidden", pointerEvents: "none" }}
          >
            <NextComponent
              next={() => { }}
              prev={() => { }}
              saveAnswer={noopSaveAnswer}
              answers={answers}
              currentPage={nextPage}
              prefetch
            />
          </div>
        ) : null}
      </div>
    </main>
  );
}
