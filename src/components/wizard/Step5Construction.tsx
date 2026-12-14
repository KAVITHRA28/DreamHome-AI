"use client";

import React from "react";
import { useProject } from "@/context/ProjectContext";
import { CITIES } from "@/lib/constants";
import { CityId, ConstructionGrade } from "@/types";
import { MapPin, Sparkles, Shield, ArrowRight, ArrowLeft, Check } from "lucide-react";
import Link from "next/link";

export const Step5Construction: React.FC = () => {
  const { state, updateConstruction, prevStep, estimatedCostRange } = useProject();
  const { construction } = state;
  const currentCityInfo = CITIES[construction.city] || CITIES.bengaluru;

  const GRADE_OPTIONS: {
    id: ConstructionGrade;
    title: string;
    badge: string;
    specs: string[];
  }[] = [
    {
      id: "basic",
      title: "Essential / Basic",
      badge: `₹${currentCityInfo.rates.basic.min} - ₹${currentCityInfo.rates.basic.max} / sq ft`,
      specs: [
        "Fly ash or standard red clay bricks",
        "2 ft × 2 ft vitrified flooring tiles",
        "CPVC internal plumbing + Cera / Parryware fittings",
        "Tractor emulsion paint & standard flush doors",
      ],
    },
    {
      id: "standard",
      title: "Standard / Executive (Recommended)",
      badge: `₹${currentCityInfo.rates.standard.min} - ₹${currentCityInfo.rates.standard.max} / sq ft`,
      specs: [
        "M25 grade ready-mix concrete + Fe550 TMT steel",
        "4 ft × 2 ft glazed vitrified tiles + granite staircase",
        "Concealed copper wiring (Finolex/Polycab) + Legrand switches",
        "Kohler / Jaquar sanitaryware + teak wood main door",
      ],
    },
    {
      id: "premium",
      title: "Premium / Luxury",
      badge: `₹${currentCityInfo.rates.premium.min} - ₹${currentCityInfo.rates.premium.max} / sq ft`,
      specs: [
        "Reinforced framing with seismic zone safety certification",
        "Italian marble living hall + engineered wood master bedroom",
        "Grohe / Hansgrohe fittings + glass shower enclosures",
        "Smart home automation conduits + soundproof UPVC windows",
      ],
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <span className="text-xs font-semibold text-brand-400 uppercase tracking-wider">
          Step 5 of 5
        </span>
        <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
          Where are you building, and what is your finish style?
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          City rates dictate actual material, steel, and labor benchmarks.
        </p>
      </div>

      {/* City Picker */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5">
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-semibold text-white flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-rose-400" />
            <span>Select Construction City</span>
          </label>
          <span className="text-xs text-slate-400">
            Rates updated: <strong className="text-slate-300">{currentCityInfo.lastUpdated}</strong>
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {Object.values(CITIES).map((c) => {
            const isSelected = construction.city === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => updateConstruction({ city: c.id as CityId })}
                className={`p-3.5 rounded-xl border text-left transition-all ${
                  isSelected
                    ? "bg-rose-500/15 border-rose-500 text-white shadow-glow"
                    : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"
                }`}
              >
                <div className="font-bold text-sm text-white">{c.name}</div>
                <div className="text-[11px] text-slate-400 mt-0.5">{c.state}</div>
                <div className="text-[10px] text-rose-300 font-mono mt-1">
                  Avg: ₹{c.rates.standard.avg}/sq ft
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Construction Grade */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5">
        <label className="text-sm font-semibold text-white flex items-center gap-1.5 mb-3">
          <Shield className="w-4 h-4 text-brand-400" />
          <span>Construction Quality & Specification Grade</span>
        </label>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {GRADE_OPTIONS.map((item) => {
            const isSelected = construction.grade === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => updateConstruction({ grade: item.id })}
                className={`p-4 rounded-xl border text-left transition-all flex flex-col justify-between ${
                  isSelected
                    ? "bg-brand-600/20 border-brand-500 text-white shadow-glow ring-1 ring-brand-500/50"
                    : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"
                }`}
              >
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <div className="font-bold text-sm text-white">{item.title}</div>
                    {isSelected && <Check className="w-4 h-4 text-brand-400 stroke-[3]" />}
                  </div>
                  <div className="text-xs font-mono text-emerald-400 font-bold mb-3">
                    {item.badge}
                  </div>

                  <ul className="space-y-1.5 text-[11px] text-slate-300">
                    {item.specs.map((s, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-brand-400">•</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 text-[11px] text-slate-400">
                  {item.id === "standard" ? "★ Chosen by 74% of home builders" : "Full itemized bill in Plan view"}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Summary Highlight Box */}
      <div className="bg-gradient-to-r from-brand-900/40 via-indigo-900/30 to-slate-900 border border-brand-500/30 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="text-xs text-brand-300 font-semibold uppercase tracking-wider">
            Ready to Generate
          </div>
          <div className="text-lg font-bold text-white mt-0.5">
            Your {state.plot.width}′ × {state.plot.depth}′ {currentCityInfo.name} Plan
          </div>
          <div className="text-xs text-slate-300 mt-1">
            Expected Construction Budget:{" "}
            <span className="text-emerald-400 font-mono font-bold text-sm">
              ₹{estimatedCostRange.minLakhs}L – ₹{estimatedCostRange.maxLakhs}L
            </span>
          </div>
        </div>

        <Link
          href="/plan"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-gradient-to-r from-brand-500 to-accent-500 hover:from-brand-600 hover:to-accent-600 text-white font-extrabold rounded-xl shadow-glow text-base transition-all transform hover:-translate-y-0.5"
        >
          <Sparkles className="w-5 h-5 text-amber-200" />
          <span>Generate 2D Floor Plan Now &rarr;</span>
        </Link>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-800">
        <button
          type="button"
          onClick={prevStep}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-xl text-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Parking</span>
        </button>
      </div>
    </div>
  );
};
