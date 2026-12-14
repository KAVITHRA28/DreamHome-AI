"use client";

import React from "react";
import { useProject } from "@/context/ProjectContext";
import { Check } from "lucide-react";

const STEPS = [
  { id: 1, title: "Land", desc: "Plot & Road" },
  { id: 2, title: "House", desc: "Floors & Family" },
  { id: 3, title: "Rooms", desc: "BHK & Spaces" },
  { id: 4, title: "Parking", desc: "Vehicles & EV" },
  { id: 5, title: "Cost", desc: "City & Finishes" },
];

export const StepIndicator: React.FC = () => {
  const { state, setCurrentStep } = useProject();

  const progressPct = ((state.currentStep - 1) / (STEPS.length - 1)) * 100;

  return (
    <div className="w-full py-4 mb-6">
      <div className="relative flex items-center justify-between">
        {/* Track Line */}
        <div className="absolute top-1/2 left-0 right-0 h-1 -translate-y-1/2 bg-slate-800 -z-0">
          <div
            className="h-full bg-brand-500 transition-all duration-300 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Step Nodes */}
        {STEPS.map((s) => {
          const isDone = s.id < state.currentStep;
          const isCurrent = s.id === state.currentStep;

          return (
            <button
              key={s.id}
              onClick={() => setCurrentStep(s.id)}
              className="group relative z-10 flex flex-col items-center focus:outline-none"
            >
              <div
                className={`w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-200 border-2 ${
                  isDone
                    ? "bg-emerald-500 border-emerald-400 text-white"
                    : isCurrent
                    ? "bg-brand-600 border-brand-400 text-white shadow-glow scale-105"
                    : "bg-slate-900 border-slate-700 text-slate-400 group-hover:border-slate-500"
                }`}
              >
                {isDone ? <Check className="w-5 h-5 stroke-[3]" /> : s.id}
              </div>

              <div className="mt-2 text-center">
                <span
                  className={`block text-xs font-semibold ${
                    isCurrent ? "text-brand-300" : isDone ? "text-slate-200" : "text-slate-500"
                  }`}
                >
                  {s.title}
                </span>
                <span className="hidden sm:block text-[10px] text-slate-500">{s.desc}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
