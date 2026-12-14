"use client";

import React from "react";
import { useProject } from "@/context/ProjectContext";
import { BHKType } from "@/types";
import { FeasibilityBanner } from "./FeasibilityBanner";
import { BedDouble, Sparkles, ArrowRight, ArrowLeft, Check } from "lucide-react";

export const Step3Rooms: React.FC = () => {
  const { state, updateRooms, nextStep, prevStep } = useProject();
  const { rooms } = state;

  const BHK_OPTIONS: { id: BHKType; label: string; desc: string; areaReq: string }[] = [
    { id: "1BHK", label: "1 BHK", desc: "1 Bed • 1 Living • 1 Bath", areaReq: "~520 sq ft" },
    { id: "2BHK", label: "2 BHK", desc: "2 Beds • Living • 2 Baths", areaReq: "~830 sq ft" },
    { id: "3BHK", label: "3 BHK (Popular)", desc: "3 Beds • Living & Dining • 3 Baths", areaReq: "~1,150 sq ft" },
    { id: "4BHK", label: "4 BHK (Spacious)", desc: "4 Beds • Large Living • 4 Baths", areaReq: "~1,480 sq ft" },
  ];

  const SPECIAL_ROOMS = [
    { key: "hasPooja" as const, title: "Pooja Room", icon: "🪔", desc: "Ishanya (NE) orientation for tranquility" },
    { key: "hasStudy" as const, title: "Work-From-Home Study", icon: "💻", desc: "Quiet corner room with natural daylight" },
    { key: "hasUtility" as const, title: "Utility & Wash Balcony", icon: "🧺", desc: "Adjacent to kitchen for washing machine & sink" },
    { key: "hasBalcony" as const, title: "Sit-Out Balcony", icon: "🌿", desc: "Fresh air balcony attached to Master Bedroom" },
    { key: "hasStore" as const, title: "Pantry / Store Room", icon: "📦", desc: "Organized dry provisions and seasonal storage" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <span className="text-xs font-semibold text-brand-400 uppercase tracking-wider">
          Step 3 of 5
        </span>
        <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
          Which rooms and spaces does your family need?
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Pick your bedroom configuration and any special lifestyle spaces.
        </p>
      </div>

      {/* Live Feasibility Banner */}
      <FeasibilityBanner />

      {/* BHK Cards */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5">
        <label className="text-sm font-semibold text-white flex items-center gap-1.5 mb-3">
          <BedDouble className="w-4 h-4 text-brand-400" />
          <span>Select BHK Configuration</span>
        </label>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {BHK_OPTIONS.map((item) => {
            const isSelected = rooms.bhk === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => updateRooms({ bhk: item.id })}
                className={`p-4 rounded-xl border text-left transition-all ${
                  isSelected
                    ? "bg-brand-600/20 border-brand-500 text-white shadow-glow"
                    : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"
                }`}
              >
                <div className="flex justify-between items-center mb-1">
                  <div className="font-extrabold text-base text-white">{item.label}</div>
                  {isSelected && <Check className="w-4 h-4 text-brand-400 stroke-[3]" />}
                </div>
                <div className="text-[11px] text-slate-400 leading-snug">{item.desc}</div>
                <div className="text-[10px] text-brand-300 mt-2 font-mono">{item.areaReq}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Special Lifestyle Rooms */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5">
        <label className="text-sm font-semibold text-white block mb-1">
          Special Rooms & Lifestyle Additions
        </label>
        <p className="text-xs text-slate-400 mb-4">
          Tap to toggle. You can customize dimensions or remove them anytime.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {SPECIAL_ROOMS.map((s) => {
            const isActive = rooms[s.key];
            return (
              <button
                key={s.key}
                type="button"
                onClick={() => updateRooms({ [s.key]: !isActive })}
                className={`p-3.5 rounded-xl border flex items-center justify-between text-left transition-all ${
                  isActive
                    ? "bg-brand-600/15 border-brand-500/80 text-white"
                    : "bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{s.icon}</span>
                  <div>
                    <div className="font-bold text-sm text-white">{s.title}</div>
                    <div className="text-[11px] text-slate-400">{s.desc}</div>
                  </div>
                </div>

                <div
                  className={`w-6 h-6 rounded-md flex items-center justify-center border transition-colors ${
                    isActive
                      ? "bg-brand-600 border-brand-500 text-white"
                      : "border-slate-700 bg-slate-800"
                  }`}
                >
                  {isActive && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Vastu Preference */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5">
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-semibold text-white flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Vastu Orientation Preference</span>
          </label>
          <span className="text-xs text-slate-400">Sunlight & Energy Alignment</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            {
              id: "moderate" as const,
              title: "Balanced / Practical",
              desc: "Kitchen in SE / NW, Pooja in NE, living prioritized for natural light",
            },
            {
              id: "strict" as const,
              title: "Strict Vastu",
              desc: "Exact cardinal directional zones strictly prioritized for every room",
            },
            {
              id: "flexible" as const,
              title: "Modern Functional",
              desc: "Maximizes plot views, cross breeze, and contemporary open layout",
            },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => updateRooms({ vastuPriority: item.id })}
              className={`p-3.5 rounded-xl border text-left transition-all ${
                rooms.vastuPriority === item.id
                  ? "bg-amber-500/15 border-amber-500 text-white"
                  : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"
              }`}
            >
              <div className="font-bold text-sm text-white">{item.title}</div>
              <div className="text-[11px] text-slate-400 mt-1">{item.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-800">
        <button
          type="button"
          onClick={prevStep}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-xl text-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to House</span>
        </button>

        <button
          type="button"
          onClick={nextStep}
          className="inline-flex items-center gap-2 px-6 py-3 bg-brand-600 hover:bg-brand-500 text-white font-bold rounded-xl shadow-glow text-sm transition-all"
        >
          <span>Continue to Parking</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
