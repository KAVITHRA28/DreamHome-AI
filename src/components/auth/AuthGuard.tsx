"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { ShieldAlert, Lock, ArrowRight, Sparkles, UserPlus } from "lucide-react";
import { DreamHomeLogo } from "@/components/brand/DreamHomeLogo";

interface AuthGuardProps {
  children: React.ReactNode;
}

export const AuthGuard: React.FC<AuthGuardProps> = ({ children }) => {
  const { user, isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  if (isLoading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 bg-[#111318]">
        <div className="w-10 h-10 border-3 border-[#2563EB] border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-xs text-slate-400 font-medium">Verifying DreamHome AI session...</p>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-4 sm:p-6 bg-[#111318]">
        <div className="w-full max-w-lg bg-[#161a22] border border-[#28303f] rounded-3xl p-8 sm:p-10 shadow-2xl text-center relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-[#2563EB]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 bg-[#F59E0B]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            {/* Logo */}
            <div className="flex justify-center mb-6">
              <DreamHomeLogo size="md" />
            </div>

            {/* Lock Icon */}
            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-[#2563EB]/15 border border-[#2563EB]/30 flex items-center justify-center text-[#2563EB] shadow-lg shadow-blue-600/20">
              <Lock className="w-7 h-7" />
            </div>

            <h2 className="text-2xl font-bold text-white tracking-tight">
              Sign In Required
            </h2>
            <p className="text-sm text-slate-400 mt-2 leading-relaxed">
              To configure land dimensions, simulate car parking turnings, and export architectural dossiers, please log in with your DreamHome AI account.
            </p>

            {/* Action Buttons */}
            <div className="mt-8 space-y-3">
              <Link
                href={`/login?redirect=${encodeURIComponent(pathname)}`}
                className="w-full py-3.5 px-4 rounded-xl font-bold text-sm text-white bg-[#2563EB] hover:bg-blue-600 shadow-lg shadow-blue-600/30 transition-all flex items-center justify-center gap-2"
              >
                <span>Log In to Continue</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/signup"
                className="w-full py-3 px-4 rounded-xl font-semibold text-xs sm:text-sm text-slate-300 bg-[#181c24] hover:bg-slate-800 border border-[#28303f] transition-all flex items-center justify-center gap-2"
              >
                <UserPlus className="w-4 h-4 text-[#F59E0B]" />
                <span>Create Free Account</span>
              </Link>
            </div>

            <div className="mt-6 pt-5 border-t border-[#262e3d]/80 text-[11px] text-slate-500">
              Bylaw Compliant • 256-bit Encrypted Architecture Vault
            </div>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

