"use client";

import React from "react";
import { useProject } from "@/context/ProjectContext";
import { Users, Layers, ShieldCheck, ArrowRight, ArrowLeft } from "lucide-react";
import { LivingStyle } from "@/types";

export const Step2House: React.FC = () => {
  const { state, updateHouse, nextStep, prevStep } = useProject();
  const { house } = state;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <span className="text-xs font-semibold text-brand-400 uppercase tracking-wider">
          Step 2 of 5
        </span>
        <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
          How many floors and who is living here?
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          This helps us size living areas and place senior-friendly rooms on the ground floor.
        </p>
      </div>

      {/* Floors Selector */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5">
        <label className="text-sm font-semibold text-white flex items-center gap-1.5 mb-3">
          <Layers className="w-4 h-4 text-indigo-400" />
          <span>Number of Floors to Construct</span>
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { floors: 1, title: "Ground Floor Only (G)", desc: "1 Level • Single footprint" },
            { floors: 2, title: "Duplex / G+1 (Recommended)", desc: "2 Levels • Balances cost & garden" },
            { floors: 3, title: "Triplex / G+2", desc: "3 Levels • Rental or large joint family" },
          ].map((item) => {
            const isSelected = house.floors === item.floors;
            return (
              <button
                key={item.floors}
                type="button"
                onClick={() => updateHouse({ floors: item.floors })}
                className={`p-4 rounded-xl border text-left transition-all ${
                  isSelected
                    ? "bg-brand-600/20 border-brand-500 text-white shadow-glow"
                    : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"
                }`}
              >
                <div className="font-bold text-sm text-white">{item.title}</div>
                <div className="text-xs text-slate-400 mt-1">{item.desc}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Family Composition */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5">
        <label className="text-sm font-semibold text-white flex items-center gap-1.5 mb-3">
          <Users className="w-4 h-4 text-brand-400" />
          <span>Family Members</span>
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Adults */}
          <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-3.5 flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-white">Adults</div>
              <div className="text-[11px] text-slate-400">Ages 18–60</div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => updateHouse({ adults: Math.max(1, house.adults - 1) })}
                className="w-8 h-8 rounded-lg bg-slate-700 hover:bg-slate-600 text-white font-bold flex items-center justify-center"
              >
                -
              </button>
              <span className="w-6 text-center font-bold text-white font-mono">{house.adults}</span>
              <button
                type="button"
                onClick={() => updateHouse({ adults: house.adults + 1 })}
                className="w-8 h-8 rounded-lg bg-slate-700 hover:bg-slate-600 text-white font-bold flex items-center justify-center"
              >
                +
              </button>
            </div>
          </div>

          {/* Children */}
          <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-3.5 flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-white">Children</div>
              <div className="text-[11px] text-slate-400">Under 18</div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => updateHouse({ children: Math.max(0, house.children - 1) })}
                className="w-8 h-8 rounded-lg bg-slate-700 hover:bg-slate-600 text-white font-bold flex items-center justify-center"
              >
                -
              </button>
              <span className="w-6 text-center font-bold text-white font-mono">{house.children}</span>
              <button
                type="button"
                onClick={() => updateHouse({ children: house.children + 1 })}
                className="w-8 h-8 rounded-lg bg-slate-700 hover:bg-slate-600 text-white font-bold flex items-center justify-center"
              >
                +
              </button>
            </div>
          </div>

          {/* Senior Citizens */}
          <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-3.5 flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-white">Seniors (60+)</div>
              <div className="text-[11px] text-slate-400">Parents / Grandparents</div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => updateHouse({ seniors: Math.max(0, house.seniors - 1) })}
                className="w-8 h-8 rounded-lg bg-slate-700 hover:bg-slate-600 text-white font-bold flex items-center justify-center"
              >
                -
              </button>
              <span className="w-6 text-center font-bold text-white font-mono">{house.seniors}</span>
              <button
                type="button"
                onClick={() => updateHouse({ seniors: house.seniors + 1 })}
                className="w-8 h-8 rounded-lg bg-slate-700 hover:bg-slate-600 text-white font-bold flex items-center justify-center"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Senior Care Reassurance Banner */}
        {house.seniors > 0 && (
          <div className="mt-3 bg-purple-500/10 border border-purple-500/30 rounded-xl p-3 flex items-center gap-2 text-xs text-purple-200">
            <ShieldCheck className="w-4 h-4 text-purple-400 shrink-0" />
            <span>
              <strong>Senior care enabled:</strong> The layout engine will reserve a ground-floor bedroom with zero-step entry and wide bathroom door clearances.
            </span>
          </div>
        )}
      </div>

      {/* Living Style */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5">
        <label className="text-sm font-semibold text-white block mb-3">Living Arrangement Style</label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            {
              id: "duplex" as LivingStyle,
              title: "Single Family Duplex",
              desc: "Connected internal staircase, full family privacy",
            },
            {
              id: "rental_upper" as LivingStyle,
              title: "Rental Unit Upstairs",
              desc: "External staircase, independent 1BHK/2BHK for rental income",
            },
            {
              id: "joint_family" as LivingStyle,
              title: "Joint Family Living",
              desc: "Large shared kitchen & dining, distinct bedroom wings",
            },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => updateHouse({ livingStyle: item.id })}
              className={`p-3.5 rounded-xl border text-left transition-all ${
                house.livingStyle === item.id
                  ? "bg-brand-600/20 border-brand-500 text-white"
                  : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"
              }`}
            >
              <div className="font-bold text-sm text-white">{item.title}</div>
              <div className="text-xs text-slate-400 mt-1">{item.desc}</div>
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
          <span>Back to Land</span>
        </button>

        <button
          type="button"
          onClick={nextStep}
          className="inline-flex items-center gap-2 px-6 py-3 bg-brand-600 hover:bg-brand-500 text-white font-bold rounded-xl shadow-glow text-sm transition-all"
        >
          <span>Continue to Room Requirements</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
