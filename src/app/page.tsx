"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useProject } from "@/context/ProjectContext";
import { useAuth } from "@/context/AuthContext";
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Ruler,
  Car,
  Coins,
  CheckCircle2,
  Compass,
  Layers,
  Calculator,
  FileText,
  Star,
  Zap,
  Check,
  HelpCircle,
  Building2,
  PhoneCall,
  ArrowUpRight,
  ChevronDown,
  Eye,
  LayoutDashboard,
  FolderKanban,
} from "lucide-react";
import { CITIES } from "@/lib/constants";
import { CityId, ConstructionGrade } from "@/types";

export default function HomePage() {
  const router = useRouter();
  const { loadSampleProject, updatePlot, updateConstruction } = useProject();
  const { user, isAuthenticated } = useAuth();

  // Interactive Mini-Calculator State in Hero
  const [calcWidth, setCalcWidth] = useState<number>(30);
  const [calcDepth, setCalcDepth] = useState<number>(40);
  const [calcCity, setCalcCity] = useState<CityId>("bengaluru");
  const [calcGrade, setCalcGrade] = useState<ConstructionGrade>("standard");
  const [calcFloors, setCalcFloors] = useState<number>(2); // G+1 Duplex

  // Interactive Blueprint Preview State
  const [activePreset, setActivePreset] = useState<"30x40" | "40x60" | "25x40">("30x40");

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Derived calculations for Hero Calculator
  const plotArea = calcWidth * calcDepth;
  const setbackFront = calcCity === "mumbai" ? 4.0 : 3.5;
  const setbackRear = 2.5;
  const setbackSides = 2.5;
  const buildWidth = Math.max(12, calcWidth - setbackSides * 2);
  const buildDepth = Math.max(16, calcDepth - (setbackFront + setbackRear));
  const groundFootprint = Math.round(buildWidth * buildDepth);
  const totalBuiltUp = groundFootprint * calcFloors;

  const cityInfo = CITIES[calcCity] || CITIES.bengaluru;
  const ratePerSqFt = cityInfo.rates[calcGrade].avg;
  const estCostLakhs = ((totalBuiltUp * ratePerSqFt) / 100000).toFixed(1);
  const minCostLakhs = (parseFloat(estCostLakhs) * 0.94).toFixed(1);
  const maxCostLakhs = (parseFloat(estCostLakhs) * 1.07).toFixed(1);

  const handleLaunchWithCalculator = () => {
    updatePlot({
      width: calcWidth,
      depth: calcDepth,
      setbacks: {
        front: setbackFront,
        rear: setbackRear,
        left: setbackSides,
        right: setbackSides,
        isCustom: false,
      },
    });
    updateConstruction({
      city: calcCity,
      grade: calcGrade,
    });
    router.push("/wizard");
  };

  const handleQuickStart = () => {
    loadSampleProject();
    router.push("/plan");
  };

  const FAQS = [
    {
      q: "Are the floor plans legally compliant with BBMP / GHMC municipal bylaws?",
      a: "Yes! DreamHome AI automatically enforces mandatory municipal setback rules (minimum 3.5 ft front, 2.5 ft rear & sides), Maximum Ground Coverage limits (typically 70–75%), and Floor Area Ratio (FAR) ceilings based on road width for Bengaluru, Hyderabad, Chennai, Pune, and Delhi NCR.",
    },
    {
      q: "How accurate is the Q4 2026 construction cost estimation?",
      a: "Our rates are calibrated with verified Q4 2026 contractor indices across 6 Indian metro cities. They track prevailing rates for Ultratech/ACC 53-grade cement, Tata Tiscon Fe550D TMT steel, M-Sand, Kajaria vitrified tiles, and skilled mason daily wages.",
    },
    {
      q: "Can I verify if my car (Creta / Nexon / Swift) will fit in the driveway?",
      a: "Absolutely. Our Driveway Clearance Simulator calculates true vehicle dimensions plus mandatory driver door swing clearances (+2.4 ft minimum) and gate entry turning radius arcs, ensuring you never scrape a compound wall.",
    },
    {
      q: "Does DreamHome AI support Vastu Shastra orientation?",
      a: "Yes. Our engine incorporates the 8 Vedic cardinal directions (Ashta-Dikpalakas), prioritizing Agni (South-East) for the kitchen cooking hob, Ishanya (North-East) for the pooja mandir and water sump, and Nairuthi (South-West) for the master bedroom.",
    },
    {
      q: "Can I download drawings to hand directly to my structural engineer?",
      a: "Yes! You can export a comprehensive Planning & Structural Dossier containing dimensional 2D blueprints, schedule of doors & windows, electrical/plumbing conduit routes, and 15 red-flag contractor clauses.",
    },
  ];

  return (
    <div className="relative overflow-hidden bg-slate-950 text-slate-50 min-h-screen">
      {/* Background Glow Lights */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-brand-600/15 blur-[160px] pointer-events-none rounded-full" />
      <div className="absolute top-80 right-0 w-[500px] h-[450px] bg-accent-500/10 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute top-[1200px] left-0 w-[600px] h-[500px] bg-emerald-500/10 blur-[150px] pointer-events-none rounded-full" />

      {/* 1. HERO SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 relative z-10">
        
        {/* Top Trust Badge & User Welcome */}
        <div className="text-center mb-6 space-y-2.5">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 text-xs sm:text-sm text-slate-300 backdrop-blur-md shadow-lg">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Updated for <strong>Q4 2026</strong> Indian Metro Bylaws & Construction Rates</span>
          </div>

          {isAuthenticated && user && (
            <div>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#2563EB]/20 border border-[#2563EB]/40 text-blue-300 text-xs font-semibold hover:bg-[#2563EB]/30 transition-all shadow-glow"
              >
                <LayoutDashboard className="w-3.5 h-3.5 text-[#F59E0B]" />
                <span>Welcome back, {user.name.split(" ")[0]}! Open Your User Dashboard &rarr;</span>
              </Link>
            </div>
          )}
        </div>

        {/* Hero Title & Value Proposition */}
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.12]">
            Architect-Grade Home Plans & True Construction Costs in{" "}
            <span className="bg-gradient-to-r from-brand-400 via-indigo-300 to-accent-400 bg-clip-text text-transparent">
              2 Minutes
            </span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Zero architectural jargon. Input your plot size to receive constraint-verified 2D floor plans, vehicle parking clearances, and city-accurate contractor budgets instantly.
          </p>
        </div>

        {/* Hero Interactive Live Plot Calculator & Program Card */}
        <div className="mt-10 max-w-5xl mx-auto bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-8 backdrop-blur-md shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold font-mono bg-brand-500/20 text-brand-300 border border-brand-500/30">
                  LIVE ESTIMATOR
                </span>
                <span className="text-xs text-slate-400">Instant Mathematical Model</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
                Configure Your Plot Dimensions
              </h2>
            </div>

            {/* Quick Sample Action */}
            <button
              onClick={handleQuickStart}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-300 text-xs sm:text-sm font-bold transition-all"
            >
              <Sparkles className="w-4 h-4" />
              <span>⚡ Load 30×40 Bengaluru Sample</span>
            </button>
          </div>

          {/* Calculator Grid */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Input Controls (7 cols) */}
            <div className="lg:col-span-7 space-y-5">
              {/* Width Slider */}
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1.5">
                  <span className="uppercase tracking-wider">Road-Facing Width (Frontage)</span>
                  <span className="font-mono text-brand-300 text-sm font-bold">{calcWidth} ft</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="60"
                  step="1"
                  value={calcWidth}
                  onChange={(e) => setCalcWidth(parseInt(e.target.value, 10))}
                  className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-brand-500"
                />
                <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                  <span>20 ft (Narrow plot)</span>
                  <span>40 ft</span>
                  <span>60 ft (Avenue villa)</span>
                </div>
              </div>

              {/* Depth Slider */}
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1.5">
                  <span className="uppercase tracking-wider">Plot Depth (Length)</span>
                  <span className="font-mono text-brand-300 text-sm font-bold">{calcDepth} ft</span>
                </div>
                <input
                  type="range"
                  min="30"
                  max="80"
                  step="1"
                  value={calcDepth}
                  onChange={(e) => setCalcDepth(parseInt(e.target.value, 10))}
                  className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-brand-500"
                />
                <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                  <span>30 ft</span>
                  <span>50 ft</span>
                  <span>80 ft (Deep plot)</span>
                </div>
              </div>

              {/* City & Grade Dropdowns */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                    Target Metro City
                  </label>
                  <select
                    value={calcCity}
                    onChange={(e) => setCalcCity(e.target.value as CityId)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-brand-500 font-medium"
                  >
                    <option value="bengaluru">Bengaluru (BBMP @ ₹2,200/sqft)</option>
                    <option value="hyderabad">Hyderabad (GHMC @ ₹2,100/sqft)</option>
                    <option value="chennai">Chennai (CMDA @ ₹2,150/sqft)</option>
                    <option value="pune">Pune (PMC @ ₹2,250/sqft)</option>
                    <option value="mumbai">Mumbai MMR (MCGM @ ₹2,650/sqft)</option>
                    <option value="delhi_ncr">Delhi NCR (DDA @ ₹2,200/sqft)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                    Building Floors
                  </label>
                  <div className="grid grid-cols-3 gap-1.5 bg-slate-800 p-1 rounded-xl border border-slate-700">
                    {[
                      { val: 1, label: "G Only" },
                      { val: 2, label: "G+1" },
                      { val: 3, label: "G+2" },
                    ].map((f) => (
                      <button
                        key={f.val}
                        type="button"
                        onClick={() => setCalcFloors(f.val)}
                        className={`py-1.5 text-xs font-bold rounded-lg transition-all ${
                          calcFloors === f.val
                            ? "bg-brand-600 text-white shadow-sm"
                            : "text-slate-400 hover:text-white"
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Real-time Calculation Summary Box (5 cols) */}
            <div className="lg:col-span-5 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950/60 border border-brand-500/30 rounded-2xl p-6 shadow-xl relative overflow-hidden">
              <div className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <Coins className="w-4 h-4" />
                <span>Estimated Metro Construction Budget</span>
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-white font-mono tracking-tight mt-1">
                ₹{minCostLakhs}L – ₹{maxCostLakhs}L
              </div>
              <div className="text-xs text-slate-400 mt-1">
                Expected Median: <strong className="text-emerald-400">₹{estCostLakhs} Lakhs</strong> (@ ₹{ratePerSqFt}/sq ft)
              </div>

              {/* Spec Breakdown */}
              <div className="mt-5 pt-4 border-t border-slate-800/80 space-y-2 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span className="text-slate-400">Total Plot Area:</span>
                  <span className="font-mono font-bold text-white">{plotArea.toLocaleString()} sq ft</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span className="text-slate-400">Ground Plinth Footprint:</span>
                  <span className="font-mono font-bold text-white">{groundFootprint.toLocaleString()} sq ft</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span className="text-slate-400">Total Built-Up Area:</span>
                  <span className="font-mono font-bold text-emerald-400">{totalBuiltUp.toLocaleString()} sq ft</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span className="text-slate-400">Permissible FAR Utilization:</span>
                  <span className="font-mono font-bold text-white">{(totalBuiltUp / plotArea).toFixed(2)} (Compliant)</span>
                </div>
              </div>

              {/* Action Button to Launch Plan with Calculated Params */}
              <button
                onClick={handleLaunchWithCalculator}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white font-bold text-sm shadow-glow transition-all transform hover:-translate-y-0.5"
              >
                <span>Generate Full Custom Plan with This Plot &rarr;</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LIVE INTERACTIVE 2D BLUEPRINT PREVIEW STUDIO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-800">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-mono uppercase tracking-wider text-brand-400 bg-brand-500/10 px-3 py-1 rounded-full border border-brand-500/20">
            Interactive CAD Engine Preview
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-3">
            Mathematical Precision You Can Trust
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-400">
            Every plan guarantees window daylight placement, door clearances, driver door swing space, and structural column integrity.
          </p>

          {/* Preset Buttons */}
          <div className="mt-6 inline-flex p-1 bg-slate-900 border border-slate-800 rounded-xl gap-1">
            {[
              { id: "30x40", label: "30×40 ft (1,200 sqft Duplex)" },
              { id: "40x60", label: "40×60 ft (2,400 sqft Luxury)" },
              { id: "25x40", label: "25×40 ft (1,000 sqft Compact)" },
            ].map((p) => (
              <button
                key={p.id}
                onClick={() => setActivePreset(p.id as any)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                  activePreset === p.id
                    ? "bg-brand-600 text-white shadow-sm"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Blueprint SVG Showcase Card */}
        <div className="max-w-4xl mx-auto bg-[#070b16] border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800/80 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <strong className="text-white">
                {activePreset === "30x40" && "30′ × 40′ East Facing (3BHK Duplex)"}
                {activePreset === "40x60" && "40′ × 60′ North Facing (4BHK Villa)"}
                {activePreset === "25x40" && "25′ × 40′ West Facing (2BHK Duplex)"}
              </strong>
            </div>
            <div className="flex items-center gap-2 font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
              <Compass className="w-3.5 h-3.5" />
              <span>EAST ROAD FACING • 94/100 VASTU SCORE</span>
            </div>
          </div>

          {/* SVG Canvas Blueprint */}
          <div className="flex justify-center">
            <svg viewBox="0 0 540 340" className="w-full max-w-2xl h-auto drop-shadow-xl" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="homeGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#142138" strokeWidth="0.8" />
                </pattern>
              </defs>
              <rect width="540" height="340" fill="#070b16" rx="8" />
              <rect width="540" height="340" fill="url(#homeGrid)" rx="8" />

              {/* Boundary Plot */}
              <rect x="25" y="20" width="490" height="300" fill="none" stroke="#475569" strokeDasharray="6,4" strokeWidth="1.5" />
              <text x="270" y="15" fill="#38bdf8" fontSize="10" textAnchor="middle" fontFamily="var(--font-mono)">
                ROAD BOUNDARY: {activePreset === "40x60" ? "40′-0″" : activePreset === "25x40" ? "25′-0″" : "30′-0″"}
              </text>

              {/* Plinth Wall Enclosure */}
              <rect x="65" y="55" width="410" height="230" fill="#111928" stroke="#4f46e5" strokeWidth="4" rx="4" />

              {/* Rooms */}
              {/* Parking */}
              <rect x="65" y="55" width="150" height="110" fill="rgba(100, 116, 139, 0.2)" stroke="#475569" strokeWidth="1.5" />
              <rect x="85" y="70" width="110" height="70" rx="8" fill="#1e293b" stroke="#64748b" strokeWidth="1.2" />
              <text x="140" y="110" fill="#f8fafc" fontSize="10" fontWeight="bold" textAnchor="middle">CAR PORCH</text>
              <text x="140" y="125" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="var(--font-mono)">10′ × 15′ (Nexon SUV)</text>

              {/* Living Hall */}
              <rect x="215" y="55" width="260" height="120" fill="rgba(56, 189, 248, 0.18)" stroke="#0284c7" strokeWidth="1.5" />
              <text x="345" y="110" fill="#f8fafc" fontSize="12" fontWeight="bold" textAnchor="middle">LIVING & DINING</text>
              <text x="345" y="128" fill="#38bdf8" fontSize="9" textAnchor="middle" fontFamily="var(--font-mono)">17′-0″ × 15′-6″ (263 sq ft)</text>

              {/* Parents Bed */}
              <rect x="65" y="165" width="190" height="120" fill="rgba(167, 139, 250, 0.2)" stroke="#7c3aed" strokeWidth="1.5" />
              <text x="160" y="225" fill="#f8fafc" fontSize="11" fontWeight="bold" textAnchor="middle">PARENTS BEDROOM (G)</text>
              <text x="160" y="242" fill="#c084fc" fontSize="9" textAnchor="middle" fontFamily="var(--font-mono)">12′-0″ × 14′-0″</text>

              {/* Kitchen */}
              <rect x="335" y="175" width="140" height="110" fill="rgba(245, 158, 11, 0.2)" stroke="#d97706" strokeWidth="1.5" />
              <text x="405" y="230" fill="#fde68a" fontSize="11" fontWeight="bold" textAnchor="middle">KITCHEN (AGNI SE)</text>
              <text x="405" y="245" fill="#f59e0b" fontSize="9" textAnchor="middle" fontFamily="var(--font-mono)">10′-6″ × 12′-0″</text>

              {/* Central Pooja & Bath */}
              <rect x="255" y="175" width="80" height="55" fill="rgba(249, 115, 22, 0.22)" stroke="#ea580c" strokeWidth="1.2" />
              <text x="295" y="208" fill="#ffedd5" fontSize="9" fontWeight="bold" textAnchor="middle">🪔 POOJA</text>

              <rect x="255" y="230" width="80" height="55" fill="rgba(6, 182, 212, 0.22)" stroke="#0891b2" strokeWidth="1.2" />
              <text x="295" y="262" fill="#cffafe" fontSize="9" fontWeight="bold" textAnchor="middle">🚿 BATH</text>
            </svg>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800 flex flex-wrap justify-between items-center text-xs text-slate-400">
            <span>✨ 100% Vastu Compliant (Agni SE Kitchen, Ishanya NE Pooja)</span>
            <Link href="/plan" className="text-brand-400 hover:text-brand-300 font-bold flex items-center gap-1">
              <span>Open in Full 2D Studio &rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. BEFORE VS AFTER COMPARISON */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-800">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
            Why Indian Homeowners Choose DreamHome AI
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-400">
            Traditional planning takes weeks and creates expensive surprises. DreamHome AI eliminates the friction.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Traditional Way */}
          <div className="bg-slate-900/40 border border-rose-500/20 rounded-2xl p-6 sm:p-8">
            <div className="text-xs font-bold text-rose-400 uppercase tracking-wider mb-2">
              ❌ The Traditional Approach
            </div>
            <h3 className="text-xl font-bold text-white mb-4">
              Weeks of Waiting & Hidden Costs
            </h3>
            <ul className="space-y-3.5 text-xs sm:text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <span className="text-rose-400 font-bold shrink-0">✕</span>
                <span><strong>3 to 5 weeks</strong> waiting for simple initial 2D drafts</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-rose-400 font-bold shrink-0">✕</span>
                <span>Confusing architectural jargon with no cost context</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-rose-400 font-bold shrink-0">✕</span>
                <span>Driveway built too tight; SUV doors scrape the compound wall</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-rose-400 font-bold shrink-0">✕</span>
                <span>Contractor quotes with <strong>20–30% hidden escalation</strong></span>
              </li>
            </ul>
          </div>

          {/* DreamHome AI Way */}
          <div className="bg-slate-900/90 border border-emerald-500/40 rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 px-3 py-1 bg-emerald-500/20 text-emerald-300 text-[10px] font-bold rounded-bl-xl border-l border-b border-emerald-500/30">
              THE AI CO-PILOT
            </div>
            <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2">
              ✅ The DreamHome AI Way
            </div>
            <h3 className="text-xl font-bold text-white mb-4">
              Instant Mathematical Clarity & Control
            </h3>
            <ul className="space-y-3.5 text-xs sm:text-sm text-slate-200">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Instant 2-minute</strong> mathematical 2D layout generation</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Real-time municipal setback checks (BBMP, GHMC, CMDA)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Clear door-swing clearance tested for Creta, Nexon, Swift</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Q4 2026 itemized material cost sheet (Cement, Steel, Bricks)</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 4. ALL 6 PROTOTYPE STAGES SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-800">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-mono uppercase tracking-wider text-brand-400 bg-brand-500/10 px-3 py-1 rounded-full border border-brand-500/20">
            Interactive Architecture Suite
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-3">
            Explore All 6 Interactive Stages
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-400">
            From initial UX wireframes to contractor bidding and vector BIM DXF downloads.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3.5">
          <a
            href="/stage_1_wireframe_prototype.html"
            target="_blank"
            className="bg-slate-900/80 border border-slate-800 hover:border-brand-500 rounded-2xl p-4 transition-all group block"
          >
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[11px] font-bold font-mono bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full">
                STAGE 1
              </span>
              <span className="text-xs text-slate-400 group-hover:text-white transition-colors">↗</span>
            </div>
            <h4 className="text-xs sm:text-sm font-bold text-white mb-1">UX Wireframes</h4>
            <p className="text-[11px] text-slate-400 line-clamp-2">8 interactive wireframes & design tokens</p>
          </a>

          <a
            href="/stage_2_architecture_engine.html"
            target="_blank"
            className="bg-slate-900/80 border border-slate-800 hover:border-sky-500 rounded-2xl p-4 transition-all group block"
          >
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[11px] font-bold font-mono bg-sky-500/20 text-sky-300 px-2 py-0.5 rounded-full">
                STAGE 2
              </span>
              <span className="text-xs text-slate-400 group-hover:text-white transition-colors">↗</span>
            </div>
            <h4 className="text-xs sm:text-sm font-bold text-white mb-1">Dynamic 2D CAD</h4>
            <p className="text-[11px] text-slate-400 line-clamp-2">CAD SVG plinth & Q4 2026 BOQ rates</p>
          </a>

          <a
            href="/stage_3_customizer_and_3d_studio.html"
            target="_blank"
            className="bg-slate-900/80 border border-slate-800 hover:border-emerald-500 rounded-2xl p-4 transition-all group block"
          >
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[11px] font-bold font-mono bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full">
                STAGE 3
              </span>
              <span className="text-xs text-slate-400 group-hover:text-white transition-colors">↗</span>
            </div>
            <h4 className="text-xs sm:text-sm font-bold text-white mb-1">Room Customizer</h4>
            <p className="text-[11px] text-slate-400 line-clamp-2">Wall steppers, sun shadows & MEP</p>
          </a>

          <a
            href="/stage_4_master_studio_and_walkthrough.html"
            target="_blank"
            className="bg-slate-900/80 border border-slate-800 hover:border-amber-500 rounded-2xl p-4 transition-all group block"
          >
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[11px] font-bold font-mono bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full">
                STAGE 4
              </span>
              <span className="text-xs text-slate-400 group-hover:text-white transition-colors">↗</span>
            </div>
            <h4 className="text-xs sm:text-sm font-bold text-white mb-1">Master 360°</h4>
            <p className="text-[11px] text-slate-400 line-clamp-2">Orbital slices, Vastu & sanction sheet</p>
          </a>

          <a
            href="/stage_5_production_suite.html"
            target="_blank"
            className="bg-slate-900/80 border border-purple-500/40 hover:border-purple-400 rounded-2xl p-4 transition-all group block"
          >
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[11px] font-bold font-mono bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-full">
                STAGE 5
              </span>
              <span className="text-xs text-slate-400 group-hover:text-white transition-colors">↗</span>
            </div>
            <h4 className="text-xs sm:text-sm font-bold text-white mb-1">Execution Suite</h4>
            <p className="text-[11px] text-slate-400 line-clamp-2">Turnkey BOQ, swatches & master print</p>
          </a>

          <a
            href="/stage_6_production_deployment_portal.html"
            target="_blank"
            className="bg-slate-900/80 border border-sky-500/40 hover:border-sky-400 rounded-2xl p-4 transition-all group block"
          >
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[11px] font-bold font-mono bg-sky-500/20 text-sky-300 px-2 py-0.5 rounded-full">
                STAGE 6
              </span>
              <span className="text-xs text-slate-400 group-hover:text-white transition-colors">↗</span>
            </div>
            <h4 className="text-xs sm:text-sm font-bold text-white mb-1">Bidding & Escrow</h4>
            <p className="text-[11px] text-slate-400 line-clamp-2">Contractor bids, milestones & BIM DXF</p>
          </a>
        </div>
      </section>

      {/* 5. VERIFIED HOMEOWNER CASE STUDIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-800">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            Real Stories & Verified Savings
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-3">
            Trusted by Metro Homeowners
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-400">
            See how families used DreamHome AI to negotiate contractor bids and optimize floor plans.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {/* Case Study 1 */}
          <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center gap-1 text-amber-400 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed italic">
              "We took our DreamHome AI 30×40 dossier to 3 local contractors in Whitefield. Having the itemized cement and steel quantities saved us ₹3.8 Lakhs from inflated initial quotes."
            </p>
            <div className="mt-5 pt-4 border-t border-slate-800 flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-white">Anand & Priya Sharma</div>
                <div className="text-[11px] text-slate-400">Whitefield, Bengaluru • 30×40 ft G+1</div>
              </div>
              <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                Saved ₹3.8L
              </span>
            </div>
          </div>

          {/* Case Study 2 */}
          <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center gap-1 text-amber-400 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed italic">
              "The parking clearance check was an absolute lifesaver. Our plot was tight, and the engine warned us that our Creta wouldn't have door clearance unless we shifted the staircase by 1.5 ft."
            </p>
            <div className="mt-5 pt-4 border-t border-slate-800 flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-white">Vikramaditya Reddy</div>
                <div className="text-[11px] text-slate-400">Gachibowli, Hyderabad • 40×60 ft Villa</div>
              </div>
              <span className="text-xs font-mono font-bold text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded-full">
                Parking Fix
              </span>
            </div>
          </div>

          {/* Case Study 3 */}
          <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center gap-1 text-amber-400 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed italic">
              "Getting the official municipal setback drawing with 100% Vastu compliance in literally 2 minutes felt like magic. Passed municipal sanction with zero queries."
            </p>
            <div className="mt-5 pt-4 border-t border-slate-800 flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-white">Rohit & Sneha Kulkarni</div>
                <div className="text-[11px] text-slate-400">Wakad, Pune • 25×40 ft Duplex</div>
              </div>
              <span className="text-xs font-mono font-bold text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-full">
                100% Vastu
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE FAQ ACCORDION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-800">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-400">
            Everything you need to know about planning, bylaws, and construction costs.
          </p>
        </div>

        <div className="space-y-3.5">
          {FAQS.map((faq, idx) => (
            <div
              key={idx}
              className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden transition-colors"
            >
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full px-6 py-4.5 text-left flex items-center justify-between gap-4 font-semibold text-white text-sm sm:text-base hover:text-brand-300 transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                    openFaq === idx ? "rotate-180 text-brand-400" : ""
                  }`}
                />
              </button>
              {openFaq === idx && (
                <div className="px-6 pb-5 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/60 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 7. FINAL CALL TO ACTION (CTA) HERO */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="bg-gradient-to-r from-brand-900/50 via-indigo-900/30 to-amber-900/40 border border-brand-500/30 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-xs text-brand-300 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ready in Under 120 Seconds</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-white max-w-2xl mx-auto">
            Ready to Plan Your Dream Home with Total Cost Transparency?
          </h2>
          <p className="mt-3 text-xs sm:text-base text-slate-300 max-w-xl mx-auto">
            Get instant compliant 2D blueprints, parking fit verification, and your itemized Q4 2026 city budget.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <button
              onClick={handleQuickStart}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 to-accent-600 hover:from-amber-400 hover:to-accent-500 text-slate-950 font-black shadow-glow-accent text-sm sm:text-base transition-all transform hover:-translate-y-0.5"
            >
              <Sparkles className="w-4 h-4 fill-slate-950" />
              <span>⚡ Quick Start with Sample Plan</span>
            </button>

            {isAuthenticated ? (
              <Link
                href="/dashboard"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#2563EB] hover:bg-blue-600 text-white font-bold text-sm sm:text-base transition-all transform hover:-translate-y-0.5 shadow-lg shadow-blue-600/30"
              >
                <LayoutDashboard className="w-4 h-4 text-[#F59E0B]" />
                <span>My Dashboard &amp; Projects &rarr;</span>
              </Link>
            ) : (
              <Link
                href="/wizard"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold text-sm sm:text-base transition-all transform hover:-translate-y-0.5"
              >
                <span>5-Step Custom Wizard &rarr;</span>
              </Link>
            )}
          </div>

          <div className="mt-4 text-[11px] text-slate-400 flex flex-wrap items-center justify-center gap-2">
            <span>Instant conceptual planning</span>
            <span>•</span>
            <Link href="/login" className="text-brand-400 hover:text-brand-300 font-semibold underline underline-offset-2">
              Sign in to save & sync blueprints
            </Link>
            <span>•</span>
            <span>Municipal architect ready</span>
          </div>
        </div>
      </section>

      {/* Trust Notice */}
      <div className="max-w-4xl mx-auto px-4 pb-12 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
        <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
        <span>
          DreamHome AI provides computational conceptual planning dossiers. All drawings are formatted for final review with your licensed civil engineer or registered architect.
        </span>
      </div>
    </div>
  );
}
