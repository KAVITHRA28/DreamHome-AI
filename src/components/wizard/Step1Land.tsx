"use client";

import React, { useState } from "react";
import { useProject } from "@/context/ProjectContext";
import { Compass, HelpCircle, ChevronDown, ChevronUp, ArrowRight } from "lucide-react";
import { FacingDirection } from "@/types";

const FACING_OPTIONS: { dir: FacingDirection; icon: string; desc: string }[] = [
  { dir: "East", icon: "🌅", desc: "Morning sunlight, highly preferred" },
  { dir: "North", icon: "☀️", desc: "Consistent diffused light, auspicious" },
  { dir: "West", icon: "🌄", desc: "Evening warm light, good ventilation" },
  { dir: "South", icon: "🌞", desc: "Bright afternoon light, requires shading" },
];

export const Step1Land: React.FC = () => {
  const { state, updatePlot, nextStep, skipToDefaults, formatDimension, formatArea } = useProject();
  const { plot } = state;
  const [showCustomSetbacks, setShowCustomSetbacks] = useState(plot.setbacks.isCustom);

  return (
    <div className="space-y-6">
      {/* Step Header */}
      <div>
        <span className="text-xs font-semibold text-brand-400 uppercase tracking-wider">
          Step 1 of 5
        </span>
        <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
          Tell us about your land and plot
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          We use this to calculate your buildable footprint and boundary setbacks.
        </p>
      </div>

      {/* Plot Dimensions */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <label className="text-sm font-semibold text-white flex items-center gap-1.5">
            <span>Plot Dimensions</span>
            <span
              className="text-slate-400 cursor-help"
              title="Width is along the road boundary, Depth goes into the plot"
            >
              <HelpCircle className="w-3.5 h-3.5" />
            </span>
          </label>
          <span className="text-xs font-mono bg-brand-500/10 text-brand-300 border border-brand-500/20 px-2.5 py-1 rounded-full">
            Total Area: {formatArea(plot.width * plot.depth)}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <div className="flex justify-between text-xs text-slate-300 mb-1.5">
              <span>Road-Facing Width (Frontage):</span>
              <strong className="text-white font-mono">{formatDimension(plot.width)}</strong>
            </div>
            <input
              type="range"
              min="18"
              max="100"
              step="1"
              value={plot.width}
              onChange={(e) => updatePlot({ width: Number(e.target.value) })}
              className="w-full accent-brand-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
            />
            <div className="flex justify-between text-[11px] text-slate-500 mt-1">
              <span>18 ft (Narrow)</span>
              <span>30 ft (Standard)</span>
              <span>100 ft (Large)</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs text-slate-300 mb-1.5">
              <span>Plot Depth (Length):</span>
              <strong className="text-white font-mono">{formatDimension(plot.depth)}</strong>
            </div>
            <input
              type="range"
              min="25"
              max="120"
              step="1"
              value={plot.depth}
              onChange={(e) => updatePlot({ depth: Number(e.target.value) })}
              className="w-full accent-brand-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
            />
            <div className="flex justify-between text-[11px] text-slate-500 mt-1">
              <span>25 ft</span>
              <span>40 ft (Standard)</span>
              <span>120 ft</span>
            </div>
          </div>
        </div>
      </div>

      {/* Facing Direction */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5">
        <label className="text-sm font-semibold text-white flex items-center gap-1.5 mb-3">
          <Compass className="w-4 h-4 text-brand-400" />
          <span>Which direction is the road facing?</span>
        </label>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {FACING_OPTIONS.map((item) => {
            const isSelected = plot.facing === item.dir;
            return (
              <button
                key={item.dir}
                type="button"
                onClick={() => updatePlot({ facing: item.dir })}
                className={`p-3.5 rounded-xl border text-left transition-all ${
                  isSelected
                    ? "bg-brand-600/20 border-brand-500 text-white shadow-glow"
                    : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"
                }`}
              >
                <div className="text-xl mb-1">{item.icon}</div>
                <div className="font-bold text-sm">{item.dir}</div>
                <div className="text-[10px] text-slate-400 leading-tight mt-0.5">{item.desc}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Road Width */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5">
        <label className="text-sm font-semibold text-white block mb-3">
          Road Width in front of plot
        </label>
        <div className="grid grid-cols-3 gap-3">
          {[
            { width: 20, label: "20 ft", desc: "Narrow lane / dead-end" },
            { width: 30, label: "30 ft", desc: "Standard residential road" },
            { width: 40, label: "40 ft+", desc: "Main avenue / wide road" },
          ].map((item) => (
            <button
              key={item.width}
              type="button"
              onClick={() => updatePlot({ roadWidth: item.width })}
              className={`p-3 rounded-xl border text-center transition-all ${
                plot.roadWidth === item.width
                  ? "bg-brand-600/20 border-brand-500 text-white"
                  : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"
              }`}
            >
              <div className="font-bold text-sm">{item.label}</div>
              <div className="text-[10px] text-slate-400 mt-0.5">{item.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Setbacks Accordion */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5">
        <button
          type="button"
          onClick={() => setShowCustomSetbacks(!showCustomSetbacks)}
          className="w-full flex items-center justify-between text-left focus:outline-none"
        >
          <div>
            <div className="text-sm font-semibold text-white flex items-center gap-1.5">
              <span>Boundary Open Spaces (Setbacks)</span>
              <span className="text-[11px] bg-emerald-500/15 text-emerald-400 px-2 py-0.5 rounded-full font-medium">
                Auto-calculated
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Front: {plot.setbacks.front} ft | Rear: {plot.setbacks.rear} ft | Sides: {plot.setbacks.left} ft
            </p>
          </div>
          {showCustomSetbacks ? (
            <ChevronUp className="w-5 h-5 text-slate-400" />
          ) : (
            <ChevronDown className="w-5 h-5 text-slate-400" />
          )}
        </button>

        {showCustomSetbacks && (
          <div className="mt-4 pt-4 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="text-xs text-slate-400 block mb-1">Front (Road)</label>
              <input
                type="number"
                step="0.5"
                min="0"
                value={plot.setbacks.front}
                onChange={(e) =>
                  updatePlot({
                    setbacks: { ...plot.setbacks, front: Number(e.target.value), isCustom: true },
                  })
                }
                className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">Rear (Back)</label>
              <input
                type="number"
                step="0.5"
                min="0"
                value={plot.setbacks.rear}
                onChange={(e) =>
                  updatePlot({
                    setbacks: { ...plot.setbacks, rear: Number(e.target.value), isCustom: true },
                  })
                }
                className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">Left Side</label>
              <input
                type="number"
                step="0.5"
                min="0"
                value={plot.setbacks.left}
                onChange={(e) =>
                  updatePlot({
                    setbacks: { ...plot.setbacks, left: Number(e.target.value), isCustom: true },
                  })
                }
                className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">Right Side</label>
              <input
                type="number"
                step="0.5"
                min="0"
                value={plot.setbacks.right}
                onChange={(e) =>
                  updatePlot({
                    setbacks: { ...plot.setbacks, right: Number(e.target.value), isCustom: true },
                  })
                }
                className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-sm text-white"
              />
            </div>
          </div>
        )}
      </div>

      {/* Navigation Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-800">
        <button
          type="button"
          onClick={skipToDefaults}
          className="text-xs sm:text-sm text-slate-400 hover:text-white underline underline-offset-4"
        >
          Skip & use smart defaults &rarr;
        </button>

        <button
          type="button"
          onClick={nextStep}
          className="inline-flex items-center gap-2 px-6 py-3 bg-brand-600 hover:bg-brand-500 text-white font-bold rounded-xl shadow-glow transition-all"
        >
          <span>Continue to House & Family</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
