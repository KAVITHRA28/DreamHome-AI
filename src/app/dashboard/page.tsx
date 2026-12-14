"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { DashboardNav } from "@/components/dashboard/DashboardNav";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { SavedProject } from "@/types";
import {
  FolderKanban,
  CheckCircle2,
  BookmarkCheck,
  Clock,
  PlusCircle,
  Compass,
  ArrowRight,
  Sparkles,
  Layers,
  Ruler,
  TrendingUp,
  FileCheck,
} from "lucide-react";

function DashboardContent() {
  const router = useRouter();
  const { user } = useAuth();
  const [projects, setProjects] = useState<SavedProject[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch projects for logged-in user
  const fetchProjects = async () => {
    try {
      const res = await fetch("/api/projects");
      if (res.ok) {
        const data = await res.json();
        setProjects(data.projects || []);
      }
    } catch (err) {
      console.error("Failed to load projects", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleDeleteProject = async (id: string) => {
    try {
      const res = await fetch(`/api/projects/${id}`, { method: "DELETE" });
      if (res.ok) {
        setProjects((prev) => prev.filter((p) => p.id !== id));
      }
    } catch (err) {
      console.error("Failed to delete project", err);
    }
  };

  // Dynamic calculations from user's actual project data
  const totalProjects = projects.length;
  const completedDesigns = projects.filter((p) => p.status === "completed").length;
  const savedFloorPlans = projects.filter((p) => p.status === "saved" || p.status === "draft").length;
  const recentProjects = projects.slice(0, 5);

  const firstName = user?.name ? user.name.split(" ")[0] : "Homeowner";

  return (
    <div className="min-h-screen bg-[#111318] text-white">
      {/* Top Dashboard Navigation */}
      <DashboardNav />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        
        {/* ================= 1. PERSONALIZED WELCOME BANNER ================= */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#172033] via-[#151c2a] to-[#1e1b2e] border border-[#263348] p-6 sm:p-8 md:p-10 shadow-2xl mb-8 sm:mb-10">
          {/* Subtle Ambient Glows */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-72 h-72 bg-[#2563EB]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/3 -mb-20 w-64 h-64 bg-[#F59E0B]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2563EB]/15 border border-[#2563EB]/30 text-xs text-blue-300 font-semibold mb-3">
                <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
                <span>AI Construction Planning Co-Pilot</span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Welcome Back, {firstName}!
              </h1>
              <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
                Let&apos;s continue designing your dream home. Review your municipal setback compliances, adjust bedroom arrangements, or generate a brand new floor plan.
              </p>
            </div>

            {/* Quick Action Button */}
            <div className="shrink-0 flex flex-wrap gap-3">
              <Link
                href="/wizard"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-bold text-sm text-white bg-[#2563EB] hover:bg-blue-600 shadow-lg shadow-blue-600/30 transition-all active:scale-[0.98]"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Create New Plan</span>
              </Link>
              <Link
                href="/plan"
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl font-semibold text-xs sm:text-sm text-slate-300 bg-[#161c26] hover:bg-slate-800 border border-[#2a3547] transition-all"
              >
                <Compass className="w-4 h-4 text-[#F59E0B]" />
                <span>Open 2D Studio</span>
              </Link>
            </div>
          </div>
        </div>

        {/* ================= 2. DASHBOARD SUMMARY CARDS ================= */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10">
          
          {/* Card 1: Total Projects */}
          <div className="bg-[#161c26] border border-[#242e3f] rounded-2xl p-5 sm:p-6 shadow-xl relative overflow-hidden group hover:border-[#2563EB]/50 transition-all">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Total Projects
              </span>
              <div className="p-2.5 rounded-xl bg-[#2563EB]/15 text-[#2563EB] border border-[#2563EB]/25">
                <FolderKanban className="w-5 h-5" />
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-white">
              {loading ? "..." : totalProjects}
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              Active house designs in vault
            </p>
          </div>

          {/* Card 2: Completed Designs */}
          <div className="bg-[#161c26] border border-[#242e3f] rounded-2xl p-5 sm:p-6 shadow-xl relative overflow-hidden group hover:border-emerald-500/50 transition-all">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Completed Designs
              </span>
              <div className="p-2.5 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
                <CheckCircle2 className="w-5 h-5" />
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-emerald-400">
              {loading ? "..." : completedDesigns}
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              Ready for municipal submission
            </p>
          </div>

          {/* Card 3: Saved Floor Plans */}
          <div className="bg-[#161c26] border border-[#242e3f] rounded-2xl p-5 sm:p-6 shadow-xl relative overflow-hidden group hover:border-[#F59E0B]/50 transition-all">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Saved Floor Plans
              </span>
              <div className="p-2.5 rounded-xl bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/25">
                <BookmarkCheck className="w-5 h-5" />
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-[#F59E0B]">
              {loading ? "..." : savedFloorPlans}
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              2D blueprints in active draft
            </p>
          </div>

          {/* Card 4: Recent Projects */}
          <div className="bg-[#161c26] border border-[#242e3f] rounded-2xl p-5 sm:p-6 shadow-xl relative overflow-hidden group hover:border-sky-500/50 transition-all">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Recent Projects
              </span>
              <div className="p-2.5 rounded-xl bg-sky-500/15 text-sky-400 border border-sky-500/25">
                <Clock className="w-5 h-5" />
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-sky-400">
              {loading ? "..." : recentProjects.length}
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              Modified in current workspace
            </p>
          </div>
        </div>

        {/* ================= 3. RECENT PROJECTS SECTION ================= */}
        <section>
          <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#242e3f]">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Recent Projects
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Your latest 2D architectural designs and contractor dossiers.
              </p>
            </div>

            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#F59E0B] hover:text-amber-300 transition-colors py-1.5 px-3 rounded-lg hover:bg-[#F59E0B]/10"
            >
              <span>View All</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <div className="py-20 flex flex-col items-center justify-center">
              <div className="w-10 h-10 border-3 border-[#2563EB] border-t-transparent rounded-full animate-spin mb-3" />
              <p className="text-xs text-slate-400">Loading your project vault...</p>
            </div>
          ) : recentProjects.length === 0 ? (
            <div className="p-12 rounded-3xl bg-[#161c26] border border-[#242e3f] text-center max-w-lg mx-auto my-6">
              <div className="w-14 h-14 rounded-2xl bg-[#2563EB]/15 text-[#2563EB] flex items-center justify-center mx-auto mb-4 border border-[#2563EB]/30">
                <FolderKanban className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-white">No Projects Saved Yet</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Generate your first 2D floor plan using our 5-step custom wizard and save it to your portfolio.
              </p>
              <Link
                href="/wizard"
                className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs text-white bg-[#2563EB] hover:bg-blue-600 transition-all"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Start New 5-Step Plan</span>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onDelete={handleDeleteProject}
                />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <AuthGuard>
      <DashboardContent />
    </AuthGuard>
  );
}

