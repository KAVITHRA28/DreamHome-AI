"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { DreamHomeLogo } from "@/components/brand/DreamHomeLogo";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ShieldCheck,
  Compass,
  Building2,
  X,
} from "lucide-react";

function LoginFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTarget = searchParams.get("redirect") || "/dashboard";

  const { login, googleLogin, forgotPassword, isAuthenticated, user } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Forgot Password modal state
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotLoading, setForgotLoading] = useState(false);
  const [forgotSuccess, setForgotSuccess] = useState<string | null>(null);
  const [forgotError, setForgotError] = useState<string | null>(null);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    // Validation
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setErrorMessage("Please enter your email address.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setErrorMessage("Please enter a valid email format (e.g. name@example.com).");
      return;
    }
    if (!password) {
      setErrorMessage("Please enter your password.");
      return;
    }

    setLoading(true);
    try {
      const res = await login({
        email: trimmedEmail,
        password,
        rememberMe,
      });

      if (res.success) {
        setSuccessMessage("Welcome back! Redirecting to DreamHome AI...");
        setTimeout(() => {
          router.push(redirectTarget);
        }, 500);
      } else {
        setErrorMessage(res.error || "Invalid credentials. Please verify and try again.");
      }
    } catch {
      setErrorMessage("An unexpected network error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMessage(null);
    setSuccessMessage(null);
    setGoogleLoading(true);
    try {
      const res = await googleLogin();
      if (res.success) {
        setSuccessMessage("Signed in with Google successfully! Redirecting...");
        setTimeout(() => {
          router.push(redirectTarget);
        }, 500);
      } else {
        setErrorMessage(res.error || "Google authentication failed.");
      }
    } catch {
      setErrorMessage("Unable to connect with Google Auth.");
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleForgotPasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setForgotError(null);
    setForgotSuccess(null);

    if (!forgotEmail || !forgotEmail.includes("@")) {
      setForgotError("Please enter a valid email address.");
      return;
    }

    setForgotLoading(true);
    try {
      const res = await forgotPassword(forgotEmail);
      if (res.success) {
        setForgotSuccess(res.message || "Reset instructions sent to your inbox!");
      } else {
        setForgotError(res.error || "Could not process request.");
      }
    } finally {
      setForgotLoading(false);
    }
  };

  // Quick Demo account auto-fill
  const fillDemoAccount = (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setErrorMessage(null);
  };

  return (
    <div className="min-h-screen bg-[#111318] flex items-center justify-center p-0 md:p-6 lg:p-10 text-white font-sans selection:bg-[#2563EB] selection:text-white">
      {/* Container Card */}
      <div className="w-full max-w-6xl min-h-screen md:min-h-[700px] bg-[#111318] md:bg-[#161a22] md:border md:border-[#262e3d] md:rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        
        {/* ================= LEFT SIDE: LOGIN FORM ================= */}
        <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-between bg-[#111318] z-10">
          <div>
            {/* Project Brand Header & Logo */}
            <div className="flex items-center justify-between mb-8">
              <Link href="/" className="group inline-block focus:outline-none">
                <DreamHomeLogo size="md" />
              </Link>

              <Link
                href="/"
                className="text-xs text-slate-400 hover:text-white transition-colors border border-slate-800 hover:border-slate-700 px-3 py-1.5 rounded-full"
              >
                Back to Home
              </Link>
            </div>

            {/* Heading & Subtitle */}
            <div className="mb-8">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Welcome Back!
              </h1>
              <p className="mt-2 text-sm text-slate-400">
                Your dream home journey starts here.
              </p>
            </div>

            {/* Error & Success Feedback Alerts */}
            {errorMessage && (
              <div className="mb-6 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs sm:text-sm flex items-start gap-2.5 animate-fadeIn">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}

            {successMessage && (
              <div className="mb-6 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm flex items-start gap-2.5 animate-fadeIn">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{successMessage}</span>
              </div>
            )}

            {/* Quick Demo Credentials Pill Bar */}
            <div className="mb-6 p-2.5 rounded-xl bg-[#181c24] border border-[#262e3d] flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] text-slate-400 flex items-center gap-1 font-medium">
                <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
                Demo Credentials:
              </span>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => fillDemoAccount("mounika@dreamhome.ai", "Password123!")}
                  className="text-[11px] px-2.5 py-1 rounded-lg bg-[#2563EB]/15 hover:bg-[#2563EB]/25 text-blue-300 border border-[#2563EB]/30 transition-colors font-medium"
                  title="Auto-fill Mounika Reddy (Homeowner)"
                >
                  Mounika (Homeowner)
                </button>
                <button
                  type="button"
                  onClick={() => fillDemoAccount("ar.rahul@studiodesign.in", "Password123!")}
                  className="text-[11px] px-2.5 py-1 rounded-lg bg-[#F59E0B]/15 hover:bg-[#F59E0B]/25 text-[#F59E0B] border border-[#F59E0B]/30 transition-colors font-medium"
                  title="Auto-fill Ar. Rahul (Architect)"
                >
                  Ar. Rahul (Architect)
                </button>
              </div>
            </div>

            {/* Main Login Form */}
            <form onSubmit={handleLoginSubmit} className="space-y-5">
              {/* Field 1: Email Address */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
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
                    className="w-full pl-10 pr-4 py-3 bg-[#181c24] border border-[#28303f] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] rounded-xl text-white placeholder-slate-500 text-sm transition-all outline-none"
                  />
                </div>
              </div>

              {/* Field 2 & 3: Password + Show/Hide Toggle */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
                    Password
                  </label>
                  {/* Field 5: Forgot Password Link */}
                  <button
                    type="button"
                    onClick={() => {
                      setForgotEmail(email);
                      setForgotError(null);
                      setForgotSuccess(null);
                      setShowForgotModal(true);
                    }}
                    className="text-xs text-[#F59E0B] hover:text-amber-400 font-semibold transition-colors focus:outline-none"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-10 pr-11 py-3 bg-[#181c24] border border-[#28303f] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] rounded-xl text-white placeholder-slate-500 text-sm transition-all outline-none"
                  />
                  {/* Show/Hide password toggle */}
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-white transition-colors focus:outline-none"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Field 4: Remember Me Checkbox */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded bg-[#181c24] border-[#28303f] text-[#2563EB] focus:ring-[#2563EB] focus:ring-offset-0 focus:ring-offset-transparent cursor-pointer"
                  />
                  <span className="text-xs text-slate-300">Remember Me on this device</span>
                </label>
              </div>

              {/* Field 6: Login Button (Royal Blue #2563EB) */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-4 rounded-xl font-bold text-sm text-white bg-[#2563EB] hover:bg-blue-600 active:bg-blue-700 shadow-lg shadow-blue-600/30 transition-all flex items-center justify-center gap-2 disabled:opacity-50 active:scale-[0.99] cursor-pointer"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Log In</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="relative flex items-center justify-center my-6">
              <div className="border-t border-[#262e3d] w-full" />
              <span className="bg-[#111318] px-3 text-[11px] uppercase tracking-wider text-slate-500 font-semibold absolute">
                or
              </span>
            </div>

            {/* Google Login Button */}
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={googleLoading}
              className="w-full py-3 px-4 bg-[#181c24] hover:bg-[#1f2530] border border-[#28303f] hover:border-slate-600 rounded-xl text-slate-200 text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-3 disabled:opacity-50 cursor-pointer shadow-sm active:scale-[0.99]"
            >
              {googleLoading ? (
                <div className="w-4 h-4 border-2 border-slate-400 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                  <span>Continue with Google</span>
                </>
              )}
            </button>

            {/* Below Login Button: Don't have an account? Sign Up */}
            <div className="mt-8 pt-4 border-t border-[#262e3d]/80 text-center">
              <p className="text-xs text-slate-400">
                Don&apos;t have an account?{" "}
                <Link
                  href="/signup"
                  className="text-[#F59E0B] hover:text-amber-400 font-bold ml-1 transition-colors underline underline-offset-4"
                >
                  Sign Up
                </Link>
              </p>
            </div>
          </div>

          {/* Privacy & Safe Notice */}
          <div className="mt-8 text-center text-[11px] text-slate-500">
            Encrypted with 256-bit SSL • Municipal Bylaw Compliant Engine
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

          {/* Top Brand Pill on right */}
          <div className="relative z-20 flex justify-end">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#111318]/80 backdrop-blur-md border border-white/10 text-xs text-slate-300 shadow-xl">
              <span className="w-2 h-2 rounded-full bg-[#F59E0B] animate-pulse" />
              <span>AI Architecture Engine v2.4</span>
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
                Transform plot dimensions into compliant 2D blueprints, verified vehicle parking clearances, and city-indexed construction budgets in under 2 minutes.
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

      {/* ================= FORGOT PASSWORD MODAL ================= */}
      {showForgotModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md bg-[#161a22] border border-[#28303f] rounded-2xl p-6 sm:p-8 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setShowForgotModal(false)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-xl font-bold text-white mb-1">Reset Password</h3>
            <p className="text-xs text-slate-400 mb-5">
              Enter your registered DreamHome AI email address. We will send you instructions to reset your account password.
            </p>

            {forgotError && (
              <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
                {forgotError}
              </div>
            )}

            {forgotSuccess && (
              <div className="mb-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs">
                {forgotSuccess}
              </div>
            )}

            <form onSubmit={handleForgotPasswordSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-3.5 py-2.5 bg-[#181c24] border border-[#28303f] focus:border-[#2563EB] rounded-xl text-white text-sm outline-none"
                />
              </div>

              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowForgotModal(false)}
                  className="flex-1 py-2.5 px-4 rounded-xl text-xs font-semibold text-slate-300 bg-slate-800 hover:bg-slate-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={forgotLoading}
                  className="flex-1 py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-[#2563EB] hover:bg-blue-600 transition-colors flex items-center justify-center gap-1.5 disabled:opacity-50"
                >
                  {forgotLoading ? "Sending..." : "Send Reset Link"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#111318] flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-[#2563EB] border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <LoginFormInner />
    </Suspense>
  );
}
