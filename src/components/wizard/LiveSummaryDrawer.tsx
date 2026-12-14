"use client";

import React from "react";
import { useProject } from "@/context/ProjectContext";
import { CITIES } from "@/lib/constants";
import { Ruler, Layers, Car, Coins, CheckCircle, AlertTriangle, ArrowRight } from "lucide-react";
import Link from "next/link";

export const LiveSummaryDrawer: React.FC = () => {
  const { state, formatArea, estimatedCostRange } = useProject();
  const cityInfo = CITIES[state.construction.city] || CITIES.bengaluru;

  const isFeasible = state.feasibility.isFeasible;

  return (
    <aside className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sticky top-24 shadow-xl backdrop-blur-sm">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
        <div>
          <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
            Live Plan Summary
          </span>
          <h3 className="text-sm font-bold text-white flex items-center gap-1.5 mt-0.5">
            {state.plot.width}′ × {state.plot.depth}′ {state.plot.facing} Plot
          </h3>
        </div>

        <div
          className={`px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${
            isFeasible
              ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
              : "bg-amber-500/10 text-amber-400 border border-amber-500/30"
          }`}
        >
          {isFeasible ? (
            <>
              <CheckCircle className="w-3.5 h-3.5" />
              <span>Fits Plot</span>
            </>
          ) : (
            <>
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Area Alert</span>
            </>
          )}
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="space-y-3.5 text-xs">
        {/* Plot & Built-up */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-400">
            <Ruler className="w-4 h-4 text-brand-400" />
            <span>Plot Area:</span>
          </div>
          <span className="font-semibold text-slate-200">
            {formatArea(state.feasibility.plotAreaSqFt)}
          </span>
        </div>

        {/* Buildable Footprint */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-400">
            <Layers className="w-4 h-4 text-indigo-400" />
            <span>Total Built-up ({state.house.floors === 1 ? "G" : `G+${state.house.floors - 1}`}):</span>
          </div>
          <span className="font-semibold text-slate-200">
            {formatArea(state.feasibility.totalBuildableAreaSqFt)}
          </span>
        </div>

        {/* Configuration */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-400">
            <span>🏠</span>
            <span>Room Program:</span>
          </div>
          <span className="font-semibold text-slate-200">
            {state.rooms.bhk}
            {state.rooms.hasPooja && " + Pooja"}
            {state.rooms.hasStudy && " + Study"}
          </span>
        </div>

        {/* Vehicles */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-400">
            <Car className="w-4 h-4 text-sky-400" />
            <span>Parking Space:</span>
          </div>
          <span className="font-semibold text-slate-200">
            {state.parking.carCount} Car ({state.parking.carType.replace("_", " ")}) +{" "}
            {state.parking.bikeCount} Bikes
          </span>
        </div>

        {/* City & Grade */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-400">
            <span>📍</span>
            <span>City & Quality:</span>
          </div>
          <span className="font-semibold text-slate-200 capitalize">
            {cityInfo.name} ({state.construction.grade})
          </span>
        </div>

        {/* Space Utilization Bar */}
        <div className="pt-2">
          <div className="flex justify-between text-[11px] mb-1">
            <span className="text-slate-400">Space Utilization</span>
            <span
              className={`font-semibold ${
                state.feasibility.utilizationPct > 100
                  ? "text-rose-400"
                  : state.feasibility.utilizationPct > 80
                  ? "text-emerald-400"
                  : "text-amber-400"
              }`}
            >
              {state.feasibility.utilizationPct}%
            </span>
          </div>
          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${
                state.feasibility.utilizationPct > 100
                  ? "bg-rose-500"
                  : state.feasibility.utilizationPct > 80
                  ? "bg-emerald-500"
                  : "bg-amber-500"
              }`}
              style={{ width: `${Math.min(100, state.feasibility.utilizationPct)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Cost Projections */}
      <div className="mt-5 pt-4 border-t border-slate-800 bg-slate-950/60 -mx-5 -mb-5 p-5 rounded-b-2xl">
        <div className="flex items-center gap-1.5 text-xs text-amber-400 font-semibold mb-1">
          <Coins className="w-4 h-4" />
          <span>Estimated Construction Cost</span>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-extrabold text-white font-mono">
            ₹{estimatedCostRange.minLakhs}L – ₹{estimatedCostRange.maxLakhs}L
          </span>
        </div>
        <p className="text-[11px] text-slate-400 mt-1">
          Expected: <span className="text-emerald-400 font-semibold">₹{estimatedCostRange.avgLakhs} Lakhs</span> based on {cityInfo.lastUpdated} {cityInfo.name} rates.
        </p>

        {/* Jump to Plan Button */}
        <Link
          href="/plan"
          className="mt-4 w-full flex items-center justify-center gap-2 py-3 px-4 bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white font-bold rounded-xl shadow-glow text-sm transition-all"
        >
          <span>View 2D Floor Plan</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </aside>
  );
};
