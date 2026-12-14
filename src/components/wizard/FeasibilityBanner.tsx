"use client";

import React from "react";
import { useProject } from "@/context/ProjectContext";
import { Sparkles, AlertCircle, ArrowUpRight } from "lucide-react";

export const FeasibilityBanner: React.FC = () => {
  const { state, updateHouse, updateRooms, formatArea } = useProject();
  const f = state.feasibility;

  // If there's an area deficit
  if (f.areaDeltaSqFt < 0) {
    const deficit = Math.abs(f.areaDeltaSqFt);

    return (
      <div className="bg-gradient-to-r from-amber-500/15 via-rose-500/10 to-indigo-500/10 border border-amber-500/40 rounded-2xl p-4 sm:p-5 mb-6 text-slate-200">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 shrink-0">
            <AlertCircle className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-bold text-amber-300 flex items-center gap-2">
              <span>Feasibility Check: Space Adjustment Needed</span>
              <span className="text-xs bg-amber-500/20 px-2 py-0.5 rounded-full border border-amber-500/30 text-amber-200">
                Deficit: {formatArea(deficit)}
              </span>
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Your requested rooms need <strong>{formatArea(f.requestedRoomAreaSqFt)}</strong>, but the maximum buildable area on this plot is <strong>{formatArea(f.totalBuildableAreaSqFt)}</strong> (after municipal setbacks).
            </p>

            <div className="mt-3">
              <span className="text-xs font-semibold text-slate-400 block mb-2">
                Friendly solutions you can apply in 1 click:
              </span>
              <div className="flex flex-wrap gap-2">
                {state.house.floors < 3 && (
                  <button
                    onClick={() => updateHouse({ floors: state.house.floors + 1 })}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-brand-600/30 hover:bg-brand-600/50 text-brand-200 border border-brand-500/40 rounded-lg transition-colors"
                  >
                    <span>Add a Floor ({state.house.floors === 1 ? "Duplex / G+1" : "G+2"})</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}

                {state.rooms.hasStudy && (
                  <button
                    onClick={() => updateRooms({ hasStudy: false })}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg transition-colors"
                  >
                    <span>Remove Dedicated Study (saves ~90 sq ft)</span>
                  </button>
                )}

                {state.rooms.bhk === "4BHK" && (
                  <button
                    onClick={() => updateRooms({ bhk: "3BHK" })}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg transition-colors"
                  >
                    <span>Switch to 3BHK (saves ~330 sq ft)</span>
                  </button>
                )}

                {state.rooms.bhk === "3BHK" && state.house.floors === 1 && (
                  <button
                    onClick={() => updateRooms({ bhk: "2BHK" })}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg transition-colors"
                  >
                    <span>Switch to 2BHK on Ground Floor</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // If fully feasible, show encouraging tip
  return (
    <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-3.5 mb-6 flex items-center justify-between text-xs text-emerald-300">
      <div className="flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
        <span>
          <strong>Great news!</strong> Your room requirements fit comfortably within the buildable footprint ({formatArea(f.requestedRoomAreaSqFt)} of {formatArea(f.totalBuildableAreaSqFt)}).
        </span>
      </div>
      <span className="hidden sm:inline-block font-mono bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full text-[11px]">
        {f.utilizationPct}% space utilization
      </span>
    </div>
  );
};
