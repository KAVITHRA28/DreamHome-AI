"use client";

import React from "react";
import { useProject } from "@/context/ProjectContext";
import { Car, Zap, ArrowRight, ArrowLeft } from "lucide-react";
import { CarCategory } from "@/types";

export const Step4Parking: React.FC = () => {
  const { state, updateParking, nextStep, prevStep } = useProject();
  const { parking } = state;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <span className="text-xs font-semibold text-brand-400 uppercase tracking-wider">
          Step 4 of 5
        </span>
        <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
          Vehicle Parking & Mobility Needs
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          We ensure your car doors can open comfortably and driveway turning radius is fully clear.
        </p>
      </div>

      {/* Car Quantity & Category */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5">
        <label className="text-sm font-semibold text-white flex items-center gap-1.5 mb-3">
          <Car className="w-4 h-4 text-sky-400" />
          <span>Four-Wheeler (Car) Parking</span>
        </label>

        <div className="grid grid-cols-3 gap-3 mb-4">
          {[0, 1, 2].map((count) => (
            <button
              key={count}
              type="button"
              onClick={() => updateParking({ carCount: count })}
              className={`p-3 rounded-xl border text-center transition-all ${
                parking.carCount === count
                  ? "bg-brand-600/20 border-brand-500 text-white font-bold"
                  : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"
              }`}
            >
              <div className="text-base">{count === 0 ? "No Car" : `${count} Car${count > 1 ? "s" : ""}`}</div>
            </button>
          ))}
        </div>

        {parking.carCount > 0 && (
          <div>
            <label className="text-xs text-slate-400 block mb-2">
              Select Primary Vehicle Size (For Door & Turning Clearance)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                {
                  id: "compact_suv" as CarCategory,
                  title: "Compact SUV (Popular)",
                  models: "Nexon, Creta, Brezza, Seltos",
                  stall: "Requires 9.0′ × 15.5′ bay",
                },
                {
                  id: "hatchback" as CarCategory,
                  title: "Hatchback / Sedan",
                  models: "Swift, i20, Dzire, Baleno",
                  stall: "Requires 8.5′ × 14.5′ bay",
                },
                {
                  id: "full_suv" as CarCategory,
                  title: "Full SUV / MPV",
                  models: "Innova Hycross, XUV700, Safari",
                  stall: "Requires 9.5′ × 17.5′ bay",
                },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => updateParking({ carType: item.id })}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    parking.carType === item.id
                      ? "bg-sky-500/15 border-sky-400 text-white"
                      : "bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700"
                  }`}
                >
                  <div className="font-bold text-sm text-white">{item.title}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{item.models}</div>
                  <div className="text-[10px] text-sky-300 font-mono mt-1.5">{item.stall}</div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Two Wheelers & EV Provision */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Bikes */}
          <div>
            <label className="text-sm font-semibold text-white block mb-2">
              Two-Wheelers / Scooters
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[0, 1, 2, 3].map((count) => (
                <button
                  key={count}
                  type="button"
                  onClick={() => updateParking({ bikeCount: count })}
                  className={`p-2.5 rounded-lg border text-center transition-all ${
                    parking.bikeCount === count
                      ? "bg-brand-600/20 border-brand-500 text-white font-bold"
                      : "bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700"
                  }`}
                >
                  <div className="text-xs">{count === 3 ? "3+" : count}</div>
                </button>
              ))}
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              Each bike slot takes ~3.5 ft × 6.5 ft in the front setback nook.
            </p>
          </div>

          {/* EV Charging */}
          <div>
            <label className="text-sm font-semibold text-white block mb-2">
              EV Charging Provision
            </label>
            <button
              type="button"
              onClick={() => updateParking({ evCharging: !parking.evCharging })}
              className={`w-full p-3 rounded-xl border flex items-center justify-between transition-all ${
                parking.evCharging
                  ? "bg-emerald-500/15 border-emerald-500 text-emerald-200"
                  : "bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700"
              }`}
            >
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-emerald-400" />
                <div className="text-left">
                  <div className="text-xs font-bold text-white">15A Dedicated EV Power Line</div>
                  <div className="text-[10px] text-slate-400">Pre-wired conduit from main DB</div>
                </div>
              </div>
              <span className="text-xs font-bold font-mono">
                {parking.evCharging ? "INCLUDED" : "NO"}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Parking Placement Type */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5">
        <label className="text-sm font-semibold text-white block mb-3">
          Preferred Parking Placement
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            {
              id: "open_porch" as const,
              title: "Open Porch in Setback",
              desc: "Car parked in front garden/driveway with light polycarbonate canopy",
            },
            {
              id: "stilt" as const,
              title: "Ground Floor Stilt",
              desc: "Columns-only open ground floor. Living quarters start on 1st floor",
            },
            {
              id: "garage" as const,
              title: "Covered Ground Garage",
              desc: "Enclosed lockable garage with shutter door",
            },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => updateParking({ parkingType: item.id })}
              className={`p-3.5 rounded-xl border text-left transition-all ${
                parking.parkingType === item.id
                  ? "bg-brand-600/20 border-brand-500 text-white"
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
          <span>Back to Rooms</span>
        </button>

        <button
          type="button"
          onClick={nextStep}
          className="inline-flex items-center gap-2 px-6 py-3 bg-brand-600 hover:bg-brand-500 text-white font-bold rounded-xl shadow-glow text-sm transition-all"
        >
          <span>Continue to Construction & City</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
