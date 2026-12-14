"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { DashboardNav } from "@/components/dashboard/DashboardNav";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { SavedProject, BHKType } from "@/types";
import {
  FolderKanban,
  Search,
  PlusCircle,
  Filter,
  Layers,
  ArrowUpDown,
  Sparkles,
} from "lucide-react";

type FilterOption = "ALL" | "1BHK" | "2BHK" | "3BHK" | "RECENT";

function ProjectsContent() {
  const [projects, setProjects] = useState<SavedProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterOption>("ALL");

  const fetchProjects = async () => {
    try {
      const res = await fetch("/api/projects");
      if (res.ok) {
        const data = await res.json();
        setProjects(data.projects || []);
      }
    } catch (err) {
      console.error("Failed to fetch projects", err);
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

  // Filter and search logic
  const filteredProjects = useMemo(() => {
    let result = [...projects];

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.houseType.toLowerCase().includes(query) ||
          p.city.toLowerCase().includes(query)
      );
    }

    // Category / BHK / Recent filter
    if (activeFilter === "1BHK") {
      result = result.filter((p) => p.houseType === "1BHK");
    } else if (activeFilter === "2BHK") {
      result = result.filter((p) => p.houseType === "2BHK");
    } else if (activeFilter === "3BHK") {
      result = result.filter((p) => p.houseType === "3BHK");
    } else if (activeFilter === "RECENT") {
      result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    return result;
  }, [projects, searchQuery, activeFilter]);

  const filterButtons: { label: string; value: FilterOption }[] = [
    { label: "All Projects", value: "ALL" },
    { label: "1BHK", value: "1BHK" },
    { label: "2BHK", value: "2BHK" },
    { label: "3BHK", value: "3BHK" },
    { label: "Recently Created", value: "RECENT" },
  ];

  return (
    <div className="min-h-screen bg-[#111318] text-white">
      <DashboardNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#242e3f] mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
              <span>My Projects</span>
              <span className="text-xs bg-[#2563EB]/20 text-blue-300 border border-[#2563EB]/30 px-2.5 py-0.5 rounded-full font-mono font-semibold">
                {projects.length} Saved
              </span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Manage, edit, export, and review all your personalized DreamHome AI architectural blueprints.
            </p>
          </div>

          <Link
            href="/wizard"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#2563EB] hover:bg-blue-600 shadow-lg shadow-blue-600/30 transition-all active:scale-[0.98] self-start sm:self-auto"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Create New Plan</span>
          </Link>
        </div>

        {/* Search Bar & Filter Pills Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          
          {/* Search Bar */}
          <div className="relative w-full md:max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by project name or BHK type..."
              className="w-full pl-10 pr-4 py-2.5 bg-[#161c26] border border-[#242e3f] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] rounded-xl text-white placeholder-slate-500 text-xs sm:text-sm transition-all outline-none"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <span className="text-xs text-slate-500 mr-1 hidden lg:inline flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" />
              Filter:
            </span>
            {filterButtons.map((btn) => (
              <button
                key={btn.value}
                onClick={() => setActiveFilter(btn.value)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeFilter === btn.value
                    ? "bg-[#2563EB] text-white shadow-md shadow-blue-600/25 border border-[#2563EB]"
                    : "bg-[#161c26] text-slate-400 hover:text-white border border-[#242e3f] hover:border-slate-600"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Cards Grid */}
        {loading ? (
          <div className="py-24 flex flex-col items-center justify-center">
            <div className="w-10 h-10 border-3 border-[#2563EB] border-t-transparent rounded-full animate-spin mb-3" />
            <p className="text-xs text-slate-400">Loading your projects...</p>
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="p-12 sm:p-16 rounded-3xl bg-[#161c26] border border-[#242e3f] text-center max-w-lg mx-auto my-10">
            <div className="w-14 h-14 rounded-2xl bg-[#2563EB]/15 text-[#2563EB] flex items-center justify-center mx-auto mb-4 border border-[#2563EB]/30">
              <FolderKanban className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold text-white">
              {searchQuery ? "No matching projects found" : "No Projects in this Category"}
            </h3>
            <p className="text-xs text-slate-400 mt-2">
              {searchQuery
                ? `No plans matching "${searchQuery}". Try a different keyword.`
                : "Try selecting 'All Projects' or create a new floor plan design."}
            </p>
            {searchQuery ? (
              <button
                onClick={() => setSearchQuery("")}
                className="mt-5 px-4 py-2 text-xs font-semibold text-blue-400 hover:text-blue-300 underline"
              >
                Clear Search
              </button>
            ) : (
              <Link
                href="/wizard"
                className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs text-white bg-[#2563EB] hover:bg-blue-600 transition-all"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Create New Plan</span>
              </Link>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onDelete={handleDeleteProject}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <AuthGuard>
      <ProjectsContent />
    </AuthGuard>
  );
}

