"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useProject } from "@/context/ProjectContext";
import { useAuth } from "@/context/AuthContext";
import { DreamHomeLogo } from "@/components/brand/DreamHomeLogo";
import {
  Sparkles,
  CheckCircle2,
  RotateCcw,
  LogIn,
  LogOut,
  User,
  ChevronDown,
  Ruler,
  HardHat,
  Compass,
  UserPlus,
  LayoutDashboard,
  FolderKanban,
  Settings,
} from "lucide-react";

export const Navbar: React.FC = () => {
  const { state, setUnit, loadSampleProject, resetProject } = useProject();
  const { user, isAuthenticated, logout } = useAuth();
  const [profileOpen, setProfileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((part) => part[0])
      .filter(Boolean)
      .slice(0, 2)
      .join("")
      .toUpperCase();
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "architect":
        return { label: "Architect", color: "bg-amber-500/10 text-amber-300 border-amber-500/30" };
      case "contractor":
        return { label: "Contractor", color: "bg-emerald-500/10 text-emerald-300 border-emerald-500/30" };
      case "structural_engineer":
        return { label: "Engineer", color: "bg-sky-500/10 text-sky-300 border-sky-500/30" };
      default:
        return { label: "Homeowner", color: "bg-brand-500/10 text-brand-300 border-brand-500/30" };
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 group">
          <DreamHomeLogo size="sm" showText={true} />
        </Link>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Autosaved Indicator */}
          <div className="hidden lg:flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Autosaved</span>
          </div>

          {/* Unit Switcher */}
          <div className="flex bg-slate-800 p-0.5 rounded-lg border border-slate-700">
            <button
              onClick={() => setUnit("imperial")}
              className={`px-2 sm:px-2.5 py-1 text-xs font-semibold rounded-md transition-all ${
                state.unit === "imperial"
                  ? "bg-brand-600 text-white shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              ft / in
            </button>
            <button
              onClick={() => setUnit("metric")}
              className={`px-2 sm:px-2.5 py-1 text-xs font-semibold rounded-md transition-all ${
                state.unit === "metric"
                  ? "bg-brand-600 text-white shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              meters
            </button>
          </div>

          {/* Quick Sample Button */}
          <button
            onClick={loadSampleProject}
            title="Load 30x40 ft Bengaluru sample"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 rounded-lg transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>30×40 Sample</span>
          </button>

          {/* Reset button */}
          <button
            onClick={() => {
              if (confirm("Reset all project inputs back to defaults?")) {
                resetProject();
              }
            }}
            title="Reset to defaults"
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Auth Section */}
          {isAuthenticated && user ? (
            <div className="flex items-center gap-2">
              <Link
                href="/dashboard"
                className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#2563EB] hover:bg-blue-600 rounded-lg shadow-sm shadow-blue-600/20 transition-all"
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span>Dashboard</span>
              </Link>

              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 p-1.5 sm:px-2.5 sm:py-1 rounded-xl bg-slate-800/90 hover:bg-slate-800 border border-slate-700 text-left transition-all cursor-pointer"
                >
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#2563EB] to-indigo-600 flex items-center justify-center text-white text-xs font-bold shadow-sm">
                    {getInitials(user.name)}
                  </div>
                  <div className="hidden sm:block text-left">
                    <div className="text-xs font-semibold text-white truncate max-w-[100px]">
                      {user.name.split(" ")[0]}
                    </div>
                    <div className="text-[10px] text-slate-400 capitalize">
                      {user.role}
                    </div>
                  </div>
                  <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${profileOpen ? "rotate-180" : ""}`} />
                </button>

                {/* Profile Dropdown Menu */}
                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-64 rounded-xl bg-slate-900 border border-slate-800 shadow-2xl p-3 z-50 animate-fadeIn">
                    <div className="flex items-center gap-2.5 pb-3 border-b border-slate-800">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#2563EB] to-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-md">
                        {getInitials(user.name)}
                      </div>
                      <div className="overflow-hidden">
                        <div className="font-semibold text-white text-sm truncate">{user.name}</div>
                        <div className="text-xs text-slate-400 truncate">{user.email}</div>
                        <span className={`inline-block mt-1 text-[10px] px-1.5 py-0.5 rounded border font-medium ${getRoleBadge(user.role).color}`}>
                          {getRoleBadge(user.role).label}
                        </span>
                      </div>
                    </div>

                    <div className="py-2 space-y-1">
                      <Link
                        href="/dashboard"
                        onClick={() => setProfileOpen(false)}
                        className="w-full flex items-center gap-2 px-2.5 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                      >
                        <LayoutDashboard className="w-4 h-4 text-[#2563EB]" />
                        <span>User Dashboard</span>
                      </Link>

                      <Link
                        href="/projects"
                        onClick={() => setProfileOpen(false)}
                        className="w-full flex items-center gap-2 px-2.5 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                      >
                        <FolderKanban className="w-4 h-4 text-[#F59E0B]" />
                        <span>My Projects</span>
                      </Link>

                      <Link
                        href="/wizard"
                        onClick={() => setProfileOpen(false)}
                        className="w-full flex items-center gap-2 px-2.5 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                      >
                        <Ruler className="w-4 h-4 text-emerald-400" />
                        <span>Create New Plan</span>
                      </Link>

                      <Link
                        href="/plan"
                        onClick={() => setProfileOpen(false)}
                        className="w-full flex items-center gap-2 px-2.5 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                      >
                        <Compass className="w-4 h-4 text-blue-400" />
                        <span>2D Blueprint Studio</span>
                      </Link>

                      <Link
                        href="/profile"
                        onClick={() => setProfileOpen(false)}
                        className="w-full flex items-center gap-2 px-2.5 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                      >
                        <User className="w-4 h-4 text-slate-400" />
                        <span>Profile & Security</span>
                      </Link>
                    </div>

                    <div className="pt-2 border-t border-slate-800">
                      <button
                        type="button"
                        onClick={() => {
                          logout();
                          setProfileOpen(false);
                        }}
                        className="w-full flex items-center gap-2 px-2.5 py-2 text-xs font-medium text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 rounded-lg transition-colors cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#2563EB] hover:bg-blue-600 rounded-lg shadow-sm shadow-blue-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Log In</span>
              </Link>
              <Link
                href="/signup"
                className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-700 rounded-lg transition-colors"
              >
                <UserPlus className="w-3.5 h-3.5 text-[#F59E0B]" />
                <span>Sign Up</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
