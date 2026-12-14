"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { DreamHomeLogo } from "@/components/brand/DreamHomeLogo";
import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ShieldCheck,
  Compass,
  Check,
} from "lucide-react";

function SignUpFormInner() {
  const router = useRouter();
  const { signup } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(true);

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Password validation checks
  const isLengthValid = password.length >= 6;
  const hasLetter = /[a-zA-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const passwordsMatch = password.length > 0 && password === confirmPassword;

  const handleSignUpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    // 1. Name validation
    if (!name.trim() || name.trim().length < 2) {
      setErrorMessage("Please enter your full name (minimum 2 characters).");
      return;
    }

    // 2. Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email.trim())) {
      setErrorMessage("Please enter a valid email address (e.g. name@example.com).");
      return;
    }

    // 3. Mobile Number validation (optional or standard format)
    if (mobile.trim() && !/^[0-9+ -]{7,15}$/.test(mobile.trim())) {
      setErrorMessage("Please enter a valid contact phone number.");
      return;
    }

    // 4. Password validation
    if (!isLengthValid) {
      setErrorMessage("Password must be at least 6 characters long.");
      return;
    }

    // 5. Confirm password validation
    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match. Please ensure both passwords are identical.");
      return;
    }

    if (!agreeTerms) {
      setErrorMessage("Please agree to the Terms of Service to create your account.");
      return;
    }

    setLoading(true);
    try {
      const res = await signup({
        name: name.trim(),
        email: email.trim(),
        mobile: mobile.trim() || undefined,
        password,
        confirmPassword,
      });

      if (res.success) {
        setSuccessMessage("Account created successfully! Redirecting to your Dashboard...");
        setTimeout(() => {
          router.push("/dashboard");
        }, 600);
      } else {
        setErrorMessage(res.error || "Registration failed. Please try another email.");
      }
    } catch {
      setErrorMessage("An unexpected network error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#111318] flex items-center justify-center p-0 md:p-6 lg:p-10 text-white font-sans selection:bg-[#2563EB] selection:text-white">
      {/* Container Card */}
      <div className="w-full max-w-6xl min-h-screen md:min-h-[740px] bg-[#111318] md:bg-[#161a22] md:border md:border-[#262e3d] md:rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        
        {/* ================= LEFT SIDE: SIGN UP FORM ================= */}
        <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-between bg-[#111318] z-10 overflow-y-auto">
          <div>
            {/* Project Brand Header & Logo */}
            <div className="flex items-center justify-between mb-6">
              <Link href="/" className="group inline-block focus:outline-none">
                <DreamHomeLogo size="md" />
              </Link>

              <Link
                href="/login"
                className="text-xs text-[#F59E0B] hover:text-amber-400 font-semibold transition-colors border border-[#F59E0B]/30 hover:border-[#F59E0B]/60 px-3 py-1.5 rounded-full"
              >
                Log In Instead
              </Link>
            </div>

            {/* Heading & Subtitle */}
            <div className="mb-6">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Create Account
              </h1>
              <p className="mt-2 text-sm text-slate-400">
                Join DreamHome AI to generate compliant plans and instant budgets.
              </p>
            </div>

            {/* Feedback Alerts */}
            {errorMessage && (
              <div className="mb-5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs sm:text-sm flex items-start gap-2.5 animate-fadeIn">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}

            {successMessage && (
              <div className="mb-5 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm flex items-start gap-2.5 animate-fadeIn">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{successMessage}</span>
              </div>
            )}

            {/* Sign Up Form */}
            <form onSubmit={handleSignUpSubmit} className="space-y-4">
              {/* Field 1: Full Name */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <User className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Mounika Reddy"
                    className="w-full pl-10 pr-4 py-2.5 bg-[#181c24] border border-[#28303f] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] rounded-xl text-white placeholder-slate-500 text-sm transition-all outline-none"
                  />
                </div>
              </div>

              {/* Field 2: Email Address */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full pl-10 pr-4 py-2.5 bg-[#181c24] border border-[#28303f] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] rounded-xl text-white placeholder-slate-500 text-sm transition-all outline-none"
                  />
                </div>
              </div>

              {/* Field 3: Mobile Number */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Mobile Number <span className="text-slate-500 font-normal lowercase">(for WhatsApp blueprints)</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Phone className="w-4 h-4" />
                  </div>
                  <input
                    type="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="+91 98450 12345"
                    className="w-full pl-10 pr-4 py-2.5 bg-[#181c24] border border-[#28303f] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] rounded-xl text-white placeholder-slate-500 text-sm transition-all outline-none"
                  />
                </div>
              </div>

              {/* Field 4 & 5: Password & Confirm Password */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Password */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Lock className="w-3.5 h-3.5" />
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Min 6 characters"
                      className="w-full pl-9 pr-9 py-2.5 bg-[#181c24] border border-[#28303f] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] rounded-xl text-white placeholder-slate-500 text-sm transition-all outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-400 hover:text-white"
                      tabIndex={-1}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Lock className="w-3.5 h-3.5" />
                    </div>
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter password"
                      className={`w-full pl-9 pr-9 py-2.5 bg-[#181c24] border rounded-xl text-white placeholder-slate-500 text-sm transition-all outline-none ${
                        confirmPassword && !passwordsMatch
                          ? "border-rose-500 focus:ring-1 focus:ring-rose-500"
                          : confirmPassword && passwordsMatch
                          ? "border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                          : "border-[#28303f] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-400 hover:text-white"
                      tabIndex={-1}
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Live Password Validation Badges */}
              {password && (
                <div className="p-2.5 rounded-xl bg-[#181c24] border border-[#262e3d] space-y-1">
                  <div className="text-[11px] font-semibold text-slate-400">Password Requirements:</div>
                  <div className="grid grid-cols-2 gap-1.5 text-[10px]">
                    <span className={`flex items-center gap-1 ${isLengthValid ? "text-emerald-400" : "text-slate-500"}`}>
                      <Check className="w-3 h-3" /> At least 6 characters
                    </span>
                    <span className={`flex items-center gap-1 ${hasLetter && hasNumber ? "text-emerald-400" : "text-slate-500"}`}>
                      <Check className="w-3 h-3" /> Letters & numbers
                    </span>
                    {confirmPassword && (
                      <span className={`col-span-2 flex items-center gap-1 ${passwordsMatch ? "text-emerald-400" : "text-rose-400"}`}>
                        <Check className="w-3 h-3" /> {passwordsMatch ? "Passwords match perfectly" : "Passwords do not match"}
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Terms of Service Checkbox */}
              <div className="pt-1">
                <label className="flex items-start gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded bg-[#181c24] border-[#28303f] text-[#2563EB] focus:ring-[#2563EB] cursor-pointer"
                  />
                  <span className="text-xs text-slate-400 leading-tight">
                    I agree to DreamHome AI&apos;s{" "}
                    <span className="text-white underline">Terms of Use</span> and{" "}
                    <span className="text-white underline">Privacy Policy</span>.
                  </span>
                </label>
              </div>

              {/* Field 6: Create Account Button (Royal Blue #2563EB) */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-4 rounded-xl font-bold text-sm text-white bg-[#2563EB] hover:bg-blue-600 active:bg-blue-700 shadow-lg shadow-blue-600/30 transition-all flex items-center justify-center gap-2 disabled:opacity-50 active:scale-[0.99] cursor-pointer mt-2"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Create Account</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Link to existing Login page */}
            <div className="mt-6 pt-4 border-t border-[#262e3d]/80 text-center">
              <p className="text-xs text-slate-400">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="text-[#F59E0B] hover:text-amber-400 font-bold ml-1 transition-colors underline underline-offset-4"
                >
                  Log In
                </Link>
              </p>
            </div>
          </div>

          <div className="mt-6 text-center text-[11px] text-slate-500">
            Encrypted with 256-bit SSL • 100% Private Conceptual Planning
          </div>
        </div>

        {/* ================= RIGHT SIDE: LUXURY HOUSE WITH ARCHITECTURAL LIGHTING ================= */}
        <div className="lg:col-span-6 relative hidden lg:flex flex-col justify-between p-10 overflow-hidden bg-slate-950">
          {/* Background House Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/luxury-architectural-home.jpg"
              alt="Luxury modern architectural home with twilight lighting"
              fill
              priority
              className="object-cover object-center filter brightness-[0.95] contrast-[1.05] scale-105 hover:scale-100 transition-transform duration-1000 ease-out"
            />
            {/* Subtle dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#111318] via-[#111318]/50 to-[#111318]/40 z-10" />
            <div className="absolute inset-0 bg-[#2563EB]/10 mix-blend-overlay z-10" />
          </div>

          {/* Top Tag on right */}
          <div className="relative z-20 flex justify-end">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#111318]/80 backdrop-blur-md border border-white/10 text-xs text-slate-300 shadow-xl">
              <span className="w-2 h-2 rounded-full bg-[#F59E0B] animate-pulse" />
              <span>Architectural AI Studio</span>
            </div>
          </div>

          {/* Center / Bottom Tagline & Highlights */}
          <div className="relative z-20 mt-auto">
            {/* Main Tagline */}
            <div className="mb-6">
              <span className="text-xs uppercase tracking-widest text-[#F59E0B] font-extrabold block mb-2">
                DreamHome AI Architecture
              </span>
              <h2 className="text-3xl xl:text-4xl font-extrabold text-white leading-tight tracking-tight drop-shadow-lg">
                Design Your Dream. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-200 to-[#F59E0B]">
                  Build Your Future.
                </span>
              </h2>
              <p className="mt-3 text-sm text-slate-300 max-w-md drop-shadow leading-relaxed">
                Generate high-precision floor plans, calculate structural beam spans, and simulate driveway car turning arcs tailored for Indian municipal plot bylaws.
              </p>
            </div>

            {/* Feature Badges */}
            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/10">
              <div className="p-3 rounded-xl bg-[#111318]/70 backdrop-blur-md border border-white/10">
                <div className="flex items-center gap-2 text-white font-semibold text-xs">
                  <Compass className="w-3.5 h-3.5 text-[#F59E0B]" />
                  <span>Vastu Verified</span>
                </div>
                <p className="text-[10px] text-slate-400 mt-0.5">Ishanya Pooja & Agni Kitchen placement</p>
              </div>

              <div className="p-3 rounded-xl bg-[#111318]/70 backdrop-blur-md border border-white/10">
                <div className="flex items-center gap-2 text-white font-semibold text-xs">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                  <span>Municipal Bylaws</span>
                </div>
                <p className="text-[10px] text-slate-400 mt-0.5">BBMP, GHMC & CMDA setback rules</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SignUpPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#111318] flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-[#2563EB] border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <SignUpFormInner />
    </Suspense>
  );
}
