"use client";

import React from "react";
import { useProject } from "@/context/ProjectContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { StepIndicator } from "@/components/wizard/StepIndicator";
import { LiveSummaryDrawer } from "@/components/wizard/LiveSummaryDrawer";
import { Step1Land } from "@/components/wizard/Step1Land";
import { Step2House } from "@/components/wizard/Step2House";
import { Step3Rooms } from "@/components/wizard/Step3Rooms";
import { Step4Parking } from "@/components/wizard/Step4Parking";
import { Step5Construction } from "@/components/wizard/Step5Construction";

export default function WizardPage() {
  const { state } = useProject();

  const renderCurrentStep = () => {
    switch (state.currentStep) {
      case 1:
        return <Step1Land />;
      case 2:
        return <Step2House />;
      case 3:
        return <Step3Rooms />;
      case 4:
        return <Step4Parking />;
      case 5:
        return <Step5Construction />;
      default:
        return <Step1Land />;
    }
  };

  return (
    <AuthGuard>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* 5-Step Progress Indicator */}
        <StepIndicator />

        {/* Main 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Active Step Form (7-8 cols on desktop) */}
          <div className="lg:col-span-8 bg-slate-900/40 border border-slate-800/80 rounded-3xl p-6 sm:p-8 backdrop-blur-sm shadow-xl">
            {renderCurrentStep()}
          </div>

          {/* Live Summary Panel (4 cols on desktop, sticky) */}
          <div className="lg:col-span-4">
            <LiveSummaryDrawer />
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
